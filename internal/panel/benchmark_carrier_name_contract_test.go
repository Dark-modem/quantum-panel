package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Carrier name contract: name passes through verbatim on the wire.
func TestBenchmarkCarrierNameContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{ID: "frp", Name: "FRP TCP"})
	if !strings.Contains(string(data), `"name":"FRP TCP"`) {
		t.Errorf("wire = %s, want name verbatim", data)
	}
}
