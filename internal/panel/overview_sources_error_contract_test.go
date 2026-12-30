package panel

import "testing"

// Sources error contract: when every live section fails, each source
// is ok=false with an explicit null last_success_at and no rfc3339
// stamp (never a fabricated success time). Traffic keeps reporting
// its real computed_at/age — it is a cached block, not a section
// read, so section failures do not poison it.
func TestOverviewSourcesAllSectionsFailed(t *testing.T) {
	const now = int64(1767000000)
	failed := map[string]bool{
		"datacenters": true, "servers": true, "agents": true,
		"topologies": true, "tunnels": true, "host": true, "alerts": true,
	}
	got := overviewSources(now, failed, now-30)
	for section := range failed {
		src, ok := got[section].(map[string]any)
		if !ok {
			t.Fatalf("sources[%q] missing: %v", section, got)
		}
		if src["ok"] != false {
			t.Errorf("sources[%q] ok = %v, want false", section, src["ok"])
		}
		if v, has := src["last_success_at"]; !has || v != nil {
			t.Errorf("sources[%q] last_success_at = %v (present %v), want null", section, v, has)
		}
		if _, has := src["last_success_at_rfc3339"]; has {
			t.Errorf("sources[%q] must not carry an rfc3339 success stamp: %v", section, src)
		}
		if len(src) != 2 {
			t.Errorf("sources[%q] failed shape = %v, want exactly ok+last_success_at", section, src)
		}
	}
	traffic, ok := got["traffic"].(map[string]any)
	if !ok {
		t.Fatalf("sources[traffic] missing: %v", got)
	}
	if traffic["ok"] != true || traffic["computed_at"] != now-30 ||
		traffic["cache_age_seconds"] != int64(30) {
		t.Errorf("traffic source poisoned by section failures: %v", traffic)
	}
	if len(got) != 8 {
		t.Errorf("unexpected source keys: %v", got)
	}
}
