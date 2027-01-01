package panel

// mesh_body_limits_test.go — TW-BACKEND1-81: oversized, truncated and
// cut-off request bodies on the mesh/UI agent-topology-tunnel write paths
// must return ONE controlled error envelope. Regression: three mesh
// handlers combined `!meshReadBody(...) || field == nil` in one condition,
// so a body-read failure (over meshMaxBody, truncated JSON, stream cut
// mid-body as with a Content-Length larger than the bytes sent) wrote the
// meshReadBody error AND a second E-IN-02 object concatenated after it.
// The UI tunnel-weight handler also had no local body cap, unlike its
// 4 KiB-capped siblings (public-ip, rename, topology member).

import (
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"strconv"
	"strings"
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

// cutBodyReader yields its bytes once, then fails the way a connection cut
// mid-body (or a Content-Length larger than the actual body) surfaces to
// the handler: io.ErrUnexpectedEOF instead of a clean EOF.
type cutBodyReader struct {
	data string
	done bool
}

func (c *cutBodyReader) Read(p []byte) (int, error) {
	if c.done {
		return 0, io.ErrUnexpectedEOF
	}
	c.done = true
	return copy(p, c.data), nil
}

// assertSingleErrorEnvelope fails unless rec holds exactly one JSON object
// (no concatenated second envelope) with the wanted status and error_code.
func assertSingleErrorEnvelope(t *testing.T, rec *httptest.ResponseRecorder, wantStatus int, wantCode string) {
	t.Helper()
	if rec.Code != wantStatus {
		t.Fatalf("status = %d, want %d; body=%s", rec.Code, wantStatus, rec.Body.String())
	}
	dec := json.NewDecoder(rec.Body)
	var v map[string]any
	if err := dec.Decode(&v); err != nil {
		t.Fatalf("response is not one JSON object: %v", err)
	}
	if v["error_code"] != wantCode {
		t.Fatalf("error_code = %v, want %s", v["error_code"], wantCode)
	}
	var extra any
	if err := dec.Decode(&extra); err != io.EOF {
		t.Fatalf("second JSON value after the error envelope (err=%v): double-written response", err)
	}
}

func TestMeshBodyFailuresWriteSingleEnvelope(t *testing.T) {
	withTempConfig(t)
	s := withMeshStore(t)
	topo, err := s.UpsertTopology(store.Topology{Name: "body-limits", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}

	oversized := `{"weight":1,"pad":"` + strings.Repeat("x", meshMaxBody) + `"}`
	handlers := []struct {
		name    string
		method  string
		path    string
		handler http.HandlerFunc
	}{
		{"weight set", http.MethodPost, "/api/mesh/topologies/" + strconv.FormatInt(topo, 10) + "/weights", handleMeshWeightSet},
		{"datacenter patch", http.MethodPatch, "/api/mesh/datacenters/1", handleMeshDCPatch},
		{"pasarguard patch", http.MethodPatch, "/api/mesh/pasarguard/1", handleMeshPGPatch},
	}
	for _, h := range handlers {
		t.Run(h.name+"/oversized", func(t *testing.T) {
			req := httptest.NewRequest(h.method, h.path, strings.NewReader(oversized))
			req.SetPathValue("id", "1")
			rec := httptest.NewRecorder()
			h.handler(rec, req)
			assertSingleErrorEnvelope(t, rec, http.StatusBadRequest, "E-IN-01")
		})
		t.Run(h.name+"/truncated json", func(t *testing.T) {
			req := httptest.NewRequest(h.method, h.path, strings.NewReader(`{"weight":`))
			req.SetPathValue("id", "1")
			rec := httptest.NewRecorder()
			h.handler(rec, req)
			assertSingleErrorEnvelope(t, rec, http.StatusBadRequest, "E-IN-03")
		})
		t.Run(h.name+"/cut mid-body", func(t *testing.T) {
			req := httptest.NewRequest(h.method, h.path, nil)
			req.Body = io.NopCloser(&cutBodyReader{data: `{"weight":1`})
			req.SetPathValue("id", "1")
			rec := httptest.NewRecorder()
			h.handler(rec, req)
			assertSingleErrorEnvelope(t, rec, http.StatusBadRequest, "E-IN-01")
		})
		t.Run(h.name+"/missing field still E-IN-02", func(t *testing.T) {
			req := httptest.NewRequest(h.method, h.path, strings.NewReader(`{}`))
			req.SetPathValue("id", "1")
			rec := httptest.NewRecorder()
			h.handler(rec, req)
			assertSingleErrorEnvelope(t, rec, http.StatusBadRequest, "E-IN-02")
		})
	}

	// A valid weight body still succeeds after the split.
	req := httptest.NewRequest(http.MethodPost,
		"/api/mesh/topologies/"+strconv.FormatInt(topo, 10)+"/weights",
		strings.NewReader(`{"weight":7}`))
	req.SetPathValue("id", strconv.FormatInt(topo, 10))
	rec := httptest.NewRecorder()
	handleMeshWeightSet(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("valid weight set status = %d, body=%s", rec.Code, rec.Body.String())
	}
}

func TestUITunnelWeightBodyCapAndTruncation(t *testing.T) {
	withTempConfig(t)
	s := withMeshStore(t)
	topo, err := s.UpsertTopology(store.Topology{Name: "ui-weight", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	local, err := s.UpsertServer(store.Server{Name: "ui-wl", Role: "iran"})
	if err != nil {
		t.Fatal(err)
	}
	remote, err := s.UpsertServer(store.Server{Name: "ui-wf", Role: "foreign"})
	if err != nil {
		t.Fatal(err)
	}
	if _, err := s.UpsertTunnel(store.Tunnel{TunnelKey: "ui-wk", TopologyID: topo,
		LocalServerID: local, RemoteServerID: remote, Enabled: true}); err != nil {
		t.Fatal(err)
	}
	path := "/api/ui/topologies/" + strconv.FormatInt(topo, 10) + "/tunnels/ui-wk/weight"

	// Over the 4 KiB sibling cap: previously decoded and applied.
	oversized := `{"weight":5,"pad":"` + strings.Repeat("x", 8<<10) + `"}`
	req := httptest.NewRequest(http.MethodPost, path, strings.NewReader(oversized))
	req.SetPathValue("id", strconv.FormatInt(topo, 10))
	req.SetPathValue("key", "ui-wk")
	rec := httptest.NewRecorder()
	handleUITunnelWeight(rec, req)
	assertSingleErrorEnvelope(t, rec, http.StatusBadRequest, "E-VALIDATION")

	// Truncated JSON: one controlled E-VALIDATION envelope.
	req = httptest.NewRequest(http.MethodPost, path, strings.NewReader(`{"weight":`))
	req.SetPathValue("id", strconv.FormatInt(topo, 10))
	req.SetPathValue("key", "ui-wk")
	rec = httptest.NewRecorder()
	handleUITunnelWeight(rec, req)
	assertSingleErrorEnvelope(t, rec, http.StatusBadRequest, "E-VALIDATION")
}

// Backend Developer #1 (TW-BACKEND1-102): a syntactically valid body
// without weight, and one with a non-numeric weight, must each return
// exactly one E-VALIDATION envelope from the UI tunnel-weight handler.
func TestUITunnelWeightMissingOrBadWeightSingleEnvelope(t *testing.T) {
	withTempConfig(t)
	s := withMeshStore(t)
	topo, err := s.UpsertTopology(store.Topology{Name: "ui-weight-bad", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	local, err := s.UpsertServer(store.Server{Name: "ui-wbl", Role: "iran"})
	if err != nil {
		t.Fatal(err)
	}
	remote, err := s.UpsertServer(store.Server{Name: "ui-wbf", Role: "foreign"})
	if err != nil {
		t.Fatal(err)
	}
	if _, err := s.UpsertTunnel(store.Tunnel{TunnelKey: "ui-wk", TopologyID: topo,
		LocalServerID: local, RemoteServerID: remote, Enabled: true}); err != nil {
		t.Fatal(err)
	}
	path := "/api/ui/topologies/" + strconv.FormatInt(topo, 10) + "/tunnels/ui-wk/weight"
	for _, body := range []string{`{}`, `{"weight":"heavy"}`, ``} {
		req := httptest.NewRequest(http.MethodPost, path, strings.NewReader(body))
		req.SetPathValue("id", strconv.FormatInt(topo, 10))
		req.SetPathValue("key", "ui-wk")
		rec := httptest.NewRecorder()
		handleUITunnelWeight(rec, req)
		assertSingleErrorEnvelope(t, rec, http.StatusBadRequest, "E-VALIDATION")
	}
}
