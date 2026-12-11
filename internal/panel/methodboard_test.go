package panel

// The legacy format remains readable, but no historical read starts work or recommends deployment.

import (
	"encoding/json"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"testing"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

// ---- candidates (the deterministic method list) ----------------------------

func TestMethodBoardCandidates(t *testing.T) {
	// no catalogs: exactly the panel-known engines, uiKnownEngines order
	got := methodBoardCandidates(nil, nil)
	if len(got) != len(uiKnownEngines) {
		t.Fatalf("no catalogs: %d candidates, want %d", len(got), len(uiKnownEngines))
	}
	for i, e := range uiKnownEngines {
		if got[i] != e {
			t.Fatalf("order drift at %d: %q vs %q", i, got[i], e)
		}
	}
	// catalog-agreed extras land alphabetically after the known set; an
	// engine only ONE agent reports never becomes a candidate
	iran := []string{"matrix", "zengine", "solo"}
	kharej := []string{"matrix", "zengine"}
	got = methodBoardCandidates(iran, kharej)
	want := append(append([]string{}, uiKnownEngines...), "zengine")
	if strings.Join(got, ",") != strings.Join(want, ",") {
		t.Fatalf("catalog extras: got %v, want %v", got, want)
	}
	// the manifest join (the BACKEND-43 seam): every method id of an agreed
	// core appends; duplicate ids dedup
	oldMethods, oldEntry := mboardManifestMethodsFn, mboardManifestEntryFn
	t.Cleanup(func() { mboardManifestMethodsFn, mboardManifestEntryFn = oldMethods, oldEntry })
	mboardManifestMethodsFn = func(core string) []methodManifestEntry {
		if core == "zengine" {
			return []methodManifestEntry{
				{ID: "zm-1", Engine: "zengine", Layer: "L3", Transport: "udp", IPVer: "both"},
				{ID: "zm-2", Engine: "zengine", Layer: "L2", Transport: "raw-ip", IPVer: "v4"},
				{ID: "matrix"}, // a duplicate id never re-probes an existing row
			}
		}
		return nil
	}
	mboardManifestEntryFn = func(method string) (methodManifestEntry, bool) {
		if method == "zm-1" {
			return methodManifestEntry{ID: "zm-1", Engine: "zengine", Layer: "L3", Transport: "udp", IPVer: "both"}, true
		}
		return methodManifestEntry{}, false
	}
	got = methodBoardCandidates(iran, kharej)
	if len(got) != len(want)+2 || got[len(got)-2] != "zm-1" || got[len(got)-1] != "zm-2" {
		t.Fatalf("manifest join: got %v, want %v + [zm-1 zm-2]", got, want)
	}
	// entry lookup: a manifest method resolves with the manifest's metadata,
	// a catalog engine does not
	if m, ok := mboardManifestEntryOf("zm-1"); !ok || m.Engine != "zengine" || m.Layer != "L3" {
		t.Fatalf("manifest entry lookup: %v %v", m, ok)
	}
	if _, ok := mboardManifestEntryOf("matrix"); ok {
		t.Fatalf("catalog engine misresolved as a manifest method")
	}
}

// ---- handler: hostile-input matrix + single-flight -------------------------

func mboardHandlerReq(t *testing.T, q string) *httptest.ResponseRecorder {
	t.Helper()
	r := httptest.NewRequest("GET", "/api/benchmark/method-board?"+q, nil)
	w := httptest.NewRecorder()
	handleMethodBoard(w, r)
	return w
}

func TestMethodBoardHandlerInputMatrix(t *testing.T) {
	withTempConfig(t)
	withMeshStore(t)
	// missing params → E-IN-02
	if w := mboardHandlerReq(t, ""); !strings.Contains(w.Body.String(), "E-IN-02") {
		t.Fatalf("missing params: %s", w.Body.String())
	}
	if w := mboardHandlerReq(t, "iran=agt_xxxxxxxxxxxx"); !strings.Contains(w.Body.String(), "E-IN-02") {
		t.Fatalf("missing kharej: %s", w.Body.String())
	}
	// same agent twice → E-IN-06
	if w := mboardHandlerReq(t, "iran=agt_xxxxxxxxxxxx&kharej=agt_xxxxxxxxxxxx"); !strings.Contains(w.Body.String(), "E-IN-06") {
		t.Fatalf("same agent: %s", w.Body.String())
	}
	// bad agent ids (hostile-input matrix) → E-IN-06
	for _, bad := range []string{"../../etc/passwd", "agt_short", "agt_" + strings.Repeat("g", 40), "<script>", "agt_!!!"} {
		if w := mboardHandlerReq(t, "iran="+bad+"&kharej=agt_999988887777"); !strings.Contains(w.Body.String(), "E-IN-06") {
			t.Fatalf("bad agent %q: %s", bad, w.Body.String())
		}
	}
}

type mboardSnap struct {
	Running            bool                 `json:"running"`
	Phase              string               `json:"phase"`
	Cached             bool                 `json:"cached"`
	Best               any                  `json:"best"`
	Error              string               `json:"error"`
	Rows               []methodBoardRow     `json:"rows"`
	PendingAgentFields []mboardPendingField `json:"pending_agent_fields"`
}

func mboardDecodeSnap(t *testing.T, w *httptest.ResponseRecorder) mboardSnap {
	t.Helper()
	var out mboardSnap
	if err := json.Unmarshal(w.Body.Bytes(), &out); err != nil {
		t.Fatalf("decode snapshot: %v — body %.200s", err, w.Body.String())
	}
	return out
}

func TestMethodBoardHandlerIsReadOnly(t *testing.T) {
	withTempConfig(t)
	s := withMeshStore(t)
	iranSrv, err := s.UpsertServer(store.Server{Name: "ir-1", Role: "iran"})
	if err != nil {
		t.Fatal(err)
	}
	kharejSrv, err := s.UpsertServer(store.Server{Name: "fx-1", Role: "foreign"})
	if err != nil {
		t.Fatal(err)
	}
	topoID, err := s.UpsertTopology(store.Topology{Name: "topo-1", Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	_ = s.AddTopologyMember(topoID, iranSrv)
	_ = s.AddTopologyMember(topoID, kharejSrv)
	_ = s.UpsertAgent(store.Agent{ID: "agt_aaaabbbbcccc", Name: "iran-a", ServerID: iranSrv})
	_ = s.UpsertAgent(store.Agent{ID: "agt_dddd0000eeee", Name: "kharej-a", ServerID: kharejSrv})
	const q = "iran=agt_aaaabbbbcccc&kharej=agt_dddd0000eeee"

	// first GET without run: the cached empty board answers 200 with the
	// catalog-shaped rows (reachability unprobed) — the UI renders the
	// method catalog immediately
	w := mboardHandlerReq(t, q)
	if w.Code != 200 {
		t.Fatalf("cached GET: %d %s", w.Code, w.Body.String())
	}
	snap := mboardDecodeSnap(t, w)
	if len(snap.Rows) != 0 || snap.Best != nil || snap.Running {
		t.Fatalf("cached snapshot: running=%v rows=%d best=%v", snap.Running, len(snap.Rows), snap.Best)
	}

	// A legacy refresh query is never permission to allocate resources.
	w = mboardHandlerReq(t, q+"&run=1")
	if w.Code != 405 {
		t.Fatalf("legacy GET started work: HTTP %d", w.Code)
	}
	snap = mboardDecodeSnap(t, mboardHandlerReq(t, q))
	if snap.Running || snap.Cached {
		t.Fatal("read-only board started a run")
	}
	rows, err := s.ListTunnels(topoID)
	if err != nil || len(rows) != 0 {
		t.Fatal("GET changed the topology")
	}
	// the honest pending-field declaration rides every snapshot
	if len(snap.PendingAgentFields) == 0 || snap.PendingAgentFields[0].Field != "pmtu" || snap.PendingAgentFields[0].Flag != "AGENT-31" {
		t.Fatalf("pending_agent_fields: %+v", snap.PendingAgentFields)
	}
}

// ---- persistence: the restart note ---------------------------------------

func TestMboardRestoreUnfinishedBoard(t *testing.T) {
	withTempConfig(t)
	blob := `[{"iran":"agt_001122334455","kharej":"agt_66778899aabb","iran_name":"iran-a","kharej_name":"kharej-a",
		"rows":[{"method":"matrix","engine":"matrix","reachability":"ok","latency_ms":25,"latency_samples":3,"score":92,"score_basis":["latency"]}],
		"started":` + strconv.FormatInt(time.Now().Add(-time.Hour).Unix(), 10) + `,"finished":0,"error":""}]`
	path := filepath.Join(configDir, "benchmark-method-board.json")
	if err := os.WriteFile(path, []byte(blob), 0o600); err != nil {
		t.Fatal(err)
	}
	restoreMBoards()
	mboardMu.Lock()
	st := mboardBy[mboardKey("agt_001122334455", "agt_66778899aabb")]
	mboardMu.Unlock()
	if st == nil {
		t.Fatalf("board not restored")
	}
	st.mu.Lock()
	rows, boardErr := st.rows, st.boardErr
	st.mu.Unlock()
	if len(rows) != 1 || rows[0].Method != "matrix" {
		t.Fatalf("restored rows: %+v", rows)
	}
	if boardErr == "" {
		t.Fatalf("an unfinished board must carry the restart note")
	}
	// the recommendation is recomputed from the restored rows (the state
	// file round-trips numbers as float64 — the Deploy Best pass survives)
	snap := mboardSnapshot(st)
	got := snap["rows"].([]methodBoardRow)
	if snap["best"] != nil || got[0].Recommended {
		t.Fatal("historical passive traffic must not recommend deployment")
	}
	if len(got) != 1 {
		t.Fatalf("restored rows snapshot: %+v", got)
	}
	if sc, ok := got[0].Score.(float64); !ok || sc != 92 {
		t.Fatal("legacy score lost from historical row")
	}
	// a corrupt state file never panics the restore
	if err := os.WriteFile(path, []byte("{not json"), 0o600); err != nil {
		t.Fatal(err)
	}
	restoreMBoards()
}
