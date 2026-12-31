package panel

// Dashboard API: one JSON snapshot for the Dashboard tab.
// Every value is read live from the system; anything unavailable is null
// and the frontend renders it as N/A (never crashes).

import (
	"bufio"
	"encoding/json"
	"flag"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"time"
)

var panelStartedAt = time.Now()

// last CPU sample for delta-based usage %. First request returns N/A.
var (
	cpuMu   sync.Mutex
	cpuPrev cpuSample
	cpuHave bool
)

type cpuSample struct {
	idle  uint64
	total uint64
	when  time.Time
}

// dashboardCheckedStamp formats the dashboard checked stamp as
// UTC RFC3339.
func dashboardCheckedStamp(now time.Time) string {
	return now.UTC().Format(time.RFC3339)
}

func handleDashboard(w http.ResponseWriter, r *http.Request) {
	if !dashboardRangeValid(r.URL.Query().Get("range")) {
		writeAPIError(w, r, "E-IN-06", "range must be one of 1h, 24h, 7d, 30d, 90d")
		return
	}
	// Everything host-derived comes from the shared snapshot: this handler never forks.
	snap := currentSnapshot()
	setSnapshotAgeHeader(w, snap)
	st := snap.Local
	traffic := snap.Traffic
	if traffic == nil {
		traffic = greTraffic()
	}
	peers := snap.PeersAged()
	var bagherStatus map[string]any
	if snap != nil && snap.Bagher != nil {
		bagherStatus = snap.Bagher
	} else if flag.Lookup("test.v") == nil {
		bagherStatus = getSSHFwdStatus()
	}
	if bagherStatus == nil {
		bagherStatus = map[string]any{}
	}
	bagherActive := dashboardBagherActive(bagherStatus)

	// Rollup uses the same per-tunnel verdict as the fleet graph (fleetHealth):
	// a live FRP session is healthy even when the GRE inner address has no ping.
	// The main tunnel counts as one more spoke of the hub.
	anyUp := st.Gre.Exists || st.FrpUp || bagherActive
	health := "DOWN"
	var reasons []string
	icmpFiltered := false
	latMs, latKind := -1.0, ""
	all := snap.All()
	matrixLinks := snap.MatrixLinks()
	// Foreign-side legacy tunnels have no hub Main record. Do not drop their
	// existing health verdict when the additive Matrix spokes enable rollup.
	if len(matrixLinks) > 0 && snap.Main == nil && (st.Gre.Exists || st.FrpUp || st.FrpSvc != "") {
		h := ComputeHealth(LinkSignals{ServiceActive: st.FrpUp, GreIfUp: st.Gre.Exists,
			Session: snap.LocalSession, TCPRTTms: snap.LocalRTT, ICMPOK: st.PingOK,
			ICMPms: parsePingMs(st.PingMs), ICMPFresh: st.PingOK || snap.LocalSession})
		all = append(all, peerLive{peerRecord: peerRecord{ID: mainTunnelID, Name: "Main tunnel", Engine: st.Engine},
			GreUp: st.Gre.Exists, FrpUp: st.FrpUp, HealthState: h.State, Reasons: h.Reasons,
			ICMPFiltered: h.ICMPFiltered, LatencyMs: h.LatencyMs, LatencyKind: h.LatencyKind})
	}
	all = append(all, matrixLinks...)
	if len(all) > 0 {
		healthy, up := 0, 0
		anyUp = false
		total := len(all)
		for _, p := range all {
			if p.GreUp || p.FrpUp || (p.Engine == "matrix" && st.Matrix != nil && st.Matrix.Service) {
				anyUp = true
			}
			switch fleetHealth(p) {
			case fleetOK:
				healthy++
				up++
			case fleetDeg:
				up++
			}
			if p.HealthState != stateHealthy {
				for _, rs := range p.Reasons {
					reasons = append(reasons, p.Name+": "+rs)
				}
			}
			icmpFiltered = icmpFiltered || p.ICMPFiltered
			if p.LatencyKind != "" && (latKind == "" || p.ID == mainTunnelID) {
				latMs, latKind = p.LatencyMs, p.LatencyKind
			}
		}
		if bagherActive {
			anyUp = true
			healthy++
			up++
			total++
		}
		health = dashboardFleetHealth(healthy, up, total)
	} else {
		pingMs := parsePingMs(st.PingMs)
		greConfigured := st.Gre.Exists || st.FrpUp
		if greConfigured {
			h := ComputeHealth(LinkSignals{
				ServiceActive: st.FrpUp, GreIfUp: st.Gre.Exists, Session: snap.LocalSession, TCPRTTms: snap.LocalRTT,
				ICMPOK: st.PingOK, ICMPms: pingMs, ICMPFresh: st.PingOK || snap.LocalSession,
			})
			health = map[string]string{stateHealthy: "HEALTHY", stateDegraded: "DEGRADED", stateDown: "DOWN"}[h.State]
			reasons, icmpFiltered, latMs, latKind = h.Reasons, h.ICMPFiltered, h.LatencyMs, h.LatencyKind
		} else if bagherActive {
			health = "HEALTHY"
			if bLat, ok := bagherStatus["latency_ms"].(float64); ok && bLat > 0 {
				latMs = bLat
				latKind = "bagher"
			}
		} else {
			health = "DOWN"
		}
	}
	reasons = dashboardReasonsOrEmpty(reasons)
	snapAt := ""
	if !snap.At.IsZero() {
		snapAt = snap.At.UTC().Format(time.RFC3339)
	}
	peerCfg := loadPeerConfig()
	carrierCfg := loadCarrierConfig()
	lastErr := lastErrorEvent()

	engine := st.Engine
	if engine == "" {
		if strings.HasPrefix(st.FrpSvc, "backhaul") {
			engine = "backhaul"
		} else if st.FrpSvc != "" {
			engine = "frp"
		} else {
			engine = "unknown"
		}
	}

	d := map[string]any{
		"online":          anyUp,
		"health":          health,
		"peer_count":      len(peers),
		"peers":           nonNil(peers),
		"ping_ok":         st.PingOK,
		"ping":            nilIfEmpty(st.PingMs),
		"health_state":    dashboardHealthState(health),
		"icmp_filtered":   icmpFiltered,
		"reasons":         reasons,
		"latency_ms":      dashboardLatencyValue(latMs),
		"latency_kind":    nilIfEmpty(latKind),
		"snapshot_age_ms": dashboardSnapshotAgeValue(snap.AgeMs()),
		"snapshot_at":     nilIfEmpty(snapAt),
		// Contract section 3.4 names: generated_at is when the
		// snapshot was generated (RFC 3339), age_ms its age; both
		// null before the first snapshot, never a fake fresh stamp.
		"generated_at": nilIfEmpty(snapAt),
		"age_ms":       dashboardSnapshotAgeValue(snap.AgeMs()),
		"role":         nilIfEmpty(st.Role),
		// Phase 11 requirement 7: the panel host's own IP is NOT UI data
		// (the central panel carries no tunnels). The top bar reads
		// GET /api/ui/session instead.
		"remote_pub":     nilIfEmpty(st.RemotePub),
		"active_engine":  engine,
		"active_carrier": carrierCfg.ActiveCarrier,
		"auto_failover":  peerCfg.AutoPilotEnabled,
		"last_error":     lastErr,
		"gre": map[string]any{
			"exists": st.Gre.Exists,
			"inner":  nilIfEmpty(st.Gre.Inner),
			"local":  nilIfEmpty(st.Gre.Local),
			"peer":   nilIfEmpty(peerOr(st)),
		},
		"frp": map[string]any{
			"up":          st.FrpUp,
			"svc":         nilIfEmpty(st.FrpSvc),
			"port":        nilIfZero(st.FrpPort),
			"proxies":     nonNil(st.Proxies),
			"proxy_ports": nonNil(st.ProxyPorts),
		},
		"traffic":            traffic,
		"history":            trafficHistory(r.URL.Query().Get("range")),
		"server_traffic":     dashboardServerTraffic(snap.ServerTraffic),
		"server_connections": serverConnections(snap.ActiveConns),
		"server_history":     serverTrafficHistory(r.URL.Query().Get("range")),
		// when the counters (traffic, peers' rx/tx) were read: speeds in the
		// browser are bytes over the difference of two of these
		"counters_at": countersAtMs(snap),
		"main_name":   linkLabel("main"),
		"uptime":      uptimeInfo(snap.FrpSince),
		"system":      systemInfo(),
		"conns":       snap.ActiveConns,
		"bagher":      bagherStatus,
		"matrix":      st.Matrix,
		"xray":        xrayDashLinks(snap),
		"checked":     dashboardCheckedStamp(time.Now()),
	}
	dashboardContractFields(d, len(all), bagherActive)
	writeJSON(w, d)
}

