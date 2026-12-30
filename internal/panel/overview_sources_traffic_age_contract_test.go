package panel

import (
	"testing"
	"time"
)

// Traffic source cache-age contract: age is now-computed_at in
// whole seconds (10 at the cache TTL boundary), and
// computed_at_rfc3339 is the same instant as computed_at.
func TestOverviewSourcesTrafficCacheAgeContract(t *testing.T) {
	const now = int64(1767000000)
	traffic := overviewSources(now, nil, now-10)["traffic"].(map[string]any)
	if traffic["cache_age_seconds"] != int64(10) {
		t.Errorf("cache_age_seconds = %v, want 10 at TTL boundary", traffic["cache_age_seconds"])
	}
	want := time.Unix(now-10, 0).UTC().Format(time.RFC3339)
	if traffic["computed_at_rfc3339"] != want {
		t.Errorf("computed_at_rfc3339 = %v, want %v", traffic["computed_at_rfc3339"], want)
	}
	fresh := overviewSources(now, nil, now)["traffic"].(map[string]any)
	if fresh["cache_age_seconds"] != int64(0) || fresh["ok"] != true {
		t.Errorf("fresh traffic = %v, want ok age 0", fresh)
	}
}
