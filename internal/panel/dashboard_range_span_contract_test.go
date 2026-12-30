package panel

import "testing"

// Range-span contract: each valid dashboard range maps to its
// exact span; "" and "24h" mean one day.
func TestDashboardRangeSpanContract(t *testing.T) {
	want := map[string]int64{
		"": 86400, "1h": 3600, "24h": 86400,
		"7d": 604800, "30d": 2592000, "90d": 7776000,
	}
	for rng, span := range want {
		if got := dashboardRangeSpanSeconds(rng); got != span {
			t.Errorf("span(%q) = %d, want %d", rng, got, span)
		}
	}
}
