package panel

// Tests for the Phase-4 public_ip validation: a loopback or link-local
// remote address must never poison the mesh hub address.

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func TestAgentPublicIPUsable(t *testing.T) {
	cases := []struct {
		ip   string
		want bool
	}{
		{"198.51.100.1", true},
		{"203.0.113.1", true},
		{"2001:db8::1", true},
		{"127.0.0.1", false},
		{"::1", false},
		{"0.0.0.0", false},
		{"::", false},
		{"169.254.1.1", false},
		{"fe80::1", false},
		{"", false},
		{"not-an-ip", false},
	}
	for _, c := range cases {
		if got := agentPublicIPUsable(c.ip); got != c.want {
			t.Errorf("agentPublicIPUsable(%q) = %v, want %v", c.ip, got, c.want)
		}
	}
}

func TestAuthenticatedPeerAddressFamiliesStaySeparate(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, token := agentTestCreateToken(t, "foreign", 1)
	enroll := httptest.NewRequest("POST", "/api/agents/enroll", strings.NewReader(`{"name":"dual","public_ipv6":"2001:db8::dead"}`))
	enroll.RemoteAddr = "[::ffff:192.0.2.9]:3333"
	enroll.Header.Set(agentEnrollHeader, token)
	w := httptest.NewRecorder()
	handleAgentEnroll(w, enroll)
	var identity struct{ ID, Key string }
	if w.Code != 200 || json.Unmarshal(w.Body.Bytes(), &identity) != nil {
		t.Fatal("enrollment rejected", w.Code)
	}
	check := func(v6 any) {
		t.Helper()
		row := uiGet26(t, srv, "/api/ui/agents/"+identity.ID)["agent"].(map[string]any)
		list := uiGet26(t, srv, "/api/ui/agents")["agents"].([]any)[0].(map[string]any)
		for _, a := range []map[string]any{row, list} {
			f, ok := a["addresses"].(map[string]any)
			if !ok {
				t.Fatalf("no address evidence in agent response")
			}
			for family, want := range map[string]any{"ipv4": "192.0.2.9", "ipv6": v6} {
				fact, ok := f[family].(map[string]any)
				if !ok || fact["observed"] != want {
					t.Fatalf("%s observation %+v want %v", family, fact, want)
				}
				for _, k := range []string{"reported", "reachable"} {
					if val, present := fact[k]; !present || val != nil {
						t.Fatalf("invented or omitted %s: %v", k, fact)
					}
				}
			}
		}
	}
	check(nil)
	// The only network is a loopback WS. Substitute a synthetic transport
	// peer at the HTTP boundary; body/forwarded claims aren't observations.
	wsSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		r.RemoteAddr = "[2001:0db8:0:0::9]:4444"
		r.Header.Set("X-Forwarded-For", "198.51.100.66")
		handleAgentWS(w, r)
	}))
	defer wsSrv.Close()
	if c, _, err := agentHubDial(t, wsSrv.URL, identity.ID, "not-the-key"); err == nil {
		c.Close()
		t.Fatal("unauthenticated fixture admitted")
	}
	check(nil)
	ws := agentHubHandshake(t, wsSrv.URL, identity.ID, identity.Key)
	defer ws.Close()
	agentTestWaitFor(t, "hello persisted", func() bool { ag, e := s.GetAgent(identity.ID); return e == nil && ag.Arch == "amd64" })
	check("2001:db8::9")
}