// dashboardContractFields stamps the shared payload contract pair on
// every dashboard response state (empty and ready alike), so clients
// can switch on data_state without probing for missing fields.
func dashboardContractFields(d map[string]any, linkCount int, bagherActive bool) {
	d["contract_version"] = 1
	d["data_state"] = dashboardDataState(linkCount, bagherActive)
}

// dashboardRangeValid pins the history range contract; unknown values are
// a client error instead of silently falling back to 24h.
func dashboardRangeValid(rng string) bool {
	switch rng {
	case "", "1h", "24h", "7d", "30d", "90d":
		return true
	}
	return false
}

// dashboardLatencyValue renders unknown latency as null, never the -1
// sentinel, so the skeleton can show an honest unknown state.
func dashboardLatencyValue(latMs float64) any {
	if latMs < 0 {
		return nil
	}
	return latMs
}

// dashboardSnapshotAgeValue renders an unknown snapshot age as null,
// never the -1 sentinel AgeMs returns before the first snapshot, so the
// skeleton can show an honest unknown state (same rule as latency_ms).
func dashboardSnapshotAgeValue(ageMs int64) any {
	if ageMs < 0 {
		return nil
	}
	return ageMs
}

// dashboardDataState mirrors overviewDataState for the legacy snapshot:
// "empty" when no tunnel/peer exists yet, otherwise "ready".
func dashboardDataState(linkCount int, bagherActive bool) string {
	if linkCount == 0 && !bagherActive {
		return "empty"
	}
	return "ready"
}

