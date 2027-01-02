package panel

// uiapi_tunnel_usage_store_error_test.go — a store failure while
// reading tunnel usage must surface as E-STORE, never as a detail
// view claiming zero usage with status 200.

import "testing"

func TestUITunnelUsageStoreErrorNotZero(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, _, _ = uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("DROP TABLE traffic_samples"); err != nil {
		t.Fatal(err)
	}

	status, body := uiListRaw(t, c, srv.URL, "/api/ui/tunnels/tl-a")
	if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
		t.Fatalf("store failure must be non-200 E-STORE with UI envelope, got %d %s", status, body["error_code"])
	}
}
