package panel

// Only CTunnel is eligible for fresh installation or new managed configs.
// Existing legacy records remain observable and maintainable.

import (
	"encoding/json"
	"net/http"
	"strings"
	"testing"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
	"github.com/Dark-modem/quantum-protocol"
)

func TestNewManagedCoreRestriction(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	l, r, a, b := uiSeedWorld(t, s)
	c := meshSession(t)
	before, err := s.GetTunnelByKey("tl-a")
	if err != nil {
		t.Fatal(err)
	}
	for _, url := range []string{"/api/ui/agents/" + a, "/api/ui/agents/" + a + "/engines"} {
		inv := meshGetMap(t, c, srv, url)
		found := false
		for _, raw := range inv["engines"].([]any) {
			row := raw.(map[string]any)
			if row["engine"] == "matrix" {
				found = true
				if row["can_enable"] != false {
					t.Errorf("%s offers fresh Matrix: %v", url, row["can_enable"])
				}
			}
		}
		if !found {
			t.Fatal("legacy engine disappeared from inventory")
		}
	}
	resp, body := meshPutRaw(t, c, srv, "POST", "/api/ui/agents/"+a+"/engines/matrix/enable", nil)
	if resp.StatusCode != 409 || !strings.Contains(body, "E-ENGINE-UNTESTED") {
		t.Errorf("fresh Matrix enable: %d", resp.StatusCode)
	}
	if j, found, e := s.EngineInstallJob(a, "matrix"); e != nil || found {
		t.Errorf("refusal created a job: %+v %v", j, e)
	}
	if desired, e := s.AgentEngineDesired(a, "matrix"); e != nil || desired {
		t.Error("refusal changed desired flag")
	}
	// Already installed does not authorize a NEW configuration. Even a
	// disabled draft or a mixed-slot generator must not create partial rows.
	for _, id := range []string{a, b} {
		if e := s.UpsertAgentEngine(store.AgentEngine{AgentID: id, Engine: "matrix", Installed: true, Desired: true, Version: "legacy"}); e != nil {
			t.Fatal(e)
		}
	}
	ls, _ := s.GetServer(l)
	rs, _ := s.GetServer(r)
	for _, tc := range []struct {
		route, method string
		body          any
	}{
		{"/api/mesh/tunnels", "POST", map[string]any{"topology_id": before.TopologyID, "local_server_id": l, "remote_server_id": r, "engine": "matrix", "tunnel_key": "new-denied", "enabled": false}},
		{"/api/mesh/tunnels/" + itoa64(before.ID), "PATCH", map[string]any{"engine": "matrix", "enabled": false}},
		{"/api/mesh/topologies/generate", "POST", TopoGenRequest{Name: "mixed-denied", IranServers: []int64{l}, ForeignServers: []int64{r}, TunnelsPerPair: 2, Engines: []string{"ctunnel", "matrix"}}},
		{"/api/ui/topologies/generate", "POST", TopoGenRequest{Name: "legacy-denied", IranServers: []int64{l}, ForeignServers: []int64{r}, TunnelsPerPair: 1, Engines: []string{"chisel"}}},
		{"/api/mesh/topologies/dc", "POST", map[string]any{"name": "dc-denied", "iran": map[string]any{"datacenter_id": ls.DatacenterID, "agent_ids": []string{a}}, "foreign": map[string]any{"datacenter_id": rs.DatacenterID, "agent_ids": []string{b}}, "engine": "matrix", "push": true}},
	} {
		resp, body := meshPutRaw(t, c, srv, tc.method, tc.route, tc.body)
		if resp.StatusCode != 409 || !strings.Contains(body, "E-ENGINE-UNTESTED") {
			t.Errorf("%s accepted/refused incorrectly: %d", tc.route, resp.StatusCode)
		}
	}
	after, e := s.GetTunnel(before.ID)
	tops, te := s.ListTopologies()
	tuns, ue := s.ListTunnels(before.TopologyID)
	if e != nil || te != nil || ue != nil || after != before || len(tops) != 1 || len(tuns) != 2 {
		t.Fatalf("refusal changed existing data: legacy=%+v topologies=%d tunnels=%d", after, len(tops), len(tuns))
	}
}

