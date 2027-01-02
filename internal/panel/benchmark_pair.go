package panel

// The public pair benchmark is a management-plane coordinator, never a load generator.
// Stock agents expose no opted-in, resource-scoped measurement or cleanup receipt.
// History is readable, but without that capability not even a temporary tunnel is made.
import (
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"slices"
	"sort"
	"strings"
	"sync"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

type pairRequest struct {
	TopologyID    int64    `json:"topology_id"`
	IranServer    int64    `json:"iran_server"`
	ForeignServer int64    `json:"foreign_server"`
	IranAgent     string   `json:"iran_agent"`
	ForeignAgent  string   `json:"foreign_agent"`
	Engines       []string `json:"engines"`
	Methods       []string `json:"methods,omitempty"`
}

func selectPair(s *store.Store, b pairRequest) (pairSelection, error) {
	p := pairSelection{TopologyID: b.TopologyID, Servers: [2]int64{b.IranServer, b.ForeignServer}, Peers: [2]string{b.IranAgent, b.ForeignAgent}}
	bad := func(why string) (pairSelection, error) { return pairSelection{}, errors.New(why) }
	if b.TopologyID <= 0 || b.IranServer <= 0 || b.ForeignServer <= 0 || b.IranServer == b.ForeignServer || !validAgentID(b.IranAgent) || !validAgentID(b.ForeignAgent) || b.IranAgent == b.ForeignAgent {
		return bad("select two distinct, explicitly identified enrolled endpoints")
	}
	if len(b.Engines) != 1 || b.Engines[0] != "ctunnel" {
		return bad("only installed CTunnel can be benchmarked")
	}
	top, e := s.GetTopology(b.TopologyID)
	if e != nil || !top.Enabled {
		return bad("the selected topology must exist and be enabled")
	}
	p.Name = top.Name
	members, e := s.TopologyMembers(top.ID)
	if e != nil || !slices.Contains(members, b.IranServer) || !slices.Contains(members, b.ForeignServer) {
		return bad("both servers must belong to this exact topology")
	}
	agents, e := s.ListAgents()
	if e != nil {
		return bad("cannot verify server links")
	}
	agentRegMu.Lock()
	recs, _, e := agentRegistryLoad()
	agentRegMu.Unlock()
	if e != nil {
		return bad("cannot verify enrollments")
	}
	var both [2]map[string]bool
	var dc [2]int64
	now := time.Now().Unix()
	fresh := func(at int64) bool { return at > 0 && at <= now+5 && at >= now-90 }
	for i, role := range []string{"iran", "foreign"} {
		id, sid := p.Peers[i], p.Servers[i]
		sv, e := s.GetServer(sid)
		if e != nil || sv.Role != role {
			return bad("endpoint role does not match the selected server")
		}
		dc[i] = sv.DatacenterID
		links := 0
		for _, a := range agents {
			if a.ServerID == sid {
				links++
				if a.ID != id || a.Role != role || a.Status != "online" || !fresh(a.LastSeen) {
					return bad("ambiguous, offline, stale or mismatched endpoint link")
				}
			}
		}
		if links != 1 {
			return bad("each server must have exactly one selected enrolled agent")
		}
		registered := 0
		for _, a := range recs {
			if a.ID == id {
				registered++
				if a.Revoked || a.KeyHash == "" || a.Role != role {
					return bad("the selected enrollment is revoked or does not match")
				}
			}
		}
		if registered != 1 {
			return bad("missing or ambiguous enrollment")
		}
		installed := ""
		es, e := s.AgentEngines(id)
		if e != nil {
			return bad("cannot verify installed CTunnel")
		}
		for _, v := range es {
			if v.Engine == "ctunnel" && v.Installed && v.Desired && v.LastError == "" && fresh(v.UpdatedAt) {
				installed = strings.TrimSpace(v.Version)
			}
		}
		if installed == "" {
			return bad("both agents must recently report CTunnel installed, enabled and versioned")
		}
		state, e := s.AgentV2(id)
		if e != nil || state.ProtoVersion != 2 {
			return bad("current v2 method catalog required from both agents")
		}
		var cat []struct {
			ID      string          `json:"id"`
			Version string          `json:"version"`
			Schema  json.RawMessage `json:"params_schema"`
		}
		if json.Unmarshal([]byte(state.EngineCatalog), &cat) != nil {
			return bad("current CTunnel method catalog unavailable")
		}
		both[i] = map[string]bool{}
		entries := 0
		for _, v := range cat {
			if v.ID != "ctunnel" {
				continue
			}
			entries++
			var schema struct {
				Methods []string `json:"method"`
			}
			if v.Version != installed || json.Unmarshal(v.Schema, &schema) != nil || len(schema.Methods) == 0 || len(schema.Methods) > pairMethodLimit {
				return bad("installed version and advertised methods do not agree")
			}
			for _, m := range schema.Methods {
				if !pairMethodName.MatchString(m) || both[i][m] {
					return bad("invalid CTunnel method catalog")
				}
				both[i][m] = true
			}
		}
		if entries != 1 {
			return bad("missing or ambiguous CTunnel method catalog")
		}
	}
	if dc[0] != 0 && dc[0] == dc[1] {
		return bad("select endpoints in distinct datacenters")
	}
	if b.Methods == nil {
		for m := range both[0] {
			if pairPlainMethod(m) && both[1][m] {
				p.Methods = append(p.Methods, m)
			}
		}
		sort.Strings(p.Methods)
	} else {
		p.Methods = append([]string(nil), b.Methods...)
		for _, m := range p.Methods {
			if !pairPlainMethod(m) || !both[0][m] || !both[1][m] {
				return bad("each selected method must be advertised by both installed CTunnel versions")
			}
		}
	}
	if !p.valid() {
		return bad("select distinct methods from the nonempty peer intersection")
	}
	return p, nil
}

var pairRegistry struct {
	sync.Mutex
	c *pairController
}

func activePairController() *pairController {
	pairRegistry.Lock()
	defer pairRegistry.Unlock()
	if pairRegistry.c == nil || filepath.Dir(pairRegistry.c.path) != configDir {
		pairRegistry.c = newPairController(configDir)
	}
	return pairRegistry.c
}

// Stock recovery never contacts a peer. Outstanding endpoint receipts stay queued.
func startPairRecovery() { activePairController().recover(nil) }
func pairDecode(w http.ResponseWriter, r *http.Request, dst any) bool {
	dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 8192))
	dec.DisallowUnknownFields()
	if e := dec.Decode(dst); e != nil || dec.Decode(new(any)) != io.EOF {
		agentAPIError(w, r, "E-BENCH-02", 400, "invalid benchmark request; arbitrary targets, ports and commands are not accepted")
		return false
	}
	return true
}
func pairReplyError(w http.ResponseWriter, r *http.Request, e error) {
	if errors.Is(e, errPairBusy) || errors.Is(e, errPairFence) {
		agentAPIError(w, r, "E-BENCH-01", 409, e.Error())
		return
	}
	agentAPIError(w, r, "E-BENCH-06", 503, "benchmark ownership state is unavailable; no new work authorized")
}
func handleBenchmarkPairRun(w http.ResponseWriter, r *http.Request) {
	var b pairRequest
	if !pairDecode(w, r, &b) {
		return
	}
	s := meshStoreOr503(w, r)
	if s == nil {
		return
	}
	if _, e := selectPair(s, b); e != nil {
		agentAPIError(w, r, "E-BENCH-05", 422, e.Error())
		return
	}
	// Deliberately no runtime hook, opt-in flag or transport here. Membership and
	// inventory are static evidence, never authorization to send an active probe.
	agentAPIError(w, r, "E-BENCH-07", http.StatusServiceUnavailable, pairCapabilityNote)
}

