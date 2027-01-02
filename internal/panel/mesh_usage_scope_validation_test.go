package panel

// TW-BACKEND1-104 regression: GET /api/mesh/usage answered 200 with a
// fabricated zero usage for a nonexistent or negative scope id, and
// silently degraded a present-but-invalid from/to to 0/now (a window the
// caller never asked for); negative windows passed too. A billing-facing
// zero must never be indistinguishable from "no such scope / bad window".
// Existing scopes (even with no tunnels/samples) and the historical
// from=0&to=0 defaults keep answering 200.

import (
	"fmt"
	"net/http/httptest"
	"path/filepath"
	"testing"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func TestMeshUsageRejectsInvalidScopeAndWindow(t *testing.T) {
	s, err := store.Open(filepath.Join(t.TempDir(), "quantum.db"))
	if err != nil {
		t.Fatalf("store open: %v", err)
	}
	dc, err := s.UpsertDatacenter(store.Datacenter{Kind: "iran", Name: "ir-dc-104", PriceCoefficient: 1.0})
	if err != nil {
		t.Fatalf("seed dc: %v", err)
	}
	dcf, err := s.UpsertDatacenter(store.Datacenter{Kind: "foreign", Name: "hz-dc-104", PriceCoefficient: 1.0})
	if err != nil {
		t.Fatalf("seed dc foreign: %v", err)
	}
	ir, err := s.UpsertServer(store.Server{Name: "ir-104", Role: "iran", DatacenterID: dc, Address: "10.200.0.11"})
	if err != nil {
		t.Fatalf("seed server ir: %v", err)
	}
	hz, err := s.UpsertServer(store.Server{Name: "hz-104", Role: "foreign", DatacenterID: dcf, Address: "10.200.0.21"})
	if err != nil {
		t.Fatalf("seed server hz: %v", err)
	}
	tp, err := s.UpsertTopology(store.Topology{Name: "topo-104", Enabled: true})
	if err != nil {
		t.Fatalf("seed topology: %v", err)
	}
	tk, err := s.UpsertTunnel(store.Tunnel{
		TunnelKey: "tk-104", TopologyID: tp, LocalServerID: ir, RemoteServerID: hz,
		Engine: "gost", EngineParams: "{}", Enabled: true, CreatedAt: time.Now().Unix(),
	})
	if err != nil {
		t.Fatalf("seed tunnel: %v", err)
	}
	meshStoreSetForTest(s)
	t.Cleanup(meshStoreCloseForTest)

	bad := []string{
		"/api/mesh/usage?tunnel_id=-1",
		"/api/mesh/usage?tunnel_id=0",
		"/api/mesh/usage?tunnel_id=999999",
		"/api/mesh/usage?server_id=-2",
		"/api/mesh/usage?server_id=999999",
		"/api/mesh/usage?topology_id=-3",
		"/api/mesh/usage?topology_id=999999",
		"/api/mesh/usage?datacenter_id=-4",
		"/api/mesh/usage?datacenter_id=999999",
		fmt.Sprintf("/api/mesh/usage?tunnel_id=%d&from=abc", tk),
		fmt.Sprintf("/api/mesh/usage?tunnel_id=%d&to=xyz", tk),
		fmt.Sprintf("/api/mesh/usage?tunnel_id=%d&from=-100&to=-50", tk),
		fmt.Sprintf("/api/mesh/usage?tunnel_id=%d&from=200&to=100", tk),
	}
	for _, u := range bad {
		w := httptest.NewRecorder()
		handleMeshUsage(w, httptest.NewRequest("GET", u, nil))
		if w.Code == 200 {
			t.Errorf("GET %s: HTTP 200 with body %s, want an error (no fabricated zero usage)", u, w.Body.String())
		}
	}

	good := []string{
		fmt.Sprintf("/api/mesh/usage?tunnel_id=%d&from=0&to=0", tk),
		fmt.Sprintf("/api/mesh/usage?server_id=%d", ir),
		fmt.Sprintf("/api/mesh/usage?topology_id=%d&from=0&to=0", tp),
		fmt.Sprintf("/api/mesh/usage?datacenter_id=%d", dc),
	}
	for _, u := range good {
		w := httptest.NewRecorder()
		handleMeshUsage(w, httptest.NewRequest("GET", u, nil))
		if w.Code != 200 {
			t.Errorf("GET %s: HTTP %d: %s, want 200 for an existing scope", u, w.Code, w.Body.String())
		}
	}
}
