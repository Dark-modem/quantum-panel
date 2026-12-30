package panel

import "testing"

// Carrier status boundaries: score 80 healthy, 60 good, 35
// warning, below critical; total loss or zero score is down
// regardless of the other signal.
func TestBenchmarkStatusBoundaryContract(t *testing.T) {
	cases := []struct {
		score int
		loss  float64
		want  string
	}{
		{100, 0, "healthy"}, {80, 0, "healthy"}, {79, 0, "good"},
		{60, 0, "good"}, {59, 0, "warning"}, {35, 0, "warning"},
		{34, 0, "critical"}, {1, 0, "critical"},
		{0, 0, "down"}, {90, 100, "down"},
	}
	for _, c := range cases {
		if got := determineStatus(c.score, c.loss); got != c.want {
			t.Errorf("determineStatus(%d,%v) = %q, want %q", c.score, c.loss, got, c.want)
		}
	}
}
