package panel

// agenthub_version_test.go — the Agents page reads agents.version from the
// store, and enrollment used to be its only writer. An upgraded agent kept
// its enrollment version on screen (found 2026-12-10: an agent running
// v0.0.0-dev.20261210.d06a82c still shown as v1.0.0). The hello is the one
// place that knows the running version, so it must reach the store.

import (
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func TestApplyHelloMirrorsAgentVersionIntoTheStore(t *testing.T) {
	s := withMeshStore(t)
	if err := s.UpsertAgent(store.Agent{
		ID: "agt_ver", Name: "ver", Role: "iran", Status: "online", Version: "v1.0.0",
	}); err != nil {
		t.Fatal(err)
	}
	c := &agentConn{id: "agt_ver", ip: "203.0.113.7"}
	c.applyHello(&agentHello{Version: "v0.0.0-dev.20261210.d06a82c", OS: "linux", Arch: "amd64"})

	ag, err := s.GetAgent("agt_ver")
	if err != nil {
		t.Fatal(err)
	}
	if ag.Version != "v0.0.0-dev.20261210.d06a82c" {
		t.Fatalf("store version = %q, want the hello version (the UI reads this column)", ag.Version)
	}
	if ag.Arch != "amd64" || ag.OS != "linux" {
		t.Fatalf("arch/os = %q/%q, want amd64/linux", ag.Arch, ag.OS)
	}
}
