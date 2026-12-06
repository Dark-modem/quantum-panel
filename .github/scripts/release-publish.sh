#!/usr/bin/env bash
# release-publish.sh — publish a verified stage. Kind "prerelease": the next
# vX.Y.Z, as a PRE-RELEASE — it becomes Latest only when the owner confirms
# it, and latest-release.txt on main is moved to it when no release is
# marked Latest yet. Kind "dev": a Dev build; only the newest one stays.
#
# Inputs, from the environment:
#   KIND TAG PANEL_SHA AGENT_SHA WORK RELEASE_TOOLS
#   STAGE             where release-build.sh laid out the files (default $WORK/stage)
#   MARKER_DIR        for a pre-release: a checkout of this repository that
#                     may push to main (latest-release.txt)
#   TOOLS_SHA CORES_SHA   recorded in the notes (else what build.env recorded)
#
# How a release is made here — never in one step:
#   1. the stage passes the strict check again (published key, signatures, bytes);
#   2. a DRAFT is created with the twelve files — invisible to everyone;
#   3. the files are downloaded back from that draft and compared one by one;
#   4. only then the draft is published, as a pre-release and never Latest;
#   5. the published release is read again: not a draft, a pre-release, its
#      tag names the panel commit the bundle was built from.
# A run that dies after step 2 removes its own draft.
set -euo pipefail
. "$(cd "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)/release-lib.sh"

for name in KIND TAG PANEL_SHA AGENT_SHA WORK RELEASE_TOOLS; do
    [ -n "${!name:-}" ] || rel_fail "$name is required"
done
STAGE="${STAGE:-$WORK/stage}"
# What the build step recorded about the two tool checkouts (its own record
# stands when the workflow passes none).
TOOLS_SHA="${TOOLS_SHA:-$(rel_env_get "$WORK/build.env" TOOLS_SHA)}"
CORES_SHA="${CORES_SHA:-$(rel_env_get "$WORK/build.env" CORES_SHA)}"
rel_need gh
rel_need python3

tag="$TAG"
own_name=0   # set once this run has seen that nothing is under that name: whatever is then, it made
remove_own_draft() { # what a failed run leaves behind is nothing
    local status=$? state
    if [ "$status" -ne 0 ] && [ "$own_name" = 1 ]; then
        state="$(rel_release_state "$tag" 2>/dev/null || true)"
        if [ "$state" = draft ]; then
            if gh release delete "$tag" --repo "$REL_REPO" --yes >/dev/null 2>&1; then
                rel_log "removed the draft $tag this run had made"
            else
                rel_log "could not remove the draft $tag — delete it by hand: gh release delete $tag --repo $REL_REPO"
            fi
        fi
    fi
    return "$status"
}
trap remove_own_draft EXIT

case "$KIND" in
    prerelease)
        rel_is_stable "$tag" || rel_fail "a pre-release of this line is tagged vX.Y.Z (got '$tag')"
        rel_need_checkout "${MARKER_DIR:-}" "MARKER_DIR (a checkout that may push to main)" ;;
    dev)
        rel_is_dev "$tag" || rel_fail "a Dev build is tagged v0.0.0-dev.<date>.<sha> (got '$tag')" ;;
    *) rel_fail "publish takes a pre-release or a Dev build (got '$KIND')" ;;
esac
rel_is_sha "$PANEL_SHA" && rel_is_sha "$AGENT_SHA" || rel_fail "PANEL_SHA and AGENT_SHA must be commits"

# 1. the stage is the release — by the strict check, not by this run's say-so.
rel_stage_ok "$STAGE" "$tag" || rel_fail "$STAGE does not hold exactly the twelve files of $tag — nothing was published"
rel_stage_check "$STAGE" || rel_fail "the stage fails the strict check (not the published key, a damaged file, …) — nothing was published"
state="$(rel_release_state "$tag")" || rel_fail "cannot read the releases of $REL_REPO — nothing was published"
[ "$state" = missing ] || rel_fail "$tag exists already ($state) — nothing was published (a leftover goes with: gh release delete $tag --cleanup-tag --repo $REL_REPO)"
own_name=1

