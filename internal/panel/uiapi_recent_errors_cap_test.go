package panel

// uiapi_recent_errors_cap_test.go — TW-BACKEND1-77 (Backend Developer #1):
// response-size cap audit. Agent detail recent_errors is meant to cap
// at 10, but the cap was only checked between tunnels, so one tunnel
// with 20 error events returned all 20. The cap must hold exactly,
// newest first.

import (
	"fmt"
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func TestUIAgentRecentErrorsCappedAtTen(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, _ := uiSeedWorld(t, s)
	tunnels, err := s.ListAllTunnels()
	if err != nil || len(tunnels) == 0 {
		t.Fatalf("tunnels: %v %v", tunnels, err)
	}
	for i := 0; i < 15; i++ {
		if err := s.AddTunnelEvent(store.TunnelEvent{
			TunnelID: tunnels[0].ID, At: int64(1000 + i), Kind: "error",
			Code: "E-TEST", Text: fmt.Sprintf("err-%d", i),
		}); err != nil {
			t.Fatal(err)
		}
	}
	c := meshSession(t)
	d := meshGetMap(t, c, srv, "/api/ui/agents/"+agIr)
	recent, ok := d["recent_errors"].([]any)
	if !ok {
		t.Fatalf("recent_errors shape: %T %v", d["recent_errors"], d["recent_errors"])
	}
	if len(recent) != 10 {
		t.Fatalf("recent_errors len = %d, want exactly 10 (cap)", len(recent))
	}
	first := recent[0].(map[string]any)
	if first["at"].(float64) != 1014 {
		t.Fatalf("newest first: first at = %v, want 1014", first["at"])
	}
}
