package panel

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net"
	"net/http/httptest"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

var benchIDs = [2]string{"agt_111111111111", "agt_222222222222"}

// This transport exists in _test.go only. No address, port, shell command or arbitrary
// payload enters from the request. Both endpoints reserve only ephemeral loopback sockets.
type fixturePairDriver struct {
	mu                        sync.Mutex
	sockets                   map[string]map[string]net.Listener
	refuse, hold, wrong, fail string
	entered                   chan struct{}
	wait                      bool
	measures                  int
}

func (f *fixturePairDriver) Consent(_ context.Context, j pairWork, id string) bool {
	return id != f.refuse && (id == j.Peers[0] || id == j.Peers[1])
}
func (f *fixturePairDriver) Measure(ctx context.Context, j pairWork) (pairBatch, error) {
	f.mu.Lock()
	f.measures++
	if f.sockets == nil {
		f.sockets = map[string]map[string]net.Listener{}
	}
	f.sockets[j.ResourceID] = map[string]net.Listener{}
	f.mu.Unlock()
	for i, id := range j.Peers {
		l, err := net.Listen("tcp4", []string{"127.0.0.1:0", "127.0.0.2:0"}[i])
		if err != nil {
			return pairBatch{}, err
		}
		f.mu.Lock()
		f.sockets[j.ResourceID][id] = l
		f.mu.Unlock()
	}
	if f.entered != nil {
		close(f.entered)
	}
	if f.wait {
		<-ctx.Done()
		return pairBatch{}, ctx.Err()
	}
	if f.fail != "" {
		return pairBatch{}, errors.New("fixture failure")
	}
	f.mu.Lock()
	listener := f.sockets[j.ResourceID][j.Peers[1]]
	local := f.sockets[j.ResourceID][j.Peers[0]]
	f.mu.Unlock()
	// The two fictional peers own distinct loopback addresses. One connection per
	// direction: source-bound, exact preallocated destination, no caller-provided target.
	listeners := [2]net.Listener{local, listener}
	var send [2]net.Conn
	var workers sync.WaitGroup
	defer workers.Wait()
	for i, own := range listeners {
		peer := listeners[1-i]
		srcIP := own.Addr().(*net.TCPAddr).IP
		if !srcIP.IsLoopback() || !peer.Addr().(*net.TCPAddr).IP.IsLoopback() {
			return pairBatch{}, errors.New("not a loopback fixture")
		}
		tcp := peer.(*net.TCPListener)
		_ = tcp.SetDeadline(time.Now().Add(2 * time.Second))
		workers.Add(1)
		go func() {
			defer workers.Done()
			conn, e := tcp.AcceptTCP()
			if e != nil {
				return
			}
			defer conn.Close()
			if !conn.RemoteAddr().(*net.TCPAddr).IP.Equal(srcIP) {
				return
			}
			_ = conn.SetDeadline(time.Now().Add(2 * time.Second))
			_, _ = io.CopyN(conn, conn, int64(pairFrameBytes*pairProbeCount/2))
		}()
		dial := net.Dialer{Timeout: time.Second, LocalAddr: &net.TCPAddr{IP: srcIP}}
		conn, e := dial.DialContext(ctx, "tcp4", peer.Addr().String())
		if e != nil {
			return pairBatch{}, e
		}
		defer conn.Close()
		_ = conn.SetDeadline(time.Now().Add(2 * time.Second))
		send[i] = conn
	}
	out := pairBatch{Work: j, Source: "loopback-fixture"}
	frame := make([]byte, pairFrameBytes)
	buf := make([]byte, len(frame))
	for i := 0; i < pairProbeCount; i++ {
		frame[0] = byte(i + 1)
		start := time.Now()
		c := send[i%2]
		if _, e := c.Write(frame); e != nil {
			return pairBatch{}, e
		}
		if _, e := io.ReadFull(c, buf); e != nil || string(buf) != string(frame) {
			return pairBatch{}, errors.New("fixture echo mismatch")
		}
		dt := time.Since(start)
		out.Probes = append(out.Probes, pairProbe{Sequence: i + 1, Received: true, RTT: dt, Elapsed: dt, Bytes: pairFrameBytes})
	}
	return out, nil
}
func (f *fixturePairDriver) Release(_ context.Context, j pairWork, id string) (pairReceipt, error) {
	f.mu.Lock()
	defer f.mu.Unlock()
	if id == f.hold {
		return pairReceipt{}, errors.New("offline")
	}
	if id == f.wrong {
		return pairReceipt{RunID: "stale", ResourceID: j.ResourceID, AgentID: id, Removed: true}, nil
	}
	if l := f.sockets[j.ResourceID][id]; l != nil {
		if err := l.Close(); err != nil {
			return pairReceipt{}, err
		}
		delete(f.sockets[j.ResourceID], id)
	}
	return pairReceipt{RunID: j.RunID, ResourceID: j.ResourceID, AgentID: id, Removed: true}, nil
}
func pairTestSpec() pairSelection {
	return pairSelection{TopologyID: 1, Name: "QA pair", Servers: [2]int64{1, 2}, Peers: benchIDs, Methods: []string{"gre"}}
}
func waitPair(t *testing.T, c *pairController) {
	t.Helper()
	until := time.Now().Add(4 * time.Second)
	for !c.worker.TryLock() {
		if time.Now().After(until) {
			t.Fatal("benchmark worker exceeded deadline")
		}
		time.Sleep(time.Millisecond)
	}
	c.worker.Unlock()
}
func readPair(t *testing.T, c *pairController) *pairRunRecord {
	t.Helper()
	j, e := c.read()
	if e != nil || j.Current == nil {
		t.Fatalf("missing journal: %v", e)
	}
	return j.Current
}
func TestPairOwnedCancelRecovery(t *testing.T) {
	d := t.TempDir()
	c := newPairController(d)
	f := &fixturePairDriver{entered: make(chan struct{}), wait: true, hold: benchIDs[1]}
	id, e := c.start(pairTestSpec(), f, func() error { return nil })
	if e != nil {
		t.Fatal(e)
	}
	select {
	case <-f.entered:
	case <-time.After(3 * time.Second):
		t.Fatal("fixture did not start")
	}
	j := readPair(t, c)
	if j.ID != id || len(j.Resources) != 1 || j.Resources[0].Ends != [2]string{"queued", "queued"} {
		t.Fatal("no durable per-end ownership before allocation")
	}
	if c.stop("stale") == nil {
		t.Fatal("stale run cancelled current work")
	}
	if e = c.stop(id); e != nil {
		t.Fatal(e)
	}
	waitPair(t, c)
	j = readPair(t, c)
	if j.Phase != "cleanup_pending" || j.Resources[0].Ends != [2]string{"confirmed", "queued"} || j.CleanupConfirmed() {
		t.Fatalf("cancel: %+v", j.Resources)
	}
	if c.clear(id) == nil {
		t.Fatal("pending cleanup cleared")
	}
	if _, e = c.start(pairTestSpec(), f, func() error { return nil }); e == nil {
		t.Fatal("new run overwrote cleanup")
	}
	fresh := newPairController(d)
	f.hold = ""
	f.wrong = benchIDs[1]
	fresh.recover(f)
	if readPair(t, fresh).CleanupConfirmed() {
		t.Fatal("wrong run receipt confirmed cleanup")
	}
	f.wrong = ""
	fresh.recover(f)
	j = readPair(t, fresh)
	if !j.CleanupConfirmed() || j.Phase != "stopped" || f.measures != 1 || len(f.sockets[j.Resources[0].ID]) != 0 {
		t.Fatalf("recovery: %s %+v", j.Phase, j.Resources)
	}
	fresh.recover(f)
	if e = fresh.clear(id); e != nil {
		t.Fatal(e)
	}
	j2, _ := fresh.read()
	if j2.Current != nil || len(j2.History) != 1 {
		t.Fatal("clear erased history or recovery duplicated it")
	}
}
func TestPairOwnedLoopbackAndWriteFence(t *testing.T) {
	c := newPairController(t.TempDir())
	f := new(fixturePairDriver)
	id, e := c.start(pairTestSpec(), f, func() error { return nil })
	if e != nil {
		t.Fatal(e)
	}
	waitPair(t, c)
	r := readPair(t, c)
	if !r.CleanupConfirmed() || r.Phase != "completed" || len(r.Results) != 1 || r.Results[0].Source != "loopback-fixture" || r.Results[0].Rank != 1 || r.Results[0].Goodput <= 0 || r.Results[0].SampleCount != pairProbeCount {
		t.Fatalf("unqualified loopback result: %+v", r.Results)
	}
	if e = c.clear(id); e != nil {
		t.Fatal(e)
	}
	broken := newPairController(filepath.Join(c.path, "impossible"))
	if _, e = broken.start(pairTestSpec(), f, func() error { return nil }); e == nil || f.measures != 1 {
		t.Fatal("allocated with unwritable journal")
	}
}
func TestPairRejectMissingOrUnstableSamples(t *testing.T) {
	w := pairWork{RunID: "r", ResourceID: "s", Method: "gre", Peers: benchIDs}
	batch := func(rtts []int, bytes int) pairBatch {
		b := pairBatch{Work: w, Source: "loopback-fixture"}
		for i, ms := range rtts {
			b.Probes = append(b.Probes, pairProbe{Sequence: i + 1, Received: true, RTT: time.Duration(ms) * time.Millisecond, Elapsed: time.Duration(ms) * time.Millisecond, Bytes: bytes})
		}
		return b
	}
	stable := assessPair(w, batch([]int{20, 20, 20, 20, 20, 20}, pairFrameBytes))
	fast := assessPair(w, batch([]int{1, 6, 1, 6, 1, 6}, pairFrameBytes))
	if fast.Goodput <= stable.Goodput || fast.JitterMs <= stable.JitterMs {
		t.Fatal("fixture ordering invalid")
	}
	stable.Method = "stable"
	fast.Method = "fast"
	rows := []pairBenchResult{fast, stable, assessPair(w, batch([]int{1}, pairFrameBytes))}
	rankPair(rows)
	if rows[1].Rank != 1 || rows[0].Rank != 2 || rows[2].Rank != 0 || rows[2].Note == "" {
		t.Fatalf("rank=%+v", rows)
	}
	wrong := batch([]int{3, 3, 3, 3, 3, 3}, pairFrameBytes)
	wrong.Work.ResourceID = "other"
	if v := assessPair(w, wrong); v.Status == "ok" || v.Note == "" {
		t.Fatal("other resource ranked")
	}
	dup := batch([]int{3, 3, 3, 3, 3, 3}, pairFrameBytes)
	dup.Probes[1].Sequence = 1
	if assessPair(w, dup).Status == "ok" {
		t.Fatal("duplicate sample ranked")
	}
}
func TestPairSelectionAndAbsentCapability(t *testing.T) {
	withTempConfig(t)
	s := withMeshStore(t)
	st := pairTestSpec()
	st.TopologyID, _ = s.UpsertTopology(store.Topology{Name: "QA pair", Enabled: true})
	var recs []agentRecord
	for i, role := range []string{"iran", "foreign"} {
		id := benchIDs[i]
		srv, e := s.UpsertServer(store.Server{Name: role, Role: role})
		if e != nil {
			t.Fatal(e)
		}
		st.Servers[i] = srv
		if e = s.AddTopologyMember(st.TopologyID, srv); e != nil {
			t.Fatal(e)
		}
		if e = s.UpsertAgent(store.Agent{ID: id, Name: role, Role: role, ServerID: srv, Status: "online", LastSeen: time.Now().Unix()}); e != nil {
			t.Fatal(e)
		}
		schema := `[{"id":"ctunnel","version":"2.0.0","params_schema":{"method":["gre","other","out-of-scope-fixture"]}}]`
		if i == 1 {
			schema = strings.Replace(schema, "other", "second", 1)
		}
		if e = s.SetAgentV2Session(id, 2, schema); e != nil {
			t.Fatal(e)
		}
		if e = s.UpsertAgentEngine(store.AgentEngine{AgentID: id, Engine: "ctunnel", Version: "2.0.0", Installed: true, Desired: true, UpdatedAt: time.Now().Unix()}); e != nil {
			t.Fatal(e)
		}
		recs = append(recs, agentRecord{ID: id, Role: role, KeyHash: strings.Repeat("a", 64)})
	}
	seedAgents(t, recs)
	// A normal managed row with a benchmark-like key remains operator-owned.
	// This exercises the integrated store's atomic membership guard, without
	// launching or configuring any tunnel on an endpoint.
	const ordinaryKey = "bench-gre-ordinary"
	if _, err := s.UpsertManagedTunnel(store.Tunnel{TunnelKey: ordinaryKey, TopologyID: st.TopologyID,
		LocalServerID: st.Servers[0], RemoteServerID: st.Servers[1], Engine: "ctunnel", Enabled: false}); err != nil {
		t.Fatal(err)
	}
	before, err := s.GetTunnelByKey(ordinaryKey)
	if err != nil {
		t.Fatal(err)
	}
	req := pairRequest{TopologyID: st.TopologyID, IranServer: st.Servers[0], ForeignServer: st.Servers[1], IranAgent: benchIDs[0], ForeignAgent: benchIDs[1], Engines: []string{"ctunnel"}}
	p, e := selectPair(s, req)
	if e != nil || len(p.Methods) != 1 || p.Methods[0] != "gre" {
		t.Fatalf("intersection: %+v %v", p, e)
	}
	buf, _ := json.Marshal(req)
	hw := httptest.NewRecorder()
	handleBenchmarkPairRun(hw, httptest.NewRequest("POST", "/", strings.NewReader(string(buf))))
	if hw.Code != 503 || !strings.Contains(hw.Body.String(), "capability") {
		t.Fatalf("stock agent gate: HTTP %d", hw.Code)
	}
	req.Methods = []string{"other"}
	if _, e = selectPair(s, req); e == nil {
		t.Fatal("one-sided method accepted")
	}
	req.Methods = nil
	req.ForeignAgent = benchIDs[0]
	if _, e = selectPair(s, req); e == nil {
		t.Fatal("wrong agent accepted")
	}
	req.ForeignAgent = benchIDs[1]
	if e = s.UpsertAgentEngine(store.AgentEngine{AgentID: benchIDs[1], Engine: "ctunnel", Installed: false}); e != nil {
		t.Fatal(e)
	}
	if _, e = selectPair(s, req); e == nil {
		t.Fatal("enabled-but-uninstalled accepted")
	}
	tunnels, e := s.ListTunnels(st.TopologyID)
	if e != nil || len(tunnels) != 1 || tunnels[0] != before {
		t.Fatal("a refused benchmark changed the ordinary tunnel inventory")
	}
	if e = s.RemoveTopologyMember(st.TopologyID, st.Servers[0]); !errors.Is(e, store.ErrRelationship) {
		t.Fatalf("the ordinary tunnel must still protect its endpoint membership: %v", e)
	}
	if _, e = os.Stat(activePairController().path); !os.IsNotExist(e) {
		t.Fatal("a refused benchmark wrote an ownership journal")
	}
}

