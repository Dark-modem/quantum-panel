package panel

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

// Contract: a benchmark report where some carrier probes failed is
// partial_error with the standard error_code/hint envelope, on both
// the run response and a later GET of the saved report; a fully
// answered report is ready with no error fields.
func TestBenchmarkPartialErrorEnvelope(t *testing.T) {
	rep := &benchmarkReport{Metrics: []carrierMetric{
		{ID: "a"},
		{ID: "b", ErrorDetail: "dial timeout"},
	}}
	stampBenchmarkReportContract(rep)
	if rep.ContractVersion != 1 || rep.DataState != "partial_error" {
		t.Fatalf("contract = %d/%q, want 1/partial_error", rep.ContractVersion, rep.DataState)
	}
	if rep.ErrorCode != "E-BENCH-01" || rep.Error == "" || rep.Hint == "" {
		t.Fatalf("envelope missing: %+v", rep)
	}

	ready := &benchmarkReport{Metrics: []carrierMetric{{ID: "a"}}}
	stampBenchmarkReportContract(ready)
	if ready.DataState != "ready" || ready.ErrorCode != "" || ready.Error != "" || ready.Hint != "" {
		t.Fatalf("ready report carries error fields: %+v", ready)
	}
}

func TestBenchmarkGetSavedPartialReportStaysPartialError(t *testing.T) {
	dir := t.TempDir()
	oldDir := configDir
	configDir = dir
	t.Cleanup(func() { configDir = oldDir })
	benchmarkMu.Lock()
	lastBenchmarkReport = nil
	benchmarkMu.Unlock()
	t.Cleanup(func() {
		benchmarkMu.Lock()
		lastBenchmarkReport = nil
		benchmarkMu.Unlock()
	})

	saveBenchmarkReport(&benchmarkReport{Metrics: []carrierMetric{
		{ID: "a"},
		{ID: "b", ErrorDetail: "dial timeout"},
	}})
	w := httptest.NewRecorder()
	handleBenchmarkGet(w, httptest.NewRequest("GET", "/api/benchmark", nil))
	var out map[string]any
	if err := json.Unmarshal(w.Body.Bytes(), &out); err != nil {
		t.Fatalf("decode: %v (%s)", err, w.Body.String())
	}
	if out["contract_version"] != float64(1) || out["data_state"] != "partial_error" {
		t.Fatalf("contract = %v/%v (%v)", out["contract_version"], out["data_state"], out)
	}
	if out["error_code"] != "E-BENCH-01" || out["hint"] == "" || out["hint"] == nil {
		t.Fatalf("envelope missing: %v", out)
	}
}

// Contract: POST /run while a benchmark is already running and no
// earlier report exists answers the standard envelope (409
// E-BENCH-02), never a bare null.
func TestBenchmarkRunAlreadyRunningEnvelope(t *testing.T) {
	benchmarkMu.Lock()
	lastBenchmarkReport = nil
	benchmarkMu.Unlock()
	benchmarkRunning.Store(true)
	t.Cleanup(func() { benchmarkRunning.Store(false) })

	w := httptest.NewRecorder()
	handleBenchmarkRun(w, httptest.NewRequest("POST", "/api/benchmark/run", strings.NewReader("{}")))
	if w.Code != http.StatusConflict {
		t.Fatalf("status %d: %s", w.Code, w.Body.String())
	}
	var out map[string]any
	if err := json.Unmarshal(w.Body.Bytes(), &out); err != nil {
		t.Fatalf("decode: %v (%s)", err, w.Body.String())
	}
	if out["contract_version"] != float64(1) || out["error_code"] != "E-BENCH-02" {
		t.Fatalf("envelope = %v", out)
	}
	if hint, _ := out["hint"].(string); hint == "" {
		t.Fatalf("hint missing: %v", out)
	}
}