// countersAtMs is the snapshot's counter reading time in unix ms (nil before
// the first snapshot).
func countersAtMs(s *HubSnapshot) any {
	if s == nil || s.CountersAt.IsZero() {
		return nil
	}
	return s.CountersAt.UnixMilli()
}

func nilIfEmpty(s string) any {
	if s == "" {
		return nil
	}
	return s
}

func nilIfZero(n int) any {
	if n == 0 {
		return nil
	}
	return n
}

func peerOr(st tunnelStatus) string {
	if st.Gre.PeerIP != "" {
		return st.Gre.PeerIP
	}
	return st.GrePeer
}

var (
	trafficStateMu   sync.Mutex
	lastRawUp        uint64
	lastRawDown      uint64
	lastRawIf        map[string][2]uint64 // per interface: received, transmitted
	lifetimeUp       uint64
	lifetimeDown     uint64
	trafficStateInit bool
	lastSampleAt     time.Time // when the counters of the last speed window were read
	lastStateSave    time.Time
	speedDeltaUp     uint64
	speedDeltaDown   uint64
	currentSpeedUp   float64
	currentSpeedDown float64
)

type persistentTrafficState struct {
	LifetimeUp    uint64 `json:"lifetime_up"`
	LifetimeDown  uint64 `json:"lifetime_down"`
	LifetimeTotal uint64 `json:"lifetime_total"`
	LastRawUp     uint64 `json:"last_raw_up"`
	LastRawDown   uint64 `json:"last_raw_down"`
	// LastIf: each interface's last raw counters, so the traffic it moved
	// while the panel was stopped (an update, a restart) is counted too.
	LastIf  map[string][2]uint64 `json:"last_if,omitempty"`
	SavedAt int64                `json:"saved_at"`
}

func trafficStateFile() string { return filepath.Join(configDir, "traffic_state.json") }

func loadTrafficStateLocked() {
	if trafficStateInit {
		return
	}
	trafficStateInit = true

	// 1. Try dedicated disk database state file
	if data, err := os.ReadFile(trafficStateFile()); err == nil {
		var st persistentTrafficState
		if json.Unmarshal(data, &st) == nil && (st.LifetimeUp > 0 || st.LifetimeDown > 0) {
			lifetimeUp = st.LifetimeUp
			lifetimeDown = st.LifetimeDown
			lastRawUp = st.LastRawUp
			lastRawDown = st.LastRawDown
			// The carrier chains are rebuilt (from 0) when the panel starts:
			// their old reading is no baseline.
			delete(st.LastIf, carrierKey)
			lastRawIf = st.LastIf
			return
		}
	}

	// 2. Fallback to latest sample in traffic.json history
	hist := loadHistory()
	for i := len(hist) - 1; i >= 0; i-- {
		if hist[i].Up != nil && hist[i].Down != nil {
			lifetimeUp = *hist[i].Up
			lifetimeDown = *hist[i].Down
			break
		}
	}
}

func saveTrafficStateLocked() {
	_ = os.MkdirAll(configDir, 0700)
	st := persistentTrafficState{
		LifetimeUp:    lifetimeUp,
		LifetimeDown:  lifetimeDown,
		LifetimeTotal: lifetimeUp + lifetimeDown,
		LastRawUp:     lastRawUp,
		LastRawDown:   lastRawDown,
		LastIf:        lastRawIf,
		SavedAt:       time.Now().Unix(),
	}
	b := mustJSON(st)
	tmp := trafficStateFile() + ".tmp"
	if err := os.WriteFile(tmp, b, 0600); err == nil {
		_ = os.Rename(tmp, trafficStateFile())
	}
	lastStateSave = time.Now()
}

var (
	peerIfsMu       sync.RWMutex
	peerIfsCache    map[string]bool
	peerIfsCacheExp time.Time
)

func getKnownPeerIfs() map[string]bool {
	peerIfsMu.RLock()
	if peerIfsCache != nil && time.Now().Before(peerIfsCacheExp) {
		res := peerIfsCache
		peerIfsMu.RUnlock()
		return res
	}
	peerIfsMu.RUnlock()

	peerIfsMu.Lock()
	defer peerIfsMu.Unlock()
	if peerIfsCache != nil && time.Now().Before(peerIfsCacheExp) {
		return peerIfsCache
	}
	m := make(map[string]bool)
	for _, q := range loadPeers() {
		if q.GreIf != "" {
			m[q.GreIf] = true
		}
	}
	peerIfsCache = m
	peerIfsCacheExp = time.Now().Add(10 * time.Second)
	return m
}