func TestPairSecondOwnerCannotRetireLiveEndpoints(t *testing.T) {
	d := t.TempDir()
	a := newPairController(d)
	f := &fixturePairDriver{entered: make(chan struct{}), wait: true}
	id, e := a.start(pairTestSpec(), f, func() error { return nil })
	if e != nil {
		t.Fatal(e)
	}
	defer func() { _ = a.stop(id); waitPair(t, a) }()
	<-f.entered
	second := newPairController(d)
	second.recover(f)
	if readPair(t, a).Phase != "measure" {
		t.Fatal("a second controller retired a live owner's resources")
	}
	if e = second.stop(id); e == nil {
		t.Fatal("another owner stopped live work")
	}
}
func TestPairNoMetricsForUnknownOrMixedSources(t *testing.T) {
	w := pairWork{RunID: "r", ResourceID: "k", Method: "gre", Peers: benchIDs}
	r := assessPair(w, pairBatch{})
	b, _ := json.Marshal(r)
	if strings.Contains(string(b), `"loss_pct":0`) || strings.Contains(string(b), `"jitter_ms":0`) {
		t.Fatal("missing measurements must not be serialized as zero")
	}
	rows := []pairBenchResult{{Status: "ok", SampleCount: pairProbeCount, Source: "loopback-fixture"}, {Status: "ok", SampleCount: pairProbeCount, Source: "consented-peer"}}
	rankPair(rows)
	for _, v := range rows {
		if v.Rank != 0 || v.Note == "" {
			t.Fatal("mixed fixture/peer evidence was ranked")
		}
	}
}

