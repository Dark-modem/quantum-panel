package panel

// guards_dependencies_store_error_test.go — a store failure while
// building a dependency report must surface as E-STORE, never as a
// report with no dependants plus a delete confirmation token.

import (
	"fmt"
	"testing"
)

func TestGuardsDependenciesStoreErrorNotEmpty(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, _ := uiSeedWorld(t, s)
	c := meshSession(t)

	topos, err := s.ListTopologies()
	if err != nil || len(topos) != 1 {
		t.Fatalf("seeded topologies: %v %v", topos, err)
	}
	if _, err := s.DB().Exec("DROP TABLE tunnels"); err != nil {
		t.Fatal(err)
	}

	for _, path := range []string{
		fmt.Sprintf("/api/ui/topologies/%d/dependencies", topos[0].ID),
		"/api/ui/agents/" + agIr + "/dependencies",
	} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
			t.Fatalf("%s: store failure must be non-200 E-STORE with UI envelope, got %d %s", path, status, body["error_code"])
		}
		if body["confirm_token"] != nil {
			t.Fatalf("%s: no confirmation token may be minted on store failure", path)
		}
	}
}
