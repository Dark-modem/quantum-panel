package panel

import (
	"testing"
	"time"
)

// Staleness boundary contract at sub-second precision: stale is
// strictly past the 600s threshold, while age_seconds floors to
// whole seconds — so 600s+1ns is stale with age 600, and 600s-1ns is
// fresh with age 599. The threshold itself is exactly 10 minutes.
func TestCoresStalenessSubSecondBoundary(t *testing.T) {
	if coresFeedStaleAfter != 10*time.Minute {
		t.Fatalf("threshold = %v, want exactly 10m", coresFeedStaleAfter)
	}
	now := time.Unix(1_800_000_000, 0)
	cases := []struct {
		name      string
		checkedAt time.Time
		wantAge   int64
		wantStale bool
	}{
		{"1ns inside threshold", now.Add(-coresFeedStaleAfter + time.Nanosecond), 599, false},
		{"1ns past threshold", now.Add(-coresFeedStaleAfter - time.Nanosecond), 600, true},
		{"half second past", now.Add(-coresFeedStaleAfter - 500*time.Millisecond), 600, true},
		{"far past", now.Add(-24 * time.Hour), 86400, true},
	}
	for _, tc := range cases {
		age, stale := coresCheckedStaleness(tc.checkedAt, now)
		if age != tc.wantAge || stale != tc.wantStale {
			t.Errorf("%s: age=%d stale=%v, want age=%d stale=%v",
				tc.name, age, stale, tc.wantAge, tc.wantStale)
		}
	}
}
