package panel

import "testing"

// Counters contract: zero reading time stays null, never epoch.
func TestDashboardCountersZeroContract(t *testing.T) {
	if got := countersAtMs(&HubSnapshot{}); got != nil {
		t.Errorf("countersAtMs = %v, want nil", got)
	}
	if got := countersAtMs(nil); got != nil {
		t.Errorf("countersAtMs(nil) = %v, want nil", got)
	}
}