func TestAgentOverrideRoutesRejectCanonicalDuplicateAndStayInSync(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	id, _ := agentHubEnrollAgent(t, srv, nil)
	c := meshSession(t)
	if _, e := s.UpsertServer(store.Server{Name: "occupied", Role: "iran", Address: "192.0.2.52"}); e != nil {
		t.Fatal(e)
	}
	for _, scope := range []string{"mesh", "ui"} {
		p := "/api/" + scope + "/agents/" + id + "/public-ip"
		for _, tc := range []struct {
			raw, want string
			code      int
		}{{"::ffff:192.0.2.52", "", 409}, {"not-an-address", "", 400}, {"2001:0db8::c", "2001:db8::c", 200}, {"", "", 200}} {
			resp, _ := meshPutRaw(t, c, srv, "POST", p, map[string]any{"public_ip": tc.raw})
			a, e := s.GetAgent(id)
			reg := agentTestAgent(t, id)
			if resp.StatusCode != tc.code || e != nil || a.PublicIPOverride != tc.want || reg.PublicIPOverride != tc.want {
				t.Errorf("%s %q: HTTP %d SQLite=%q registry=%q err=%v", scope, tc.raw, resp.StatusCode, a.PublicIPOverride, reg.PublicIPOverride, e)
			}
		}
	}
}

func TestAgentSafePublicIP(t *testing.T) {
	if got := agentSafePublicIP("198.51.100.1"); got != "198.51.100.1" {
		t.Fatalf("safe public IP = %q", got)
	}
	if got := agentSafePublicIP("127.0.0.1"); got != "" {
		t.Fatalf("loopback must return empty, got %q", got)
	}
	if got := agentSafePublicIP("169.254.1.1"); got != "" {
		t.Fatalf("link-local must return empty, got %q", got)
	}
	if got := agentSafePublicIP("0.0.0.0"); got != "" {
		t.Fatalf("unspecified must return empty, got %q", got)
	}
}

// TestEnrollLoopbackIPDoesNotPoison verifies that an enrollment arriving
// from 127.0.0.1 does not set PublicIP to 127.0.0.1 (the mesh hub
// address bug from Phase 3's real-server deployment).
func TestEnrollLoopbackIPDoesNotPoison(t *testing.T) {
	withTempConfig(t)
	// Close the SQLite store before t.TempDir's RemoveAll: on Windows an
	// open quantum.db handle blocks the cleanup (LIFO order puts this first).
	t.Cleanup(meshStoreCloseForTest)

	// Create a token via the real handler.
	tok := createTestToken(t)

	// Enroll from 127.0.0.1 (loopback): the handler must succeed but
	// must NOT set PublicIP to 127.0.0.1 in the agent record.
	req := httptest.NewRequest("POST", "/api/agent/enroll", strings.NewReader(
		`{"name":"test-agent","hostname":"h","os":"linux","arch":"amd64","version":"v1","caps":["matrix"]}`))
	req.Header.Set(agentEnrollHeader, tok)
	req.RemoteAddr = "127.0.0.1:12345"
	rr := httptest.NewRecorder()
	handleAgentEnroll(rr, req)

	// The enroll itself should succeed (the loopback IP is valid for
	// the HTTP layer), but the PublicIP must be empty.
	if rr.Code != http.StatusOK {
		t.Fatalf("enroll: %d %s", rr.Code, rr.Body.String())
	}
	agentRegMu.Lock()
	agents, _, _ := agentRegistryLoad()
	agentRegMu.Unlock()
	for _, a := range agents {
		if a.PublicIP == "127.0.0.1" {
			t.Errorf("agent %s PublicIP = 127.0.0.1 (loopback poisoned the record)", a.ID)
		}
	}
}

// createTestToken creates one enrollment token via the real handler.
func createTestToken(t *testing.T) string {
	t.Helper()
	rr := httptest.NewRecorder()
	req := httptest.NewRequest("POST", "/api/agents/tokens", strings.NewReader(
		`{"role":"iran","label":"test","expires_days":1}`))
	handleAgentTokenPost(rr, req)
	if rr.Code != http.StatusOK {
		t.Fatalf("token create: %d %s", rr.Code, rr.Body.String())
	}
	var resp struct {
		Token string `json:"token"`
	}
	if err := json.Unmarshal(rr.Body.Bytes(), &resp); err != nil {
		t.Fatal(err)
	}
	return resp.Token
}

