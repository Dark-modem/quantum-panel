package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Duration wire contract: explicit number.
func TestBenchmarkDurationWireContract(t *testing.T) {
	data, _ := json.Marshal(benchmarkReport{DurationSec: 12.5})
	if !strings.Contains(string(data), `"duration_sec":12.5`) {
		t.Errorf("wire = %s", data)
	}
}
