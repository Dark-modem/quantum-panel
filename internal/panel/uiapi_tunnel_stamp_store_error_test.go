package panel

// uiapi_tunnel_stamp_store_error_test.go — a store failure while
// stamping tunnel endpoint refs must surface as E-STORE, never as
// endpoints with no server/datacenter and status 200.

import "testing"

func TestUITunnelStampStoreErrorNotNil(t *testing.T) {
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

	status, body := uiListRaw(t, c, srv.URL, "/api/ui/tunnels/tl-a")
	if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
		t.Fatalf("store failure must be non-200 E-STORE with UI envelope, got %d %s", status, body["error_code"])
	}
}
