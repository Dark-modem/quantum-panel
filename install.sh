#!/usr/bin/env bash
###############################################################################
# install.sh — Quantum panel one-line installer (installs FROM GitHub releases)
#
# PANEL (the management server — never in the data path):
#   sudo bash install.sh
#   or the true one-liner:
#   bash <(curl -fsSL https://raw.githubusercontent.com/Dark-modem/quantum-panel/main/install.sh)
#
# AGENT (every tunnel server) has its OWN installer, fully separate from this
# one (owner's order 2026-12-06). This wrapper refuses --agent. Run instead:
#   bash <(curl -fsSL https://raw.githubusercontent.com/Dark-modem/quantum-agent/main/install-agent.sh) \
#        --server https://<panel-host>[:7443]/<base> --token TOKEN
#
# What it does:
#   1. resolves the release version — the one a plain install gets: the
#      release marked Latest, or — until there is one — the newest
#      pre-release of Dark-modem/quantum-panel. The version file on main
#      names it (override: --version vX.Y.Z). A Dev build is never that
#      version: --dev-build installs the newest Dev build (test server),
#      --dev fetches the dev branch's own installer and continues with it;
#   2. downloads the offline bundle zip + SHA256SUMS from that release,
#      verifies the bundle sha256 against SHA256SUMS, and — when openssl is
#      present — verifies the SHA256SUMS ed25519 signature against the
#      release's signing-public.pem (fail-closed on a BAD signature);
#   3. unpacks the bundle and hands over to the PROVEN panel installer
#      shipped in it (install-panel.sh — the same script the offline bundle
#      has always used), pointing it at the bundle binary with the checksum
#      from the bundle's own SIGNED checksums.txt;
#   4. the inner installer does the rest: hardened systemd unit, TLS cert,
#      admin credential (auto-generated password stored at
#      /etc/quantum-panel/initial-admin-password, 0600 — READ IT, then
#      delete the file), tagged additive firewall rule, service start +
#      verify, and prints the login URL.
#
# Passthrough: every other flag (e.g. --domain --port --tls-port --base-path
# --username --password-file --generate-password) goes verbatim to the inner
# installer. Unknown flags fail there loudly. How the panel is reached is the
# inner installer's decision: the published one needs --domain FQDN (a
# hardened nginx reverse proxy with a real ACME certificate); see the
# bundle's install-panel.sh --help.
#
# Offline alternative: fetch quantum-bundle-<version>.zip once (verify with
# scripts/verify-bundle.sh) and run its install-panel.sh directly — no
# GitHub needed at install time.
#
# The wrapper has its OWN version (SCRIPT_VERSION), independent of the panel
# release it fetches; --script-version prints it.
# Iran field: probes are bounded. The release version is resolved from the
# version file on raw, then the public releases feed, then the GitHub API —
# a filtered probe never falls back to an old stored installer.
# The stored installer is only ever run when the operator invokes it directly.
###############################################################################
set -euo pipefail
export LC_ALL=C

SCRIPT_NAME="install.sh"
# The wrapper's OWN version — independent of the panel release it fetches
# (human order 2026-11-30). Bump on every wrapper change.
SCRIPT_VERSION="v1.2.6"
REPO="Dark-modem/quantum-panel"
INSTALL_SH_URL="https://raw.githubusercontent.com/${REPO}/main/install.sh"

# Keep progress brief; the panel installer owns all screen rendering.
info()  { printf '[quantum] %s\n' "$*"; }
warn()  { printf '[quantum] WARN: %s\n' "$*" >&2; }
die()   { printf '[quantum] ERROR: %s\n' "$*" >&2; exit 1; }
have()  { command -v "$1" >/dev/null 2>&1; }
trun()  { timeout --kill-after=5 "$1" "${@:2}"; }

