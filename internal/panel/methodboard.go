package panel

// Read-only historical CTunnel board and catalog projection. The retired GET
// runner, its passive scorer and unowned tunnel writes are not in this binary.
// All new active work goes through the guarded pair benchmark lifecycle.

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
)

// ---- the method catalog (panel-side metadata) -----------------------------

// methodBoardMeta describes one method/engine for the board's fixed
// columns. Values are the panel's own grounded knowledge (driver headers +
// enginetemplates.go):
//   - matrix  = the Matrix/tinc mesh → L3 over tcp+udp, IPv4 mesh addresses;
//   - wireguard = kernel WireGuard (wg_driver.go: qwg<id> iface, MTU 1420)
//     → L3 over UDP, v4+v6;
//   - ctunnel = the C-Tunnel exec-a-binary driver (ctunnel_driver.go:
//     L3 tunnel appliance, proto tcp|udp|both);
//   - frp/backhaul/gost/rathole/chisel/xray/wst = userspace L4 forwarders
//     (each driver header names its carrier: frp plain-TCP mux, backhaul
//     tcp/tcpmux/ws/wsmux, gost mux, rathole noise TCP, chisel SSH, xray
//     VLESS+Reality, wstunnel WS carrier forwarding tcp+udp);
//   - bagher = the panel's own SSH-pool carrier (the Bagher topology's
//     engine) → L4 over ssh;
//   - aestun = TUN-based UDP-carried tunnel (enginetemplates.go: tun_addr,
//     udp_port, quic obfs) → L3 over udp;
//   - rakhsh = carrier-forwarding tunnel (enginetemplates.go: carrier
//     tcp/tls/ws/quic/arq-udp, lanes) → L4;
//   - udp2raw = the raw-socket UDP disguise core → L4 over raw.
var methodCatalog = map[string]methodBoardMeta{
	"matrix":    {Layer: "l3", Transport: "tcp/udp", IPVer: "v4"},
	"wireguard": {Layer: "l3", Transport: "udp", IPVer: "v4+v6"},
	"ctunnel":   {Layer: "l3", Transport: "tcp/udp", IPVer: "v4"},
	"frp":       {Layer: "l4", Transport: "tcp", IPVer: "v4"},
	"backhaul":  {Layer: "l4", Transport: "tcp", IPVer: "v4"},
	"gost":      {Layer: "l4", Transport: "tcp", IPVer: "v4"},
	"rathole":   {Layer: "l4", Transport: "tcp", IPVer: "v4"},
	"chisel":    {Layer: "l4", Transport: "tcp", IPVer: "v4"},
	"xray":      {Layer: "l4", Transport: "tcp", IPVer: "v4"},
	"wst":       {Layer: "l4", Transport: "ws", IPVer: "v4"},
	"bagher":    {Layer: "l4", Transport: "ssh", IPVer: "v4"},
	"aestun":    {Layer: "l3", Transport: "udp", IPVer: "v4"},
	"rakhsh":    {Layer: "l4", Transport: "tcp/tls/ws/quic", IPVer: "v4"},
	"udp2raw":   {Layer: "l4", Transport: "raw", IPVer: "v4"},
	// BACKEND-45: the new engines' grounded metadata (the UI's per-core
	// pages label rows with these). Grounding: hysteria = a QUIC carrier —
	// UDP only (AGENT-31; the cores manifest agrees: transport udp, ipver
	// both), its QUIC listen ":port" is dual-stack; sing-box carries both
	// TCP (shadowsocks/vless/vmess/trojan/anytls/shadowtls/snell/naive) and
	// UDP (hysteria2/hysteria/tuic) protocols, and the driver renders the
	// listen as "0.0.0.0" — the IPv4 wildcard.
	"hysteria": {Layer: "l4", Transport: "udp", IPVer: "v4+v6"},
	"singbox":  {Layer: "l4", Transport: "tcp/udp", IPVer: "v4"},
}

type methodBoardMeta struct{ Layer, Transport, IPVer string }

// methodManifestEntry is one manifest method the board may probe (the
// BACKEND-43 cores-manifest passthrough fills these). Layer/Transport/IPVer
// ride the manifest's own vocabulary; the board row lowercases layer to the
// panel's column style and keeps transport/ipver verbatim.
type methodManifestEntry struct {
	ID        string // the manifest method id (verbatim)
	Engine    string // the core the method belongs to ("ctunnel")
	Layer     string
	Transport string
	IPVer     string
}

