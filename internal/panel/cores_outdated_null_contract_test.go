package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// outdated contract: explicit null when unknown.
func TestCoresOutdatedNullContract(t *testing.T) {
	data, _ := json.Marshal(coreRow{Core: "frp"})
	if !strings.Contains(string(data), `"outdated":null`) {
		t.Errorf("wire = %s, want outdated null", data)
	}
}
