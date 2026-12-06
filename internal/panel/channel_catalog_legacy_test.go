package panel

// channel_catalog_legacy_test.go — the catalog is opt-in. Until an
// administrator points QUANTUM_CHANNEL_CATALOG_DIR at a provisioned
// directory, the discovery and update endpoints answer exactly as they did
// before the catalog existed, because the installed UI still selects a
// GitHub feed with ?channel=dev|stable and posts that word in the group
// update. Once the variable is set, a catalog that cannot be read refuses
// explicitly and nothing falls back to the legacy path.

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestReleaseChannelUnconfiguredKeepsTheLegacyContract(t *testing.T) {
	withTmpConfig(t)
	t.Setenv(releaseChannelCatalogEnv, "")
	swapDiscoverSeams(t, fakeDiscoverReleases(), nil)
	seedAgents(t, sampleAgents())
	resetGroupState(t)

	rec := httptest.NewRecorder()
	handleReleases(rec, httptest.NewRequest("GET", "/api/releases?channel=dev", nil))
	if rec.Code != http.StatusOK || !strings.Contains(rec.Body.String(), "dev-r9") {
		t.Fatalf("legacy dev feed without a catalog => %d %s", rec.Code, rec.Body.String())
	}
	for _, tc := range []struct {
		name    string
		handler func(http.ResponseWriter, *http.Request)
		path    string
	}{
		{"available", handleUpdateAvailable, "/api/update/available?channel=stable"},
		{"version", handleVersion, "/api/version?channel=stable"},
		{"agents", handleAgentUpdates, "/api/agents/updates?channel=stable"},
		{"odd value", handleUpdateAvailable, "/api/update/available?channel=<script>"},
	} {
		out := getJSON2(t, tc.handler, tc.path)
		if _, ok := out["generation"]; ok {
			t.Fatalf("%s: a catalog answer without a catalog: %v", tc.name, out)
		}
		if tc.name == "agents" {
			if _, ok := out["agents"]; !ok {
				t.Fatalf("%s: the legacy agent rows are gone: %v", tc.name, out)
			}
		} else if out["channel"] != channelStable {
			t.Fatalf("%s: legacy channel = %v", tc.name, out["channel"])
		}
	}

	for _, body := range []string{`{"channel":"stable"}`, `{"channel":"dev"}`} {
		t.Run(body, func(t *testing.T) {
			resetGroupState(t)
			old := agentUpdateDispatch
			agentUpdateDispatch = func(id, version, url string) (agentCommandResult, error) {
				return agentCommandResult{}, nil
			}
			t.Cleanup(func() { agentUpdateDispatch = old })
			rec := httptest.NewRecorder()
			handleAgentUpdateOutdatedPost(rec, httptest.NewRequest("POST", "/api/agents/update-outdated", strings.NewReader(body)))
			if rec.Code != http.StatusOK {
				t.Fatalf("legacy group update without a catalog => %d %s", rec.Code, rec.Body.String())
			}
			// Leave no worker behind: the next subtest resets the queue state.
			deadline := time.Now().Add(2 * time.Second)
			for {
				agentGroupMu.Lock()
				running := agentGroupRun
				agentGroupMu.Unlock()
				if !running {
					break
				}
				if time.Now().After(deadline) {
					t.Fatal("the group update did not finish")
				}
				time.Sleep(time.Millisecond)
			}
		})
	}
}

func TestReleaseChannelConfiguredButUnreadableNeverFallsBack(t *testing.T) {
	withTmpConfig(t)
	t.Setenv(releaseChannelCatalogEnv, t.TempDir()) // set, but no catalog in it
	swapDiscoverSeams(t, fakeDiscoverReleases(), nil)
	seedAgents(t, sampleAgents())
	resetGroupState(t)

	refused := func(name string, handler func(http.ResponseWriter, *http.Request), method, path, body string) {
		t.Helper()
		rec := httptest.NewRecorder()
		handler(rec, httptest.NewRequest(method, path, strings.NewReader(body)))
		if rec.Code != http.StatusServiceUnavailable || !strings.Contains(rec.Body.String(), "E-CHANNEL-02") {
			t.Fatalf("%s: want 503 E-CHANNEL-02, got %d %s", name, rec.Code, rec.Body.String())
		}
	}
	refused("releases", handleReleases, "GET", "/api/releases?channel=stable", "")
	refused("available", handleUpdateAvailable, "GET", "/api/update/available?channel=dev", "")
	refused("version", handleVersion, "GET", "/api/version?channel=beta", "")
	refused("agents", handleAgentUpdates, "GET", "/api/agents/updates?channel=stable", "")

	// The omitted forms are still the legacy contract.
	if out := getJSON2(t, handleUpdateAvailable, "/api/update/available"); out["channel"] != channelStable {
		t.Fatalf("omitted channel must stay legacy: %v", out)
	}
	rec := httptest.NewRecorder()
	handleAgentUpdateOutdatedPost(rec, httptest.NewRequest("POST", "/api/agents/update-outdated", strings.NewReader(`{"channel":"stable"}`)))
	if rec.Code != http.StatusBadRequest || !strings.Contains(rec.Body.String(), "E-AGENT-08") {
		t.Fatalf("a bare channel in the group update must be refused once a catalog is configured: %d %s", rec.Code, rec.Body.String())
	}
}
