package panel

import (
	"testing"
	"time"
)

// Report age contract: age is whole seconds since execution,
// clamped at 0 for a future timestamp; an unparseable timestamp
// leaves both age fields absent, never fabricated.
func TestBenchmarkReportAgeClampContract(t *testing.T) {
	now := time.Date(2026, 12, 28, 12, 0, 0, 0, time.UTC)
	future := map[string]any{"timestamp": now.Add(time.Hour).Format(time.RFC3339)}
	stampBenchmarkReportAge(future, now)
	if future["report_age_seconds"] != int64(0) {
		t.Errorf("future age = %v, want clamped 0", future["report_age_seconds"])
	}
	bad := map[string]any{"timestamp": "not-a-time"}
	stampBenchmarkReportAge(bad, now)
	if _, ok := bad["report_age_seconds"]; ok {
		t.Errorf("unparseable timestamp must leave age absent: %v", bad)
	}
	if _, ok := bad["report_generated_at_rfc3339"]; ok {
		t.Errorf("unparseable timestamp must leave generated_at absent: %v", bad)
	}
}
