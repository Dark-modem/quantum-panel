package panel

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

// TW-BACKEND1-94: If-Match / If-Unmodified-Since on mesh/UI mutations
// must not be silently ignored (no ETag/Last-Modified is ever issued,
// so the precondition cannot be honoured). Expect 412 E-IN-09 and the
// handler not called; unconditional writes and reads pass through.
func TestConditionalWritePreconditionNotIgnored(t *testing.T) {
	sessionTok := "mock-session-token"
	run := func(method, path string, headers map[string]string) (bool, *httptest.ResponseRecorder) {
		called := false
		wrapped := requireCSRF(func(w http.ResponseWriter, r *http.Request) {
			called = true
			w.WriteHeader(http.StatusOK)
		})
		req := httptest.NewRequest(method, path, strings.NewReader(`{}`))
		req.AddCookie(&http.Cookie{Name: "gre_session", Value: sessionTok})
		req.Header.Set("X-CSRF-Token", GenerateCSRFToken(sessionTok))
		for k, v := range headers {
			req.Header.Set(k, v)
		}
		rec := httptest.NewRecorder()
		wrapped(rec, req)
		return called, rec
	}

	reject := []struct {
		name, method, path string
		headers            map[string]string
	}{
		{"if-match mesh tunnel patch", "PATCH", "/api/mesh/tunnels/tl-a", map[string]string{"If-Match": `"v1"`}},
		{"if-match star ui agent rename", "POST", "/api/ui/agents/ag-a/rename", map[string]string{"If-Match": "*"}},
		{"if-unmodified-since mesh topology patch", "PATCH", "/api/mesh/topologies/1", map[string]string{"If-Unmodified-Since": "Wed, 31 Dec 2026 00:00:00 GMT"}},
		{"if-match mesh tunnel delete", "DELETE", "/api/mesh/tunnels/tl-a", map[string]string{"If-Match": `"v2"`}},
		{"if-match secret prefix", "PATCH", "/s3cret/api/mesh/tunnels/tl-a", map[string]string{"If-Match": `"v1"`}},
	}
	for _, tc := range reject {
		t.Run(tc.name, func(t *testing.T) {
			called, rec := run(tc.method, tc.path, tc.headers)
			if called {
				t.Fatal("handler must not be called when a precondition is refused")
			}
			if rec.Code != http.StatusPreconditionFailed {
				t.Fatalf("want 412, got %d body=%s", rec.Code, rec.Body.String())
			}
			if !strings.Contains(rec.Body.String(), `"E-IN-09"`) {
				t.Fatalf("want E-IN-09 envelope, got %s", rec.Body.String())
			}
			if strings.Contains(rec.Body.String(), "v1") || strings.Contains(rec.Body.String(), "v2") {
				t.Fatalf("precondition value must not be echoed: %s", rec.Body.String())
			}
		})
	}

	accept := []struct {
		name, method, path string
		headers            map[string]string
	}{
		{"unconditional mesh patch", "PATCH", "/api/mesh/tunnels/tl-a", nil},
		{"unconditional ui post", "POST", "/api/ui/agents/ag-a/rename", nil},
		{"legacy surface unchanged", "POST", "/api/peers", map[string]string{"If-Match": `"v1"`}},
	}
	for _, tc := range accept {
		t.Run(tc.name, func(t *testing.T) {
			called, rec := run(tc.method, tc.path, tc.headers)
			if !called || rec.Code != http.StatusOK {
				t.Fatalf("want pass-through 200, called=%v code=%d", called, rec.Code)
			}
		})
	}
}
