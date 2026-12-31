package panel

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

// TW-BACKEND1-92: body-carrying mutations on the mesh/UI agent, topology
// and tunnel APIs must declare a JSON Content-Type. Before the fix the
// header was never read, so text/plain / form-urlencoded / missing /
// wrong-charset JSON bodies were decoded and applied like well-formed
// requests. The check rides requireCSRF (every such mutation already
// passes through it), after the CSRF token validates.
func TestJSONContentTypeEnforcedOnMeshAndUIWrites(t *testing.T) {
	const sessionTok = "content-type-test-session"
	run := func(method, path, body string, contentTypes ...string) (*httptest.ResponseRecorder, bool) {
		called := false
		wrapped := requireCSRF(func(w http.ResponseWriter, r *http.Request) {
			called = true
			writeJSON(w, map[string]any{"ok": true})
		})
		var req *http.Request
		if body == "" {
			req = httptest.NewRequest(method, path, nil)
		} else {
			req = httptest.NewRequest(method, path, strings.NewReader(body))
		}
		req.AddCookie(&http.Cookie{Name: "gre_session", Value: sessionTok})
		req.Header.Set("X-CSRF-Token", GenerateCSRFToken(sessionTok))
		for _, ct := range contentTypes {
			req.Header.Add("Content-Type", ct)
		}
		rec := httptest.NewRecorder()
		wrapped(rec, req)
		return rec, called
	}

	reject := []struct {
		name, method, path string
		contentTypes       []string
	}{
		{"mesh tunnel create as text/plain", "POST", "/api/mesh/tunnels", []string{"text/plain"}},
		{"ui agent rename without header", "POST", "/api/ui/agents/agt_1/rename", nil},
		{"mesh topology patch wrong charset", "PATCH", "/api/mesh/topologies/1", []string{"application/json; charset=iso-8859-1"}},
		{"ui tunnel weight as form", "POST", "/api/ui/topologies/1/tunnels/k/weight", []string{"application/x-www-form-urlencoded"}},
		{"mesh agent link malformed header", "POST", "/secret-base/api/mesh/agents/agt_1/link", []string{"application/json; charset"}},
		{"duplicate headers", "POST", "/api/mesh/servers", []string{"application/json", "text/plain"}},
	}
	for _, tc := range reject {
		rec, called := run(tc.method, tc.path, `{"name":"x"}`, tc.contentTypes...)
		if called {
			t.Errorf("%s: handler ran despite bad Content-Type", tc.name)
		}
		if rec.Code != http.StatusUnsupportedMediaType {
			t.Errorf("%s: status = %d, want 415; body %s", tc.name, rec.Code, rec.Body)
		}
		if ct := rec.Header().Get("Content-Type"); ct != "application/json" {
			t.Errorf("%s: error Content-Type = %q, want application/json", tc.name, ct)
		}
		if !strings.Contains(rec.Body.String(), `"E-IN-08"`) {
			t.Errorf("%s: error body lacks E-IN-08: %s", tc.name, rec.Body)
		}
	}

	// The offending header value is never echoed into the error.
	rec, _ := run("POST", "/api/mesh/tunnels", `{}`, "text/plain; x-evil=leak-marker-92")
	if strings.Contains(rec.Body.String(), "leak-marker-92") {
		t.Errorf("415 body echoes the client Content-Type: %s", rec.Body)
	}

	accept := []struct {
		name, method, path, body string
		contentTypes             []string
	}{
		{"plain json", "POST", "/api/mesh/tunnels", `{}`, []string{"application/json"}},
		{"json utf-8 charset", "PATCH", "/api/mesh/topologies/1", `{}`, []string{"application/json; charset=UTF-8"}},
		{"json case and quoted charset", "POST", "/api/ui/agents/agt_1/rename", `{}`, []string{`Application/JSON; charset="utf-8"`}},
		{"plus-json suffix", "POST", "/api/mesh/servers", `{}`, []string{"application/vnd.quantum+json"}},
		{"no-body action needs no type", "POST", "/api/ui/agents/agt_1/engines/frp/enable", "", nil},
		{"artifact upload stays multipart", "POST", "/api/mesh/engines/artifacts", "raw-bytes", []string{"multipart/form-data; boundary=x"}},
		{"ui artifact upload stays multipart", "POST", "/api/ui/engines/artifacts", "raw-bytes", []string{"multipart/form-data; boundary=x"}},
		{"legacy surface unchanged", "POST", "/api/peers", `{}`, []string{"text/plain"}},
		{"delete takes no body type", "DELETE", "/api/mesh/tunnels/1", "", nil},
	}
	for _, tc := range accept {
		rec, called := run(tc.method, tc.path, tc.body, tc.contentTypes...)
		if !called || rec.Code != http.StatusOK {
			t.Errorf("%s: called=%v status=%d, want handler run with 200; body %s",
				tc.name, called, rec.Code, rec.Body)
		}
	}
}

// The Accept side of the audit is a pinned contract, not a gap: these
// APIs have one representation and always answer application/json
// (no charset parameter, per RFC 8259), whatever Accept says.
func TestJSONResponsesIgnoreAccept(t *testing.T) {
	for _, accept := range []string{"text/html", "application/json;q=0", "not-a-media-type", ""} {
		req := httptest.NewRequest("GET", "/api/mesh/meta", nil)
		if accept != "" {
			req.Header.Set("Accept", accept)
		}
		rec := httptest.NewRecorder()
		handleMeshMeta(rec, req)
		if rec.Code != http.StatusOK {
			t.Errorf("Accept %q: status = %d, want 200", accept, rec.Code)
		}
		if ct := rec.Header().Get("Content-Type"); ct != "application/json" {
			t.Errorf("Accept %q: Content-Type = %q, want application/json", accept, ct)
		}
	}
}
