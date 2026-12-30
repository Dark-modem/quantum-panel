package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Peers contract: empty list, never null.
func TestDashboardPeersEmptyContract(t *testing.T) {
	data, _ := json.Marshal(map[string]any{"peers": nonNil[peerLive](nil)})
	if !strings.Contains(string(data), `"peers":[]`) {
		t.Errorf("wire = %s, want []", data)
	}
}
