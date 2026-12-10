package panel

// engine_install_gate_test.go — the owner's tested-engine gate
// («نصب همه هسته ها به جز ماتریکس و سی تانل رو غیرفعال کن چون تست نشده هستن»):
// only matrix and ctunnel may be newly installed/enabled. Every other engine
// is refused while NOT installed on the agent; an engine already installed on
// that agent keeps working (re-enable / Update cycle untouched), so live
// tunnels never break. The engines-list payload carries the same verdict as
// can_enable/block_reason for the UI affordances.

import (
	"encoding/json"
	"net/http"
	"strings"
	"testing"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func TestUIEngineUntestedGate(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, _ := uiSeedWorld(t, s)
	c := meshSession(t)

	seedArt := func(engine, version string) {
		t.Helper()
		if _, err := s.UpsertEngineArtifact(store.EngineArtifact{
			Engine: engine, Version: version, Goos: "linux", Goarch: "amd64",
			Artifact: engine + "-linux-amd64", SHA256: "beef", Size: 1, Signature: "c2ln",
			UploadedAt: time.Now().Unix(),
		}); err != nil {
			t.Fatal(err)
		}
	}
	enable := func(agentID, engine string) (*http.Response, string) {
		t.Helper()
		return meshPutRaw(t, c, srv, "POST", "/api/ui/agents/"+agentID+"/engines/"+engine+"/enable", nil)
	}
	markInstalled := func(agentID, engine, version string) {
		t.Helper()
		if err := s.UpsertAgentEngine(store.AgentEngine{AgentID: agentID, Engine: engine,
			Installed: true, Version: version, UpdatedAt: time.Now().Unix()}); err != nil {
			t.Fatal(err)
		}
	}

	// 1. An untested engine that is NOT installed is refused — even with a
	// signed artifact present, and (for wst) even ahead of the artifact gate.
	seedArt("frp", "v1")
	resp, body := enable(agIr, "frp")
	if resp.StatusCode != 409 || !strings.Contains(body, "E-ENGINE-UNTESTED") {
		t.Fatalf("untested frp install must refuse 409 E-ENGINE-UNTESTED, got %d: %s", resp.StatusCode, body)
	}
	if desired, _ := s.AgentEngineDesired(agIr, "frp"); desired {
		t.Fatal("a refused enable must not set the desired flag")
	}
	resp, body = enable(agIr, "wst")
	if resp.StatusCode != 409 || !strings.Contains(body, "E-ENGINE-UNTESTED") {
		t.Fatalf("untested wst install must refuse ahead of the artifact gate, got %d: %s", resp.StatusCode, body)
	}
	// Desired-but-not-installed (stuck state) refuses the same way.
	if err := s.SetAgentEngineDesired(agIr, "wst", true); err != nil {
		t.Fatal(err)
	}
	resp, body = enable(agIr, "wst")
	if resp.StatusCode != 409 || !strings.Contains(body, "E-ENGINE-UNTESTED") {
		t.Fatalf("desired-but-not-installed wst must refuse, got %d: %s", resp.StatusCode, body)
	}

	// 2. Matrix (kernel tooling, no artifact) stays fully installable.
	resp, body = enable(agIr, "matrix")
	if resp.StatusCode != 200 {
		t.Fatalf("matrix enable: %d %s", resp.StatusCode, body)
	}

	// 3. Ctunnel stays installable: it is allowlisted in the tested-engine
	// gate (no E-ENGINE-UNTESTED) and the agent's hello catalog admits its
	// name here. It IS artifact-gated (uiArtifactEngines, like its binary
	// the install job needs) — seed the signed artifact so the enable
	// passes the artifact gate too.
	if err := s.SetAgentV2Session(agIr, 2,
		`[{"id":"chisel"},{"id":"matrix"},{"id":"rathole"},{"id":"ctunnel","version":"2.0.0"}]`); err != nil {
		t.Fatal(err)
	}
	seedArtifact(t, s, "ctunnel", "amd64", "2.0.0", 100)
	resp, body = enable(agIr, "ctunnel")
	if resp.StatusCode != 200 {
		t.Fatalf("ctunnel enable: %d %s", resp.StatusCode, body)
	}

	// 4. An engine ALREADY installed on the agent keeps its enable path
	// (re-enable / Update cycle) — the gate only stops NEW installs.
	markInstalled(agIr, "frp", "v1")
	resp, body = enable(agIr, "frp")
	if resp.StatusCode != 200 {
		t.Fatalf("re-enable of installed frp: %d %s", resp.StatusCode, body)
	}

	// 5. The engines payload carries the same verdict for the affordances:
	// not-installed untested engines are blocked with the honest reason,
	// installed ones (and matrix/ctunnel) are enableable.
	d := meshGetMap(t, c, srv, "/api/ui/agents/"+agIr+"/engines")
	rows := map[string]map[string]any{}
	for _, raw := range d["engines"].([]any) {
		m := raw.(map[string]any)
		rows[m["engine"].(string)] = m
	}
	if r := rows["wst"]; r == nil || r["can_enable"] != false ||
		!strings.Contains(gateBlockText(r["block_reason"]), "not yet tested") {
		t.Fatalf("wst row must be blocked as untested: %v", r)
	}
	if r := rows["frp"]; r == nil || r["can_enable"] != true {
		t.Fatalf("installed frp row must stay enableable: %v", r)
	}
	if r := rows["matrix"]; r == nil || r["can_enable"] != true {
		t.Fatalf("matrix row must stay enableable: %v", r)
	}
	if r := rows["ctunnel"]; r == nil || r["can_enable"] != true {
		t.Fatalf("ctunnel row must stay enableable: %v", r)
	}
}

// gateBlockText renders an any block_reason (nil when unblocked).
func gateBlockText(v any) string {
	if v == nil {
		return ""
	}
	if s, ok := v.(string); ok {
		return s
	}
	b, _ := json.Marshal(v)
	return string(b)
}
