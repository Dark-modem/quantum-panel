package panel

// Pair work has its own namespace. A measurement driver must bind both authenticated
// participants to this exact work; no generic command, target, port or ordinary tunnel
// is passed to it. The current wire has no such driver. Only tests supply one.
import (
	"context"
	"crypto/rand"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"sync"
	"time"
)

const pairProbeCount = 6
const pairFrameBytes = 4096
const pairMethodLimit = 64
const pairRoundLimit = 12 * time.Second
const pairCapabilityNote = "Active measurement unavailable: both enrolled peers must advertise an opted-in benchmark capability with cleanup receipts."

var pairMethodName = regexp.MustCompile(`^[a-z0-9][a-z0-9-]{0,47}$`)
var pairIDPattern = regexp.MustCompile(`^[a-f0-9]{32}$`)
var errPairBusy = errors.New("a benchmark or its cleanup is still active")
var errPairFence = errors.New("the benchmark run ID does not match")
var errPairJournal = errors.New("benchmark ownership journal is unreadable or inconsistent; no resources changed")

type pairSelection struct {
	TopologyID int64     `json:"topology_id"`
	Name       string    `json:"topo_name"`
	Servers    [2]int64  `json:"servers"`
	Peers      [2]string `json:"peers"`
	Methods    []string  `json:"methods"`
}

// Only plain fixture labels may be considered; not a deployment/transport selector.
func pairPlainMethod(s string) bool { return s == "gre" || s == "ipip" }

func (s pairSelection) valid() bool {
	if s.TopologyID <= 0 || s.Servers[0] <= 0 || s.Servers[1] <= 0 || s.Servers[0] == s.Servers[1] || !validAgentID(s.Peers[0]) || !validAgentID(s.Peers[1]) || s.Peers[0] == s.Peers[1] || len(s.Methods) == 0 || len(s.Methods) > pairMethodLimit {
		return false
	}
	seen := map[string]bool{}
	for _, m := range s.Methods {
		if !pairPlainMethod(m) || seen[m] {
			return false
		}
		seen[m] = true
	}
	return true
}

type pairWork struct {
	RunID, ResourceID, Method string
	Peers                     [2]string
}
type pairProbe struct {
	Sequence int           `json:"sequence"`
	Received bool          `json:"received"`
	RTT      time.Duration `json:"rtt_ns"`
	Elapsed  time.Duration `json:"elapsed_ns"`
	Bytes    int           `json:"verified_bytes"`
}
type pairBatch struct {
	Work   pairWork
	Source string
	Probes []pairProbe
}
type pairReceipt struct {
	RunID, ResourceID, AgentID string
	Removed                    bool
}
type pairDriver interface {
	// Consent is a read-only check of this exact pair/method on the authenticated peer.
	Consent(context.Context, pairWork, string) bool
	Measure(context.Context, pairWork) (pairBatch, error)
	// Release is idempotent; a positive receipt means this peer checked all owned artifacts.
	Release(context.Context, pairWork, string) (pairReceipt, error)
}
type pairBenchResult struct {
	Engine      string `json:"engine"`
	Method      string `json:"method"`
	Status      string `json:"status"`
	Note        string `json:"note,omitempty"`
	Source      string `json:"source,omitempty"`
	Rank        int    `json:"rank,omitempty"`
	SampleCount int    `json:"sample_count"`
	*PairMeasuredMetrics
	Samples []pairProbe `json:"samples,omitempty"`
}

// Absent for failed or incomplete observations; measured zero remains a real value.
type PairMeasuredMetrics struct {
	LossPct  float64 `json:"loss_pct"`
	JitterMs float64 `json:"jitter_ms"`
	RTTMs    float64 `json:"rtt_ms"`
	Goodput  float64 `json:"goodput_bytes_s"`
}

