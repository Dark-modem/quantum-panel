package panel

import "testing"

// RTT stats contract: mean/min/max over answered samples only.
func TestBenchmarkRTTStatsContract(t *testing.T) {
	avg, min, max := benchmarkRTTStats([]float64{10, 20, 30})
	if avg != 20 || min != 10 || max != 30 {
		t.Errorf("stats = %v/%v/%v, want 20/10/30", avg, min, max)
	}
	avg, min, max = benchmarkRTTStats(nil)
	if avg != 0 || min != 0 || max != 0 {
		t.Errorf("empty stats = %v/%v/%v, want zeros", avg, min, max)
	}
}
