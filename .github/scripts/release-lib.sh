#!/usr/bin/env bash
# release-lib.sh — what the scripts of the Release workflow share:
# release-plan.sh, release-build.sh, release-publish.sh, release-promote.sh
# and release-marker.sh (.github/workflows/release.yml). They source it.
#
# Publication rule of 2026-12-06 (the owner's), in the order it happens:
#   1. a merge into main builds the next vX.Y.Z and publishes it as a
#      PRE-RELEASE — GitHub builds it; nothing comes from a laptop;
#   2. when the owner confirms that release is bug-free it is marked
#      Latest: the same release, no rebuild (release-promote.sh);
#   3. a Dev build is tagged v0.0.0-dev.<date>.<sha>, is made by hand from
#      dev (kind "dev"), and is never what a plain install takes.
# latest-release.txt on main names the version a plain install gets: the
# release marked Latest or, until there is one, the newest pre-release.
#
# Two rules for everything that asks GitHub:
#   — an answer is used only when it has the shape it must have;
#   — "GitHub did not answer" is never read as "there is none". A 404 means
#     there is none; any other failure stops the run before it guesses.
#
# The token gh uses (GH_TOKEN / GITHUB_TOKEN) needs contents: write on the
# panel repository. No private key is read here: only release-build.sh is,
# from the file the workflow writes from its secret.

REL_REPO="${RELEASE_REPO:-${GITHUB_REPOSITORY:-Dark-modem/quantum-panel}}"
REL_AGENT_REPO="${RELEASE_AGENT_REPO:-Dark-modem/quantum-agent}"
REL_TOOLS_REPO="${RELEASE_TOOLS_REPO:-Dark-modem/quantum-release}"
REL_CORES_REPO="${RELEASE_CORES_REPO:-Dark-modem/quantum-cores}"
# The sha256 of the published release key's DER form — the pin the agent
# installer carries. A stage signed with any other key is never published.
REL_KEY_PIN="${QUANTUM_RELEASE_KEY_PIN:-66fec7fd4eeaaefd5881a6af8a23eece644cfe74d83093f975c37fa6a16ab40e}"
REL_GIT_NAME="${RELEASE_GIT_NAME:-github-actions[bot]}"
REL_GIT_EMAIL="${RELEASE_GIT_EMAIL:-41898282+github-actions[bot]@users.noreply.github.com}"

# The eleven files every release has besides its bundle zip.
REL_FIXED_ASSETS=(
    SHA256SUMS SHA256SUMS.sig
    checksums.txt checksums.txt.sig
    install-panel.sh quantum
    quantum-panel-linux-amd64 quantum-panel-linux-amd64.sig
    quantum-panel-linux-arm64 quantum-panel-linux-arm64.sig
    signing-public.pem
)

rel_log()  { printf '[release] %s\n' "$*"; }
rel_fail() { printf '[release] FAIL: %s\n' "$*" >&2; exit 1; }
rel_need() { command -v "$1" >/dev/null 2>&1 || rel_fail "need $1 on PATH"; }

# One value out of a KEY=value file an earlier step wrote (plan.env, build.env);
# nothing when the file or the key is not there.
rel_env_get() { { grep -E "^$2=" -- "$1" 2>/dev/null || true; } | head -n 1 | cut -d= -f2-; }

rel_is_sha()     { [[ "$1" =~ ^[0-9a-f]{40}$ ]]; }
rel_is_stable()  { [[ "$1" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; }       # a release of this line
rel_is_dev()     { [[ "$1" =~ ^v0\.0\.0-dev\.[0-9]{8}\.[0-9a-f]{7,40}$ ]]; } # a Dev build
rel_is_version() { [[ "$1" =~ ^v[0-9]+\.[0-9]+\.[0-9]+(-[A-Za-z0-9.-]+)?$ ]]; } # what a bundle may be called
rel_is_asset()   { [[ "$1" =~ ^[A-Za-z0-9._-]+$ ]]; }               # a file name GitHub may hold
rel_dev_tag()    { printf 'v0.0.0-dev.%s.%s\n' "$(date -u +%Y%m%d)" "${1:0:7}"; } # of the panel commit

# ---------------------------------------------------------------- GitHub ----
# One question to the REST API of REPOSITORY; the answer lands in REL_OUT.
#   returns 0  — answered
#   returns 1  — GitHub answers 404: there is no such thing
#   returns 2  — GitHub did not answer, or not with the shape asked for
# (Its output is captured, so a failure is never just a line in a log.)
REL_OUT=""
rel_api() { # repository path jq-program
    local out rc=0
    out="$(gh api "repos/$1/$2" --jq "$3" 2>&1)" || rc=$?
    case "$rc:$out" in
        0:*) REL_OUT="$out"; return 0 ;;
        *:*"HTTP 404"*) return 1 ;;
        *) printf '%s\n' "$out" >&2; REL_OUT=""; return 2 ;;
    esac
}

