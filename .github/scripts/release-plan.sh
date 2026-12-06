#!/usr/bin/env bash
# release-plan.sh — decide what one run of the Release workflow does, before
# anything is built. Writes the decision to $WORK/plan.env (one KEY=value per
# line) and, when GitHub sets it, to $GITHUB_OUTPUT.
#
# Everything it needs comes from the environment — the workflow maps the
# event into it; nothing of the event is pasted into a command line:
#   KIND          prerelease | dev | latest | rehearsal
#   EVENT_NAME    push | repository_dispatch | workflow_dispatch
#   GITHUB_REF, GITHUB_SHA, PAYLOAD_SHA (the commit the agent repository
#                 announced), INPUT_VERSION (for latest), PANEL_DIR (a
#                 checkout of this repository), WORK (the run's directory)
#
# What it answers (build / publish / promote / marker are 1 or 0):
#   kind version tag panel_sha agent_sha pin_mode  — what to build or promote
#   skip                                        — a reason: this run does nothing
# "marker" alone: the release exists and is the newest, no release is marked
# Latest, and latest-release.txt on main does not name it yet — an earlier
# run died after publishing. The workflow then moves only that file.
#
# A push to main and a notification from the agent repository both build a
# pre-release and nothing else. Only a run started by hand chooses its kind.
# A push whose commit only moved latest-release.txt builds nothing, and
# neither does a pair of commits that already has its release.
set -euo pipefail
. "$(cd "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)/release-lib.sh"

KIND="${KIND:?KIND is required (prerelease, dev, latest or rehearsal)}"
EVENT="${EVENT_NAME:?EVENT_NAME is required}"
WORK="${WORK:?WORK is required}"
PANEL_DIR="${PANEL_DIR:?PANEL_DIR (a checkout of the panel repository) is required}"
mkdir -p "$WORK"
rel_need gh
rel_need python3

build=0 publish=0 promote=0 marker=0 skip="" version="" tag="" panel_sha="" agent_sha="" pin_mode=strict

plan_write() { # the decision, for the workflow (GITHUB_OUTPUT) and for a log
    local -a lines=(
        "kind=$KIND" "build=$build" "publish=$publish" "promote=$promote" "marker=$marker" "skip=$skip"
        "version=$version" "tag=$tag" "panel_sha=$panel_sha" "agent_sha=$agent_sha" "pin_mode=$pin_mode"
    )
    printf '%s\n' "${lines[@]}" > "$WORK/plan.env"
    [ -z "${GITHUB_OUTPUT:-}" ] || printf '%s\n' "${lines[@]}" >> "$GITHUB_OUTPUT"
}

case "$EVENT:$KIND" in
    push:prerelease | repository_dispatch:prerelease) ;;
    workflow_dispatch:prerelease | workflow_dispatch:dev | workflow_dispatch:latest | workflow_dispatch:rehearsal) ;;
    *) rel_fail "kind $KIND does not belong to a $EVENT event: a push to main and a notification from the agent repository build a pre-release; only a run started by hand chooses its kind" ;;
esac

# ---- latest: an existing release is marked Latest; nothing is built --------
if [ "$KIND" = latest ]; then
    tag="${INPUT_VERSION:-}"
    rel_is_stable "$tag" || rel_fail "latest needs the exact tag of a published release of this line (vX.Y.Z); got '${tag:-nothing}'"
    promote=1
    plan_write
    rel_log "promote $tag to Latest"
    exit 0
fi

