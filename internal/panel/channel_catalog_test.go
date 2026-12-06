package panel

import (
	"bytes"
	"context"
	"crypto/ed25519"
	"crypto/sha256"
	"crypto/x509"
	"debug/elf"
	"encoding/base64"
	"encoding/binary"
	"encoding/pem"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
	"time"
)

const (
	catalogTestAgentA = "agt_000000000001"
	catalogTestAgentB = "agt_000000000002"
	catalogTestAgentC = "agt_000000000003"
	catalogTestAgentD = "agt_000000000004"
	catalogTestKeyA   = "synthetic agent A credential"
	catalogTestKeyB   = "synthetic agent B credential"
)

func catalogTestSigningKey(label string) ed25519.PrivateKey {
	seed := sha256.Sum256([]byte(label))
	return ed25519.NewKeyFromSeed(seed[:])
}

func catalogTestSPKI(t *testing.T, priv ed25519.PrivateKey) []byte {
	t.Helper()
	der, err := x509.MarshalPKIXPublicKey(priv.Public())
	if err != nil {
		t.Fatal(err)
	}
	return pem.EncodeToMemory(&pem.Block{Type: "PUBLIC KEY", Bytes: der})
}

// A synthetic ELF, parsed but never executed.
func catalogTestELF(machine elf.Machine) []byte {
	b := make([]byte, 128)
	copy(b, "\x7fELF\x02\x01\x01")
	binary.LittleEndian.PutUint16(b[16:], uint16(elf.ET_EXEC))
	binary.LittleEndian.PutUint16(b[18:], uint16(machine))
	binary.LittleEndian.PutUint32(b[20:], uint32(elf.EV_CURRENT))
	binary.LittleEndian.PutUint64(b[24:], 0x400000)
	binary.LittleEndian.PutUint64(b[32:], 64)
	binary.LittleEndian.PutUint16(b[52:], 64)
	binary.LittleEndian.PutUint16(b[54:], 56)
	binary.LittleEndian.PutUint16(b[56:], 1)
	binary.LittleEndian.PutUint32(b[64:], uint32(elf.PT_LOAD))
	binary.LittleEndian.PutUint32(b[68:], uint32(elf.PF_R|elf.PF_X))
	binary.LittleEndian.PutUint64(b[80:], 0x400000)
	binary.LittleEndian.PutUint64(b[96:], uint64(len(b)))
	binary.LittleEndian.PutUint64(b[104:], uint64(len(b)))
	return b
}

func catalogTestEntry(component, channel, arch, name string, artifact []byte) map[string]any {
	e := map[string]any{
		"component": component, "channel": channel, "os": "linux", "arch": arch,
		"version": "v1.30.0-beta.2", "name": name,
		"url":    "https://github.com/test-org/test-repo/releases/download/release-v1/" + name,
		"commit": strings.Repeat("a", 40), "sha256": sha256HexBytes(artifact),
		"test_receipt_sha256": strings.Repeat("b", 64), "release_set_sha256": strings.Repeat("c", 64),
	}
	if channel != "dev" {
		e["approval_sha256"] = strings.Repeat("d", 64)
	}
	if component != "panel-installer" && component != "agent-installer" && component != "panel-console" {
		e["signature"] = base64.StdEncoding.EncodeToString(ed25519.Sign(catalogTestSigningKey("fixture artifact"), artifact))
	}
	return e
}

func catalogTestDocument(entries ...map[string]any) map[string]any {
	return map[string]any{
		"schema_version": 1, "generation": 7,
		"expires_at": time.Now().UTC().Add(time.Hour).Format(time.RFC3339), "entries": entries,
	}
}

func catalogTestFile(t *testing.T, dir, name string, data []byte) {
	t.Helper()
	if err := os.WriteFile(filepath.Join(dir, name), data, 0600); err != nil {
		t.Fatal(err)
	}
}

func catalogTestSign(t *testing.T, dir string, b []byte) {
	t.Helper()
	catalogTestFile(t, dir, "catalog.json", b)
	catalogTestFile(t, dir, "catalog.json.sig", ed25519.Sign(catalogTestSigningKey("fixture publisher"), b))
}