func invalidatePeerIfsCache() {
	peerIfsMu.Lock()
	peerIfsCache = nil
	peerIfsMu.Unlock()
}

// isTunnelInterface determines if an interface is a GRE or Backhaul tunnel.
func isTunnelInterface(ifname string) bool {
	if ifname == "lo" || ifname == "gre0" || ifname == "gretap0" || ifname == "erspan0" {
		return false
	}
	if strings.HasPrefix(ifname, "docker") || strings.HasPrefix(ifname, "veth") ||
		strings.HasPrefix(ifname, "br-") || strings.HasPrefix(ifname, "dummy") ||
		strings.HasPrefix(ifname, "eth") || strings.HasPrefix(ifname, "ens") ||
		strings.HasPrefix(ifname, "enp") || strings.HasPrefix(ifname, "wl") {
		return false
	}
	if strings.HasPrefix(ifname, "gre-") || strings.HasPrefix(ifname, "tun") || ifname == spoofIface || ifname == matrixIfaceName {
		return true
	}
	known := getKnownPeerIfs()
	if known[ifname] {
		return true
	}
	if data, err := os.ReadFile(filepath.Join("/sys/class/net", ifname, "type")); err == nil {
		t := strings.TrimSpace(string(data))
		if t == "778" || t == "823" {
			return true
		}
	}
	return false
}

// primaryInterface returns the default network interface from /proc/net/route.
func primaryInterface() string {
	data, err := os.ReadFile("/proc/net/route")
	if err != nil {
		return ""
	}
	for _, line := range strings.Split(string(data), "\n") {
		fields := strings.Fields(line)
		if len(fields) >= 2 && fields[1] == "00000000" && fields[0] != "lo" {
			return fields[0]
		}
	}
	return ""
}

// ---- traffic: rx/tx bytes summed across tunnel interfaces ----
// Every GRE (and WireGuard Spoof) interface, plus the port counters of the
// tunnels that have no interface (Backhaul without GRE, Bagher).

// greTraffic samples the counters now. The snapshot is the one regular
// sampler; this is for a dashboard request before the first snapshot.
func greTraffic() map[string]any {
	at := time.Now()
	data, _ := os.ReadFile("/proc/net/dev")
	rx, tx, ok := carrierCounters()
	return trafficSample(string(data), rx, tx, ok, at)
}

// greTrafficFrom is trafficSample with the carrier counters read now.
func greTrafficFrom(devData string) map[string]any {
	rx, tx, ok := carrierCounters()
	return trafficSample(devData, rx, tx, ok, time.Now())
}

// trafficTunnelIfs reads every tunnel interface's raw counters from a
// /proc/net/dev dump: [0] received (down), [1] transmitted (up).
func trafficTunnelIfs(devData string) map[string][2]uint64 {
	cur := map[string][2]uint64{}
	for _, line := range strings.Split(devData, "\n") {
		i := strings.Index(line, ":")
		if i < 0 {
			continue
		}
		ifname := strings.TrimSpace(line[:i])
		if !isTunnelInterface(ifname) {
			continue
		}
		f := strings.Fields(line[i+1:])
		if len(f) < 9 {
			continue
		}
		r, e1 := strconv.ParseUint(f[0], 10, 64)
		t, e2 := strconv.ParseUint(f[8], 10, 64)
		if e1 == nil && e2 == nil {
			cur[ifname] = [2]uint64{r, t}
		}
	}
	return cur
}

// trafficSample folds one reading of the counters, taken at at, into the
// lifetime totals and the live speed.
//
// Readings must arrive in time order. Two samplers used to share this state
// (the snapshot, with a /proc/net/dev read seconds earlier, and the history
// recorder, reading fresh): a stale reading looked like every counter had
// gone down, was taken for a reset, and each interface's whole counter was
// added to the total again. A reading older than the last one is now ignored.
//
// There is no fallback to the main network interface any more: with no
// tunnel it counted the whole server's traffic as tunnel traffic, and while a
// GRE interface was being recreated it counted the server's traffic for it.
func trafficSample(devData string, carrierRx, carrierTx uint64, carrierOK bool, at time.Time) map[string]any {
	cur := trafficTunnelIfs(devData)
	// Backhaul and Bagher have no interface: their port counters (carrier_traffic.go).
	if carrierOK {
		cur[carrierKey] = [2]uint64{carrierRx, carrierTx}
	}

	trafficStateMu.Lock()
	defer trafficStateMu.Unlock()

	first := !trafficStateInit
	if first {
		loadTrafficStateLocked()
	}
	if !lastSampleAt.IsZero() && at.Before(lastSampleAt) {
		return trafficResultLocked() // out of order: already counted past it
	}

	// Deltas are taken per interface. Comparing one summed counter made the
	// chart spike: when one of several tunnels dropped, the smaller sum was
	// taken for a counter reset and counted again. An interface seen for the
	// first time is only a baseline; one seen before this process started
	// (traffic_state.json) counts what it moved while the panel was down.
	var dU, dD, rawUp, rawDown uint64
	for name, c := range cur {
		rawDown += c[0]
		rawUp += c[1]
		prev, seen := lastRawIf[name]
		if !seen {
			continue
		}
		dD += counterDelta(prev[0], c[0])
		dU += counterDelta(prev[1], c[1])
	}
	lastRawIf = cur

	lifetimeUp += dU
	lifetimeDown += dD
	lastRawUp = rawUp
	lastRawDown = rawDown

	if (dU > 0 || dD > 0 || first) && time.Since(lastStateSave) >= 5*time.Second {
		saveTrafficStateLocked()
	}

	speedDeltaUp += dU
	speedDeltaDown += dD
	if lastSampleAt.IsZero() {
		speedDeltaUp, speedDeltaDown = 0, 0
		lastSampleAt = at
	} else if dt := at.Sub(lastSampleAt).Seconds(); dt >= 1.0 {
		currentSpeedUp = float64(speedDeltaUp) / dt
		currentSpeedDown = float64(speedDeltaDown) / dt
		speedDeltaUp, speedDeltaDown = 0, 0
		lastSampleAt = at
	}
	return trafficResultLocked()
}