// mboardManifestMethodsFn is the seam the BACKEND-43 manifest cache wires
// (production = the cached methods[] of the named core, empty when the
// manifest does not publish methods[]). Tests swap it; the zero default
// keeps BACKEND-42 behavior exactly (no manifest rows yet).
var mboardManifestMethodsFn = func(core string) []methodManifestEntry { return nil }

// mboardManifestEntryFn is the reverse lookup (method id → manifest entry)
// over EVERY manifest core — not just the uiKnownEngines names: the cores
// repo names differ from engine ids (wstunnel vs wst), so the join cannot
// guess the core from the method id. The BACKEND-43 cache wires it.
var mboardManifestEntryFn = func(method string) (methodManifestEntry, bool) {
	return methodManifestEntry{}, false
}

// methodBoardRow is one board row (§2.23.1). The fixed identity columns
// ride from the catalog (or the manifest); the measurements are
// honest-absence: null means "not measured", never 0.
type methodBoardRow struct {
	Method       string   `json:"method"`
	Engine       string   `json:"engine"`
	Layer        string   `json:"layer"`
	Transport    string   `json:"transport"`
	IPVer        string   `json:"ipver"`
	Reachability string   `json:"reachability"` // ok | converge-timeout | stopped | failed | unprobed
	LatencyMS    any      `json:"latency_ms"`   // median of the samples; null = none
	LatencyN     int      `json:"latency_samples"`
	Throughput   any      `json:"throughput"` // wire bps over the measure window; null = counters did not move
	PMTU         any      `json:"pmtu"`       // null until the agent-side DF-probe capability lands (AGENT-31)
	LossPct      any      `json:"loss_pct"`   // engine-reported loss when the engine measures it
	Score        any      `json:"score"`      // 0..100; 0 = blocked; null = reachable but nothing measured
	ScoreBasis   []string `json:"score_basis"`
	Recommended  bool     `json:"recommended"`
	ConvergeS    float64  `json:"converge_s"`
	Note         string   `json:"note,omitempty"`
	TunnelKey    string   `json:"tunnel_key,omitempty"`
	Error        string   `json:"error,omitempty"`
}

// mboardPendingField declares one board capability the CURRENT agent
// surface cannot measure (§2.23.1 pending_agent_fields) — declared, never
// invented; the agent-side work is flagged AGENT-31 (the agent-fields
// wave; AGENT-30 is the ctunnel driver upgrade).
type mboardPendingField struct {
	Field string `json:"field"`
	Flag  string `json:"flag"`
	Note  string `json:"note"`
}

var mboardPendingAgentFields = []mboardPendingField{
	{Field: "pmtu", Flag: "AGENT-31", Note: "DF-probe size search needs an agent-side capability the current agents do not carry — declared null, never invented"},
}

// ---- engine state + single-flight ----------------------------------------

// mboardState is one pair's board: the in-flight run OR the last finished
// one. Like the pair benchmark, the run lives in memory while a panel
// restart kills the goroutine — the rows persist to a state file on every
// progress step and restore on the next read.
type mboardState struct {
	mu                                 sync.Mutex
	iran, kharej, iranName, kharejName string
	rows                               []methodBoardRow
	startedAt, finishedAt              time.Time
	boardErr                           string
}

var (
	mboardMu sync.Mutex
	mboardBy = map[string]*mboardState{}
)

func mboardKey(iran, kharej string) string { return iran + "\x00" + kharej }

func methodBoardFile() string {
	return filepath.Join(configDir, "benchmark-method-board.json")
}

// mboardRestored guards the one-time restore (the pairRestored pattern).
var mboardRestored sync.Once

