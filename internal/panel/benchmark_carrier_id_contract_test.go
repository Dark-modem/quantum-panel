package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Carrier id contract: explicit, verbatim.
func TestBenchmarkCarrierIDContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{ID: "frp:1"})
	if !strings.Contains(string(data), `"id":"frp:1"`) {
		t.Errorf("wire = %s", data)
	}
	empty, _ := json.Marshal(carrierMetric{})
	if !strings.Contains(string(empty), `"id":""`) {
		t.Errorf("wire = %s", empty)
	}
}
