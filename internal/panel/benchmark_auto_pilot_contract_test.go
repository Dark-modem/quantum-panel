package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// auto_pilot contract: explicit boolean both ways.
func TestBenchmarkAutoPilotContract(t *testing.T) {
	off, _ := json.Marshal(benchmarkReport{})
	if !strings.Contains(string(off), `"auto_pilot":false`) {
		t.Errorf("wire = %s", off)
	}
	on, _ := json.Marshal(benchmarkReport{AutoPilot: true})
	if !strings.Contains(string(on), `"auto_pilot":true`) {
		t.Errorf("wire = %s", on)
	}
}
