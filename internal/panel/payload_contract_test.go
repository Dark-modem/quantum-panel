package panel

import (
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
)

// Payload contract (cores/benchmark/dashboard): every payload in this
// ownership area carries contract_version 1 and a data_state from the
// shared vocabulary (empty/ready, plus error or partial_error where the
// endpoint can fail partially), and collections are [] on the wire,
// never null. Clients switch on data_state instead of guessing from
// missing fields, so these shapes must not drift endpoint by endpoint.

func TestPayloadDataStateVocabulary(t *testing.T) {
	if got := dashboardDataState(0, false); got != "empty" {
		t.Errorf("dashboard no links: got %q, want empty", got)
	}
	if got := dashboardDataState(0, true); got != "ready" {
		t.Errorf("dashboard bagher active: got %q, want ready", got)
	}
	if got := dashboardDataState(2, false); got != "ready" {
		t.Errorf("dashboard links present: got %q, want ready", got)
	}
	if got := overviewDataState(0, 0); got != "empty" {
		t.Errorf("overview nothing stored: got %q, want empty", got)
	}
	if got := overviewDataState(3, 0); got != "ready" {
		t.Errorf("overview entities present: got %q, want ready", got)
	}
	if got := overviewDataState(3, 1); got != "partial_error" {
		t.Errorf("overview section failed: got %q, want partial_error", got)
	}
	if got := overviewDataState(0, 1); got != "partial_error" {
		t.Errorf("overview failure beats empty: got %q, want partial_error", got)
	}
}

// Wire: GET /api/cores/available carries the same contract_version /
// data_state pair as benchmark and dashboard, on success and on the
// partial-error 200 alike, and cores is always an array.
func TestCoresPayloadContractVersion(t *testing.T) {
	swapCoresSeams(t, nil, nil, nil)
	code, out := coresAvailable(t, "")
	if code != 200 {
		t.Fatalf("success status %d: %v", code, out)
	}
	if out["contract_version"] != float64(1) {
		t.Fatalf("success contract_version = %v, want 1", out["contract_version"])
	}
	if out["data_state"] != "empty" {
		t.Fatalf("success with no releases: data_state = %v, want empty", out["data_state"])
	}
	if cores, ok := out["cores"].([]any); !ok || cores == nil {
		t.Fatalf("cores must be an array, got %T %v", out["cores"], out["cores"])
	}

	swapCoresSeams(t, nil, errors.New("github api: 403"), nil)
	code, out = coresAvailable(t, "")
	if code != 200 {
		t.Fatalf("failure status %d: %v", code, out)
	}
	if out["contract_version"] != float64(1) {
		t.Fatalf("failure contract_version = %v, want 1", out["contract_version"])
	}
	if out["data_state"] != "error" {
		t.Fatalf("failure data_state = %v, want error", out["data_state"])
	}
	if cores, ok := out["cores"].([]any); !ok || len(cores) != 0 {
		t.Fatalf("failure cores must be [], got %v", out["cores"])
	}
}

// Wire: GET /api/benchmark with no saved report answers the shared
// contract pair and an empty metrics array, with no error fields.
func TestBenchmarkPayloadContractShape(t *testing.T) {
	withTempConfig(t)
	benchmarkMu.Lock()
	old := lastBenchmarkReport
	lastBenchmarkReport = nil
	benchmarkMu.Unlock()
	t.Cleanup(func() {
		benchmarkMu.Lock()
		lastBenchmarkReport = old
		benchmarkMu.Unlock()
	})

	rr := httptest.NewRecorder()
	handleBenchmarkGet(rr, httptest.NewRequest("GET", "/api/benchmark", nil))
	if rr.Code != http.StatusOK {
		t.Fatalf("status %d: %s", rr.Code, rr.Body.String())
	}
	var out map[string]any
	if err := json.Unmarshal(rr.Body.Bytes(), &out); err != nil {
		t.Fatalf("decode: %v (%s)", err, rr.Body.String())
	}
	if out["contract_version"] != float64(1) {
		t.Fatalf("contract_version = %v, want 1", out["contract_version"])
	}
	if out["data_state"] != "empty" {
		t.Fatalf("data_state = %v, want empty", out["data_state"])
	}
	if metrics, ok := out["metrics"].([]any); !ok || len(metrics) != 0 {
		t.Fatalf("metrics must be [], got %v", out["metrics"])
	}
	for _, k := range []string{"error", "error_code", "hint"} {
		if _, has := out[k]; has {
			t.Fatalf("%s must stay absent in the empty state: %v", k, out)
		}
	}
}

