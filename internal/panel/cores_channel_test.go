//go:build linux

package panel

import (
	"archive/tar"
	"bytes"
	"compress/gzip"
	"crypto/x509"
	"debug/elf"
	"encoding/json"
	"errors"
	"io"
	"mime/multipart"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestCoreChannelDiscoveryRejectsAmbiguousQueryWithoutLegacyFallback(t *testing.T) {
	coreChannelTestNoLegacy(t)
	for _, query := range []string{
		"?channel=nightly&arch=amd64",
		"?Channel=beta&arch=amd64",
		"?channel=Beta&arch=amd64",
		"?channel=&arch=amd64",
		"?channel=beta",
		"?channel=beta&arch=386",
		"?channel=beta&channel=stable&arch=amd64",
		"?channel=beta&arch=amd64&arch=arm64",
		"?channel=beta&arch=amd64&Arch=arm64",
		"?channel=%zz&arch=amd64",
		"?refresh=1;channel=beta&arch=amd64",
	} {
		t.Run(query, func(t *testing.T) {
			status, out := coresAvailable(t, query)
			if status != http.StatusBadRequest {
				t.Fatalf("status = %d, want 400: %v", status, out)
			}
		})
	}
}

func TestCoreChannelDiscoveryReturnsOnlyExactSignedPackRows(t *testing.T) {
	coreChannelTestNoLegacy(t)
	beta := coreChannelTestEntry("frp", "beta", "arm64", "0.61.1", nil)
	stable := coreChannelTestEntry("frp", "stable", "arm64", "0.61.2", nil)
	wrongRole := coreChannelTestEntry("gost", "beta", "arm64", "3.0.0", nil)
	wrongRole["name"] = "xray-linux-arm64.tar.gz"
	wrongRole["url"] = coresReleaseAssetURL("gost-v3.0.0", "xray-linux-arm64.tar.gz")
	coreChannelTestCatalog(t, beta, stable, wrongRole,
		coreChannelTestEntry("xray", "stable", "arm64", "26.11.9", nil),
		coreChannelTestEntry("matrix", "beta", "arm64", "1.0.0", nil),
		coreChannelTestEntry("wireguard", "beta", "arm64", "1.0.0", nil),
		coreChannelTestEntry("naive", "beta", "amd64", "154.0.8037.49-5", nil))

	status, out := coresAvailable(t, "?channel=beta&arch=arm64&refresh=1")
	rows, _ := out["cores"].([]any)
	expires, _ := out["expires_at"].(string)
	_, expiryErr := time.Parse(time.RFC3339Nano, expires)
	if status != http.StatusOK || out["channel"] != "beta" || out["generation"] != float64(7) || expiryErr != nil || len(rows) != 1 {
		t.Fatalf("wrong scoped envelope: status=%d body=%v", status, out)
	}
	row := rows[0].(map[string]any)
	if len(row) != 4 || row["core"] != "frp" || row["arch"] != "arm64" || row["active_status"] != "unknown" {
		t.Fatalf("wrong row or unsupported active claim: %v", row)
	}
	c := row["candidate"].(map[string]any)
	id, _ := c["candidate_id"].(string)
	if len(id) != 64 || len(c) != 10 || c["channel"] != "beta" || c["generation"] != float64(7) || c["component"] != "core/frp" ||
		c["os"] != "linux" || c["arch"] != "arm64" || c["version"] != beta["version"] || c["commit"] != beta["commit"] || c["sha256"] != beta["sha256"] || c["name"] != beta["name"] {
		t.Fatalf("candidate not restricted to the exact scoped pin: %v", c)
	}
	status, out = coresAvailable(t, "?channel=dev&arch=arm64")
	rows, ok := out["cores"].([]any)
	if status != http.StatusOK || !ok || len(rows) != 0 {
		t.Fatalf("missing selection must be empty, without fallback: %d %v", status, out)
	}
}

func TestCoreChannelDiscoveryRejectsMissingOrExpiredCatalog(t *testing.T) {
	coreChannelTestNoLegacy(t)
	t.Setenv("QUANTUM_CHANNEL_CATALOG_DIR", "")
	if status, out := coresAvailable(t, "?channel=stable&arch=amd64"); status != http.StatusServiceUnavailable {
		t.Fatalf("unconfigured catalog: status=%d body=%v", status, out)
	}
	doc := catalogTestDocument(coreChannelTestEntry("xray", "stable", "amd64", "26.11.9", nil))
	doc["expires_at"] = time.Now().UTC().Add(-time.Hour).Format(time.RFC3339)
	coreChannelTestFixture(t, doc)
	if status, out := coresAvailable(t, "?channel=stable&arch=amd64"); status != http.StatusServiceUnavailable {
		t.Fatalf("expired catalog: status=%d body=%v", status, out)
	}
}

func TestCoreChannelImportRejectsMixedSelectorsBeforeLegacyResolution(t *testing.T) {
	coreChannelTestNoLegacy(t)
	coreChannelTestKey(t)
	for _, tc := range []struct{ field, value, query string }{
		{"channel", "", ""},
		{"Channel", "beta", ""},
		{"candidate_id", strings.Repeat("a", 64), ""},
		{"", "", "?channel=beta"},
	} {
		t.Run(tc.field+tc.query, func(t *testing.T) {
			fields := map[string]string{"source": "repo", "engine": "frp", "goarch": "amd64"}
			if tc.field != "" {
				fields[tc.field] = tc.value
			}
			w := httptest.NewRecorder()
			handleEngineArtifactUpload(w, coreChannelTestImport(t, fields, tc.query))
			if w.Code != http.StatusBadRequest {
				t.Fatalf("status=%d body=%s", w.Code, w.Body.String())
			}
		})
	}
}

func TestCoreChannelImportStagesOnlyNeverChangesLegacyPublishing(t *testing.T) {
	coreChannelTestNoLegacy(t)
	withTempConfig(t)
	coreChannelTestKey(t)
	body := coreChannelTestPack(t, "xray", elf.EM_X86_64)
	e := coreChannelTestEntry("xray", "beta", "amd64", "26.11.9", body)
	coreChannelTestCatalog(t, e)
	id := coreChannelTestCandidateID(t)
	coreChannelTestTransport(t, func(r *http.Request) (*http.Response, error) {
		if r.URL.String() != e["url"] || r.Header.Get("Authorization") != "" || r.Header.Get("Cookie") != "" {
			t.Fatal("asset request is not the signed URL or forwarded an operator credential")
		}
		return &http.Response{StatusCode: http.StatusOK, Body: io.NopCloser(bytes.NewReader(body))}, nil
	})
	mux := http.NewServeMux()
	registerEngineArtifactRoutes(mux, "/test")
	fields := coreChannelTestStageFields(id)
	tok := newSessionToken()
	addSession(tok)
	t.Cleanup(func() { dropSession(tok) })
	call := func(session, csrf bool) *httptest.ResponseRecorder {
		r := coreChannelTestImport(t, fields, "")
		r.URL.Path = "/test" + r.URL.Path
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
	if w := call(false, false); w.Code != http.StatusUnauthorized {
		t.Fatalf("anonymous import status=%d", w.Code)
	}
	if w := call(true, false); w.Code != http.StatusForbidden {
		t.Fatalf("import without CSRF status=%d", w.Code)
	}
	coreChannelTestAssertNothingStaged(t)
	w := call(true, true)
	var out map[string]any
	_ = json.Unmarshal(w.Body.Bytes(), &out)
	if w.Code != http.StatusOK || out["status"] != "staged" || out["active_status"] != "unknown" || out["candidate_id"] != id || out["sha256"] != e["sha256"] {
		t.Fatalf("import claimed more or less than verified staging: %d %v", w.Code, out)
	}
	staged := filepath.Join(configDir, "core-channel-staging", id+".tar.gz")
	assertPerm0600(t, staged)
	if got, err := os.ReadFile(staged); err != nil || !bytes.Equal(got, body) {
		t.Fatalf("staged bytes do not match signed pack: %v", err)
	}
	s, err := MeshStore()
	if err != nil {
		t.Fatal(err)
	}
	if got := latestArtifactVersionFor(s, "xray", "amd64"); got != "" {
		t.Fatalf("staging changed legacy DesiredV2 selection: %q", got)
	}
	w = httptest.NewRecorder()
	mux.ServeHTTP(w, httptest.NewRequest("GET", "/test/api/agent/engine-artifacts?engine=xray&goarch=amd64", nil))
	if got := strings.TrimSpace(w.Body.String()); got != `{"artifacts":[]}` {
		t.Fatalf("staging leaked into legacy agent manifest: %s", got)
	}
	w = httptest.NewRecorder()
	mux.ServeHTTP(w, httptest.NewRequest("GET", "/test/api/agent/engine-artifacts/file/"+id+".tar.gz", nil))
	if w.Code != http.StatusNotFound {
		t.Fatalf("staged bytes are served to legacy agents: %d", w.Code)
	}
	if got := coreChannelTestCandidateID(t); got != id {
		t.Fatal("staging changed the discovery identity or active status")
	}
}

func TestCoreChannelImportRefusesDigestSignatureRoleAndArchitectureMismatch(t *testing.T) {
	for _, reason := range []string{"sha256", "signature", "role", "arch"} {
		t.Run(reason, func(t *testing.T) {
			withTempConfig(t)
			coreChannelTestNoLegacy(t)
			coreChannelTestKey(t)
			body := coreChannelTestPack(t, "xray", elf.EM_X86_64)
			switch reason {
			case "role":
				body = coreChannelTestPack(t, "gost", elf.EM_X86_64)
			case "arch":
				body = coreChannelTestPack(t, "xray", elf.EM_AARCH64)
			}
			e := coreChannelTestEntry("xray", "beta", "amd64", "26.11.9", body)
			switch reason {
			case "sha256":
				e["sha256"] = strings.Repeat("a", 64) // Ed25519 still verifies
			case "signature":
				e["signature"] = catalogTestEntry("core/xray", "beta", "amd64", e["name"].(string), []byte("other bytes"))["signature"]
			}
			coreChannelTestCatalog(t, e)
			id := coreChannelTestCandidateID(t)
			coreChannelTestTransport(t, func(_ *http.Request) (*http.Response, error) {
				return &http.Response{StatusCode: http.StatusOK, Body: io.NopCloser(bytes.NewReader(body))}, nil
			})
			w := httptest.NewRecorder()
			handleEngineArtifactUpload(w, coreChannelTestImport(t, coreChannelTestStageFields(id), ""))
			if w.Code != http.StatusBadGateway {
				t.Fatalf("bad %s must fail artifact verification: %d %s", reason, w.Code, w.Body.String())
			}
			coreChannelTestAssertNothingStaged(t)
		})
	}
}

func TestCoreChannelImportRechecksGenerationBeforeAndAfterDownload(t *testing.T) {
	withTempConfig(t)
	coreChannelTestNoLegacy(t)
	coreChannelTestKey(t)
	body := coreChannelTestPack(t, "xray", elf.EM_X86_64)
	doc := catalogTestDocument(coreChannelTestEntry("xray", "beta", "amd64", "26.11.9", body))
	dir := coreChannelTestFixture(t, doc)
	id := coreChannelTestCandidateID(t)
	advance := func(generation int) {
		doc["generation"] = generation
		catalogTestSign(t, dir, mustJSON(doc))
	}
	calls := 0
	coreChannelTestTransport(t, func(_ *http.Request) (*http.Response, error) {
		calls++
		advance(9)
		return &http.Response{StatusCode: http.StatusOK, Body: io.NopCloser(bytes.NewReader(body))}, nil
	})
	advance(8)
	for i, selected := range []string{id, coreChannelTestCandidateID(t)} {
		w := httptest.NewRecorder()
		handleEngineArtifactUpload(w, coreChannelTestImport(t, coreChannelTestStageFields(selected), ""))
		if w.Code != http.StatusConflict || calls != i {
			t.Fatalf("stale candidate did not fail at expected boundary: calls=%d status=%d body=%s", calls, w.Code, w.Body.String())
		}
		coreChannelTestAssertNothingStaged(t)
	}
}

func TestCoreChannelImportChecksRedirectsAndDownloadSize(t *testing.T) {
	for _, tc := range []struct {
		name, destination string
		oversized         bool
		wantStatus, calls int
	}{
		{"official CDN", "https://release-assets.githubusercontent.com/fixture", false, http.StatusOK, 2},
		{"unapproved host", "https://untrusted.invalid/fixture", false, http.StatusBadGateway, 1},
		{"insecure CDN", "http://release-assets.githubusercontent.com/fixture", false, http.StatusBadGateway, 1},
		{"oversized body", "", true, http.StatusBadGateway, 1},
	} {
		t.Run(tc.name, func(t *testing.T) {
			withTempConfig(t)
			coreChannelTestNoLegacy(t)
			coreChannelTestKey(t)
			body := coreChannelTestPack(t, "xray", elf.EM_X86_64)
			e := coreChannelTestEntry("xray", "beta", "amd64", "26.11.9", body)
			coreChannelTestCatalog(t, e)
			id := coreChannelTestCandidateID(t)
			oldLimit := engineArtifactMaxUpload
			if tc.oversized {
				engineArtifactMaxUpload = int64(len(body) - 1)
			}
			t.Cleanup(func() { engineArtifactMaxUpload = oldLimit })
			calls := 0
			coreChannelTestTransport(t, func(r *http.Request) (*http.Response, error) {
				calls++
				if calls == 1 && tc.destination != "" {
					return &http.Response{StatusCode: http.StatusFound, Body: http.NoBody,
						Header: http.Header{"Location": {tc.destination}}}, nil
				}
				if calls > 1 && r.URL.String() != tc.destination {
					t.Fatal("followed a different redirect than the fixture")
				}
				return &http.Response{StatusCode: http.StatusOK, ContentLength: -1, Body: io.NopCloser(bytes.NewReader(body))}, nil
			})
			w := httptest.NewRecorder()
			handleEngineArtifactUpload(w, coreChannelTestImport(t, coreChannelTestStageFields(id), ""))
			if w.Code != tc.wantStatus || calls != tc.calls {
				t.Fatalf("status=%d want=%d; requests=%d want=%d; body=%s", w.Code, tc.wantStatus, calls, tc.calls, w.Body.String())
			}
			if w.Code != http.StatusOK {
				coreChannelTestAssertNothingStaged(t)
			}
		})
	}
}

func TestCoreChannelImportRejectsURLFileAndRepeatedFields(t *testing.T) {
	withTempConfig(t)
	coreChannelTestNoLegacy(t)
	for _, field := range []string{"url", "file", "version", "engine", "goarch", "signature", "channel", "candidate_id", "core", "arch"} {
		t.Run(field, func(t *testing.T) {
			var b bytes.Buffer
			mw := multipart.NewWriter(&b)
			for k, v := range coreChannelTestStageFields(strings.Repeat("a", 64)) {
				_ = mw.WriteField(k, v)
			}
			if field == "file" {
				_, _ = mw.CreateFormFile("file", "synthetic.tar.gz")
			} else {
				_ = mw.WriteField(field, "synthetic-field")
			}
			_ = mw.Close()
			r := httptest.NewRequest("POST", "/api/mesh/engines/artifacts", &b)
			r.Header.Set("Content-Type", mw.FormDataContentType())
			w := httptest.NewRecorder()
			handleEngineArtifactUpload(w, r)
			if w.Code != http.StatusBadRequest || !strings.Contains(w.Body.String(), "E-CHANNEL-01") {
				t.Fatalf("unexpected response for forbidden field %q: %d %s", field, w.Code, w.Body.String())
			}
			coreChannelTestAssertNothingStaged(t)
		})
	}
}

func coreChannelTestNoLegacy(t *testing.T) {
	t.Helper()
	swapCoresSeams(t, nil, nil, nil)
	coresReleasesFetcher = func() ([]ghRelease, error) {
		t.Error("explicit channel consulted the legacy release feed")
		return nil, nil
	}
	coreChannelTestTransport(t, func(_ *http.Request) (*http.Response, error) {
		t.Error("unexpected asset transport call")
		return nil, errors.New("unexpected asset transport call")
	})
}

func coreChannelTestTransport(t *testing.T, fn catalogTestTransport) {
	t.Helper()
	old := http.DefaultTransport
	t.Cleanup(func() { http.DefaultTransport = old })
	http.DefaultTransport = fn
}

func coreChannelTestEntry(core, channel, arch, version string, body []byte) map[string]any {
	name := core + "-linux-" + arch + ".tar.gz"
	e := catalogTestEntry("core/"+core, channel, arch, name, body)
	e["url"] = coresReleaseAssetURL(core+"-v"+version, name)
	e["version"] = version
	return e
}

func coreChannelTestCatalog(t *testing.T, entries ...map[string]any) {
	t.Helper()
	coreChannelTestFixture(t, catalogTestDocument(entries...))
}

func coreChannelTestFixture(t *testing.T, doc map[string]any) string {
	t.Helper()
	old := releaseChannelTrustedUID
	t.Cleanup(func() { releaseChannelTrustedUID = old })
	releaseChannelTrustedUID = uint32(os.Geteuid())
	return catalogTestFixture(t, doc)
}

func coreChannelTestKey(t *testing.T) {
	t.Helper()
	// Deterministic synthetic publisher fixture bytes, never an installed key.
	pub, err := x509.MarshalPKIXPublicKey(catalogTestSigningKey("fixture artifact").Public())
	if err != nil {
		t.Fatal(err)
	}
	old := engineArtifactPubKeyOverride
	t.Cleanup(func() { engineArtifactPubKeyOverride = old })
	engineArtifactPubKeyOverride = pub
}

func coreChannelTestPack(t *testing.T, role string, machine elf.Machine) []byte {
	t.Helper()
	var b bytes.Buffer
	gz := gzip.NewWriter(&b)
	tr := tar.NewWriter(gz)
	data := catalogTestELF(machine)
	if err := tr.WriteHeader(&tar.Header{Name: "fixture/" + role, Mode: 0755, Size: int64(len(data))}); err != nil {
		t.Fatal(err)
	}
	if _, err := tr.Write(data); err != nil {
		t.Fatal(err)
	}
	if err := tr.Close(); err != nil {
		t.Fatal(err)
	}
	if err := gz.Close(); err != nil {
		t.Fatal(err)
	}
	return b.Bytes()
}

func coreChannelTestCandidateID(t *testing.T) string {
	t.Helper()
	status, out := coresAvailable(t, "?channel=beta&arch=amd64")
	rows, _ := out["cores"].([]any)
	if status != http.StatusOK || len(rows) != 1 {
		// The legacy feed (including the RED baseline) doesn't carry these fields.
		t.Fatalf("missing xray candidate: %d %v", status, out)
	}
	row := rows[0].(map[string]any)
	if row["core"] != "xray" || row["active_status"] != "unknown" {
		t.Fatalf("wrong core or false active claim: %v", row)
	}
	c, _ := row["candidate"].(map[string]any)
	id, _ := c["candidate_id"].(string)
	if len(id) != 64 {
		t.Fatalf("missing candidate ID: %v", c)
	}
	return id
}

func coreChannelTestStageFields(id string) map[string]string {
	return map[string]string{"source": "repo", "channel": "beta", "candidate_id": id, "core": "xray", "arch": "amd64"}
}

func coreChannelTestImport(t *testing.T, fields map[string]string, query string) *http.Request {
	t.Helper()
	var b bytes.Buffer
	mw := multipart.NewWriter(&b)
	for k, v := range fields {
		if err := mw.WriteField(k, v); err != nil {
			t.Fatal(err)
		}
	}
	if err := mw.Close(); err != nil {
		t.Fatal(err)
	}
	r := httptest.NewRequest("POST", "/api/mesh/engines/artifacts"+query, &b)
	r.Header.Set("Content-Type", mw.FormDataContentType())
	return r
}

func coreChannelTestAssertNothingStaged(t *testing.T) {
	t.Helper()
	if _, err := os.Lstat(filepath.Join(configDir, "core-channel-staging")); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("refusal created a persistent staging directory: %v", err)
	}
}
