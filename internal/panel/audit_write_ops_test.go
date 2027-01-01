package panel

// audit_write_ops_test.go — TW-BACKEND1-48: agent/topology/tunnel write
// operations record who did what to which resource in the domain audit
// log (rename, tunnel weight, engine enable/disable — the UI siblings
// that were missing entries their mesh twins/siblings already wrote),
// and a mutation refused for lack of a valid session is recorded in the
// security audit log with an unknown actor. Failed handler attempts
// keep recording through api_mutation status; they must not fabricate
// a domain success entry.

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

type auditRow struct {
	Actor  string
	Detail string
}

func auditRowsFor(t *testing.T, s *store.Store, action string) []auditRow {
	t.Helper()
	rows, err := s.DB().Query(
		`SELECT actor, detail FROM audit_log WHERE action = ? ORDER BY rowid`, action)
	if err != nil {
		t.Fatal(err)
	}
	defer rows.Close()
	var out []auditRow
	for rows.Next() {
		var r auditRow
		if err := rows.Scan(&r.Actor, &r.Detail); err != nil {
			t.Fatal(err)
		}
		out = append(out, r)
	}
	if err := rows.Err(); err != nil {
		t.Fatal(err)
	}
	return out
}

func setAuditOperator(t *testing.T) {
	t.Helper()
	old := cfg.Username
	cfg.Username = "audit-op"
	t.Cleanup(func() { cfg.Username = old })
}

func TestRejectedMutationIsAuditedWithUnknownActor(t *testing.T) {
	withTempConfig(t)
	_ = os.Remove(auditLogPath())
	h := requireAuth(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	})

	// No session cookie: a refused write attempt is recorded, without
	// the query string (which may carry secrets).
	rr := httptest.NewRecorder()
	h(rr, httptest.NewRequest("POST",
		"/api/ui/agents/agt_x/rename?token=SUPERSECRET", nil))
	if rr.Code == http.StatusOK {
		t.Fatal("unauthenticated mutation must be refused")
	}
	b, _ := os.ReadFile(auditLogPath())
	log := string(b)
	if !strings.Contains(log, "EVENT=auth_rejected") ||
		!strings.Contains(log, `user="unknown"`) ||
		!strings.Contains(log, "method=POST path=/api/ui/agents/agt_x/rename reason=missing_session") {
		t.Fatalf("rejected mutation not audited:\n%s", log)
	}
	if strings.Contains(log, "SUPERSECRET") {
		t.Fatal("query string must never reach the audit log")
	}

	// A bogus session is recorded as invalid, still actor unknown.
	rr = httptest.NewRecorder()
	req := httptest.NewRequest("DELETE", "/api/ui/agents/agt_x", nil)
	req.AddCookie(&http.Cookie{Name: "gre_session", Value: "bogus-session"})
	h(rr, req)
	b, _ = os.ReadFile(auditLogPath())
	if !strings.Contains(string(b),
		"method=DELETE path=/api/ui/agents/agt_x reason=invalid_session") {
		t.Fatalf("invalid-session mutation not audited:\n%s", b)
	}

	// Safe methods are not recorded, matching auditMutation.
	before := strings.Count(string(b), "auth_rejected")
	rr = httptest.NewRecorder()
	h(rr, httptest.NewRequest("GET", "/api/ui/agents", nil))
	b, _ = os.ReadFile(auditLogPath())
	if got := strings.Count(string(b), "auth_rejected"); got != before {
		t.Fatalf("GET must not add auth_rejected entries: %d -> %d", before, got)
	}
}

