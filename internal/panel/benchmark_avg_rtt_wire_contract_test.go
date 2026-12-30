package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Avg RTT wire contract: explicit number.
func TestBenchmarkAvgRTTWireContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{AvgRTTMs: 42.5})
	if !strings.Contains(string(data), `"avg_rtt_ms":42.5`) {
		t.Errorf("wire = %s", data)
	}
}
