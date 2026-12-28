package panel

import (
	"errors"
	"testing"
	"time"
)

// Contract: staleness is derived from checked_at against the documented
// threshold (the 10-minute success cache TTL). Age is whole seconds,
// clamped at 0; stale is strictly past the threshold.
func TestCoresCheckedStaleness(t *testing.T) {
	now := time.Unix(1_800_000_000, 0)
	cases := []struct {
		name      string
		checkedAt time.Time
		wantAge   int64
		wantStale bool
	}{
		{"just checked", now, 0, false},
		{"one minute old", now.Add(-time.Minute), 60, false},
		{"exactly at threshold", now.Add(-coresFeedStaleAfter), 600, false},
		{"past threshold", now.Add(-coresFeedStaleAfter - time.Second), 601, true},
		{"clock skew future", now.Add(time.Minute), 0, false},
	}
	for _, tc := range cases {
		age, stale := coresCheckedStaleness(tc.checkedAt, now)
		if age != tc.wantAge || stale != tc.wantStale {
			t.Errorf("%s: age=%d stale=%v, want age=%d stale=%v",
				tc.name, age, stale, tc.wantAge, tc.wantStale)
		}
	}
}

// Contract (wire): a successful feed carries checked_at plus
// checked_age_seconds / checked_stale / stale_after_seconds; a failed
// feed carries none of them (checked_at success-only semantics kept).
func TestCoresStalenessWireContract(t *testing.T) {
	swapCoresSeams(t, nil, nil, nil)
	code, out := coresAvailable(t, "")
	if code != 200 {
		t.Fatalf("status %d: %v", code, out)
	}
	if _, has := out["checked_at"]; !has {
		t.Fatalf("checked_at missing on success: %v", out)
	}
	if age, ok := out["checked_age_seconds"].(float64); !ok || age < 0 || age > 60 {
		t.Fatalf("checked_age_seconds = %v (want small non-negative)", out["checked_age_seconds"])
	}
	if stale, ok := out["checked_stale"].(bool); !ok || stale {
		t.Fatalf("checked_stale = %v (want false right after a fetch)", out["checked_stale"])
	}
	if out["stale_after_seconds"] != float64(600) {
		t.Fatalf("stale_after_seconds = %v (want 600)", out["stale_after_seconds"])
	}

	swapCoresSeams(t, nil, errors.New("github api: 403"), nil)
	code, out = coresAvailable(t, "")
	if code != 200 || out["data_state"] != "error" {
		t.Fatalf("failure shape changed: %d %v", code, out)
	}
	for _, k := range []string{"checked_at", "checked_age_seconds", "checked_stale", "stale_after_seconds"} {
		if _, has := out[k]; has {
			t.Fatalf("%s must stay absent on failure: %v", k, out)
		}
	}
}
