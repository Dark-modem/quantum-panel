package panel

import "testing"

// Loss contract: failed probes as an exact percentage.
func TestBenchmarkLossContract(t *testing.T) {
	if got := benchmarkLossPercent(0, 3); got != 0 {
		t.Errorf("loss = %v, want 0", got)
	}
	if got := benchmarkLossPercent(1, 4); got != 25 {
		t.Errorf("loss = %v, want 25", got)
	}
	if got := benchmarkLossPercent(3, 3); got != 100 {
		t.Errorf("loss = %v, want 100", got)
	}
}
