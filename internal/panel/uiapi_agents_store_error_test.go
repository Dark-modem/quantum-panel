package panel

// uiapi_agents_store_error_test.go — a store failure while reading
// topologies/memberships for the agents list must surface as
// E-STORE, never as agents with empty topologies and status 200.

import "testing"

func TestUIAgentsListStoreErrorNotEmpty(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("PRAGMA foreign_keys=OFF"); err != nil {
		t.Fatal(err)
	}
	if _, err := s.DB().Exec("DROP TABLE topologies"); err != nil {
		t.Fatal(err)
	}

	status, body := uiListRaw(t, c, srv.URL, "/api/ui/agents")
	if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
		t.Fatalf("store failure must be non-200 E-STORE with UI envelope, got %d %s", status, body["error_code"])
	}
}
