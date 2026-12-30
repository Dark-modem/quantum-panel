package panel

import "testing"

// Data state contract: empty only with no links and no bagher.
func TestDashboardDataStateContract(t *testing.T) {
	if dashboardDataState(0, false) != "empty" {
		t.Errorf("empty state wrong")
	}
	if dashboardDataState(1, false) != "ready" || dashboardDataState(0, true) != "ready" {
		t.Errorf("ready state wrong")
	}
}