rel_head() { # repository branch → the commit the branch is at; 1 no such branch, 2 no answer
    rel_api "$1" "git/ref/heads/$2" .object.sha || return $?
    rel_is_sha "$REL_OUT" || return 2
    printf '%s\n' "$REL_OUT"
}

rel_tag_commit() { # tag → the commit it names; 1 no such tag, 2 no answer. An annotated tag is followed.
    local type
    rel_api "$REL_REPO" "git/ref/tags/$1" .object.type || return $?
    type="$REL_OUT"
    case "$type" in
        commit) rel_api "$REL_REPO" "git/ref/tags/$1" .object.sha || return $? ;;
        tag)
            rel_api "$REL_REPO" "git/ref/tags/$1" .object.sha || return $?
            rel_is_sha "$REL_OUT" || return 2
            rel_api "$REL_REPO" "git/tags/$REL_OUT" .object.sha || return $? ;;
        *) return 2 ;;
    esac
    rel_is_sha "$REL_OUT" || return 2
    printf '%s\n' "$REL_OUT"
}

rel_tags() { # every tag that starts with v — only on a complete answer
    local out rc=0
    out="$(gh api "repos/$REL_REPO/git/matching-refs/tags/v" --paginate --jq '.[].ref' 2>&1)" || rc=$?
    [ "$rc" -eq 0 ] || { printf '%s\n' "$out" >&2; return 2; }
    printf '%s\n' "$out" | sed 's|^refs/tags/||'
}

rel_next_version() { # one patch above the highest vX.Y.Z tag; v1.0.0 when there is none.
    # Only that exact shape counts: alpha, beta and dev tags are not releases of this line.
    local highest tags
    tags="$(rel_tags)" || rel_fail "cannot read the tags of $REL_REPO — nothing was built"
    highest="$(printf '%s\n' "$tags" | grep -E '^v[0-9]+\.[0-9]+\.[0-9]+$' | sort -V | tail -n 1 || true)"
    if [ -z "$highest" ]; then printf 'v1.0.0\n'; return 0; fi
    awk -F '[v.]' '{ printf "v%d.%d.%d\n", $2, $3, $4 + 1 }' <<< "$highest"
}

# Every release, drafts included (the token has write access), newest first:
# one JSON array per page. Returns 2 when GitHub did not answer.
rel_releases_json() {
    local out rc=0
    out="$(gh api --paginate --slurp "repos/$REL_REPO/releases?per_page=100" 2>&1)" || rc=$?
    [ "$rc" -eq 0 ] || { printf '%s\n' "$out" >&2; return 2; }
    printf '%s\n' "$out"
}

# The JSON object of one release, read from the list. Returns 3 when there
# is no release under that tag, 2 when the list could not be read.
rel_release_json() { # tag
    local out rc=0
    out="$(rel_releases_json | python3 -I -c '
import json, sys
for page in json.load(sys.stdin):
    for release in page:
        if release.get("tag_name") == sys.argv[1]:
            print(json.dumps(release))
            sys.exit(0)
sys.exit(3)
' "$1")" || rc=$?
    case "$rc" in
        0) printf '%s\n' "$out" ;;
        3) return 3 ;;
        *) return 2 ;;
    esac
}

# A field of one JSON object on stdin: true, false, a number or a string.
rel_json_get() { python3 -I -c '
import json, sys
value = json.load(sys.stdin)[sys.argv[1]]
print("true" if value is True else "false" if value is False else value)
' "$1"; }

# "draft", "published" or "missing" — what there is under TAG; 2 when GitHub did not answer.
rel_release_state() { # tag
    local out rc=0
    out="$(rel_release_json "$1")" || rc=$?
    case "$rc" in
        0) rel_json_get draft <<< "$out" | sed 's/^true$/draft/; s/^false$/published/' ;;
        3) printf 'missing\n' ;;
        *) return 2 ;;
    esac
}

# The release marked Latest, and whether there is one.
#   returns 0 and prints its tag · 1 when there is none (GitHub answers 404) · 2 no answer
rel_latest() {
    rel_api "$REL_REPO" releases/latest .tag_name || return $?
    [ -n "$REL_OUT" ] || return 2
    printf '%s\n' "$REL_OUT"
}

