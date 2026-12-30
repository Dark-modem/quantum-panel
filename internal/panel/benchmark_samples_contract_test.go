package panel

import "testing"

// Samples contract: single sample jitter zero, score from sample.
func TestBenchmarkSamplesContract(t *testing.T) {
	if got := calculateScore(0, 50, 0); got <= 0 || got > 100 {
		t.Errorf("score = %v", got)
	}
	if got := calculateScore(100, 0, 0); got != 0 {
		t.Errorf("total loss score = %v, want 0", got)
	}
}