// counterDelta is the bytes a counter moved from prev to cur. A counter
// below its last value was recreated (interface re-added, reboot, chains
// rebuilt): it counts from 0, so the new value is the traffic since then.
func counterDelta(prev, cur uint64) uint64 {
	if cur >= prev {
		return cur - prev
	}
	return cur
}

func trafficResultLocked() map[string]any {
	return map[string]any{
		"up":         lifetimeUp,
		"down":       lifetimeDown,
		"total":      lifetimeUp + lifetimeDown,
		"speed_up":   currentSpeedUp,
		"speed_down": currentSpeedDown,
	}
}

// ---- uptime: system + panel + frp service ----

// parseProcUptime parses the first field of /proc/uptime (seconds
// since boot). Anything unparseable is unknown, never a fake zero.
func parseProcUptime(data []byte) (int64, bool) {
	fields := strings.Fields(string(data))
	if len(fields) == 0 {
		return 0, false
	}
	secs, err := strconv.ParseFloat(fields[0], 64)
	if err != nil || secs < 0 {
		return 0, false
	}
	return int64(secs), true
}

// hostUptimeSeconds is the panel host's real uptime for the overview
// host block (dashboard spec Q6: host and agent uptime shown
// separately, each from its own datum). Null when /proc/uptime is
// unavailable — never substituted with agent uptime.
func hostUptimeSeconds() any {
	data, err := os.ReadFile("/proc/uptime")
	if err != nil {
		return nil
	}
	if secs, ok := parseProcUptime(data); ok {
		return secs
	}
	return nil
}

func uptimeInfo(frpSince string) map[string]any {
	out := map[string]any{"system": hostUptimeSeconds(), "panel": nil, "frp_since": nil}
	out["panel"] = int64(time.Since(panelStartedAt).Seconds())
	if frpSince != "" {
		out["frp_since"] = frpSince
	}
	return out
}

// ---- system: cpu %, mem, disk, load ----

func systemInfo() map[string]any {
	return map[string]any{
		"cpu_pct":  cpuPct(),
		"load":     loadAvg(),
		"cores":    runtime.NumCPU(),
		"mem":      memInfo(),
		"disk_pct": diskPct("/"),
	}
}

func loadAvg() any {
	data, err := os.ReadFile("/proc/loadavg")
	if err != nil {
		return nil
	}
	f := strings.Fields(string(data))
	if len(f) < 3 {
		return nil
	}
	return strings.Join(f[:3], " ")
}

// memInfo reports RAM usage the way operators expect: real process memory
// plus reclaimable page cache (file cache the kernel frees on demand) is
// excluded — "used" stays honest while "cache" is shown separately so the
// dashboard never looks alarming on a healthy machine.
func memInfo() map[string]any {
	out := map[string]any{"used": nil, "total": nil, "pct": nil, "cache": nil}
	data, err := os.ReadFile("/proc/meminfo")
	if err != nil {
		return out
	}
	var total, avail, cached, buffers, sreclaim uint64
	for _, line := range strings.Split(string(data), "\n") {
		f := strings.Fields(line)
		if len(f) < 2 {
			continue
		}
		v, err := strconv.ParseUint(f[1], 10, 64)
		if err != nil {
			continue
		}
		switch f[0] {
		case "MemTotal:":
			total = v * 1024
		case "MemAvailable:":
			avail = v * 1024
		case "Cached:":
			cached = v * 1024
		case "Buffers:":
			buffers = v * 1024
		case "SReclaimable:":
			sreclaim = v * 1024
		}
	}
	if total == 0 {
		return out
	}
	cache := cached + buffers + sreclaim
	used := total - avail
	out["used"] = used
	out["total"] = total
	out["pct"] = fmt.Sprintf("%.1f", float64(used)*100/float64(total))
	out["cache"] = cache
	return out
}