// TestMeshAgentPublicIPEndpoint covers the explicit override endpoint: a
// usable address is stored and wins in the tunnel-layer lookup, a
// loopback one is rejected with a clear error, and an empty value clears
// the override back to auto-detection.
func TestMeshAgentPublicIPEndpoint(t *testing.T) {
	withTempConfig(t)
	// Close the SQLite store before t.TempDir's RemoveAll (Windows keeps
	// the quantum.db handle locked; LIFO order puts this cleanup first).
	t.Cleanup(meshStoreCloseForTest)
	tok := createTestToken(t)

	// Enroll from a usable public address so the record exists.
	req := httptest.NewRequest("POST", "/api/agent/enroll", strings.NewReader(
		`{"name":"n","hostname":"h","os":"linux","arch":"amd64","version":"v1","caps":["matrix"]}`))
	req.Header.Set(agentEnrollHeader, tok)
	req.RemoteAddr = "198.51.100.1:1111"
	rr := httptest.NewRecorder()
	handleAgentEnroll(rr, req)
	if rr.Code != http.StatusOK {
		t.Fatalf("enroll: %d %s", rr.Code, rr.Body.String())
	}
	agentRegMu.Lock()
	agents, _, _ := agentRegistryLoad()
	agentRegMu.Unlock()
	if len(agents) != 1 {
		t.Fatalf("want 1 enrolled agent, got %d", len(agents))
	}
	id := agents[0].ID

	setOverride := func(body string) *httptest.ResponseRecorder {
		t.Helper()
		rr := httptest.NewRecorder()
		req := httptest.NewRequest("POST", "/api/mesh/agents/"+id+"/public-ip", strings.NewReader(body))
		req.SetPathValue("id", id)
		handleMeshAgentPublicIP(rr, req)
		return rr
	}

	// Loopback must be rejected with a clear error, not stored.
	if rr := setOverride(`{"public_ip":"127.0.0.1"}`); rr.Code == http.StatusOK {
		t.Fatalf("loopback override must be rejected, got 200")
	}
	agentRegMu.Lock()
	agents, _, _ = agentRegistryLoad()
	agentRegMu.Unlock()
	if agents[0].PublicIPOverride != "" {
		t.Fatalf("rejected override leaked into the record: %q", agents[0].PublicIPOverride)
	}

	// A usable address is stored and wins in the tunnel-layer lookup.
	if rr := setOverride(`{"public_ip":"203.0.113.9"}`); rr.Code != http.StatusOK {
		t.Fatalf("set override: %d %s", rr.Code, rr.Body.String())
	}
	agentRegMu.Lock()
	agents, _, _ = agentRegistryLoad()
	agentRegMu.Unlock()
	if agents[0].PublicIPOverride != "203.0.113.9" {
		t.Fatalf("override not stored: %q", agents[0].PublicIPOverride)
	}
	info, ok := agentTunnelRegistryLookup(id)
	if !ok || info.PublicIP != "203.0.113.9" {
		t.Fatalf("lookup PublicIP = %q (want override 203.0.113.9)", info.PublicIP)
	}

	// Empty clears the override back to auto-detection.
	if rr := setOverride(`{"public_ip":""}`); rr.Code != http.StatusOK {
		t.Fatalf("clear override: %d %s", rr.Code, rr.Body.String())
	}
	agentRegMu.Lock()
	agents, _, _ = agentRegistryLoad()
	agentRegMu.Unlock()
	if agents[0].PublicIPOverride != "" {
		t.Fatalf("override not cleared: %q", agents[0].PublicIPOverride)
	}
	info, ok = agentTunnelRegistryLookup(id)
	if !ok || info.PublicIP != "198.51.100.1" {
		t.Fatalf("lookup after clear = %q (want auto-detected 198.51.100.1)", info.PublicIP)
	}
}
