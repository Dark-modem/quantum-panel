package panel

import (
	"encoding/json"
	"testing"
)

// Wire: unknown snapshot age (AgeMs -1 sentinel before the first
// snapshot) renders as null, never a negative age; a fresh snapshot
// renders 0, distinct from unknown. Same honest-null rule as
// latency_ms (#238).
func TestDashboardSnapshotAgeWireNull(t *testing.T) {
	for _, age := range []int64{-1, -1000} {
		raw, err := json.Marshal(map[string]any{"snapshot_age_ms": dashboardSnapshotAgeValue(age)})
		if err != nil {
			t.Fatalf("marshal age %d: %v", age, err)
		}
		if string(raw) != `{"snapshot_age_ms":null}` {
			t.Errorf("age %d wire = %s, want null", age, raw)
		}
	}
	for _, age := range []int64{0, 1500} {
		raw, err := json.Marshal(map[string]any{"snapshot_age_ms": dashboardSnapshotAgeValue(age)})
		if err != nil {
			t.Fatalf("marshal age %d: %v", age, err)
		}
		want := map[int64]string{0: `{"snapshot_age_ms":0}`, 1500: `{"snapshot_age_ms":1500}`}[age]
		if string(raw) != want {
			t.Errorf("age %d wire = %s, want %s", age, raw, want)
		}
	}
}
