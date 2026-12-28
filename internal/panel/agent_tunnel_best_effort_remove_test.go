package panel

// agent_tunnel_best_effort_remove_test.go — a failed best-effort
// remove delivery must be logged, never silently dropped.

import (
	"bytes"
	"errors"
	"log"
	"strings"
	"testing"
)

func TestAgentTunnelBestEffortRemoveDeliverErrorLogged(t *testing.T) {
	oldDeliver := agentHubDeliverDesiredFn.get()
	agentHubDeliverDesiredFn.set(func(id string, d agentDesired) error {
		return errors.New("hub unreachable")
	})
	t.Cleanup(func() { agentHubDeliverDesiredFn.set(oldDeliver) })

	var buf bytes.Buffer
	oldOut := log.Writer()
	log.SetOutput(&buf)
	t.Cleanup(func() { log.SetOutput(oldOut) })

	agentTunnelBestEffortRemove("ag-1", "inst-1")

	if !strings.Contains(buf.String(), "best-effort remove delivery to ag-1 failed") ||
		!strings.Contains(buf.String(), "hub unreachable") {
		t.Fatalf("deliver failure must be logged, got %q", buf.String())
	}
}
