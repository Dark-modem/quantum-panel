package panel

// mesh_topologies_store_error_test.go — a store failure while reading
// topology tunnels/members must surface as a mesh error, never as a
// topology list claiming zero tunnels with status 200.

import (
	"fmt"
	"testing"
)

func TestMeshTopologiesStoreErrorNotEmpty(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, _, _ = uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("DROP TABLE tunnels"); err != nil {
		t.Fatal(err)
	}

	for _, path := range []string{"/api/mesh/topologies", fmt.Sprintf("/api/mesh/topologies/%d", 1)} {
		status, _ := uiListRaw(t, c, srv.URL, path)
		if status == 200 {
			t.Fatalf("%s: store failure must be non-200, got 200", path)
		}
	}
}