# Download speed / stall guards (Iran field: never cut off an active slow
# transfer at 300s, and never hang on a dead 0 B/s link or a ~1 KB/s crawl).
DOWNLOAD_MIN_BPS="${QUANTUM_DOWNLOAD_MIN_BPS:-10240}"           # 10 KB/s sustained floor
DOWNLOAD_STALL_SECONDS="${QUANTUM_DOWNLOAD_STALL_SECONDS:-30}"  # abort after 30s below floor
BUNDLE_TIMEOUT="${QUANTUM_BUNDLE_TIMEOUT:-3600}"                # 60 min ceiling for bundle
SMALL_TIMEOUT="${QUANTUM_SMALL_TIMEOUT:-120}"                   # 2 min ceiling for small files
for _v in "$DOWNLOAD_MIN_BPS" "$DOWNLOAD_STALL_SECONDS" "$BUNDLE_TIMEOUT" "$SMALL_TIMEOUT"; do
    [[ "$_v" =~ ^[1-9][0-9]*$ ]] || die "invalid download limit: $_v"
done
unset _v

download() {
    # Iran field: mirrors may be FILTERED (packets dropped, not refused) —
    # short connect timeout, one retry, and abort if stalled.
    if have curl; then
        trun "$SMALL_TIMEOUT" curl -fsSL --retry 1 --connect-timeout 8 \
            --speed-limit 1024 --speed-time "$DOWNLOAD_STALL_SECONDS" "$1" -o "$2"
    else
        trun "$SMALL_TIMEOUT" wget -q -T "$DOWNLOAD_STALL_SECONDS" -O "$2" "$1"
    fi
}

# ---------------------------------------------------------------------------
# Progress for the bundle (about 25 MB): percentage, live speed, elapsed time,
# and a moving marker, plus smart stall/low-speed detection. Only the bundle
# gets it; the small files stay silent. With no terminal: one plain line per
# 10 %. Every tool used here is one the wrapper already needs, and a missing
# one costs the percentage/watchdog only — never the download. No ANSI escapes.
# ---------------------------------------------------------------------------
size_of() { find "$1" -maxdepth 0 -printf '%s' 2>/dev/null || true; }
mib()     { awk -v b="${1:-0}" 'BEGIN{printf "%.1f", b/1048576}'; }
fmt_speed() { # bytes_per_sec -> "75 KB/s" or "1.4 MB/s"
    local bps="${1:-0}"
    if (( bps >= 1048576 )); then
        awk -v b="$bps" 'BEGIN{printf "%.1f MB/s", b/1048576}'
    else
        printf '%d KB/s' "$(( (bps + 512) / 1024 ))"
    fi
}

