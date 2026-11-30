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
# puts it behind a hardened nginx reverse proxy with a real ACME
# certificate (panel binds loopback; failed issuance falls back to IP mode).
#
# Offline alternative: fetch quantum-bundle-<version>.zip once (verify with
# scripts/verify-bundle.sh) and run its installers directly — no GitHub
# needed at install time.
#
# The wrapper has its OWN version (SCRIPT_VERSION), independent of the panel
# release it fetches; --script-version prints it.
# Iran field: GitHub mirrors may be FILTERED — every probe is short-bounded,
# and a failed fetch falls back to the STORED installer (/etc/quantum-panel/
# install-panel.sh) so the interactive menu ALWAYS opens.
###############################################################################
set -euo pipefail
export LC_ALL=C
# clean slate on a real terminal (clear screen + scrollback): the MOTD and
# previous shell noise must not share the screen with the installer.
[[ -t 1 ]] && printf '\e[2J\e[3J\e[H' || true

SCRIPT_NAME="install.sh"
# The wrapper's OWN version — independent of the panel release it fetches
# (human order 2026-11-30). Bump on every wrapper change.
SCRIPT_VERSION="v1.1.2"
REPO="Dark-modem/quantum-panel"
INSTALL_SH_URL="https://raw.githubusercontent.com/${REPO}/main/install.sh"

# Instant visual header (field feedback #2: the logo must appear IMMEDIATELY,
# before the bundle download) + an early already-installed notice, so an
# operator re-running the installer knows what the download is FOR.
if [[ -t 1 ]]; then
    printf '\e[1;96m  ┌───────────────────────────────────────────────┐\e[0m\n'
    printf '\e[1;96m  │   QUANTUM  —  TUNNEL SYSTEM INSTALLER         │\e[0m\n'
    printf '\e[1;96m  └───────────────────────────────────────────────┘\e[0m\n'
    printf '\e[2m  installer %s (the full menu with the big logo opens in a moment)\e[0m\n\n' "$SCRIPT_VERSION"
else
    printf '[quantum] installer %s\n' "$SCRIPT_VERSION"
fi

# One short prefix for every line: the bundle installer does the real work
# (it prints the numbered steps and the percent); this wrapper only prints
# two or three lines around it.
info()  { printf '[quantum] %s\n' "$*"; }
warn()  { printf '[quantum] WARN: %s\n' "$*" >&2; }
die()   { printf '[quantum] ERROR: %s\n' "$*" >&2; exit 1; }
have()  { command -v "$1" >/dev/null 2>&1; }
trun()  { timeout --kill-after=5 "$1" "${@:2}"; }

# Dim the wrapper chatter on a real terminal so the header stays the focus.
if [[ -t 1 ]]; then
    info()  { printf '\e[2m[quantum] %s\e[0m\n' "$*"; }
    warn()  { printf '\e[1;33m[quantum] WARN: %s\e[0m\n' "$*" >&2; }
    die()   { printf '\e[1;31m[quantum] ERROR: %s\e[0m\n' "$*" >&2; exit 1; }
fi

# Early existing-install detection (field feedback #2): the operator may be
# re-running on an installed box — say so BEFORE the bundle download starts,
# so the wait reads as "fetching the update for the menu", not as a stall.
EXISTING_VER=""
if command -v quantum-panel >/dev/null 2>&1; then
    EXISTING_VER="$(trun 10 quantum-panel version 2>/dev/null | head -1 || true)"
    info "existing install detected: ${EXISTING_VER:-present} — the menu offers upgrade / reinstall / uninstall"
fi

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

# newest published release INCLUDING pre-releases (the /releases API lists
# them first by creation date; the /releases/latest redirect SKIPS
# pre-releases, so it is only the fallback once a stable exists).
# FAST probes (human order 2026-11-30): a filtered mirror must fail in
# seconds, never hold the menu hostage — each call is hard-bounded.
resolve_version() {
    local out
    if have curl; then
        out="$(trun 25 curl -fsSL --connect-timeout 8 --retry 0 "https://api.github.com/repos/${REPO}/releases?per_page=1" 2>/dev/null \
            | sed -n 's/.*"tag_name"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n1 || true)"
        if [[ "$out" =~ ^v[0-9] ]]; then printf '%s' "$out"; return 0; fi
        out="$(trun 20 curl -fsSL --connect-timeout 8 "https://github.com/${REPO}/releases/latest" -o /dev/null -w '%{url_effective}' 2>/dev/null || true)"
        out="${out##*/}"
        if [[ "$out" =~ ^v[0-9] ]]; then printf '%s' "$out"; return 0; fi
    elif have wget; then
        out="$(trun 25 wget -qO- "https://api.github.com/repos/${REPO}/releases?per_page=1" 2>/dev/null \
            | sed -n 's/.*"tag_name"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n1 || true)"
        if [[ "$out" =~ ^v[0-9] ]]; then printf '%s' "$out"; return 0; fi
    fi
    return 1
}

