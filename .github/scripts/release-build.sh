#!/usr/bin/env bash
# release-build.sh — build ONE bundle on GitHub with the release tools of
# quantum-release, prove it says what it must, and lay out the twelve files
# of its release (a stage).
#
# Inputs, from the environment:
#   VERSION PANEL_SHA AGENT_SHA   what to build: the bundle's name, the commits
#   PANEL_DIR AGENT_DIR           checkouts of those commits
#   RELEASE_TOOLS CORES_DIR       checkouts of quantum-release and quantum-cores
#                                 (the protocol repository must sit next to PANEL_DIR)
#   WORK                          the run's directory
#   SIGNING_KEY                   the file the workflow wrote the release key to
#   PIN_MODE                      strict (a publishable build) or skip (a rehearsal)
#   EXPECT_GO                     the toolchain the bundle must be built with
#   CORES_SHA                     what ENGINES_LABEL records
#
# Output: $WORK/stage — the twelve files — and $WORK/build.env:
#   VERSION PANEL_SHA AGENT_SHA STAGE ZIP_SHA256 PUBLISHABLE
# PUBLISHABLE is decided by the strict check of the stage (the published key,
# the signatures, the bytes) — never by what the run intended to do.
set -euo pipefail
. "$(cd "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)/release-lib.sh"

for name in VERSION PANEL_SHA AGENT_SHA PANEL_DIR AGENT_DIR RELEASE_TOOLS CORES_DIR WORK SIGNING_KEY PIN_MODE; do
    [ -n "${!name:-}" ] || rel_fail "$name is required"
done
EXPECT_GO="${EXPECT_GO:-go1.26.9}"
CORES_SHA="${CORES_SHA:-$(git -C "$CORES_DIR" rev-parse HEAD 2>/dev/null || true)}"
TOOLS_SHA="$(git -C "$RELEASE_TOOLS" rev-parse HEAD 2>/dev/null || true)"
rel_is_sha "$PANEL_SHA" && rel_is_sha "$AGENT_SHA" || rel_fail "PANEL_SHA and AGENT_SHA must be commits"
[ -z "$CORES_SHA" ] || rel_is_sha "$CORES_SHA" || rel_fail "CORES_SHA must be a commit"
[ -z "$TOOLS_SHA" ] || rel_is_sha "$TOOLS_SHA" || rel_fail "the release tools checkout has no commit"
rel_is_version "$VERSION" || rel_fail "VERSION must look like v1.0.0 or v1.0.0-beta.1 (got '$VERSION')"
case "$PIN_MODE" in
    strict) ;;
    skip) rel_log "REHEARSAL: the release key check is skipped — what this run builds can never be published" ;;
    *) rel_fail "PIN_MODE is strict or skip (got '$PIN_MODE')" ;;
esac
[ -f "$RELEASE_TOOLS/scripts/build-release.sh" ] || rel_fail "RELEASE_TOOLS does not hold the quantum-release repository"
[ -s "$RELEASE_TOOLS/keys/engine-pub.b64" ] || rel_fail "keys/engine-pub.b64 is missing from quantum-release"
[ -d "$CORES_DIR" ] || rel_fail "CORES_DIR is not a checkout of quantum-cores"
# The builder records the protocol commit both go.mod files pin, and reads it
# from a checkout of the protocol repository next to the panel's. Without that
# checkout it writes the short pin instead — caught here, before anything is built.
protocol_dir="$(cd "$PANEL_DIR/.." && pwd)/quantum-protocol"
[ -d "$protocol_dir/.git" ] || rel_fail "the protocol repository is not checked out next to the panel ($protocol_dir), so the bundle could not record the protocol commit"
[ -f "$SIGNING_KEY" ] || rel_fail "the signing key file is missing — the secret QUANTUM_SIGNING_KEY is not set; the owner has to allow it once"
perm="$(stat -c %a "$SIGNING_KEY")"
[ "$perm" = 600 ] || [ "$perm" = 400 ] || rel_fail "the signing key file is readable by others (mode $perm)"
[ ! -e "$WORK/stage" ] || rel_fail "$WORK/stage exists already — this run's directory is not fresh"

STAGE="$WORK/stage"
mkdir -p -- "$WORK"
# The stage directory is the release tools' to make: stage-release.sh refuses one that exists.

# The builder pins the toolchain, refuses a stale tree and stamps every
# binary; after building it proves the binaries' own report against the
# source at the two commits.
export GOTOOLCHAIN="$EXPECT_GO"
export QUANTUM_ENGINE_PUB_B64="$RELEASE_TOOLS/keys/engine-pub.b64" QUANTUM_REQUIRE_ENGINE_KEY=1
export QUANTUM_CORES_DIR="$CORES_DIR" ENGINES_LABEL="${REL_CORES_REPO#*/}@${CORES_SHA:-unknown}"
export PANEL_SHA AGENT_SHA QUANTUM_PANEL_REPO="$PANEL_DIR" QUANTUM_AGENT_REPO="$AGENT_DIR"
export QUANTUM_SIGNING_KEY="$SIGNING_KEY"
rel_log "building $VERSION from panel $PANEL_SHA and agent $AGENT_SHA"
bash "$RELEASE_TOOLS/scripts/build-release.sh" "$VERSION"