// restoreMBoards reloads the last persisted boards after a restart. Rows of
// a board that never finished keep their partial rows; the board carries an
// honest restart note (the pair benchmark's "the panel restarted" row, as a
// board-level error since the in-flight method left no row).
func restoreMBoards() {
	blob, err := os.ReadFile(methodBoardFile())
	if err != nil {
		return
	}
	var saved []struct {
		Iran       string           `json:"iran"`
		Kharej     string           `json:"kharej"`
		IranName   string           `json:"iran_name"`
		KharejName string           `json:"kharej_name"`
		Rows       []methodBoardRow `json:"rows"`
		Started    int64            `json:"started"`
		Finished   int64            `json:"finished"`
		Error      string           `json:"error"`
	}
	if err := json.Unmarshal(blob, &saved); err != nil {
		return
	}
	for _, b := range saved {
		if b.Iran == "" || b.Kharej == "" || (len(b.Rows) == 0 && b.Started <= 0) {
			continue
		}
		st := &mboardState{
			iran: b.Iran, kharej: b.Kharej, iranName: b.IranName, kharejName: b.KharejName,
			rows: b.Rows, startedAt: time.Unix(b.Started, 0),
			finishedAt: time.Unix(b.Finished, 0), boardErr: b.Error,
		}
		if b.Finished <= 0 {
			// the goroutine died with the panel mid-run: the partial rows stay,
			// the board says so, run=1 starts a fresh pass
			st.finishedAt = time.Time{}
			st.boardErr = "historical run interrupted; endpoint cleanup unverified"
		}
		mboardBy[mboardKey(b.Iran, b.Kharej)] = st
	}
}

func mboardSnapshot(st *mboardState) map[string]any {
	st.mu.Lock()
	defer st.mu.Unlock()
	rows := st.rows
	// These observations came from historical passive counters, not attributable active loads.
	rows = append([]methodBoardRow{}, rows...)
	for i := range rows {
		rows[i].Recommended = false
	}
	phase := "idle"
	if !st.finishedAt.IsZero() {
		phase = "done"
	}
	out := map[string]any{
		"iran":                 st.iran,
		"kharej":               st.kharej,
		"iran_name":            st.iranName,
		"kharej_name":          st.kharejName,
		"running":              false,
		"cached":               !st.startedAt.IsZero(),
		"phase":                phase,
		"cur_method":           "",
		"rows":                 rows,
		"best":                 nil,
		"history_only":         true,
		"pending_agent_fields": mboardPendingAgentFields,
		"error":                st.boardErr,
	}
	if !st.startedAt.IsZero() {
		out["started_at"] = st.startedAt.Unix()
	}
	if !st.finishedAt.IsZero() {
		out["finished_at"] = st.finishedAt.Unix()
	}
	return out
}

// ---- available methods for a pair -----------------------------------------

// methodBoardCandidates returns the deterministic method list for a pair:
// the panel-known engines (uiKnownEngines order) plus the engines BOTH
// agents' reported catalogs agree on (alphabetical extras), plus the
// manifest methods of the catalog-agreed cores (the BACKEND-43 join; empty
// until a manifest publishes methods[]). Catalog-engine rows keep
// method == engine; manifest-method rows carry their own method id.
//
// BACKEND-45: the join now visits EVERY catalog-agreed engine — the old
// code only visited the engines OUTSIDE uiKnownEngines, so cores that
// publish methods[] while riding the known set (sing-box 16 rows,
// hysteria 2 — verified against the landed manifests) never enumerated
// their methods. The unknown-extras path keeps its exact previous
// behavior (their rows still append after the known set).
func methodBoardCandidates(iranCatalog, kharejCatalog []string) []string {
	seen := map[string]bool{}
	out := []string{}
	for _, e := range uiKnownEngines {
		if seen[e] {
			continue
		}
		seen[e] = true
		out = append(out, e)
	}
	inKharej := map[string]bool{}
	for _, e := range kharejCatalog {
		inKharej[e] = true
	}
	agreed := []string{}
	agreedSeen := map[string]bool{}
	for _, e := range iranCatalog {
		if e == "" || !inKharej[e] || agreedSeen[e] {
			continue
		}
		agreedSeen[e] = true
		agreed = append(agreed, e)
	}
	sort.Strings(agreed)
	both := []string{}
	for _, e := range agreed {
		if seen[e] {
			continue
		}
		seen[e] = true
		both = append(both, e)
	}
	out = append(out, both...)
	// the manifest-method join: for each catalog-agreed CORE whose manifest
	// publishes methods[], every method id becomes a board row (engine =
	// the agents' engine id, method = the manifest's driver-consumable
	// spelling — verbatim, no reshaping; the engine rows came first, so a
	// manifest method named like an engine never shadows it)
	for _, core := range agreed {
		for _, m := range mboardManifestMethodsFn(core) {
			if m.ID == "" || seen[m.ID] {
				continue
			}
			seen[m.ID] = true
			out = append(out, m.ID)
		}
	}
	return out
}

