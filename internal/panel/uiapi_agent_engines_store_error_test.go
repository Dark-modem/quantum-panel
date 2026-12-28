package panel

// uiapi_agent_engines_store_error_test.go — a store failure while
// reading engine artifacts must surface as E-STORE, never as an
// engines list claiming no artifact exists with status 200.

import "testing"

func TestUIAgentEnginesStoreErrorNotEmpty(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, _ := uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("DROP TABLE engine_artifacts"); err != nil {
		t.Fatal(err)
	}

	status, body := uiListRaw(t, c, srv.URL, "/api/ui/agents/"+agIr+"/engines")
	if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
		t.Fatalf("store failure must be non-200 E-STORE with UI envelope, got %d %s", status, body["error_code"])
	}
}
