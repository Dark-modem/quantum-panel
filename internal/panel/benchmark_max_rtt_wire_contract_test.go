package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Max RTT wire contract: explicit number.
func TestBenchmarkMaxRTTWireContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{MaxRTTMs: 99.5})
	if !strings.Contains(string(data), `"max_rtt_ms":99.5`) {
		t.Errorf("wire = %s", data)
	}
}
