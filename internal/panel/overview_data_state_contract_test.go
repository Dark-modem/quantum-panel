package panel

import "testing"

// Data state contract: partial_error beats empty beats ready.
func TestOverviewDataStateContract(t *testing.T) {
	if overviewDataState(0, 1) != "partial_error" || overviewDataState(5, 1) != "partial_error" {
		t.Errorf("partial_error wrong")
	}
	if overviewDataState(0, 0) != "empty" || overviewDataState(5, 0) != "ready" {
		t.Errorf("empty/ready wrong")
	}
}
