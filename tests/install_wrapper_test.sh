#!/usr/bin/env bash
# Offline contract test: run a disposable wrapper copy as an unprivileged user.
# The wrapper installs the PANEL only (v1.2.6). The agent has its own
# installer, so --agent is refused before sudo and before any download, and
# the stored installer is never run in place of a release. Under the
# publication rule of 2026-12-06 the version file on raw names the version a
# plain install gets and a Dev build is never it: --dev-build asks for one,
# --dev takes the dev branch's own installer (owner's rule 2026-12-08).
set -euo pipefail
[[ $EUID -ne 0 ]] || { printf 'Run this test without root.\n' >&2; exit 1; }

wrapper="$(dirname -- "${BASH_SOURCE[0]}")/../install.sh"
tmp="$(mktemp -d)"
staged_dirs=()
trap 'rm -rf "$tmp" ${staged_dirs[@]+"${staged_dirs[@]}"}' EXIT
mkdir "$tmp/bin"
real_mktemp=$(command -v mktemp)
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
real_timeout=$(command -v timeout)
for tool in bash awk grep head sed tr sha256sum cp rm uname unzip df find; do
    ln -s "$(command -v "$tool")" "$tmp/bin/$tool"
done
cat > "$tmp/bin/timeout" <<MOCK
#!/bin/bash
printf 'timeout %s\n' "\$*" >> "\$CASE_DIR/calls"
exec "$real_timeout" "\$@"
MOCK
chmod +x "$tmp/bin/timeout"
# The real mktemp, plus a record of the bundle directory the wrapper stages
# (under /var/tmp, which the test cannot tell apart from anyone else's).
cat > "$tmp/bin/mktemp" <<MOCK
#!/bin/bash
out=\$("$real_mktemp" "\$@") || exit
if [[ \${!#} == */quantum-install.XXXXXX ]]; then
    printf '%s\n' "\$out" > "\$CASE_DIR/staged"
    printf '%s\n' "\$out" >> "\$STAGED_LOG"
fi
printf '%s\n' "\$out"
MOCK

cat > "$tmp/bin/curl" <<'MOCK'
#!/bin/bash
shopt -s extglob
raw_args="$*"
url= dest=
while (($#)); do
    case "$1" in
        https://*) url=$1;;
        -o) dest=$2; shift;;
    esac
    shift
done
printf 'curl %s\n' "$url" >> "$CASE_DIR/calls"
if [[ $url == *.zip && -z $dest ]]; then
    :
elif [[ $url == *.zip ]]; then
    printf 'curl-bundle-opts %s\n' "$raw_args" >> "$CASE_DIR/calls"
fi
[[ $MODE != offline ]] || exit 1
case "$url" in
    https://github.com/Dark-modem/quantum-panel/releases.atom)
        [[ $MODE != @(feed-filtered|api-only) ]] || exit 1
        out='<feed>'
        nl=
        [[ -z $FEED_LINES ]] || nl=$'\n'
        for tag in ${FEED_TAGS:-$LATEST}; do
            out+="${nl}<entry><link href=\"https://github.com/Dark-modem/quantum-panel/releases/tag/$tag\"/></entry>"
        done
        printf '%s</feed>\n' "$out";;
    https://raw.githubusercontent.com/Dark-modem/quantum-panel/main/latest-release.txt)
        [[ $MODE != @(marker-filtered|api-only) ]] || exit 1
        printf '%s\n' "${MARKER_VERSION:-$LATEST}";;
    https://api.github.com/repos/Dark-modem/quantum-panel/releases?per_page=+([0-9]))
        [[ $MODE != api-unavailable ]] || exit 1
        out=
        nl=
        [[ -z $API_LINES ]] || nl=$'\n'
        for tag in ${FEED_TAGS:-$LATEST}; do
            # GitHub answers one release per line; a proxy may fold them.
            out+="${out:+,}${nl}  {\"tag_name\":\"$tag\",\"prerelease\":true}"
        done
        printf '[%s]\n' "$out";;
    https://github.com/Dark-modem/quantum-panel/releases/download/*)
        asset=${url#*/releases/download/}
        if [[ $MODE == bad-digest && $asset == */SHA256SUMS ]]; then
            printf 'bad  quantum-bundle-%s.zip\n' "${asset%/*}" > "$dest"
        else
            cp "$FIXTURES/$asset" "$dest"
        fi;;
    https://raw.githubusercontent.com/Dark-modem/quantum-panel/dev/install.sh)
        case "$MODE" in
            dev-filtered) exit 1;;
            dev-not-installer) printf '<html>404: Not Found</html>\n';;
            *) cp "$FIXTURES/dev-install.sh" "$dest";;
        esac;;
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
chmod +x "$tmp/bin/"{curl,openssl,sudo,quantum-panel,mktemp} "$tmp/stored.sh"

latest=v1.2.3 pinned=v9.8.7 dev=v0.0.0-dev.20261207.abc1234
case "$(uname -m)" in
    x86_64) arch=amd64;;
    aarch64|arm64) arch=arm64;;
    *) printf 'Unsupported test architecture.\n' >&2; exit 1;;
