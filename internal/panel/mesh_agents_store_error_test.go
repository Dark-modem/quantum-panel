package panel

// mesh_agents_store_error_test.go — a store failure reading agent
// v2 state must surface via meshErr, never as agents with zero
// proto/catalog and status 200.

import "testing"

func TestMeshAgentsListStoreErrorNotZero(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, _, _ = uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("ALTER TABLE agents DROP COLUMN engine_catalog"); err != nil {
		t.Fatal(err)
	}

	status, _ := uiListRaw(t, c, srv.URL, "/api/mesh/agents")
	if status == 200 {
		t.Fatalf("store failure must be non-200, got %d", status)
	}
}
