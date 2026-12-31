package panel

import (
	"testing"
	"time"
)

// Traffic cache contract: TTL is the 10s UI poll cadence, expiry at
// exactly the TTL, and the wire cached flag turns true only past 5s.
func TestOverviewTrafficCacheContract(t *testing.T) {
	if uiOverviewCacheTTL != 10*time.Second {
		t.Fatalf("TTL = %v, want exactly 10s", uiOverviewCacheTTL)
	}
	const at = int64(1767000000)
	for _, tc := range []struct {
		now     int64
		expired bool
	}{
		{at, false},
		{at + 9, false},
		{at + 10, true},
		{at + 60, true},
	} {
		if got := overviewTrafficCacheExpired(tc.now, at); got != tc.expired {
			t.Errorf("expired(now=%d) = %v, want %v", tc.now, got, tc.expired)
		}
	}
	for _, tc := range []struct {
		age    int64
		cached bool
	}{
		{0, false},
		{5, false},
		{6, true},
		{10, true},
	} {
		if got := overviewCachedFlag(tc.age); got != tc.cached {
			t.Errorf("cached(age=%d) = %v, want %v", tc.age, got, tc.cached)
		}
	}
}