# ---- pre-release: main of the panel with main of the agent ------------------
if [ "$KIND" = prerelease ]; then
    if [ "$EVENT" = push ]; then
        [ "${GITHUB_REF:-}" = refs/heads/main ] || rel_fail "a push builds only from main (got '${GITHUB_REF:-}')"
        panel_sha="${GITHUB_SHA:-}"
        rel_is_sha "$panel_sha" || rel_fail "GITHUB_SHA is not a commit"
        # Only what main ends with is built: an old run started again must
        # not put older code out under the next version number.
        head="$(rel_head "$REL_REPO" main)" || rel_fail "cannot read main of $REL_REPO — nothing was built"
        if [ "$head" != "$panel_sha" ]; then
            skip="main has moved on since this push ($panel_sha is not its head): nothing was built from it"
            plan_write
            rel_log "nothing to build: $skip"
            exit 0
        fi
        if rel_marker_only "$PANEL_DIR"; then
            skip="this commit only moved latest-release.txt"
            plan_write
            rel_log "nothing to build: $skip"
            exit 0
        fi
    else
        panel_sha="$(rel_head "$REL_REPO" main)" || rel_fail "cannot read main of $REL_REPO — nothing was built"
    fi
    if [ "$EVENT" = repository_dispatch ] && rel_is_sha "${PAYLOAD_SHA:-}"; then
        agent_sha="$PAYLOAD_SHA"
    else
        agent_sha="$(rel_head "$REL_AGENT_REPO" main)" || rel_fail "cannot read main of $REL_AGENT_REPO — nothing was built"
    fi
    version="$(rel_next_version)"
    rc=0
    tag="$(rel_pair_release "$panel_sha" "$agent_sha")" || rc=$?
    case "$rc" in
        0)
            # Published already. A run that died between publishing it and
            # moving the version file is repaired here — and only when this
            # release is the newest: the file never names an older one.
            latest_rc=0
            rel_latest >/dev/null || latest_rc=$?
            [ "$latest_rc" -ne 2 ] || rel_fail "cannot tell whether a release is marked Latest — GitHub did not answer"
            if [ "$latest_rc" -eq 1 ]; then
                newest="$(rel_newest_release)" || rel_fail "cannot read the releases of $REL_REPO"
                if [ "$newest" = "$tag" ] && [ "$(rel_marker_on_main "$PANEL_DIR")" != "$tag" ]; then
                    marker=1
                    plan_write
                    rel_log "these commits are published already as $tag; latest-release.txt on main will name it"
                    exit 0
                fi
            fi
            skip="these commits are published already as $tag"
            tag=""
            ;;
        3) tag="$version" ;; # no release for these commits yet
        4) rel_fail "a release for these commits exists but is incomplete (${tag:-unknown}): delete it by hand (gh release delete <tag> --cleanup-tag --repo $REL_REPO), then start the workflow again" ;;
        *) rel_fail "cannot read the releases of $REL_REPO — nothing was built" ;;
    esac
    if [ -n "$skip" ]; then
        plan_write
        rel_log "nothing to build: $skip"
        exit 0
    fi
    build=1 publish=1
    plan_write
    rel_log "pre-release $version: panel $panel_sha, agent $agent_sha"
    exit 0
fi

# ---- dev: dev of the panel with dev of the agent ---------------------------
if [ "$KIND" = dev ]; then
    panel_sha="$(rel_head "$REL_REPO" dev)" || rel_fail "cannot read dev of $REL_REPO — nothing was built"
    agent_sha="$(rel_head "$REL_AGENT_REPO" dev)" || rel_fail "cannot read dev of $REL_AGENT_REPO — nothing was built"
    version="$(rel_dev_tag "$panel_sha")"
    tag="$version"
    state="$(rel_release_state "$tag")" || rel_fail "cannot read the releases of $REL_REPO — nothing was built"
    case "$state" in
        published)
            skip="this Dev build is published already ($tag)"
            plan_write
            rel_log "nothing to build: $skip"
            exit 0 ;;
        draft) rel_fail "a draft release named $tag was left by an interrupted run: delete it by hand (gh release delete $tag --repo $REL_REPO), then start the workflow again" ;;
    esac
    build=1 publish=1
    plan_write
    rel_log "Dev build $version: panel $panel_sha, agent $agent_sha"
    exit 0
fi

# ---- rehearsal: build and verify, publish nothing ---------------------------
# Built with a throwaway key; the stage is UNPUBLISHABLE and goes to the
# run's artifacts. Any branch may be rehearsed: the commit the run was
# started on; the agent comes from dev when that branch is dev.
if [[ "${GITHUB_REF:-}" == refs/heads/* ]]; then
    panel_sha="${GITHUB_SHA:-}"
    rel_is_sha "$panel_sha" || rel_fail "GITHUB_SHA is not a commit"
else
    panel_sha="$(rel_head "$REL_REPO" dev)" || rel_fail "cannot read dev of $REL_REPO — nothing was built"
fi
agent_branch=main
[ "${GITHUB_REF:-}" != refs/heads/dev ] || agent_branch=dev
agent_sha="$(rel_head "$REL_AGENT_REPO" "$agent_branch")" || rel_fail "cannot read $agent_branch of $REL_AGENT_REPO — nothing was built"
version="v0.0.0-rehearsal.$(date -u +%Y%m%d).${panel_sha:0:7}"
pin_mode=skip
build=1
plan_write
rel_log "rehearsal $version: panel $panel_sha, agent $agent_sha — nothing will be published"
