#!/usr/bin/env bash
# release-promote.sh — mark a published release of this line (vX.Y.Z) as
# Latest, and move latest-release.txt on main to it. This is the owner's
# confirmation that the release is bug-free: the workflow is started by hand
# for it (kind "latest"), with the tag. Nothing is rebuilt — a release is
# its twelve files; only its label and the version file change.
#
# Inputs, from the environment: TAG WORK MARKER_DIR
#   MARKER_DIR   a checkout of this repository that may push to main
#
# The release's files are downloaded and checked once more before anything
# is changed: a release whose bytes no longer verify is not promoted.
set -euo pipefail
. "$(cd "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)/release-lib.sh"

for name in TAG WORK MARKER_DIR; do
    [ -n "${!name:-}" ] || rel_fail "$name is required"
done
tag="$TAG"
rel_need gh
rel_need_tools
rel_need_checkout "$MARKER_DIR" "MARKER_DIR (a checkout that may push to main)"
rel_is_stable "$tag" || rel_fail "only a release of this line is marked Latest — vX.Y.Z exactly (got '$tag'); a Dev build never is"

state="$(rel_release_state "$tag")" || rel_fail "cannot read the releases of $REL_REPO — nothing was changed"
[ "$state" = published ] || rel_fail "there is no published release $tag in $REL_REPO ($state) — nothing was changed"

down="$WORK/promote"
rm -rf -- "$down"
rel_download_release "$tag" "$down"
rel_stage_ok "$down" "$tag" || rel_fail "$tag does not hold exactly the twelve files of a release — not marked Latest"
rel_stage_check "$down" || rel_fail "the files of $tag fail the strict check — not marked Latest"

gh release edit "$tag" --repo "$REL_REPO" --draft=false --prerelease=false --latest
rc=0
latest="$(rel_latest)" || rc=$?
[ "$rc" -eq 0 ] && [ "$latest" = "$tag" ] || rel_fail "GitHub does not answer $tag as the release marked Latest — check by hand"
view="$(rel_release_json "$tag")" || rel_fail "cannot read $tag back — check by hand"
[ "$(rel_json_get prerelease <<< "$view")" = false ] || rel_fail "$tag is still marked as a pre-release — check by hand"
rel_log "$tag is the release marked Latest: https://github.com/$REL_REPO/releases/tag/$tag"
rel_marker_commit "$MARKER_DIR" "$tag"
