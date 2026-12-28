package panel

import (
	"encoding/json"
	"testing"
)

// Wire: resource sums are null with no agent report yet, never a
// fake measured zero; a real zero sum stays 0.
func TestOverviewSumNullContract(t *testing.T) {
	raw, err := json.Marshal(map[string]any{"sum": overviewSumOrNil(0, 0)})
	if err != nil || string(raw) != `{"sum":null}` {
		t.Errorf("no-report sum wire = %s (%v), want null", raw, err)
	}
	if got := overviewSumOrNil(0, 2); got != float64(0) {
		t.Errorf("measured zero sum = %v, want 0", got)
	}
	if got := overviewSumOrNil(12.5, 1); got != 12.5 {
		t.Errorf("sum = %v, want 12.5", got)
	}
}