func TestDCWizardRejectsLegacyCoreBeforeWriting(t *testing.T) {
	s, srv, dc, ag := dcWizSeed(t)
	code, out := dcPost(t, srv, meshSession(t), `{"name":"prohibited","engine":"matrix","push":true,"iran":{"datacenter_id":`+itoa64(dc["dcA"])+`,"agent_ids":["`+ag["iran1"]+`"]},"foreign":{"datacenter_id":`+itoa64(dc["dcF"])+`,"agent_ids":["`+ag["fr1"]+`"]}}`)
	tops, e := s.ListTopologies()
	if code != 409 || out["error_code"] != "E-ENGINE-UNTESTED" || e != nil || len(tops) != 0 {
		t.Fatalf("valid legacy generation: HTTP %d code=%v rows=%d", code, out["error_code"], len(tops))
	}
}

func TestRestrictedManagedWritersPreserveLegacyRows(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	l, r, a, _ := uiSeedWorld(t, s)
	c := meshSession(t)
	prior, err := s.GetTunnelByKey("tl-a")
	if err != nil {
		t.Fatal(err)
	}
	fresh := prior
	fresh.TunnelKey = "new-legacy"
	if _, e := s.UpsertManagedTunnel(fresh); e == nil {
		t.Error("managed writer created a new legacy row")
	}
	target := prior
	target.Engine = "ctunnel"
	if _, e := s.UpsertManagedTunnel(target); e == nil {
		t.Error("managed create overwrote legacy engine at existing key")
	}
	v, e := s.AgentV2(a)
	if e != nil {
		t.Fatal(e)
	}
	if queued, _, e := s.QueueEngineInstall(a, l, v, `{"revision":"24","engines":[{"id":"matrix","enabled":true}]}`, "matrix"); e == nil || queued {
		t.Error("install store claimed fresh Matrix")
	}
	if _, e := GenerateTopology(TopoGenRequest{Name: "direct-denied", IranServers: []int64{l}, ForeignServers: []int64{r}, TunnelsPerPair: 2, Engines: []string{"ctunnel", "matrix"}}); e == nil {
		t.Error("generator accepted a mixed batch")
	}
	ts, _ := s.ListTopologies()
	if len(ts) != 1 {
		t.Error("generator left partial group")
	}
	if _, e := s.DB().Exec(`UPDATE topologies SET enabled=0 WHERE id=?`, prior.TopologyID); e != nil {
		t.Fatal(e)
	}
	if _, e := GenerateTopology(TopoGenRequest{Name: "main", IranServers: []int64{l}, ForeignServers: []int64{r}, TunnelsPerPair: 1, Engines: []string{"ctunnel"}, Enabled: true}); e == nil {
		t.Error("new generator changed a legacy group")
	}
	group, _ := s.GetTopology(prior.TopologyID)
	if group.Enabled {
		t.Error("generator turned on an existing group")
	}
	resp, _ := meshPutRaw(t, c, srv, "PATCH", "/api/mesh/tunnels/"+itoa64(prior.ID), map[string]any{"engine": "ctunnel"})
	if resp.StatusCode == 200 {
		t.Error("reclassified legacy tunnel")
	}
	after, _ := s.GetTunnel(prior.ID)
	if after != prior {
		t.Fatalf("legacy row changed: %s => %s", prior.Engine, after.Engine)
	}
}

