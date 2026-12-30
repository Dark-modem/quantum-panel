package panel

import "testing"

// Wire: the cores ready state completes the empty/error pair pinned
// in payload_contract_test.go — same top-level key set, data_state
// ready, non-empty cores, success-only checked fields, and no
// top-level error envelope.
func TestCoresReadyStateWireShape(t *testing.T) {
	swapCoresSeams(t, fakeCoresReleases(), nil, nil)
	code, out := coresAvailable(t, "")
	if code != 200 {
		t.Fatalf("status %d: %v", code, out)
	}
	if out["contract_version"] != float64(1) || out["data_state"] != "ready" {
		t.Fatalf("contract = %v/%v (%v)", out["contract_version"], out["data_state"], out)
	}
	cores, ok := out["cores"].([]any)
	if !ok || len(cores) == 0 {
		t.Fatalf("ready cores must be a non-empty array, got %v", out["cores"])
	}
	for _, k := range []string{"error", "error_code", "hint"} {
		if _, has := out[k]; has {
			t.Fatalf("%s must stay absent in the ready state: %v", k, out)
		}
	}
	if _, has := out["checked_at"]; !has {
		t.Fatalf("checked_at missing on ready feed: %v", out)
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
			t.Fatalf("unexpected key %q in ready-state payload: %v", k, out)
		}
	}
	if len(out) != len(wantKeys) {
		t.Fatalf("ready-state payload keys drifted: %v", out)
	}
}
