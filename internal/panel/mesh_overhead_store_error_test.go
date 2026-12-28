package panel

// mesh_overhead_store_error_test.go — a store failure listing
// datacenters for overhead must surface via meshErr, never as an
// empty datacenter list with status 200.

import "testing"

func TestMeshOverheadStoreErrorNotEmpty(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, _, _ = uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("PRAGMA foreign_keys=OFF"); err != nil {
		t.Fatal(err)
	}
	if _, err := s.DB().Exec("DROP TABLE datacenters"); err != nil {
		t.Fatal(err)
	}

	status, _ := uiListRaw(t, c, srv.URL, "/api/mesh/overhead")
	if status == 200 {
		t.Fatalf("store failure must be non-200, got %d", status)
	}
}
