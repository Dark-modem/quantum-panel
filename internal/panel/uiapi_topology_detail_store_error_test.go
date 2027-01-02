package panel

// uiapi_topology_detail_store_error_test.go — a store failure while
// reading topology members must surface as E-STORE, never as a
// topology detail with empty members and status 200.

import (
	"fmt"
	"testing"
)

func TestUITopologyDetailStoreErrorNotEmpty(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	c := meshSession(t)

	topos, err := s.ListTopologies()
	if err != nil || len(topos) != 1 {
		t.Fatalf("seeded topologies: %v %v", topos, err)
	}
	if _, err := s.DB().Exec("DROP TABLE topology_members"); err != nil {
		t.Fatal(err)
	}

	status, body := uiListRaw(t, c, srv.URL, fmt.Sprintf("/api/ui/topologies/%d", topos[0].ID))
	if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
		t.Fatalf("store failure must be non-200 E-STORE with UI envelope, got %d %s", status, body["error_code"])
	}
}