download_progress() { # url dest
    local url="$1" dest="$2" dir total="" got=0 prev_got=0 pct=-1 pid status=0
    local step=0 last_step=-1 frames='|/-\' i=0 start=$SECONDS elapsed=0 now=0
    local can_size=0 tty=0 drew=0 line errfile="${2}.err" aborted_slow=0
    local watch_win=$DOWNLOAD_STALL_SECONDS ring_cap=0 win_n=0 speed_win=10
    local span=0 idx=0 old_idx=0 dt=0 bps=0 spd_str="" delta=0 min_delta=0 err_msg=""
    local -a hist=() time_hist=()
    if [[ -t 1 ]]; then tty=1; fi
    dir="${dest%/*}"
    if [[ -z "$dir" || "$dir" == "$dest" ]]; then dir="."; fi
    if [[ -n "$(size_of "$dir")" ]]; then can_size=1; fi

    if have curl; then
        # The total comes from one bounded HEAD; a filtered HEAD costs the
        # percentage only — the download itself is untouched. An answer that is
        # not a success (an error page has a Content-Length too) is not believed.
        total="$(trun 20 curl -fsSLI --connect-timeout 8 --retry 0 "$url" 2>/dev/null \
            | tr -d '\r' | awk 'tolower($1)=="content-length:"{v=$2} END{if(v)print v}')" || total=""
        if [[ ! "$total" =~ ^[0-9]+$ ]]; then total=""; fi
        # Give curl's native --speed-limit + --retry 1 time to run first; the
        # bash watchdog below acts as a backstop if curl freezes outside transfer.
        watch_win=$(( DOWNLOAD_STALL_SECONDS * 2 + (DOWNLOAD_STALL_SECONDS + 1) / 2 ))
        timeout --kill-after=5 "$BUNDLE_TIMEOUT" curl -fsSL --retry 1 --connect-timeout 8 \
            --speed-limit "$DOWNLOAD_MIN_BPS" --speed-time "$DOWNLOAD_STALL_SECONDS" \
            "$url" -o "$dest" </dev/null >/dev/null 2>"$errfile" &
    else
        watch_win=$DOWNLOAD_STALL_SECONDS
        timeout --kill-after=5 "$BUNDLE_TIMEOUT" wget -q -T "$DOWNLOAD_STALL_SECONDS" -O "$dest" "$url" </dev/null >/dev/null 2>"$errfile" &
    fi
    pid=$!
    ring_cap=$(( watch_win + 1 ))

    # Without a way to pace the polling, wait for the download instead of
    # spinning: the caller already printed what is being downloaded.
    if have sleep; then
        while kill -0 "$pid" 2>/dev/null; do
            now=$SECONDS
            elapsed=$((now - start))
            got=0
            if (( can_size )); then
                got="$(size_of "$dest")"
                if [[ ! "$got" =~ ^[0-9]+$ ]]; then got=0; fi
                if (( got < prev_got )); then
                    # A retry truncated and restarted the output file; reset window.
                    win_n=0
                    hist=()
                    time_hist=()
                fi
                prev_got=$got
                idx=$(( win_n % ring_cap ))
                hist[$idx]=$got
                time_hist[$idx]=$now
                win_n=$(( win_n + 1 ))
            fi

            spd_str=""
            if (( can_size )) && (( win_n >= 2 )); then
                span=$(( win_n - 1 ))
                if (( span > speed_win )); then span=$speed_win; fi
                if (( span > watch_win )); then span=$watch_win; fi
                old_idx=$(( (win_n - 1 - span) % ring_cap ))
                dt=$(( now - ${time_hist[$old_idx]:-$now} ))
                if (( dt > 0 )); then
                    bps=$(( (got - ${hist[$old_idx]:-$got}) / dt ))
                    if (( bps < 0 )); then bps=0; fi
                    spd_str=" - $(fmt_speed "$bps")"
                fi
            fi

            pct=-1
            if [[ -n "$total" ]] && (( can_size )) && (( total > 0 )); then
                pct=$(( got * 100 / total ))
                if (( pct > 100 )); then pct=100; fi
            fi
            i=$(( (i + 1) % 4 ))
            if (( tty )); then
                if (( pct >= 0 )); then
                    line="[quantum] ${frames:i:1} downloading ${pct}% - $(mib "$got") / $(mib "$total") MB${spd_str} (${elapsed}s)"
                elif (( can_size )); then
                    line="[quantum] ${frames:i:1} downloading - $(mib "$got") MB${spd_str} (${elapsed}s)"
                else
                    line="[quantum] ${frames:i:1} downloading - ${elapsed}s"
                fi
                printf '\r%-78.78s' "$line"
                drew=1
            elif (( pct >= 0 )); then
                step=$(( pct / 10 ))
                if (( step != last_step )); then
                    last_step=$step
                    info "downloading ${pct}% - $(mib "$got") / $(mib "$total") MB${spd_str} (${elapsed}s)"
                fi
            elif (( can_size )) && (( elapsed > 0 )) && (( elapsed % 30 == 0 )); then
                info "downloading - $(mib "$got") MB${spd_str} (${elapsed}s)"
            fi

            if (( can_size )) && (( win_n > watch_win )) && ! { [[ -n "$total" ]] && (( total > 0 && got >= total )); }; then
                old_idx=$(( (win_n - 1 - watch_win) % ring_cap ))
                dt=$(( now - ${time_hist[$old_idx]:-$now} ))
                if (( dt >= watch_win )); then
                    delta=$(( got - ${hist[$old_idx]:-$got} ))
                    min_delta=$(( DOWNLOAD_MIN_BPS * dt ))
                    if (( delta < min_delta )); then
                        aborted_slow=1
                        kill "$pid" 2>/dev/null || true
                        break
                    fi
                fi
            fi
            sleep 1
        done
    fi

    wait "$pid" || status=$?
    elapsed=$((SECONDS - start))
    got=0
    if (( can_size )); then
        got="$(size_of "$dest")"
        if [[ ! "$got" =~ ^[0-9]+$ ]]; then got=0; fi
    fi
    if (( drew )); then printf '\r%-78.78s\r' ''; fi
    if (( status == 0 )); then
        if (( can_size && elapsed > 0 )); then
            bps=$(( got / elapsed ))
            info "downloaded $(mib "$got") MB in ${elapsed}s ($(fmt_speed "$bps"))"
        else
            info "downloaded $(mib "$got") MB in ${elapsed}s"
        fi
    elif (( aborted_slow )); then
        warn "download stalled or too slow (< $(fmt_speed "$DOWNLOAD_MIN_BPS") over ${watch_win}s)"
    elif [[ -s "$errfile" ]]; then
        err_msg="$(head -n 1 "$errfile" | tr -d '\r' || true)"
        if [[ -n "$err_msg" ]]; then warn "$err_msg"; fi
    fi
    rm -f "$errfile"
    return "$status"
}

