package panel

import "testing"

// Sources ok contract: healthy sections ok=true with stamp.
func TestOverviewSourcesOKContract(t *testing.T) {
	sources := overviewSources(1000, map[string]bool{}, 1000)
	for _, name := range []string{"datacenters", "servers", "agents", "topologies", "tunnels", "host", "alerts"} {
		entry, ok := sources[name].(map[string]any)
		if !ok || entry["ok"] != true {
			t.Errorf("%s = %v, want ok true", name, sources[name])
		}
	}
}