# The tag must not name another commit (it is created at publishing when it
# does not exist yet).
rc=0
existing="$(rel_tag_commit "$tag")" || rc=$?
case "$rc" in
    1) ;;
    0) [ "$existing" = "$PANEL_SHA" ] || rel_fail "the tag $tag already names another commit ($existing) — nothing was published" ;;
    *) rel_fail "cannot read the tag $tag — nothing was published" ;;
esac

# 2. a draft with all twelve files.
rel_notes "$STAGE" "$tag" "$KIND" "$PANEL_SHA" "$AGENT_SHA" "$TOOLS_SHA" "$CORES_SHA" > "$WORK/notes.md"
files=("$STAGE"/*)
rel_log "creating the draft $tag with ${#files[@]} files"
gh release create "$tag" --repo "$REL_REPO" --draft --target "$PANEL_SHA" --title "$tag" \
    --notes-file "$WORK/notes.md" "${files[@]}"

# 3. what GitHub holds now must be what was uploaded.
view="$(rel_release_json "$tag")" || rel_fail "cannot read the draft $tag back"
[ "$(rel_json_get draft <<< "$view")" = true ] || rel_fail "$tag is not a draft — nothing more was done"
diff <(rel_json_assets <<< "$view") <(printf '%s\n' "${REL_FIXED_ASSETS[@]}" "quantum-bundle-$tag.zip" | sort) \
    || rel_fail "the draft does not hold exactly the twelve files — nothing was published"
back="$WORK/readback"
rm -rf -- "$back"
rel_download_release "$tag" "$back"
for f in "${files[@]}"; do
    cmp --silent "$f" "$back/$(basename -- "$f")" || rel_fail "$(basename -- "$f") came back different from what was uploaded — nothing was published"
done
rel_stage_check "$back" || rel_fail "the downloaded files fail the strict check — nothing was published"
rel_log "the twelve files came back byte for byte"

# 4. publish it — a pre-release, never Latest.
gh release edit "$tag" --repo "$REL_REPO" --draft=false --prerelease --latest=false

# 5. read the published release again.
view="$(rel_release_json "$tag")" || rel_fail "$tag was published, but GitHub does not list it — check by hand"
[ "$(rel_json_get draft <<< "$view")" = false ] || rel_fail "$tag is still a draft"
[ "$(rel_json_get prerelease <<< "$view")" = true ] || rel_fail "$tag is not marked as a pre-release — a plain install must not take it; mark it: gh release edit $tag --prerelease --repo $REL_REPO"
[ "$(rel_tag_commit "$tag")" = "$PANEL_SHA" ] || rel_fail "$tag does not name the panel commit the bundle was built from"
rel_log "published $tag: https://github.com/$REL_REPO/releases/tag/$tag"

if [ "$KIND" = prerelease ]; then
    # The version a plain install gets: until a release is marked Latest the
    # newest pre-release, and only the newest — never an older one.
    rc=0
    latest="$(rel_latest)" || rc=$?
    [ "$rc" -ne 2 ] || rel_fail "published $tag, but GitHub did not say which release is marked Latest, so latest-release.txt was not moved — start the workflow again (kind prerelease) to move it"
    if [ "$rc" -eq 0 ]; then
        rel_log "the release marked Latest is $latest: latest-release.txt stays where it is"
    else
        newest="$(rel_newest_release)" || rel_fail "published $tag, but the releases could not be read, so latest-release.txt was not moved — start the workflow again (kind prerelease) to move it"
        if [ "$newest" = "$tag" ]; then
            rel_marker_commit "$MARKER_DIR" "$tag"
        else
            rel_log "$tag is not the newest release: latest-release.txt stays where it is"
        fi
    fi
else
    rel_prune_dev "$tag"
fi