arch_tag() {
    case "$(uname -m)" in
        x86_64) printf 'amd64';;
        aarch64|arm64) printf 'arm64';;
        *) die "unsupported architecture: $(uname -m)";;
    esac
}

# resolve_pick KIND: ask GitHub for a release tag and print it, or return 1
# — never a guess. KIND "release" is the version a plain install gets; KIND
# "dev" is the newest Dev build. A Dev build is tagged v0.0.0-dev.<date>.<sha>
# (publication rule of 2026-12-06) and is never what a plain install takes.
# All probes are bounded; a filtered one is skipped:
#   release — the version file on raw (kept by the release workflow at the
#             version a plain install gets), the public feed, then the API;
#   dev     — the public feed, then the API.
# In a feed or an API listing "release" takes the first tag that is not a
# Dev build, "dev" the first tag that is one. Only vX.Y.Z with an optional
# pre-release part is believed.
resolve_pick() { # kind
    local kind="$1" out url probe tag
    local -a tags probes=(
        "marker|https://raw.githubusercontent.com/${REPO}/main/latest-release.txt"
        "feed|https://github.com/${REPO}/releases.atom"
        "api|https://api.github.com/repos/${REPO}/releases?per_page=30"
    )
    [[ "$kind" == dev ]] && probes=("${probes[@]:1}")
    for probe in "${probes[@]}"; do
        url="${probe#*|}"
        if have curl; then
            out="$(trun 20 curl -fsSL --connect-timeout 8 --retry 0 "$url" 2>/dev/null || true)"
        elif have wget; then
            out="$(trun 20 wget -qO- --timeout=15 "$url" 2>/dev/null || true)"
        else
            return 1
        fi
        if [[ "${probe%%|*}" == marker ]]; then
            out="$(printf '%s' "$out" | head -n1 | tr -d ' \r' || true)"
            if [[ "$out" =~ ^v[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?$ && "$out" != *-dev.* ]]; then
                printf '%s' "$out"; return 0
            fi
            continue
        fi
        # Every tag of the listing, in its order — whether GitHub spreads the
        # entries over lines or puts them all on one.
        if [[ "${probe%%|*}" == feed ]]; then
            mapfile -t tags < <(printf '%s' "$out" | grep -o '/releases/tag/[^"<]*"' | sed 's|^/releases/tag/||; s|"$||')
        else
            mapfile -t tags < <(printf '%s' "$out" | grep -o '"tag_name"[[:space:]]*:[[:space:]]*"[^"]*"' \
                | sed 's/^"tag_name"[[:space:]]*:[[:space:]]*"\(.*\)"$/\1/')
        fi
        for tag in "${tags[@]:-}"; do
            [[ -n "$tag" ]] || continue
            [[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?$ ]] || continue
            if [[ "$kind" == dev ]]; then
                [[ "$tag" == *-dev.* ]] || continue
            else
                [[ "$tag" != *-dev.* ]] || continue
            fi
            printf '%s' "$tag"; return 0
        done
    done
    return 1
}

resolve_version()     { resolve_pick release; }
resolve_version_dev() { resolve_pick dev; }

usage() { sed -n '3,52p' "$0" | grep -E '^#' | sed 's/^# \{0,1\}//'; }

AGENT_INSTALL_URL="https://raw.githubusercontent.com/Dark-modem/quantum-agent/main/install-agent.sh"

FORCE_VERSION=""
DEV_SCRIPT=0
PASSTHROUGH=()
while [[ $# -gt 0 ]]; do
    case "$1" in
        --agent)    # Refused before sudo and before any download: the agent
                    # installer is a separate script with its own release chain.
                    die "the agent has its own installer; this one is for the panel. On the tunnel server run:
  bash <(curl -fsSL $AGENT_INSTALL_URL) --server https://<panel-host>[:7443]/<base> --token TOKEN";;
        --version)  [[ -n "${2:-}" ]] || die "--version needs a value (e.g. v1.0.0-alpha.1)"
                    FORCE_VERSION="$2"; shift 2;;
        --dev)      DEV_SCRIPT=1; shift;;           # the dev branch's own installer
        --dev-build) FORCE_VERSION="dev"; shift;;   # the newest published Dev build
        --script-version) printf '%s %s\n' "$SCRIPT_NAME" "$SCRIPT_VERSION"; exit 0;;
        -h|--help)  usage; exit 0;;
        *)          PASSTHROUGH+=("$1"); shift;;
    esac
