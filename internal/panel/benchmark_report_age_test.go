package panel

import (
	"encoding/json"
	"net/http/httptest"
	"os"
	"path/filepath"
	"testing"
	"time"
)

// Contract: a saved benchmark report carries report_age_seconds and
// report_generated_at_rfc3339 derived from its execution timestamp —
// age only, no staleness threshold or flag. Boundary: exact age,
// future timestamp clamps to 0, unparseable timestamp leaves the
// fields absent, and the error state never carries them.
func TestBenchmarkReportAgeBoundaries(t *testing.T) {
	generated := time.Date(2026, 12, 28, 5, 0, 0, 0, time.Local)
	rep := &benchmarkReport{Timestamp: generated.Format("2006-01-02 15:04:05")}

	stampBenchmarkReportAge(rep, generated.Add(90*time.Second))
	if rep.ReportAgeSeconds == nil || *rep.ReportAgeSeconds != 90 {
		t.Fatalf("age = %v, want 90", rep.ReportAgeSeconds)
	}
	if rep.ReportGeneratedAt != generated.Format(time.RFC3339) {
		t.Fatalf("generated_at = %q, want %q", rep.ReportGeneratedAt, generated.Format(time.RFC3339))
	}

	stampBenchmarkReportAge(rep, generated.Add(-time.Minute))
	if rep.ReportAgeSeconds == nil || *rep.ReportAgeSeconds != 0 {
		t.Fatalf("future timestamp age = %v, want clamped 0", rep.ReportAgeSeconds)
	}

	bad := &benchmarkReport{Timestamp: "not-a-time"}
	stampBenchmarkReportAge(bad, generated)
	if bad.ReportAgeSeconds != nil || bad.ReportGeneratedAt != "" {
		t.Fatalf("unparseable timestamp must leave age fields absent: %+v", bad)
	}
}

func TestBenchmarkGetReportAgeAndErrorAbsence(t *testing.T) {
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
		t.Fatalf("missing report: %v", out)
	} else if _, has := out["report_age_seconds"]; has {
		t.Fatalf("empty state must not carry report_age_seconds: %v", out)
	}

	old := time.Now().Add(-2 * time.Hour)
	saveBenchmarkReport(&benchmarkReport{
		Timestamp: old.Format("2006-01-02 15:04:05"),
		Metrics:   []carrierMetric{{ID: "a"}},
	})
	out := get()
	age, ok := out["report_age_seconds"].(float64)
	if !ok || age < 7190 || age > 7210 {
		t.Fatalf("report_age_seconds = %v, want ~7200 (%v)", out["report_age_seconds"], out)
	}
	if out["report_generated_at_rfc3339"] == "" || out["report_generated_at_rfc3339"] == nil {
		t.Fatalf("report_generated_at_rfc3339 missing: %v", out)
	}
	for _, k := range []string{"stale_after_seconds", "report_stale", "checked_stale"} {
		if _, has := out[k]; has {
			t.Fatalf("%s must not be asserted: %v", k, out)
		}
	}

	benchmarkMu.Lock()
	lastBenchmarkReport = nil
	benchmarkMu.Unlock()
	if err := os.WriteFile(filepath.Join(dir, "benchmark_report.json"), []byte("{corrupt"), 0600); err != nil {
		t.Fatal(err)
	}
	out = get()
	if out["data_state"] != "error" {
		t.Fatalf("corrupt report: %v", out)
	}
	if _, has := out["report_age_seconds"]; has {
		t.Fatalf("error state must not carry report_age_seconds: %v", out)
	}
}
