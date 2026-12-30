package panel

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

// Wire: GET /api/benchmark with a saved report is the ready state —
// contract pair, data_state ready, metrics present, no error fields.
// Subset pin so queued additive fields (report age) do not break it.
func TestBenchmarkReadyStateWireShape(t *testing.T) {
	withTempConfig(t)
	benchmarkMu.Lock()
	old := lastBenchmarkReport
	lastBenchmarkReport = nil
	benchmarkMu.Unlock()
	defer func() {
		benchmarkMu.Lock()
		lastBenchmarkReport = old
		benchmarkMu.Unlock()
	}()

	saveBenchmarkReport(&benchmarkReport{
		Timestamp:   "2026-12-28T12:00:00Z",
		BestCarrier: "direct",
		Metrics:     []carrierMetric{{ID: "direct"}},
	})
	rr := httptest.NewRecorder()
	handleBenchmarkGet(rr, httptest.NewRequest("GET", "/api/benchmark", nil))
	if rr.Code != http.StatusOK {
		t.Fatalf("handleBenchmarkGet returned %d: %s", rr.Code, rr.Body.String())
	}
	var out map[string]any
	if err := json.Unmarshal(rr.Body.Bytes(), &out); err != nil {
		t.Fatalf("parse ready response: %v", err)
	}
	if out["contract_version"] != float64(1) || out["data_state"] != "ready" {
		t.Fatalf("contract = %v/%v (%v)", out["contract_version"], out["data_state"], out)
	}
	if metrics, ok := out["metrics"].([]any); !ok || len(metrics) != 1 {
		t.Errorf("metrics = %v, want one entry", out["metrics"])
	}
	if out["best_carrier"] != "direct" || out["timestamp"] != "2026-12-28T12:00:00Z" {
		t.Errorf("best_carrier/timestamp = %v/%v", out["best_carrier"], out["timestamp"])
	}
	for _, k := range []string{"error", "error_code", "hint"} {
		if _, has := out[k]; has {
			t.Errorf("%s must stay absent in the ready state: %v", k, out)
		}
	}
}
