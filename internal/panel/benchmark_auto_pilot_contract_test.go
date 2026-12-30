package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// auto_pilot contract: object with enabled/threshold_loss/
// last_triggered/trigger_count, explicit zeros.
func TestBenchmarkAutoPilotContract(t *testing.T) {
	data, _ := json.Marshal(benchmarkReport{})
	for _, want := range []string{`"auto_pilot":{"enabled":false`, `"threshold_loss":0`, `"last_triggered":""`, `"trigger_count":0`} {
		if !strings.Contains(string(data), want) {
			t.Errorf("wire = %s, want %s", data, want)
		}
	}
}
