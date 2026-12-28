package panel

// uiapi_overview_store_error_test.go — a store failure in any of the
// five overview reads must surface as E-STORE, never as zero counts
// with status 200.

import "testing"

func TestUIOverviewStoreErrorNotZero(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, _, _ = uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("DROP TABLE tunnels"); err != nil {
		t.Fatal(err)
	}

	status, body := uiListRaw(t, c, srv.URL, "/api/ui/overview")
	if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
		t.Fatalf("store failure must be non-200 E-STORE with UI envelope, got %d %s", status, body["error_code"])
	}
}
