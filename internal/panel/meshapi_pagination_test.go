package panel

// meshapi_pagination_test.go — TW-BACKEND1-136: opt-in pagination,
// exact-match filters and deterministic sort on the mesh
// agent/topology lists, mirroring the UI contract in PR #865.
// Before this, limit/offset/filter/sort parameters were silently
// ignored on the mesh twins and the full unbounded list returned
// 200; malformed or over-cap parameters must now be 400 E-IN-06,
// and the parameter-free response is unchanged.

import (
	"fmt"
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func meshListNames(rows []any) []string {
	names := make([]string, 0, len(rows))
	for _, raw := range rows {
		names = append(names, raw.(map[string]any)["name"].(string))
	}
	return names
}

func TestMeshListPaginationFiltersSort(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	if _, err := s.UpsertTopology(store.Topology{Name: "aaa-off", Enabled: false}); err != nil {
		t.Fatal(err)
	}
	if err := s.UpsertAgent(store.Agent{ID: "agt_zz_offline", Name: "aaa-offline",
		Role: "iran", Status: "offline"}); err != nil {
		t.Fatal(err)
	}
	c := meshSession(t)

	// Parameter-free: full list in store (id) order, no pagination
	// metadata (additive only, screenshot default unchanged).
	plain := meshGetMap(t, c, srv, "/api/mesh/topologies")
	if got := meshListNames(plain["topologies"].([]any)); fmt.Sprint(got) != "[main aaa-off]" {
		t.Fatalf("plain topologies order: %v", got)
	}
	if _, ok := plain["total"]; ok {
		t.Fatalf("plain response must not gain total: %v", plain)
	}
	plainAgents := meshGetMap(t, c, srv, "/api/mesh/agents")
	if got := len(plainAgents["agents"].([]any)); got != 3 {
		t.Fatalf("plain agents: %d", got)
	}
	if _, ok := plainAgents["total"]; ok {
		t.Fatalf("plain agents must not gain total: %v", plainAgents)
	}

	// Pages are disjoint and together cover the list; total is the
	// pre-pagination count.
	seen := map[string]bool{}
	for _, offset := range []int{0, 2} {
		body := meshGetMap(t, c, srv, fmt.Sprintf("/api/mesh/agents?limit=2&offset=%d", offset))
		rows := body["agents"].([]any)
		if body["total"].(float64) != 3 || body["limit"].(float64) != 2 ||
			body["offset"].(float64) != float64(offset) {
			t.Fatalf("page offset=%d: %v", offset, body)
		}
		for _, raw := range rows {
			seen[raw.(map[string]any)["id"].(string)] = true
		}
	}
	if len(seen) != 3 {
		t.Fatalf("pages must cover all 3 agents disjointly: %v", seen)
	}

	// Offset past the end: empty page, still [] with the real total.
	body := meshGetMap(t, c, srv, "/api/mesh/agents?limit=10&offset=99")
	if got := len(body["agents"].([]any)); got != 0 || body["total"].(float64) != 3 {
		t.Fatalf("offset past end: %v", body)
	}

	// Filters: exact match on the stored status / enabled flag.
	body = meshGetMap(t, c, srv, "/api/mesh/agents?status=offline")
	if got := meshListNames(body["agents"].([]any)); fmt.Sprint(got) != "[aaa-offline]" ||
		body["total"].(float64) != 1 {
		t.Fatalf("status=offline: %v", body)
	}
	body = meshGetMap(t, c, srv, "/api/mesh/agents?status=online&limit=10")
	if got := len(body["agents"].([]any)); got != 2 || body["total"].(float64) != 2 {
		t.Fatalf("status=online: %v", body)
	}
	body = meshGetMap(t, c, srv, "/api/mesh/topologies?enabled=false")
	if got := meshListNames(body["topologies"].([]any)); fmt.Sprint(got) != "[aaa-off]" ||
		body["total"].(float64) != 1 {
		t.Fatalf("enabled=false: %v", body)
	}

	// Sort: deterministic name order (id tie-break), both directions.
	body = meshGetMap(t, c, srv, "/api/mesh/agents?sort=name")
	if got := meshListNames(body["agents"].([]any)); fmt.Sprint(got) != "[aaa-offline fra-1 teh-1]" {
		t.Fatalf("agents sort=name: %v", got)
	}
	body = meshGetMap(t, c, srv, "/api/mesh/topologies?sort=-name")
	if got := meshListNames(body["topologies"].([]any)); fmt.Sprint(got) != "[main aaa-off]" {
		t.Fatalf("topologies sort=-name: %v", got)
	}
	body = meshGetMap(t, c, srv, "/api/mesh/topologies?sort=name&limit=1")
	if got := meshListNames(body["topologies"].([]any)); fmt.Sprint(got) != "[aaa-off]" ||
		body["total"].(float64) != 2 {
		t.Fatalf("topologies sort=name&limit=1: %v", body)
	}
}

func TestMeshListPaginationRejectsBadParams(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	for _, path := range []string{
		"/api/mesh/agents?limit=0",
		"/api/mesh/agents?limit=1001",
		"/api/mesh/agents?limit=abc",
		"/api/mesh/agents?limit=1&limit=2",
		"/api/mesh/agents?offset=-1",
		"/api/mesh/agents?status=bogus",
		"/api/mesh/agents?status=online&status=offline",
		"/api/mesh/agents?sort=bogus",
		"/api/mesh/topologies?limit=1001",
		"/api/mesh/topologies?enabled=yes",
		"/api/mesh/topologies?sort=name&sort=id",
	} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status != 400 {
			t.Fatalf("%s: status %d, want 400: %v", path, status, body)
		}
		if got := string(body["error_code"]); got != `"E-IN-06"` {
			t.Fatalf("%s: error_code %s, want E-IN-06", path, got)
		}
	}
}
