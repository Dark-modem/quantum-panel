package panel

// mesh_patch_concurrency_test.go — Backend Developer #1, TW-BACKEND1-37.
// Concurrency / repeatability audit of the agent/topology/tunnel write
// APIs (complementing #862 list integration and #863 double-error fix):
// a PATCH that touches only one field must not resurrect a stale value
// of another field that a concurrent PATCH just changed. Before the
// fix, handleMeshTopoPatch read the row, upserted the whole topology
// (stale Enabled) and then wrote balancing in a second statement, and
// handleMeshTunnelPatch read the tunnel and rewrote the whole row —
// so a balancing-only / params-only PATCH racing an enabled=false
// PATCH could silently re-enable the topology/tunnel (lost update),
// and a failure between the two topology writes left partial state
// behind an error response.

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
)

// patchRaw issues one PATCH without touching *testing.T, so it is
// safe to call from goroutines.
func patchRaw(c *http.Client, srv *httptest.Server, path string, body any) (int, string) {
	b, _ := json.Marshal(body)
	req, err := http.NewRequest("PATCH", srv.URL+path, strings.NewReader(string(b)))
	if err != nil {
		return 0, err.Error()
	}
	req.Header.Set("Content-Type", "application/json")
	resp, err := c.Do(req)
	if err != nil {
		return 0, err.Error()
	}
	defer resp.Body.Close()
	raw, _ := io.ReadAll(resp.Body)
	return resp.StatusCode, string(raw)
}

func TestMeshTopoPatchConcurrentFieldsNoLostUpdate(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	topos, err := s.ListTopologies()
	if err != nil || len(topos) != 1 {
		t.Fatalf("seed topologies: %v %v", topos, err)
	}
	topoID := topos[0].ID
	path := fmt.Sprintf("/api/mesh/topologies/%d", topoID)

	var wg sync.WaitGroup
	errs := make(chan string, 512)
	// Balancing-only PATCHes hammering while enabled flips off once:
	// none of them may write back the stale enabled=true they read.
	for g := 0; g < 4; g++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for i := 0; i < 50; i++ {
				code, raw := patchRaw(c, srv, path,
					map[string]any{"health_check": map[string]any{"interval_s": 30}})
				if code != 200 {
					errs <- fmt.Sprintf("balancing patch: %d %s", code, raw)
					return
				}
			}
		}()
	}
	code, raw := patchRaw(c, srv, path, map[string]any{"enabled": false})
	if code != 200 {
		t.Fatalf("enabled patch: %d %s", code, raw)
	}
	wg.Wait()
	close(errs)
	for e := range errs {
		t.Fatal(e)
	}

	// One more balancing-only PATCH after the dust settles (repeat of
	// the same request must also keep enabled=false).
	code, raw = patchRaw(c, srv, path,
		map[string]any{"health_check": map[string]any{"interval_s": 30}})
	if code != 200 {
		t.Fatalf("repeat balancing patch: %d %s", code, raw)
	}
	tp, err := s.GetTopology(topoID)
	if err != nil {
		t.Fatal(err)
	}
	if tp.Enabled {
		t.Fatal("lost update: balancing-only PATCH resurrected enabled=true")
	}
	if !strings.Contains(tp.HealthCheck, "interval_s") {
		t.Fatalf("health_check not stored: %q", tp.HealthCheck)
	}
}

func TestMeshTunnelPatchConcurrentFieldsNoLostUpdate(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	tun, err := s.GetTunnelByKey("tl-a")
	if err != nil {
		t.Fatal(err)
	}
	path := fmt.Sprintf("/api/mesh/tunnels/%d", tun.ID)

	var wg sync.WaitGroup
	errs := make(chan string, 512)
	// Params-only PATCHes hammering while enabled flips off once:
	// none of them may write back the stale enabled=true they read.
	for g := 0; g < 4; g++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for i := 0; i < 50; i++ {
				code, raw := patchRaw(c, srv, path,
					map[string]any{"engine_params": map[string]any{"note": "x"}})
				if code != 200 {
					errs <- fmt.Sprintf("params patch: %d %s", code, raw)
					return
				}
			}
		}()
	}
	code, raw := patchRaw(c, srv, path, map[string]any{"enabled": false})
	if code != 200 {
		t.Fatalf("enabled patch: %d %s", code, raw)
	}
	wg.Wait()
	close(errs)
	for e := range errs {
		t.Fatal(e)
	}

	code, raw = patchRaw(c, srv, path,
		map[string]any{"engine_params": map[string]any{"note": "x"}})
	if code != 200 {
		t.Fatalf("repeat params patch: %d %s", code, raw)
	}
	got, err := s.GetTunnel(tun.ID)
	if err != nil {
		t.Fatal(err)
	}
	if got.Enabled {
		t.Fatal("lost update: params-only PATCH resurrected enabled=true")
	}
	if !strings.Contains(got.EngineParams, "note") {
		t.Fatalf("engine_params not stored: %q", got.EngineParams)
	}
}