// mboardManifestEntryOf looks a candidate method up in the manifest join —
// manifest methods answer the manifest's own metadata; the bool says
// whether the method IS a manifest method.
func mboardManifestEntryOf(method string) (methodManifestEntry, bool) {
	return mboardManifestEntryFn(method)
}

// mboardEngineRowID says whether a board candidate is a CATALOG-ENGINE row
// (method == engine): the panel-known engine ids plus the methodCatalog
// keys. The candidates join seeds the engine ids BEFORE any manifest
// method, so a manifest method named like an engine never enumerates a
// second row for it — and the probe/unprobed render must resolve the
// identity the SAME way. This is not hypothetical: the real landed
// manifests publish methods literally named "hysteria" (sing-box block)
// and "wireguard" (ctunnel, sing-box AND waterwall blocks), and both are
// panel engine ids — without the engine-first rule the engine rows' probe
// tunnels would be created under the manifest method's engine with a
// {"method": id} param that engine's driver never consumes (BACKEND-46).
// Catalog-agreed extras outside both sets stay manifest-resolvable (their
// manifests name no engine today; documented honest edge).
func mboardEngineRowID(method string) bool {
	if _, ok := methodCatalog[method]; ok {
		return true
	}
	for _, e := range uiKnownEngines {
		if e == method {
			return true
		}
	}
	return false
}

// unprobedRows builds the catalog-shaped rows for a board that could not
// run (honest unprobed, not fake zeros).
func unprobedRows(methods []string) []methodBoardRow {
	rows := []methodBoardRow{}
	for _, m := range methods {
		r := methodBoardRow{Method: m, Reachability: "unprobed"}
		if mboardEngineRowID(m) {
			// engine row first — the same precedence probeOne applies
			r.Engine = m
			if meta, ok := methodCatalog[m]; ok {
				r.Layer, r.Transport, r.IPVer = meta.Layer, meta.Transport, meta.IPVer
			}
		} else if entry, isManifest := mboardManifestEntryOf(m); isManifest {
			r.Engine = entry.Engine
			r.Layer = strings.ToLower(strings.TrimSpace(entry.Layer))
			r.Transport = entry.Transport
			r.IPVer = entry.IPVer
		} else {
			r.Engine = m
		}
		rows = append(rows, r)
	}
	return rows
}

// ---- API ------------------------------------------------------------------

// handleMethodBoard serves GET /api/benchmark/method-board
// (?iran=<agent>&kharej=<agent>); a legacy run=1 is explicitly refused.
func handleMethodBoard(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	iran := strings.TrimSpace(q.Get("iran"))
	kharej := strings.TrimSpace(q.Get("kharej"))
	run := q.Get("run") == "1" // any other value is inert (§2.22 refresh discipline)
	if iran == "" || kharej == "" {
		writeAPIError(w, r, "E-IN-02", "iran and kharej agent ids are required")
		return
	}
	if iran == kharej {
		writeAPIError(w, r, "E-IN-06", "iran and kharej must be two distinct agents")
		return
	}
	if !validAgentID(iran) || !validAgentID(kharej) {
		writeAPIError(w, r, "E-IN-06", "bad agent id")
		return
	}
	if run {
		agentAPIError(w, r, "E-BENCH-07", http.StatusMethodNotAllowed, "method-board is read-only; active benchmarks require two consenting capable peers")
		return
	}
	mboardMu.Lock()
	defer mboardMu.Unlock()
	mboardRestored.Do(restoreMBoards)
	st := mboardBy[mboardKey(iran, kharej)]
	if st == nil {
		// No stored observations. Reading history must not consult an external
		// catalog or enqueue a discovery/probe job for the supplied IDs.
		st = &mboardState{iran: iran, kharej: kharej}
	}
	writeJSON(w, mboardSnapshot(st))
}
