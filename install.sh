#!/usr/bin/env bash
###############################################################################
# install.sh — Quantum one-line installer (installs FROM GitHub releases)
#
# PANEL (the management server — never in the data path):
#   sudo bash install.sh
#   or the true one-liner:
#   bash <(curl -fsSL https://raw.githubusercontent.com/Dark-modem/quantum-panel/main/install.sh)
#
# AGENT (every tunnel server):
#   sudo bash install.sh --agent --server https://<panel-host>:7443[/base] \
#        --token-file ./enroll-token
#   (token via env instead: sudo QUANTUM_ENROLL_TOKEN=... bash install.sh --agent ...)
#
# What it does:
#   1. resolves the release version — the NEWEST published release on
#      Dark-modem/quantum-panel INCLUDING pre-releases (override: --version vX.Y.Z);
#   2. downloads the offline bundle zip + SHA256SUMS from that release,
#      verifies the bundle sha256 against SHA256SUMS, and — when openssl is
#      present — verifies the SHA256SUMS ed25519 signature against the
#      release's signing-public.pem (fail-closed on a BAD signature);
#   3. unpacks the bundle and hands over to the PROVEN installer shipped in
#      it (install-panel.sh / install-agent.sh — the same scripts the
#      offline bundle has always used), pointing them at the bundle binary
#      with the checksum from the bundle's own SIGNED checksums.txt;
#   4. the inner installer does the rest: hardened systemd unit, TLS cert,
#      admin credential (auto-generated password stored at
#      /etc/quantum-panel/initial-admin-password, 0600 — READ IT, then
#      delete the file), tagged additive firewall rule, service start +
#      verify, and prints the login URL.
#
# Passthrough: every other flag (e.g. --port --tls-port --base-path
# --username --password-file --generate-password, or for agents --name
# --role --ssh-port --open --enable-firewall) goes verbatim to the inner
# installer. Unknown flags fail there loudly. For the panel, --domain FQDN
# is REQUIRED: the panel binds loopback behind a hardened nginx reverse
# proxy with a real ACME certificate (nginx-only; there is no IP mode and
# no self-signed TLS — a failed issuance leaves the panel closed).
#
# Offline alternative: fetch quantum-bundle-<version>.zip once (verify with
# scripts/verify-bundle.sh) and run its installers directly — no GitHub
# needed at install time.
#
# The wrapper has its OWN version (SCRIPT_VERSION), independent of the panel
# release it fetches; --script-version prints it.
# Iran field: probes are bounded. The release version is resolved from the
# GitHub API, then the public releases feed, then a version file on raw —
# a filtered API never falls back to an old stored installer.
# The stored installer is only ever run when the operator invokes it directly.
###############################################################################
set -euo pipefail
export LC_ALL=C

SCRIPT_NAME="install.sh"
# The wrapper's OWN version — independent of the panel release it fetches
# (human order 2026-11-30). Bump on every wrapper change.
SCRIPT_VERSION="v1.2.1"
REPO="Dark-modem/quantum-panel"
INSTALL_SH_URL="https://raw.githubusercontent.com/${REPO}/main/install.sh"

# Keep progress brief; the panel installer owns all screen rendering.
info()  { printf '[quantum] %s\n' "$*"; }
warn()  { printf '[quantum] WARN: %s\n' "$*" >&2; }
die()   { printf '[quantum] ERROR: %s\n' "$*" >&2; exit 1; }
have()  { command -v "$1" >/dev/null 2>&1; }
trun()  { timeout --kill-after=5 "$1" "${@:2}"; }

download() {
    # Iran field: mirrors may be FILTERED (packets dropped, not refused) —
    # short connect timeout + a single retry so a dead mirror fails fast.
    if have curl; then trun 300 curl -fsSL --retry 1 --connect-timeout 8 "$1" -o "$2"
    else trun 300 wget -qO "$2" "$1"; fi
}

arch_tag() {
    case "$(uname -m)" in
        x86_64) printf 'amd64';;
        aarch64|arm64) printf 'arm64';;
        *) die "unsupported architecture: $(uname -m)";;
    esac
}

# The panel channel includes prereleases. If its feed is unavailable, open
# the stored menu rather than guessing a target via the stable-only redirect.
# Keep the existing agent lookup fallback. All probes are bounded.
resolve_version() {
    local out
    if have curl; then
        # Prefer the atom feed and the raw file: a filtered network can cache
        # api.github.com and hand back an older tag (seen 2026-12-01: the API
        # said alpha.22 while alpha.23 was the current release).
        out="$(trun 20 curl -fsSL --connect-timeout 8 --retry 0 "https://github.com/${REPO}/releases.atom" 2>/dev/null \
            | sed -n 's:.*/releases/tag/\([^"<]*\)".*:\1:p' | head -n1 || true)"
        if [[ "$out" =~ ^v[0-9] ]]; then printf '%s' "$out"; return 0; fi
        out="$(trun 15 curl -fsSL --connect-timeout 8 --retry 0 "https://raw.githubusercontent.com/${REPO}/main/latest-release.txt" 2>/dev/null \
            | head -n1 | tr -d ' \r' || true)"
        if [[ "$out" =~ ^v[0-9] ]]; then printf '%s' "$out"; return 0; fi
        out="$(trun 25 curl -fsSL --connect-timeout 8 --retry 0 "https://api.github.com/repos/${REPO}/releases?per_page=1" 2>/dev/null \
            | sed -n 's/.*"tag_name"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n1 || true)"
        if [[ "$out" =~ ^v[0-9] ]]; then printf '%s' "$out"; return 0; fi
        [[ $AGENT -eq 1 ]] || return 1
        out="$(trun 20 curl -fsSL --connect-timeout 8 "https://github.com/${REPO}/releases/latest" -o /dev/null -w '%{url_effective}' 2>/dev/null || true)"
        out="${out##*/}"
        if [[ "$out" =~ ^v[0-9] ]]; then printf '%s' "$out"; return 0; fi
    elif have wget; then
        out="$(trun 20 wget -qO- "https://github.com/${REPO}/releases.atom" 2>/dev/null \
            | sed -n 's:.*/releases/tag/\([^"<]*\)".*:\1:p' | head -n1 || true)"
        if [[ "$out" =~ ^v[0-9] ]]; then printf '%s' "$out"; return 0; fi
        out="$(trun 15 wget -qO- "https://raw.githubusercontent.com/${REPO}/main/latest-release.txt" 2>/dev/null \
            | head -n1 | tr -d ' \r' || true)"
        if [[ "$out" =~ ^v[0-9] ]]; then printf '%s' "$out"; return 0; fi
        out="$(trun 25 wget -qO- "https://api.github.com/repos/${REPO}/releases?per_page=1" 2>/dev/null \
            | sed -n 's/.*"tag_name"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n1 || true)"
        if [[ "$out" =~ ^v[0-9] ]]; then printf '%s' "$out"; return 0; fi
    fi
    return 1
}

