package panel

import "testing"

// Traffic windows contract: exactly today/7d/30d keys.
func TestOverviewTrafficWindowsKeysContract(t *testing.T) {
	windows := overviewTrafficWindows(1700000000)
	if len(windows) != 3 {
		t.Fatalf("windows = %v", windows)
	}
	for _, key := range []string{"today", "7d", "30d"} {
		if _, ok := windows[key]; !ok {
			t.Errorf("missing %s in %v", key, windows)
		}
	}
}
