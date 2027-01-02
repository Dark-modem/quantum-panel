package panel

// uiapi_resolved_percents_store_error_test.go — a store failure while
// resolving tunnel weight shares must surface as E-STORE, never as a
// fabricated equal share with status 200.

import "testing"

func TestUIResolvedPercentsStoreErrorNotFabricated(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, _, _ = uiSeedWorld(t, s)
	c := meshSession(t)

	origVerdicts := uiVerdictsFn
	uiVerdictsFn = func() map[string]string {
		return map[string]string{"tl-a": "healthy", "tl-b": "healthy"}
	}
	t.Cleanup(func() { uiVerdictsFn = origVerdicts })

	if _, err := s.DB().Exec("DROP TABLE weight_policies"); err != nil {
		t.Fatal(err)
	}

	for _, path := range []string{"/api/ui/tunnels", "/api/ui/topologies/1"} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
			t.Fatalf("%s: store failure must be non-200 E-STORE with UI envelope, got %d %s", path, status, body["error_code"])
		}
	}
}
