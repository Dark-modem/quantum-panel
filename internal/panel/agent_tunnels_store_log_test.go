package panel

// agent_tunnels_store_log_test.go — save/read failures of the
// agent_tunnels store are logged, never silently swallowed: a save
// into a nonexistent directory must error AND leave a log line.

import (
	"bytes"
	"log"
	"path/filepath"
	"strings"
	"testing"
)

func TestAgentTunnelsSaveErrorLogged(t *testing.T) {
	agentTunnelsMu.Lock()
	defer agentTunnelsMu.Unlock()
	setAgentTunnelsPath(filepath.Join(t.TempDir(), "missing-dir", "agent_tunnels.json"))
	defer setAgentTunnelsPath("")

	var buf bytes.Buffer
	old := log.Writer()
	log.SetOutput(&buf)
	defer log.SetOutput(old)

	if err := saveAgentTunnels(agentTunnelStore{Version: 1}); err == nil {
		t.Fatal("save into a nonexistent directory must error")
	}
	if !strings.Contains(buf.String(), "agent_tunnels.json save failed") {
		t.Fatalf("save failure must be logged, log was %q", buf.String())
	}
}
