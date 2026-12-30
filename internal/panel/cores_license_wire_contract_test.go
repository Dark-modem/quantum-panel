package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// License wire contract: explicit, verbatim.
func TestCoresLicenseWireContract(t *testing.T) {
	data, _ := json.Marshal(coreRow{License: "MIT"})
	if !strings.Contains(string(data), `"license":"MIT"`) {
		t.Errorf("wire = %s", data)
	}
}
