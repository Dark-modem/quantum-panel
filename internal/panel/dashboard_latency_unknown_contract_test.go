package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Unknown-latency contract on the wire: a negative sentinel renders
// latency_ms:null (never -1, never a fake 0), while a measured zero
// stays 0 and a fractional measurement is preserved verbatim.
func TestDashboardLatencyUnknownWireNull(t *testing.T) {
	for _, lat := range []float64{-1, -0.5, -1000} {
		raw, err := json.Marshal(map[string]any{"latency_ms": dashboardLatencyValue(lat)})
		if err != nil {
			t.Fatal(err)
		}
		if string(raw) != `{"latency_ms":null}` {
			t.Errorf("latency %v wire = %s, want null", lat, raw)
		}
		if strings.Contains(string(raw), "-") {
			t.Errorf("latency %v leaked a negative sentinel: %s", lat, raw)
		}
	}
	raw, err := json.Marshal(map[string]any{"latency_ms": dashboardLatencyValue(0)})
	if err != nil {
		t.Fatal(err)
	}
	if string(raw) != `{"latency_ms":0}` {
		t.Errorf("measured zero wire = %s, want 0 (distinct from unknown)", raw)
	}
	if got := dashboardLatencyValue(12.25); got != 12.25 {
		t.Errorf("fractional latency = %v, want 12.25 verbatim", got)
	}
}
