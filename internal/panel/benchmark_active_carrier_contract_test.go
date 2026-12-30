package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// active_carrier contract: explicit on the wire.
func TestBenchmarkActiveCarrierContract(t *testing.T) {
	data, _ := json.Marshal(benchmarkReport{ActiveCarrier: "frp"})
	if !strings.Contains(string(data), `"active_carrier":"frp"`) {
		t.Errorf("wire = %s, want active_carrier verbatim", data)
	}
}
