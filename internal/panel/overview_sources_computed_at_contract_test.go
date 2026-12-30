package panel

import "testing"

// Traffic computed_at contract: unix + RFC3339 twins.
func TestOverviewSourcesComputedAtContract(t *testing.T) {
	sources := overviewSources(2000, map[string]bool{}, 1700000000)
	traffic, _ := sources["traffic"].(map[string]any)
	if traffic["computed_at"] != int64(1700000000) {
		t.Errorf("traffic = %v", traffic)
	}
	if traffic["computed_at_rfc3339"] != "2023-11-14T22:13:20Z" {
		t.Errorf("traffic = %v", traffic)
	}
}
