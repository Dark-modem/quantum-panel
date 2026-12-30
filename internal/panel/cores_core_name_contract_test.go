package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Core name contract: explicit, verbatim.
func TestCoresCoreNameContract(t *testing.T) {
	data, _ := json.Marshal(coreRow{Core: "ctunnel"})
	if !strings.Contains(string(data), `"core":"ctunnel"`) {
		t.Errorf("wire = %s", data)
	}
}