esac
for release in "$latest" "$pinned" "$dev"; do
    bundle="quantum-bundle-$release"
    root="$tmp/$release/$bundle"
    mkdir -p "$root/bin"
    cp "$tmp/stored.sh" "$root/install-panel.sh"
    printf '%s panel stub binary\n' "$release" > "$root/bin/quantum-panel-linux-$arch"
    (cd "$root/bin" && sha256sum quantum-* > checksums.txt)
    (cd "$tmp/$release" && if command -v zip >/dev/null; then zip -qr "$bundle.zip" "$bundle"
     else python3 -I -m zipfile -c "$bundle.zip" "$bundle"; fi
     sha256sum "$bundle.zip" > SHA256SUMS)
    touch "$tmp/$release/signing-public.pem" "$tmp/$release/SHA256SUMS.sig"
done
marker=https://raw.githubusercontent.com/Dark-modem/quantum-panel/main/latest-release.txt
api='https://api.github.com/repos/Dark-modem/quantum-panel/releases?per_page=30'

count=0 checks=0 failures=0
run() {
    local terminal=$1 mode=$2 force=0 command
    shift 2
    count=$((count + 1))
    case_dir="$tmp/case-$count"
    mkdir -p "$case_dir/scratch"
    : > "$case_dir/calls"
    rm -f "$tmp/staged-dirs"
    [[ $terminal != force ]] || force=1
    local -a env_cmd=(env -i "PATH=${test_path:-$tmp/bin}" "TMPDIR=$case_dir/scratch" "FIXTURES=$tmp"
        "CASE_DIR=$case_dir" "LATEST=$latest" "MODE=$mode" "TEST_UID=${test_uid:-0}"
        "MARKER_VERSION=${marker_version:-}" "FEED_TAGS=${feed_tags:-}" "STAGED_LOG=$tmp/staged-dirs"
        "API_LINES=${api_lines:-}" "FEED_LINES=${feed_lines:-}"
        "QUANTUM_FORCE_MENU=$force" SHELL=/bin/bash)
    [[ -z ${dl_min_bps:-} ]] || env_cmd+=("QUANTUM_DOWNLOAD_MIN_BPS=$dl_min_bps")
    [[ -z ${dl_stall_s:-} ]] || env_cmd+=("QUANTUM_DOWNLOAD_STALL_SECONDS=$dl_stall_s")
    [[ -z ${dl_max_s:-} ]] || env_cmd+=("QUANTUM_BUNDLE_TIMEOUT=$dl_max_s")
    [[ -z ${dev_script:-} ]] || env_cmd+=("QUANTUM_DEV_SCRIPT=$dev_script")
    case "$terminal" in
        tty|controlling-tty)
            printf -v command '%q ' /bin/bash "$tmp/install.sh" "$@"
            [[ $terminal != controlling-tty ]] || command+=' </dev/null'
            env_cmd+=("$(command -v script)" -q -e -c "$command" /dev/null);;
        *) env_cmd+=("$(command -v setsid)" --wait /bin/bash "$tmp/install.sh" "$@");;
    esac
    status=0
    "${env_cmd[@]}" </dev/null > "$case_dir/output" 2>&1 || status=$?
    # Everything the wrapper staged belongs to this test and is removed at exit.
    local d
    while IFS= read -r d; do staged_dirs+=("$d"); done < <(cat "$tmp/staged-dirs" 2>/dev/null)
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
output_has() { grep -Fq -- "$1" "$case_dir/output"; }
calls_has() { grep -Fq -- "$1" "$case_dir/calls"; }
calls_lack() { ! grep -Fq -- "$1" "$case_dir/calls"; }
no_calls() { [[ ! -s "$case_dir/calls" ]]; }
version_only() {
    [[ $status == 0 && ! -s "$case_dir/calls" && ! -e "$case_dir/handoff" ]] &&
        diff -u <(printf 'install.sh v1.2.6\n') "$case_dir/output"
}
handoff() {
    [[ $status == 0 && -f "$case_dir/handoff" ]] &&
        diff -u <(printf '%s\n' "$@") "$case_dir/handoff"
}
bundle_handoff() { # role release source args… — the bundle's installer got the signed checksum
    local release=$2 binary="quantum-panel-linux-$arch" hash staged
    staged="$(cat "$case_dir/staged")"
    read -r hash _ < <(sha256sum "$staged/quantum-bundle-$release/bin/$binary")
    handoff "install-$1.sh" "$3" --binary "$staged/quantum-bundle-$release/bin/$binary" \
        --checksum "$hash" --version "$release" "${@:4}"
}
refused() {
    [[ $status == 1 && ! -e "$case_dir/handoff" ]] &&
        grep -Fq '[quantum] ERROR:' "$case_dir/output" && grep -Fq -- "$1" "$case_dir/output"
}
plain_progress() {
    ! grep -Fq -- $'\e' "$case_dir/output" &&
        grep -Fq 'downloading quantum-bundle-' "$case_dir/output" &&
        ! grep -Fq installed-probe "$case_dir/calls"
}
no_stored_fallback() { # nothing was downloaded and the stored installer was not run
    calls_lack '/releases/download/' && [[ ! -e "$case_dir/handoff" ]]
}