func TestNoEngineDCRerunDoesNotEnableLegacyTopology(t *testing.T) {
	s, srv, dc, ag := dcWizSeed(t)
	id, e := s.UpsertTopology(store.Topology{Name: "legacy-off", Enabled: false})
	if e != nil {
		t.Fatal(e)
	}
	_, e = s.UpsertTunnel(store.Tunnel{TopologyID: id, TunnelKey: "old", LocalServerID: dc["svIr1"], RemoteServerID: dc["svFr"], Engine: "matrix", Enabled: true})
	if e != nil {
		t.Fatal(e)
	}
	code, _ := dcPost(t, srv, meshSession(t), `{"name":"legacy-off","iran":{"datacenter_id":`+itoa64(dc["dcA"])+`,"agent_ids":["`+ag["iran1"]+`"]},"foreign":{"datacenter_id":`+itoa64(dc["dcF"])+`,"agent_ids":["`+ag["fr1"]+`"]}}`)
	group, e := s.GetTopology(id)
	if code != 200 || e != nil || group.Enabled {
		t.Fatalf("membership-only create changed power: HTTP %d enabled=%t err=%v", code, group.Enabled, e)
	}
}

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

	// Matrix no longer has a fresh-install exception for its kernel tooling.
	resp, body = enable(agIr, "matrix")
	if resp.StatusCode != 409 || !strings.Contains(body, "E-ENGINE-UNTESTED") {
		t.Fatalf("fresh matrix was not refused: %d %s", resp.StatusCode, body)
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
		!strings.Contains(gateBlockText(r["block_reason"]), "Only CTunnel") {
		t.Fatalf("wst row must be blocked as untested: %v", r)
	}
	if r := rows["frp"]; r == nil || r["can_enable"] != true {
		t.Fatalf("installed frp row must stay enableable: %v", r)
	}
	if r := rows["matrix"]; r == nil || r["can_enable"] != false {
		t.Fatalf("fresh matrix row must be blocked: %v", r)
	}
	if r := rows["ctunnel"]; r == nil || r["can_enable"] != true {
		t.Fatalf("ctunnel row must stay enableable: %v", r)
	}
	markInstalled(agIr, "matrix", "legacy")
	resp, body = enable(agIr, "matrix")
	if resp.StatusCode != 200 {
		t.Fatalf("maintenance of installed Matrix refused: %d %s", resp.StatusCode, body)
	}
	if _, found, e := s.EngineInstallJob(agIr, "matrix"); found || e != nil {
		t.Fatal("maintenance created a fresh Matrix install job")
	}
}

// Synthetic, already-supported hello/report and artifact inputs; nothing
// downloads or installs in these job/handler tests.
func seedStockInstallInput(t *testing.T, s *store.Store, id string) {
	t.Helper()
	if err := s.UpsertAgentEngine(store.AgentEngine{AgentID: id, Engine: "ctunnel"}); err != nil {
		t.Fatal(err)
	}
	seedArtifact(t, s, "ctunnel", "amd64", "2.0.0", 100)
}

// Two tabs can both reach the route before either gets a response. Count
// deliveries at the live loopback socket and in the real dispatch audit.
func TestEngineInstallConcurrentEnableOneDispatch(t *testing.T) {
	f := e2eSetup(t)
	offlineSeed(t, f, "install-race")
	id, key := f.enrollLinkCatalog(t, "install-race", f.iran[0])
	seedStockInstallInput(t, f.s, id)
	rec := startHubRecorder(dialFakeAgentV2(t, f.srv, id, key))
	defer rec.close()
	const tabs = 6
	ready, results := make(chan struct{}), make(chan int, tabs)
	for range tabs {
		go func() { <-ready; results <- engineEnableRequest(t, id, "ctunnel").Code }()
	}
	close(ready)
	for range tabs {
		if code := <-results; code < 200 || code >= 300 {
			t.Errorf("duplicate enable: %d", code)
		}
	}
	waitForCount(t, rec, 1, 3*time.Second)
	if pushes := auditCount(t, f.s); pushes != 1 {
		t.Errorf("concurrent requests dispatched %d documents, want one (socket saw %d)", pushes, rec.count())
	}
	before, _, err := f.s.AdvanceEngineInstallJob(id, "ctunnel", 60, "agent read the document")
	if err != nil {
		t.Fatal(err)
	}
	w := engineEnableRequest(t, id, "ctunnel")
	after, ok, err := f.s.EngineInstallJob(id, "ctunnel")
	if w.Code >= 300 || err != nil || !ok || after != before || auditCount(t, f.s) != 1 {
		t.Fatalf("repeated enable changed the attempt: code=%d before=%+v after=%+v err=%v", w.Code, before, after, err)
	}
}