func TestUIWeightAndEngineWritesAreDomainAudited(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, _ := uiSeedWorld(t, s)
	setAuditOperator(t)
	c := meshSession(t)

	topos, err := s.ListTopologies()
	if err != nil || len(topos) != 1 {
		t.Fatal(topos, err)
	}
	tun, err := s.GetTunnelByKey("tl-a")
	if err != nil {
		t.Fatal(err)
	}
	weightPath := fmt.Sprintf("/api/ui/topologies/%d/tunnels/tl-a/weight", topos[0].ID)
	resp, body := meshPutRaw(t, c, srv, "POST", weightPath,
		map[string]any{"weight": 70})
	if resp.StatusCode != 200 {
		t.Fatalf("weight set: %d %s", resp.StatusCode, body)
	}
	rows := auditRowsFor(t, s, "mesh.weight.set")
	if len(rows) != 1 || rows[0].Actor != "audit-op" ||
		!strings.Contains(rows[0].Detail, fmt.Sprintf(`"tunnel_id":%d`, tun.ID)) ||
		!strings.Contains(rows[0].Detail, `"weight":70`) {
		t.Fatalf("weight audit rows: %+v", rows)
	}

	// A refused weight must not fabricate a domain success entry.
	resp, _ = meshPutRaw(t, c, srv, "POST", weightPath,
		map[string]any{"weight": 1001})
	if resp.StatusCode == 200 {
		t.Fatal("out-of-range weight must be refused")
	}
	if rows := auditRowsFor(t, s, "mesh.weight.set"); len(rows) != 1 {
		t.Fatalf("failed weight added audit rows: %+v", rows)
	}

	// Engine enable/disable record the agent and engine.
	if _, err := s.UpsertEngineArtifact(store.EngineArtifact{
		Engine: "rathole", Version: "v3", Goos: "linux", Goarch: "amd64",
		Artifact: "rathole-linux-amd64", SHA256: "beef", Size: 1,
		Signature: "c2ln", UploadedAt: time.Now().Unix(),
	}); err != nil {
		t.Fatal(err)
	}
	if err := s.UpsertAgentEngine(store.AgentEngine{AgentID: agIr,
		Engine: "rathole", Installed: true, Version: "v3",
		UpdatedAt: time.Now().Unix()}); err != nil {
		t.Fatal(err)
	}
	resp, body = meshPutRaw(t, c, srv, "POST",
		"/api/ui/agents/"+agIr+"/engines/rathole/enable", nil)
	if resp.StatusCode != 200 {
		t.Fatalf("engine enable: %d %s", resp.StatusCode, body)
	}
	rows = auditRowsFor(t, s, "mesh.agent.engine_enable")
	if len(rows) != 1 || rows[0].Actor != "audit-op" ||
		!strings.Contains(rows[0].Detail, `"engine":"rathole"`) ||
		!strings.Contains(rows[0].Detail, agIr) {
		t.Fatalf("enable audit rows: %+v", rows)
	}
	resp, body = meshPutRaw(t, c, srv, "POST",
		"/api/ui/agents/"+agIr+"/engines/rathole/disable", nil)
	if resp.StatusCode != 200 {
		t.Fatalf("engine disable: %d %s", resp.StatusCode, body)
	}
	rows = auditRowsFor(t, s, "mesh.agent.engine_disable")
	if len(rows) != 1 || rows[0].Actor != "audit-op" ||
		!strings.Contains(rows[0].Detail, `"engine":"rathole"`) {
		t.Fatalf("disable audit rows: %+v", rows)
	}

	// The new actions carry human summaries in the audit read API.
	entries, err := uiStoreHandle{s}.auditViewList("", "", "", 0, 0, 100)
	if err != nil {
		t.Fatal(err)
	}
	summary := map[string]string{}
	for _, e := range entries {
		summary[e.Action] = e.Summary
	}
	for _, action := range []string{
		"mesh.weight.set", "mesh.agent.engine_enable", "mesh.agent.engine_disable"} {
		if summary[action] == "" {
			t.Fatalf("%s summary missing: %v", action, summary)
		}
	}
}

func TestUIAgentRenameIsDomainAudited(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	setAuditOperator(t)
	c := meshSession(t)

	code, mint := mint26(t, srv, `{"role":"iran"}`)
	if code != 200 {
		t.Fatal(code)
	}
	if code := enroll26(t, srv, mint["token"].(string), "Audit Node"); code != 200 {
		t.Fatal(code)
	}
	agents, err := s.ListAgents()
	if err != nil || len(agents) != 1 {
		t.Fatal(agents, err)
	}
	id := agents[0].ID
	resp, body := meshPutRaw(t, c, srv, "POST",
		"/api/ui/agents/"+id+"/rename", map[string]any{"name": "Audit Node Renamed"})
	if resp.StatusCode != 200 {
		t.Fatalf("rename: %d %s", resp.StatusCode, body)
	}
	rows := auditRowsFor(t, s, "mesh.agent.rename")
	if len(rows) != 1 || rows[0].Actor != "audit-op" ||
		!strings.Contains(rows[0].Detail, id) ||
		!strings.Contains(rows[0].Detail, "Audit Node Renamed") {
		t.Fatalf("rename audit rows: %+v", rows)
	}

	// A refused rename adds no domain entry.
	resp, _ = meshPutRaw(t, c, srv, "POST",
		"/api/ui/agents/"+id+"/rename", map[string]any{"name": "  "})
	if resp.StatusCode == 200 {
		t.Fatal("empty rename must be refused")
	}
	if rows := auditRowsFor(t, s, "mesh.agent.rename"); len(rows) != 1 {
		t.Fatalf("failed rename added audit rows: %+v", rows)
	}
}

// Backend Developer #1 (TW-BACKEND1-102): safe methods refused for lack
// of a session are not recorded as rejected mutations, while a refused
// PUT is, matching auditRejectedMutation's method switch.
func TestRejectedSafeMethodNotAuditedButPutIs(t *testing.T) {
	withTempConfig(t)
	_ = os.Remove(auditLogPath())
	h := requireAuth(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	})

	rr := httptest.NewRecorder()
	h(rr, httptest.NewRequest("GET", "/api/ui/agents", nil))
	if rr.Code == http.StatusOK {
		t.Fatal("unauthenticated GET must be refused")
	}
	b, _ := os.ReadFile(auditLogPath())
	if strings.Contains(string(b), "EVENT=auth_rejected") {
		t.Fatalf("safe method must not be audited as rejected mutation:\n%s", b)
	}

	rr = httptest.NewRecorder()
	h(rr, httptest.NewRequest("PUT", "/api/ui/agents/agt_x", nil))
	if rr.Code == http.StatusOK {
		t.Fatal("unauthenticated PUT must be refused")
	}
	b, _ = os.ReadFile(auditLogPath())
	if !strings.Contains(string(b),
		"method=PUT path=/api/ui/agents/agt_x reason=missing_session") {
		t.Fatalf("rejected PUT not audited:\n%s", b)
	}
}
