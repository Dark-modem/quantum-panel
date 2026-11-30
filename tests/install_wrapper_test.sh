#!/usr/bin/env bash
# Offline contract test: run a disposable wrapper copy as an unprivileged user.
set -euo pipefail
[[ $EUID -ne 0 ]] || { printf 'Run this test without root.\n' >&2; exit 1; }

wrapper="$(dirname -- "${BASH_SOURCE[0]}")/../install.sh"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
mkdir "$tmp/bin"
# Change only the privilege check and stored path. The child PATH is an allowlist.
# The dollar expressions in the replacements are literal code for the copy.
# shellcheck disable=SC2016
{
    sed -e 's@^if \[\[ \$EUID -ne 0 \]\]; then$@if [[ $TEST_UID -ne 0 ]]; then@' \
        -e 's@^STORED_INSTALLER="/etc/quantum-panel/install-panel.sh"$@STORED_INSTALLER="$FIXTURES/stored.sh"@' \
        "$wrapper" > "$tmp/install.sh"
    grep -Fxq 'if [[ $TEST_UID -ne 0 ]]; then' "$tmp/install.sh"
    grep -Fxq 'STORED_INSTALLER="$FIXTURES/stored.sh"' "$tmp/install.sh"
}
for tool in bash timeout awk grep head sed sha256sum mktemp cp uname unzip; do
    ln -s "$(command -v "$tool")" "$tmp/bin/$tool"
done

cat > "$tmp/bin/curl" <<'MOCK'
#!/bin/bash
printf 'curl\n' >> "$CASE_DIR/calls"
[[ $MODE != offline ]] || exit 1
url= dest=
while (($#)); do
    case "$1" in
        https://*) url=$1;;
        -o) dest=$2; shift;;
    esac
    shift
done
case "$url" in
    'https://api.github.com/repos/Dark-modem/quantum-panel/releases?per_page=1')
        [[ $MODE != api-unavailable ]] || exit 1
        printf '[{"tag_name":"%s"}]\n' "$LATEST";;
    https://github.com/Dark-modem/quantum-panel/releases/latest)
        printf 'https://github.com/Dark-modem/quantum-panel/releases/tag/%s' "$LATEST";;
    https://github.com/Dark-modem/quantum-panel/releases/download/*)
        asset=${url#*/releases/download/}
        if [[ $MODE == bad-digest && $asset == */SHA256SUMS ]]; then
            printf 'bad  quantum-bundle-%s.zip\n' "${asset%/*}" > "$dest"
        else
            cp "$FIXTURES/$asset" "$dest"
        fi;;
    *) exit 1;;
esac
MOCK
cat > "$tmp/bin/openssl" <<'MOCK'
#!/bin/bash
printf 'openssl\n' >> "$CASE_DIR/calls"
[[ $MODE != bad-signature ]]
MOCK
cat > "$tmp/bin/sudo" <<'MOCK'
#!/bin/bash
printf 'sudo\n' >> "$CASE_DIR/calls"
export TEST_UID=0
unset QUANTUM_FORCE_MENU
exec "$@"
MOCK
cat > "$tmp/bin/quantum-panel" <<'MOCK'
#!/bin/bash
printf 'installed-probe\n' >> "$CASE_DIR/calls"
MOCK
cat > "$tmp/stored.sh" <<'MOCK'
printf '%s\n' "${0##*/}" "${QUANTUM_INSTALLER_SOURCE:-unset}" "$@" > "$CASE_DIR/handoff"
MOCK
chmod +x "$tmp/bin/"{curl,openssl,sudo,quantum-panel} "$tmp/stored.sh"

latest=v1.2.3 pinned=v9.8.7
case "$(uname -m)" in
    x86_64) arch=amd64;;
    aarch64|arm64) arch=arm64;;
    *) printf 'Unsupported test architecture.\n' >&2; exit 1;;
esac
for release in "$latest" "$pinned"; do
    bundle="quantum-bundle-$release"
    root="$tmp/$release/$bundle"
    mkdir -p "$root/bin"
    for role in panel agent; do
        cp "$tmp/stored.sh" "$root/install-$role.sh"
        printf '%s %s stub binary\n' "$release" "$role" > "$root/bin/quantum-$role-linux-$arch"
    done
    (cd "$root/bin" && sha256sum quantum-* > checksums.txt)
    (cd "$tmp/$release" && zip -qr "$bundle.zip" "$bundle" && sha256sum "$bundle.zip" > SHA256SUMS)
    touch "$tmp/$release/signing-public.pem" "$tmp/$release/SHA256SUMS.sig"
done