type crashPairFixture struct{ dir string }

func (f crashPairFixture) Consent(context.Context, pairWork, string) bool { return true }
func (f crashPairFixture) Measure(_ context.Context, w pairWork) (pairBatch, error) {
	for _, id := range w.Peers {
		if e := os.WriteFile(filepath.Join(f.dir, w.ResourceID+"."+id), []byte(w.RunID), 0600); e != nil {
			return pairBatch{}, e
		}
	}
	os.Exit(37)
	panic("unreachable")
}
func (f crashPairFixture) Release(_ context.Context, w pairWork, id string) (pairReceipt, error) {
	path := filepath.Join(f.dir, w.ResourceID+"."+id)
	b, e := os.ReadFile(path)
	if e != nil || string(b) != w.RunID {
		return pairReceipt{}, errors.New("fixture ownership mismatch")
	}
	if e = os.Remove(path); e != nil {
		return pairReceipt{}, e
	}
	return pairReceipt{w.RunID, w.ResourceID, id, true}, nil
}
func TestPairAbruptProcessExitBeforeFirstSample(t *testing.T) {
	if d := os.Getenv("Q100_CRASH_FIXTURE"); d != "" && d == os.Getenv("TMPDIR") {
		c := newPairController(d)
		if _, e := c.start(pairTestSpec(), crashPairFixture{d}, func() error { return nil }); e != nil {
			t.Fatal(e)
		}
		waitPair(t, c)
		t.Fatal("expected crash at allocation")
	}
	d := t.TempDir()
	ordinary := filepath.Join(d, "bench-gre-ordinary")
	if e := os.WriteFile(ordinary, []byte("keep"), 0600); e != nil {
		t.Fatal(e)
	}
	cmd := exec.Command(os.Args[0], "-test.run=^TestPairAbruptProcessExitBeforeFirstSample$")
	cmd.Env = append(os.Environ(), "Q100_CRASH_FIXTURE="+d, "TMPDIR="+d)
	var exit *exec.ExitError
	if e := cmd.Run(); !errors.As(e, &exit) || exit.ExitCode() != 37 {
		t.Fatalf("crash helper: %v", e)
	}
	c := newPairController(d)
	r := readPair(t, c)
	if len(r.Results) != 0 || len(r.Resources) != 1 || r.CleanupConfirmed() {
		t.Fatal("lost intent before first sample")
	}
	for _, peer := range r.Peers {
		if _, e := os.Stat(filepath.Join(d, r.Resources[0].ID+"."+peer)); e != nil {
			t.Fatal(e)
		}
	}
	c.recover(crashPairFixture{d})
	r = readPair(t, c)
	if !r.CleanupConfirmed() || r.Phase != "stopped" {
		t.Fatalf("recovery: %s", r.Phase)
	}
	for _, peer := range r.Peers {
		if _, e := os.Stat(filepath.Join(d, r.Resources[0].ID+"."+peer)); !os.IsNotExist(e) {
			t.Fatal("fixture resource survived release")
		}
	}
	if b, e := os.ReadFile(ordinary); e != nil || string(b) != "keep" {
		t.Fatal("recovery touched an unowned resource")
	}
}