func catalogTestFixture(t *testing.T, doc map[string]any) string {
	t.Helper()
	if runtime.GOOS != "linux" {
		t.Skip("trusted directory test requires Linux")
	}
	oldUID := releaseChannelTrustedUID
	releaseChannelTrustedUID = uint32(os.Geteuid())
	t.Cleanup(func() { releaseChannelTrustedUID = oldUID })
	dir := t.TempDir()
	catalogTestFile(t, dir, "publisher.pem", catalogTestSPKI(t, catalogTestSigningKey("fixture publisher")))
	catalogTestSign(t, dir, mustJSON(doc))
	t.Setenv("QUANTUM_CHANNEL_CATALOG_DIR", dir)
	return dir
}

func catalogTestNoLegacy(t *testing.T) {
	t.Helper()
	oldRel, oldLatest, oldCommit := releasesFetcher, latestTagFetcher, devCommitFetcher
	t.Cleanup(func() { releasesFetcher, latestTagFetcher, devCommitFetcher = oldRel, oldLatest, oldCommit })
	unexpected := errors.New("unexpected legacy lookup")
	releasesFetcher = func() ([]ghRelease, error) { t.Error(unexpected); return nil, unexpected }
	latestTagFetcher = func() (string, error) { t.Error(unexpected); return "", unexpected }
	devCommitFetcher = func() (*ghCommit, error) { return nil, unexpected }
	oldTransport := http.DefaultTransport
	t.Cleanup(func() { http.DefaultTransport = oldTransport })
	http.DefaultTransport = catalogTestTransport(func(r *http.Request) (*http.Response, error) {
		t.Error("unexpected artifact download")
		return nil, unexpected
	})
}

type catalogTestTransport func(*http.Request) (*http.Response, error)

func (f catalogTestTransport) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func catalogTestRequest(h http.HandlerFunc, method, path, body, agentID string) *httptest.ResponseRecorder {
	r := httptest.NewRequest(method, path, strings.NewReader(body))
	r.SetPathValue("id", agentID)
	w := httptest.NewRecorder()
	h(w, r)
	return w
}

func catalogTestCandidate(t *testing.T, body map[string]any, target string) string {
	t.Helper()
	c, ok := body["candidate"].(map[string]any)
	if !ok || c["channel"] != "beta" || c["version"] != "v1.30.0-beta.2" || c["generation"] != float64(7) || c["url"] != nil {
		t.Fatalf("unexpected catalog candidate: %v", body["candidate"])
	}
	if target == "" && c["agent_id"] != nil || target != "" && (c["agent_id"] != target || c["component"] != "agent") {
		t.Fatal("candidate does not carry the expected target scope")
	}
	id, _ := c["candidate_id"].(string)
	if len(id) != 64 {
		t.Fatal("missing candidate ID")
	}
	return id
}

func TestChannelCatalogExplicitPanelDiscoveryAndApply(t *testing.T) {
	withTempConfig(t)
	catalogTestNoLegacy(t)
	artifact := catalogTestELF(elf.EM_X86_64)
	panel := catalogTestEntry("panel", "beta", runtime.GOARCH, "panel-linux-"+runtime.GOARCH, artifact)
	doc := catalogTestDocument(panel, catalogTestEntry("panel-console", "dev", "any", "quantum", []byte("script")))
	dir := catalogTestFixture(t, doc)
	discover := getJSON2(t, handleUpdateAvailable, "/api/update/available?channel=beta")
	id := catalogTestCandidate(t, discover, "")
	if discover["apply_supported"] != false || discover["apply_blocked_reason"] == "" {
		t.Fatal("missing explicit Panel apply blocker")
	}
	for _, route := range []struct {
		path    string
		handler http.HandlerFunc
	}{{"/api/version?channel=beta", handleVersion}, {"/api/releases?channel=beta", handleReleases}} {
		if other := catalogTestCandidate(t, getJSON2(t, route.handler, route.path), ""); other != id {
			t.Fatal("same catalog advertised different Panel candidate IDs")
		}
	}
	dev := getJSON2(t, handleUpdateAvailable, "/api/update/available?channel=dev")
	if dev["candidate"] != nil || dev["update_available"] != false {
		t.Fatal("did not keep panel or channel selection exact")
	}
	apply := func(body string, status int) {
		t.Helper()
		w := catalogTestRequest(handleUpdate, http.MethodPost, "/api/update", body, "")
		if w.Code != status {
			t.Fatalf("Panel apply status = %d, want %d", w.Code, status)
		}
	}
	apply(`{"channel":"beta"}`, http.StatusBadRequest)
	apply(`{"candidate_id":"`+id+`"}`, http.StatusBadRequest)
	apply(`{"channel":"beta","candidate_id":"`+id+`","tag":"v1.0.0"}`, http.StatusBadRequest)
	apply(`{"channel":"beta","channel":"dev","candidate_id":"`+id+`"}`, http.StatusBadRequest)
	apply(`{"channel":"dev","candidate_id":"`+id+`"}`, http.StatusConflict)
	apply(`{"channel":"beta","candidate_id":"`+id+`"}`, http.StatusServiceUnavailable)
	doc["generation"] = 8
	catalogTestSign(t, dir, mustJSON(doc))
	apply(`{"channel":"beta","candidate_id":"`+id+`"}`, http.StatusConflict)
	if files, err := os.ReadDir(configDir); err != nil || len(files) != 0 {
		t.Fatalf("blocked Panel actions wrote update state: %d files, %v", len(files), err)
	}
}

