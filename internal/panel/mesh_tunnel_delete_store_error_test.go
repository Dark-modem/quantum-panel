package panel

// mesh_tunnel_delete_store_error_test.go — deleting a tunnel that
// cannot be read (missing or store failure) must surface via
// meshErr, never report ok for a delete that never happened.

import (
	"net/http"
	"testing"
)

func TestMeshTunnelDeleteNonexistentNotOK(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, _, _ = uiSeedWorld(t, s)
	c := meshSession(t)

	req, err := http.NewRequest(http.MethodDelete, srv.URL+"/api/mesh/tunnels/999999", nil)
	if err != nil {
		t.Fatal(err)
	}
	resp, err := c.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	if resp.StatusCode == 200 {
		t.Fatalf("deleting a nonexistent tunnel must not be 200, got %d", resp.StatusCode)
	}
}