func diskPct(path string) any {
	total, free, err := getDiskUsage(path)
	if err != nil || total == 0 {
		return nil
	}
	used := total - free
	return fmt.Sprintf("%.1f", float64(used)*100/float64(total))
}

// cpuFreqGHz averages the per-core "cpu MHz" lines of /proc/cpuinfo — the
// live average core frequency. Many modern CPUs omit "@ X.XXGHz" from the
// model name, so the running frequency is read instead.
func cpuFreqGHz() any {
	data, err := os.ReadFile("/proc/cpuinfo")
	if err != nil {
		return nil
	}
	var sum, n float64
	for _, line := range strings.Split(string(data), "\n") {
		if !strings.HasPrefix(line, "cpu MHz") {
			continue
		}
		vPart := ""
		if i := strings.Index(line, ":"); i >= 0 {
			vPart = strings.TrimSpace(line[i+1:])
		}
		if v, perr := strconv.ParseFloat(vPart, 64); perr == nil && v > 0 {
			sum += v
			n++
		}
	}
	if n == 0 {
		return nil
	}
	return fmt.Sprintf("%.2f", sum/n/1000)
}

// hostStats is the central server's own system picture for the dashboard
// KPI cards: the panel host is not an agent, so the three cards read the
// machine the panel itself runs on (live /proc + statfs).
func hostStats() map[string]any {
	mem := memInfo()
	out := map[string]any{
		"cpu_pct":  cpuPct(),
		"load":     loadAvg(),
		"cores":    runtime.NumCPU(),
		"freq_ghz": cpuFreqGHz(),
		"uptime_s": hostUptimeSeconds(),
	}
	if v, ok := mem["used"].(uint64); ok {
		out["mem_used_mb"] = int64(v) / 1048576
	}
	if v, ok := mem["total"].(uint64); ok {
		out["mem_total_mb"] = int64(v) / 1048576
	}
	if p, ok := mem["pct"].(string); ok {
		if f, perr := strconv.ParseFloat(p, 64); perr == nil {
			out["mem_pct"] = f
		}
	}
	total, free, derr := getDiskUsage("/")
	if derr == nil && total > 0 {
		used := total - free
		out["disk_used_gb"] = float64(used) / 1073741824
		out["disk_total_gb"] = float64(total) / 1073741824
		out["disk_pct"] = float64(used) * 100 / float64(total)
	}
	return out
}

// cpuPct reads /proc/stat and compares with the previous sample.
func cpuPct() any {
	cur, ok := readCPU()
	if !ok {
		return nil
	}
	cpuMu.Lock()
	defer cpuMu.Unlock()
	if !cpuHave {
		cpuPrev, cpuHave = cur, true
		return nil
	}
	dTotal := cur.total - cpuPrev.total
	dIdle := cur.idle - cpuPrev.idle
	cpuPrev = cur
	if dTotal == 0 {
		return nil
	}
	return fmt.Sprintf("%.1f", float64(dTotal-dIdle)*100/float64(dTotal))
}

func readCPU() (cpuSample, bool) {
	data, err := os.ReadFile("/proc/stat")
	if err != nil {
		return cpuSample{}, false
	}
	for _, line := range strings.Split(string(data), "\n") {
		if !strings.HasPrefix(line, "cpu ") {
			continue
		}
		f := strings.Fields(line)[1:]
		if len(f) < 5 {
			return cpuSample{}, false
		}
		nums := make([]uint64, len(f))
		for i, s := range f {
			v, err := strconv.ParseUint(s, 10, 64)
			if err != nil {
				return cpuSample{}, false
			}
			nums[i] = v
		}
		var total uint64
		for _, v := range nums {
			total += v
		}
		idle := nums[3]
		if len(nums) > 4 {
			idle += nums[4] // iowait counts as idle
		}
		return cpuSample{idle: idle, total: total, when: time.Now()}, true
	}
	return cpuSample{}, false
}

// ---- connections: established TCP/UDP via ss ----

// activeConnsCache: the four /proc/net tables are the kernel's slow path on a
// host with many sockets, and the snapshot and the history recorder both ask
// every 5s, so one reading serves for 30s.
var activeConnsCache struct {
	sync.Mutex
	root string
	at   time.Time
	v    any
}

func activeConns() any {
	c := &activeConnsCache
	c.Lock()
	defer c.Unlock()
	if c.root == procRoot && time.Since(c.at) < 30*time.Second {
		return c.v
	}
	c.root, c.at, c.v = procRoot, time.Now(), countActiveConns()
	return c.v
}

func countActiveConns() any {
	n := 0
	have := false
	for _, f := range []string{"net/tcp", "net/tcp6", "net/udp", "net/udp6"} {
		c, ok := countEstablished(filepath.Join(procRoot, f))
		if ok {
			have = true
			n += c
		}
	}
	if !have {
		return nil
	}
	return n
}

