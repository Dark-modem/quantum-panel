package panel

import "testing"

// Contract section 3.4: dashboard/overview carry generated_at
// (RFC 3339) and age_ms. Overview age is the cached traffic block's
// age; dashboard age reuses the snapshot age value (null unknown).
func TestOverviewAgeMs(t *testing.T) {
	if got := overviewAgeMs(7); got != 7000 {
		t.Errorf("overviewAgeMs(7) = %d, want 7000", got)
	}
	if got := overviewAgeMs(0); got != 0 {
		t.Errorf("overviewAgeMs(0) = %d, want 0", got)
	}
	if got := overviewAgeMs(-3); got != 0 {
		t.Errorf("overviewAgeMs(-3) = %d, want clamped 0", got)
	}
}

func TestDashboardAgeMsUnknownIsNull(t *testing.T) {
	if got := dashboardSnapshotAgeValue(-1); got != nil {
		t.Errorf("unknown snapshot age = %v, want null", got)
	}
	if got := dashboardSnapshotAgeValue(250); got != int64(250) {
		t.Errorf("snapshot age = %v, want 250", got)
	}
}