ZIP="$RELEASE_TOOLS/dist/quantum-bundle-$VERSION.zip"
[ -s "$ZIP" ] || rel_fail "the builder left no $ZIP"
ZIP_SHA256="$(sha256sum "$ZIP" | awk '{print $1}')"
[[ "$ZIP_SHA256" =~ ^[0-9a-f]{64}$ ]] || rel_fail "cannot digest $ZIP"

# The bundle, against its own digest: every signature, the manifest, the
# binaries' self-report.
bash "$RELEASE_TOOLS/scripts/verify-bundle.sh" "$ZIP" "$ZIP_SHA256"

# What the bundle says about itself must be what this run was asked for.
python3 -I - "$RELEASE_TOOLS/dist/quantum-bundle-$VERSION/MANIFEST.json" "$VERSION" "$PANEL_SHA" "$AGENT_SHA" "$EXPECT_GO" <<'PY' || exit 1
import json, re, sys
manifest = json.load(open(sys.argv[1]))
version, panel, agent, go = sys.argv[2:6]
sources = manifest.get("sources", {})
wrong = []
if manifest.get("release") != version:
    wrong.append("release is %s" % manifest.get("release"))
if sources.get("panel", {}).get("sha") != panel:
    wrong.append("panel is %s" % sources.get("panel", {}).get("sha"))
if sources.get("agent", {}).get("sha") != agent:
    wrong.append("agent is %s" % sources.get("agent", {}).get("sha"))
# The builder writes this flag as text ("0"), the way the published bundles carry it.
pin_mismatch = sources.get("protocol", {}).get("pin_mismatch")
if not (pin_mismatch == 0 or pin_mismatch == "0" or pin_mismatch is False):
    wrong.append("panel and agent pin different protocol commits (%r)" % (pin_mismatch,))
if not re.fullmatch(r"[0-9a-f]{40}", sources.get("protocol", {}).get("sha") or ""):
    wrong.append("protocol is %s, not a commit" % sources.get("protocol", {}).get("sha"))
if manifest.get("go_version") != go:
    wrong.append("built with %s, not %s" % (manifest.get("go_version"), go))
if wrong:
    sys.exit("[release] FAIL: the bundle does not say what it must: " + "; ".join(wrong))
print("[release] MANIFEST: release %s, panel %s, agent %s, protocol %s, %s" % (
    manifest["release"], sources["panel"]["sha"][:12], sources["agent"]["sha"][:12],
    sources["protocol"]["sha"][:12], manifest["go_version"]))
PY

# The twelve files of the release, out of the bundle's own bytes.
if [ "$PIN_MODE" = skip ]; then
    QUANTUM_RELEASE_KEY_PIN=skip bash "$RELEASE_TOOLS/scripts/stage-release.sh" "$ZIP" "$SIGNING_KEY" "$STAGE"
else
    bash "$RELEASE_TOOLS/scripts/stage-release.sh" "$ZIP" "$SIGNING_KEY" "$STAGE"
fi
rm -f -- "$SIGNING_KEY"

# What this stage IS: publishable only when the strict check passes.
publishable=0
if rel_stage_check "$STAGE" >"$WORK/stage-check.log" 2>&1; then
    publishable=1
else
    [ "$PIN_MODE" = skip ] || { cat "$WORK/stage-check.log" >&2; rel_fail "the stage fails the strict check — the secret QUANTUM_SIGNING_KEY is not the published release key? Nothing was published"; }
    rel_log "this stage is UNPUBLISHABLE (rehearsal key): it goes to the artifacts and nowhere else"
fi
rel_stage_ok "$STAGE" "$VERSION" || rel_fail "the stage does not hold exactly the twelve files of $VERSION"

{
    printf 'VERSION=%s\n' "$VERSION"
    printf 'PANEL_SHA=%s\n' "$PANEL_SHA"
    printf 'AGENT_SHA=%s\n' "$AGENT_SHA"
    printf 'STAGE=%s\n' "$STAGE"
    printf 'ZIP_SHA256=%s\n' "$ZIP_SHA256"
    printf 'TOOLS_SHA=%s\n' "${TOOLS_SHA:-unknown}"
    printf 'CORES_SHA=%s\n' "${CORES_SHA:-unknown}"
    printf 'PUBLISHABLE=%s\n' "$publishable"
} > "$WORK/build.env"
rel_log "stage: $STAGE (zip sha256 $ZIP_SHA256, publishable=$publishable)"
cat -- "$STAGE/SHA256SUMS"