func TestChannelCatalogFailClosed(t *testing.T) {
	withTempConfig(t)
	catalogTestNoLegacy(t)
	// Explicit selectors are validated once a directory is configured. An
	// unset variable is the legacy contract, not a failure (see
	// channel_catalog_legacy_test.go).
	t.Setenv("QUANTUM_CHANNEL_CATALOG_DIR", t.TempDir())
	w := catalogTestRequest(handleUpdateAvailable, http.MethodGet, "/api/update/available?channel=beta&channel=dev", "", "")
	if w.Code != http.StatusBadRequest {
		t.Errorf("duplicate explicit query status = %d", w.Code)
	}
	for _, name := range []string{"empty directory", "relative directory", "world writable", "publisher symlink", "bad SPKI", "wrong pin", "tampered bytes", "base64 catalog signature", "expired", "not UTC", "zero generation", "wrong schema", "unknown field", "duplicate JSON key", "duplicate selector", "invalid commit", "bad receipt", "missing approval", "dev approval", "any binary arch", "invalid component", "invalid URL", "wrong name", "invalid signature", "no binary signature"} {
		t.Run(name, func(t *testing.T) {
			e := catalogTestEntry("panel", "beta", runtime.GOARCH, "panel-linux-"+runtime.GOARCH, catalogTestELF(elf.EM_X86_64))
			doc := catalogTestDocument(e)
			dir := catalogTestFixture(t, doc)
			sign := true
			switch name {
			case "empty directory":
				t.Setenv("QUANTUM_CHANNEL_CATALOG_DIR", t.TempDir())
				sign = false
			case "relative directory":
				t.Setenv("QUANTUM_CHANNEL_CATALOG_DIR", ".")
				sign = false
			case "world writable":
				if err := os.Chmod(dir, 0777); err != nil {
					t.Fatal(err)
				}
				sign = false
			case "publisher symlink":
				if err := os.Rename(filepath.Join(dir, "publisher.pem"), filepath.Join(dir, "other.pem")); err != nil {
					t.Fatal(err)
				}
				if err := os.Symlink("other.pem", filepath.Join(dir, "publisher.pem")); err != nil {
					t.Fatal(err)
				}
				sign = false
			case "bad SPKI":
				catalogTestFile(t, dir, "publisher.pem", []byte("not SPKI"))
				sign = false
			case "wrong pin":
				catalogTestFile(t, dir, "publisher.pem", catalogTestSPKI(t, catalogTestSigningKey("different fixture publisher")))
				sign = false
			case "tampered bytes":
				catalogTestFile(t, dir, "catalog.json", append(mustJSON(doc), '\n'))
				sign = false
			case "base64 catalog signature":
				b := mustJSON(doc)
				catalogTestFile(t, dir, "catalog.json.sig", []byte(base64.StdEncoding.EncodeToString(ed25519.Sign(catalogTestSigningKey("fixture publisher"), b))))
				sign = false
			case "expired":
				doc["expires_at"] = time.Now().UTC().Add(-time.Minute).Format(time.RFC3339)
			case "not UTC":
				doc["expires_at"] = "2040-01-01T00:00:00+01:00"
			case "zero generation":
				doc["generation"] = 0
			case "wrong schema":
				doc["schema_version"] = 2
			case "unknown field":
				e["unexpected"] = true
			case "duplicate JSON key":
				catalogTestSign(t, dir, append([]byte(`{"generation":9,`), mustJSON(doc)[1:]...))
				sign = false
			case "duplicate selector":
				doc["entries"] = []map[string]any{e, e}
			case "invalid commit":
				e["commit"] = strings.Repeat("A", 40)
			case "bad receipt":
				e["test_receipt_sha256"] = "garbage"
			case "missing approval":
				delete(e, "approval_sha256")
			case "dev approval":
				e["channel"] = "dev"
			case "any binary arch":
				e["arch"] = "any"
			case "invalid component":
				e["component"] = "core/../not-an-id"
			case "invalid URL":
				e["url"] = "https://github.com.test.invalid/org/repo/releases/download/v1/" + e["name"].(string)
			case "wrong name":
				e["name"] = "different-file"
			case "invalid signature":
				e["signature"] = "Zm9v"
			case "no binary signature":
				delete(e, "signature")
			}
			if sign {
				catalogTestSign(t, dir, mustJSON(doc))
			}
			w := catalogTestRequest(handleUpdateAvailable, http.MethodGet, "/api/update/available?channel=beta", "", "")
			if w.Code != http.StatusServiceUnavailable || strings.Contains(w.Body.String(), dir) {
				t.Errorf("catalog must be unavailable without leaking the local path; status = %d", w.Code)
			}
		})
	}
}

