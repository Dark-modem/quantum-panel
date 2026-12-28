package panel

import (
	"testing"
	"time"
)

// Report age contract: age is whole seconds since execution,
// clamped at 0 for a future timestamp; an unparseable timestamp
// leaves both age fields absent, never fabricated.
func TestBenchmarkReportAgeClampContract(t *testing.T) {
	now := time.Now()
	future := &benchmarkReport{Timestamp: now.Add(time.Hour).Format("2006-01-02 15:04:05")}
	stampBenchmarkReportAge(future, now)
	if future.ReportAgeSeconds == nil || *future.ReportAgeSeconds != 0 {
		t.Errorf("future age = %v, want clamped 0", future.ReportAgeSeconds)
	}
	bad := &benchmarkReport{Timestamp: "not-a-time"}
	stampBenchmarkReportAge(bad, now)
	if bad.ReportAgeSeconds != nil || bad.ReportGeneratedAt != "" {
		t.Errorf("unparseable timestamp must leave age fields absent: %+v", bad)
	}
}