// countEstablished streams a /proc/net/{tcp,udp}[6] table and counts rows in
// state 01 (ESTABLISHED / connected UDP) without holding the file in memory.
func countEstablished(path string) (int, bool) {
	f, err := os.Open(path)
	if err != nil {
		return 0, false
	}
	defer f.Close()
	sc := bufio.NewScanner(f)
	sc.Buffer(make([]byte, 0, 4096), 64*1024)
	n := 0
	for first := true; sc.Scan(); {
		if first { // header row
			first = false
			continue
		}
		fields := strings.Fields(sc.Text())
		if len(fields) > 3 && fields[3] == "01" {
			n++
		}
	}
	return n, sc.Err() == nil
}

// ---- traffic history: cumulative rx/tx sampled into a ring on disk ----

type trafficPoint struct {
	T     int64   `json:"t"`
	Up    *uint64 `json:"up"`
	Down  *uint64 `json:"down"`
	Total *uint64 `json:"total"`
	Conns *int    `json:"conns"`
}

var (
	histMu        sync.Mutex
	histCached    []trafficPoint
	histLoaded    bool
	histDirty     bool
	lastFlushTime time.Time
	recorderOnce  sync.Once
)

func historyFile() string { return filepath.Join(configDir, "traffic.json") }

func loadHistory() []trafficPoint {
	if histLoaded {
		return histCached
	}
	histLoaded = true
	data, err := os.ReadFile(historyFile())
	if err == nil {
		var raw []trafficPoint
		if json.Unmarshal(data, &raw) == nil {
			var lastUp, lastDown uint64
			cleaned := make([]trafficPoint, 0, len(raw))
			for _, p := range raw {
				if p.Up == nil {
					u := lastUp
					p.Up = &u
				} else {
					lastUp = *p.Up
				}
				if p.Down == nil {
					d := lastDown
					p.Down = &d
				} else {
					lastDown = *p.Down
				}
				if p.Total == nil {
					tot := lastUp + lastDown
					p.Total = &tot
				}
				cleaned = append(cleaned, p)
			}
			histCached = cleaned
		}
	}
	if histCached == nil {
		histCached = []trafficPoint{}
	}
	return histCached
}

// compactHistoryLocked applies tiered downsampling to keep traffic.json lightweight:
// - Samples <= 24 hours: preserved at full 5-second fidelity.
// - Samples 24h .. 7 days: compact to 1-minute intervals.
// - Samples 7d .. 90 days: compact to 5-minute intervals.
// - Samples > 90 days: discarded.
func compactHistoryLocked(now int64) {
	if len(histCached) == 0 {
		return
	}
	cutoff90d := now - 90*86400
	cutoff7d := now - 7*86400
	cutoff24h := now - 86400

	var compacted []trafficPoint
	var lastBucket5m int64 = -1
	var lastBucket1m int64 = -1

	for _, p := range histCached {
		if p.T < cutoff90d {
			continue
		}
		if p.T < cutoff7d {
			bucket := p.T / 300 // 5m buckets
			if bucket == lastBucket5m {
				continue
			}
			lastBucket5m = bucket
			compacted = append(compacted, p)
		} else if p.T < cutoff24h {
			bucket := p.T / 60 // 1m buckets
			if bucket == lastBucket1m {
				continue
			}
			lastBucket1m = bucket
			compacted = append(compacted, p)
		} else {
			compacted = append(compacted, p)
		}
	}
	histCached = compacted
}

func saveHistoryLocked() {
	if histCached == nil {
		return
	}
	compactHistoryLocked(time.Now().Unix())
	_ = os.MkdirAll(configDir, 0700)
	b := mustJSON(histCached)
	tmp := historyFile() + ".tmp"
	if err := os.WriteFile(tmp, b, 0600); err == nil {
		_ = os.Rename(tmp, historyFile())
	}
	histDirty = false
	lastFlushTime = time.Now()
}

func flushHistoryIfDirty() {
	serverMetrics.flush()
	histMu.Lock()
	defer histMu.Unlock()
	if histDirty {
		saveHistoryLocked()
	}
	trafficStateMu.Lock()
	saveTrafficStateLocked()
	trafficStateMu.Unlock()
}

// startTrafficRecorder runs 24/7 in the background, sampling every 5s
// and flushing to disk every 30s.
func startTrafficRecorder() {
	recorderOnce.Do(func() {
		go func() {
			histMu.Lock()
			loadHistory()
			histMu.Unlock()

			sampleTicker := time.NewTicker(5 * time.Second)
			defer sampleTicker.Stop()

			flushTicker := time.NewTicker(30 * time.Second)
			defer flushTicker.Stop()

			compactTicker := time.NewTicker(10 * time.Minute)
			defer compactTicker.Stop()

			for {
				select {
				case <-sampleTicker.C:
					// The snapshot's reading: a second sampler of the same
					// counters raced it (see trafficSample).
					t0 := time.Now()
					if snap := currentSnapshot(); snap != nil && snap.Traffic != nil && !snap.CountersAt.IsZero() {
						recordTrafficSampleAt(snap.Traffic, snap.CountersAt)
					}
					recordSampler("trafficRecorder", time.Since(t0))
				case <-flushTicker.C:
					flushHistoryIfDirty()
				case <-compactTicker.C:
					histMu.Lock()
					compactHistoryLocked(time.Now().Unix())
					histDirty = true
					saveHistoryLocked()
					histMu.Unlock()
				}
			}
		}()
	})
}

