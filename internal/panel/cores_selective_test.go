//go:build linux

package panel

import (
	"archive/tar"
	"bytes"
	"compress/gzip"
	"debug/elf"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestSelectiveFRPApplyRouteRequiresAdminCSRFAndExactScope(t *testing.T) {
	withTempConfig(t)
	coreChannelTestNoLegacy(t)
	mux := http.NewServeMux()
	registerEngineArtifactRoutes(mux, "/test")
	tok := newSessionToken()
	addSession(tok)
	t.Cleanup(func() { dropSession(tok) })
	path := "/test/api/cores/frp/agents/agt_012345abcdef/apply"
	call := func(path, body string, session, csrf bool) *httptest.ResponseRecorder {
		r := httptest.NewRequest(http.MethodPost, path, strings.NewReader(body))
		if session {
			r.AddCookie(&http.Cookie{Name: "gre_session", Value: tok})
		}
		if csrf {
			r.Header.Set("X-CSRF-Token", GenerateCSRFToken(tok))
		}
		w := httptest.NewRecorder()
		mux.ServeHTTP(w, r)
		return w
	}
	for _, tc := range []struct {
		name, path, body string
		session, csrf    bool
		want             int
	}{
		{"anonymous", path, "{}", false, false, http.StatusUnauthorized},
		{"missing-csrf", path, "{}", true, false, http.StatusForbidden},
		{"no-legacy-fallback", path, "{}", true, true, http.StatusBadRequest},
		{"reject-url", path, `{"channel":"beta","arch":"amd64","candidate_id":"` + strings.Repeat("a", 64) + `","url":"https://unused.test/"}`, true, true, http.StatusBadRequest},
		{"reject-query", path + "?latest=1", "{}", true, true, http.StatusBadRequest},
		{"reject-duplicate", path, `{"channel":"beta","channel":"stable","arch":"amd64","candidate_id":"` + strings.Repeat("a", 64) + `"}`, true, true, http.StatusBadRequest},
	} {
		t.Run(tc.name, func(t *testing.T) {
			w := call(tc.path, tc.body, tc.session, tc.csrf)
			if w.Code != tc.want || !json.Valid(w.Body.Bytes()) {
				t.Fatalf("got status %d, want %d, with JSON body", w.Code, tc.want)
			}
		})
	}
}

func TestSelectiveFRPOnlyOneEnrolledTargetAndRequiresExecutableProof(t *testing.T) {
	withTempConfig(t)
	coreChannelTestNoLegacy(t)
	coreChannelTestKey(t)
	var pack bytes.Buffer
	gz := gzip.NewWriter(&pack)
	tr := tar.NewWriter(gz)
	var expected string
	for _, role := range []string{"frpc", "frps"} {
		b := append(catalogTestELF(elf.EM_X86_64), role...)
		if role == "frps" {
			expected = sha256HexBytes(b)
		}
		if err := tr.WriteHeader(&tar.Header{Name: "fixture/" + role, Size: int64(len(b)), Mode: 0o500}); err != nil {
			t.Fatal(err)
		}
		if _, err := tr.Write(b); err != nil {
			t.Fatal(err)
		}
	}
	if err := tr.Close(); err != nil {
		t.Fatal(err)
	}
	if err := gz.Close(); err != nil {
		t.Fatal(err)
	}
	body := pack.Bytes()
	entry := coreChannelTestEntry("frp", "beta", "amd64", "0.61.1", body)
	coreChannelTestCatalog(t, entry)
	c, err := loadReleaseChannelCatalog()
	if err != nil {
		t.Fatal(err)
	}
	e, ok := selectCoreChannelEntry(c, "frp", "beta", "amd64")
	if !ok {
		t.Fatal("test candidate missing")
	}
	candidate := c.candidate(e, "").ID
	if err := stageCoreChannelArtifact(candidate, body); err != nil {
		t.Fatal(err)
	}
	const targetID, peerID = "agt_012345abcdef", "agt_012345abcdee"
	targetKey, peerKey := strings.Repeat("a", 48), strings.Repeat("b", 48) // synthetic enrollment only
	if err := saveAgentRegistry([]agentRecord{
		{ID: targetID, KeyHash: agentSha256Hex(targetKey)}, {ID: peerID, KeyHash: agentSha256Hex(peerKey)},
	}, nil); err != nil {
		t.Fatal(err)
	}
	target := &agentConn{id: targetID, coreScopeArch: "amd64", closed: make(chan struct{})}
	peer := &agentConn{id: peerID, coreScopeArch: "amd64", closed: make(chan struct{})}
	cmdOld := coreScopedCommand
	t.Cleanup(func() {
		coreScopedCommand = cmdOld
		agentHubMu.Lock()
		delete(agentHubConns, targetID)
		delete(agentHubConns, peerID)
		agentHubMu.Unlock()
	})
	mux := http.NewServeMux()
	registerEngineArtifactRoutes(mux, "/test")
	tok := newSessionToken()
	addSession(tok)
	t.Cleanup(func() { dropSession(tok) })
	apply := func(selected string, code int, status, active string) map[string]any {
		t.Helper()
		r := httptest.NewRequest(http.MethodPost, "/test/api/cores/frp/agents/"+targetID+"/apply", bytes.NewReader(mustJSON(map[string]string{
			"channel": "beta", "arch": "amd64", "candidate_id": selected,
		})))
		r.AddCookie(&http.Cookie{Name: "gre_session", Value: tok})
		r.Header.Set("X-CSRF-Token", GenerateCSRFToken(tok))
		w := httptest.NewRecorder()
		mux.ServeHTTP(w, r)
		var out map[string]any
		_ = json.Unmarshal(w.Body.Bytes(), &out)
		if w.Code != code || status != "" && (out["status"] != status || out["active_status"] != active) {
			t.Fatalf("status/proof = %d %#v; want %d %q %q", w.Code, out, code, status, active)
		}
		return out
	}
	get := func(method, scheme, agent, key, grant, selected string) *httptest.ResponseRecorder {
		r := httptest.NewRequest(method, scheme+"://panel.test/test/api/agent/core-staged/"+selected, nil)
		r.Header.Set(agentIDHeader, agent)
		r.Header.Set(agentKeyHeader, key)
		r.Header.Set(coreSelectiveHeader, grant)
		w := httptest.NewRecorder()
		mux.ServeHTTP(w, r)
		return w
	}
	coreScopedCommand = func(*agentConn, string, map[string]string, time.Duration) (agentCommandResult, error) {
		t.Fatal("offline/unknown target received a command")
		return agentCommandResult{}, nil
	}
	apply(candidate, http.StatusAccepted, "staged", "unknown")
	apply(strings.Repeat("f", 64), http.StatusConflict, "", "")
	agentHubMu.Lock()
	agentHubConns[targetID], agentHubConns[peerID] = target, peer
	agentHubMu.Unlock()
	// A legacy Agent's bare ACK is not a per-target capability response.
	coreScopedCommand = func(_ *agentConn, op string, _ map[string]string, _ time.Duration) (agentCommandResult, error) {
		if op != coreSelectiveProbeOp {
			t.Fatal("legacy ACK authorized apply")
		}
		return agentCommandResult{OK: true}, nil
	}
	apply(candidate, http.StatusAccepted, "staged", "unknown")

	mode, applyCount := "archive-is-not-proof", 0
	prior := coreSelectiveProof{Status: "ready", Capability: coreSelectiveCap, AgentID: targetID, Arch: "amd64",
		InstanceID: "fixture-one", PID: 100, ExecSHA: strings.Repeat("1", 64)}
	coreScopedCommand = func(conn *agentConn, op string, p map[string]string, _ time.Duration) (agentCommandResult, error) {
		if conn != target || p["agent_id"] != targetID || p["arch"] != "amd64" || p["url"] != "" {
			t.Fatal("FRP command escaped one-Agent scope or contained a URL")
		}
		if op == coreSelectiveProbeOp {
			return agentCommandResult{OK: true, Data: json.RawMessage(mustJSON(prior))}, nil
		}
		if op != coreSelectiveApplyOp || len(p) != 10 || p["candidate_id"] != candidate || p["previous_pid"] != "100" || p["previous_exec_sha256"] != prior.ExecSHA {
			t.Fatal("apply omitted exact scope or prior process binding")
		}
		applyCount++
		grant := p["grant"]
		for _, w := range []*httptest.ResponseRecorder{
			get("GET", "https", peerID, peerKey, grant, candidate),
			get("GET", "https", targetID, peerKey, grant, candidate),
			get("GET", "https", targetID, targetKey, grant, strings.Repeat("f", 64)),
			get("GET", "http", targetID, targetKey, grant, candidate),
			get("HEAD", "https", targetID, targetKey, grant, candidate),
		} {
			if w.Code != http.StatusNotFound {
				t.Fatal("mis-scoped grant disclosed staged bytes")
			}
		}
		w := get("GET", "https", targetID, targetKey, grant, candidate)
		if w.Code != http.StatusOK || !bytes.Equal(w.Body.Bytes(), body) || w.Header().Get("Cache-Control") != "no-store" {
			t.Fatalf("target did not receive exact private stage: %d", w.Code)
		}
		if w := get("GET", "https", targetID, targetKey, grant, candidate); w.Code != http.StatusNotFound {
			t.Fatal("grant was replayable")
		}
		proof := prior
		proof.Status, proof.Candidate, proof.ArchiveSHA, proof.PID = "active", candidate, p["sha256"], 101
		if mode == "archive-is-not-proof" {
			proof.ExecSHA = p["sha256"]
		} else {
			proof.ExecSHA = expected
		}
		return agentCommandResult{OK: true, Data: json.RawMessage(mustJSON(proof))}, nil
	}
	apply(candidate, http.StatusAccepted, "staged", "unknown")
	mode = "real-pid-shape"
	out := apply(candidate, http.StatusOK, "active", "active")
	if applyCount != 2 || out["exec_sha256"] != expected || out["instance_id"] != "fixture-one" || out["pid"] != float64(101) {
		t.Fatalf("expected exact target executable evidence, got %#v", out)
	}
	w := httptest.NewRecorder()
	mux.ServeHTTP(w, httptest.NewRequest("GET", "/test/api/agent/engine-artifacts?engine=frp&goarch=amd64", nil))
	if strings.TrimSpace(w.Body.String()) != `{"artifacts":[]}` {
		t.Fatal("private Core activation modified legacy manifest")
	}
}