# Reporting the wrapper version must not probe a binary, fetch, re-exec or render.
test_uid=1000 run no-tty available --script-version
check 'script-version is one line with no side effects' version_only
test_uid=1000 run no-tty available --help
check 'help shows the agent installer address and needs neither sudo nor network' \
    output_has 'https://raw.githubusercontent.com/Dark-modem/quantum-agent/main/install-agent.sh'
check '…without any call' no_calls

run force available
check 'online implicit entry hands off the resolved version and one menu flag' \
    bundle_handoff panel "$latest" bundle --menu
run controlling-tty available
check 'openable controlling tty with redirected stdin opens the same online menu' \
    bundle_handoff panel "$latest" bundle --menu
run tty available
check 'tty stdin opens the same online menu' bundle_handoff panel "$latest" bundle --menu
check 'wrapper prints progress with no terminal rendering or installed probe' plain_progress
check 'the bundle download reports its size when it finishes' output_has 'downloaded '
run no-tty available
check 'no tty means a noninteractive online handoff' bundle_handoff panel "$latest" bundle
run force available --version "$pinned"
check 'a pinned release is selected in the menu, not installed without prompting' \
    bundle_handoff panel "$pinned" bundle --menu
run no-tty available --version "$pinned"
check 'a pinned release remains noninteractive without a terminal' bundle_handoff panel "$pinned" bundle
run force available --upgrade --version "$pinned"
check 'explicit upgrade uses the selected bundle and version' \
    bundle_handoff panel "$pinned" bundle --upgrade
run force available --domain panel.example.test --port 7777 --generate-password
check 'install options go to the bundle installer unchanged' \
    bundle_handoff panel "$latest" bundle --domain panel.example.test --port 7777 --generate-password
run force available --menu --menu
check 'an explicit menu flag is passed once per occurrence, never invented twice' \
    bundle_handoff panel "$latest" bundle --menu --menu

