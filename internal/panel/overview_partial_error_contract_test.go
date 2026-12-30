package panel

import (
	"errors"
	"testing"
)

// Partial_error contract: overview stamps the standard top-level
// error_code/hint (catalog E-SYS-01) exactly when a section failed,
// per-section entries carry the same code and hint, and healthy
// states carry neither field. Dashboard has no partial state (its
// failures use the standard error envelope), so this pins overview.
func TestOverviewPartialErrorStandardEnvelope(t *testing.T) {
	resp := map[string]any{}
	overviewContractFields(resp, 3, 1)
	if resp["data_state"] != "partial_error" || resp["contract_version"] != 1 {
		t.Fatalf("contract = %v", resp)
	}
	if resp["error_code"] != "E-SYS-01" {
		t.Errorf("error_code = %v, want E-SYS-01", resp["error_code"])
	}
	if resp["hint"] != errCatalog["E-SYS-01"].Hint || resp["hint"] == "" {
		t.Errorf("hint = %v, want catalog hint", resp["hint"])
	}

	for _, tc := range []struct{ total, errs int }{{0, 0}, {3, 0}} {
		healthy := map[string]any{}
		overviewContractFields(healthy, tc.total, tc.errs)
		for _, k := range []string{"error_code", "hint"} {
			if _, has := healthy[k]; has {
				t.Errorf("%s must stay absent without section errors: %v", k, healthy)
			}
		}
	}

	entry := overviewSectionError("agents", errors.New("store: disk gone"))
	if entry["section"] != "agents" || entry["code"] != "E-SYS-01" ||
		entry["message"] != "store: disk gone" || entry["hint"] != errCatalog["E-SYS-01"].Hint {
		t.Errorf("section error shape drifted: %v", entry)
	}
	if len(entry) != 4 {
		t.Errorf("unexpected section error keys: %v", entry)
	}
}
