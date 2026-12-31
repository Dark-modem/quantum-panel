package panel

import "testing"

// History cutoff contract: the boundary point is kept, older
// points are dropped.
func TestDashboardHistoryCutoffContract(t *testing.T) {
	hist := []trafficPoint{{T: 99}, {T: 100}, {T: 101}}
	got := dashboardHistorySince(hist, 100)
	if len(got) != 2 || got[0].T != 100 || got[1].T != 101 {
		t.Errorf("since(100) = %v, want [100 101]", got)
	}
	if got := dashboardHistorySince(hist, 200); len(got) != 0 {
		t.Errorf("since(200) = %v, want empty", got)
	}
}