test_uid=1000 run force available
check 'implicit menu survives sudo staging' bundle_handoff panel "$latest" bundle --menu
check '…and took sudo' calls_has sudo

# Resolution order: the version file on raw, then the feed, then the API
# (publication rule of 2026-12-06). Each is skipped only when it is
# filtered; none is consulted when an earlier one answered.
run no-tty available
check 'an answering version file is enough: the feed is not consulted' calls_lack 'releases.atom'
check '…nor the API' calls_lack "$api"
run no-tty marker-filtered
check 'a filtered version file falls back to the feed' bundle_handoff panel "$latest" bundle
check '…which was consulted' calls_has 'releases.atom'
marker_version=v0.0.1-marker run no-tty available
check 'a different value in the version file is used as it is: the file names the version' \
    output_has 'release v0.0.1-marker'
check '…and the feed is not asked to overrule it' calls_lack 'releases.atom'
run no-tty api-only
check 'version file and feed filtered fall back to the API' bundle_handoff panel "$latest" bundle
check '…which was consulted' calls_has "$api"
run no-tty api-only --version "$pinned"
check 'an explicit pin needs no lookup at all' bundle_handoff panel "$pinned" bundle
check '…and makes no lookup request' calls_lack "$api"

# A Dev build is never what a plain install takes; --dev asks for one.
# Each listing arrives twice: folded onto one line (a proxy may do that) and
# the way GitHub itself prints it, one entry per line.
for shape in folded lines; do
    [[ $shape != lines ]] || { feed_lines=1; api_lines=1; }
    feed_tags="$dev $latest"
    run no-tty marker-filtered
    check "a Dev build ahead of the release in the feed is skipped ($shape)" bundle_handoff panel "$latest" bundle
    run no-tty api-only
    check "…and in the API ($shape)" bundle_handoff panel "$latest" bundle
    marker_version=$dev run no-tty available
    check "a version file that names a Dev build is not believed: the feed answers ($shape)" bundle_handoff panel "$latest" bundle
    marker_version=
    run no-tty available --dev-build
    check "--dev-build resolves the newest Dev build ($shape)" bundle_handoff panel "$dev" bundle
    check '…without consulting the version file' calls_lack "$marker"
    run no-tty feed-filtered --dev-build
    check "a filtered feed → the API for a Dev build too ($shape)" bundle_handoff panel "$dev" bundle
    check '…which was consulted' calls_has "$api"
    run no-tty available --version dev
    check "--version dev is the same request ($shape)" bundle_handoff panel "$dev" bundle
    feed_lines=; api_lines=
done
feed_tags=$latest
run no-tty marker-filtered --dev-build
check '--dev-build with no Dev build published refuses' refused 'cannot resolve the newest Dev build'
check '…and downloads nothing' no_stored_fallback
feed_tags=

# --dev: the dev branch's OWN installer (owner's rule 2026-12-08 — a script
# change needs no rebuild). It is fetched once and continued with; the release
# a plain install gets is unchanged, and an answer that is not the installer
# is never run.
cp "$tmp/install.sh" "$tmp/dev-install.sh"
dev_url=https://raw.githubusercontent.com/Dark-modem/quantum-panel/dev/install.sh
dev_url_once() {
    local n
    n="$(grep -Fc "curl $dev_url" "$case_dir/calls" || true)"
    [[ $n == 1 ]]
}
run no-tty available --dev
check '--dev fetches the dev branch installer and continues with it' bundle_handoff panel "$latest" bundle
check '…and fetches it exactly once (never a loop)' dev_url_once
check '…and names the dev script it switched to' output_has 'switching to the dev branch installer v1.2.6'
run no-tty available --dev --version "$pinned"
check '--dev keeps an explicit version pin' bundle_handoff panel "$pinned" bundle
run no-tty available --dev --domain panel.example.test
check '--dev keeps the install options' bundle_handoff panel "$latest" bundle --domain panel.example.test
test_uid=1000 run no-tty available --dev
check '--dev survives sudo staging' bundle_handoff panel "$latest" bundle
check '…and took sudo' calls_has sudo
dev_script=1 run no-tty available --dev
check 'an installer that is already the dev one does not fetch again' bundle_handoff panel "$latest" bundle
check '…and says so' output_has 'already the dev branch installer'
check '…and made no dev request at all' calls_lack "$dev_url"
dev_script=''
run no-tty dev-filtered --dev
check '--dev refuses when the dev branch installer cannot be fetched' refused 'cannot fetch the dev branch installer'
check '…and downloads nothing' no_stored_fallback
run no-tty dev-not-installer --dev
check '--dev refuses an answer that is not the installer' refused 'is not the installer'
check '…and downloads nothing' no_stored_fallback

