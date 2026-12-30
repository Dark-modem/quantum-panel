package panel

import "testing"

// Snapshot age boundary: zero is a real age, -1 unknown.
func TestDashboardSnapshotAgeBoundaryContract(t *testing.T) {
	if dashboardSnapshotAgeValue(0) != int64(0) {
		t.Error("zero age must stay zero")
	}
	if dashboardSnapshotAgeValue(-1) != nil {
		t.Error("negative age must be null")
	}
}
