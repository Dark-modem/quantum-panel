package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Empty metrics contract: a report with no metrics serializes
// metrics as [] when set empty, never fabricated entries.
func TestBenchmarkMetricsEmptyContract(t *testing.T) {
	rep := benchmarkReport{Metrics: []carrierMetric{}}
	data, err := json.Marshal(rep)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(data), `"metrics":[]`) {
		t.Errorf("wire = %s, want metrics []", data)
	}
}
