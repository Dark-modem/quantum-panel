package panel

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
)

// Phase 1 benchmark contract: GET /api/benchmark is a side-effect-free
// read. With no saved report it returns an explicit empty state and runs
// no probes (no report file is created); with a saved report it returns
// it as ready. POST /api/benchmark/run stays the only way to measure.
func TestBenchmarkGetIsSideEffectFree(t *testing.T) {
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
		t.Fatalf("handleBenchmarkGet returned %d", rr.Code)
	}
	var empty benchmarkReport
	if err := json.Unmarshal(rr.Body.Bytes(), &empty); err != nil {
		t.Fatalf("parse empty response: %v", err)
	}
	if empty.ContractVersion != 1 || empty.DataState != "empty" {
		t.Errorf("empty state: contract_version=%d data_state=%q", empty.ContractVersion, empty.DataState)
	}
	if !strings.Contains(rr.Body.String(), `"metrics":[]`) {
		t.Errorf("empty metrics must be [], got %s", rr.Body.String())
	}
	if _, err := os.Stat(benchmarkReportFile()); !os.IsNotExist(err) {
		t.Errorf("GET must not create a report file (stat err=%v)", err)
	}

	saveBenchmarkReport(&benchmarkReport{BestCarrier: "direct", Metrics: []carrierMetric{{ID: "direct"}}})
	rr = httptest.NewRecorder()
	handleBenchmarkGet(rr, httptest.NewRequest("GET", "/api/benchmark", nil))
	var ready benchmarkReport
	if err := json.Unmarshal(rr.Body.Bytes(), &ready); err != nil {
		t.Fatalf("parse ready response: %v", err)
	}
	if ready.ContractVersion != 1 || ready.DataState != "ready" || len(ready.Metrics) != 1 {
		t.Errorf("ready state: %+v", ready)
	}
}
