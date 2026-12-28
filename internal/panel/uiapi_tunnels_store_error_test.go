package panel

// uiapi_tunnels_store_error_test.go — a store failure while listing
// tunnels must surface as E-STORE, never as an empty list / a
// topology without tunnels with status 200 (mustListTunnels used to
// swallow the ListTunnels error on both read paths).

import (
	"fmt"
	"testing"
)

func TestUITunnelsStoreErrorNotEmpty(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	c := meshSession(t)

	topos, err := s.ListTopologies()
	if err != nil || len(topos) != 1 {
		t.Fatalf("seeded topologies: %v %v", topos, err)
	}
	if _, err := s.DB().Exec("DROP TABLE tunnels"); err != nil {
		t.Fatal(err)
	}

	for _, path := range []string{
		"/api/ui/tunnels",
		fmt.Sprintf("/api/ui/topologies/%d", topos[0].ID),
	} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
			t.Fatalf("%s: store failure must be non-200 E-STORE with UI envelope, got %d %s", path, status, body["error_code"])
		}
	}
}
