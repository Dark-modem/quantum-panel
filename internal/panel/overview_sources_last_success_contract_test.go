package panel

import "testing"

// Last success contract: healthy source stamps now, failed is null.
func TestOverviewSourcesLastSuccessContract(t *testing.T) {
	sources := overviewSources(1700000000, map[string]bool{"agents": true}, 1700000000)
	healthy, _ := sources["tunnels"].(map[string]any)
	if healthy["last_success_at"] != int64(1700000000) {
		t.Errorf("tunnels = %v", healthy)
	}
	failed, _ := sources["agents"].(map[string]any)
	if failed["last_success_at"] != nil {
		t.Errorf("agents = %v", failed)
	}
}
