package panel

// uiapi_engines_list_store_error_test.go — a store failure while
// reading agent engines must surface as E-STORE, never as an engines
// list claiming nothing is installed/desired with status 200.

import "testing"

func TestUIEnginesListStoreErrorNotEmpty(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, _ := uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("DROP TABLE agent_engines"); err != nil {
		t.Fatal(err)
	}

	for _, path := range []string{"/api/ui/agents/" + agIr + "/engines", "/api/ui/agents/" + agIr} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
			t.Fatalf("%s: store failure must be non-200 E-STORE with UI envelope, got %d %s", path, status, body["error_code"])
		}
	}
}
