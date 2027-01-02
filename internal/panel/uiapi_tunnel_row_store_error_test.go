package panel

// uiapi_tunnel_row_store_error_test.go — a store failure while
// building a tunnel row must surface as E-STORE, never as a row
// claiming zero traffic with status 200.

import "testing"

func TestUITunnelRowStoreErrorNotZero(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, _, _ = uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("DROP TABLE traffic_samples"); err != nil {
		t.Fatal(err)
	}

	for _, path := range []string{"/api/ui/tunnels", "/api/ui/topologies/1"} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
			t.Fatalf("%s: store failure must be non-200 E-STORE with UI envelope, got %d %s", path, status, body["error_code"])
		}
	}
}
