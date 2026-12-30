package panel

// uiapi_pagination_test.go — TW-BACKEND1-44: opt-in pagination and
// exact-match filters on the UI agent/topology/tunnel lists. Before
// this, limit/offset/filter parameters were silently ignored and the
// full unbounded list returned 200; malformed parameters must now be
// a 400 E-VALIDATION, and the parameter-free response is unchanged.

import (
	"fmt"
	"testing"
)

func TestUIListPaginationAndFilters(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	c := meshSession(t)

	// Parameter-free: full list, no pagination metadata (additive only).
	plain := meshGetMap(t, c, srv, "/api/ui/tunnels")
	if got := len(plain["tunnels"].([]any)); got != 2 {
		t.Fatalf("plain tunnels: %d", got)
	}
	if _, ok := plain["total"]; ok {
		t.Fatalf("plain response must not gain total: %v", plain)
	}

	// Pages are disjoint and together cover the list; total is the
	// pre-pagination count.
	seen := map[string]bool{}
	for _, offset := range []int{0, 1} {
		body := meshGetMap(t, c, srv, fmt.Sprintf("/api/ui/tunnels?limit=1&offset=%d", offset))
		rows := body["tunnels"].([]any)
		if len(rows) != 1 || body["total"].(float64) != 2 ||
			body["limit"].(float64) != 1 || body["offset"].(float64) != float64(offset) {
			t.Fatalf("page offset=%d: %v", offset, body)
		}
		seen[rows[0].(map[string]any)["tunnel_key"].(string)] = true
	}
	if !seen["tl-a"] || !seen["tl-b"] {
		t.Fatalf("pages must cover both tunnels: %v", seen)
	}

	// Offset past the end: empty page, still [] with the real total.
	body := meshGetMap(t, c, srv, "/api/ui/tunnels?limit=10&offset=99")
	if got := len(body["tunnels"].([]any)); got != 0 || body["total"].(float64) != 2 {
		t.Fatalf("offset past end: %v", body)
	}

	// Tunnel filter by topology_id: matching id keeps both rows, an
	// unknown id is an honest empty list with total 0.
	topos := meshGetMap(t, c, srv, "/api/ui/topologies")["topologies"].([]any)
	topoID := int64(topos[0].(map[string]any)["id"].(float64))
	body = meshGetMap(t, c, srv, fmt.Sprintf("/api/ui/tunnels?topology_id=%d", topoID))
	if got := len(body["tunnels"].([]any)); got != 2 || body["total"].(float64) != 2 {
		t.Fatalf("topology_id match: %v", body)
	}
	body = meshGetMap(t, c, srv, "/api/ui/tunnels?topology_id=999999")
	if got := len(body["tunnels"].([]any)); got != 0 || body["total"].(float64) != 0 {
		t.Fatalf("topology_id miss: %v", body)
	}

	// Topology enabled filter.
	body = meshGetMap(t, c, srv, "/api/ui/topologies?enabled=true")
	if got := len(body["topologies"].([]any)); got != 1 || body["total"].(float64) != 1 {
		t.Fatalf("enabled=true: %v", body)
	}
	body = meshGetMap(t, c, srv, "/api/ui/topologies?enabled=false&limit=10")
	if got := len(body["topologies"].([]any)); got != 0 || body["total"].(float64) != 0 {
		t.Fatalf("enabled=false: %v", body)
	}

	// Agent status filter: every returned row carries the requested
	// status and total matches that status in the unfiltered list.
	agents := meshGetMap(t, c, srv, "/api/ui/agents")["agents"].([]any)
	if len(agents) != 2 {
		t.Fatalf("agents: %v", agents)
	}
	wantStatus := agents[0].(map[string]any)["status"].(string)
	wantTotal := 0
	for _, raw := range agents {
		if raw.(map[string]any)["status"].(string) == wantStatus {
			wantTotal++
		}
	}
	body = meshGetMap(t, c, srv, "/api/ui/agents?status="+wantStatus)
	rows := body["agents"].([]any)
	if len(rows) != wantTotal || body["total"].(float64) != float64(wantTotal) {
		t.Fatalf("status=%s: %v want total %d", wantStatus, body, wantTotal)
	}
	for _, raw := range rows {
		if raw.(map[string]any)["status"].(string) != wantStatus {
			t.Fatalf("status filter leaked a row: %v", raw)
		}
	}
}

func TestUIListPaginationRejectsBadParams(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	for _, path := range []string{
		"/api/ui/tunnels?limit=0",
		"/api/ui/tunnels?limit=1001",
		"/api/ui/tunnels?limit=abc",
		"/api/ui/tunnels?limit=1&limit=2",
		"/api/ui/tunnels?offset=-1",
		"/api/ui/tunnels?topology_id=abc",
		"/api/ui/tunnels?topology_id=0",
		"/api/ui/topologies?enabled=yes",
		"/api/ui/agents?status=bogus",
		"/api/ui/agents?status=online&status=offline",
	} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status != 400 {
			t.Fatalf("%s: status %d, want 400: %v", path, status, body)
		}
		if got := string(body["error_code"]); got != `"E-VALIDATION"` {
			t.Fatalf("%s: error_code %s, want E-VALIDATION", path, got)
		}
	}
}
