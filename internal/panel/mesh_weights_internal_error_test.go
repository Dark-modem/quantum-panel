package panel

// mesh_weights_internal_error_test.go — Backend Developer #1, TW-BACKEND1-52.
// Internal-error / dependency-failure audit of the topology weight APIs:
// a missing topology/server reference answered 500 E-SYS-01 with the raw
// sqlite text ("FOREIGN KEY constraint failed") in the body, the weights
// list of a missing topology answered 200 with an empty list, and
// SetWeightPolicy deleted the old policy before inserting the new one
// without a transaction, so a failed insert silently dropped the stored
// weight (partial state change behind an error response).

import (
	"fmt"
	"strings"
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func TestMeshWeightsMissingRefs404NoLeak(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	s := meshStoreMust(t)

	topoID, err := s.UpsertTopology(store.Topology{Name: "main", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	localID, err := s.UpsertServer(store.Server{Role: "iran", Name: "teh-1"})
	if err != nil {
		t.Fatal(err)
	}
	const missing = int64(999999)

	// Weights list of a missing topology: 404 E-IN-04, not 200 [].
	resp, raw := meshPutRaw(t, c, srv, "GET",
		fmt.Sprintf("/api/mesh/topologies/%d/weights", missing), nil)
	if resp.StatusCode != 404 || !strings.Contains(raw, `"E-IN-04"`) {
		t.Fatalf("weights list missing topology: want 404 E-IN-04, got %d %s", resp.StatusCode, raw)
	}

	cases := []struct {
		name string
		path string
		body map[string]any
	}{
		{"weight set missing topology",
			fmt.Sprintf("/api/mesh/topologies/%d/weights", missing),
			map[string]any{"weight": 30}},
		{"weight set missing local server",
			fmt.Sprintf("/api/mesh/topologies/%d/weights", topoID),
			map[string]any{"local_server_id": missing, "weight": 30}},
		{"weight set missing remote server",
			fmt.Sprintf("/api/mesh/topologies/%d/weights", topoID),
			map[string]any{"local_server_id": localID, "remote_server_id": missing, "weight": 30}},
	}
	for _, tc := range cases {
		resp, raw := meshPutRaw(t, c, srv, "POST", tc.path, tc.body)
		if resp.StatusCode != 404 || !strings.Contains(raw, `"E-IN-04"`) {
			t.Fatalf("%s: want 404 E-IN-04, got %d %s", tc.name, resp.StatusCode, raw)
		}
		if strings.Contains(strings.ToLower(raw), "foreign key") ||
			strings.Contains(raw, "constraint failed") {
			t.Fatalf("%s: raw sqlite error leaked: %s", tc.name, raw)
		}
	}

	// Control: a valid weight set still succeeds and is listed.
	resp, raw = meshPutRaw(t, c, srv, "POST",
		fmt.Sprintf("/api/mesh/topologies/%d/weights", topoID),
		map[string]any{"local_server_id": localID, "weight": 30})
	if resp.StatusCode != 200 {
		t.Fatalf("valid weight set: want 200, got %d %s", resp.StatusCode, raw)
	}
	resp, raw = meshPutRaw(t, c, srv, "GET",
		fmt.Sprintf("/api/mesh/topologies/%d/weights", topoID), nil)
	if resp.StatusCode != 200 || !strings.Contains(raw, `"weight":30`) {
		t.Fatalf("weights list after set: want 200 with weight 30, got %d %s", resp.StatusCode, raw)
	}
}

func TestSetWeightPolicyFailureKeepsOldPolicy(t *testing.T) {
	srv := uiServer(t)
	_ = srv
	s := meshStoreMust(t)

	topoID, err := s.UpsertTopology(store.Topology{Name: "main", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	localID, err := s.UpsertServer(store.Server{Role: "iran", Name: "teh-1"})
	if err != nil {
		t.Fatal(err)
	}
	if err := s.SetWeightPolicy(topoID, localID, 0, 0, 30); err != nil {
		t.Fatal(err)
	}

	// Simulate a dependency failure on the INSERT leg only: the DELETE of
	// the old policy must not survive it (no partial state change).
	if _, err := s.DB().Exec(`CREATE TRIGGER fail_weight_insert
		BEFORE INSERT ON weight_policies
		BEGIN SELECT RAISE(ABORT, 'forced insert failure'); END`); err != nil {
		t.Fatal(err)
	}
	if err := s.SetWeightPolicy(topoID, localID, 0, 0, 70); err == nil {
		t.Fatal("forced insert failure must surface as an error")
	}
	weights, err := s.ListWeights(topoID)
	if err != nil {
		t.Fatal(err)
	}
	if len(weights) != 1 || weights[0].Weight != 30 {
		t.Fatalf("failed weight set changed stored state: want old weight 30 kept, got %+v", weights)
	}
}

func TestMeshTopoGetStoreFailureNotPartial200(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	s := meshStoreMust(t)

	topoID, err := s.UpsertTopology(store.Topology{Name: "main", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	// A store failure on one sub-read (weights) must surface as a masked
	// mesh error, never a 200 topology claiming empty weights.
	if _, err := s.DB().Exec("DROP TABLE weight_policies"); err != nil {
		t.Fatal(err)
	}
	resp, raw := meshPutRaw(t, c, srv, "GET",
		fmt.Sprintf("/api/mesh/topologies/%d", topoID), nil)
	if resp.StatusCode != 500 || !strings.Contains(raw, `"E-SYS-01"`) {
		t.Fatalf("topology get with broken weights store: want 500 E-SYS-01, got %d %s", resp.StatusCode, raw)
	}
	if strings.Contains(raw, "no such table") {
		t.Fatalf("raw sqlite error leaked: %s", raw)
	}
}
