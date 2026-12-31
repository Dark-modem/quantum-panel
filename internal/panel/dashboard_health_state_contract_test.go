package panel

import "testing"

// Health state contract: lowercase twin.
func TestDashboardHealthStateContract(t *testing.T) {
	if dashboardHealthState("HEALTHY") != "healthy" {
		t.Error("want healthy")
	}
	if dashboardHealthState("DOWN") != "down" {
		t.Error("want down")
	}
}
