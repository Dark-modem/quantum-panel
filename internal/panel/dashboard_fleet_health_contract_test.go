package panel

import "testing"

// Fleet health contract.
func TestDashboardFleetHealthContract(t *testing.T) {
	if dashboardFleetHealth(2, 2, 2) != "HEALTHY" {
		t.Error("all healthy")
	}
	if dashboardFleetHealth(1, 2, 2) != "DEGRADED" {
		t.Error("some up")
	}
	if dashboardFleetHealth(0, 0, 2) != "DOWN" {
		t.Error("none up")
	}
}