# No release target means no install — never the stored installer, never a guess.
for args in "" "--menu" "--check" "--uninstall --purge-ssl" "--purge"; do
    # shellcheck disable=SC2086
    run force offline $args
    check "offline without a version target refuses (${args:-no args})" refused 'cannot resolve the newest release'
    check '…without downloading anything or running the stored installer' no_stored_fallback
done
run no-tty offline --menu
check 'a menu flag does not turn an unresolvable release into the stored menu' \
    refused 'cannot resolve the newest release'
run no-tty api-unavailable
check 'an unavailable API changes nothing when the version file answers' bundle_handoff panel "$latest" bundle
check '…and nothing guesses through the stable-only redirect' calls_lack 'releases/latest'

run no-tty offline --version "$pinned"
check 'an unreachable pinned release fails instead of trying stored' refused 'cannot download'
run force offline --version "$pinned" --menu
check 'a menu flag does not allow fallback from an explicit pin' refused 'cannot download'
run force offline --upgrade --version "$pinned"
check 'an upgrade does not fall back either' refused 'cannot download'
run force offline --version "$pinned" --port 7443
check 'explicit install options cannot fall back' refused 'cannot download'
run force available --version
check 'an empty pin is refused' refused 'needs a value'
run force available --version bogus
check 'a malformed pin is refused' refused 'bad version: bogus'
run force bad-digest
check 'bad bundle digest never falls back' refused 'sha256 MISMATCH'
run force bad-signature
check 'failed attempted signature never falls back' refused 'signature FAILED'

agent_url=https://raw.githubusercontent.com/Dark-modem/quantum-agent/main/install-agent.sh
run force available --agent --server https://example.invalid --name 'test agent'
check '--agent is refused with the address of its own installer' refused "$agent_url"
check '…before any download' no_calls
check '…and names the shape it needs' output_has '--server https://<panel-host>[:7443]/<base> --token TOKEN'
test_uid=1000 run force available --agent --server https://example.invalid
check '…before sudo, for a normal user too' no_calls
check '…with the same refusal' refused "$agent_url"
run force available --server https://example.invalid --token t-fixture --agent
check '…wherever the flag stands' refused "$agent_url"
run force offline --agent --server https://example.invalid
check '…also when the network is down, with no request made' no_calls
test_uid=1000 run no-tty available --agent --version bogus
check '…and before any other argument is judged' refused "$agent_url"

# Smart download speed/stall guards: never cut off an active slow transfer
# at 300s, and abort 0 B/s stalls or ~1 KB/s crawls quickly.
bundle_opts_ok() {
    calls_has "3600 curl" && calls_lack "300 curl" &&
        calls_has "--speed-limit 10240" && calls_has "--speed-time 30"
}
run no-tty available
check 'bundle curl uses speed-limit 10240, speed-time 30, and 3600s ceiling (not 300s)' bundle_opts_ok

dl_min_bps=0 run no-tty available
check 'invalid zero speed limit is refused' refused 'invalid download limit'
dl_min_bps=''; dl_stall_s=abc run no-tty available
check 'invalid non-numeric stall window is refused' refused 'invalid download limit'
dl_stall_s=''

