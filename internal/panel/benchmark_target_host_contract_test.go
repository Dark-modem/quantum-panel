package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// target_host contract: omitted when empty, verbatim when set.
func TestBenchmarkTargetHostContract(t *testing.T) {
	empty, _ := json.Marshal(benchmarkReport{})
	if strings.Contains(string(empty), "target_host") {
		t.Errorf("wire = %s, want target_host omitted", empty)
	}
	set, _ := json.Marshal(benchmarkReport{TargetHost: "example.com"})
	if !strings.Contains(string(set), `"target_host":"example.com"`) {
		t.Errorf("wire = %s, want target_host verbatim", set)
	}
}
