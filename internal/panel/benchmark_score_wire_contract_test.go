package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Score wire contract: explicit number.
func TestBenchmarkScoreWireContract(t *testing.T) {
	data, _ := json.Marshal(carrierMetric{Score: 87})
	if !strings.Contains(string(data), `"score":87`) {
		t.Errorf("wire = %s", data)
	}
}
