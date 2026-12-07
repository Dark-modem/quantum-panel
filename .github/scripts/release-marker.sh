#!/usr/bin/env bash
# release-marker.sh — move latest-release.txt on main to TAG, and nothing
# else. The plan asks for this alone when a release was published, is the
# newest, no release is marked Latest, and the file does not name it yet: an
# earlier run died between publishing and moving the file.
#
# Inputs, from the environment: TAG MARKER_DIR (a checkout that may push to main)
set -euo pipefail
. "$(cd "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)/release-lib.sh"

tag="${TAG:?TAG is required}"
rel_need gh
rel_need python3
rel_need_checkout "${MARKER_DIR:-}" "MARKER_DIR (a checkout that may push to main)"
rel_is_stable "$tag" || rel_fail "the version file names a release of this line — vX.Y.Z exactly (got '$tag')"
# Asked again here, although the plan has asked: a promotion may have landed since.
rel_marker_commit "$MARKER_DIR" "$tag" rel_marker_wanted \
    || rel_fail "GitHub did not say which release is marked Latest or which is the newest, so latest-release.txt was not moved — start the workflow again (kind prerelease)"
