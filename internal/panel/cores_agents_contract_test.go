package panel

// Phase 1 cores contract: the per-agent version matrix behind the
// fleet-aggregated installed_version. Every enrolled agent appears with
// its OWN reported version/outdated; an agent that reported nothing is
// null/null — never another agent's version, never a guessed value.

import (
	"encoding/json"
	"testing"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func TestCoreRowAgentVersionsMatrix(t *testing.T) {
	withTempConfig(t)
	s := withMeshStore(t)
	for _, id := range []string{"agt_new", "agt_old", "agt_silent"} {
		if err := s.UpsertAgent(store.Agent{ID: id, Name: id}); err != nil {
			t.Fatal(err)
		}
	}
	// agt_new runs the latest, agt_old is behind, agt_silent reported
	// nothing for ctunnel.
	for id, ver := range map[string]string{"agt_new": "2.0.1", "agt_old": "1.1.1"} {
		if err := s.UpsertAgentEngine(store.AgentEngine{AgentID: id,
			Engine: "ctunnel", Installed: true, Version: ver,
			UpdatedAt: time.Now().Unix()}); err != nil {
			t.Fatal(err)
		}
	}

	cells := coreRowAgentVersions(s, "ctunnel", "2.0.1")
	if len(cells) != 3 {
		t.Fatalf("matrix cells: %d (%+v)", len(cells), cells)
	}
	byID := map[string]coreAgentVersion{}
	for _, c := range cells {
		byID[c.AgentID] = c
	}
	if c := byID["agt_new"]; c.Version == nil || *c.Version != "2.0.1" ||
		c.Outdated == nil || *c.Outdated {
		t.Fatalf("agt_new cell: %+v", c)
	}
	if c := byID["agt_old"]; c.Version == nil || *c.Version != "1.1.1" ||
		c.Outdated == nil || !*c.Outdated {
		t.Fatalf("agt_old cell: %+v", c)
	}
	if c := byID["agt_silent"]; c.Version != nil || c.Outdated != nil {
		t.Fatalf("agt_silent must stay honest-null: %+v", c)
	}
	// sorted by agent id for a deterministic wire answer
	if cells[0].AgentID != "agt_new" || cells[2].AgentID != "agt_silent" {
		t.Fatalf("matrix not sorted: %+v", cells)
	}
	// unknown latest: version still reported, outdated stays null
	for _, c := range coreRowAgentVersions(s, "ctunnel", "") {
		if c.Outdated != nil {
			t.Fatalf("outdated must be null without latest: %+v", c)
		}
	}
	// wire shape: nulls are explicit, agents is never null on a row
	raw, err := json.Marshal(coreRow{Core: "ctunnel", Agents: cells})
	if err != nil {
		t.Fatal(err)
	}
	var wire struct {
		Agents []struct {
			AgentID  string  `json:"agent_id"`
			Version  *string `json:"version"`
			Outdated *bool   `json:"outdated"`
		} `json:"agents"`
	}
	if err := json.Unmarshal(raw, &wire); err != nil || len(wire.Agents) != 3 {
		t.Fatalf("wire matrix: %v %s", err, raw)
	}
}