// recordTrafficSample appends one point per sample (5s). Points are
// cumulative counters, so rate = delta between neighbours. Cap 90 days.
func recordTrafficSample(traffic map[string]any) {
	recordTrafficSampleAt(traffic, time.Now())
}

// recordTrafficSampleAt records a reading taken at at; the point carries
// that time, so a rate between two points is over the time the counters
// actually moved in.
func recordTrafficSampleAt(traffic map[string]any, at time.Time) {
	histMu.Lock()
	defer histMu.Unlock()
	hist := loadHistory()
	now := at.Unix()
	if n := len(hist); n > 0 && now-hist[n-1].T < 4 {
		return // the same snapshot, or one too close to the last point
	}
	pt := dashboardTrafficPointFromCounters(traffic, now)
	if v, ok := activeConns().(int); ok {
		c := v
		pt.Conns = &c
	}
	hist = append(hist, pt)
	cutoff := now - 90*86400
	i := 0
	for i < len(hist) && hist[i].T < cutoff {
		i++
	}
	if i > 0 {
		hist = append([]trafficPoint(nil), hist[i:]...)
	}
	histCached = hist
	histDirty = true
	if len(histCached) <= 5 || time.Since(lastFlushTime) >= 30*time.Second {
		saveHistoryLocked()
	}
}

// trafficHistory returns downsampled points for range=1h|24h|7d|30d|90d.
// dashboardHistorySince keeps points at or after cutoff
// (boundary inclusive).
func dashboardHistorySince(hist []trafficPoint, cutoff int64) []trafficPoint {
	var in []trafficPoint
	for _, p := range hist {
		if p.T >= cutoff {
			in = append(in, p)
		}
	}
	return in
}

// dashboardDownsampleHistory caps history at maxPts points,
// always keeping the first and last point; empty stays [].
func dashboardDownsampleHistory(in []trafficPoint, maxPts int) []trafficPoint {
	if len(in) <= maxPts {
		if in == nil {
			return []trafficPoint{}
		}
		return in
	}
	step := float64(len(in)-1) / float64(maxPts-1)
	out := make([]trafficPoint, 0, maxPts)
	for i := 0; i < maxPts-1; i++ {
		idx := int(float64(i) * step)
		if idx >= len(in) {
			idx = len(in) - 1
		}
		out = append(out, in[idx])
	}
	out = append(out, in[len(in)-1])
	return out
}

// Default 24h. Missing interface (tunnel down) yields gaps: null values.
// dashboardRangeSpanSeconds maps a dashboard range to its span;
// "" and "24h" (and anything else) mean one day.
func dashboardRangeSpanSeconds(rng string) int64 {
	switch rng {
	case "1h":
		return 3600
	case "7d":
		return 7 * 86400
	case "30d":
		return 30 * 86400
	case "90d":
		return 90 * 86400
	}
	return 24 * 3600
}

func trafficHistory(rng string) []trafficPoint {
	histMu.Lock()
	defer histMu.Unlock()
	hist := loadHistory()
	now := time.Now().Unix()
	span := dashboardRangeSpanSeconds(rng)
	in := dashboardHistorySince(hist, now-span)
	return dashboardDownsampleHistory(in, 240)
}

// dashboardBagherActive: active when is_active or connected is true.
func dashboardBagherActive(status map[string]any) bool {
	if bAct, ok := status["is_active"].(bool); ok && bAct {
		return true
	}
	bConn, ok := status["connected"].(bool)
	return ok && bConn
}

// dashboardReasonsOrEmpty: [] never null on the wire.
// dashboardTrafficPointFromCounters: Q5 sole source — the point carries
// only the agents' cumulative counters; no second rate source.
func dashboardTrafficPointFromCounters(traffic map[string]any, now int64) trafficPoint {
	pt := trafficPoint{T: now}
	for _, f := range []struct {
		key string
		dst **uint64
	}{{"up", &pt.Up}, {"down", &pt.Down}, {"total", &pt.Total}} {
		var c uint64
		if v, ok := traffic[f.key].(uint64); ok {
			c = v
		}
		*f.dst = &c
	}
	return pt
}

func dashboardReasonsOrEmpty(reasons []string) []string {
	if reasons == nil {
		return []string{}
	}
	return reasons
}

// dashboardHealthState: lowercase twin of health.
func dashboardHealthState(health string) string {
	return strings.ToLower(health)
}

// dashboardFleetHealth: HEALTHY when all healthy, DEGRADED when
// any up, else DOWN.
func dashboardFleetHealth(healthy, up, total int) string {
	switch {
	case healthy == total:
		return "HEALTHY"
	case up > 0:
		return "DEGRADED"
	default:
		return "DOWN"
	}
}
