package panel

import "testing"

// Alerts block contract: exactly the open count.
func TestOverviewAlertsBlockContract(t *testing.T) {
	block := overviewAlertsBlock(3)
	if block["open"] != 3 || len(block) != 1 {
		t.Errorf("block = %v", block)
	}
	if overviewAlertsBlock(0)["open"] != 0 {
		t.Error("zero open must stay explicit")
	}
}
