package panel

import "testing"

// Traffic windows contract: today at UTC day boundary, 7d/30d rolling.
func TestOverviewTrafficWindowsKeysContract(t *testing.T) {
	today, week, month := overviewTrafficWindows(1700000000)
	if today != 1699920000 || week != 1700000000-7*86400 || month != 1700000000-30*86400 {
		t.Errorf("windows = %d %d %d", today, week, month)
	}
}