// Wire: the cores empty state (healthy feed, no releases) is a complete
// honest payload, not a stub: contract pair, cores [], the success-only
// checked_at/staleness fields, and no error envelope fields at all.
func TestCoresEmptyStateWireShape(t *testing.T) {
	swapCoresSeams(t, nil, nil, nil)
	code, out := coresAvailable(t, "")
	if code != 200 {
		t.Fatalf("status %d: %v", code, out)
	}
	if out["contract_version"] != float64(1) || out["data_state"] != "empty" {
		t.Fatalf("contract = %v/%v (%v)", out["contract_version"], out["data_state"], out)
	}
	if cores, ok := out["cores"].([]any); !ok || len(cores) != 0 {
		t.Fatalf("cores must be [], got %v", out["cores"])
	}
	for _, k := range []string{"error", "error_code", "hint"} {
		if _, has := out[k]; has {
			t.Fatalf("%s must stay absent in the empty state: %v", k, out)
		}
	}
	if _, has := out["checked_at"]; !has {
		t.Fatalf("checked_at missing on healthy empty feed: %v", out)
	}
	if age, ok := out["checked_age_seconds"].(float64); !ok || age < 0 {
		t.Fatalf("checked_age_seconds = %v, want >= 0", out["checked_age_seconds"])
	}
	if out["checked_stale"] != false {
		t.Fatalf("checked_stale = %v, want false for a just-checked feed", out["checked_stale"])
	}
	if out["stale_after_seconds"] != float64(600) {
		t.Fatalf("stale_after_seconds = %v, want 600", out["stale_after_seconds"])
	}
	wantKeys := map[string]bool{
		"contract_version": true, "cores": true, "data_state": true,
		"checked_at": true, "checked_age_seconds": true,
		"checked_stale": true, "stale_after_seconds": true,
	}
	for k := range out {
		if !wantKeys[k] {
			t.Fatalf("unexpected key %q in empty-state payload: %v", k, out)
		}
	}
	if len(out) != len(wantKeys) {
		t.Fatalf("empty-state payload keys drifted: %v", out)
	}
}

// Wire: the cores error state (feed failure) is the exact complement of
// the empty state: contract pair, cores [], the standard error envelope
// (error/error_code/hint), and none of the success-only checked_at /
// staleness fields — a failed fetch must not date the data, and no
// unexpected key may drift in.
func TestCoresErrorStateWireShape(t *testing.T) {
	swapCoresSeams(t, nil, errors.New("github api: 403"), nil)
	code, out := coresAvailable(t, "")
	if code != 200 {
		t.Fatalf("status %d: %v", code, out)
	}
	if out["contract_version"] != float64(1) || out["data_state"] != "error" {
		t.Fatalf("contract = %v/%v (%v)", out["contract_version"], out["data_state"], out)
	}
	if cores, ok := out["cores"].([]any); !ok || len(cores) != 0 {
		t.Fatalf("cores must be [], got %v", out["cores"])
	}
	if msg, _ := out["error"].(string); msg != "github api: 403" {
		t.Fatalf("error = %v, want the feed failure verbatim", out["error"])
	}
	if out["error_code"] != "E-UPDATE-01" {
		t.Fatalf("error_code = %v, want E-UPDATE-01", out["error_code"])
	}
	if hint, _ := out["hint"].(string); hint == "" {
		t.Fatalf("hint missing: %v", out)
	}
	for _, k := range []string{"checked_at", "checked_age_seconds", "checked_stale", "stale_after_seconds"} {
		if _, has := out[k]; has {
			t.Fatalf("%s must stay absent on feed failure: %v", k, out)
		}
	}
	wantKeys := map[string]bool{
		"contract_version": true, "cores": true, "data_state": true,
		"error": true, "error_code": true, "hint": true,
	}
	for k := range out {
		if !wantKeys[k] {
			t.Fatalf("unexpected key %q in error-state payload: %v", k, out)
		}
	}
	if len(out) != len(wantKeys) {
		t.Fatalf("error-state payload keys drifted: %v", out)
	}
}