func TestChannelCatalogAgentScopedStaging(t *testing.T) {
	catalogTestNoLegacy(t)
	seedAgents(t, []agentRecord{
		{ID: catalogTestAgentA, KeyHash: agentSha256Hex(catalogTestKeyA), OS: "linux", Arch: "amd64", Version: "v1.20.0"},
		{ID: catalogTestAgentB, KeyHash: agentSha256Hex(catalogTestKeyB), OS: "linux", Arch: "amd64", Version: "v1.20.0"},
		{ID: catalogTestAgentC, OS: "linux", Arch: "arm64", Version: "v1.20.0"},
		{ID: catalogTestAgentD, OS: "linux", Arch: "amd64", Revoked: true},
	})
	originalBase, originalKey := cfg.BasePath, agentUpdatePubKeyPEM
	cfg.BasePath, agentUpdatePubKeyPEM = "fixture", string(catalogTestSPKI(t, catalogTestSigningKey("fixture artifact")))
	t.Cleanup(func() { cfg.BasePath, agentUpdatePubKeyPEM = originalBase, originalKey })
	t.Setenv("QUANTUM_CHANNEL_AGENT_ORIGIN", "https://enrolled.test:8443")
	artifact := catalogTestELF(elf.EM_X86_64)
	entry := catalogTestEntry("agent", "beta", "amd64", "agent-linux-amd64", artifact)
	doc := catalogTestDocument(entry, catalogTestEntry("core/frp", "beta", "arm64", "frp-pack-arm64.tar.gz", []byte("pack")))
	dir := catalogTestFixture(t, doc)

	discover := getJSON2(t, handleAgentUpdates, "/api/agents/updates?channel=beta")
	rows := discover["agents"].([]any)
	byID := map[string]map[string]any{}
	for _, r := range rows {
		row := r.(map[string]any)
		byID[row["id"].(string)] = row
	}
	id := catalogTestCandidate(t, byID[catalogTestAgentA], catalogTestAgentA)
	idB := catalogTestCandidate(t, byID[catalogTestAgentB], catalogTestAgentB)
	if id == idB || byID[catalogTestAgentC]["candidate"] != nil || byID[catalogTestAgentD]["candidate"] != nil {
		t.Fatal("candidate scope escaped the exact component, architecture or registered agent ID")
	}

	var calls, downloads int
	var stagedURL string
	ack := agentCommandResult{OK: true}
	oldOnline, oldCmd := agentHubOnlineFn.get(), agentHubCommandFn.get()
	t.Cleanup(func() { agentHubOnlineFn.set(oldOnline); agentHubCommandFn.set(oldCmd) })
	agentHubOnlineFn.set(func(string) bool { return true })
	agentHubCommandFn.set(func(agentID, op string, p map[string]string, _ time.Duration) (agentCommandResult, error) {
		calls++
		if agentID != catalogTestAgentA || op != agentCmdAgentUpdate || p["sha256"] != entry["sha256"] || p["signature"] != entry["signature"] || p["version"] != entry["version"] {
			t.Fatal("agent command is not bound to the verified target tuple")
		}
		stagedURL = p["url"]
		return ack, nil
	})
	bodyBytes := artifact
	var onFetch func()
	http.DefaultTransport = catalogTestTransport(func(r *http.Request) (*http.Response, error) {
		downloads++
		if r.URL.String() != entry["url"] || r.Header.Get("Authorization") != "" {
			t.Fatal("did not fetch the exact signed catalog URL without credentials")
		}
		if onFetch != nil {
			onFetch()
		}
		return &http.Response{StatusCode: http.StatusOK, Body: io.NopCloser(bytes.NewReader(bodyBytes))}, nil
	})
	apply := func(agentID, candidateID string, want int) {
		t.Helper()
		w := catalogTestRequest(handleAgentUpdatePost, http.MethodPost, "https://untrusted-browser.test/api/agents/id/update", `{"channel":"beta","candidate_id":"`+candidateID+`"}`, agentID)
		if w.Code != want || (want == http.StatusAccepted && (!strings.Contains(w.Body.String(), `"status":"queued"`) || strings.Contains(w.Body.String(), "enrolled.test"))) {
			t.Fatalf("Agent apply HTTP status = %d, want %d", w.Code, want)
		}
	}
	apply(catalogTestAgentB, id, http.StatusConflict)
	apply(catalogTestAgentD, id, http.StatusConflict)
	t.Setenv("QUANTUM_CHANNEL_AGENT_ORIGIN", "")
	apply(catalogTestAgentA, id, http.StatusServiceUnavailable)
	t.Setenv("QUANTUM_CHANNEL_AGENT_ORIGIN", "https://enrolled.test:8443")
	if downloads != 0 || calls != 0 {
		t.Fatal("wrong target or missing origin reached fetch or dispatch")
	}
	w := catalogTestRequest(handleAgentUpdatePost, http.MethodPost, "/api/agents/id/update", `{"channel":"beta","candidate_id":"`+id+`","url":"https://untrusted-browser.test/asset"}`, catalogTestAgentA)
	if w.Code != http.StatusBadRequest || downloads != 0 || calls != 0 {
		t.Fatal("explicit apply accepted a caller URL")
	}
	w = catalogTestRequest(handleAgentUpdateOutdatedPost, http.MethodPost, "/api/agents/update-outdated", `{"channel":"beta","candidate_id":"`+id+`"}`, "")
	if w.Code != http.StatusBadRequest || downloads != 0 || calls != 0 {
		t.Fatal("explicit group request fell through to a dispatch")
	}
	pinned := agentUpdatePubKeyPEM
	agentUpdatePubKeyPEM = string(catalogTestSPKI(t, catalogTestSigningKey("wrong artifact signer")))
	apply(catalogTestAgentA, id, http.StatusBadGateway)
	agentUpdatePubKeyPEM = pinned
	bodyBytes = append(bytes.Clone(artifact), 1)
	apply(catalogTestAgentA, id, http.StatusBadGateway)
	wrongELF := catalogTestELF(elf.EM_AARCH64)
	wrongEntry := catalogTestEntry("agent", "beta", "amd64", entry["name"].(string), wrongELF)
	oldEntries := doc["entries"]
	doc["entries"] = []map[string]any{wrongEntry}
	catalogTestSign(t, dir, mustJSON(doc))
	wrongRow := getJSON2(t, handleAgentUpdates, "/api/agents/updates?channel=beta")["agents"].([]any)[0].(map[string]any)
	bodyBytes = wrongELF
	apply(catalogTestAgentA, catalogTestCandidate(t, wrongRow, catalogTestAgentA), http.StatusBadGateway)
	doc["entries"] = oldEntries
	catalogTestSign(t, dir, mustJSON(doc))
	bodyBytes = artifact
	if calls != 0 || stagedURL != "" {
		t.Fatal("unverified or wrong-architecture bytes reached the agent")
	}
	ctx, cancel := context.WithCancel(context.Background())
	t.Cleanup(cancel)
	onFetch = cancel
	r := httptest.NewRequest(http.MethodPost, "/api/agents/id/update", strings.NewReader(`{"channel":"beta","candidate_id":"`+id+`"}`)).WithContext(ctx)
	r.SetPathValue("id", catalogTestAgentA)
	w = httptest.NewRecorder()
	handleAgentUpdatePost(w, r)
	if w.Code != http.StatusRequestTimeout || calls != 0 {
		t.Errorf("canceled apply HTTP status = %d; expected 408 and no command", w.Code)
	}
	onFetch = func() { catalogTestSign(t, dir, append(mustJSON(doc), '\n')) }
	apply(catalogTestAgentA, id, http.StatusConflict)
	if calls != 0 {
		t.Fatal("catalog changed while fetching but still dispatched")
	}
	onFetch = nil
	doc["generation"] = 7
	catalogTestSign(t, dir, mustJSON(doc))
	ack.OK = false
	apply(catalogTestAgentA, id, http.StatusBadGateway)
	ack.OK = true
	apply(catalogTestAgentA, id, http.StatusAccepted)
	u, err := url.Parse(stagedURL)
	if err != nil || u.Scheme != "https" || u.Host != "enrolled.test:8443" || !strings.Contains(u.Path, "/api/agent/artifact/") || !strings.Contains(u.Path, "linux-amd64") {
		t.Fatal("artifact URL must use the configured enrollment origin and existing artifact route")
	}
	get := func(agentID, key string, want int) {
		t.Helper()
		r := httptest.NewRequest(http.MethodGet, stagedURL, nil)
		r.SetPathValue("name", filepath.Base(u.Path))
		r.Header.Set(agentIDHeader, agentID)
		r.Header.Set(agentKeyHeader, key)
		w := httptest.NewRecorder()
		handleAgentArtifactGet(w, r)
		if w.Code != want || (want == http.StatusOK && !bytes.Equal(w.Body.Bytes(), artifact)) {
			t.Fatalf("staged artifact status = %d, want %d", w.Code, want)
		}
	}
	get("", "", http.StatusForbidden)
	get(catalogTestAgentB, catalogTestKeyB, http.StatusForbidden)
	get(catalogTestAgentA, catalogTestKeyB, http.StatusForbidden)
	get(catalogTestAgentA, catalogTestKeyA, http.StatusOK)
	// Queuing does not rewrite the installed version or keep serving stale approvals.
	if got := getJSON2(t, handleAgentUpdates, "/api/agents/updates?channel=beta")["agents"].([]any)[0].(map[string]any)["version"]; got != "v1.20.0" {
		t.Fatal("queued command was reported as active")
	}
	doc["generation"] = 8
	catalogTestSign(t, dir, mustJSON(doc))
	get(catalogTestAgentA, catalogTestKeyA, http.StatusNotFound)
}

