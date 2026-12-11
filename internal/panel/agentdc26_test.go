package panel

// agentdc26_test.go — BACKEND-26 (UI-API-REQUESTS §9): the add-agent wizard
// collects a datacenter on token mint; the backend applies it to the
// enrolled agent's server record so the agents rows carry
// a.server.datacenter (+ datacenter_en everywhere dc names are served),
// exactly like seeded data. Legacy agents (no datacenter on the token)
// stay unlinked, pre-26 behavior.

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func mint26(t *testing.T, srv *httptest.Server, body string) (int, map[string]any) {
	t.Helper()
	client := meshSession(t)
	req, _ := http.NewRequest(http.MethodPost, srv.URL+"/api/agents/tokens", strings.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	resp, err := client.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	var out map[string]any
	_ = json.NewDecoder(resp.Body).Decode(&out)
	return resp.StatusCode, out
}

func enroll26(t *testing.T, srv *httptest.Server, token, name string) int {
	t.Helper()
	body := `{"name":"` + name + `","hostname":"h26","os":"linux","arch":"amd64","version":"v26","caps":[]}`
	req, _ := http.NewRequest(http.MethodPost, srv.URL+"/api/agents/enroll", strings.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set(agentEnrollHeader, token)
	resp, err := srv.Client().Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	return resp.StatusCode
}

func uiGet26(t *testing.T, srv *httptest.Server, path string) map[string]any {
	t.Helper()
	client := meshSession(t)
	resp, err := client.Get(srv.URL + path)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	var out map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
		t.Fatal(err)
	}
	return out
}

func TestAgentNamesNormalizedAtEnrollmentAndRename(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	c := meshSession(t)
	mint := func() string {
		t.Helper()
		code, body := mint26(t, srv, `{"role":"iran"}`)
		if code != 200 {
			t.Fatal(code)
		}
		return body["token"].(string)
	}
	if code := enroll26(t, srv, mint(), "Node   West"); code != 200 {
		t.Fatal(code)
	}
	token := mint()
	if code := enroll26(t, srv, token, "  nOdE West  "); code != 409 {
		t.Fatalf("normalized duplicate accepted: %d", code)
	}
	if code := enroll26(t, srv, token, "East"); code != 200 {
		t.Fatalf("refusal consumed token: %d", code)
	}
	agents, err := s.ListAgents()
	if err != nil || len(agents) != 2 {
		t.Fatal(len(agents), err)
	}
	var id string
	for _, ag := range agents {
		if ag.Name == "East" {
			id = ag.ID
		}
	}
	resp, _ := meshPutRaw(t, c, srv, "POST", "/api/ui/agents/"+id+"/rename", map[string]any{"name": "node WeSt"})
	if resp.StatusCode != 409 {
		t.Errorf("duplicate rename: %d", resp.StatusCode)
	}
	ag, err := s.GetAgent(id)
	if err != nil || ag.Name != "East" {
		t.Errorf("mirror changed: %+v %v", ag, err)
	}
	regs, _, err := agentRegistryLoad()
	if err != nil {
		t.Fatal(err)
	}
	for _, rec := range regs {
		if rec.ID == id && rec.Name != "East" {
			t.Fatal("registry partially renamed")
		}
	}
	// Failure to persist a rename must preserve the enrolled credential.
	if _, err = s.DB().Exec(`CREATE TRIGGER refuse_rename BEFORE UPDATE OF name ON agents BEGIN SELECT RAISE(ABORT,'fixture storage failure'); END`); err != nil {
		t.Fatal(err)
	}
	resp, _ = meshPutRaw(t, c, srv, "POST", "/api/ui/agents/"+id+"/rename", map[string]any{"name": "new-name"})
	regs, _, err = agentRegistryLoad()
	if resp.StatusCode < 500 || err != nil || len(regs) != 2 {
		t.Fatalf("failed rename: HTTP %d identities=%d err=%v", resp.StatusCode, len(regs), err)
	}
	for _, rec := range regs {
		if rec.ID == id && rec.Name != "East" {
			t.Fatal("failed SQL rename changed credential record")
		}
	}
}

// The operator's enrollment datacenter does not confer a server link.
func TestTokenDatacenterMintEnrollAgentsRow(t *testing.T) {
	srv := uiServer(t)
	st := meshStoreMust(t)

	stCode, out := mint26(t, srv, `{"role":"iran","label":"dc26","expires_days":7,"datacenter":"تهران-آزادی"}`)
	if stCode != 200 {
		t.Fatalf("mint: %d %v", stCode, out)
	}
	token, _ := out["token"].(string)
	if token == "" {
		t.Fatalf("mint returned no token: %v", out)
	}
	if code := enroll26(t, srv, token, "tehran-1"); code != 200 {
		t.Fatalf("enroll: %d", code)
	}

	rows := uiGet26(t, srv, "/api/ui/agents")
	ags, _ := rows["agents"].([]any)
	var row map[string]any
	for _, raw := range ags {
		if m, ok := raw.(map[string]any); ok && m["name"] == "tehran-1" {
			row = m
		}
	}
	if row == nil {
		t.Fatalf("enrolled agent missing from the rows: %v", rows)
	}
	if row["linked"] != false || row["server"] != nil || row["datacenter"] != "تهران-آزادی" || row["datacenter_id"] == nil {
		t.Fatalf("new identity must have its datacenter but no server link: %v", row)
	}
	if rows, err := st.ListServers(); err != nil || len(rows) != 0 {
		t.Fatalf("enrollment created a server: %v %v", rows, err)
	}

	detail := uiGet26(t, srv, "/api/ui/agents/"+row["id"].(string))
	ag, _ := detail["agent"].(map[string]any)
	if ag == nil || ag["datacenter"] != "تهران-آزادی" {
		t.Fatalf("detail agent.datacenter missing/wrong: %v", detail["agent"])
	}

	// the datacenters row was find-or-created with the token role's kind
	dcs, err := st.ListDatacenters()
	if err != nil {
		t.Fatal(err)
	}
	found := false
	for _, dc := range dcs {
		if dc.Name == "تهران-آزادی" {
			found = true
			if dc.Kind != "iran" {
				t.Fatalf("auto-created datacenter kind = %q, want iran", dc.Kind)
			}
		}
	}
	if !found {
		t.Fatalf("the token's datacenter was not created: %+v", dcs)
	}
}

func TestEnrollmentDatacenterIDCannotAdoptReusedInventory(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, tok := mint26(t, srv, `{"role":"iran","datacenter":"Original"}`)
	if code := enroll26(t, srv, tok["token"].(string), "A"); code != 200 {
		t.Fatal(code)
	}
	regs, _ := agentTestLoadRegistry(t)
	id := regs[0].EnrollmentDCID
	if err := s.DeleteDatacenter(id); err != nil {
		t.Fatal(err)
	}
	other, e := s.UpsertDatacenter(store.Datacenter{Name: "Replacement", Kind: "foreign"})
	if e != nil || other != id {
		t.Fatalf("reuse fixture: %d,%v", other, e)
	}
	list := uiGet26(t, srv, "/api/ui/agents")["agents"].([]any)[0].(map[string]any)
	detail := uiGet26(t, srv, "/api/ui/agents/"+regs[0].ID)["agent"].(map[string]any)
	for _, row := range []map[string]any{list, detail} {
		if dc, exists := row["datacenter_id"]; !exists || dc != nil || row["datacenter"] != "Original" || row["linked"] != false {
			t.Errorf("stale enrollment label now references a different inventory record: id=%v label=%v", dc, row["datacenter"])
		}
	}
}

func TestConcurrentEnrollmentSpendsOnlyWinningToken(t *testing.T) {
	withTempConfig(t)
	s := meshStoreMust(t)
	_, a := agentTestCreateToken(t, "iran", 1)
	_, b := agentTestCreateToken(t, "iran", 1)
	type result struct {
		code  int
		token string
	}
	start := make(chan struct{})
	done := make(chan result, 2)
	enroll := func(token, name, peer string) int {
		req := httptest.NewRequest("POST", "/api/agents/enroll", strings.NewReader(`{"name":"`+name+`"}`))
		req.RemoteAddr = peer
		req.Header.Set(agentEnrollHeader, token)
		w := httptest.NewRecorder()
		handleAgentEnroll(w, req)
		return w.Code
	}
	for i, token := range []string{a, b} {
		go func() {
			<-start
			done <- result{enroll(token, []string{"A", "B"}[i], []string{"[2001:db8::5]:42", "[2001:0db8:0:0:0:0:0:5]:43"}[i]), token}
		}()
	}
	close(start)
	wins := 0
	loser := ""
	for range 2 {
		r := <-done
		switch r.code {
		case 200:
			wins++
		case 409:
			loser = r.token
		default:
			t.Fatal(r.code)
		}
	}
	if wins != 1 || loser == "" {
		t.Fatalf("two registrations claimed one canonical observed address: %d winners", wins)
	}
	if code := enroll(loser, "Other", "198.51.100.25:80"); code != 200 {
		t.Fatalf("losing token unusable: %d", code)
	}
	ags, e := s.ListAgents()
	if e != nil || len(ags) != 2 || ags[0].ServerID != 0 || ags[1].ServerID != 0 {
		t.Fatalf("wrong unlinked identity count: %d err=%v", len(ags), e)
	}
}

func TestEnrollmentCommitFailureRestoresToken(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, tok := mint26(t, srv, `{"role":"iran","datacenter":"New DC"}`)
	// A deferred FK fails on COMMIT, after registry publication, unlike a
	// BEFORE INSERT trigger. The same token must still work after repair.
	if _, err := s.DB().Exec(`CREATE TABLE fixture_guard (id INTEGER REFERENCES servers(id) DEFERRABLE INITIALLY DEFERRED);CREATE TRIGGER refuse_commit AFTER INSERT ON agents BEGIN INSERT INTO fixture_guard VALUES(-100); END`); err != nil {
		t.Fatal(err)
	}
	if code := enroll26(t, srv, tok["token"].(string), "node"); code != 503 {
		t.Fatalf("failed commit: %d", code)
	}
	ags, toks := agentTestLoadRegistry(t)
	rows, err := s.ListAgents()
	dcs, e := s.ListDatacenters()
	if err != nil || e != nil || len(rows) != 0 || len(ags) != 0 || len(dcs) != 0 || len(toks) != 1 || toks[0].UsedBy != "" {
		t.Fatalf("commit failure left partial enrollment: registry=%d tokens=%d spent=%v agents=%d dcs=%d err=%v/%v", len(ags), len(toks), len(toks) == 1 && toks[0].UsedBy != "", len(rows), len(dcs), err, e)
	}
	if _, err := s.DB().Exec(`DROP TRIGGER refuse_commit`); err != nil {
		t.Fatal(err)
	}
	if code := enroll26(t, srv, tok["token"].(string), "node"); code != 200 {
		t.Fatalf("retry: %d", code)
	}
}

func TestEnrollmentRejectsOccupiedInventoryWithoutSpendingToken(t *testing.T) {
	for _, tc := range []string{"server name", "server address", "agent name", "agent address", "dc role", "write failure"} {
		t.Run(tc, func(t *testing.T) {
			srv := uiServer(t)
			s := meshStoreMust(t)
			_, token := mint26(t, srv, `{"role":"iran","datacenter":"West"}`)
			name, addr := "New  Agent", "[::ffff:192.0.2.21]:10000"
			want := 409
			switch tc {
			case "server name", "server address":
				sv := store.Server{Name: "Spare", Role: "iran", Address: "192.0.2.33"}
				if tc == "server name" {
					sv.Name = " nEW Agent "
				} else {
					sv.Address = "192.0.2.21"
				}
				sid, e := s.UpsertServer(sv)
				if e != nil {
					t.Fatal(e)
				}
				tp, e := s.UpsertTopology(store.Topology{Name: "active-inventory", Enabled: true})
				if e != nil {
					t.Fatal(e)
				}
				if e = s.AddTopologyMember(tp, sid); e != nil {
					t.Fatal(e)
				}
			case "agent name", "agent address":
				a := store.Agent{ID: "existing", Name: "Another", PublicIP: "2001:db8::f"}
				if tc == "agent name" {
					a.Name = "New Agent"
				} else {
					a.PublicIP = "192.0.2.21"
				}
				if e := s.UpsertAgent(a); e != nil {
					t.Fatal(e)
				}
			case "dc role":
				if _, e := s.UpsertDatacenter(store.Datacenter{Name: "wEST", Kind: "foreign"}); e != nil {
					t.Fatal(e)
				}
			case "write failure":
				want = 503
				if _, e := s.DB().Exec(`CREATE TRIGGER fail_enroll BEFORE INSERT ON agents BEGIN SELECT RAISE(ABORT,'fixture'); END`); e != nil {
					t.Fatal(e)
				}
			}
			before, _ := s.ListAgents()
			servers, _ := s.ListServers()
			dcs, _ := s.ListDatacenters()
			req := httptest.NewRequest("POST", "/api/agents/enroll", strings.NewReader(`{"name":"`+name+`"}`))
			req.RemoteAddr = addr
			req.Header.Set(agentEnrollHeader, token["token"].(string))
			w := httptest.NewRecorder()
			handleAgentEnroll(w, req)
			regs, toks := agentTestLoadRegistry(t)
			after, _ := s.ListAgents()
			svAfter, _ := s.ListServers()
			dcAfter, _ := s.ListDatacenters()
			if w.Code != want || len(regs) != 0 || len(toks) != 1 || toks[0].UsedBy != "" || len(after) != len(before) || len(svAfter) != len(servers) || len(dcAfter) != len(dcs) {
				t.Fatalf("rejected enrollment must leave the token and both stores intact: status=%d want=%d registry=%d tokenSpent=%v mirror=%d servers=%d dcs=%d", w.Code, want, len(regs), len(toks) == 1 && toks[0].UsedBy != "", len(after), len(svAfter), len(dcAfter))
			}
		})
	}
}

// TestTokenDatacenterValidation — trim, empty = absent, >100 characters is
// refused (the documented bound).
func TestTokenDatacenterValidation(t *testing.T) {
	srv := uiServer(t)
	st := meshStoreMust(t)

	// 101 characters: refused
	code, _ := mint26(t, srv, `{"role":"iran","datacenter":"`+strings.Repeat("x", 101)+`"}`)
	if code != 400 {
		t.Fatalf("oversized datacenter must be refused, got %d", code)
	}
	// exactly 100: accepted
	code, out := mint26(t, srv, `{"role":"iran","datacenter":"`+strings.Repeat("x", 100)+`"}`)
	if code != 200 {
		t.Fatalf("100-character datacenter must mint, got %d %v", code, out)
	}
	// missing/empty: mints fine, persists nothing
	code, out = mint26(t, srv, `{"role":"foreign","datacenter":"   "}`)
	if code != 200 {
		t.Fatalf("empty datacenter must mint, got %d", code)
	}
	if code := enroll26(t, srv, out["token"].(string), "no-dc-agent"); code != 200 {
		t.Fatalf("enroll: %d", code)
	}
	rows := uiGet26(t, srv, "/api/ui/agents")
	ags, _ := rows["agents"].([]any)
	for _, raw := range ags {
		if m, ok := raw.(map[string]any); ok && m["name"] == "no-dc-agent" {
			if m["linked"] != false || m["server"] != nil {
				t.Fatalf("a datacenter-less token must leave the agent unlinked (pre-26 behavior): %v", m)
			}
		}
	}
	if dcs, _ := st.ListDatacenters(); len(dcs) != 0 {
		t.Fatalf("no datacenter row may be created for a dc-less token: %+v", dcs)
	}
}

// TestDatacenterEnServedAtAllSpots — the optional English name rides every
// listed serving spot: agents rows (a.server.datacenter_en), the detail
// object (agent.datacenter_en), topology members/remotes
// (tn.remote.datacenter_en), and the billing per-server rows
// (DatacenterEN). Legacy rows without dc names are unaffected.
func TestDatacenterEnServedAtAllSpots(t *testing.T) {
	srv := uiServer(t)
	st := meshStoreMust(t)

	// Seed: a bilingual iran dc + server + agent row (linked via the store's
	// link call, as the operator would), and a foreign dc for the remote.
	dcIr, err := st.UpsertDatacenter(store.Datacenter{Kind: "iran", Name: "تهران-آزادی", DatacenterEN: "Tehran-Azadi"})
	if err != nil {
		t.Fatal(err)
	}
	dcFr, err := st.UpsertDatacenter(store.Datacenter{Kind: "foreign", Name: "هتزنر", DatacenterEN: "Hetzner"})
	if err != nil {
		t.Fatal(err)
	}
	svIr, err := st.UpsertServer(store.Server{Name: "teh-26", Role: "iran", DatacenterID: dcIr})
	if err != nil {
		t.Fatal(err)
	}
	svFr, err := st.UpsertServer(store.Server{Name: "fra-26", Role: "foreign", DatacenterID: dcFr})
	if err != nil {
		t.Fatal(err)
	}
	if err := st.UpsertAgent(store.Agent{ID: "agt_dc26", Name: "teh-26", Role: "iran",
		Status: "online", Version: "v26", Arch: "amd64", OS: "linux", LastSeen: 1, ServerID: svIr}); err != nil {
		t.Fatal(err)
	}
	if err := st.LinkAgentServer("agt_dc26", svIr); err != nil {
		t.Fatal(err)
	}
	topo, err := st.UpsertTopology(store.Topology{Name: "topo-26", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	if err := st.AddTopologyMember(topo, svIr); err != nil {
		t.Fatal(err)
	}
	if err := st.AddTopologyMember(topo, svFr); err != nil {
		t.Fatal(err)
	}
	tun26, err := st.UpsertTunnel(store.Tunnel{TunnelKey: "tun-26", TopologyID: topo,
		LocalServerID: svIr, RemoteServerID: svFr, Engine: "chisel", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	// The billing per-server rows build from traffic streams: a server with
	// zero traffic has no row at all.
	if err := st.AddTrafficSample(store.TrafficSample{TunnelID: tun26, AgentID: "agt_dc26",
		At: time.Now().Unix(), WireRx: 1000, WireTx: 500, CountersKnown: true}); err != nil {
		t.Fatal(err)
	}

	// agents rows
	rows := uiGet26(t, srv, "/api/ui/agents")
	ags, _ := rows["agents"].([]any)
	var row map[string]any
	for _, raw := range ags {
		if m, ok := raw.(map[string]any); ok && m["name"] == "teh-26" {
			row = m
		}
	}
	if row == nil {
		t.Fatalf("seeded agent missing from the rows")
	}
	srvRef, _ := row["server"].(map[string]any)
	if srvRef == nil || srvRef["datacenter"] != "تهران-آزادی" || srvRef["datacenter_en"] != "Tehran-Azadi" {
		t.Fatalf("a.server.datacenter(+_en) wrong: %v", srvRef)
	}

	// detail object
	detail := uiGet26(t, srv, "/api/ui/agents/agt_dc26")
	ag, _ := detail["agent"].(map[string]any)
	if ag == nil || ag["datacenter"] != "تهران-آزادی" || ag["datacenter_en"] != "Tehran-Azadi" {
		t.Fatalf("agent.datacenter(+_en) wrong on the detail: %v", detail["agent"])
	}

	// topology members + tunnel remotes
	topoView := uiGet26(t, srv, "/api/ui/topologies/"+itoa26(topo))
	tuns, _ := topoView["tunnels"].([]any)
	var tunRemote map[string]any
	for _, raw := range tuns {
		if m, ok := raw.(map[string]any); ok && m["tunnel_key"] == "tun-26" {
			tunRemote, _ = m["remote_server"].(map[string]any)
		}
	}
	if tunRemote == nil || tunRemote["datacenter_en"] != "Hetzner" {
		t.Fatalf("tn.remote(.datacenter_en) wrong: %v", tunRemote)
	}
	members, _ := topoView["members"].(map[string]any)
	iranRows, _ := members["iran"].([]any)
	var memberDc any
	for _, raw := range iranRows {
		if m, ok := raw.(map[string]any); ok && m["name"] == "teh-26" {
			memberDc = m["datacenter_en"]
		}
	}
	if memberDc != "Tehran-Azadi" {
		t.Fatalf("topology member datacenter_en missing: %v", memberDc)
	}

	// billing per-server rows carry the English name
	dcs, servers, _, err := st.BillingReport(time.Now().Unix()-3600, time.Now().Unix()+3600)
	if err != nil {
		t.Fatal(err)
	}
	_ = dcs
	var bRow *store.BillingServerRow
	for i := range servers {
		if servers[i].Name == "teh-26" {
			bRow = &servers[i]
		}
	}
	if bRow == nil || bRow.DatacenterEN != "Tehran-Azadi" {
		t.Fatalf("billing per-server row lost datacenter_en: %+v", bRow)
	}
}

// TestDatacenterEnSurvivesBackupRestore — migration 8's column rides the
// backup bundle (the whole-db snapshot) and survives a wipe + restore.
func TestDatacenterEnSurvivesBackupRestore(t *testing.T) {
	_, passFile := backupTestEnv(t)
	dbPath := meshDBPath()
	disk, err := store.Open(dbPath)
	if err != nil {
		t.Fatal(err)
	}
	dcID, err := disk.UpsertDatacenter(store.Datacenter{Kind: "iran", Name: "تهران-آزادی", DatacenterEN: "Tehran-Azadi"})
	if err != nil {
		t.Fatal(err)
	}
	if err := disk.Close(); err != nil {
		t.Fatal(err)
	}

	bak := t.TempDir() + "/p26.qpbak"
	if rc := BackupCmd([]string{"--out", bak, "--passphrase-file", passFile}); rc != 0 {
		t.Fatal("backup failed")
	}
	// wipe the datacenter row + restore it from the bundle
	disk2, err := store.Open(dbPath)
	if err != nil {
		t.Fatal(err)
	}
	if err := disk2.DeleteDatacenter(dcID); err != nil {
		t.Fatal(err)
	}
	disk2.Close()
	if rc := RestoreCmd([]string{"--in", bak, "--passphrase-file", passFile, "--force"}); rc != 0 {
		t.Fatal("restore failed")
	}
	disk3, err := store.Open(dbPath)
	if err != nil {
		t.Fatal(err)
	}
	defer disk3.Close()
	dc, err := disk3.DatacenterByName("تهران-آزادی")
	if err != nil {
		t.Fatalf("restored db lost the datacenter: %v", err)
	}
	if dc.ID != dcID || dc.DatacenterEN != "Tehran-Azadi" {
		t.Fatalf("restored datacenter wrong: id=%d en=%q", dc.ID, dc.DatacenterEN)
	}
}

// TestUpsertDatacenterENPreserved (store level): an empty incoming
// datacenter_en must NOT clobber a stored English name (the enroll path
// find-or-creates datacenters by name and would otherwise wipe them).
func TestUpsertDatacenterENPreserved(t *testing.T) {
	withTempConfig(t)
	s, err := store.OpenInMemory()
	if err != nil {
		t.Fatal(err)
	}
	defer s.Close()
	if _, err := s.UpsertDatacenter(store.Datacenter{Kind: "iran", Name: "تهران-آزادی", DatacenterEN: "Tehran-Azadi"}); err != nil {
		t.Fatal(err)
	}
	if _, err := s.UpsertDatacenter(store.Datacenter{Kind: "iran", Name: "تهران-آزادی"}); err != nil {
		t.Fatal(err)
	}
	dc, err := s.DatacenterByName("تهران-آزادی")
	if err != nil || dc.DatacenterEN != "Tehran-Azadi" {
		t.Fatalf("empty upsert must preserve datacenter_en, got %+v err=%v", dc, err)
	}
	// ListDatacenters + GetDatacenter carry it too
	l, err := s.ListDatacenters()
	if err != nil || len(l) != 1 || l[0].DatacenterEN != "Tehran-Azadi" {
		t.Fatalf("ListDatacenters lost datacenter_en: %+v err=%v", l, err)
	}
	if g, err := s.GetDatacenter(dc.ID); err != nil || g.DatacenterEN != "Tehran-Azadi" {
		t.Fatalf("GetDatacenter lost datacenter_en: %+v err=%v", g, err)
	}
	// the English name is settable and clearable through the setter
	if err := s.SetDatacenterEN(dc.ID, ""); err != nil {
		t.Fatal(err)
	}
	if g, err := s.GetDatacenter(dc.ID); err != nil || g.DatacenterEN != "" {
		t.Fatalf("SetDatacenterEN('') must clear: %+v err=%v", g, err)
	}
}

func itoa26(n int64) string {
	return jsonNumber(n)
}

func jsonNumber(n int64) string {
	b, _ := json.Marshal(n)
	return string(b)
}
