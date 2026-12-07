#!/usr/bin/env bash
# Offline contract test of the Release workflow's scripts
# (.github/scripts/release-*.sh). What one run decides, how a release is
# published, how one is marked Latest, and who may move latest-release.txt.
#
# No network and no real GitHub: a stand-in `gh` answers from a directory,
# the release tools are a stand-in whose check does the real arithmetic and
# cryptography (sha256, openssl — with keys made here), and "main" is a local
# bare repository. Every call the scripts make is logged and asserted on.
# Run as any user; needs git, openssl, python3.
set -euo pipefail

SCRIPTS="$(cd "$(dirname -- "${BASH_SOURCE[0]}")/../.github/scripts" && pwd)"
WORKFLOW="$(cd "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)/.github/workflows/release.yml"
for tool in git openssl python3 sha256sum cmp; do
    command -v "$tool" >/dev/null 2>&1 || { printf 'need %s\n' "$tool" >&2; exit 1; }
done
ROOT="$(mktemp -d)"
trap 'rm -rf -- "$ROOT"' EXIT
export GH_STATE="$ROOT/state" GH_LOG="$ROOT/log"
mkdir -p "$ROOT/bin" "$ROOT/tools/scripts" "$ROOT/tools/keys" "$ROOT/stages"
: > "$ROOT/log"
PASS=0 FAIL=0 RC=0 OUTPUT=""
ok()  { PASS=$((PASS + 1)); printf 'ok   %s\n' "$1"; }
bad() { FAIL=$((FAIL + 1)); printf 'FAIL %s\n      %s\n' "$1" "${2:-}" >&2; }
sha_of() { printf '%s\n' "$1" | sha256sum | cut -c1-40; }
PANEL=Dark-modem/quantum-panel
AGENT=Dark-modem/quantum-agent

# ---------------------------------------------------------------- stand-in gh
cat > "$ROOT/bin/gh" <<'PY'
#!/usr/bin/env python3
"""Stand-in for gh: a directory is GitHub.

State, under $GH_STATE/<owner>/<repo>/:
  heads/<branch>      the commit a branch is at
  tags/<tag>          "commit <sha>", or "tag <object sha>" for an annotated tag
  tagobjects/<sha>    the commit an annotated tag names
  releases/<tag>/     meta.json and assets/
Every call is one line of $GH_LOG. GH_FAIL=<words> makes matching calls fail;
GH_CORRUPT=<asset> damages that asset on its way up; GH_NOOP=edit makes
"release edit" succeed without changing anything; GH_EDIT_DROP=<flag> makes
"release edit" ignore that flag; GH_TAG_AT=<sha> puts the tag, when the
release is published, on another commit.
"""
import json, os, re, shlex, shutil, sys, time

argv = sys.argv[1:]
with open(os.environ["GH_LOG"], "a") as handle:
    handle.write(shlex.join(argv) + "\n")
joined = " ".join(argv)
for word in filter(None, os.environ.get("GH_FAIL", "").split(",")):
    if word in joined:
        sys.exit("fake gh: HTTP 502 (injected for %r)" % word)

flags, values, positional = set(), {}, []
value_flags = {"--repo", "--json", "--target", "--title", "--notes-file", "--dir", "--jq", "-H"}
i = 0
while i < len(argv):
    arg = argv[i]
    if arg in value_flags:
        values[arg] = argv[i + 1]
        i += 2
    elif arg.startswith("--") and "=" in arg:
        key, val = arg.split("=", 1)
        values[key] = val
        i += 1
    elif arg.startswith("-"):
        flags.add(arg)
        i += 1
    else:
        positional.append(arg)
        i += 1

def read_json(path, default=None):
    return json.load(open(path)) if os.path.exists(path) else default

def flag(name):   # --name, or --name=<anything but false>
    return name in flags or (name in values and values[name] != "false")

def unset(name):  # --name=false
    return values.get(name) == "false"

def dir_of(repo):
    path = os.path.join(os.environ["GH_STATE"], *repo.split("/"))
    os.makedirs(path, exist_ok=True)
    return path

def repo_of(path):
    return "/".join(os.path.normpath(path).split(os.sep)[-2:])

def release_of(state, tag):
    meta = read_json(os.path.join(state, "releases", tag, "meta.json"))
    if meta is None:
        return None
    assets_dir = os.path.join(state, "releases", tag, "assets")
    release = dict(meta)
    release["assets"] = [
        {"name": name, "size": os.path.getsize(os.path.join(assets_dir, name)),
         "url": "https://api.github.com/repos/%s/releases/assets/%d" % (repo_of(state), meta["seq"] * 100 + number)}
        for number, name in enumerate(sorted(os.listdir(assets_dir)), 1)]
    return release

def releases_of(state):
    root = os.path.join(state, "releases")
    if not os.path.isdir(root):
        return []
    items = sorted((r for r in (release_of(state, t) for t in os.listdir(root)) if r),
                   key=lambda release: -release["seq"])
    named = os.environ.get("GH_NEWEST")      # a test may put another release first
    if named:
        items.sort(key=lambda release: release["tag_name"] != named)
    return items

def ensure_tag(state, tag, target):
    path = os.path.join(state, "tags", tag)
    if target and not os.path.exists(path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        open(path, "w").write("commit %s\n" % target)

def eval_jq(program, value):
    current, over = value, False
    for part in program.split("."):
        if part == "":
            continue
        if part == "[]":
            over = True
            continue
        current = [item[part] for item in current] if over else current[part]
    for item in current if isinstance(current, list) else [current]:
        print("true" if item is True else "false" if item is False else item)

def route(state, rest):
    found = re.match(r"^git/ref/heads/(.+)$", rest)
    if found:
        path = os.path.join(state, "heads", found.group(1))
        if not os.path.exists(path):
            return None
        return {"ref": "refs/heads/" + found.group(1),
                "object": {"sha": open(path).read().strip(), "type": "commit"}}
    found = re.match(r"^git/ref/tags/(.+)$", rest)
    if found:
        path = os.path.join(state, "tags", found.group(1))
        if not os.path.exists(path):
            return None
        kind, sha = open(path).read().split()
        return {"ref": "refs/tags/" + found.group(1), "object": {"sha": sha, "type": kind}}
    found = re.match(r"^git/tags/([0-9a-f]{40})$", rest)
    if found:
        path = os.path.join(state, "tagobjects", found.group(1))
        if not os.path.exists(path):
            return None
        return {"sha": found.group(1), "object": {"sha": open(path).read().strip(), "type": "commit"}}
    found = re.match(r"^git/matching-refs/tags/(.*)$", rest)
    if found:
        answer = []
        root = os.path.join(state, "tags")
        for tag in sorted(os.listdir(root)) if os.path.isdir(root) else []:
            if tag.startswith(found.group(1)):
                kind, sha = open(os.path.join(root, tag)).read().split()
                answer.append({"ref": "refs/tags/" + tag, "object": {"sha": sha, "type": kind}})
        return answer
    if rest == "releases/latest":
        for release in releases_of(state):
            if not release["draft"] and not release["prerelease"] and release["make_latest"] is not False:
                return {"tag_name": release["tag_name"]}
        return None
    if rest == "releases":
        return releases_of(state)
    found = re.match(r"^releases/assets/([0-9]+)$", rest)
    if found:
        for release in releases_of(state):
            for asset in release["assets"]:
                if asset["url"].endswith("/" + found.group(1)):
                    path = os.path.join(state, "releases", release["tag_name"], "assets", asset["name"])
                    with open(path, "rb") as handle:
                        sys.stdout.buffer.write(handle.read())
                    return "bytes"
    return None

if not positional:
    sys.exit("fake gh: no command")
if positional[0] == "api":
    path = positional[1]
    if path.startswith("https://api.github.com/"):
        path = path[len("https://api.github.com/"):]
    found = re.match(r"^repos/([^/]+/[^/]+)/(.*?)(\?.*)?$", path)
    if not found:
        sys.exit("fake gh: HTTP 404 %s" % path)
    answer = route(dir_of(found.group(1)), found.group(2))
    if answer is None:
        sys.exit("fake gh: HTTP 404 %s" % path)
    if answer == "bytes":
        sys.exit(0)
    if "--jq" in values:
        eval_jq(values["--jq"], answer)
    else:
        print(json.dumps([answer] if "--slurp" in flags else answer, indent=1, sort_keys=True))
    sys.exit(0)

if positional[0] != "release" or len(positional) < 3:
    sys.exit("fake gh: no stand-in for %r" % positional[:2])
sub, tag = positional[1], positional[2]
state = dir_of(values["--repo"])
place = os.path.join(state, "releases", tag)
meta_path = os.path.join(place, "meta.json")
if sub == "create":
    if os.path.isdir(place):
        sys.exit("fake gh: HTTP 422 already_exists")
    seq = read_json(os.path.join(state, "seq.json"), 0) + 1
    json.dump(seq, open(os.path.join(state, "seq.json"), "w"))
    meta = {
        "tag_name": tag, "name": values.get("--title", tag), "seq": seq,
        "draft": flag("--draft"), "prerelease": flag("--prerelease"),
        "target_commitish": values.get("--target"),
        "created_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "make_latest": not (unset("--latest") or flag("--draft") or flag("--prerelease")),
        "body": open(values["--notes-file"]).read() if "--notes-file" in values else "",
    }
    os.makedirs(os.path.join(place, "assets"))
    for uploaded in positional[3:]:
        name = os.path.basename(uploaded)
        target = os.path.join(place, "assets", name)
        shutil.copyfile(uploaded, target)
        if name == os.environ.get("GH_CORRUPT"):
            with open(target, "ab") as handle:
                handle.write(b"\n# damaged on the way\n")
    json.dump(meta, open(meta_path, "w"))
    if not meta["draft"]:
        ensure_tag(state, tag, meta["target_commitish"])
elif sub == "edit":
    meta = read_json(meta_path)
    if meta is None:
        sys.exit("fake gh: HTTP 404 release not found")
    if os.environ.get("GH_NOOP") == "edit":
        sys.exit(0)
    dropped = os.environ.get("GH_EDIT_DROP")
    if dropped:
        flags.discard(dropped)
        values.pop(dropped, None)
    for name, field in (("--draft", "draft"), ("--prerelease", "prerelease"), ("--latest", "make_latest")):
        if flag(name):
            meta[field] = True
        elif unset(name):
            meta[field] = False
    if not meta["draft"]:
        ensure_tag(state, tag, os.environ.get("GH_TAG_AT") or meta["target_commitish"])
    json.dump(meta, open(meta_path, "w"))
elif sub == "delete":
    if not os.path.exists(meta_path):
        sys.exit("fake gh: HTTP 404 release not found")
    shutil.rmtree(place)
    if "--cleanup-tag" in flags:
        tag_path = os.path.join(state, "tags", tag)
        if os.path.exists(tag_path):
            os.remove(tag_path)
else:
    sys.exit("fake gh: release %s is not stand-in for" % sub)
PY
chmod +x "$ROOT/bin/gh"

# ------------------------------------------------------- stand-in release tools
# The same calls as quantum-release's stage-release.sh, with a shorter check
# that does the real arithmetic and cryptography: the signed list against the
# files, the key against the pin, the signature of the list.
cat > "$ROOT/tools/scripts/stage-release.sh" <<'STAGE'
#!/usr/bin/env bash
set -euo pipefail
pin="${QUANTUM_RELEASE_KEY_PIN:-66fec7fd4eeaaefd5881a6af8a23eece644cfe74d83093f975c37fa6a16ab40e}"
check() ( # dir
    cd -- "$1"
    local count der
    count="$(ls -A | wc -l)"
    [ "$count" -eq 12 ] || { echo "STAGE FAIL: expected twelve files, found $count"; exit 1; }
    [ -f SHA256SUMS ] && [ -f signing-public.pem ] || { echo "STAGE FAIL: not a stage"; exit 1; }
    sha256sum -c --quiet SHA256SUMS || { echo "STAGE FAIL: SHA256SUMS does not match the files"; exit 1; }
    der="$(openssl pkey -pubin -in signing-public.pem -outform DER | sha256sum | cut -d' ' -f1)"
    if [ "$pin" = skip ]; then echo "STAGE WARN: UNPUBLISHABLE — the release key check was skipped"; exit 0; fi
    [ "$der" = "$pin" ] || { echo "STAGE FAIL: signing-public.pem is not the published release key"; exit 1; }
    openssl pkeyutl -verify -rawin -pubin -inkey signing-public.pem -in SHA256SUMS -sigfile SHA256SUMS.sig >/dev/null 2>&1 \
        || { echo "STAGE FAIL: the signature of SHA256SUMS does not verify"; exit 1; }
    echo "STAGE OK"
)
case "${1:-}" in
    --check) check "$2" ;;
    -h|--help) ;;
    *)  # ZIP KEY DIR — nine members out of the zip, the signed list over ten
        zip="$1" key="$2" dir="$3"
        [ ! -e "$dir" ] || { echo "STAGE FAIL: stage directory already exists"; exit 1; }
        [ -f "$zip" ] && [ -f "$key" ] || { echo "STAGE FAIL: bundle or key not found"; exit 1; }
        mkdir -p -- "$dir"
        python3 -I - "$zip" "$dir" <<'PY'
