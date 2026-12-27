package panel

import "testing"

// Phase 1 cores contract: ctunnel is the only in-scope core, so it must be
// a first-class known engine — the per-agent engines grid shows it even
// before an agent catalog or desired row mentions it — and it must stay
// behind the signed-artifact gate.
func TestCtunnelIsKnownEngine(t *testing.T) {
	found := false
	for _, eng := range uiKnownEngines {
		if eng == "ctunnel" {
			found = true
		}
	}
	if !found {
		t.Error("ctunnel missing from uiKnownEngines")
	}
	if !uiArtifactEngines["ctunnel"] {
		t.Error("ctunnel missing from uiArtifactEngines")
	}
}
