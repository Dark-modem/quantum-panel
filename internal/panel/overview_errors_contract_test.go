package panel

import (
	"errors"
	"testing"
)

// Errors contract: section error carries code/message/hint.
func TestOverviewErrorsContract(t *testing.T) {
	entry := overviewSectionError("agents", errors.New("boom"))
	if entry["section"] != "agents" || entry["code"] != "E-SYS-01" || entry["message"] != "boom" {
		t.Errorf("entry = %v", entry)
	}
	if hint, _ := entry["hint"].(string); hint == "" {
		t.Error("hint must be present")
	}
}
