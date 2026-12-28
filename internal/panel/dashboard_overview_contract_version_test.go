package panel

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

// Contract: dashboard and overview payloads carry contract_version 1
// in every state — empty, ready and partial_error — and the standard
// error envelope carries it too, so a client never has to guess the
// payload generation from which fields happen to be present.
func TestDashboardOverviewContractVersionAllStates(t *testing.T) {
	for _, tc := range []struct {
		name       string
		linkCount  int
		bagher     bool
		wantState  string
	}{
		{"dashboard empty", 0, false, "empty"},
		{"dashboard ready via bagher", 0, true, "ready"},
		{"dashboard ready via links", 2, false, "ready"},
	} {
		d := map[string]any{}
		dashboardContractFields(d, tc.linkCount, tc.bagher)
		if d["contract_version"] != 1 {
			t.Errorf("%s: contract_version = %v, want 1", tc.name, d["contract_version"])
		}
		if d["data_state"] != tc.wantState {
			t.Errorf("%s: data_state = %v, want %s", tc.name, d["data_state"], tc.wantState)
		}
	}
	for _, tc := range []struct {
		name      string
		total     int
		errCount  int
		wantState string
	}{
		{"overview empty", 0, 0, "empty"},
		{"overview ready", 3, 0, "ready"},
		{"overview partial_error", 3, 1, "partial_error"},
		{"overview partial_error beats empty", 0, 1, "partial_error"},
	} {
		resp := map[string]any{}
		overviewContractFields(resp, tc.total, tc.errCount)
		if resp["contract_version"] != 1 {
			t.Errorf("%s: contract_version = %v, want 1", tc.name, resp["contract_version"])
		}
		if resp["data_state"] != tc.wantState {
			t.Errorf("%s: data_state = %v, want %s", tc.name, resp["data_state"], tc.wantState)
		}
	}
}

// Wire: the dashboard error path (invalid range) answers the standard
// envelope with contract_version, error_code and hint.
func TestDashboardInvalidRangeEnvelopeContractVersion(t *testing.T) {
	rr := httptest.NewRecorder()
	handleDashboard(rr, httptest.NewRequest("GET", "/api/dashboard?range=2h", nil))
	if rr.Code != http.StatusBadRequest {
		t.Fatalf("status %d: %s", rr.Code, rr.Body.String())
	}
	var out map[string]any
	if err := json.Unmarshal(rr.Body.Bytes(), &out); err != nil {
		t.Fatalf("decode: %v (%s)", err, rr.Body.String())
	}
	if out["contract_version"] != float64(1) {
		t.Fatalf("contract_version = %v, want 1 (%v)", out["contract_version"], out)
	}
	if out["error_code"] != "E-IN-06" {
		t.Fatalf("error_code = %v, want E-IN-06", out["error_code"])
	}
	if hint, _ := out["hint"].(string); hint == "" {
		t.Fatalf("hint missing: %v", out)
	}
}