count=0 checks=0 failures=0
run() {
    local terminal=$1 mode=$2 force=0 command
    shift 2
    count=$((count + 1))
    case_dir="$tmp/case-$count"
    mkdir -p "$case_dir/scratch"
    : > "$case_dir/calls"
    [[ $terminal != force ]] || force=1
    local -a env_cmd=(env -i "PATH=$tmp/bin" "TMPDIR=$case_dir/scratch" "FIXTURES=$tmp"
        "CASE_DIR=$case_dir" "LATEST=$latest" "MODE=$mode" "TEST_UID=${test_uid:-0}"
        "QUANTUM_FORCE_MENU=$force" SHELL=/bin/bash)
    case "$terminal" in
        tty|controlling-tty)
            printf -v command '%q ' /bin/bash "$tmp/install.sh" "$@"
            [[ $terminal != controlling-tty ]] || command+=' </dev/null'
            env_cmd+=("$(command -v script)" -q -e -c "$command" /dev/null);;
        *) env_cmd+=("$(command -v setsid)" --wait /bin/bash "$tmp/install.sh" "$@");;
    esac
    status=0
    "${env_cmd[@]}" </dev/null > "$case_dir/output" 2>&1 || status=$?
}
check() {
    local name=$1
    shift
    checks=$((checks + 1))
    if "$@"; then
        printf 'PASS %s\n' "$name"
    else
        printf 'FAIL %s (exit %s)\n' "$name" "$status" >&2
        # Make control sequences visible instead of sending them to the runner.
        sed -n l "$case_dir/output" >&2
        failures=$((failures + 1))
    fi
}
version_only() {
    [[ $status == 0 && ! -s "$case_dir/calls" && ! -e "$case_dir/handoff" ]] &&
        diff -u <(printf 'install.sh v1.1.3\n') "$case_dir/output"
}
handoff() {
    [[ $status == 0 && -f "$case_dir/handoff" ]] &&
        diff -u <(printf '%s\n' "$@") "$case_dir/handoff"
}
bundle_handoff() {
    local role=$1 release=$2 source=$3 binary="quantum-$1-linux-$arch" hash
    shift 3
    local -a extracted=("$case_dir/scratch"/quantum-install.*/"quantum-bundle-$release")
    read -r hash _ < <(sha256sum "$tmp/$release/quantum-bundle-$release/bin/$binary")
    handoff "install-$role.sh" "$source" --binary "${extracted[0]}/bin/$binary" --checksum "$hash" "$@"
}
refused() {
    [[ $status == 1 && ! -e "$case_dir/handoff" ]] &&
        grep -F '[quantum] ERROR:' "$case_dir/output" | grep -Fq -- "$1"
}
plain_progress() {
    ! grep -Fq -- $'\e' "$case_dir/output" &&
        grep -Fq 'downloading quantum-bundle-' "$case_dir/output" &&
        ! grep -Fq installed-probe "$case_dir/calls"
}

# Reporting the wrapper version must not probe a binary, fetch, re-exec or render.
test_uid=1000 run no-tty available --script-version
check 'script-version is one line with no side effects' version_only

run force available
check 'online implicit entry hands off the resolved version and one menu flag' \
    bundle_handoff panel "$latest" bundle --version "$latest" --menu
run controlling-tty available
check 'openable controlling tty with redirected stdin opens the same online menu' \
    bundle_handoff panel "$latest" bundle --version "$latest" --menu
run tty available
check 'tty stdin opens the same online menu' bundle_handoff panel "$latest" bundle --version "$latest" --menu
check 'wrapper prints progress with no terminal rendering or installed probe' plain_progress
run no-tty available
check 'no tty means a noninteractive online handoff' bundle_handoff panel "$latest" bundle --version "$latest"
run force available --version "$pinned"
check 'a pinned release is selected in the menu, not installed without prompting' \
    bundle_handoff panel "$pinned" bundle --version "$pinned" --menu
run no-tty available --version "$pinned"
check 'a pinned release remains noninteractive without a terminal' \
    bundle_handoff panel "$pinned" bundle --version "$pinned"
run force available --upgrade --version "$pinned"
check 'explicit upgrade uses the selected bundle and version' \
    bundle_handoff panel "$pinned" bundle --version "$pinned" --upgrade
run force available --menu
check 'explicit menu is not duplicated' bundle_handoff panel "$latest" bundle --version "$latest" --menu

test_uid=1000 run force available
check 'implicit menu survives sudo staging' bundle_handoff panel "$latest" bundle --version "$latest" --menu

run force offline
check 'offline implicit menu uses the stored source' handoff stored.sh stored --menu
run force api-unavailable
check 'unavailable prerelease feed does not silently select a stable panel release' handoff stored.sh stored --menu
run controlling-tty offline
check 'controlling tty opens the same stored menu' handoff stored.sh stored --menu
run no-tty offline --menu
check 'explicit menu can use the stored installer' handoff stored.sh stored --menu
run force offline --check
check 'local check stays noninteractive when stored' handoff stored.sh stored --check
run force offline --uninstall --purge-ssl
check 'local uninstall forwards the SSL purge flag' handoff stored.sh stored --uninstall --purge-ssl
run force offline --purge
check 'legacy purge alias can use the stored installer' handoff stored.sh stored --purge

run no-tty offline
check 'offline with no tty cannot try an implicit install from stored' refused 'cannot fetch'
run force offline --version "$pinned"
check 'unavailable pinned release fails instead of trying stored' refused "$pinned"
run force offline --version "$pinned" --menu
check 'a menu flag does not allow fallback from an explicit pin' refused "$pinned"
run force offline --upgrade --menu
check 'a menu flag does not allow fallback from an upgrade' refused 'cannot fetch'
run force offline --port 7443
check 'explicit install options cannot fall back' refused 'cannot fetch'
run force offline --purge-ssl
check 'explicit SSL purge retains the existing local uninstall semantics' handoff stored.sh stored --purge-ssl
run force bad-digest
check 'bad bundle digest never falls back' refused 'sha256 MISMATCH'
run force bad-signature
check 'failed attempted signature never falls back' refused 'signature FAILED'

agent=(--server https://example.invalid --name 'test agent')
run force available --agent --version "$pinned" "${agent[@]}"
check 'agent handoff preserves flags without panel version or source' bundle_handoff agent "$pinned" unset "${agent[@]}"
run force api-unavailable --agent "${agent[@]}"
check 'the separate agent release lookup still uses its existing fallback' bundle_handoff agent "$latest" unset "${agent[@]}"
run force offline --agent "${agent[@]}"
check 'agent never falls back to the stored panel installer' refused 'cannot fetch'

printf '%d cases, %d checks, %d failures\n' "$count" "$checks" "$failures"
((failures == 0))
