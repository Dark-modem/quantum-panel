package panel

import "testing"

// Bagher active contract: is_active or connected true.
func TestDashboardBagherActiveContract(t *testing.T) {
	if dashboardBagherActive(nil) || dashboardBagherActive(map[string]any{}) {
		t.Error("empty must be inactive")
	}
	if !dashboardBagherActive(map[string]any{"is_active": true}) {
		t.Error("is_active must activate")
	}
	if !dashboardBagherActive(map[string]any{"connected": true}) {
		t.Error("connected must activate")
	}
	if dashboardBagherActive(map[string]any{"is_active": "yes"}) {
		t.Error("non-bool must not activate")
	}
}