func assessPair(w pairWork, b pairBatch) pairBenchResult {
	r := pairBenchResult{Engine: "ctunnel", Method: w.Method, Status: "insufficient", Note: "Missing or mismatched controlled sample evidence."}
	if b.Work != w || (b.Source != "loopback-fixture" && b.Source != "consented-peer") {
		return r
	}
	r.Source = b.Source
	r.SampleCount = len(b.Probes)
	if len(b.Probes) != pairProbeCount {
		r.Note = "Incomplete fixed probe window; no rank."
		return r
	}
	var rtts []float64
	var jitter float64
	var elapsed time.Duration
	var bytes int
	for i, p := range b.Probes {
		if p.Sequence != i+1 || p.Elapsed <= 0 || p.Elapsed > pairRoundLimit || p.RTT < 0 || p.RTT > p.Elapsed {
			return r
		}
		elapsed += p.Elapsed
		if !p.Received {
			if p.RTT != 0 || p.Bytes != 0 {
				return r
			}
			continue
		}
		if p.RTT == 0 || p.Bytes != pairFrameBytes {
			return r
		}
		ms := float64(p.RTT) / float64(time.Millisecond)
		if len(rtts) > 0 {
			d := ms - rtts[len(rtts)-1]
			if d < 0 {
				d = -d
			}
			jitter += d
		}
		rtts = append(rtts, ms)
		bytes += p.Bytes
	}
	if elapsed > pairRoundLimit {
		return r
	}
	r.Samples = append([]pairProbe(nil), b.Probes...)
	if len(rtts) < 3 {
		r.Note = "Fewer than three verified replies; no rank."
		return r
	}
	r.PairMeasuredMetrics = &PairMeasuredMetrics{}
	r.Status = "ok"
	r.Note = ""
	r.LossPct = 100 * float64(pairProbeCount-len(rtts)) / pairProbeCount
	r.JitterMs = jitter / float64(len(rtts)-1)
	sort.Float64s(rtts)
	r.RTTMs = (rtts[(len(rtts)-1)/2] + rtts[len(rtts)/2]) / 2
	r.Goodput = float64(bytes) / elapsed.Seconds()
	return r
}

// Lexicographic: verified loss, then jitter, then goodput, RTT and method. No
// amount of speed can pay for a worse stability result. Unmeasured rows have no rank.
func rankPair(rows []pairBenchResult) {
	var eligible []int
	source := ""
	mixed := false
	for _, r := range rows {
		if r.Status == "ok" {
			if source != "" && r.Source != source {
				mixed = true
			}
			source = r.Source
		}
	}
	if mixed {
		for i := range rows {
			rows[i].Rank = 0
			if rows[i].Status == "ok" {
				rows[i].Status = "insufficient"
				rows[i].Note = "Fixture and peer measurements are not comparable."
			}
		}
		return
	}
	for i := range rows {
		rows[i].Rank = 0
		if rows[i].Status == "ok" && rows[i].SampleCount == pairProbeCount && rows[i].PairMeasuredMetrics != nil && rows[i].Source != "" {
			eligible = append(eligible, i)
		}
	}
	sort.SliceStable(eligible, func(i, j int) bool {
		a, b := rows[eligible[i]], rows[eligible[j]]
		if a.LossPct != b.LossPct {
			return a.LossPct < b.LossPct
		}
		if a.JitterMs != b.JitterMs {
			return a.JitterMs < b.JitterMs
		}
		if a.Goodput != b.Goodput {
			return a.Goodput > b.Goodput
		}
		if a.RTTMs != b.RTTMs {
			return a.RTTMs < b.RTTMs
		}
		return a.Method < b.Method
	})
	for rank, i := range eligible {
		rows[i].Rank = rank + 1
	}
}

type pairResource struct {
	ID     string    `json:"resource_id"`
	Method string    `json:"method"`
	Ends   [2]string `json:"cleanup"`
}
type pairRunRecord struct {
	ID string `json:"run_id"`
	pairSelection
	Phase     string            `json:"phase"`
	Outcome   string            `json:"outcome,omitempty"`
	Note      string            `json:"note,omitempty"`
	Started   int64             `json:"started_at"`
	Finished  int64             `json:"finished_at,omitempty"`
	Resources []pairResource    `json:"resources"`
	Results   []pairBenchResult `json:"results"`
}

func (r *pairRunRecord) terminal() bool {
	return r != nil && r.Finished > 0 && (r.Phase == "completed" || r.Phase == "failed" || r.Phase == "stopped")
}
func (r *pairRunRecord) CleanupConfirmed() bool {
	if len(r.Resources) == 0 {
		return false
	}
	for _, res := range r.Resources {
		if res.Ends != [2]string{"confirmed", "confirmed"} {
			return false
		}
	}
	return true
}
func (r *pairRunRecord) work(i int) pairWork {
	return pairWork{r.ID, fmt.Sprintf("%s-%d", r.ID, i+1), r.Methods[i], r.Peers}
}

