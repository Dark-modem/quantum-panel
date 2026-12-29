package panel

import "testing"

// Alerts empty contract: open 0 explicit.
func TestOverviewAlertsEmptyContract(t *testing.T) {
	if overviewAlertsBlock(0)["open"] != 0 {
		t.Error("want open 0")
	}
}
