package panel

import (
	"encoding/json"
	"testing"
	"time"
)

// Wire: counters_at_ms is null before the first snapshot / when no
// counters were read, never epoch 0; a real reading is unix ms.
// generated_at follows the same honest-null rule via nilIfEmpty.
func TestDashboardCountersAtNullContract(t *testing.T) {
	for _, snap := range []*HubSnapshot{nil, {}} {
		raw, err := json.Marshal(map[string]any{"counters_at_ms": countersAtMs(snap)})
		if err != nil || string(raw) != `{"counters_at_ms":null}` {
			t.Errorf("countersAtMs(%v) wire = %s (%v), want null", snap, raw, err)
		}
	}
	at := time.UnixMilli(1767000000123).UTC()
	if got := countersAtMs(&HubSnapshot{CountersAt: at}); got != int64(1767000000123) {
		t.Errorf("countersAtMs = %v, want 1767000000123", got)
	}
	if nilIfEmpty("") != nil || nilIfEmpty("2026-12-28T00:00:00Z") != "2026-12-28T00:00:00Z" {
		t.Error("nilIfEmpty must map empty to null and keep real stamps")
	}
}
