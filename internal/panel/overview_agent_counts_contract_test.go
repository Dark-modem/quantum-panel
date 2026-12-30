package panel

import (
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

// Agent counts contract: online+offline equals fleet size, exact
// key set, empty fleet is honest zeros.
func TestOverviewAgentCountsContract(t *testing.T) {
	empty := overviewAgentCounts(nil)
	if empty["online"] != 0 || empty["offline"] != 0 || len(empty) != 2 {
		t.Errorf("empty = %v", empty)
	}
	counts := overviewAgentCounts([]store.Agent{{ID: "a"}, {ID: "b"}})
	if counts["online"]+counts["offline"] != 2 {
		t.Errorf("counts = %v, want sum 2", counts)
	}
}
