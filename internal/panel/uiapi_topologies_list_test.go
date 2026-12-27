package panel

// uiapi_topologies_list_test.go — phase-1 dashboard-skeleton list
// contract for the agents/topologies UI lists, matching the tunnels
// list: empty is 200 + [] (never null) and a store failure is the UI
// error envelope (E-STORE, non-200), never an empty list.

import (
	"encoding/json"
	"net/http"
	"testing"
)

func uiListContractRaw(t *testing.T, c *http.Client, srvURL, path string) (int, map[string]json.RawMessage) {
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

func TestUIAgentsTopologiesListEmptyState(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	for path, key := range map[string]string{
		"/api/ui/agents":     "agents",
		"/api/ui/topologies": "topologies",
	} {
		status, body := uiListContractRaw(t, c, srv.URL, path)
		if status != 200 {
			t.Fatalf("%s: status %d: %s", path, status, body[key])
		}
		if got := string(body[key]); got != "[]" {
			t.Fatalf("%s: empty state must be [], got %s", path, got)
		}
	}
}

func TestUIAgentsTopologiesListStoreError(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	// Break the store behind the handlers: list reads must fail loudly
	// with the UI envelope, not return an empty list.
	if err := meshStoreMust(t).Close(); err != nil {
		t.Fatal(err)
	}
	for _, path := range []string{"/api/ui/agents", "/api/ui/topologies"} {
		status, body := uiListContractRaw(t, c, srv.URL, path)
		if status == 200 {
			t.Fatalf("%s: store error must be non-200, got 200: %v", path, body)
		}
		if got := string(body["error_code"]); got != `"E-STORE"` {
			t.Fatalf("%s: error_code must be E-STORE, got %s", path, got)
		}
		if _, ok := body["ui"]; !ok {
			t.Fatalf("%s: missing UI error envelope: %v", path, body)
		}
	}
}