// Import only visible legacy columns, never adopt legacy resources by prefix or ID.
// Older records contained neither persisted bilateral ownership nor removal receipts.
func pairLegacy(name string, dst any) error {
	f, e := os.Open(filepath.Join(configDir, name))
	if os.IsNotExist(e) {
		return nil
	}
	if e != nil {
		return e
	}
	defer f.Close()
	data, e := io.ReadAll(io.LimitReader(f, 1<<20))
	if e != nil || len(data) >= 1<<20 {
		return errPairJournal
	}
	return json.Unmarshal(data, dst)
}
func handleBenchmarkPairGet(w http.ResponseWriter, r *http.Request) {
	c := activePairController()
	j, e := c.read()
	if e != nil {
		pairReplyError(w, r, e)
		return
	}
	out := map[string]any{"running": false, "cleanup_confirmed": false, "active_measurement_supported": false, "capability_note": pairCapabilityNote, "results": []pairBenchResult{}}
	if message := c.ownershipError(); message != "" {
		out["ownership_error"] = message
	}
	var old []pairSummary
	if e = pairLegacy("benchmark-history.json", &old); e != nil {
		out["history_unavailable"] = true
	}
	h := append(j.History, old...)
	if h == nil {
		h = []pairSummary{}
	}
	if len(h) > 10 {
		h = h[:10]
	}
	out["history"] = h
	if p := j.Current; p != nil {
		out["run_id"] = p.ID
		out["phase"] = p.Phase
		out["outcome"] = p.Outcome
		out["note"] = p.Note
		out["topo_id"] = p.TopologyID
		out["topo_name"] = p.Name
		out["peers"] = p.Peers
		out["methods"] = p.Methods
		if p.Methods == nil {
			out["methods"] = []string{}
		}
		out["resources"] = p.Resources
		if p.Resources == nil {
			out["resources"] = []pairResource{}
		}
		out["results"] = p.Results
		if p.Results == nil {
			out["results"] = []pairBenchResult{}
		}
		out["running"] = !p.terminal()
		out["cleanup_confirmed"] = p.terminal() && p.CleanupConfirmed()
		out["done"] = p.terminal()
		out["started_at"] = p.Started
		out["finished_at"] = p.Finished
		if len(p.Resources) > 0 {
			out["cur_engine"] = p.Resources[len(p.Resources)-1].Method
		}
	} else {
		var legacy struct {
			Name     string `json:"topo_name"`
			Started  int64  `json:"started"`
			Finished int64  `json:"finished"`
			Results  []struct {
				Engine string `json:"engine"`
				Status string `json:"status"`
				Note   string `json:"note"`
			} `json:"results"`
		}
		if e = pairLegacy("benchmark-pair.json", &legacy); e != nil {
			out["legacy_unavailable"] = true
		} else if legacy.Started > 0 || len(legacy.Results) > 0 {
			out["legacy"] = true
			out["note"] = "Historical run only; ownership, measurements and cleanup are unverified."
			out["topo_name"] = legacy.Name
			out["results"] = legacy.Results
		}
	}
	writeJSON(w, out)
}
func handleBenchmarkPairStop(w http.ResponseWriter, r *http.Request) {
	var b struct {
		ID string `json:"run_id"`
	}
	if !pairDecode(w, r, &b) {
		return
	}
	if e := activePairController().stop(b.ID); e != nil {
		pairReplyError(w, r, e)
		return
	}
	LogSecurityAudit("pair_bench_stop", cfg.Username, clientIP(r), "run_id="+b.ID)
	writeJSON(w, map[string]string{"status": "stop_requested", "run_id": b.ID})
}
func handleBenchmarkPairClear(w http.ResponseWriter, r *http.Request) {
	var b struct {
		ID string `json:"run_id"`
	}
	if !pairDecode(w, r, &b) {
		return
	}
	if e := activePairController().clear(b.ID); e != nil {
		pairReplyError(w, r, e)
		return
	}
	LogSecurityAudit("pair_bench_clear", cfg.Username, clientIP(r), "terminal view cleared")
	writeJSON(w, map[string]string{"status": "cleared"})
}
