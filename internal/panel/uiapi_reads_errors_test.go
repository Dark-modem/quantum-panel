package panel

// uiapi_reads_errors_test.go — step-2 UI reads (dependencies, agent
// topologies/engines, topology membership): miss is 404 E-NOTFOUND,
// store failure is E-STORE non-200, both with the UI envelope.

import (
	"encoding/json"
	"strings"
	"testing"
)

var uiReadPaths = []string{
	"/api/ui/topologies/999999/dependencies",
	"/api/ui/tunnels/no-such-tunnel/dependencies",
	"/api/ui/agents/no-such-agent/dependencies",
	"/api/ui/agents/no-such-agent/topologies",
	"/api/ui/agents/no-such-agent/engines",
}

func TestUIReadsNotFound(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	for _, path := range uiReadPaths {
		status, body := uiDetailRaw(t, c, srv.URL, path)
		if status != 404 || string(body["error_code"]) != `"E-NOTFOUND"` {
			t.Fatalf("%s: %d %s, want 404 E-NOTFOUND", path, status, body["error_code"])
		}
		if _, ok := body["ui"]; !ok {
			t.Fatalf("%s: missing UI envelope", path)
		}
	}
	// Membership remove of an unknown topology: 404 UI envelope.
	r, raw := meshPutRaw(t, c, srv, "POST", "/api/ui/topologies/missing/members/remove",
		map[string]any{"agent_id": "no-such-agent"})
	if r.StatusCode != 404 || !strings.Contains(raw, `"E-NOTFOUND"`) || !strings.Contains(raw, `"ui"`) {
		t.Fatalf("member remove unknown: %d %s", r.StatusCode, raw)
	}
}

func TestUIReadsStoreError(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	if err := meshStoreMust(t).Close(); err != nil {
		t.Fatal(err)
	}
	for _, path := range uiReadPaths {
		status, body := uiDetailRaw(t, c, srv.URL, path)
		if status == 404 || status == 200 || string(body["error_code"]) != `"E-STORE"` {
			t.Fatalf("%s: %d %s, want non-200 E-STORE", path, status, body["error_code"])
		}
		if _, ok := body["ui"]; !ok {
			t.Fatalf("%s: missing UI envelope", path)
		}
	}
	r, raw := meshPutRaw(t, c, srv, "POST", "/api/ui/topologies/main/members/add",
		map[string]any{"agent_id": "some-agent"})
	var m map[string]json.RawMessage
	_ = json.Unmarshal([]byte(raw), &m)
	if r.StatusCode == 404 || r.StatusCode == 200 || string(m["error_code"]) != `"E-STORE"` {
		t.Fatalf("member add store error: %d %s", r.StatusCode, raw)
	}
}
