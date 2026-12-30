package panel

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

// Contract edge: POST /run while a benchmark is already running but
// an earlier report exists answers that saved report (ready), not
// the E-BENCH-02 envelope — the envelope is only for the no-report
// case pinned in benchmark_error_envelope_test.go.
func TestBenchmarkRunAlreadyRunningReturnsSavedReport(t *testing.T) {
	withTempConfig(t)
	benchmarkMu.Lock()
	old := lastBenchmarkReport
	lastBenchmarkReport = &benchmarkReport{
		Timestamp:   "2026-12-28T12:00:00Z",
		BestCarrier: "direct",
		Metrics:     []carrierMetric{{ID: "direct"}},
	}
	benchmarkMu.Unlock()
	defer func() {
		benchmarkMu.Lock()
		lastBenchmarkReport = old
		benchmarkMu.Unlock()
	}()
	benchmarkRunning.Store(true)
	t.Cleanup(func() { benchmarkRunning.Store(false) })

	w := httptest.NewRecorder()
	handleBenchmarkRun(w, httptest.NewRequest("POST", "/api/benchmark/run", strings.NewReader("{}")))
	if w.Code != http.StatusOK {
		t.Fatalf("status %d: %s", w.Code, w.Body.String())
	}
	var out map[string]any
	if err := json.Unmarshal(w.Body.Bytes(), &out); err != nil {
		t.Fatalf("decode: %v (%s)", err, w.Body.String())
	}
	if out["best_carrier"] != "direct" {
		t.Fatalf("saved report expected, got %v", out)
	}
	if _, has := out["error_code"]; has {
		t.Fatalf("error envelope must not replace the saved report: %v", out)
	}
}
