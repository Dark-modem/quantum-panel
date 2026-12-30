package panel

// mesh_missing_refs_test.go — Backend Developer #1, TW-BACKEND1-50.
// A deleted/missing referenced server must answer 404 E-IN-04, not 500:
// the tunnel-create, forward-create and agent-link handlers wrapped the
// store error with %v, dropping store.ErrNotFound from the chain, so
// meshErr fell into its E-SYS-01/500 default and leaked the raw store
// text ("local server N: store: not found").

import (
	"strings"
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func TestMeshMissingReferencedServerIs404(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	s := meshStoreMust(t)

	topoID, err := s.UpsertTopology(store.Topology{Name: "main", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	localID, err := s.UpsertServer(store.Server{Role: "iran", Name: "teh-1"})
	if err != nil {
		t.Fatal(err)
	}
	const missing = int64(999999)

	cases := []struct {
		name string
		path string
		body map[string]any
	}{
		{"tunnel create missing topology (control)", "/api/mesh/tunnels", map[string]any{
			"topology_id": missing, "local_server_id": localID, "remote_server_id": localID,
			"tunnel_key": "tl-x", "engine": "ctunnel", "enabled": false}},
		{"tunnel create missing local server", "/api/mesh/tunnels", map[string]any{
			"topology_id": topoID, "local_server_id": missing, "remote_server_id": localID,
			"tunnel_key": "tl-x", "engine": "ctunnel", "enabled": false}},
		{"tunnel create missing remote server", "/api/mesh/tunnels", map[string]any{
			"topology_id": topoID, "local_server_id": localID, "remote_server_id": missing,
			"tunnel_key": "tl-x", "engine": "ctunnel", "enabled": false}},
		{"forward create missing local server", "/api/mesh/forwards", map[string]any{
			"local_server_id": missing, "listen_port": 21001, "proto": "tcp", "enabled": false}},
		{"agent link missing server", "/api/mesh/agents/agt_000000000001/link", map[string]any{
			"server_id": missing}},
	}
	for _, tc := range cases {
		resp, raw := meshPutRaw(t, c, srv, "POST", tc.path, tc.body)
		if resp.StatusCode != 404 || !strings.Contains(raw, `"E-IN-04"`) {
			t.Fatalf("%s: want 404 E-IN-04, got %d %s", tc.name, resp.StatusCode, raw)
		}
		if strings.Contains(raw, "store: not found") {
			t.Fatalf("%s: raw store error leaked: %s", tc.name, raw)
		}
	}
}
