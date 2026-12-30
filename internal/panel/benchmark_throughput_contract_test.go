package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Throughput contract: benchmark measures RTT/loss/jitter only;
// no throughput value is fabricated on the wire.
func TestBenchmarkThroughputContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{ID: "frp", AvgRTTMs: 10})
	if strings.Contains(string(data), "throughput") || strings.Contains(string(data), "mbps") {
		t.Errorf("wire = %s, want no fabricated throughput", data)
	}
}
