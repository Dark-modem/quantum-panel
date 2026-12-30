package panel

import "testing"

// snapshot_at contract: null before first snapshot via
// nilIfEmpty, stamp verbatim after.
func TestDashboardSnapshotAtContract(t *testing.T) {
	if nilIfEmpty("") != nil {
		t.Error("empty snapshot_at must be null")
	}
	if nilIfEmpty("2026-12-28T18:00:00Z") != "2026-12-28T18:00:00Z" {
		t.Error("snapshot_at stamp must pass through verbatim")
	}
}