usage() { sed -n '3,50p' "$0" | grep -E '^#' | sed 's/^# \{0,1\}//'; }

AGENT=0 FORCE_VERSION=""
PASSTHROUGH=()
while [[ $# -gt 0 ]]; do
    case "$1" in
        --agent)    AGENT=1; shift;;
        --version)  [[ -n "${2:-}" ]] || die "--version needs a value (e.g. v1.0.0-alpha.1)"
                    FORCE_VERSION="$2"; shift 2;;
        --script-version) printf '%s %s\n' "$SCRIPT_NAME" "$SCRIPT_VERSION"; exit 0;;
        -h|--help)  usage; exit 0;;
        *)          PASSTHROUGH+=("$1"); shift;;
    esac
done

# A version pin selects the bundle; it is not an install action. Preserve
# menu entry with no operator actions, even if stdin is redirected.
# Carry the actual terminal decision through sudo and either handoff.
if [[ $AGENT -eq 0 && ${#PASSTHROUGH[@]} -eq 0 ]]; then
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
    if [[ $AGENT -eq 1 ]]; then REEXEC_ARGS+=("--agent"); fi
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
fi
if [[ -n "$VERSION" ]]; then
    [[ "$VERSION" =~ ^v[0-9] ]] || die "bad version: $VERSION"
fi

if [[ $AGENT -eq 1 ]]; then
    # install-agent.sh REQUIRES --server; fail early with the exact shape.
    # NB: never write "${arr[@]:-}" — on an empty array the :- default yields
    # ONE empty-string element (the bug that shipped "unknown argument: ").
    has_server=0
    if [[ ${#PASSTHROUGH[@]} -gt 0 ]]; then
        for a in "${PASSTHROUGH[@]}"; do
            if [[ "$a" == "--server" ]]; then has_server=1; fi
        done
    fi
    if [[ $has_server -ne 1 ]]; then
        die "--agent needs --server https://<panel-host>:7443[/base] (and --token-file ./enroll-token or QUANTUM_ENROLL_TOKEN)"
    fi
fi

# ---------------------------------------------------------------------------
# fetch + verify the bundle (sha256 gate; ed25519 when openssl is present).
# NETWORK failures return 1 (only menu entry and local actions may fall back);
# VERIFICATION failures stay FATAL — a bad hash/signature is never "offline".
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
    download "$BASE/$ZIP" "$TMP/$ZIP" || { warn "download failed: $ZIP"; rm -rf "$TMP"; return 1; }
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
    [[ -f "$BDIR/install-panel.sh" && -f "$BDIR/install-agent.sh" ]] || die "bundle is missing the installers — refusing"

    # checksum from the bundle's SIGNED checksums.txt (the inner installer
    # re-verifies the binary against it before touching anything)
    SUMS="$BDIR/bin/checksums.txt"
    [[ -f "$SUMS" ]] || die "bundle is missing bin/checksums.txt"
    if [[ $AGENT -eq 1 ]]; then BIN_ASSET="quantum-agent-linux-${ARCH}"; else BIN_ASSET="quantum-panel-linux-${ARCH}"; fi
    CHK="$(trun 10 awk -v a="$BIN_ASSET" '$2==a || $2=="*"a {print $1}' "$SUMS")"
    [[ -n "$CHK" ]] || die "bundle checksums.txt has no entry for $BIN_ASSET"
    return 0
}

# A stored installer is NEVER run automatically when a release target is
# known: that silently reopened the old v1.6.2 menu on filtered networks
# (human report 2026-12-01). It stays available for explicit local actions.
STORED_INSTALLER="/etc/quantum-panel/install-panel.sh"

if [[ -z "$VERSION" ]]; then
    die "cannot resolve the newest release (api.github.com, the releases feed and the raw version file are unreachable).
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

info "handing over to the bundle's $([[ $AGENT -eq 1 ]] && printf install-agent.sh || printf install-panel.sh)"
if [[ $AGENT -eq 1 ]]; then
    exec bash "$BDIR/install-agent.sh" --binary "$BDIR/bin/$BIN_ASSET" --checksum "$CHK" ${PASSTHROUGH[@]+"${PASSTHROUGH[@]}"}
else
    QUANTUM_INSTALLER_SOURCE=bundle exec bash "$BDIR/install-panel.sh" \
        --binary "$BDIR/bin/$BIN_ASSET" --checksum "$CHK" --version "$VERSION" ${PASSTHROUGH[@]+"${PASSTHROUGH[@]}"}
fi
