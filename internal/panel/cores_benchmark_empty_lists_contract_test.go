package panel

// Empty-state wire contract for the cores/benchmark endpoints the
// dashboard consumes for official screenshots: a fresh panel has no
// artifacts and no benchmark history, and those lists must serialize
// as [] (like benchmark metrics, cores rows and dashboard peers),
// never null. The screenshot runner's empty shots run on exactly
// this fresh-panel state.

import (
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestCoresBenchmarkEmptyListsAreArraysNotNull(t *testing.T) {
	env := newEngineTestEnv(t)
	for _, path := range []string{"/api/mesh/engines", "/api/mesh/engines/artifacts"} {
		req, _ := http.NewRequest("GET", env.srv.URL+path, nil)
		resp, err := env.client.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		body, _ := io.ReadAll(resp.Body)
		resp.Body.Close()
		if resp.StatusCode != 200 {
			t.Fatalf("%s: status %d body %s", path, resp.StatusCode, body)
		}
		if !strings.Contains(string(body), `"artifacts":[]`) {
			t.Errorf("%s: empty artifacts must be [], body %s", path, body)
		}
	}

	withTempConfig(t)
	hw := httptest.NewRecorder()
	handleBenchmarkPairGet(hw, httptest.NewRequest("GET", "/", nil))
	if hw.Code != 200 {
		t.Fatalf("pair get: status %d body %s", hw.Code, hw.Body.String())
	}
	for _, want := range []string{`"history":[]`, `"results":[]`} {
		if !strings.Contains(hw.Body.String(), want) {
			t.Errorf("pair get: empty state must contain %s, body %s", want, hw.Body.String())
		}
	}
}
