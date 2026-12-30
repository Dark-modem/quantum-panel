package panel

import (
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

// Dashboard spec Q3 contract: counts.tunnels keeps degraded, down and
// disabled separate. "disabled" is only Enabled=false; an enabled
// tunnel with no health report is down, never disabled — so total-up
// must not be labelled "Disabled" by clients.
func TestOverviewTunnelCountsSplitStates(t *testing.T) {
	tunnels := []store.Tunnel{
		{ID: 1, TunnelKey: "up-1", Enabled: true},
		{ID: 2, TunnelKey: "up-2", Enabled: true},
		{ID: 3, TunnelKey: "deg-1", Enabled: true},
		{ID: 4, TunnelKey: "down-1", Enabled: true},
		{ID: 5, TunnelKey: "silent-1", Enabled: true},
		{ID: 6, TunnelKey: "off-1", Enabled: false},
		{ID: 7, TunnelKey: "off-healthy", Enabled: false},
	}
	verdicts := map[string]string{
		"up-1": "healthy", "up-2": "healthy", "deg-1": "degraded",
		"down-1": "down", "off-healthy": "healthy",
	}
	got := overviewTunnelCounts(tunnels, verdicts)
	want := map[string]int{"total": 7, "up": 2, "degraded": 1, "down": 2, "disabled": 2}
	for k, v := range want {
		if got[k] != v {
			t.Errorf("counts[%q] = %d, want %d (all: %v)", k, got[k], v, got)
		}
	}
	if len(got) != len(want) {
		t.Errorf("unexpected count keys: %v", got)
	}
	if got["total"]-got["up"] != got["degraded"]+got["down"]+got["disabled"] {
		t.Errorf("total-up must equal degraded+down+disabled: %v", got)
	}
}

func TestOverviewTunnelCountsEmpty(t *testing.T) {
	got := overviewTunnelCounts(nil, nil)
	for _, k := range []string{"total", "up", "degraded", "down", "disabled"} {
		if got[k] != 0 {
			t.Errorf("empty counts[%q] = %d, want 0", k, got[k])
		}
	}
}
