package panel

// uiapi_server_ref_store_error_test.go — a store failure while
// resolving a server ref must surface as E-STORE, never as an agent
// rendered with no server/datacenter and status 200.

import "testing"

func TestUIServerRefStoreErrorNotNil(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, _ := uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("PRAGMA foreign_keys=OFF"); err != nil {
		t.Fatal(err)
	}
	if _, err := s.DB().Exec("DROP TABLE datacenters"); err != nil {
		t.Fatal(err)
	}

	for _, path := range []string{"/api/ui/agents", "/api/ui/agents/" + agIr} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
			t.Fatalf("%s: store failure must be non-200 E-STORE with UI envelope, got %d %s", path, status, body["error_code"])
		}
	}
}
