package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Row error contract: omitted when healthy, verbatim when set.
func TestCoresRowErrorContract(t *testing.T) {
	healthy, _ := json.Marshal(coreRow{Core: "frp"})
	if strings.Contains(string(healthy), `"error"`) {
		t.Errorf("wire = %s, want error omitted", healthy)
	}
	failed, _ := json.Marshal(coreRow{Core: "frp", Error: "no assets"})
	if !strings.Contains(string(failed), `"error":"no assets"`) {
		t.Errorf("wire = %s, want error verbatim", failed)
	}
}
