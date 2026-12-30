package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// best_carrier_name contract: omitted when empty, verbatim set.
func TestBenchmarkBestCarrierNameContract(t *testing.T) {
	empty, _ := json.Marshal(benchmarkReport{})
	if strings.Contains(string(empty), "best_carrier_name") {
		t.Errorf("wire = %s, want omitted", empty)
	}
	set, _ := json.Marshal(benchmarkReport{BestCarrierName: "FRP"})
	if !strings.Contains(string(set), `"best_carrier_name":"FRP"`) {
		t.Errorf("wire = %s, want verbatim", set)
	}
}
