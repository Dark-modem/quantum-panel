package panel

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

// Wire: GET /api/benchmark with no saved report is the empty state —
// contract pair, data_state empty, metrics [], and no error fields
// (empty is not an error). Complement of the ready pin (#227).
func TestBenchmarkEmptyStateWireShape(t *testing.T) {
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

	rr := httptest.NewRecorder()
	handleBenchmarkGet(rr, httptest.NewRequest("GET", "/api/benchmark", nil))
	if rr.Code != http.StatusOK {
		t.Fatalf("handleBenchmarkGet returned %d: %s", rr.Code, rr.Body.String())
	}
	var out map[string]any
	if err := json.Unmarshal(rr.Body.Bytes(), &out); err != nil {
		t.Fatalf("parse empty response: %v", err)
	}
	if out["contract_version"] != float64(1) || out["data_state"] != "empty" {
		t.Fatalf("contract = %v/%v (%v)", out["contract_version"], out["data_state"], out)
	}
	if metrics, ok := out["metrics"].([]any); !ok || len(metrics) != 0 {
		t.Errorf("metrics = %v, want []", out["metrics"])
	}
	for _, k := range []string{"error", "error_code", "hint"} {
		if _, has := out[k]; has {
			t.Errorf("%s must stay absent in the empty state: %v", k, out)
		}
	}
}
