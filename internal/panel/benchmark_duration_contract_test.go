package panel

import (
	"testing"
	"time"
)

// Duration contract: duration_sec is whole milliseconds as
// seconds, clamped at 0 for a future start.
func TestBenchmarkDurationContract(t *testing.T) {
	start := time.Unix(1767000000, 0)
	if got := benchmarkDurationSec(start, start.Add(1500*time.Millisecond)); got != 1.5 {
		t.Errorf("duration = %v, want 1.5", got)
	}
	if got := benchmarkDurationSec(start, start.Add(1999*time.Microsecond)); got != 0.001 {
		t.Errorf("sub-ms remainder duration = %v, want 0.001", got)
	}
	if got := benchmarkDurationSec(start, start.Add(-time.Second)); got != 0 {
		t.Errorf("future-start duration = %v, want clamped 0", got)
	}
}
