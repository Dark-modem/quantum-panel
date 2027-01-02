package panel

// uiapi_agent_topologies_store_error_test.go — a store failure while
// reading an agent's topologies/tunnels must surface as E-STORE on
// both the agent detail and the agent topologies paths, never as an
// agent without topologies/tunnels with status 200.

import "testing"

func TestUIAgentTopologiesStoreErrorNotEmpty(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, _ := uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("DROP TABLE tunnels"); err != nil {
		t.Fatal(err)
	}

	for _, path := range []string{
		"/api/ui/agents/" + agIr,
		"/api/ui/agents/" + agIr + "/topologies",
	} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
			t.Fatalf("%s: store failure must be non-200 E-STORE with UI envelope, got %d %s", path, status, body["error_code"])
		}
	}
}

// Backend Developer #1 (TW-BACKEND1-102): the store failure must keep
// surfacing on repeated reads, never degrade into a cached empty 200.
func TestUIAgentTopologiesStoreErrorPersistsOnRepeat(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, _ := uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("DROP TABLE tunnels"); err != nil {
		t.Fatal(err)
	}
	for _, path := range []string{
		"/api/ui/agents/" + agIr,
		"/api/ui/agents/" + agIr + "/topologies",
	} {
		first, _ := uiListRaw(t, c, srv.URL, path)
		second, body := uiListRaw(t, c, srv.URL, path)
		if first == 200 || second != first || string(body["error_code"]) != `"E-STORE"` {
			t.Fatalf("%s: repeated store failure must stay non-200 E-STORE, got %d then %d %s",
				path, first, second, body["error_code"])
		}
	}
}
