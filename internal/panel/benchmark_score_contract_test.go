package panel

import "testing"

// Score contract: perfect link scores 100, total loss scores 0,
// penalties cap (RTT 300ms, jitter 100ms) and the floor is 1 for
// any answered probe.
func TestBenchmarkScoreContract(t *testing.T) {
	if got := calculateScore(0, 0, 0); got != 100 {
		t.Errorf("perfect score = %d, want 100", got)
	}
	if got := calculateScore(100, 10, 1); got != 0 {
		t.Errorf("total-loss score = %d, want 0", got)
	}
	if calculateScore(0, 900, 0) != calculateScore(0, 300, 0) {
		t.Error("RTT penalty must cap at 300ms")
	}
	if calculateScore(0, 0, 900) != calculateScore(0, 0, 100) {
		t.Error("jitter penalty must cap at 100ms")
	}
	if got := calculateScore(99, 300, 100); got != 1 {
		t.Errorf("answered worst score = %d, want floor 1", got)
	}
}
