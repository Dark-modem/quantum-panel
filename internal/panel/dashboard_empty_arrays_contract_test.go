package panel

import (
	"encoding/json"
	"testing"
)

// Empty arrays contract: dashboard history with no points is []
// on the wire, never null, for every valid range.
func TestDashboardEmptyArraysContract(t *testing.T) {
	dir := t.TempDir()
	oldDir := configDir
	configDir = dir
	t.Cleanup(func() { configDir = oldDir })
	histMu.Lock()
	oldCached, oldLoaded := histCached, histLoaded
	histCached, histLoaded = nil, false
	histMu.Unlock()
	t.Cleanup(func() {
		histMu.Lock()
		histCached, histLoaded = oldCached, oldLoaded
		histMu.Unlock()
	})
	for _, rng := range []string{"", "1h", "24h", "7d", "30d", "90d"} {
		raw, err := json.Marshal(trafficHistory(rng))
		if err != nil || string(raw) != "[]" {
			t.Errorf("trafficHistory(%q) wire = %s (%v), want []", rng, raw, err)
		}
	}
}
