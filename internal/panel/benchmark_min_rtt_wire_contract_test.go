package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Min RTT wire contract: explicit number.
func TestBenchmarkMinRTTWireContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{MinRTTMs: 12.5})
	if !strings.Contains(string(data), `"min_rtt_ms":12.5`) {
		t.Errorf("wire = %s", data)
	}
}
