package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Jitter wire contract: explicit number.
func TestBenchmarkJitterWireContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{JitterMs: 3.5})
	if !strings.Contains(string(data), `"jitter_ms":3.5`) {
		t.Errorf("wire = %s", data)
	}
}