type fencedPairFixture struct {
	fixturePairDriver
	spoil func() error
}

func (f *fencedPairFixture) Measure(ctx context.Context, w pairWork) (pairBatch, error) {
	b, e := f.fixturePairDriver.Measure(ctx, w)
	if e == nil {
		e = f.spoil()
	}
	return b, e
}
func TestPairRejectedJournalWriteIsVisibleAndRecoverable(t *testing.T) {
	withTempConfig(t)
	c := activePairController()
	saved := c.path + ".saved"
	f := &fencedPairFixture{}
	f.spoil = func() error {
		if e := os.Rename(c.path, saved); e != nil {
			return e
		}
		return os.Mkdir(c.path, 0700)
	}
	_, e := c.start(pairTestSpec(), f, func() error { return nil })
	if e != nil {
		t.Fatal(e)
	}
	waitPair(t, c)
	if e = os.Remove(c.path); e != nil {
		t.Fatal(e)
	}
	if e = os.Rename(saved, c.path); e != nil {
		t.Fatal(e)
	}
	hw := httptest.NewRecorder()
	handleBenchmarkPairGet(hw, httptest.NewRequest("GET", "/", nil))
	var state struct {
		OwnershipError string `json:"ownership_error"`
	}
	if json.Unmarshal(hw.Body.Bytes(), &state) != nil || state.OwnershipError == "" {
		t.Fatal("journal fault vanished from status")
	}
	if r := readPair(t, c); r.terminal() || r.CleanupConfirmed() {
		t.Fatal("unsaved cleanup claimed")
	}
	c.recover(f)
	if r := readPair(t, c); !r.CleanupConfirmed() || r.Phase != "stopped" {
		t.Fatal("failed to recover durable intent")
	}
}
func TestPairConsentAndFailureAreFailClosed(t *testing.T) {
	for _, tc := range []struct {
		name  string
		f     *fixturePairDriver
		owned int
	}{{"one peer refuses", &fixturePairDriver{refuse: benchIDs[1]}, 0}, {"both opt in but measurement fails", &fixturePairDriver{fail: "fixture"}, 1}} {
		t.Run(tc.name, func(t *testing.T) {
			c := newPairController(t.TempDir())
			_, e := c.start(pairTestSpec(), tc.f, func() error { return nil })
			if e != nil {
				t.Fatal(e)
			}
			waitPair(t, c)
			r := readPair(t, c)
			if r.Phase != "failed" || len(r.Resources) != tc.owned || r.CleanupConfirmed() != (tc.owned == 1) || tc.f.measures != tc.owned {
				t.Fatal("failed attempt misreported")
			}
			for _, v := range r.Results {
				if v.Rank != 0 || v.Status == "ok" {
					t.Fatal("failed measurement ranked")
				}
			}
		})
	}
}
func TestPairRejectsUnexpectedDestinationsAndMalformedState(t *testing.T) {
	withTempConfig(t)
	for _, payload := range []string{`{"host":"127.0.0.1"}`, `{"port":1234}`, `{"command":"status"}`, `{} {}`} {
		w := httptest.NewRecorder()
		handleBenchmarkPairRun(w, httptest.NewRequest("POST", "/", strings.NewReader(payload)))
		if w.Code != 400 {
			t.Fatalf("unexpected field accepted: HTTP %d", w.Code)
		}
	}
	c := activePairController()
	if e := os.WriteFile(c.path, []byte("not a journal"), 0600); e != nil {
		t.Fatal(e)
	}
	f := new(fixturePairDriver)
	if _, e := c.start(pairTestSpec(), f, func() error { return nil }); e == nil {
		t.Fatal("overwrote unreadable state")
	}
	c.recover(f)
	if e := c.clear("anything"); e == nil || f.measures != 0 {
		t.Fatal("damaged evidence discarded")
	}
}
