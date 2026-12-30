package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Agents contract: null when unreported, never fabricated rows.
func TestCoresAgentsEmptyContract(t *testing.T) {
	data, _ := json.Marshal(coreRow{Core: "frp"})
	if !strings.Contains(string(data), `"agents":null`) {
		t.Errorf("wire = %s, want agents null", data)
	}
}