done

# ---------------------------------------------------------------------------
# --dev: the dev branch's OWN installer (owner's rule 2026-12-08 — a script
# change needs no rebuild, so the dev script is fetched and continued with;
# the release a plain install gets is unchanged). The fetched copy runs
# WITHOUT --dev and QUANTUM_DEV_SCRIPT=1 keeps a second fetch from ever
# starting: a dev installer that is already running simply installs.
# An answer that is not the installer is never run.
# ---------------------------------------------------------------------------
if (( DEV_SCRIPT )); then
    if [[ "${QUANTUM_DEV_SCRIPT:-}" == 1 ]]; then
        info "already the dev branch installer ($SCRIPT_VERSION) — continuing"
    else
        DEV_SH_URL="https://raw.githubusercontent.com/${REPO}/dev/install.sh"
        have curl || have wget || die "cannot fetch the dev branch installer (no curl, no wget)"
        DEV_SELF="$(mktemp -t quantum-dev-install.XXXXXX.sh)" \
            || die "cannot create a temp file for the dev branch installer"
        download "$DEV_SH_URL" "$DEV_SELF" || die "cannot fetch the dev branch installer ($DEV_SH_URL).
  Nothing was changed. Run the plain command for the current release, or --dev-build for a published Dev build."
        grep -Fq 'SCRIPT_NAME="install.sh"' "$DEV_SELF" \
            || die "the answer from $DEV_SH_URL is not the installer (filtered, or the file moved) — nothing was changed"
        DEV_VER="$(sed -n 's/^SCRIPT_VERSION="\(.*\)"$/\1/p' "$DEV_SELF" | head -n1 || true)"
        info "switching to the dev branch installer ${DEV_VER:-(version unknown)}"
        DEV_ARGS=()
        if [[ ${#PASSTHROUGH[@]} -gt 0 ]]; then DEV_ARGS+=("${PASSTHROUGH[@]}"); fi
        if [[ -n "$FORCE_VERSION" ]]; then DEV_ARGS+=("--version" "$FORCE_VERSION"); fi
        QUANTUM_DEV_SCRIPT=1 exec bash "$DEV_SELF" ${DEV_ARGS[@]+"${DEV_ARGS[@]}"}
    fi
fi

# A version pin selects the bundle; it is not an install action. Preserve
# menu entry with no operator actions, even if stdin is redirected.
# Carry the actual terminal decision through sudo and the handoff.
if [[ ${#PASSTHROUGH[@]} -eq 0 ]]; then
    if [[ -t 0 || "${QUANTUM_FORCE_MENU:-}" == 1 ]] || ( : </dev/tty ) 2>/dev/null; then
        PASSTHROUGH+=(--menu)
    fi
fi

# ---------------------------------------------------------------------------
# stage + sudo re-exec: `bash <(curl ...)` gives $0=/dev/fd/N which sudo's
# child cannot read — cache the script to a real file first (copy or re-fetch).
# ---------------------------------------------------------------------------
if [[ $EUID -ne 0 ]]; then
    have sudo || die "not root and no sudo available"
    SELF="$(mktemp -t quantum-install.XXXXXX.sh)"
    if [[ -r "$0" && -s "$0" ]] && cp -f "$0" "$SELF" 2>/dev/null && [[ -s "$SELF" ]]; then
        :
    else
        have curl || have wget || die "cannot stage the installer for sudo (no curl/wget, unreadable \$0=$0)"
        download "$INSTALL_SH_URL" "$SELF" || die "cannot re-fetch $INSTALL_SH_URL to stage for sudo"
    fi
    REEXEC_ARGS=()
    if [[ ${#PASSTHROUGH[@]} -gt 0 ]]; then REEXEC_ARGS+=("${PASSTHROUGH[@]}"); fi
    if [[ -n "$FORCE_VERSION" ]]; then REEXEC_ARGS+=("--version" "$FORCE_VERSION"); fi
    info "not root — re-executing with sudo"
    exec sudo bash "$SELF" "${REEXEC_ARGS[@]}"
fi

ARCH="$(arch_tag)"
VERSION="${FORCE_VERSION:-}"
if [[ -z "$VERSION" ]]; then
    if ! VERSION="$(resolve_version)"; then
        warn "cannot resolve the newest release (network? mirrors filtered?)"
        VERSION=""
    fi
elif [[ "$VERSION" == "dev" ]]; then
    if ! VERSION="$(resolve_version_dev)"; then
        die "cannot resolve the newest Dev build (none is published, or the network filters GitHub).
  Nothing was changed. Use --dev for the dev branch's own installer, --version vX.Y.Z for one release, or the plain command for the current one."
    fi
fi
if [[ -n "$VERSION" ]]; then
    [[ "$VERSION" =~ ^v[0-9] ]] || die "bad version: $VERSION"
fi

# ---------------------------------------------------------------------------
# fetch + verify the bundle (sha256 gate; ed25519 when openssl is present).
# NETWORK failures return 1; VERIFICATION failures stay FATAL — a bad
# hash or signature is never "offline".
# ---------------------------------------------------------------------------
fetch_bundle() {
    BASE="https://github.com/${REPO}/releases/download/${VERSION}"
    ZIP="quantum-bundle-${VERSION}.zip"
    info "release ${VERSION} ($(uname -m) → linux/${ARCH}) — https://github.com/${REPO}/releases/tag/${VERSION}"
    # The bundle is 24 MB + ~61 MB unpacked. /tmp is often a small tmpfs and
    # a failed run leaves the tree behind; use /var/tmp and check space before
    # curl writes 16 KB and dies with "Failure writing output" (exit 23).
    local root avail
    root=/var/tmp
    [[ -d "$root" && -w "$root" ]] || root="${TMPDIR:-/tmp}"
    find "$root" -maxdepth 1 -type d -name 'quantum-install.*' -mmin +30 -exec rm -rf {} + 2>/dev/null || true
    TMP="$(mktemp -d "$root/quantum-install.XXXXXX")" || { warn "cannot create a temp directory under $root"; return 1; }
    avail="$(df -Pk "$TMP" 2>/dev/null | awk 'NR==2{print $4}')"
    if [[ -n "$avail" ]] && (( avail < 131072 )); then
        warn "only ${avail}K free on $root — the bundle and its unpacked tree need about 128MB"
        warn "free space first: rm -rf $root/quantum-install.*; df -h $root"
        rm -rf "$TMP"
        return 1
    fi
    info "downloading $ZIP"
    download_progress "$BASE/$ZIP" "$TMP/$ZIP" || { warn "download failed: $ZIP"; rm -rf "$TMP"; return 1; }
    download "$BASE/SHA256SUMS" "$TMP/SHA256SUMS" || { warn "download failed: SHA256SUMS (refusing an unverified bundle)"; rm -rf "$TMP"; return 1; }
    WANT="$(trun 10 awk -v a="$ZIP" '$2==a || $2=="*"a {print $1}' "$TMP/SHA256SUMS")"
    [[ -n "$WANT" ]] || die "SHA256SUMS has no entry for $ZIP"
    GOT="$(trun 60 sha256sum "$TMP/$ZIP" | awk '{print $1}')"
    [[ "$GOT" == "$WANT" ]] || die "bundle sha256 MISMATCH (expected $WANT, got $GOT)"
    info "bundle sha256 verified: ${GOT:0:16}…"
    if have openssl \
        && download "$BASE/signing-public.pem" "$TMP/signing-public.pem" \
        && download "$BASE/SHA256SUMS.sig" "$TMP/SHA256SUMS.sig"; then
        if trun 15 openssl pkeyutl -verify -rawin -pubin -inkey "$TMP/signing-public.pem" \
            -in "$TMP/SHA256SUMS" -sigfile "$TMP/SHA256SUMS.sig" >/dev/null 2>&1; then
            info "SHA256SUMS ed25519 signature verified against the release key"
        else
            die "SHA256SUMS signature FAILED verification against signing-public.pem — do not install"
        fi
    else
        warn "openssl or the signature assets unavailable — proceeding on the sha256 gate only"
    fi

    info "unpacking the bundle"
    if have unzip; then trun 60 unzip -q "$TMP/$ZIP" -d "$TMP"
    elif have python3; then trun 60 python3 -m zipfile -e "$TMP/$ZIP" "$TMP"
    else die "need unzip or python3 to unpack the bundle"; fi
    BDIR="$TMP/quantum-bundle-${VERSION}"
    [[ -f "$BDIR/install-panel.sh" ]] || die "bundle is missing install-panel.sh — refusing"

    # checksum from the bundle's SIGNED checksums.txt (the inner installer
    # re-verifies the binary against it before touching anything)
    SUMS="$BDIR/bin/checksums.txt"
    [[ -f "$SUMS" ]] || die "bundle is missing bin/checksums.txt"
    BIN_ASSET="quantum-panel-linux-${ARCH}"
    CHK="$(trun 10 awk -v a="$BIN_ASSET" '$2==a || $2=="*"a {print $1}' "$SUMS")"
    [[ -n "$CHK" ]] || die "bundle checksums.txt has no entry for $BIN_ASSET"
    return 0
}

# A stored installer is NEVER run automatically when a release target is
# known: that silently reopened the old v1.6.2 menu on filtered networks
# (human report 2026-12-01). It stays available for explicit local actions.
STORED_INSTALLER="/etc/quantum-panel/install-panel.sh"

if [[ -z "$VERSION" ]]; then
    die "cannot resolve the newest release (the raw version file, the releases feed and api.github.com are unreachable).
  Nothing was changed. Use a verified offline bundle (see --help), or run the stored installer explicitly for local actions:
    sudo bash $STORED_INSTALLER --menu"
fi

if ! fetch_bundle; then
    [[ -n "${TMP:-}" ]] && rm -rf "$TMP"
    die "cannot download the $VERSION bundle (network, disk space, or GitHub release assets filtered).
  The stored installer was NOT run: it may be older than $VERSION.
  Offline: copy quantum-bundle-$VERSION.zip to this host and run its install-panel.sh.
  Local actions with the stored installer: sudo bash $STORED_INSTALLER --menu"
fi

info "handing over to the bundle's install-panel.sh"
QUANTUM_INSTALLER_SOURCE=bundle exec bash "$BDIR/install-panel.sh" \
    --binary "$BDIR/bin/$BIN_ASSET" --checksum "$CHK" --version "$VERSION" ${PASSTHROUGH[@]+"${PASSTHROUGH[@]}"}
