package panel

import "testing"

// Q5 contract: agent cumulative counters are the sole traffic source.
func TestDashboardTrafficRateSourceContract(t *testing.T) {
	pt := dashboardTrafficPointFromCounters(map[string]any{
		"up": uint64(100), "down": uint64(200), "total": uint64(300),
	}, 1700000000)
	if pt.T != 1700000000 || *pt.Up != 100 || *pt.Down != 200 || *pt.Total != 300 {
		t.Errorf("pt = %+v", pt)
	}
	empty := dashboardTrafficPointFromCounters(map[string]any{}, 1)
	if *empty.Up != 0 || *empty.Down != 0 || *empty.Total != 0 {
		t.Errorf("empty = %+v", empty)
	}
}
