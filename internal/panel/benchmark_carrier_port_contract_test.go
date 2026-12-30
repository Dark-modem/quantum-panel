package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Carrier port contract: explicit integer.
func TestBenchmarkCarrierPortContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{Port: 443})
	if !strings.Contains(string(data), `"port":443`) {
		t.Errorf("wire = %s", data)
	}
	empty, _ := json.Marshal(carrierMetric{})
	if !strings.Contains(string(empty), `"port":0`) {
		t.Errorf("wire = %s", empty)
	}
}
