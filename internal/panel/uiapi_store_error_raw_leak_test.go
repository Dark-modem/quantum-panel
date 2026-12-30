package panel

// uiapi_store_error_raw_leak_test.go — TW-BACKEND1-30 audit regression:
// the UI data-state contract (empty [] / loaded / error envelope) must
// not leak raw store/driver text on the error path. The mesh surface
// already masks sqlite internals (L1, meshSafeDetail/meshStoreOr503);
// the /api/ui envelope passed err.Error() straight into details.raw,
// and the traffic totals block returned it as {"error": ...}.

import (
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func TestUIAgentsListStoreErrorDoesNotLeakRawStoreText(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	c := meshSession(t)
	if _, err := s.DB().Exec("DROP TABLE agents"); err != nil {
		t.Fatal(err)
	}
	resp, err := c.Get(srv.URL + "/api/ui/agents")
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	if resp.StatusCode != 500 || !strings.Contains(string(body), `"E-STORE"`) {
		t.Fatalf("store failure must be 500 E-STORE, got %d %s", resp.StatusCode, body)
	}
	// ("SQLite" itself is in the catalog's likely_cause text; the leak
	// needle is the raw driver/table text.)
	for _, leak := range []string{"no such table", "sql logic error"} {
		if strings.Contains(strings.ToLower(string(body)), leak) {
			t.Fatalf("raw store text %q leaked to the UI client: %s", leak, body)
		}
	}
}

func TestUIErrWriteStoreErrorMasksRawDetail(t *testing.T) {
	rec := httptest.NewRecorder()
	req := httptest.NewRequest("GET", "/api/ui/overview", nil)
	uiErrWrite(rec, req, "E-STORE", map[string]any{"op": "open"},
		"open store: unable to open database file: /srv/panel/quantum.db")
	body := rec.Body.String()
	if rec.Code != 500 || !strings.Contains(body, `"E-STORE"`) {
		t.Fatalf("status/code: %d %s", rec.Code, body)
	}
	for _, leak := range []string{"unable to open database file", "/srv/panel", "open store:"} {
		if strings.Contains(body, leak) {
			t.Fatalf("raw store-open text %q leaked: %s", leak, body)
		}
	}
	if !strings.Contains(body, "store operation failed") {
		t.Fatalf("masked detail missing: %s", body)
	}
	// Non-store codes keep their agent-provided raw reason (redacted).
	rec2 := httptest.NewRecorder()
	uiErrWrite(rec2, req, "E-AGENT-OFFLINE", map[string]any{"agent": "ag-1"}, "dial tcp: connection refused")
	if !strings.Contains(rec2.Body.String(), "connection refused") {
		t.Fatalf("non-store raw reason must survive: %s", rec2.Body.String())
	}
}

func TestUITrafficTotalsStoreErrorDoesNotLeakRawStoreText(t *testing.T) {
	uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	for _, tbl := range []string{"traffic_hourly", "traffic_samples"} {
		if _, err := s.DB().Exec("DROP TABLE " + tbl); err != nil {
			t.Fatal(err)
		}
	}
	h := uiStoreHandle{s}
	totals := h.uiTrafficTotals([]int64{1}, time.Now().Unix())
	raw, err := json.Marshal(totals)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(raw), `"error"`) {
		t.Fatalf("traffic store failure must surface an error block: %s", raw)
	}
	for _, leak := range []string{"no such table", "sqlite"} {
		if strings.Contains(strings.ToLower(string(raw)), leak) {
			t.Fatalf("raw store text %q leaked in traffic totals: %s", leak, raw)
		}
	}
}

func TestMeshOverviewTopologyWithoutMembersIsEmptyList(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	if _, err := s.UpsertTopology(store.Topology{Name: "empty-topo", Enabled: true}); err != nil {
		t.Fatal(err)
	}
	c := meshSession(t)
	status, body := uiListRaw(t, c, srv.URL, "/api/ui/mesh/overview")
	if status != http.StatusOK {
		t.Fatalf("status %d: %s", status, body["topologies"])
	}
	var topos []struct {
		Name    string          `json:"name"`
		Members json.RawMessage `json:"members"`
	}
	if err := json.Unmarshal(body["topologies"], &topos); err != nil {
		t.Fatal(err)
	}
	if len(topos) != 1 || topos[0].Name != "empty-topo" {
		t.Fatalf("topologies: %s", body["topologies"])
	}
	if got := string(topos[0].Members); got != "[]" {
		t.Fatalf("empty members must be [], got %s", got)
	}
}