# The newest published release that is not a Dev build (the list is newest
# first). Prints nothing when there is none; 2 when GitHub did not answer.
rel_newest_release() {
    local out rc=0
    out="$(rel_releases_json | python3 -I -c '
import json, re, sys
dev = re.compile(r"^v0\.0\.0-dev\.")
for page in json.load(sys.stdin):
    for release in page:
        if not release.get("draft") and not dev.match(release.get("tag_name") or ""):
            print(release["tag_name"])
            sys.exit(0)
')" || rc=$?
    case "$rc" in
        0) printf '%s\n' "$out" ;;
        *) return 2 ;;
    esac
}

# Whether latest-release.txt on main may name TAG: it is the release a plain
# install gets — no release is marked Latest, and TAG is the newest one.
#   returns 0 yes · 1 no (the reason is logged) · 2 GitHub did not answer
# Publish asks this, and the repair of a run that died before moving the file.
# A promotion never does: there the owner has said which release it is.
rel_marker_wanted() { # tag
    local rc=0 latest newest
    latest="$(rel_latest)" || rc=$?
    [ "$rc" -ne 2 ] || return 2
    if [ "$rc" -eq 0 ]; then
        rel_log "the release marked Latest is $latest: latest-release.txt stays where it is"
        return 1
    fi
    newest="$(rel_newest_release)" || return 2
    if [ "$newest" != "$1" ]; then
        rel_log "$1 is not the newest release: latest-release.txt stays where it is"
        return 1
    fi
    return 0
}

# The release that was built from exactly these two commits.
#   returns 0 and prints its tag · 3 when there is none · 4 when one exists but
#   is incomplete (a draft, or not twelve assets; its tag on stderr) · 2 no answer
# The pair is read from the block release-publish.sh writes into the body.
rel_pair_release() { # panel-sha agent-sha
    local out rc=0
    out="$(rel_releases_json | python3 -I -c '
import json, re, sys
pages = json.load(sys.stdin)
want_panel, want_agent = sys.argv[1], sys.argv[2]
block = re.compile(r"<!--\s*quantum-release\s+panel:\s*([0-9a-f]{40})\s+agent:\s*([0-9a-f]{40})\s+-->")
incomplete = []
for page in pages:
    for release in page:
        found = block.search(release.get("body") or "")
        if found and (found.group(1), found.group(2)) == (want_panel, want_agent):
            if release.get("draft") or len(release.get("assets") or []) != 12:
                incomplete.append(release["tag_name"])
            else:
                print(release["tag_name"])
                sys.exit(0)
if incomplete:
    print(",".join(incomplete))
    sys.exit(4)
sys.exit(3)
' "$1" "$2" 2>&1)" || rc=$?
    case "$rc" in
        0 | 4) printf '%s\n' "$out"; return "$rc" ;;
        3) return 3 ;;
        *) [ -z "$out" ] || printf '%s\n' "$out" >&2; return 2 ;;
    esac
}

# The published Dev builds, newest first.
rel_dev_releases() {
    local out rc=0
    out="$(rel_releases_json | python3 -I -c '
import json, re, sys
dev = re.compile(r"^v0\.0\.0-dev\.[0-9]{8}\.[0-9a-f]{7,40}$")
for page in json.load(sys.stdin):
    for release in page:
        if not release.get("draft") and dev.match(release.get("tag_name") or ""):
            print(release["tag_name"])
')" || rc=$?
    case "$rc" in
        0) printf '%s\n' "$out" ;;
        *) return 2 ;;
    esac
}

# Only the newest Dev build stays published: every other one goes, its tag
# with it. Releases of the line are never touched here — a tag is removed
# only when it has the exact shape of a Dev build.
rel_prune_dev() { # keep-tag
    local other list
    list="$(rel_dev_releases)" || rel_fail "cannot read the releases of $REL_REPO"
    while IFS= read -r other; do
        [ -n "$other" ] && rel_is_dev "$other" && [ "$other" != "$1" ] || continue
        if gh release delete "$other" --repo "$REL_REPO" --yes --cleanup-tag >/dev/null 2>&1; then
            rel_log "removed the older Dev build $other"
        else
            rel_log "could not remove the older Dev build $other — remove it by hand: gh release delete $other --cleanup-tag --repo $REL_REPO"
        fi
    done <<< "$list"
}

