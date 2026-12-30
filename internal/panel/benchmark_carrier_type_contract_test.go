package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Carrier type contract: explicit, verbatim.
func TestBenchmarkCarrierTypeContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{Type: "frp"})
	if !strings.Contains(string(data), `"type":"frp"`) {
		t.Errorf("wire = %s", data)
	}
	empty, _ := json.Marshal(carrierMetric{})
	if !strings.Contains(string(empty), `"type":""`) {
		t.Errorf("wire = %s", empty)
	}
}
