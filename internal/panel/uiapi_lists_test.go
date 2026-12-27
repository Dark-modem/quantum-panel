package panel

// uiapi_lists_test.go — phase-1 dashboard-skeleton list reads:
// empty state is 200 + [] (never null, never fabricated rows), and a
// seeded world lists real topologies/tunnels with honest counts.

import (
	"encoding/json"
	"net/http"
	"testing"
)

// uiListRaw GETs path and returns status + decoded body, so the empty
// state can assert on the raw JSON shape ([] vs null).
func uiListRaw(t *testing.T, c *http.Client, srvURL, path string) (int, map[string]json.RawMessage) {
	t.Helper()
	resp, err := c.Get(srvURL + path)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	var m map[string]json.RawMessage
	if err := json.NewDecoder(resp.Body).Decode(&m); err != nil {
		t.Fatalf("%s: %v", path, err)
	}
	return resp.StatusCode, m
}

func TestUITunnelsListEmptyState(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	for path, key := range map[string]string{
		"/api/ui/topologies": "topologies",
		"/api/ui/tunnels":    "tunnels",
	} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status != 200 {
			t.Fatalf("%s: status %d: %s", path, status, body[key])
		}
		if got := string(body[key]); got != "[]" {
			t.Fatalf("%s: empty state must be [], got %s", path, got)
		}
	}
}

func TestUITunnelsListSeeded(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	c := meshSession(t)

	topos := meshGetMap(t, c, srv, "/api/ui/topologies")["topologies"].([]any)
	if len(topos) != 1 {
		t.Fatalf("topologies: %v", topos)
	}
	row := topos[0].(map[string]any)
	if row["name"] != "main" || row["enabled"] != true ||
		row["tunnel_count"].(float64) != 2 {
		t.Fatalf("topology row: %v", row)
	}

	tunnels := meshGetMap(t, c, srv, "/api/ui/tunnels")["tunnels"].([]any)
	if len(tunnels) != 2 {
		t.Fatalf("tunnels: %v", tunnels)
	}
	keys := map[string]bool{}
	for _, raw := range tunnels {
		tr := raw.(map[string]any)
		keys[tr["tunnel_key"].(string)] = true
		topo := tr["topology"].(map[string]any)
		if topo["name"] != "main" {
			t.Fatalf("tunnel topology ref: %v", tr)
		}
		if tr["engine"] != "chisel" || tr["state"] == nil || tr["state"] == "" {
			t.Fatalf("tunnel row: %v", tr)
		}
	}
	if !keys["tl-a"] || !keys["tl-b"] {
		t.Fatalf("tunnel keys: %v", keys)
	}
}
