package panel

// uiapi_agent_errors_test.go — step-3 remaining agent UI sites
// (maintenance read, engine enable/disable, public-ip): miss is 404
// E-NOTFOUND, store failure is E-STORE non-200, UI envelope both.

import (
	"strings"
	"testing"
)

func TestUIAgentSitesNotFound(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	status, body := uiDetailRaw(t, c, srv.URL, "/api/ui/agents/no-such-agent/maintenance")
	if status != 404 || string(body["error_code"]) != `"E-NOTFOUND"` {
		t.Fatalf("maintenance: %d %s", status, body["error_code"])
	}
	for _, tc := range []struct {
		method, path string
		body         map[string]any
	}{
		{"POST", "/api/ui/agents/no-such-agent/engines/ctunnel/enable", map[string]any{}},
		{"POST", "/api/ui/agents/no-such-agent/engines/ctunnel/disable", map[string]any{}},
		{"POST", "/api/ui/agents/no-such-agent/public-ip", map[string]any{"public_ip": ""}},
	} {
		r, raw := meshPutRaw(t, c, srv, tc.method, tc.path, tc.body)
		if r.StatusCode != 404 || !strings.Contains(raw, `"E-NOTFOUND"`) || !strings.Contains(raw, `"ui"`) {
			t.Fatalf("%s: %d %s", tc.path, r.StatusCode, raw)
		}
	}
}

func TestUIAgentSitesStoreError(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	if err := meshStoreMust(t).Close(); err != nil {
		t.Fatal(err)
	}
	status, body := uiDetailRaw(t, c, srv.URL, "/api/ui/agents/no-such-agent/maintenance")
	if status == 404 || status == 200 || string(body["error_code"]) != `"E-STORE"` {
		t.Fatalf("maintenance store: %d %s", status, body["error_code"])
	}
	for _, tc := range []struct {
		method, path string
		body         map[string]any
	}{
		{"POST", "/api/ui/agents/no-such-agent/engines/ctunnel/enable", map[string]any{}},
		{"POST", "/api/ui/agents/no-such-agent/engines/ctunnel/disable", map[string]any{}},
		{"POST", "/api/ui/agents/no-such-agent/public-ip", map[string]any{"public_ip": ""}},
	} {
		r, raw := meshPutRaw(t, c, srv, tc.method, tc.path, tc.body)
		if r.StatusCode == 404 || r.StatusCode == 200 || !strings.Contains(raw, `"E-STORE"`) {
			t.Fatalf("%s store: %d %s", tc.path, r.StatusCode, raw)
		}
	}
}
