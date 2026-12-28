package panel

import (
	"encoding/json"
	"net/http/httptest"
	"os"
	"path/filepath"
	"testing"
)

// Contract: a corrupt saved benchmark report answers data_state "error"
// with the standard envelope fields; a missing report stays "empty".
func TestBenchmarkGetCorruptReportIsError(t *testing.T) {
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

	get := func() map[string]any {
		w := httptest.NewRecorder()
		handleBenchmarkGet(w, httptest.NewRequest("GET", "/api/benchmark", nil))
		var out map[string]any
		if err := json.Unmarshal(w.Body.Bytes(), &out); err != nil {
			t.Fatalf("decode: %v (%s)", err, w.Body.String())
		}
		return out
	}

	if out := get(); out["data_state"] != "empty" {
		t.Fatalf("missing report: data_state = %v", out["data_state"])
	}
	if err := os.WriteFile(filepath.Join(dir, "benchmark_report.json"), []byte("{corrupt"), 0600); err != nil {
		// Fall back to the real report path name if it differs.
		if err := os.WriteFile(benchmarkReportFile(), []byte("{corrupt"), 0600); err != nil {
			t.Fatal(err)
		}
	}
	out := get()
	if out["data_state"] != "error" {
		t.Fatalf("corrupt report: data_state = %v (%v)", out["data_state"], out)
	}
	if out["error_code"] != "E-SYS-01" || out["error"] == nil || out["error"] == "" {
		t.Fatalf("envelope fields missing: %v", out)
	}
	if m, ok := out["metrics"].([]any); !ok || len(m) != 0 {
		t.Fatalf("metrics must be []: %v", out["metrics"])
	}
}