import os, shutil, sys, zipfile
archive, dest = sys.argv[1:3]
name = os.path.basename(archive)
for member in ("bin/checksums.txt", "bin/checksums.txt.sig", "install-panel.sh", "quantum",
               "bin/quantum-panel-linux-amd64", "bin/quantum-panel-linux-amd64.sig",
               "bin/quantum-panel-linux-arm64", "bin/quantum-panel-linux-arm64.sig", "signing-public.pem"):
    with zipfile.ZipFile(archive) as bundle, bundle.open(name[:-4] + "/" + member) as src:
        open(os.path.join(dest, os.path.basename(member)), "wb").write(src.read())
shutil.copy(archive, os.path.join(dest, name))
PY
        ( cd "$dir" && sha256sum checksums.txt checksums.txt.sig install-panel.sh quantum "$(basename -- "$zip")" \
            quantum-panel-linux-amd64 quantum-panel-linux-amd64.sig quantum-panel-linux-arm64 \
            quantum-panel-linux-arm64.sig signing-public.pem > SHA256SUMS )
        openssl pkeyutl -sign -rawin -inkey "$key" -in "$dir/SHA256SUMS" -out "$dir/SHA256SUMS.sig"
        check "$dir" ;;
esac
STAGE
# The same inputs as build-release.sh, a small consistent bundle: every file
# the stage takes out of it, signed, and a MANIFEST.json that says what it
# was asked for (STUB_* make it lie or fail, to see the build script refuse).
cat > "$ROOT/tools/scripts/build-release.sh" <<'BUILD'
#!/usr/bin/env bash
set -euo pipefail
VERSION="${1:?usage: build-release.sh <version>}"
for name in PANEL_SHA AGENT_SHA QUANTUM_PANEL_REPO QUANTUM_AGENT_REPO QUANTUM_SIGNING_KEY QUANTUM_CORES_DIR \
            ENGINES_LABEL GOTOOLCHAIN QUANTUM_ENGINE_PUB_B64; do
    [ -n "${!name:-}" ] || { echo "FATAL: $name is not set"; exit 1; }
done
[ "${QUANTUM_REQUIRE_ENGINE_KEY:-0}" = 1 ] || { echo "FATAL: QUANTUM_REQUIRE_ENGINE_KEY is not 1"; exit 1; }
[ -f "$QUANTUM_ENGINE_PUB_B64" ] && [ -d "$QUANTUM_CORES_DIR" ] || { echo "FATAL: engine key or ledger missing"; exit 1; }
[ -f "$QUANTUM_SIGNING_KEY" ] || { echo "FATAL: signing key missing"; exit 1; }
git -C "$QUANTUM_PANEL_REPO" cat-file -t "$PANEL_SHA" >/dev/null || { echo "FATAL: panel commit not in its checkout"; exit 1; }
git -C "$QUANTUM_AGENT_REPO" cat-file -t "$AGENT_SHA" >/dev/null || { echo "FATAL: agent commit not in its checkout"; exit 1; }
[ -z "${STUB_FAIL:-}" ] || { echo "FATAL: BUILD FAILED (asked for)"; exit 1; }
OUT="$(cd "$(dirname "$0")/.." && pwd)/dist/quantum-bundle-$VERSION"
rm -rf "$OUT" "$OUT.zip"; mkdir -p "$OUT/bin"
for name in PANEL_SHA AGENT_SHA QUANTUM_PANEL_REPO QUANTUM_AGENT_REPO QUANTUM_CORES_DIR ENGINES_LABEL GOTOOLCHAIN QUANTUM_REQUIRE_ENGINE_KEY; do
    eval "printf '%s=%s\n' $name \"\$$name\""
done > "$OUT/seen.env"
printf 'ENGINE_KEY_FILE=%s\n' "$(basename "$QUANTUM_ENGINE_PUB_B64")" >> "$OUT/seen.env"
printf 'LEDGER=%s\n' "$(cd "$QUANTUM_CORES_DIR" && pwd | sed 's|.*/||')" >> "$OUT/seen.env"
sign() { openssl pkeyutl -sign -rawin -inkey "$QUANTUM_SIGNING_KEY" -in "$1" -out "$1.sig"; }
printf 'panel amd64 %s\n' "$VERSION" > "$OUT/bin/quantum-panel-linux-amd64"
printf 'panel arm64 %s\n' "$VERSION" > "$OUT/bin/quantum-panel-linux-arm64"
printf '#!/bin/sh\nexit 0\n' > "$OUT/install-panel.sh"
printf '#!/bin/sh\necho console\n' > "$OUT/quantum"
cp "$QUANTUM_ENGINE_PUB_B64" "$OUT/bin/engine-pub.b64"
echo '{}' > "$OUT/bin/expected.json"
openssl pkey -in "$QUANTUM_SIGNING_KEY" -pubout -out "$OUT/signing-public.pem" 2>/dev/null
( cd "$OUT" && sha256sum bin/quantum-panel-linux-amd64 bin/quantum-panel-linux-arm64 bin/engine-pub.b64 bin/expected.json \
    install-panel.sh quantum > bin/checksums.txt )
sign "$OUT/bin/quantum-panel-linux-amd64"
sign "$OUT/bin/quantum-panel-linux-arm64"
sign "$OUT/bin/checksums.txt"
go="$GOTOOLCHAIN"; [ -z "${STUB_GO:-}" ] || go=go1.23.4
python3 -I - "$OUT/MANIFEST.json" "$VERSION" "${STUB_PANEL_SHA:-$PANEL_SHA}" "$AGENT_SHA" "$go" <<'PY'
import json, os, sys
path, version, panel, agent, go = sys.argv[1:6]
protocol = "b663ea5" * 5 + "58ca8"   # a commit, in full
if os.environ.get("STUB_PROTOCOL_SHORT"):
    protocol = protocol[:12]         # what the builder writes without the protocol checkout
# The sources, shaped as the builder writes them (the flags are text; STUB_ makes it lie).
sources = {"panel": {"sha": panel, "repo": "github.com/Dark-modem/quantum-panel"},
           "agent": {"sha": agent, "repo": "github.com/Dark-modem/quantum-agent"},
           "protocol": {"sha": protocol, "repo": "github.com/Dark-modem/quantum-protocol",
                        "panel_pin": "b663ea58ca88", "agent_pin": "b663ea58ca88",
                        "pin_mismatch": "1" if os.environ.get("STUB_PROTOCOL_MISMATCH") else "0"}}
if os.environ.get("STUB_PROTOCOL_FLAG_NUMBER"):
    sources["protocol"]["pin_mismatch"] = 0
if os.environ.get("STUB_PROTOCOL_FLAG_MISSING"):
    del sources["protocol"]["pin_mismatch"]
json.dump({"release": version, "go_version": go, "engine_key_pin_fingerprint": "40ab0b9f1360cc99",
           "sources": sources}, open(path, "w"), indent=1)
PY
sign "$OUT/MANIFEST.json"
python3 -I - "$OUT" "$OUT.zip" <<'PY'
import os, sys, zipfile
src, dst = sys.argv[1:3]
with zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED) as archive:
    for root, _, files in os.walk(src):
        for name in sorted(files):
            full = os.path.join(root, name)
            archive.write(full, os.path.join(os.path.basename(src), os.path.relpath(full, src)))
PY
echo "DONE $VERSION"
BUILD
cat > "$ROOT/tools/scripts/verify-bundle.sh" <<'VERIFY'
#!/usr/bin/env bash
set -euo pipefail
[ "$(sha256sum "$1" | cut -d' ' -f1)" = "$2" ] || { echo "VERIFY FAIL: digest"; exit 1; }
echo "VERIFY OK"
VERIFY
printf 'QUANTUM-ENGINE-PUBLIC-KEY-FIXTURE\n' > "$ROOT/tools/keys/engine-pub.b64"
chmod +x "$ROOT/tools/scripts/"*.sh

# ------------------------------------------------------------------- fixtures
key_a="$ROOT/published-key.pem"     # stands for the published release key
key_b="$ROOT/throwaway-key.pem"     # a rehearsal key
openssl genpkey -algorithm ed25519 -out "$key_a" 2>/dev/null
openssl genpkey -algorithm ed25519 -out "$key_b" 2>/dev/null
chmod 600 "$key_a" "$key_b"
PIN_A="$(openssl pkey -in "$key_a" -pubout -outform DER | sha256sum | cut -d' ' -f1)"   # what stands for the published key's pin

P1="$(sha_of panel-main)"; P2="$(sha_of panel-dev)"; P3="$(sha_of panel-other)"
A1="$(sha_of agent-main)"; A2="$(sha_of agent-dev)"

# The stand-ins live in git repositories, so the build script can record their commits.
mkdir -p "$ROOT/cores" "$ROOT/agent"
printf 'the engine ledger\n' > "$ROOT/cores/README.md"
printf 'module github.com/Dark-modem/quantum-agent\n\ngo 1.23\n' > "$ROOT/agent/go.mod"
# The protocol repository, where the workflow puts it: next to the panel's checkout.
git init -q "$ROOT/quantum-protocol"
for d in tools cores agent; do
    git init -q "$ROOT/$d"
    git -C "$ROOT/$d" config user.name test
    git -C "$ROOT/$d" config user.email test@example.invalid
    git -C "$ROOT/$d" add -A
    git -C "$ROOT/$d" commit -q -m "fixture"
done
TOOLS_SHA="$(git -C "$ROOT/tools" rev-parse HEAD)"
CORES_SHA="$(git -C "$ROOT/cores" rev-parse HEAD)"
AGENT_SHA="$(git -C "$ROOT/agent" rev-parse HEAD)"

