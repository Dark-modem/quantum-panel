#!/usr/bin/env bash
###############################################################################
# tests/ui_smoke_ci.sh — CI version of the /mesh UI smoke: the panel binary
# built from the current checkout runs in a throwaway Playwright container
# (published on 127.0.0.1 only), tests/ui_smoke.py seeds real data through
# the mesh REST API, opens every tab and captures JS console errors and
# 4xx/5xx UI requests. Screenshots land in $UI_SHOTS_DIR (default: a temp
# dir) so CI can upload them on failure.
#
# This is the Linux/CI counterpart of tests/ui_smoke_container_test.sh,
# which stays untouched for local Windows/WSL use. Unlike that wrapper,
# a missing Docker daemon is a FAILURE here, never a skip: a green CI run
# must mean the smoke actually ran.
###############################################################################
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

CT="quantum-test-screenshots-ci"
IMAGE="mcr.microsoft.com/playwright/python:v1.49.0-jammy"
PORT=18083
WORK="${RUNNER_TEMP:-/tmp}/quantum-ui-screenshots-work"
SHOTS="${UI_SHOTS_DIR:-$WORK/shots}"
rm -rf "$WORK"; mkdir -p "$WORK" "$SHOTS"

cleanup() {
    docker rm -f "$CT" >/dev/null 2>&1 || true
}
trap cleanup EXIT

command -v docker >/dev/null 2>&1 || { echo "FAIL: docker not found; the UI smoke gate requires Docker" >&2; exit 1; }
docker info >/dev/null 2>&1 || { echo "FAIL: docker daemon not reachable; the UI smoke gate requires Docker" >&2; exit 1; }
command -v go >/dev/null 2>&1 || { echo "FAIL: go not found" >&2; exit 1; }

echo "== building the panel binary (linux/amd64, current checkout) =="
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
    go build -trimpath -o "$WORK/quantum-panel" ./cmd/quantum-panel
[ -f "$WORK/quantum-panel" ] || { echo "FAIL: panel binary missing" >&2; exit 1; }

echo "== container up (panel published on 127.0.0.1:${PORT}) =="
docker rm -f "$CT" >/dev/null 2>&1 || true
docker run -d --name "$CT" \
    -p "127.0.0.1:${PORT}:8000" \
    -v "$(pwd)/tests/ui_screenshots.py:/ui_screenshots.py:ro" \
    -v "$WORK:/work" \
    -v "$SHOTS:/shots" \
    "$IMAGE" sleep 1800 >/dev/null

echo "== panel credential + serve =="
docker exec "$CT" bash -c "mkdir -p /cfg"
printf '{"base_path":"ui","port":8000}' > "$WORK/panel.json"
docker cp "$WORK/panel.json" "$CT":/cfg/panel.json
docker exec "$CT" bash -c "export GRE_PANEL_DIR=/cfg; cp /work/quantum-panel /qp && chmod 755 /qp && /qp password ui-secret-123" >/dev/null 2>&1 \
    || echo "NOTE: password CLI output suppressed"
docker exec -d "$CT" bash -c "export GRE_PANEL_DIR=/cfg; cd /work && /qp"
echo "== waiting for the panel (up to 30 s) =="
up=0
for i in $(seq 1 15); do
    code="$(docker exec "$CT" python -c "import urllib.request; print(urllib.request.urlopen('http://127.0.0.1:8000/ui/api/health', timeout=2).status)" 2>/dev/null | tail -1)"
    [ "$code" = "200" ] && { up=1; echo "panel up after ~$((i*2))s"; break; }
    sleep 2
done
if [ "$up" != "1" ]; then
    docker exec "$CT" cat /work/panel.log 2>/dev/null | tail -15 || true
    echo "FAIL: panel never answered" >&2
    exit 1
fi

echo "== playwright package (browsers already in /ms-playwright) =="
if docker exec "$CT" python -c "import playwright" >/dev/null 2>&1; then
    echo "playwright package already present in the image; no pip install"
else
    echo "playwright package missing from the image; installing pinned playwright==1.49.0"
    docker exec "$CT" pip3 install -q "playwright==1.49.0"
fi

echo "== playwright smoke =="
set +e
docker exec -e PANEL_BASE=http://127.0.0.1:8000/ui -e PANEL_USER=admin -e PANEL_PASS=ui-secret-123 -e SHOTS_DIR=/shots -e SCREENSHOT_SECTION="${SCREENSHOT_SECTION:-}" -e SCREENSHOT_WIDTH_GROUP="${SCREENSHOT_WIDTH_GROUP:-}" -e SCREENSHOT_STATE_GROUP="${SCREENSHOT_STATE_GROUP:-}" "$CT" bash -c "cd / && python ui_screenshots.py --include-d"
SMOKE_RC=$?
set -e
echo "== smoke rc=$SMOKE_RC (panel was 127.0.0.1:${PORT}, screenshots in $SHOTS) =="
[ "$SMOKE_RC" -eq 0 ]
