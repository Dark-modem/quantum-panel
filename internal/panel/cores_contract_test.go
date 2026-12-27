package panel

import (
	"errors"
	"testing"
)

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

func TestCoresDataState(t *testing.T) {
	if got := coresDataState(0, errors.New("feed down")); got != "error" {
		t.Errorf("feed failure: got %q, want error", got)
	}
	if got := coresDataState(3, errors.New("feed down")); got != "error" {
		t.Errorf("feed failure with rows: got %q, want error", got)
	}
	if got := coresDataState(0, nil); got != "empty" {
		t.Errorf("no cores: got %q, want empty", got)
	}
	if got := coresDataState(2, nil); got != "ready" {
		t.Errorf("cores present: got %q, want ready", got)
	}
}
