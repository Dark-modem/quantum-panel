package panel

import (
	"testing"
	"time"
)

// Report timestamp format contract: the saved report timestamp
// parses with the documented layout and stamps age fields.
func TestBenchmarkTimestampFormatContract(t *testing.T) {
	rep := &benchmarkReport{Timestamp: "2026-12-28 21:00:00"}
	stampBenchmarkReportAge(rep, time.Date(2026, 12, 28, 21, 1, 30, 0, time.Local))
	if rep.ReportAgeSeconds == nil || *rep.ReportAgeSeconds != 90 {
		t.Errorf("age = %v, want 90", rep.ReportAgeSeconds)
	}
	if rep.ReportGeneratedAt == "" {
		t.Error("report_generated_at_rfc3339 missing")
	}
}
