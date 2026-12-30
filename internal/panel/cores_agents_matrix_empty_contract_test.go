package panel

import (
	"encoding/json"
	"strings"
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

// Matrix contract edges: an empty fleet yields an empty (never null)
// agents array on the wire, and an engine no agent reported yields
// honest-null cells for every enrolled agent.
func TestCoreRowAgentVersionsEmptyFleetWire(t *testing.T) {
	withTempConfig(t)
	s := withMeshStore(t)

	cells := coreRowAgentVersions(s, "ctunnel", "2.0.1")
	raw, err := json.Marshal(coreRow{Core: "ctunnel", Agents: cells})
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(raw), `"agents":[]`) {
		t.Fatalf("empty fleet agents must be [], got %s", raw)
	}
}

func TestCoreRowAgentVersionsUnreportedEngine(t *testing.T) {
	withTempConfig(t)
	s := withMeshStore(t)
	for _, id := range []string{"agt_a", "agt_b"} {
		if err := s.UpsertAgent(store.Agent{ID: id, Name: id}); err != nil {
			t.Fatal(err)
		}
	}
	cells := coreRowAgentVersions(s, "gost", "3.0.0")
	if len(cells) != 2 {
		t.Fatalf("matrix cells: %d (%+v)", len(cells), cells)
	}
	for _, c := range cells {
		if c.Version != nil || c.Outdated != nil {
			t.Fatalf("unreported engine cell must stay honest-null: %+v", c)
		}
	}
	raw, err := json.Marshal(coreRow{Core: "gost", Agents: cells})
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(raw), `"version":null`) ||
		!strings.Contains(string(raw), `"outdated":null`) {
		t.Fatalf("nulls must be explicit on the wire: %s", raw)
	}
}