type pairSummary struct {
	ID           string   `json:"run_id,omitempty"`
	Finished     int64    `json:"finished"`
	TopoName     string   `json:"topo_name"`
	IranAgent    string   `json:"iran_agent"`
	ForeignAgent string   `json:"foreign_agent"`
	Engines      []string `json:"engines"`
	OK           int      `json:"ok"`
	BestMethod   string   `json:"best_method,omitempty"`
	Source       string   `json:"source,omitempty"`
}
type pairJournal struct {
	Version int            `json:"version"`
	Current *pairRunRecord `json:"current"`
	History []pairSummary  `json:"history"`
}
type pairController struct {
	path    string
	mu      sync.Mutex
	worker  sync.Mutex
	cancel  context.CancelFunc
	faultMu sync.Mutex
	fault   string
}

func (c *pairController) noteFault(detail string) {
	c.faultMu.Lock()
	defer c.faultMu.Unlock()
	c.fault = detail
}
func (c *pairController) ownershipError() string {
	c.faultMu.Lock()
	defer c.faultMu.Unlock()
	return c.fault
}
func newPairController(dir string) *pairController {
	return &pairController{path: filepath.Join(dir, "benchmark-pair-owned.json")}
}

// Keep one OS-backed writer lease for the full worker lifetime. SQLite releases
// its reservation on process death; an overlapping process must never recover live work.
// This separate empty lock database contains no application or peer state.
func (c *pairController) lease() (func(), error) {
	path := c.path + ".lease"
	f, e := os.OpenFile(path, os.O_CREATE|os.O_RDWR, 0600)
	if e != nil {
		return nil, e
	}
	if e = f.Close(); e != nil {
		return nil, e
	}
	db, e := sql.Open("sqlite", path)
	if e != nil {
		return nil, e
	}
	db.SetMaxOpenConns(1)
	if _, e = db.Exec("BEGIN IMMEDIATE"); e != nil {
		db.Close()
		var se interface{ Code() int }
		if errors.As(e, &se) && (se.Code()&255 == 5 || se.Code()&255 == 6) {
			return nil, errPairBusy
		}
		return nil, e
	}
	return func() { db.Close() }, nil
}
func (c *pairController) read() (pairJournal, error) {
	var j pairJournal
	info, e := os.Lstat(c.path)
	if os.IsNotExist(e) {
		return pairJournal{Version: 1}, nil
	}
	if e != nil {
		return j, e
	}
	if !info.Mode().IsRegular() || info.Size() >= 2<<20 {
		return j, errPairJournal
	}
	f, e := os.Open(c.path)
	if e != nil {
		return j, e
	}
	defer f.Close()
	data, e := io.ReadAll(io.LimitReader(f, 2<<20))
	if e != nil || len(data) >= 2<<20 || json.Unmarshal(data, &j) != nil || j.Version != 1 || len(j.History) > 10 {
		return j, errPairJournal
	}
	r := j.Current
	if r == nil {
		return j, nil
	}
	if !pairIDPattern.MatchString(r.ID) || !r.valid() || len(r.Resources) > len(r.Methods) || len(r.Results) > len(r.Methods) {
		return j, errPairJournal
	}
	switch r.Phase {
	case "preparing", "measure", "cleanup_pending", "completed", "stopped", "failed":
	default:
		return j, errPairJournal
	}
	for i, res := range r.Resources {
		w := r.work(i)
		if res.ID != w.ResourceID || res.Method != w.Method {
			return j, errPairJournal
		}
		for _, v := range res.Ends {
			if v != "queued" && v != "confirmed" {
				return j, errPairJournal
			}
		}
	}
	if r.Outcome != "" && r.Outcome != "completed" && r.Outcome != "stopped" && r.Outcome != "failed" {
		return j, errPairJournal
	}
	if r.terminal() && len(r.Resources) > 0 && !r.CleanupConfirmed() {
		return j, errPairJournal
	}
	return j, nil
}