# Every asset of TAG into DIR, through the API (a draft's too).
rel_download_release() { # tag dir
    local name url list
    mkdir -p -- "$2"
    list="$(rel_release_json "$1" | python3 -I -c '
import json, sys
for asset in json.load(sys.stdin).get("assets") or []:
    print("%s\t%s" % (asset["name"], asset["url"]))
')" || rel_fail "cannot read the assets of $1"
    while IFS=$'\t' read -r name url; do
        [ -n "$name" ] || continue
        rel_is_asset "$name" || rel_fail "$1 holds a file whose name is not a plain file name: '$name'"
        [[ "$url" == "https://api.github.com/repos/$REL_REPO/releases/assets/"* ]] || rel_fail "unexpected address for the asset $name"
        gh api "$url" -H "Accept: application/octet-stream" > "$2/$name" || rel_fail "cannot download $name of $1"
    done <<< "$list"
}

# The names of the assets of one release object on stdin, one per line, sorted.
rel_json_assets() { python3 -I -c '
import json, sys
for name in sorted(asset["name"] for asset in json.load(sys.stdin).get("assets") or []):
    print(name)
'; }

# ----------------------------------------------------------------- notes ----
# The body of a release: what it is, what it was built from, every file's
# digest and how to verify a download. Its last lines are a hidden block with
# the two commits — what release-plan.sh reads to see they have their release.
rel_notes() { # stage tag kind panel-sha agent-sha tools-sha cores-sha
    REL_REPO="$REL_REPO" REL_AGENT_REPO="$REL_AGENT_REPO" REL_TOOLS_REPO="$REL_TOOLS_REPO" \
        REL_CORES_REPO="$REL_CORES_REPO" python3 -I - "$@" <<'PY'
import json, os, sys, zipfile

stage, tag, kind, panel, agent, tools, cores = sys.argv[1:8]
env = os.environ
with zipfile.ZipFile(os.path.join(stage, "quantum-bundle-%s.zip" % tag)) as bundle:
    members = [n for n in bundle.namelist() if n.count("/") == 1 and n.endswith("/MANIFEST.json")]
    if len(members) != 1:
        sys.exit("[release] FAIL: the bundle holds no single MANIFEST.json")
    manifest = json.loads(bundle.read(members[0]))
sources = manifest["sources"]
with open(os.path.join(stage, "SHA256SUMS")) as handle:
    listed = [line.split() for line in handle.read().splitlines() if line.strip()]

def is_sha(value):
    return len(value) == 40 and all(c in "0123456789abcdef" for c in value)

def cell(repo, sha):
    if not is_sha(sha):
        return sha
    return "[`%s`](https://github.com/%s/commit/%s)" % (sha[:12], repo, sha)

if kind == "dev":
    state = ("**Dev build — for a test server.** A plain install never takes it: ask for it with `--dev`. "
             "Only the newest Dev build stays published.")
else:
    state = ("**Pre-release.** It becomes Latest when the owner confirms it is bug-free — these same files, "
             "nothing is rebuilt. A plain install gets the release marked Latest, or the newest pre-release "
             "until there is one; `latest-release.txt` on `main` names that version.")

out = [
    "Quantum panel %s" % tag,
    "",
    state,
    "",
    "Built on GitHub Actions from these commits:",
    "",
    "| what | commit |",
    "|---|---|",
    "| panel | %s |" % cell(env["REL_REPO"], sources["panel"]["sha"]),
    "| agent | %s |" % cell(env["REL_AGENT_REPO"], sources["agent"]["sha"]),
    "| protocol | %s |" % cell("Dark-modem/quantum-protocol", sources["protocol"]["sha"]),
    "| release tools | %s |" % cell(env["REL_TOOLS_REPO"], tools),
    "| engine ledger | %s |" % cell(env["REL_CORES_REPO"], cores),
    "",
    "Go %s. The agent binaries pin the engine-artifact key `…%s`." % (
        manifest.get("go_version", "?"), manifest.get("engine_key_pin_fingerprint", "?")),
    "",
    "## Files — SHA-256, as the signed `SHA256SUMS` lists them",
    "",
    "| file | sha256 |",
    "|---|---|",
]
for digest, name in sorted(listed, key=lambda entry: entry[-1]):
    out.append("| `%s` | `%s` |" % (name, digest))
out += [
    "",
    "## Verify a download",
    "",
    "With the [release tools](https://github.com/%s) (`scripts/stage-release.sh`), on any machine:" % env["REL_TOOLS_REPO"],
    "",
    "    bash scripts/stage-release.sh --check <directory that holds the twelve files>",
    "",
    "The ZIP alone, against its digest from the table above:",
    "",
    "    bash scripts/verify-bundle.sh quantum-bundle-%s.zip <zip sha256>" % tag,
    "",
    "<!-- quantum-release",
    "panel: %s" % panel,
    "agent: %s" % agent,
    "-->",
]
print("\n".join(out))
PY
}

# ----------------------------------------------------------------- stage ----
# The names in a directory, one per line, sorted.
rel_dir_names() { (cd -- "$1" && ls -A | sort); }

# A stage for TAG holds exactly the twelve files of a release, the bundle named for TAG.
rel_stage_ok() { # dir tag
    local -a names
    [ -d "$1" ] || return 1
    mapfile -t names < <(rel_dir_names "$1")
    [ "${#names[@]}" -eq 12 ] || return 1
    diff <(printf '%s\n' "${REL_FIXED_ASSETS[@]}" "quantum-bundle-$2.zip" | sort) <(printf '%s\n' "${names[@]}") >/dev/null
}

# The release tools, whose check every release passes here. Asked for first,
# so a run without them stops before it asks GitHub for anything.
rel_need_tools() {
    [ -f "${RELEASE_TOOLS:-}/scripts/stage-release.sh" ] || rel_fail "RELEASE_TOOLS does not hold the quantum-release repository"
}

# The release tools' own check of twelve files — with the pin, never without:
# the published key, the signatures, the bundle's bytes. A stage made with a
# rehearsal key fails here, so it cannot be published by any road.
rel_stage_check() { # dir
    rel_need_tools
    [ "${QUANTUM_RELEASE_KEY_PIN:-}" != skip ] || rel_fail "the release key check cannot be skipped here"
    QUANTUM_RELEASE_KEY_PIN="$REL_KEY_PIN" bash "$RELEASE_TOOLS/scripts/stage-release.sh" --check "$1"
}

# --------------------------------------------------------------- marker ----
# Does the checked-out HEAD change nothing but latest-release.txt? (Such a
# commit — the workflow writes one after a release — builds nothing.)
rel_marker_only() { # checkout-dir
    local files
    [ "$(git -C "$1" rev-list --parents -n 1 HEAD | wc -w)" -eq 2 ] || return 1 # not a merge
    files="$(git -C "$1" diff-tree --no-commit-id --name-only -r HEAD)"
    [ "$files" = latest-release.txt ]
}

# What latest-release.txt says on main (after reading main from origin).
rel_marker_on_main() { # checkout-dir
    git -C "$1" fetch --quiet origin main
    git -C "$1" show FETCH_HEAD:latest-release.txt 2>/dev/null
}

# A directory that is a git checkout — the one that may push to main.
rel_need_checkout() { # directory what-for
    { [ -d "$1" ] && git -C "$1" rev-parse --is-inside-work-tree >/dev/null 2>&1; } \
        || rel_fail "$2 is not a git checkout: '$1'"
}

# latest-release.txt on main names TAG — the version a plain install gets.
# GUARD, when one is given, is a function asked inside every attempt, after
# main was fetched and before anything is written: 1 from it ends the move
# with nothing wrong (the file is right where it is), 2 as "GitHub did not
# answer". Asked there and not once before, a promotion that lands meanwhile
# always wins — its line in the file is never overwritten by a pre-release's.
# The commit carries [skip ci]: it must not start another run.
rel_marker_commit() { # checkout-dir tag [guard]
    local dir="$1" tag="$2" guard="${3:-}" attempt current rc=0
    for attempt in 1 2 3; do
        git -C "$dir" fetch --quiet origin main
        git -C "$dir" checkout --quiet -B main FETCH_HEAD
        current="$(cat "$dir/latest-release.txt" 2>/dev/null || true)"
        if [ "$current" = "$tag" ]; then
            rel_log "latest-release.txt on main already names $tag"
            return 0
        fi
        if [ -n "$guard" ]; then
            rc=0
            "$guard" "$tag" || rc=$?
            [ "$rc" -ne 2 ] || return 2
            if [ "$rc" -ne 0 ]; then
                rel_log "latest-release.txt was not moved"
                return 0
            fi
        fi
        printf '%s\n' "$tag" > "$dir/latest-release.txt"
        git -C "$dir" add latest-release.txt
        git -C "$dir" -c "user.name=$REL_GIT_NAME" -c "user.email=$REL_GIT_EMAIL" \
            commit --quiet -m "latest-release.txt: $tag [skip ci]"
        if git -C "$dir" push --quiet origin HEAD:main 2>/dev/null; then
            rel_log "latest-release.txt on main names $tag (commit $(git -C "$dir" rev-parse --short HEAD))"
            return 0
        fi
        rel_log "main moved under that commit — writing it again on top of main (attempt $attempt)"
    done
    rel_fail "could not move latest-release.txt to $tag after three attempts (main kept moving, or the push was refused)"
}
