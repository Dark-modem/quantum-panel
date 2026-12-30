package panel

import "testing"

// Dashboard snapshot contract: the legacy snapshot is empty|ready
// only. It has no partial_error state (that is overview's, where
// sections fail independently); snapshot failures use the standard
// error envelope. The ready stamp carries the contract pair and no
// error fields.
func TestDashboardSnapshotReadyStamp(t *testing.T) {
	for _, tc := range []struct {
		links  int
		bagher bool
		want   string
	}{
		{0, false, "empty"},
		{0, true, "ready"},
		{3, false, "ready"},
	} {
		d := map[string]any{}
		dashboardContractFields(d, tc.links, tc.bagher)
		if d["contract_version"] != 1 || d["data_state"] != tc.want {
			t.Errorf("links=%d bagher=%v: stamp = %v/%v, want 1/%s",
				tc.links, tc.bagher, d["contract_version"], d["data_state"], tc.want)
		}
		for _, k := range []string{"error", "error_code", "hint", "errors"} {
			if _, has := d[k]; has {
				t.Errorf("links=%d bagher=%v: %s must stay absent in %s", tc.links, tc.bagher, k, tc.want)
			}
		}
		if len(d) != 2 {
			t.Errorf("stamp must add exactly the contract pair, got %v", d)
		}
	}
}

func TestDashboardSnapshotNeverPartial(t *testing.T) {
	for links := -1; links <= 5; links++ {
		for _, bagher := range []bool{false, true} {
			if got := dashboardDataState(links, bagher); got == "partial_error" {
				t.Fatalf("dashboardDataState(%d,%v) = partial_error; dashboard has no partial state", links, bagher)
			}
		}
	}
}
