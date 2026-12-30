package panel

import (
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

// Tunnel counts total contract: total equals the split sum and
// the exact key set is stable.
func TestOverviewTunnelCountsTotalContract(t *testing.T) {
	tunnels := []store.Tunnel{
		{TunnelKey: "a", Enabled: true},
		{TunnelKey: "b", Enabled: true},
		{TunnelKey: "c", Enabled: false},
	}
	counts := overviewTunnelCounts(tunnels, map[string]string{"a": "healthy", "b": "degraded"})
	if counts["total"] != counts["up"]+counts["degraded"]+counts["down"]+counts["disabled"] {
		t.Errorf("counts = %v, total must equal split sum", counts)
	}
	if len(counts) != 5 {
		t.Errorf("counts = %v, want exactly 5 keys", counts)
	}
}
