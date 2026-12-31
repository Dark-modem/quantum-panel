package panel

// mesh_create_repeat_test.go — repeated write requests on the mesh/UI
// create paths (idempotency audit, TW-BACKEND1-83). There is no
// Idempotency-Key mechanism in the panel; creates converge by natural
// key instead. A retried create with the same body must land on the
// same row, a same-name create that tries to change the record's
// identity (server role / datacenter kind — fields the PATCH paths
// cannot change) must conflict instead of silently flipping the row,
// a case/whitespace variant of an existing name must not mint a
// duplicate, and a nameless create must not converge on one shared row.

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func meshCreateRepeatPost(t *testing.T, c *http.Client, srv *httptest.Server, path string, body map[string]any) (int, map[string]any) {
	t.Helper()
	b, err := json.Marshal(body)
	if err != nil {
		t.Fatal(err)
	}
	req, err := http.NewRequest(http.MethodPost, srv.URL+path, bytes.NewReader(b))
	if err != nil {
		t.Fatal(err)
	}
	req.Header.Set("Content-Type", "application/json")
	resp, err := c.Do(req)
	if err != nil {
		t.Fatalf("POST %s: %v", path, err)
	}
	defer resp.Body.Close()
	var out map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
		t.Fatalf("POST %s: decode: %v", path, err)
	}
	return resp.StatusCode, out
}

func TestMeshCreateRepeatConvergesAndConflictsOnIdentityChange(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	s, err := MeshStore()
	if err != nil {
		t.Fatal(err)
	}

	// Datacenter: same body twice converges on one row.
	status, first := meshCreateRepeatPost(t, c, srv, "/api/mesh/datacenters",
		map[string]any{"name": "Repeat DC", "kind": "iran"})
	if status != http.StatusOK {
		t.Fatalf("dc create: HTTP %d: %v", status, first)
	}
	status, again := meshCreateRepeatPost(t, c, srv, "/api/mesh/datacenters",
		map[string]any{"name": "Repeat DC", "kind": "iran"})
	if status != http.StatusOK || again["id"] != first["id"] {
		t.Fatalf("dc repeat: HTTP %d: %v, want same id as %v", status, again, first)
	}
	// Same name, other kind: conflict, and the stored kind is untouched.
	status, conflict := meshCreateRepeatPost(t, c, srv, "/api/mesh/datacenters",
		map[string]any{"name": "Repeat DC", "kind": "foreign"})
	if status != http.StatusConflict || conflict["error_code"] != "E-IN-05" {
		t.Fatalf("dc kind flip: HTTP %d: %v, want 409 E-IN-05", status, conflict)
	}
	dcs, err := s.ListDatacenters()
	if err != nil {
		t.Fatal(err)
	}
	if len(dcs) != 1 || dcs[0].Kind != "iran" {
		t.Fatalf("datacenters after repeat creates: %+v, want one iran row", dcs)
	}
	// Case/whitespace variant of the name: no duplicate row.
	status, variant := meshCreateRepeatPost(t, c, srv, "/api/mesh/datacenters",
		map[string]any{"name": "repeat  dc", "kind": "iran"})
	if status != http.StatusConflict || variant["error_code"] != "E-IN-05" {
		t.Fatalf("dc name variant: HTTP %d: %v, want 409 E-IN-05", status, variant)
	}
	// Nameless create: rejected, never a shared empty-name row.
	status, empty := meshCreateRepeatPost(t, c, srv, "/api/mesh/datacenters",
		map[string]any{"name": "  ", "kind": "iran"})
	if status != http.StatusBadRequest || empty["error_code"] != "E-IN-06" {
		t.Fatalf("dc empty name: HTTP %d: %v, want 400 E-IN-06", status, empty)
	}

	// Server (UI alias of the same handler): same body twice converges.
	status, first = meshCreateRepeatPost(t, c, srv, "/api/ui/servers",
		map[string]any{"name": "repeat-srv", "role": "iran", "address": "192.0.2.1"})
	if status != http.StatusOK {
		t.Fatalf("server create: HTTP %d: %v", status, first)
	}
	status, again = meshCreateRepeatPost(t, c, srv, "/api/ui/servers",
		map[string]any{"name": "repeat-srv", "role": "iran", "address": "192.0.2.1"})
	if status != http.StatusOK || again["id"] != first["id"] {
		t.Fatalf("server repeat: HTTP %d: %v, want same id as %v", status, again, first)
	}
	// Same name, other role: conflict; role and address stay as created.
	status, conflict = meshCreateRepeatPost(t, c, srv, "/api/ui/servers",
		map[string]any{"name": "repeat-srv", "role": "foreign", "address": "192.0.2.2"})
	if status != http.StatusConflict || conflict["error_code"] != "E-IN-05" {
		t.Fatalf("server role flip: HTTP %d: %v, want 409 E-IN-05", status, conflict)
	}
	servers, err := s.ListServers()
	if err != nil {
		t.Fatal(err)
	}
	if len(servers) != 1 || servers[0].Role != "iran" || servers[0].Address != "192.0.2.1" {
		t.Fatalf("servers after repeat creates: %+v, want one iran row at 192.0.2.1", servers)
	}
	// Case variant of the name: no duplicate row.
	status, variant = meshCreateRepeatPost(t, c, srv, "/api/ui/servers",
		map[string]any{"name": "Repeat-Srv", "role": "iran"})
	if status != http.StatusConflict || variant["error_code"] != "E-IN-05" {
		t.Fatalf("server name variant: HTTP %d: %v, want 409 E-IN-05", status, variant)
	}
	// Nameless create: rejected.
	status, empty = meshCreateRepeatPost(t, c, srv, "/api/ui/servers",
		map[string]any{"name": "", "role": "iran"})
	if status != http.StatusBadRequest || empty["error_code"] != "E-IN-06" {
		t.Fatalf("server empty name: HTTP %d: %v, want 400 E-IN-06", status, empty)
	}
}
