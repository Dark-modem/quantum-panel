package panel

// mesh_forwards_filter_test.go — TW-BACKEND1-75 (Backend Developer #1):
// list filter consistency. GET /api/mesh/forwards?topology_id=<bad>
// silently ignored the filter and returned every forward rule, while
// the sibling usage list rejects a bad topology_id with E-IN-06. An
// explicitly supplied filter must never widen to "all".

import (
	"encoding/json"
	"net/http"
	"testing"
)

func TestMeshForwardsBadTopologyFilterRejected(t *testing.T) {
	srv := meshE2EServer(t)
	c := meshSession(t)
	for _, path := range []string{
		"/api/mesh/forwards?topology_id=abc",
		"/api/mesh/forwards?topology_id=0",
		"/api/mesh/forwards?topology_id=-3",
		"/api/mesh/forwards?topology_id=1.5",
	} {
		resp, err := c.Get(srv.URL + path)
		if err != nil {
			t.Fatal(err)
		}
		var body map[string]any
		_ = json.NewDecoder(resp.Body).Decode(&body)
		resp.Body.Close()
		if resp.StatusCode == http.StatusOK {
			t.Fatalf("%s: bad filter silently accepted (200): %v", path, body)
		}
		if body["error_code"] != "E-IN-06" {
			t.Fatalf("%s: status %d body %v, want E-IN-06", path, resp.StatusCode, body)
		}
	}
	// Absent filter still lists all; a valid filter still works.
	for _, path := range []string{"/api/mesh/forwards", "/api/mesh/forwards?topology_id=1"} {
		resp, err := c.Get(srv.URL + path)
		if err != nil {
			t.Fatal(err)
		}
		resp.Body.Close()
		if resp.StatusCode != http.StatusOK {
			t.Fatalf("%s: status %d, want 200", path, resp.StatusCode)
		}
	}
}
