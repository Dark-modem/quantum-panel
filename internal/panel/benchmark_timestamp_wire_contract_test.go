package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Timestamp wire contract: explicit string.
func TestBenchmarkTimestampWireContract(t *testing.T) {
	data, _ := json.Marshal(benchmarkReport{Timestamp: "2026-12-29 04:00:00"})
	if !strings.Contains(string(data), `"timestamp":"2026-12-29 04:00:00"`) {
		t.Errorf("wire = %s", data)
	}
}
