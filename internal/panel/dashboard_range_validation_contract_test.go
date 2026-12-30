package panel

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

// Wire: an unknown dashboard range is rejected before any snapshot
// work with the standard envelope (400 E-IN-06 + contract_version),
// never silently treated as a default window.
func TestDashboardInvalidRangeEnvelope(t *testing.T) {
	for _, rng := range []string{"2h", "1d", "all", "24H", "-1"} {
		w := httptest.NewRecorder()
		handleDashboard(w, httptest.NewRequest("GET", "/api/dashboard?range="+rng, nil))
		if w.Code != http.StatusBadRequest {
			t.Fatalf("range %q: status %d: %s", rng, w.Code, w.Body.String())
		}
		var out map[string]any
		if err := json.Unmarshal(w.Body.Bytes(), &out); err != nil {
			t.Fatalf("range %q: decode: %v (%s)", rng, err, w.Body.String())
		}
		if out["error_code"] != "E-IN-06" || out["contract_version"] != float64(1) {
			t.Fatalf("range %q: envelope = %v", rng, out)
		}
		if hint, _ := out["hint"].(string); hint == "" {
			t.Fatalf("range %q: hint missing: %v", rng, out)
		}
	}
}