# Build an incompressible ~90 KB bundle fixture + wget-only bin (with sleep)
# to exercise the real polling watchdog against 0 B/s, 1 KB/s, and >10 KB/s.
slow_rel=v2.3.4
slow_bundle="quantum-bundle-$slow_rel"
slow_root="$tmp/$slow_rel/$slow_bundle"
mkdir -p "$slow_root/bin" "$tmp/wgetbin"
cp "$tmp/stored.sh" "$slow_root/install-panel.sh"
head -c 90000 /dev/urandom > "$slow_root/bin/quantum-panel-linux-$arch"
(cd "$slow_root/bin" && sha256sum quantum-* > checksums.txt)
(cd "$tmp/$slow_rel" && if command -v zip >/dev/null; then zip -qr "$slow_bundle.zip" "$slow_bundle"
 else python3 -I -m zipfile -c "$slow_bundle.zip" "$slow_bundle"; fi
 sha256sum "$slow_bundle.zip" > SHA256SUMS)
touch "$tmp/$slow_rel/signing-public.pem" "$tmp/$slow_rel/SHA256SUMS.sig"

for f in "$tmp/bin"/*; do
    base=${f##*/}
    [[ $base == curl ]] || ln -s "$f" "$tmp/wgetbin/$base"
done
ln -s "$(command -v sleep)" "$tmp/wgetbin/sleep"
ln -s "$(command -v dd)" "$tmp/wgetbin/dd"
cat > "$tmp/wgetbin/wget" <<'MOCK'
#!/bin/bash
url= dest=
while (($#)); do
    case "$1" in
        -O) dest=$2; shift;;
        https://*) url=$1;;
    esac
    shift
done
printf 'wget %s\n' "$url" >> "$CASE_DIR/calls"
case "$url" in
    https://raw.githubusercontent.com/Dark-modem/quantum-panel/main/latest-release.txt)
        printf '%s\n' "$LATEST";;
    https://github.com/Dark-modem/quantum-panel/releases/download/*)
        asset=${url#*/releases/download/}
        src="$FIXTURES/$asset"
        if [[ $asset != *.zip ]]; then
            cp "$src" "$dest"
            exit 0
        fi
        case "$MODE" in
            wget-stall)
                : > "$dest"
                sleep 15;;
            wget-slow1k)
                : > "$dest"
                for _ in 1 2 3 4 5 6 7 8 9 10; do
                    dd if="$src" bs=1024 count=1 status=none >> "$dest" 2>/dev/null || break
                    sleep 1
                done;;
            wget-slow-ok)
                : > "$dest"
                part=0
                total=$(find "$src" -maxdepth 0 -printf '%s')
                while (( part * 25000 < total )); do
                    dd if="$src" bs=25000 skip="$part" count=1 status=none >> "$dest" 2>/dev/null || break
                    part=$(( part + 1 ))
                    if (( part * 25000 < total )); then sleep 1; fi
                done;;
            *) cp "$src" "$dest";;
        esac;;
    *) exit 1;;
esac
MOCK
chmod +x "$tmp/wgetbin/wget"

prev_latest=$latest
latest=$slow_rel
test_path=$tmp/wgetbin dl_min_bps=10240 dl_stall_s=2 dl_max_s=30 run no-tty wget-stall
check '0 B/s stalled download is aborted with stall warning' refused 'cannot download'
check '…and reports the stall reason' output_has 'download stalled or too slow'

test_path=$tmp/wgetbin dl_min_bps=10240 dl_stall_s=2 dl_max_s=30 run no-tty wget-slow1k
check '1 KB/s crawl below floor is aborted quickly' refused 'cannot download'
check '…and reports the slow-speed reason' output_has 'download stalled or too slow'

test_path=$tmp/wgetbin dl_min_bps=10240 dl_stall_s=2 dl_max_s=30 run no-tty wget-slow-ok
check 'active ~25 KB/s download past stall window finishes cleanly' bundle_handoff panel "$slow_rel" bundle
check '…and logs KB/s speed summary' output_has 'KB/s)'
latest=$prev_latest
test_path=''; dl_min_bps=''; dl_stall_s=''; dl_max_s=''

printf '%d cases, %d checks, %d failures\n' "$count" "$checks" "$failures"
((failures == 0))
