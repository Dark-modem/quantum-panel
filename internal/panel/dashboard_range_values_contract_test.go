package panel

import "testing"

// Range contract: exactly the known values are valid.
func TestDashboardRangeValuesContract(t *testing.T) {
	for _, rng := range []string{"", "1h", "24h", "7d", "30d", "90d"} {
		if !dashboardRangeValid(rng) {
			t.Errorf("range %q invalid", rng)
		}
	}
	for _, rng := range []string{"2h", "1d", "365d", "all"} {
		if dashboardRangeValid(rng) {
			t.Errorf("range %q valid", rng)
		}
	}
}
