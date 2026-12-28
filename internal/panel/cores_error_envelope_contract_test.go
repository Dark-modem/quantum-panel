package panel

import (
	"errors"
	"testing"
)

// Contract: a cores feed failure keeps HTTP 200 + data_state "error" +
// legacy "error" string, and adds the standard envelope fields
// error_code/hint used by writeAPIError elsewhere.
func TestCoresErrorEnvelopeContract(t *testing.T) {
	swapCoresSeams(t, nil, errors.New("github api: 403"), nil)
	code, out := coresAvailable(t, "")
	if code != 200 {
		t.Fatalf("status %d", code)
	}
	if out["data_state"] != "error" {
		t.Fatalf("data_state = %v", out["data_state"])
	}
	if out["error"] == nil || out["error"] == "" {
		t.Fatalf("legacy error field missing: %v", out)
	}
	if out["error_code"] != "E-UPDATE-01" {
		t.Fatalf("error_code = %v", out["error_code"])
	}
	if hint, _ := out["hint"].(string); hint == "" {
		t.Fatalf("hint missing: %v", out)
	}
	if _, has := out["checked_at"]; has {
		t.Fatalf("checked_at must stay absent on failure: %v", out)
	}
}