// File and containing directory are both synced. A failed write never authorizes
// the next side effect. The previous validated journal remains recovery's authority.
func (c *pairController) write(j pairJournal) error {
	d := filepath.Dir(c.path)
	b, e := json.Marshal(j)
	if e != nil {
		return e
	}
	f, e := os.CreateTemp(d, ".pair-owned-*")
	if e != nil {
		return e
	}
	defer os.Remove(f.Name())
	if _, e = f.Write(b); e == nil {
		e = f.Sync()
	}
	ce := f.Close()
	if e != nil {
		return e
	}
	if ce != nil {
		return ce
	}
	if e = os.Rename(f.Name(), c.path); e != nil {
		return e
	}
	dir, e := os.Open(d)
	if e != nil {
		return e
	}
	defer dir.Close()
	return dir.Sync()
}
func (c *pairController) update(id string, fn func(*pairRunRecord) error) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	j, e := c.read()
	if e != nil {
		return e
	}
	if j.Current == nil || j.Current.ID != id {
		return errPairFence
	}
	if e = fn(j.Current); e != nil {
		return e
	}
	return c.write(j)
}
func (c *pairController) start(s pairSelection, d pairDriver, validate func() error) (string, error) {
	if d == nil || validate == nil || !s.valid() {
		return "", errors.New(pairCapabilityNote)
	}
	if !c.worker.TryLock() {
		return "", errPairBusy
	}
	unlock, e := c.lease()
	if e != nil {
		c.worker.Unlock()
		return "", e
	}
	started := false
	defer func() {
		if !started {
			unlock()
			c.worker.Unlock()
		}
	}()
	c.mu.Lock()
	defer c.mu.Unlock()
	j, e := c.read()
	if e != nil {
		return "", e
	}
	if j.Current != nil && !j.Current.terminal() {
		return "", errPairBusy
	}
	if e = validate(); e != nil {
		return "", e
	}
	var raw [16]byte
	if _, e = rand.Read(raw[:]); e != nil {
		return "", e
	}
	id := hex.EncodeToString(raw[:])
	s.Methods = append([]string(nil), s.Methods...)
	r := &pairRunRecord{ID: id, pairSelection: s, Phase: "preparing", Started: time.Now().Unix(), Resources: []pairResource{}, Results: []pairBenchResult{}}
	j.Current = r
	if e = c.write(j); e != nil {
		return "", e
	}
	ctx, cancel := context.WithCancel(context.Background())
	c.cancel = cancel
	started = true
	go func() {
		defer c.worker.Unlock()
		defer unlock()
		defer func() { c.mu.Lock(); c.cancel = nil; c.mu.Unlock(); cancel() }()
		c.execute(ctx, r, d, validate)
	}()
	return id, nil
}
func (c *pairController) stop(id string) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.cancel == nil {
		unlock, e := c.lease()
		if e != nil {
			return e
		}
		defer unlock()
	}
	j, e := c.read()
	if e != nil {
		return e
	}
	r := j.Current
	if r == nil || id == "" || r.ID != id {
		return errPairFence
	}
	if r.terminal() {
		return nil
	}
	if c.cancel != nil {
		c.cancel()
	}
	r.Outcome = "stopped"
	r.Phase = "cleanup_pending"
	return c.write(j)
}
func (c *pairController) clear(id string) error {
	if !c.worker.TryLock() {
		return errPairBusy
	}
	defer c.worker.Unlock()
	unlock, e := c.lease()
	if e != nil {
		return e
	}
	defer unlock()
	c.mu.Lock()
	defer c.mu.Unlock()
	j, e := c.read()
	if e != nil {
		return e
	}
	if j.Current == nil {
		return nil
	}
	if !j.Current.terminal() {
		return errPairBusy
	}
	if id != j.Current.ID {
		return errPairFence
	}
	j.Current = nil
	return c.write(j)
}
func (c *pairController) execute(ctx context.Context, r *pairRunRecord, d pairDriver, validate func() error) {
	outcome := "completed"
	note := ""
	for i := range r.Methods {
		w := r.work(i)
		mctx, cancel := context.WithTimeout(ctx, pairRoundLimit)
		permitted := validate() == nil && d.Consent(mctx, w, w.Peers[0]) && d.Consent(mctx, w, w.Peers[1])
		if !permitted || mctx.Err() != nil {
			cancel()
			outcome = "failed"
			note = "Both exact endpoints must remain enrolled, eligible and opted in."
			break
		}
		e := c.update(r.ID, func(p *pairRunRecord) error {
			if p.Outcome != "" || ctx.Err() != nil {
				return context.Canceled
			}
			p.Resources = append(p.Resources, pairResource{w.ResourceID, w.Method, [2]string{"queued", "queued"}})
			p.Phase = "measure"
			return nil
		})
		if e != nil {
			cancel()
			outcome = "failed"
			note = "Could not persist allocation intent; no new measurement started."
			break
		}
		batch, measureErr := d.Measure(mctx, w)
		runErr := mctx.Err()
		cancel()
		res := assessPair(w, batch)
		if measureErr != nil || runErr != nil {
			res = pairBenchResult{Engine: "ctunnel", Method: w.Method, Status: "failed", Note: "The bounded controlled measurement failed."}
			outcome = "failed"
		}
		if ctx.Err() != nil {
			res.Status = "stopped"
			res.Note = "Cancelled."
			outcome = "stopped"
		}
		if e = c.update(r.ID, func(p *pairRunRecord) error {
			p.Results = append(p.Results, res)
			p.Phase = "cleanup_pending"
			return nil
		}); e != nil {
			c.noteFault("Could not save the measurement; the prior ownership record is retained for cleanup.")
			return
		}
		if !c.release(r.ID, i, d) {
			if outcome == "completed" {
				outcome = "failed"
				note = "Cleanup pending; no further methods started."
			}
			break
		}
		if outcome != "completed" {
			break
		}
	}
	if ctx.Err() != nil {
		outcome = "stopped"
	}
	if e := c.update(r.ID, func(p *pairRunRecord) error {
		if p.Outcome == "" {
			p.Outcome = outcome
		}
		p.Note = note
		p.Phase = "cleanup_pending"
		return nil
	}); e != nil {
		c.noteFault("Could not persist the run outcome; cleanup remains unverified.")
		return
	}
	c.finish(r.ID)
}
func (c *pairController) release(id string, i int, d pairDriver) bool {
	j, e := c.read()
	if e != nil || j.Current == nil || j.Current.ID != id || i >= len(j.Current.Resources) {
		return false
	}
	r := j.Current
	w := r.work(i)
	all := true
	for side, agent := range r.Peers {
		if r.Resources[i].Ends[side] == "confirmed" {
			continue
		}
		if d == nil {
			all = false
			continue
		}
		ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
		a, e := d.Release(ctx, w, agent)
		expired := ctx.Err() != nil
		cancel()
		if e != nil || expired || !a.Removed || a.RunID != id || a.ResourceID != w.ResourceID || a.AgentID != agent {
			all = false
			continue
		}
		if c.update(id, func(p *pairRunRecord) error { p.Resources[i].Ends[side] = "confirmed"; return nil }) != nil {
			c.noteFault("Could not persist the cleanup receipt; the endpoint remains queued.")
			all = false
		}
	}
	return all
}
func (c *pairController) finish(id string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	j, e := c.read()
	if e != nil || j.Current == nil || j.Current.ID != id {
		return
	}
	r := j.Current
	if r.terminal() || r.Outcome == "" || (len(r.Resources) > 0 && !r.CleanupConfirmed()) {
		return
	}
	r.Phase = r.Outcome
	r.Finished = time.Now().Unix()
	if r.Phase == "completed" {
		rankPair(r.Results)
	}
	h := pairSummary{ID: r.ID, Finished: r.Finished, TopoName: r.Name, IranAgent: r.Peers[0], ForeignAgent: r.Peers[1], Engines: []string{"ctunnel"}}
	for _, v := range r.Results {
		if v.Rank > 0 {
			h.OK++
		}
		if v.Rank == 1 {
			h.BestMethod = v.Method
			h.Source = v.Source
		}
	}
	j.History = append([]pairSummary{h}, j.History...)
	if len(j.History) > 10 {
		j.History = j.History[:10]
	}
	if e := c.write(j); e != nil {
		c.noteFault("Could not persist the completed run; reconciliation will retry.")
	} else {
		c.noteFault("")
	}
}

// On boot or retry ONLY release the stored identities. Never re-run a measurement,
// enumerate a target, adopt a prefix-matching tunnel, or turn an offline peer into an ACK.
func (c *pairController) recover(d pairDriver) {
	if !c.worker.TryLock() {
		return
	}
	defer c.worker.Unlock()
	j, e := c.read()
	if e != nil || j.Current == nil || j.Current.terminal() {
		return
	}
	unlock, e := c.lease()
	if e != nil {
		return
	}
	defer unlock()
	j, e = c.read()
	if e != nil || j.Current == nil || j.Current.terminal() {
		return
	}
	r := j.Current
	if r.Outcome == "" {
		if c.update(r.ID, func(p *pairRunRecord) error {
			p.Outcome = "stopped"
			p.Phase = "cleanup_pending"
			p.Note = "Interrupted; reconciling owned resources only."
			return nil
		}) != nil {
			return
		}
	}
	for i := range r.Resources {
		c.release(r.ID, i, d)
	}
	c.finish(r.ID)
}
