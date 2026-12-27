package panel

// uiapi_detail_errors_test.go — UI detail reads (agent/topology/tunnel):
// a genuine miss is 404 E-NOTFOUND with the UI envelope; a broken store
// is E-STORE non-200, never disguised as not-found.

import (
	"encoding/json"
	"net/http"
	"testing"
)

func uiDetailRaw(t *testing.T, c *http.Client, srvURL, path string) (int, map[string]json.RawMessage) {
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

var uiDetailPaths = []string{
	"/api/ui/agents/no-such-agent",
	"/api/ui/topologies/999999",
	"/api/ui/tunnels/no-such-tunnel",
}

func TestUIDetailNotFound(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	for _, path := range uiDetailPaths {
		status, body := uiDetailRaw(t, c, srv.URL, path)
		if status != 404 {
			t.Fatalf("%s: status %d, want 404: %v", path, status, body)
		}
		if got := string(body["error_code"]); got != `"E-NOTFOUND"` {
			t.Fatalf("%s: error_code %s, want E-NOTFOUND", path, got)
		}
		if _, ok := body["ui"]; !ok {
			t.Fatalf("%s: missing UI error envelope: %v", path, body)
		}
	}
}

func TestUIDetailStoreError(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	if err := meshStoreMust(t).Close(); err != nil {
		t.Fatal(err)
	}
	for _, path := range uiDetailPaths {
		status, body := uiDetailRaw(t, c, srv.URL, path)
		if status == 404 || status == 200 {
			t.Fatalf("%s: store error must be non-200/non-404, got %d: %v", path, status, body)
		}
		if got := string(body["error_code"]); got != `"E-STORE"` {
			t.Fatalf("%s: error_code %s, want E-STORE", path, got)
		}
		if _, ok := body["ui"]; !ok {
			t.Fatalf("%s: missing UI error envelope: %v", path, body)
		}
	}
}
