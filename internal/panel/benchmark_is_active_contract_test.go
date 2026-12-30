package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// is_active contract: explicit boolean on the wire both ways.
func TestBenchmarkIsActiveContract(t *testing.T) {
	on, _ := json.Marshal(carrierMetric{ID: "frp", IsActive: true})
	if !strings.Contains(string(on), `"is_active":true`) {
		t.Errorf("wire = %s, want is_active true", on)
	}
	off, _ := json.Marshal(carrierMetric{ID: "frp"})
	if !strings.Contains(string(off), `"is_active":false`) {
		t.Errorf("wire = %s, want is_active false", off)
	}
}