usage() { sed -n '3,47p' "$0" | grep -E '^#' | sed 's/^# \{0,1\}//'; }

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
        warn "cannot resolve the newest release (network? mirrors filtered?) — trying the stored installer"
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
# NETWORK failures return 1 (→ stored-installer fallback, menu still opens);
# VERIFICATION failures stay FATAL — a bad hash/signature is never "offline".
# ---------------------------------------------------------------------------
fetch_bundle() {
    BASE="https://github.com/${REPO}/releases/download/${VERSION}"
    ZIP="quantum-bundle-${VERSION}.zip"
    info "release ${VERSION} ($(uname -m) → linux/${ARCH}) — https://github.com/${REPO}/releases/tag/${VERSION}"
    TMP="$(mktemp -d -t quantum-install.XXXXXX)"
    info "downloading $ZIP"
    download "$BASE/$ZIP" "$TMP/$ZIP" || { warn "download failed: $ZIP"; return 1; }
    download "$BASE/SHA256SUMS" "$TMP/SHA256SUMS" || { warn "download failed: SHA256SUMS (refusing an unverified bundle)"; return 1; }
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

# Iran field (human order 2026-11-30): filtered mirrors must NEVER keep the
# menu from opening. When the online fetch fails and a stored installer
# exists, hand over to IT — uninstall works fully offline; install/upgrade
# retry the network only when the operator chooses them.
STORED_INSTALLER="/etc/quantum-panel/install-panel.sh"
fallback_stored() {
    if [[ $AGENT -eq 0 && -x "$STORED_INSTALLER" ]]; then
        warn "GitHub unreachable — running the STORED installer so the menu still opens (uninstall works offline; install/upgrade retry the network when chosen)"
        MENU_ARGS=()
        if [[ ${#PASSTHROUGH[@]} -eq 0 && -t 0 ]]; then MENU_ARGS=(--menu); fi
        exec bash "$STORED_INSTALLER" ${MENU_ARGS[@]+"${MENU_ARGS[@]}"} ${PASSTHROUGH[@]+"${PASSTHROUGH[@]}"}
    fi
    die "cannot fetch the bundle (network? mirrors filtered?) and no stored installer — use an offline bundle (see --help) or pass --version vX.Y.Z"
}

if [[ -n "$VERSION" ]] && fetch_bundle; then
    info "handing over to the bundle's $([[ $AGENT -eq 1 ]] && printf install-agent.sh || printf install-panel.sh)"
    if [[ $AGENT -eq 1 ]]; then
        exec bash "$BDIR/install-agent.sh" --binary "$BDIR/bin/$BIN_ASSET" --checksum "$CHK" ${PASSTHROUGH[@]+"${PASSTHROUGH[@]}"}
    else
        # Interactive menu: when the operator ran the one-liner with NO flags of
        # their own and is on a real terminal, tell the inner installer to open
        # its menu. The wrapper's own --binary/--checksum plumbing would
        # otherwise trip the menu's flag-less gate (the alpha.2 field bug: the
        # one-liner silently quick-installed instead of showing the menu).
        MENU_ARGS=()
        if [[ ${#PASSTHROUGH[@]} -eq 0 && -t 0 ]]; then MENU_ARGS=(--menu); fi
        if [[ ${#MENU_ARGS[@]} -gt 0 ]]; then info "interactive menu: choose what to do next (nothing is installed without your choice)"; fi
        exec bash "$BDIR/install-panel.sh" --binary "$BDIR/bin/$BIN_ASSET" --checksum "$CHK" ${MENU_ARGS[@]+"${MENU_ARGS[@]}"} ${PASSTHROUGH[@]+"${PASSTHROUGH[@]}"}
    fi
else
    fallback_stored
fi
