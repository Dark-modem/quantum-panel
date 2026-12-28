package panel

// uiapi_topology_ports_store_error_test.go — a store failure while
// reading member servers must surface as E-STORE, never as a ports
// view with the member silently skipped and status 200. Only a
// genuinely deleted server (ErrNotFound) is skipped.

import (
	"fmt"
	"testing"
)

func TestUITopologyPortsStoreErrorNotSkipped(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	topoID, _, _, _ := uiSeedWorld(t, s)
	c := meshSession(t)

	if _, err := s.DB().Exec("PRAGMA foreign_keys=OFF"); err != nil {
		t.Fatal(err)
	}
	if _, err := s.DB().Exec("DROP TABLE servers"); err != nil {
		t.Fatal(err)
	}

	status, body := uiListRaw(t, c, srv.URL, fmt.Sprintf("/api/ui/topologies/%d/ports", topoID))
	if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
		t.Fatalf("store failure must be non-200 E-STORE with UI envelope, got %d %s", status, body["error_code"])
	}
}
