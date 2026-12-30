package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Status wire contract: explicit string.
func TestBenchmarkStatusWireContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{Status: "healthy"})
	if !strings.Contains(string(data), `"status":"healthy"`) {
		t.Errorf("wire = %s", data)
	}
	empty, _ := json.Marshal(carrierMetric{})
	if !strings.Contains(string(empty), `"status":""`) {
		t.Errorf("wire = %s", empty)
	}
}
