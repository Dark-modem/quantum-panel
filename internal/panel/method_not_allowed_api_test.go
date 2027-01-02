package panel

// method_not_allowed_api_test.go — a wrong HTTP method on an API route
// must answer 405 with the Allow header AND the structured JSON error
// envelope, never the mux plain-text default.

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestAPIMethodNotAllowedJSONEnvelope(t *testing.T) {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/ui/agents", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, map[string]any{"agents": []any{}})
	})
	mux.HandleFunc("POST /api/ui/tunnels/{key}/weight", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, map[string]any{"ok": true})
	})
	h := errorPagesMiddleware(mux)

	for _, tc := range []struct{ method, path, allow string }{
		{"PUT", "/api/ui/agents", "GET"},
		{"DELETE", "/api/ui/tunnels/tl-a/weight", "POST"},
	} {
		rec := httptest.NewRecorder()
		h.ServeHTTP(rec, httptest.NewRequest(tc.method, tc.path, nil))
		if rec.Code != http.StatusMethodNotAllowed {
			t.Fatalf("%s %s: status %d, want 405", tc.method, tc.path, rec.Code)
		}
		if !strings.Contains(rec.Header().Get("Allow"), tc.allow) {
			t.Fatalf("%s %s: Allow %q, want %s", tc.method, tc.path, rec.Header().Get("Allow"), tc.allow)
		}
		if ct := rec.Header().Get("Content-Type"); !strings.Contains(ct, "application/json") {
			t.Fatalf("%s %s: Content-Type %q, want JSON", tc.method, tc.path, ct)
		}
		var body map[string]any
		if err := json.NewDecoder(rec.Body).Decode(&body); err != nil {
			t.Fatalf("%s %s: body not JSON: %v", tc.method, tc.path, err)
		}
		if body["error_code"] != "E-METHOD" || body["ui"] == nil {
			t.Fatalf("%s %s: want E-METHOD envelope, got %v", tc.method, tc.path, body["error_code"])
		}
	}

	// The registered method still passes through untouched.
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest("GET", "/api/ui/agents", nil))
	if rec.Code != http.StatusOK {
		t.Fatalf("GET pass-through: status %d, want 200", rec.Code)
	}
}
