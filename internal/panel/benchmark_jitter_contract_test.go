package panel

import "testing"

// Jitter contract: mean absolute step between consecutive RTT
// samples; fewer than two samples is an honest 0.
func TestBenchmarkJitterContract(t *testing.T) {
	if got := benchmarkJitterMs(nil); got != 0 {
		t.Errorf("empty jitter = %v, want 0", got)
	}
	if got := benchmarkJitterMs([]float64{10}); got != 0 {
		t.Errorf("single jitter = %v, want 0", got)
	}
	if got := benchmarkJitterMs([]float64{10, 20, 10}); got != 10 {
		t.Errorf("jitter = %v, want 10", got)
	}
	if got := benchmarkJitterMs([]float64{10, 10, 10}); got != 0 {
		t.Errorf("steady jitter = %v, want 0", got)
	}
}
