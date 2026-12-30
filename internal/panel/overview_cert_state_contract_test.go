package panel

import "testing"

// Certificate state contract: expired below 0 days, expiring_soon
// under 15, valid at 15 and beyond.
func TestOverviewCertStateContract(t *testing.T) {
	for days, want := range map[int]string{
		-1: "expired", 0: "expiring_soon", 14: "expiring_soon",
		15: "valid", 90: "valid",
	} {
		if got := overviewCertState(days); got != want {
			t.Errorf("certState(%d) = %q, want %q", days, got, want)
		}
	}
}