# --------------------------------------------------------------- the harness
# run [VAR=value…] -- command…: under the stand-in gh. Sets OUTPUT and RC.
run() {
    local -a envs=() cmd=()
    while [[ "${1:-}" != -- && $# -gt 0 ]]; do envs+=("$1"); shift; done
    [[ "${1:-}" == -- ]] && shift
    cmd=("$@")
    RC=0
    OUTPUT="$(env PATH="$ROOT/bin:$PATH" GH_STATE="$ROOT/state" GH_LOG="$ROOT/log" GH_FAIL="${GH_FAIL:-}" \
        GH_CORRUPT="${GH_CORRUPT:-}" GH_NOOP="${GH_NOOP:-}" GH_NEWEST="${GH_NEWEST:-}" \
        GH_EDIT_DROP="${GH_EDIT_DROP:-}" GH_TAG_AT="${GH_TAG_AT:-}" \
        RELEASE_REPO="$PANEL" RELEASE_TOOLS="$ROOT/tools" \
        WORK="$ROOT/work" GITHUB_OUTPUT="$ROOT/work/github-output" QUANTUM_RELEASE_KEY_PIN="$PIN_A" \
        ${envs[@]+"${envs[@]}"} "${cmd[@]}" 2>&1)" || RC=$?
}
lib() { # [VAR=value…] -- code — the library alone, under that environment
    local -a envs=()
    while [[ "${1:-}" != -- && $# -gt 0 ]]; do envs+=("$1"); shift; done
    [[ "${1:-}" == -- ]] && shift
    run ${envs[@]+"${envs[@]}"} -- bash -c 'set -euo pipefail; . "$1"; eval "$2"' bash "$SCRIPTS/release-lib.sh" "$*"
}
assert_rc()    { if [[ $RC -eq $1 ]]; then ok "$2"; else bad "$2" "expected exit $1, got $RC: $OUTPUT"; fi; }
assert_has()   { # name needle [text — default: the last run's output]
    local text="${3:-$OUTPUT}"
    if [[ "$text" == *"$2"* ]]; then ok "$1"; else bad "$1" "missing '$2' in: $text"; fi; }
assert_eq()    { if [[ "$3" == "$2" ]]; then ok "$1"; else bad "$1" "expected '$2', got '$3'"; fi; }
plan_get()     { grep -E "^$1=" "$ROOT/work/plan.env" | cut -d= -f2-; }
calls()        { grep -c -F -- "$1" "$ROOT/log" || true; }
assert_call()    { if grep -q -F -- "$2" "$ROOT/log"; then ok "$1"; else bad "$1" "no call contains '$2' (calls: $(tr '\n' '|' < "$ROOT/log"))"; fi; }
assert_no_call() { if grep -q -F -- "$2" "$ROOT/log"; then bad "$1" "a call contains '$2'"; else ok "$1"; fi; }
assert_no_calls() { if [ -s "$ROOT/log" ]; then bad "$1" "$(wc -l < "$ROOT/log") call(s): $(tr '\n' '|' < "$ROOT/log")"; else ok "$1"; fi; }
assert_before() { # name earlier-pattern later-pattern — the first call comes before the second
    local a b
    a="$(grep -n -F -m1 -- "$2" "$ROOT/log" | cut -d: -f1)"
    b="$(grep -n -F -m1 -- "$3" "$ROOT/log" | cut -d: -f1)"
    if [[ -n "$a" && -n "$b" && "$a" -lt "$b" ]]; then ok "$1"; else bad "$1" "'$2' at line '${a:-none}', '$3' at '${b:-none}'"; fi
}
fake() { env PATH="$ROOT/bin:$PATH" GH_STATE="$ROOT/state" GH_LOG="$ROOT/log" GH_FAIL="" GH_CORRUPT="" GH_NOOP="" GH_NEWEST="" GH_EDIT_DROP="" GH_TAG_AT="" gh "$@"; }
head_set() { # repo branch sha
    mkdir -p "$ROOT/state/$1/heads"
    printf '%s\n' "$3" > "$ROOT/state/$1/heads/$2"
}
tag_set() { # tag commit [annotated]
    local state="$ROOT/state/$PANEL" object
    mkdir -p "$state/tags" "$state/tagobjects"
    if [[ "${3:-}" == annotated ]]; then
        object="$(sha_of "tag-object-$1")"
        printf 'tag %s\n' "$object" > "$state/tags/$1"
        printf '%s\n' "$2" > "$state/tagobjects/$object"
    else
        printf 'commit %s\n' "$2" > "$state/tags/$1"
    fi
}
world() { # a fresh GitHub: the four branch heads, nothing else
    rm -rf "$ROOT/state" "$ROOT/work"
    mkdir -p "$ROOT/work"
    : > "$ROOT/log"
    head_set "$PANEL" main "$P1"
    head_set "$PANEL" dev "$P2"
    head_set "$AGENT" main "$A1"
    head_set "$AGENT" dev "$A2"
}
git_world() { # a fresh "main": a bare origin and two checkouts of it
    rm -rf "$ROOT/origin.git" "$ROOT/marker" "$ROOT/panel" "$ROOT/push"
    git init -q --bare --initial-branch=main "$ROOT/origin.git"
    git clone -q "$ROOT/origin.git" "$ROOT/push" 2>/dev/null
    git -C "$ROOT/push" config user.name test
    git -C "$ROOT/push" config user.email test@example.invalid
    printf 'the panel\n' > "$ROOT/push/README.md"
    printf 'v0.9.0\n' > "$ROOT/push/latest-release.txt"
    git -C "$ROOT/push" add -A
    git -C "$ROOT/push" commit -q -m "first"
    git -C "$ROOT/push" push -q origin main
    git clone -q "$ROOT/origin.git" "$ROOT/marker" 2>/dev/null
    git clone -q "$ROOT/origin.git" "$ROOT/panel" 2>/dev/null
}
panel_commit() { # message → a new commit on main; the panel checkout stands on it; prints its sha
    local n sha
    n="$(git -C "$ROOT/push" rev-list --count HEAD)"
    printf 'change %s\n' "$n" > "$ROOT/push/change-$n.txt"
    git -C "$ROOT/push" add -A
    git -C "$ROOT/push" commit -q -m "$1"
    git -C "$ROOT/push" push -q origin main
    sha="$(git -C "$ROOT/push" rev-parse HEAD)"
    git -C "$ROOT/panel" fetch -q origin main
    git -C "$ROOT/panel" checkout -q --detach "$sha"
    head_set "$PANEL" main "$sha"
    printf '%s\n' "$sha"
}
origin_marker() { git -C "$ROOT/origin.git" show refs/heads/main:latest-release.txt; }
origin_head() { git -C "$ROOT/origin.git" rev-parse refs/heads/main; }
origin_changed() { git -C "$ROOT/origin.git" diff-tree --no-commit-id --name-only -r "$1" | sort | tr '\n' ' ' | sed 's/ $//'; }
zip_dir() { # directory zip — the directory under its own name
    python3 -I - "$1" "$2" <<'PY'
import os, sys, zipfile
src, dst = sys.argv[1:3]
with zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED) as archive:
    for root, _, files in os.walk(src):
        for name in sorted(files):
            full = os.path.join(root, name)
            archive.write(full, os.path.join(os.path.basename(src), os.path.relpath(full, src)))
PY
}
make_stage() { # tag key panel-sha agent-sha → a signed twelve-file stage for TAG (its path)
    local tag="$1" key="$2" n bundle
    n="$(mktemp -d "$ROOT/stages/sXXXXXX")"     # its own directory: no counter survives a $(…)
    bundle="$n/quantum-bundle-$tag"
    mkdir -p "$bundle/bin"
    printf 'panel amd64 %s\n' "$tag" > "$bundle/bin/quantum-panel-linux-amd64"
    printf 'panel arm64 %s\n' "$tag" > "$bundle/bin/quantum-panel-linux-arm64"
    printf '#!/bin/sh\nexit 0\n' > "$bundle/install-panel.sh"
    printf '#!/bin/sh\necho console\n' > "$bundle/quantum"
    openssl pkey -in "$key" -pubout -out "$bundle/signing-public.pem" 2>/dev/null
    python3 -I - "$bundle/MANIFEST.json" "$tag" "$3" "$4" <<'PY'
import json, sys
path, tag, panel, agent = sys.argv[1:5]
json.dump({"release": tag, "go_version": "go1.26.9", "engine_key_pin_fingerprint": "40ab0b9f1360cc99",
           "sources": {"panel": {"sha": panel}, "agent": {"sha": agent},
                       "protocol": {"sha": "b663ea5" * 5 + "b663ea", "pin_mismatch": 0}}}, open(path, "w"), indent=1)
PY
    ( cd "$bundle" && sha256sum bin/quantum-panel-linux-amd64 bin/quantum-panel-linux-arm64 install-panel.sh quantum > bin/checksums.txt )
    for f in "$bundle/bin/quantum-panel-linux-amd64" "$bundle/bin/quantum-panel-linux-arm64" "$bundle/bin/checksums.txt"; do
        openssl pkeyutl -sign -rawin -inkey "$key" -in "$f" -out "$f.sig"
    done
    zip_dir "$bundle" "$n/quantum-bundle-$tag.zip"
    QUANTUM_RELEASE_KEY_PIN=skip bash "$ROOT/tools/scripts/stage-release.sh" \
        "$n/quantum-bundle-$tag.zip" "$key" "$n/stage" >/dev/null
    printf '%s\n' "$n/stage"
}
block_body() { # file panel-sha agent-sha
    printf 'a release\n\n<!-- quantum-release\npanel: %s\nagent: %s\n-->\n' "$2" "$3" > "$1"
}
seed() { # tag sha assets-dir body-file [flags for gh release create…]
    local tag="$1" sha="$2" assets="$3" body="$4"
    shift 4
    fake release create "$tag" --repo "$PANEL" --target "$sha" --title "$tag" --notes-file "$body" "$assets"/* "$@" >/dev/null
}
release_field() { # tag field — what the stand-in GitHub holds
    python3 -I -c 'import json, os, sys
path = os.path.join(os.environ["GH_STATE"], "Dark-modem", "quantum-panel", "releases", sys.argv[1], "meta.json")
value = json.load(open(path))[sys.argv[2]] if os.path.exists(path) else "absent"
print(str(value).lower() if isinstance(value, bool) else value)' "$1" "$2"
}
release_count() { ls "$ROOT/state/$PANEL/releases" 2>/dev/null | wc -l; }
release_body() { release_field "$1" body; }
fake_tags() { ls "$ROOT/state/$PANEL/tags" 2>/dev/null | sort | tr '\n' ' ' | sed 's/ $//'; }
build_env() { grep -E "^$1=" "$ROOT/work/build.env" | cut -d= -f2-; }
mkdir -p "$ROOT/empty" "$ROOT/eleven"
: > "$ROOT/empty.md"
for n in 1 2 3 4 5 6 7 8 9 10 11; do printf 'x\n' > "$ROOT/eleven/file$n"; done
# A finished stage only to seed the stand-in GitHub with older releases.
seed_stage="$(make_stage v1.0.0-alpha.30 "$key_a" "$P3" "$A2")"
plan() { # [VAR=value…] — release-plan.sh
    local -a envs=("$@")
    run "${envs[@]}" -- bash "$SCRIPTS/release-plan.sh"
}
publish() { # [VAR=value…] — release-publish.sh
    run "$@" -- bash "$SCRIPTS/release-publish.sh"
}
# shellcheck disable=SC2120  # the arguments are optional and passed on unchanged
promote() { # [VAR=value…] — release-promote.sh for v1.0.0
    run TAG=v1.0.0 MARKER_DIR="$ROOT/marker" "$@" -- bash "$SCRIPTS/release-promote.sh"
}

# =============================================================================
echo "# the library"
world
lib -- 'rel_next_version'
assert_rc 0 "no tags at all"
assert_eq "…the first release of the line is v1.0.0" "v1.0.0" "$OUTPUT"
tag_set v1.0.0-alpha.30 "$P1"; tag_set v1.0.0-alpha.9 "$P1"
lib -- 'rel_next_version'
assert_eq "alpha tags are not releases of the line" "v1.0.0" "$OUTPUT"
tag_set v1.0.0 "$P1"
lib -- 'rel_next_version'
assert_eq "a release v1.0.0 → v1.0.1" "v1.0.1" "$OUTPUT"
tag_set v0.0.0-dev.20261207.aaaaaaa "$P1"; tag_set v2 "$P1"; tag_set v1.0.0-beta.2 "$P1"
lib -- 'rel_next_version'
assert_eq "dev, short and beta tags change nothing" "v1.0.1" "$OUTPUT"
tag_set v1.0.10 "$P1"
lib -- 'rel_next_version'
assert_eq "numbers count, not letters: v1.0.10 over v1.0.0 → v1.0.11" "v1.0.11" "$OUTPUT"
tag_set v1.9.0 "$P1"
lib -- 'rel_next_version'
assert_eq "the highest of all: v1.9.0 → v1.9.1" "v1.9.1" "$OUTPUT"
lib -- "rel_tag_commit v1.0.0"
assert_eq "a tag names its commit" "$P1" "$OUTPUT"
tag_set v1.9.0 "$P3" annotated
lib -- "rel_tag_commit v1.9.0"
assert_eq "an annotated tag is followed to its commit" "$P3" "$OUTPUT"
lib -- 'rel_tag_commit v7.7.7'; assert_rc 1 "no such tag → 1"
lib GH_FAIL=git/ref/tags/v1.0.0 -- 'rel_tag_commit v1.0.0'; assert_rc 2 "GitHub not answering about a tag → 2, never read as 'no such tag'"
lib -- "rel_head $AGENT dev"
assert_eq "a branch head is read" "$A2" "$OUTPUT"
lib -- "rel_head $AGENT nope"; assert_rc 1 "no such branch → 1"
lib -- 'rel_latest'; assert_rc 1 "no release marked Latest → 1 (a 404, never a guess)"
lib -- 'rel_release_state v1.0.0'; assert_eq "no such release → missing" "missing" "$OUTPUT"
lib -- "rel_is_dev v0.0.0-dev.20261207.abc1234"; assert_rc 0 "the shape of a Dev tag"
for t in v1.0.0-dev.20261207.abc1234 v0.0.0-dev.2026127.abc1234 v0.0.0-dev.20261207.ABC1234 v0.0.0-devx v0.0.0-dev.20261207.abc1234/x; do
    lib -- "rel_is_dev $t"; assert_rc 1 "not a Dev tag: $t"
done
: > "$ROOT/log"
GH_FAIL=releases/latest lib -- 'rel_latest'; assert_rc 2 "GitHub not answering about Latest → 2, never read as none"
GH_FAIL=matching-refs lib -- 'rel_next_version'; assert_rc 1 "no tag list → the caller stops"
GH_FAIL=releases lib -- 'rel_release_state v1.0.0'; assert_rc 2 "no release list → 2, never read as none"
GH_FAIL=releases lib -- 'rel_pair_release a b'; assert_rc 2 "…nor as 'no release for these commits'"
lib QUANTUM_RELEASE_KEY_PIN= -- 'printf "%s\n" "$REL_KEY_PIN"'
assert_eq "the key pin the library carries, when nothing sets one, is the published release key's" \
    "66fec7fd4eeaaefd5881a6af8a23eece644cfe74d83093f975c37fa6a16ab40e" "$OUTPUT"

echo "# latest-release.txt on main"
git_world
lib -- "rel_marker_commit $ROOT/marker v1.2.3"
assert_rc 0 "the marker is committed and pushed"
assert_eq "…main names the release" "v1.2.3" "$(origin_marker)"
assert_has "…and the run says so" "latest-release.txt on main names v1.2.3"
assert_eq "…only that file changed" "latest-release.txt" "$(origin_changed refs/heads/main)"
assert_has "…and the commit carries [skip ci], so it starts no run" "[skip ci]" "$(git -C "$ROOT/origin.git" log -1 --format=%s refs/heads/main)"
before="$(origin_head)"
lib -- "rel_marker_commit $ROOT/marker v1.2.3"
assert_rc 0 "saying it again is harmless"
assert_eq "…and adds no commit" "$before" "$(origin_head)"
lib -- "rel_marker_commit $ROOT/marker v1.2.4"
assert_rc 0 "a newer release moves the file"
assert_eq "…still only that file" "latest-release.txt" "$(origin_changed refs/heads/main)"
git -C "$ROOT/panel" fetch -q origin main
git -C "$ROOT/panel" checkout -q --detach "$(origin_head)"
lib -- "rel_marker_only $ROOT/panel"
assert_rc 0 "a commit that only moved the file is recognised (such a push builds nothing)"
git -C "$ROOT/panel" checkout -q --detach "$(git -C "$ROOT/panel" rev-list --max-parents=0 HEAD)"
lib -- "rel_marker_only $ROOT/panel"; assert_rc 1 "another commit is not taken for one"
# main moves under the commit: a hook pushes someone else's commit first, once
git -C "$ROOT/push" pull -q --ff-only origin main
printf 'someone else\n' > "$ROOT/push/other.txt"
cat > "$ROOT/marker/.git/hooks/pre-push" <<HOOK
#!/bin/sh
[ -e "$ROOT/hook-used" ] && exit 0
touch "$ROOT/hook-used"
git -C "$ROOT/push" add -A
git -C "$ROOT/push" commit -q -m "a change from someone else"
git -C "$ROOT/push" push -q origin main
HOOK
chmod +x "$ROOT/marker/.git/hooks/pre-push"
rm -f "$ROOT/hook-used"
lib -- "rel_marker_commit $ROOT/marker v1.2.5"
assert_rc 0 "main moving under the commit is not fatal"
assert_eq "…the file names the release in the end" "v1.2.5" "$(origin_marker)"
assert_eq "…the last commit changed only the file" "latest-release.txt" "$(origin_changed refs/heads/main)"
assert_eq "…and stands on the other change" "other.txt" "$(origin_changed "$(git -C "$ROOT/origin.git" rev-parse refs/heads/main^)")"
assert_has "…the run says it wrote again" "writing it again on top of main"
assert_eq "…and the author is the workflow's" "github-actions[bot]" "$(git -C "$ROOT/origin.git" log -1 --format=%an refs/heads/main)"
# The guard is asked inside every attempt, after the fetch. Something lands
# under the first push — here only a file the guard looks at: the move stops
# on the second attempt, and that is not an error. Nothing was written.
rm "$ROOT/marker/.git/hooks/pre-push"
lib -- "seen() { [ ! -e '$ROOT/guard-no' ]; }; rel_marker_commit '$ROOT/marker' v1.2.6 seen"
assert_rc 0 "control: a guard that says yes lets the move through"
assert_eq "…the file names the release" v1.2.6 "$(origin_marker)"
rm -f "$ROOT/guard-no"
cat > "$ROOT/marker/.git/hooks/pre-push" <<HOOK
#!/bin/sh
[ -e "$ROOT/hook-used" ] && exit 0
touch "$ROOT/hook-used" "$ROOT/guard-no"
git -C "$ROOT/push" pull -q --ff-only origin main
printf 'someone else\n' >> "$ROOT/push/other.txt"
git -C "$ROOT/push" commit -q -am "a change from someone else"
git -C "$ROOT/push" push -q origin main
HOOK
chmod +x "$ROOT/marker/.git/hooks/pre-push"
rm -f "$ROOT/hook-used"
lib -- "seen() { [ ! -e '$ROOT/guard-no' ]; }; rel_marker_commit '$ROOT/marker' v1.2.7 seen"
assert_rc 0 "a guard that turns no under the first push ends the move, and that is not an error"
assert_eq "…the file was not moved" v1.2.6 "$(origin_marker)"
assert_has "…the run says it was not moved" "latest-release.txt was not moved"
lib -- "answer() { return 2; }; rel_marker_commit '$ROOT/marker' v1.2.8 answer"
assert_rc 2 "a guard that gets no answer from GitHub → 2, and nothing is written"
assert_eq "…the file was not moved on a guess" v1.2.6 "$(origin_marker)"
lib -- "never() { return 2; }; rel_marker_commit '$ROOT/marker' v1.2.6 never"
assert_rc 0 "…but a file that names the release already is left alone before any question"
rm "$ROOT/marker/.git/hooks/pre-push"

# =============================================================================
echo "# the plan: a push to main"
world; git_world
sha="$(panel_commit "a change")"
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$sha" "PANEL_DIR=$ROOT/panel"
assert_rc 0 "a push plans a pre-release"
assert_eq "…build=1, publish=1" "1 1" "$(plan_get build) $(plan_get publish)"
assert_eq "…promote=0, marker=0" "0 0" "$(plan_get promote) $(plan_get marker)"
assert_eq "…the first release of the line is v1.0.0" v1.0.0 "$(plan_get version)"
assert_eq "…and its tag is the version" v1.0.0 "$(plan_get tag)"
assert_eq "…from the commit that was pushed" "$sha" "$(plan_get panel_sha)"
assert_eq "…with main of the agent" "$A1" "$(plan_get agent_sha)"
assert_eq "…with the strict key" strict "$(plan_get pin_mode)"
assert_eq "…nothing to skip" "" "$(plan_get skip)"
assert_eq "…and the same for the workflow's outputs" "build=1 publish=1 version=v1.0.0" "$(grep -E '^(build|publish|version)=' "$ROOT/work/github-output" | tr '\n' ' ' | sed 's/ $//')"
old="$sha"
sha="$(panel_commit "a newer change")"
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$old" "PANEL_DIR=$ROOT/panel"
assert_rc 0 "a push of a commit that is no longer main's head plans nothing"
assert_eq "…build=0, publish=0, marker=0" "0 0 0" "$(plan_get build) $(plan_get publish) $(plan_get marker)"
assert_has "…and says why: no older code under the next version number" "main has moved on since this push"
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/dev "GITHUB_SHA=$sha" "PANEL_DIR=$ROOT/panel"
assert_rc 1 "a push to another branch plans nothing"
assert_has "…and says main is the only branch that builds" "builds only from main"
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main GITHUB_SHA=abc123 "PANEL_DIR=$ROOT/panel"
assert_rc 1 "a push without a commit plans nothing"
plan KIND=dev EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$sha" "PANEL_DIR=$ROOT/panel"
assert_rc 1 "a push cannot ask for a Dev build"
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$sha"
assert_rc 1 "a push needs the checkout, to know what the commit changed"
: > "$ROOT/log"
tag_set v1.0.0 "$P3"; tag_set v1.0.0-beta.1 "$P3"
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$sha" "PANEL_DIR=$ROOT/panel"
assert_eq "with v1.0.0 published the next is v1.0.1" v1.0.1 "$(plan_get version)"
assert_call "…the tags were asked for once" "git/matching-refs/tags/v"
[ "$(calls 'git/matching-refs/tags/v')" -eq 1 ] && ok "…exactly once" || bad "…exactly once" "$(calls 'git/matching-refs/tags/v')"

echo "# the plan: the same commits are never built twice"
stage="$(make_stage v1.0.0 "$key_a" "$sha" "$A1")"
block_body "$ROOT/body.md" "$sha" "$A1"
seed v1.0.0 "$sha" "$stage" "$ROOT/body.md" --prerelease --latest=false
: > "$ROOT/log"
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$sha" "PANEL_DIR=$ROOT/panel"
assert_rc 0 "a push of commits that have their release plans no build"
assert_eq "…build=0, publish=0" "0 0" "$(plan_get build) $(plan_get publish)"
assert_has "…and names the release" "published already as v1.0.0"
assert_eq "…marker=1: no release is marked Latest and the file still names v0.9.0" 1 "$(plan_get marker)"
assert_eq "…with that release's tag" v1.0.0 "$(plan_get tag)"
assert_no_call "…and nothing was published" "release create"
printf 'v1.0.0\n' > "$ROOT/push/latest-release.txt"
git -C "$ROOT/push" commit -q -am "latest-release.txt: v1.0.0 [skip ci]"
git -C "$ROOT/push" push -q origin main
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$sha" "PANEL_DIR=$ROOT/panel"
assert_rc 0 "when the file already names it, the run only skips"
assert_eq "…marker=0" 0 "$(plan_get marker)"
assert_has "…skip names the release" "published already as v1.0.0"
seed v1.0.1 "$P3" "$seed_stage" "$ROOT/empty.md" --prerelease --latest=false
printf 'v0.5.0\n' > "$ROOT/push/latest-release.txt"
git -C "$ROOT/push" add latest-release.txt
git -C "$ROOT/push" commit -q -m "someone moved the file back"
git -C "$ROOT/push" push -q origin main
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$sha" "PANEL_DIR=$ROOT/panel"
assert_rc 0 "a newer release exists → the file is not moved to the older one"
assert_eq "…marker=0, build=0" "0 0" "$(plan_get marker) $(plan_get build)"
seed v0.9.0 "$P3" "$seed_stage" "$ROOT/empty.md"
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$sha" "PANEL_DIR=$ROOT/panel"
assert_rc 0 "with a release marked Latest the file is not touched"
assert_eq "…marker=0" 0 "$(plan_get marker)"
world; git_world
sha="$(panel_commit "a change")"
stage="$(make_stage v1.0.0 "$key_a" "$sha" "$A1")"
block_body "$ROOT/body.md" "$sha" "$A1"
seed v1.0.0 "$sha" "$stage" "$ROOT/body.md" --prerelease --latest=false
head_set "$PANEL" main "$sha"
: > "$ROOT/log"
plan KIND=prerelease EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P1" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 0 "a run by hand for commits that have their release, with the file lagging behind"
assert_eq "…plans no build, only the file" "0 1" "$(plan_get build) $(plan_get marker)"
assert_eq "…naming the published release" v1.0.0 "$(plan_get tag)"
GH_FAIL=releases/latest plan KIND=prerelease EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P1" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 1 "GitHub not answering about Latest stops the run"
assert_has "…before it guesses" "cannot tell whether a release is marked Latest"

world; git_world
sha="$(panel_commit "a change")"
block_body "$ROOT/body.md" "$sha" "$A1"
seed v1.0.0 "$sha" "$ROOT/eleven" "$ROOT/body.md" --prerelease --latest=false
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$sha" "PANEL_DIR=$ROOT/panel"
assert_rc 1 "eleven files for these commits is an incomplete release → the run stops"
assert_has "…naming it" "incomplete (v1.0.0)"
assert_has "…with the way out" "gh release delete"
world
block_body "$ROOT/body.md" "$P1" "$A1"
seed v1.0.0 "$P1" "$stage" "$ROOT/body.md" --draft
plan KIND=prerelease EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 1 "a draft for these commits stops the run too"
assert_has "…and says delete it" "incomplete (v1.0.0)"
world
GH_FAIL=releases plan KIND=prerelease EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 1 "GitHub not listing the releases stops the run"
assert_has "…it does not build a second release on a guess" "cannot read the releases"
assert_no_call "…and publishes nothing" "release create"

echo "# the plan: a notification from the agent repository, and a run by hand"
world; git_world
plan KIND=prerelease EVENT_NAME=repository_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel" PAYLOAD_SHA="$A2"
assert_rc 0 "a notification plans a pre-release"
assert_eq "…from main's head, not from the event's own commit" "$P1" "$(plan_get panel_sha)"
assert_eq "…with the agent commit it was told about" "$A2" "$(plan_get agent_sha)"
plan KIND=prerelease EVENT_NAME=repository_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel" PAYLOAD_SHA=not-a-commit
assert_rc 0 "a payload that is not a commit is not taken"
assert_eq "…main of the agent answers instead" "$A1" "$(plan_get agent_sha)"
head_set "$AGENT" main "$A2"
plan KIND=prerelease EVENT_NAME=repository_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel"
assert_eq "and without a payload the agent's main is asked for" "$A2" "$(plan_get agent_sha)"
head_set "$AGENT" main "$A1"
plan KIND=prerelease EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/dev GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 0 "a run by hand plans a pre-release"
assert_eq "…always from main's head, whatever branch it was started on" "$P1" "$(plan_get panel_sha)"
plan KIND=rehearsal EVENT_NAME=repository_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel"
assert_rc 1 "a notification cannot rehearse"
plan KIND=rehearsal EVENT_NAME=push GITHUB_REF=refs/heads/main GITHUB_SHA="$P1" "PANEL_DIR=$ROOT/panel"
assert_rc 1 "nor can a push"
GH_FAIL=git/ref/heads/main plan KIND=prerelease EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 1 "a branch head that cannot be read stops the run"
assert_has "…before anything is built" "cannot read main"
GH_FAIL=git/ref/heads/main plan KIND=dev EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/dev GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 0 "the agent's main is not needed for a Dev build"
assert_eq "…which takes dev of both" "$P2 $A2" "$(plan_get panel_sha) $(plan_get agent_sha)"

echo "# the plan: a Dev build"
world; git_world
plan KIND=dev EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/dev GITHUB_SHA="$P2" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 0 "kind dev plans a Dev build"
dev_tag="v0.0.0-dev.$(date -u +%Y%m%d).${P2:0:7}"
assert_eq "…tag v0.0.0-dev.<date>.<panel commit>" "$dev_tag" "$(plan_get tag)"
assert_eq "…from dev of both repositories" "$P2 $A2" "$(plan_get panel_sha) $(plan_get agent_sha)"
assert_eq "…built and published as a pre-release, with the strict key" "1 1 strict" "$(plan_get build) $(plan_get publish) $(plan_get pin_mode)"
assert_eq "…promote=0, marker=0" "0 0" "$(plan_get promote) $(plan_get marker)"
seed "$dev_tag" "$P2" "$seed_stage" "$ROOT/empty.md" --prerelease --latest=false
plan KIND=dev EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/dev GITHUB_SHA="$P2" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 0 "a Dev build that is published already is not built again"
assert_has "…and the run says so" "Dev build is published already"
assert_eq "…build=0" 0 "$(plan_get build)"
world
seed "$dev_tag" "$P2" "$seed_stage" "$ROOT/empty.md" --draft
plan KIND=dev EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/dev GITHUB_SHA="$P2" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 1 "a draft left by an interrupted run stops the next one"
assert_has "…and says to delete it" "draft release named"
world
rm -f "$ROOT/state/$PANEL/heads/dev"
plan KIND=dev EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/dev GITHUB_SHA="$P2" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 1 "no dev branch → no Dev build"
assert_has "…and the run says which branch" "cannot read dev"

echo "# the plan: a rehearsal"
world; git_world
plan KIND=rehearsal EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/dev GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 0 "a rehearsal plans a build"
assert_eq "…version v0.0.0-rehearsal.<date>.<commit>" "v0.0.0-rehearsal.$(date -u +%Y%m%d).${P3:0:7}" "$(plan_get version)"
assert_eq "…of the commit it was started on, with dev of the agent" "$P3 $A2" "$(plan_get panel_sha) $(plan_get agent_sha)"
assert_eq "…built with the key check skipped, never published, never moving the file" "1 0 0 skip" "$(plan_get build) $(plan_get publish) $(plan_get marker) $(plan_get pin_mode)"
plan KIND=rehearsal EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P1" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_eq "…started on main → main of the agent" "$A1" "$(plan_get agent_sha)"
plan KIND=rehearsal EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/feature/x GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_eq "…started on any branch → that commit" "$P3 $A1" "$(plan_get panel_sha) $(plan_get agent_sha)"
plan KIND=rehearsal EVENT_NAME=workflow_dispatch GITHUB_REF=refs/tags/v1.0.0 GITHUB_SHA="$P3" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 0 "started on a tag → dev of the panel"
assert_eq "…with main of the agent: only the dev branch brings dev" "$P2 $A1" "$(plan_get panel_sha) $(plan_get agent_sha)"

echo "# the plan: marking a release Latest"
world; git_world
plan KIND=latest EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P1" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=v1.2.3
assert_rc 0 "kind latest plans a promotion"
assert_eq "…promote=1, nothing built, published or moved twice" "1 0 0 0" "$(plan_get promote) $(plan_get build) $(plan_get publish) $(plan_get marker)"
assert_eq "…with that tag" v1.2.3 "$(plan_get tag)"
for v in v1.2.3-alpha.1 "$dev_tag" v1.2 v1.2.3.4 "" "v1.2.3; rm -rf /"; do
    plan KIND=latest EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P1" "PANEL_DIR=$ROOT/panel" "INPUT_VERSION=$v"
    assert_rc 1 "latest refuses the tag '${v:-nothing}'"
done
plan KIND=nothing EVENT_NAME=workflow_dispatch GITHUB_REF=refs/heads/main GITHUB_SHA="$P1" "PANEL_DIR=$ROOT/panel" INPUT_VERSION=
assert_rc 1 "an unknown kind plans nothing"

# =============================================================================
echo "# the build"
world; git_world
sha="$(panel_commit "a change")"
fresh() { rm -rf "$ROOT/work" "$ROOT/tools/dist"; mkdir -p "$ROOT/work"; cp "$key_a" "$ROOT/work/signing.key"; chmod 600 "$ROOT/work/signing.key"; }
build() { # VERSION [VAR=value…] — release-build.sh
    local version="$1"
    shift
    run "VERSION=$version" "PANEL_SHA=$sha" "AGENT_SHA=$AGENT_SHA" "PANEL_DIR=$ROOT/panel" "AGENT_DIR=$ROOT/agent" \
        "RELEASE_TOOLS=$ROOT/tools" "CORES_DIR=$ROOT/cores" "CORES_SHA=$CORES_SHA" "WORK=$ROOT/work" "$@" -- bash "$SCRIPTS/release-build.sh"
}
fresh
build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict
assert_rc 0 "a build with the published key"
assert_eq "…build.env: PUBLISHABLE=1" 1 "$(build_env PUBLISHABLE)"
assert_eq "…VERSION" v1.0.0 "$(build_env VERSION)"
assert_eq "…PANEL_SHA, AGENT_SHA" "$sha $AGENT_SHA" "$(build_env PANEL_SHA) $(build_env AGENT_SHA)"
assert_eq "…ZIP_SHA256 is the ZIP's digest" "$(sha256sum "$ROOT/work/stage/quantum-bundle-v1.0.0.zip" | cut -d' ' -f1)" "$(build_env ZIP_SHA256)"
assert_eq "…the two tool commits are recorded" "$TOOLS_SHA $CORES_SHA" "$(build_env TOOLS_SHA) $(build_env CORES_SHA)"
assert_eq "…the stage holds the twelve files" 12 "$(ls -A "$ROOT/work/stage" | wc -l)"
[ ! -e "$ROOT/work/signing.key" ] && ok "…and the key file is gone afterwards" || bad "…the key file is gone afterwards" "it is still there"
seen="$ROOT/tools/dist/quantum-bundle-v1.0.0/seen.env"
assert_eq "…the builder was told to require the published engine key" 1 "$(grep -E '^QUANTUM_REQUIRE_ENGINE_KEY=' "$seen" | cut -d= -f2-)"
assert_eq "…which toolchain to use" go1.26.9 "$(grep -E '^GOTOOLCHAIN=' "$seen" | cut -d= -f2-)"
assert_eq "…where the engine key and the ledger are" "engine-pub.b64 cores" "$(grep -E '^ENGINE_KEY_FILE=' "$seen" | cut -d= -f2-) $(grep -E '^LEDGER=' "$seen" | cut -d= -f2-)"
assert_eq "…what to record as the ledger" "quantum-cores@$CORES_SHA" "$(grep -E '^ENGINES_LABEL=' "$seen" | cut -d= -f2-)"
assert_eq "…and the two commits to build" "$sha $AGENT_SHA" "$(grep -E '^PANEL_SHA=' "$seen" | cut -d= -f2-) $(grep -E '^AGENT_SHA=' "$seen" | cut -d= -f2-)"
assert_has "…the run prints the manifest it checked" "MANIFEST: release v1.0.0"
assert_has "…and the verifier's word" "VERIFY OK"
assert_has "…and the digests" "quantum-panel-linux-amd64"
assert_has "…and the protocol commit, in full" "protocol b663ea5b663"
fresh; mv "$ROOT/quantum-protocol" "$ROOT/protocol-away"
build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict
assert_rc 1 "without the protocol repository next to the panel nothing is built"
assert_has "…and the run says where it has to be" "is not checked out next to the panel"
[ ! -d "$ROOT/tools/dist" ] && ok "…and the builder never ran" || bad "…and the builder never ran" "it did"
mv "$ROOT/protocol-away" "$ROOT/quantum-protocol"
fresh; build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict STUB_PROTOCOL_SHORT=1
assert_rc 1 "a bundle that does not name the protocol commit in full is refused"
assert_has "…saying what it names instead" "protocol is b663ea5b663e, not a commit"
[ ! -e "$ROOT/work/build.env" ] && ok "…and leaves no build.env" || bad "…and leaves no build.env" "there is one"
fresh; build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict STUB_PROTOCOL_MISMATCH=1
assert_rc 1 "a bundle whose panel and agent pin different protocol commits is refused"
assert_has "…saying so, with the flag it carries" "panel and agent pin different protocol commits ('1')"
[ ! -e "$ROOT/work/build.env" ] && ok "…and leaves no build.env" || bad "…and leaves no build.env" "there is one"
fresh; build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict STUB_PROTOCOL_FLAG_MISSING=1
assert_rc 1 "a bundle that does not say whether both pin the same protocol commit is refused"
assert_has "…saying so" "panel and agent pin different protocol commits (None)"
fresh; build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict STUB_PROTOCOL_FLAG_NUMBER=1
assert_rc 0 "a bundle that carries the flag as a number passes as well"
assert_eq "…build.env: PUBLISHABLE=1" 1 "$(build_env PUBLISHABLE)"
fresh; cp "$key_b" "$ROOT/work/signing.key"; chmod 600 "$ROOT/work/signing.key"
build v0.0.0-rehearsal.20261207.aaaaaaa SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=skip
assert_rc 0 "a rehearsal builds with a throwaway key"
assert_eq "…and is UNPUBLISHABLE" 0 "$(build_env PUBLISHABLE)"
assert_has "…the run says so" "UNPUBLISHABLE"
fresh; cp "$key_b" "$ROOT/work/signing.key"; chmod 600 "$ROOT/work/signing.key"
build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict
assert_rc 1 "the strict mode with any key but the published one refuses"
assert_has "…naming the key" "not the published release key"
[ ! -e "$ROOT/work/build.env" ] && ok "…and leaves no build.env" || bad "…and leaves no build.env" "there is one"
fresh; build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict STUB_GO=1
assert_rc 1 "a bundle built with another toolchain than asked is refused"
assert_has "…saying which" "built with go1.23.4, not go1.26.9"
fresh; build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict STUB_PANEL_SHA="$P3"
assert_rc 1 "a bundle that names another panel commit than asked is refused"
assert_has "…saying which" "panel is $P3"
fresh; build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict STUB_FAIL=1
assert_rc 1 "a failing builder fails the run"
[ ! -e "$ROOT/work/build.env" ] && ok "…and leaves no build.env" || bad "…and leaves no build.env" "there is one"
fresh; build v1.0.0 SIGNING_KEY="$ROOT/work/missing-key" PIN_MODE=strict
assert_rc 1 "no key file → nothing is built"
assert_has "…and the message says whose consent is needed" "the owner has to allow it once"
fresh; chmod 644 "$ROOT/work/signing.key"
build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict
assert_rc 1 "a key file others may read is refused"
fresh; build 1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict
assert_rc 1 "a version that is not vX.Y.Z is refused"
fresh; build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=maybe
assert_rc 1 "a pin mode that is neither strict nor skip is refused"
fresh; build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict PANEL_SHA=abc123
assert_rc 1 "a commit that is not a commit is refused"
fresh; mkdir "$ROOT/work/stage"
build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict
assert_rc 1 "a run directory that already holds a stage is refused"
[ ! -d "$ROOT/tools/dist" ] && ok "…and the builder never ran" || bad "…and the builder never ran" "it did"
fresh; build v1.0.0 SIGNING_KEY="$ROOT/work/signing.key" PIN_MODE=strict RELEASE_TOOLS="$ROOT/empty"
assert_rc 1 "without the release tools nothing is built"
rm -rf "$ROOT/tools/dist"

# =============================================================================
echo "# publishing a pre-release"
world; git_world
sha="$(panel_commit "a change")"
seed v1.0.0-alpha.30 "$P1" "$seed_stage" "$ROOT/empty.md" --prerelease --latest=false
stage="$(make_stage v1.0.0 "$key_a" "$sha" "$A1")"
pre() { # [VAR=value…] — release-publish.sh of a pre-release, from this section's stage
    publish KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$sha" "AGENT_SHA=$A1" "MARKER_DIR=$ROOT/marker" "STAGE=$stage" "$@"
}
pre "TOOLS_SHA=$TOOLS_SHA" "CORES_SHA=$CORES_SHA"
assert_rc 0 "a pre-release is published"
assert_eq "…not a draft any more" false "$(release_field v1.0.0 draft)"
assert_eq "…marked as a pre-release" true "$(release_field v1.0.0 prerelease)"
assert_eq "…never Latest" false "$(release_field v1.0.0 make_latest)"
assert_eq "…with twelve files" 12 "$(ls "$ROOT/state/$PANEL/releases/v1.0.0/assets" | wc -l)"
assert_eq "…its tag at the panel commit" "commit $sha" "$(cat "$ROOT/state/$PANEL/tags/v1.0.0")"
assert_eq "…and the older release untouched" "true false" "$(release_field v1.0.0-alpha.30 prerelease) $(release_field v1.0.0-alpha.30 make_latest)"
assert_has "…the run names it" "published v1.0.0"
assert_before "…first a draft, then the publishing" "release create v1.0.0" "release edit v1.0.0"
assert_call "…made a draft" "--draft"
assert_call "…at the panel commit" "--target $sha"
assert_before "…the files read back before publishing" "releases/assets/" "release edit v1.0.0"
assert_call "…published as a pre-release, not Latest" "--draft=false --prerelease --latest=false"
[ "$(grep -c -E -- '--latest( |$)' "$ROOT/log")" -eq 0 ] && ok "…no call ever asks for Latest" || bad "…no call ever asks for Latest" "a call did"
assert_eq "…the version file on main names it" v1.0.0 "$(origin_marker)"
assert_eq "…the file's commit is one commit" "latest-release.txt" "$(origin_changed refs/heads/main)"
assert_has "…the body records the panel commit, for the next run to know" "panel: $sha" "$(release_body v1.0.0)"
assert_has "…and the agent commit" "agent: $A1" "$(release_body v1.0.0)"
assert_has "…and tells a reader what it is" "**Pre-release.**" "$(release_body v1.0.0)"
assert_has "…how to verify" "stage-release.sh --check" "$(release_body v1.0.0)"
assert_has "…the panel commit, linked" "(https://github.com/$PANEL/commit/$sha)" "$(release_body v1.0.0)"
assert_has "…the agent commit, linked" "(https://github.com/$AGENT/commit/$A1)" "$(release_body v1.0.0)"
assert_has "…the tool commits" "quantum-release/commit/$TOOLS_SHA" "$(release_body v1.0.0)"
assert_has "…and every file's digest" "quantum-panel-linux-amd64" "$(release_body v1.0.0)"

echo "# the loop that must not happen"
head_set "$PANEL" main "$(origin_head)"
git -C "$ROOT/panel" fetch -q origin main
git -C "$ROOT/panel" checkout -q --detach "$(origin_head)"
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$(origin_head)" "PANEL_DIR=$ROOT/panel"
assert_rc 0 "a push of the version-file commit itself (were [skip ci] ever ignored)"
assert_eq "…builds nothing, publishes nothing, moves nothing" "0 0 0" "$(plan_get build) $(plan_get publish) $(plan_get marker)"
assert_has "…the run says why" "only moved latest-release.txt"

echo "# the version file goes only where it should"
world; git_world
sha="$(panel_commit "a change")"
seed v0.9.0 "$P3" "$seed_stage" "$ROOT/empty.md"
stage="$(make_stage v1.0.0 "$key_a" "$sha" "$A1")"
pre
assert_rc 0 "a pre-release beside a release marked Latest"
assert_eq "…the version file stays at the Latest one" v0.9.0 "$(origin_marker)"
assert_has "…and the run says so" "the release marked Latest is v0.9.0"
world; git_world
seed v1.0.1 "$P3" "$seed_stage" "$ROOT/empty.md" --prerelease --latest=false
stage="$(make_stage v1.0.0 "$key_a" "$P1" "$A1")"
run GH_NEWEST=v1.0.1 KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$P1" "AGENT_SHA=$A1" "MARKER_DIR=$ROOT/marker" "STAGE=$stage" -- bash "$SCRIPTS/release-publish.sh"
assert_rc 0 "a pre-release that is not the newest is published all the same"
assert_eq "…but the version file does not go backwards" v0.9.0 "$(origin_marker)"
assert_has "…the run says it is not the newest" "not the newest release"
world; git_world
sha="$(panel_commit "a change")"
stage="$(make_stage v1.0.0 "$key_a" "$sha" "$A1")"
# A promotion lands while the file is being moved — its label, and its own
# line in the file (it runs in a group of its own, so it can): the question
# is asked again after the push was refused, and the promotion wins.
cat > "$ROOT/marker/.git/hooks/pre-push" <<HOOK
#!/bin/sh
[ -e "$ROOT/hook-used" ] && exit 0
touch "$ROOT/hook-used"
PATH="$ROOT/bin:$PATH" GH_STATE="$ROOT/state" GH_LOG="$ROOT/log" \\
    gh release create v9.9.9 --repo "$PANEL" --target "$P3" --title v9.9.9 --notes-file "$ROOT/empty.md" --draft=false --prerelease=false --latest >/dev/null 2>&1
git -C "$ROOT/push" pull -q --ff-only origin main
printf 'v9.9.9\n' > "$ROOT/push/latest-release.txt"
git -C "$ROOT/push" commit -q -am "latest-release.txt: v9.9.9"
git -C "$ROOT/push" push -q origin main
HOOK
chmod +x "$ROOT/marker/.git/hooks/pre-push"
rm -f "$ROOT/hook-used"
pre
assert_rc 0 "a promotion that lands under the moving of the version file"
assert_eq "…the pre-release is out" "false true" "$(release_field v1.0.0 draft) $(release_field v1.0.0 prerelease)"
assert_eq "…the file keeps the promotion's line, not the pre-release's" v9.9.9 "$(origin_marker)"
assert_has "…the run says what it saw on asking again" "the release marked Latest is v9.9.9"
assert_has "…and that it wrote nothing" "latest-release.txt was not moved"
world; git_world
world; git_world
printf 'v1.0.0\n' > "$ROOT/push/latest-release.txt"
git -C "$ROOT/push" commit -q -am "someone moved the file"
git -C "$ROOT/push" push -q origin main
before="$(origin_head)"
publish KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$P1" "AGENT_SHA=$A1" "MARKER_DIR=$ROOT/marker" "STAGE=$stage"
assert_rc 0 "a pre-release the file already names"
assert_has "…the run says so" "already names v1.0.0"
assert_eq "…and nothing is committed" "$before" "$(origin_head)"

echo "# when the version file may move"
world; git_world
seed v1.0.0 "$P1" "$seed_stage" "$ROOT/empty.md" --prerelease --latest=false
lib -- 'rel_marker_wanted v1.0.0'; assert_rc 0 "no release marked Latest and the release is the newest → yes"
lib -- 'rel_marker_wanted v0.9.9'; assert_rc 1 "another release than the newest → no"
assert_has "…and the reason is logged" "v0.9.9 is not the newest release"
seed v9.9.9 "$P3" "$seed_stage" "$ROOT/empty.md" --draft=false --prerelease=false --latest
lib -- 'rel_marker_wanted v9.9.9'; assert_rc 1 "a release is marked Latest → no, not even for that release"
assert_has "…and the reason is logged" "the release marked Latest is v9.9.9"
run TAG=v1.0.0 MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-marker.sh"
assert_rc 0 "so the repair of the version file moves nothing while a release is marked Latest"
assert_eq "…the file stays" v0.9.0 "$(origin_marker)"
assert_has "…and the run says why" "the release marked Latest is v9.9.9"
world
seed v1.0.0 "$P1" "$seed_stage" "$ROOT/empty.md" --prerelease --latest=false
GH_FAIL=releases/latest lib -- 'rel_marker_wanted v1.0.0'; assert_rc 2 "GitHub not answering about Latest → 2, never read as none"
GH_FAIL=releases lib -- 'rel_marker_wanted v1.0.0'; assert_rc 2 "…nor about the releases → 2"
world; git_world
seed v1.0.0 "$P1" "$seed_stage" "$ROOT/empty.md" --prerelease --latest=false
lib "GH_FAIL=releases/latest" -- "rel_marker_commit $ROOT/marker v1.0.0 rel_marker_wanted"; assert_rc 2 "so nothing is written to main while GitHub will not say what is Latest"
lib "GH_FAIL=releases?per_page" -- "rel_marker_commit $ROOT/marker v1.0.0 rel_marker_wanted"; assert_rc 2 "…nor which release is the newest"
assert_eq "…the file stays" v0.9.0 "$(origin_marker)"
run "GH_FAIL=releases/latest" TAG=v1.0.0 MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-marker.sh"
assert_rc 1 "and the repair of the file fails then, instead of guessing"
assert_has "…saying to start the workflow again" "start the workflow again"
assert_eq "…the file still stays" v0.9.0 "$(origin_marker)"

echo "# a Dev build"
world; git_world
dev="v0.0.0-dev.20260105.${P2:0:7}"
old1="v0.0.0-dev.20260104.0000000"; old2="v0.0.0-dev.20260103.0000000"
look1="v1.0.0-dev.20260106.0000000"; look2="v0.0.0-devx.20260106.0000000"; look3="v0.0.0-dev.2026016.0000000"
for t in "$old1" "$old2" "$look1" "$look2" "$look3" v1.0.0; do seed "$t" "$P2" "$seed_stage" "$ROOT/empty.md" --prerelease --latest=false; done
stage="$(make_stage "$dev" "$key_a" "$P2" "$A2")"
before="$(origin_head)"
publish KIND=dev "TAG=$dev" "PANEL_SHA=$P2" "AGENT_SHA=$A2" "STAGE=$stage"
assert_rc 0 "a Dev build is published"
assert_eq "…as a pre-release, never Latest" "false true false" "$(release_field "$dev" draft) $(release_field "$dev" prerelease) $(release_field "$dev" make_latest)"
assert_eq "…the older Dev builds are gone" "absent absent" "$(release_field "$old1" tag_name) $(release_field "$old2" tag_name)"
assert_eq "…with their tags; every look-alike and every release stays" "$dev $look3 $look2 v1.0.0 $look1" "$(fake_tags)"
for t in v1.0.0 "$look1" "$look2" "$look3"; do
    assert_no_call "only a Dev tag is deleted — never $t" "release delete $t "
done
[ "$(calls 'release delete ')" -eq 2 ] && ok "…exactly two deletions" || bad "…exactly two deletions" "$(calls 'release delete ')"
assert_call "…each with its tag" "--cleanup-tag"
assert_eq "…and nothing was pushed to main for it" "$before" "$(origin_head)"
assert_eq "…the version file names no Dev build" v0.9.0 "$(origin_marker)"
assert_no_call "…the run did not even ask what is Latest" "releases/latest"
assert_has "…and its body says what it is" "**Dev build — for a test server.**" "$(release_body "$dev")"

echo "# what is never published"
world; git_world
sha="$(panel_commit "a change")"
stage_b="$(make_stage v1.0.0 "$key_b" "$sha" "$A1")"
pre "STAGE=$stage_b"
assert_rc 1 "a stage signed with another key is not published"
assert_has "…the run says nothing was published" "nothing was published"
assert_has "…and why" "not the published release key"
assert_no_call "…and nothing was created" "release create"
stage="$(make_stage v1.0.0 "$key_a" "$sha" "$A1")"
printf '\n# one more byte\n' >> "$stage/install-panel.sh"
pre
assert_rc 1 "a stage changed after it was made is not published"
assert_no_call "…and nothing was created" "release create"
stage="$(make_stage v1.0.0 "$key_a" "$sha" "$A1")"
rm "$stage/quantum"
pre
assert_rc 1 "a stage with a file missing is not published"
assert_has "…and the run says which" "does not hold exactly the twelve files"
stage="$(make_stage v1.0.0 "$key_a" "$P3" "$A2")"
pre
assert_rc 0 "control: the same stage files publish for the commits of the run"
assert_has "…and the body names the panel commit the run was given" "panel: $sha" "$(release_body v1.0.0)"
world
seed v1.0.0 "$sha" "$stage" "$ROOT/empty.md" --prerelease --latest=false
: > "$ROOT/log"
pre
assert_rc 1 "a release that exists already is not made again"
assert_has "…the run says so" "exists already (published)"
assert_no_call "…and nothing is created or changed" "release create"
assert_no_call "…" "release edit"
world
seed v1.0.0 "$sha" "$stage" "$ROOT/empty.md" --draft
: > "$ROOT/log"
pre
assert_rc 1 "nor is a draft that exists already"
assert_has "…the run says so" "exists already (draft)"
assert_no_call "…and nothing is created or changed" "release edit"
world; : > "$ROOT/log"
pre "STAGE=$ROOT/empty"
assert_rc 1 "a directory that is not a stage"
assert_no_calls "…and GitHub is not asked for anything"
world; git_world
tag_set v1.0.0 "$P3"
pre
assert_rc 1 "a tag that already names another commit"
assert_has "…the run says so" "already names another commit ($P3)"
assert_eq "…nothing was made under it" absent "$(release_field v1.0.0 tag_name)"
assert_no_call "…not even a draft" "release create"
assert_no_call "…and it was not published" "release edit"
assert_eq "…the other commit keeps the tag" "commit $P3" "$(cat "$ROOT/state/$PANEL/tags/v1.0.0")"
world; git_world
run GH_CORRUPT=quantum KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$sha" "AGENT_SHA=$A1" "MARKER_DIR=$ROOT/marker" "STAGE=$stage" -- bash "$SCRIPTS/release-publish.sh"
assert_rc 1 "a file that comes back different from what was uploaded"
assert_has "…the run names it" "quantum came back different"
assert_has "…and says nothing was published" "nothing was published"
assert_no_call "…nothing was published" "release edit"
assert_eq "…the draft is removed again" absent "$(release_field v1.0.0 tag_name)"
world; git_world
run GH_FAIL=releases/assets KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$sha" "AGENT_SHA=$A1" "MARKER_DIR=$ROOT/marker" "STAGE=$stage" -- bash "$SCRIPTS/release-publish.sh"
assert_rc 1 "files that cannot be read back"
assert_eq "…leave no draft behind" absent "$(release_field v1.0.0 tag_name)"
assert_no_call "…and nothing is published" "release edit"
world; git_world
run GH_FAIL=no-such-call KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$sha" "AGENT_SHA=$A1" "MARKER_DIR=$ROOT/marker" "STAGE=$stage" -- bash "$SCRIPTS/release-publish.sh"
assert_rc 0 "control: an injected failure that matches no call changes nothing"
assert_eq "…the release is out" false "$(release_field v1.0.0 draft)"
world; git_world
run GH_EDIT_DROP=--prerelease KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$sha" "AGENT_SHA=$A1" "MARKER_DIR=$ROOT/marker" "STAGE=$stage" -- bash "$SCRIPTS/release-publish.sh"
assert_rc 1 "a publishing step that leaves the release unmarked as a pre-release"
assert_has "…is caught by reading the release again" "is not marked as a pre-release"
assert_has "…and the message says what to do" "gh release edit v1.0.0 --prerelease"
assert_eq "…the release is out, wrongly marked: the run is red, and says why" "false false" "$(release_field v1.0.0 draft) $(release_field v1.0.0 prerelease)"
assert_eq "…and the version file was not moved" v0.9.0 "$(origin_marker)"
world; git_world
run "GH_TAG_AT=$P3" KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$sha" "AGENT_SHA=$A1" "MARKER_DIR=$ROOT/marker" "STAGE=$stage" -- bash "$SCRIPTS/release-publish.sh"
assert_rc 1 "a tag that, once published, names another commit"
assert_has "…the run says so" "does not name the panel commit the bundle was built from"
assert_eq "…the release is out — the tag is what is wrong" false "$(release_field v1.0.0 draft)"
world; git_world
run "GH_FAIL=--draft=false" KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$sha" "AGENT_SHA=$A1" "MARKER_DIR=$ROOT/marker" "STAGE=$stage" -- bash "$SCRIPTS/release-publish.sh"
assert_rc 1 "a publishing step that fails"
assert_eq "…removes the draft it made" absent "$(release_field v1.0.0 tag_name)"
world; git_world
run GH_NOOP=edit KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$sha" "AGENT_SHA=$A1" "MARKER_DIR=$ROOT/marker" "STAGE=$stage" -- bash "$SCRIPTS/release-publish.sh"
assert_rc 1 "a publishing step that reports success but changes nothing"
assert_has "…is caught by reading the release again" "still a draft"
assert_eq "…and its draft is removed" absent "$(release_field v1.0.0 tag_name)"
world; git_world
sha="$(panel_commit "a change")"
run GH_FAIL=releases/latest KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$sha" "AGENT_SHA=$A1" "MARKER_DIR=$ROOT/marker" "STAGE=$stage" -- bash "$SCRIPTS/release-publish.sh"
assert_rc 1 "published, but GitHub will not say what is marked Latest"
assert_eq "…the release is out" false "$(release_field v1.0.0 draft)"
assert_eq "…and the version file was not moved on a guess" v0.9.0 "$(origin_marker)"
assert_has "…the run says to start the workflow again" "start the workflow again"
plan KIND=prerelease EVENT_NAME=push GITHUB_REF=refs/heads/main "GITHUB_SHA=$sha" "PANEL_DIR=$ROOT/panel"
assert_rc 0 "that run started again plans no second release"
assert_eq "…only the moving of the version file" "0 1" "$(plan_get build) $(plan_get marker)"
run TAG=v1.0.0 MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-marker.sh"
assert_rc 0 "which the marker script does"
assert_eq "…and the file names the release" v1.0.0 "$(origin_marker)"
assert_eq "…with no second release" 1 "$(release_count)"
run TAG=v1.0.0 MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-marker.sh"
assert_rc 0 "and again, harmlessly"
assert_eq "…with no second commit" "latest-release.txt" "$(origin_changed refs/heads/main)"

echo "# what publish refuses before it asks GitHub anything"
world; git_world
for case_ in "KIND=prerelease TAG=$dev" "KIND=dev TAG=v1.0.0" "KIND=rehearsal TAG=v1.0.0" "KIND=prerelease TAG=v1.0" \
             "KIND=prerelease TAG=1.0.0" "KIND=dev TAG=v0.0.0-dev.20260105.ABCD123" "KIND=dev TAG=v0.0.0-dev.20260105.abc1234/.."; do
    # shellcheck disable=SC2086
    publish $case_ "PANEL_SHA=$P1" "AGENT_SHA=$A1" "STAGE=$seed_stage"
    assert_rc 1 "refused: $case_"
done
: > "$ROOT/log"
publish KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$P1" "AGENT_SHA=$A1" "STAGE=$seed_stage"
assert_rc 1 "a pre-release without a checkout that may push to main"
assert_has "…MARKER_DIR is required" "MARKER_DIR"
publish KIND=prerelease TAG=v1.0.0 "PANEL_SHA=abc" "AGENT_SHA=$A1" MARKER_DIR="$ROOT/marker" "STAGE=$seed_stage"
assert_rc 1 "a commit that is not a commit"
publish KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$P1" "AGENT_SHA=$A1" MARKER_DIR="$ROOT/marker" "STAGE=$stage" RELEASE_TOOLS="$ROOT/empty"
assert_rc 1 "without the release tools there is no check and no release"
assert_has "…and the run names the tools" "RELEASE_TOOLS does not hold"
publish KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$P1" "AGENT_SHA=$A1" MARKER_DIR="$ROOT/marker" "STAGE=$stage" QUANTUM_RELEASE_KEY_PIN=skip
assert_rc 1 "the key check cannot be skipped for a release"
assert_has "…even for a stage that is otherwise in order" "the release key check cannot be skipped"
publish KIND=prerelease TAG=v1.0.0 "PANEL_SHA=$P1" "AGENT_SHA=$A1" MARKER_DIR="$ROOT/marker" "STAGE=$stage" QUANTUM_RELEASE_KEY_PIN="$(openssl pkey -in "$key_b" -pubout -outform DER | sha256sum | cut -d' ' -f1)"
assert_rc 1 "a pin of another key, given by the environment, does not make that key's stage a release for this tag either"
assert_has "…the stage was signed with the published one, which is not that pin" "not the published release key"
assert_no_calls "…and in none of these was GitHub asked for anything"
run TAG="$dev" MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-marker.sh"
assert_rc 1 "the marker script refuses a Dev tag"
run TAG=v1.0.0-alpha.30 MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-marker.sh"
assert_rc 1 "the marker script refuses a tag that is not of the line"
run TAG=v1.0.0 MARKER_DIR="$ROOT/empty" -- bash "$SCRIPTS/release-marker.sh"
assert_rc 1 "the marker script refuses a directory that is not a checkout"
assert_no_calls "…and asks GitHub for nothing in any of them"

# =============================================================================
echo "# marking a release Latest"
world; git_world
stage="$(make_stage v1.0.0 "$key_a" "$P1" "$A1")"
seed v1.0.0 "$P1" "$stage" "$ROOT/empty.md" --prerelease --latest=false
seed v1.0.1-beta.1 "$P3" "$seed_stage" "$ROOT/empty.md" --prerelease --latest=false
lib -- 'rel_latest'; assert_rc 1 "before: no release is marked Latest"
: > "$ROOT/log"
promote
assert_rc 0 "a release is marked Latest"
assert_eq "…no longer a pre-release" false "$(release_field v1.0.0 prerelease)"
assert_eq "…and GitHub answers it as Latest" v1.0.0 "$(fake api "repos/$PANEL/releases/latest" --jq .tag_name)"
assert_eq "…the version file names it" v1.0.0 "$(origin_marker)"
assert_call "…with one call" "release edit v1.0.0 --repo $PANEL --draft=false --prerelease=false --latest"
assert_before "…after its files were read and checked" "releases/assets/" "release edit v1.0.0"
assert_eq "…the other release is untouched" "true false" "$(release_field v1.0.1-beta.1 prerelease) $(release_field v1.0.1-beta.1 make_latest)"
assert_eq "…and no release was added or removed" 2 "$(release_count)"
assert_no_call "…nothing was built or created" "release create"
before="$(origin_head)"
promote
assert_rc 0 "saying it again is harmless"
assert_eq "…and adds no commit" "$before" "$(origin_head)"
world; git_world
seed v1.0.0 "$P1" "$stage" "$ROOT/empty.md" --prerelease --latest=false
printf 'tampered\n' >> "$ROOT/state/$PANEL/releases/v1.0.0/assets/quantum"
promote
assert_rc 1 "a release whose files no longer verify is not marked Latest"
assert_has "…the strict check says why" "SHA256SUMS does not match"
assert_no_call "…and GitHub was not asked to change the label" "release edit"
assert_eq "…the release is still a pre-release" true "$(release_field v1.0.0 prerelease)"
assert_eq "…and main is untouched" v0.9.0 "$(origin_marker)"
world; git_world
seed v1.0.0 "$P1" "$stage" "$ROOT/empty.md" --prerelease --latest=false
run GH_NOOP=edit TAG=v1.0.0 MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-promote.sh"
assert_rc 1 "a label that does not change is caught"
assert_has "…the run says so" "does not answer v1.0.0 as the release marked Latest"
assert_eq "…and the version file is not moved" v0.9.0 "$(origin_marker)"
world; git_world
seed v1.0.0-alpha.30 "$P1" "$seed_stage" "$ROOT/empty.md" --prerelease --latest=false
seed "$dev" "$P2" "$seed_stage" "$ROOT/empty.md" --prerelease --latest=false
: > "$ROOT/log"
run TAG=v1.0.0-alpha.30 MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-promote.sh"
assert_rc 1 "an alpha release that is published is not marked Latest"
assert_has "…only vX.Y.Z exactly" "only a release of this line"
assert_no_calls "…and GitHub was asked for nothing"
run TAG="$dev" MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-promote.sh"
assert_rc 1 "a Dev build that is published is never marked Latest"
assert_no_calls "…and GitHub was asked for nothing"
assert_eq "…both are still pre-releases" "true true" "$(release_field v1.0.0-alpha.30 prerelease) $(release_field "$dev" prerelease)"
run TAG=v1.0.0-alpha.30 MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-promote.sh"
assert_rc 1 "nor a pre-release of the old line"
run TAG=v1.0.0 MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-promote.sh"
assert_rc 1 "nor a release that does not exist"
assert_has "…the run says there is none" "no published release v1.0.0"
seed v1.0.0 "$P1" "$stage" "$ROOT/empty.md" --draft
run TAG=v1.0.0 MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-promote.sh"
assert_rc 1 "nor a draft"
run TAG=v1.0.0 -- bash "$SCRIPTS/release-promote.sh"
assert_rc 1 "without a checkout that may push to main"
run TAG=v1.0.0 MARKER_DIR="$ROOT/empty" -- bash "$SCRIPTS/release-promote.sh"
assert_rc 1 "with a directory that is no checkout"
world; git_world
seed v1.0.0 "$P1" "$stage" "$ROOT/empty.md" --prerelease --latest=false
: > "$ROOT/log"
run TAG=v1.0.0 MARKER_DIR="$ROOT/marker" RELEASE_TOOLS="$ROOT/empty" -- bash "$SCRIPTS/release-promote.sh"
assert_rc 1 "without the release tools there is no check and no change"
assert_no_calls "…and GitHub was asked for nothing"
world; git_world
seed v1.0.0 "$P1" "$stage" "$ROOT/empty.md" --prerelease --latest=false
run "GH_FAIL=--latest" TAG=v1.0.0 MARKER_DIR="$ROOT/marker" -- bash "$SCRIPTS/release-promote.sh"
assert_rc 1 "a failing edit"
assert_call "…it tried the one call" "release edit v1.0.0 --repo $PANEL --draft=false --prerelease=false --latest"
assert_no_call "…and nothing was created or deleted" "release delete"
assert_eq "…the release is still a pre-release" true "$(release_field v1.0.0 prerelease)"
assert_eq "…and the version file was not moved" v0.9.0 "$(origin_marker)"

# =============================================================================
echo "# the workflow file"
assert_line() { # name line — an empty expectation would match every blank line: never one
    if [ -z "$2" ]; then bad "$1" "the expected line is empty"; return; fi
    if grep -q -F -x -- "$2" "$WORKFLOW"; then ok "$1"; else bad "$1" "no line: $2"; fi; }
yline() { grep -n -F -x -- "$1" "$WORKFLOW" | head -n 1 | cut -d: -f1; }
assert_order() { # name earlier-line later-line
    local a b
    a="$(yline "$2")"; b="$(yline "$3")"
    if [[ -n "$a" && -n "$b" && "$a" -lt "$b" ]]; then ok "$1"; else bad "$1" "'$2' at '${a:-none}', '$3' at '${b:-none}'"; fi
}
[ -f "$WORKFLOW" ] && ok "the workflow file exists" || bad "the workflow file exists" "missing"
assert_line "a push triggers it from main alone" "    branches: [main]"
assert_line "a notification from the agent repository triggers it" "    types: [main-updated]"
assert_line "by hand, with the four kinds" "        options: [prerelease, dev, latest, rehearsal]"
assert_line "…and a rehearsal as the default: the button does nothing public" "        default: rehearsal"
assert_line "it may create releases and push to main" "  contents: write"
want_group="$(cat <<'Y'
  group: ${{ format('release-{0}{1}', github.event.inputs.kind || 'pre', github.event.inputs.kind == 'rehearsal' && github.run_id || '') }}
Y
)"
assert_line "one publication of a kind at a time, each kind in a group of its own (GitHub cancels a waiting run when a second one arrives in its group)" "$want_group"
assert_line "…and a run in progress is never cancelled" "  cancel-in-progress: false"
assert_line "the release key is the owner's secret, nothing else" '          RELEASE_KEY: ${{ secrets.QUANTUM_SIGNING_KEY }}'
assert_line "a notification run waits for a following panel merge" "        if: github.event_name == 'repository_dispatch'"
assert_line "…five minutes" "        run: sleep 300"
assert_line "the key file is removed even after a failure" "        if: always() && steps.plan.outputs.build == '1'"
assert_line "a rehearsal's files go to the run's artifacts only" "        if: steps.plan.outputs.build == '1' && steps.plan.outputs.pin_mode == 'skip'"
assert_line "publishing waits for the plan" "        if: steps.plan.outputs.publish == '1'"
assert_line "marking Latest waits for the plan" "        if: steps.plan.outputs.promote == '1'"
assert_line "moving the file waits for the plan" "        if: steps.plan.outputs.marker == '1'"
[ "$(grep -c -F -x -- "          persist-credentials: false" "$WORKFLOW")" -eq 5 ] && ok "the build's five checkouts carry no token" || bad "the build's five checkouts carry no token" "$(grep -c -F -x -- '          persist-credentials: false' "$WORKFLOW")"
assert_line "the protocol repository sits next to the panel's checkout, where the builder reads it" "          path: quantum-protocol"
top_env="$(awk '/^env:/{on=1; next} /^jobs:/{on=0} on' "$WORKFLOW")"
if printf '%s\n' "$top_env" | grep -q -E '\$\{\{ *(runner|steps|env|job|needs|strategy|matrix)\.'; then
    bad "the env block above the jobs reads nothing GitHub refuses there (a run whose file does never starts)" "$(printf '%s ' "$top_env")"
else
    ok "the env block above the jobs reads nothing GitHub refuses there"
fi
assert_line "…so the run's directory is the workspace's, not the runner's" '  WORK: ${{ github.workspace }}/release-work'
grep -q -E '^ *pull_request:' "$WORKFLOW" && bad "nothing runs on a pull request" "it does" || ok "nothing runs on a pull request"
grep -q -F -x -- "          path: marker" "$WORKFLOW" && ok "one checkout may push: main, for the version file" || bad "one checkout may push: main, for the version file" "none"
assert_line "…only for a pre-release, a promotion or the moving of the file" "        if: (steps.plan.outputs.publish == '1' && steps.plan.outputs.kind == 'prerelease') || steps.plan.outputs.marker == '1' || steps.plan.outputs.promote == '1'"
assert_order "it comes after the build" "        run: bash panel/.github/scripts/release-build.sh" "          path: marker"
assert_order "…and before anything is published" "          path: marker" "        run: bash panel/.github/scripts/release-publish.sh"
assert_order "the key file is removed after the build" "        run: bash panel/.github/scripts/release-build.sh" "      - name: Remove the key file"
for script in release-plan.sh release-build.sh release-publish.sh release-promote.sh release-marker.sh; do
    grep -q -F -x -- "        run: bash panel/.github/scripts/$script" "$WORKFLOW" && ok "it runs $script" || bad "it runs $script" "not referenced"
    [ -f "$SCRIPTS/$script" ] && ok "…which exists" || bad "…which exists" "missing"
done
[ "$(grep -c -F "run: bash panel/.github/scripts/" "$WORKFLOW")" -eq 5 ] && ok "and runs these five scripts and no other file" || bad "and runs these five scripts and no other file" "$(grep -c -F 'run: bash panel/.github/scripts/' "$WORKFLOW")"
# What each script says it needs is handed to it by its step. The test runs
# the scripts with everything they need, so it cannot see a step that hands
# too little — a run started by hand on 2026-12-07 did: a promotion was not
# told where the release tools are.
step_env() { # step name → the variables the env block of that step sets
    local n
    n="$(grep -n -F -x -- "      - name: $1" "$WORKFLOW" | cut -d: -f1)"
    [ -n "$n" ] || return 1
    sed -n "$((n + 1)),\$p" "$WORKFLOW" | sed -n -e '/^      - /Q' -e '/^        run:/Q' -e '/^        uses:/Q' -e 'p' | sed -n 's/^          \([A-Z_0-9]*\):.*/\1/p'
}
needs_env() { # step name variable…
    local step="$1" have; shift
    have="$(step_env "$step")" || { bad "$step has a step" "no step of that name"; return; }
    for v in "$@"; do
        if printf '%s\n' "$have" | grep -q -x -- "$v"; then ok "$step hands the script $v"; else bad "$step hands the script $v" "its env block sets: $(printf '%s ' $have)"; fi
    done
}
needs_env "Decide what this run does" KIND EVENT_NAME GITHUB_REF GITHUB_SHA PAYLOAD_SHA INPUT_VERSION PANEL_DIR WORK
needs_env "Put the release key in a file" RELEASE_KEY
needs_env "Build, verify and lay out the release" VERSION PANEL_SHA AGENT_SHA PANEL_DIR AGENT_DIR RELEASE_TOOLS CORES_DIR WORK SIGNING_KEY PIN_MODE
needs_env "Publish the release" KIND TAG PANEL_SHA AGENT_SHA WORK RELEASE_TOOLS MARKER_DIR
needs_env "Mark the release Latest (the owner's confirmation)" TAG WORK RELEASE_TOOLS MARKER_DIR
needs_env "Move latest-release.txt to the published release" TAG MARKER_DIR
for line in '  WORK: ${{ github.workspace }}/release-work' '  KEY_FILE: ${{ github.workspace }}/release-work/signing.key' '  GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}'; do
    assert_line "the whole run gets: $line" "$line"
done
for step in "Check out the agent commit" "Check out the engine ledger" "Check out the protocol repository" "Set up Go" "Build, verify and lay out the release"; do
    n="$(grep -n -F -x -- "      - name: $step" "$WORKFLOW" | cut -d: -f1)"
    [ -n "$n" ] && [ "$(sed -n "$((n + 1))p" "$WORKFLOW")" = "        if: steps.plan.outputs.build == '1'" ] && ok "\"$step\" waits for the plan" || bad "\"$step\" waits for the plan" "line $n"
done
# A promotion checks the release's files before it changes the label: it
# needs the release tools although it builds nothing (a run started by hand
# on 2026-12-07 showed the tools missing there).
n="$(grep -n -F -x -- "      - name: Check out the release tools" "$WORKFLOW" | cut -d: -f1)"
if [ -n "$n" ] && [ "$(sed -n "$((n + 1))p" "$WORKFLOW")" = "        if: steps.plan.outputs.build == '1' || steps.plan.outputs.promote == '1'" ]; then
    ok "the release tools are checked out for a build and for a promotion"
else bad "the release tools are checked out for a build and for a promotion" "line ${n:-none}: $(sed -n "$((n + 1))p" "$WORKFLOW")"; fi
[ -f "$(dirname "$WORKFLOW")/dev-runtime.yml" ] && bad "the dormant dev-runtime.yml is gone" "it is still there" || ok "the dormant dev-runtime.yml is gone"

printf '== release workflow scripts: %d passed, %d failed ==\n' "$PASS" "$FAIL"
[ "$FAIL" -eq 0 ]
