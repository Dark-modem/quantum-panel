package panel

import "testing"

// Dashboard spec Q1 contract: per-source last-success timestamps.
// Live sections succeed at `now`; a failed section reports ok=false
// with a null last_success_at (never a fabricated time); traffic
// reports its real computed_at and cache age. No stale threshold is
// invented in the payload.
func TestOverviewSourcesLastSuccess(t *testing.T) {
	const now = int64(1767000000)
	got := overviewSources(now, map[string]bool{"agents": true}, now-7)

	for _, section := range []string{"datacenters", "servers", "topologies", "tunnels", "host", "alerts"} {
		src, ok := got[section].(map[string]any)
		if !ok {
			t.Fatalf("sources[%q] missing: %v", section, got)
		}
		if src["ok"] != true || src["last_success_at"] != now {
			t.Errorf("sources[%q] = %v, want ok at %d", section, src, now)
		}
		if src["last_success_at_rfc3339"] == nil || src["last_success_at_rfc3339"] == "" {
			t.Errorf("sources[%q] rfc3339 missing: %v", section, src)
		}
	}

	failed, ok := got["agents"].(map[string]any)
	if !ok {
		t.Fatalf("sources[agents] missing: %v", got)
	}
	if failed["ok"] != false {
		t.Errorf("failed section ok = %v, want false", failed["ok"])
	}
	if v, has := failed["last_success_at"]; !has || v != nil {
		t.Errorf("failed section last_success_at = %v (present %v), want null", v, has)
	}

	traffic, ok := got["traffic"].(map[string]any)
	if !ok {
		t.Fatalf("sources[traffic] missing: %v", got)
	}
	if traffic["computed_at"] != now-7 || traffic["cache_age_seconds"] != int64(7) {
		t.Errorf("traffic source = %v, want computed_at %d age 7", traffic, now-7)
	}
	if len(got) != 8 {
		t.Errorf("unexpected source keys: %v", got)
	}
}

func TestOverviewSourcesTrafficAgeClamped(t *testing.T) {
	got := overviewSources(100, nil, 250)
	traffic := got["traffic"].(map[string]any)
	if traffic["cache_age_seconds"] != int64(0) {
		t.Errorf("cache_age_seconds = %v, want clamped 0", traffic["cache_age_seconds"])
	}
}
