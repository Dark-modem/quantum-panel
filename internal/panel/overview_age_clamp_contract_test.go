package panel

import "testing"

// Overview age clamp contract: age_ms is cache age in
// milliseconds, clamped at 0 for a future cache stamp.
func TestOverviewAgeClampContract(t *testing.T) {
	if got := overviewAgeMs(-5); got != 0 {
		t.Errorf("age_ms(-5) = %d, want clamped 0", got)
	}
	if got := overviewAgeMs(0); got != 0 {
		t.Errorf("age_ms(0) = %d, want 0", got)
	}
	if got := overviewAgeMs(7); got != 7000 {
		t.Errorf("age_ms(7) = %d, want 7000", got)
	}
}
