package panel

import "testing"

// Q1 contract: stale means only old; age passes through uncapped,
// no invented threshold flag.
func TestDashboardStaleAgeContract(t *testing.T) {
	if got := dashboardSnapshotAgeValue(86400000); got != int64(86400000) {
		t.Errorf("age = %v", got)
	}
	if got := dashboardSnapshotAgeValue(-1); got != nil {
		t.Errorf("unknown age = %v, want nil", got)
	}
}
