package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Upstream wire contract: explicit, verbatim.
func TestCoresUpstreamWireContract(t *testing.T) {
	data, _ := json.Marshal(coreRow{Upstream: "https://example.com"})
	if !strings.Contains(string(data), `"upstream":"https://example.com"`) {
		t.Errorf("wire = %s", data)
	}
}