func TestEngineInstallRejectsUnrecordedOrUndeliverableStart(t *testing.T) {
	for _, failure := range []string{"job write", "v1 session", "queue error"} {
		t.Run(failure, func(t *testing.T) {
			s := engineSyncFixture(t)
			seedStockInstallInput(t, s, "agt_es")
			switch failure {
			case "job write":
				if _, err := s.DB().Exec(`CREATE TRIGGER refuse_job BEFORE INSERT ON engine_install_jobs BEGIN SELECT RAISE(ABORT,'job unavailable'); END`); err != nil {
					t.Fatal(err)
				}
			case "v1 session":
				if err := s.SetAgentV2Session("agt_es", 1, ""); err != nil {
					t.Fatal(err)
				}
			case "queue error":
				if _, err := s.DB().Exec(`CREATE TRIGGER refuse_queue BEFORE UPDATE OF desired_v2 ON agents BEGIN SELECT RAISE(ABORT,'queue unavailable'); END`); err != nil {
					t.Fatal(err)
				}
			}
			w := engineEnableRequest(t, "agt_es", "ctunnel")
			job, found, err := s.EngineInstallJob("agt_es", "ctunnel")
			state, serr := s.AgentV2("agt_es")
			wantCode := "E-STORE"
			if failure == "v1 session" {
				wantCode = "E-VALIDATION"
			}
			if !strings.Contains(w.Body.String(), wantCode) {
				t.Fatalf("%s failed at the wrong gate: %d %s", failure, w.Code, w.Body.String())
			}
			if w.Code < 400 || !json.Valid(w.Body.Bytes()) || strings.Contains(w.Body.String(), `"status":"ok"`) || err != nil || serr != nil || state.DesiredV2 != "" || (found && job.State != "failed") {
				t.Fatalf("invalid acceptance: status=%d body=%s job=%+v found=%v pending=%v err=%v/%v", w.Code, w.Body.String(), job, found, state.DesiredV2 != "", err, serr)
			}
		})
	}
}

func TestEngineInstallRetryUsesNewRevisionAndFencesReports(t *testing.T) {
	s := engineSyncFixture(t)
	seedStockInstallInput(t, s, "agt_es")
	const id, engine = "agt_es", "ctunnel"
	start := func() string {
		t.Helper()
		w := engineEnableRequest(t, id, engine)
		var body struct {
			Push struct {
				Revision string
				Queued   bool
			}
		}
		if w.Code != 200 || json.Unmarshal(w.Body.Bytes(), &body) != nil || !body.Push.Queued || body.Push.Revision == "" {
			t.Fatalf("expected durable offline request: %d %s", w.Code, w.Body.String())
		}
		return body.Push.Revision
	}
	state := func(want string) {
		t.Helper()
		j, ok, err := s.EngineInstallJob(id, engine)
		if err != nil || !ok || j.State != want {
			t.Fatalf("expected %s, got %+v err=%v", want, j, err)
		}
	}
	report := func(rev string, installed bool, lastErr string) {
		ingestUISections(s, id, &protocol.StateReportV2{AppliedRevision: rev, EngineStatus: []protocol.EngineStatusReport{{Engine: engine, Enabled: true, Installed: installed, LastError: lastErr}}}, time.Now().Unix())
	}
	first := start()
	meshHandleAckV2(id, first, false, "document rejected")
	state("failed")
	second := start()
	if first == second {
		t.Fatal("retry reused the failed revision")
	}
	meshHandleAckV2(id, first, false, "late rejection")
	report(first, false, "old failure")
	report(first, true, "")
	report("", true, "")
	meshHandleAckV2(id, second, true, "")
	state("running") // ACK of a document does not prove installation
	report(second, true, "install verification failed")
	state("failed")
	report(second, false, "")
	third := start()
	report(third, true, "") // the report may arrive before the ACK
	state("done")
	meshHandleAckV2(id, third, false, "late rejection")
	state("done")
}

