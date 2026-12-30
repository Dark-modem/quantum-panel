package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// is_recommended contract: explicit boolean both ways.
func TestBenchmarkIsRecommendedContract(t *testing.T) {
	yes, _ := json.Marshal(carrierMetric{IsRecommended: true})
	if !strings.Contains(string(yes), `"is_recommended":true`) {
		t.Errorf("wire = %s", yes)
	}
	no, _ := json.Marshal(carrierMetric{})
	if !strings.Contains(string(no), `"is_recommended":false`) {
		t.Errorf("wire = %s", no)
	}
}
