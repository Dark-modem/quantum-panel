package panel

import "testing"

// Range default contract: empty range valid, unknown invalid.
func TestDashboardRangeDefaultContract(t *testing.T) {
	if !dashboardRangeValid("") {
		t.Error("empty range must be valid (default)")
	}
	if dashboardRangeValid("2h") {
		t.Error("2h must be invalid")
	}
}