func TestEngineInstallOnLinkedServerBeforeFirstTunnel(t *testing.T) {
	s := engineSyncFixture(t)
	seedStockInstallInput(t, s, "agt_es")
	tun, err := s.GetTunnelByKey("tl_es_1")
	if err != nil {
		t.Fatal(err)
	}
	if err := s.DeleteTunnel(tun.ID); err != nil {
		t.Fatal(err)
	}
	w := engineEnableRequest(t, "agt_es", "ctunnel")
	d, ok := meshPendingDesiredV2("agt_es")
	if w.Code != 200 || !ok || len(d.Tunnels) != 0 || len(d.Engines) != 1 || d.Engines[0].ID != "ctunnel" || !d.Engines[0].Enabled {
		t.Fatalf("first install must queue an engine-only document: code=%d body=%s doc=%+v", w.Code, w.Body.String(), d)
	}
}

func TestInstallDisableAndOrphanRecovery(t *testing.T) {
	for _, scenario := range []string{"active", "untracked", "bad evidence"} {
		t.Run(scenario, func(t *testing.T) {
			srv := uiServer(t)
			s := meshStoreMust(t)
			_, _, id, _ := uiSeedWorld(t, s)
			c := meshSession(t)
			engine := "matrix" // pre-policy orphan
			if scenario == "active" {
				engine = "ctunnel"
				seedStockInstallInput(t, s, id)
			}
			p := "/api/ui/agents/" + id + "/engines/" + engine + "/"
			if scenario == "active" {
				if r, _ := meshPutRaw(t, c, srv, "POST", p+"enable", nil); r.StatusCode != 200 {
					t.Fatal(r.StatusCode)
				}
			} else {
				if e := s.SetAgentEngineDesired(id, engine, true); e != nil {
					t.Fatal(e)
				}
				if e := s.StartEngineInstallJob(id, engine, 60, "legacy"); e != nil {
					t.Fatal(e)
				}
				if scenario == "bad evidence" {
					if e := s.SetPendingDesiredV2(id, "bad json"); e != nil {
						t.Fatal(e)
					}
				}
			}
			before, _, _ := s.EngineInstallJob(id, engine)
			v, _ := s.AgentV2(id)
			if r, _ := meshPutRaw(t, c, srv, "POST", p+"disable", nil); r.StatusCode != 409 {
				t.Errorf("disable must refuse running job: %d", r.StatusCode)
			}
			cur, _ := s.AgentV2(id)
			if cur != v {
				t.Error("refusal replaced desired state")
			}
			if d, _ := s.AgentEngineDesired(id, engine); !d {
				t.Error("refusal cleared enabled flag")
			}
			r, _ := meshPutRaw(t, c, srv, "POST", p+"enable?recover=orphan", nil)
			j, _, e := s.EngineInstallJob(id, engine)
			cur, _ = s.AgentV2(id)
			if cur != v {
				t.Error("recovery dispatched a document")
			}
			if scenario == "untracked" {
				if r.StatusCode != 200 || e != nil || j.State != "failed" || j.FinishedAt == 0 || j.Percent != 60 {
					t.Fatalf("audited local recovery expected: code=%d job=%+v", r.StatusCode, j)
				}
			} else if r.StatusCode != 409 || e != nil || j != before {
				t.Fatalf("uncertain or active job recovered: %d %+v", r.StatusCode, j)
			}
		})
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
