package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Loss wire contract: explicit number.
func TestBenchmarkLossWireContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{PacketLoss: 2.5})
	if !strings.Contains(string(data), `"packet_loss":2.5`) {
		t.Errorf("wire = %s", data)
	}
}
