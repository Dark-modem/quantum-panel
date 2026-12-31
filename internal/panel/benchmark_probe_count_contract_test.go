package panel

import "testing"

// Probe count contract: non-positive defaults to 3, positive
// counts pass through.
func TestBenchmarkProbeCountContract(t *testing.T) {
	if benchmarkProbeCount(0) != 3 || benchmarkProbeCount(-2) != 3 {
		t.Error("non-positive probe count must default to 3")
	}
	if benchmarkProbeCount(5) != 5 {
		t.Error("positive probe count must pass through")
	}
}
