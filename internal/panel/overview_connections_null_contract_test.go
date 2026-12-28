package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Connections null contract: on the wire both sides carry an
// explicit null established_tcp (never 0, never omitted) while
// no agent sampling datum exists.
func TestOverviewConnectionsNullWireContract(t *testing.T) {
	raw, err := json.Marshal(overviewConnections(1767000000))
	if err != nil {
		t.Fatal(err)
	}
	if got := strings.Count(string(raw), `"established_tcp":null`); got != 2 {
		t.Errorf("wire = %s, want two explicit nulls, got %d", raw, got)
	}
	if strings.Contains(string(raw), `"established_tcp":0`) {
		t.Errorf("wire = %s, must never fabricate zero", raw)
	}
}