func TestChannelCatalogRouteAuthentication(t *testing.T) {
	withTempConfig(t)
	mux := buildPanelMux("/fixture")
	for _, r := range []struct{ method, path string }{
		{http.MethodGet, "/fixture/api/update/available?channel=beta"},
		{http.MethodGet, "/fixture/api/agents/updates?channel=beta"},
		{http.MethodPost, "/fixture/api/update"},
		{http.MethodPost, "/fixture/api/agents/" + catalogTestAgentA + "/update"},
	} {
		w := catalogTestRequest(mux.ServeHTTP, r.method, r.path, `{"channel":"beta"}`, "")
		if w.Code != http.StatusUnauthorized {
			t.Errorf("unauthenticated %s status: %d", r.method, w.Code)
		}
	}
	token := newSessionToken()
	addSession(token)
	t.Cleanup(func() { dropSession(token) })
	for _, path := range []string{"/fixture/api/update", "/fixture/api/agents/" + catalogTestAgentA + "/update"} {
		r := httptest.NewRequest(http.MethodPost, path, strings.NewReader(`{"channel":"beta"}`))
		r.AddCookie(&http.Cookie{Name: "gre_session", Value: token})
		w := httptest.NewRecorder()
		mux.ServeHTTP(w, r)
		if w.Code != http.StatusForbidden {
			t.Errorf("missing CSRF status: %d", w.Code)
		}
	}
}
