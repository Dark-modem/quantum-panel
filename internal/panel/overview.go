package panel

// overview.go — the /ui/api/overview payload (S4 extract from uiapi.go:
// that file is on the ui/live merge surface, so the handler body lives
// here and uiapi.go keeps only a thin wrapper). Body verbatim.

import (
	"net/http"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

// uiOverviewServe is handleUIOverview's body (S4 extract, verbatim).
func uiOverviewServe(w http.ResponseWriter, r *http.Request) {
	h, ok := uiOpen(w, r)
	if !ok {
		return
	}
	now := time.Now().Unix()

	// Store failures in the five overview reads surface as E-STORE,
	// never as silent zero counts with status 200.
	sectionErrors := []map[string]any{}
	failedSections := map[string]bool{}
	dcs, err := h.ListDatacenters()
	if err != nil {
		uiErrWrite(w, r, "E-STORE", map[string]any{"op": "list datacenters"}, err.Error())
		return
	}
	servers, err := h.ListServers()
	if err != nil {
		uiErrWrite(w, r, "E-STORE", map[string]any{"op": "list servers"}, err.Error())
		return
	}
	agents, err := h.ListAgents()
	if err != nil {
		uiErrWrite(w, r, "E-STORE", map[string]any{"op": "list agents"}, err.Error())
		return
	}
	topos, err := h.ListTopologies()
	if err != nil {
		uiErrWrite(w, r, "E-STORE", map[string]any{"op": "list topologies"}, err.Error())
		return
	}
	tunnels, err := h.ListAllTunnels()
	if err != nil {
		uiErrWrite(w, r, "E-STORE", map[string]any{"op": "list tunnels"}, err.Error())
		return
	}

	dcCounts := map[string]int{"iran": 0, "foreign": 0}
	for _, d := range dcs {
		dcCounts[d.Kind]++
	}
	svCounts := map[string]int{"iran": 0, "foreign": 0}
	for _, s := range servers {
		svCounts[s.Role]++
	}
	agCounts := overviewAgentCounts(agents)
	tpCounts := map[string]int{"total": len(topos), "enabled": 0}
	for _, t := range topos {
		if t.Enabled {
			tpCounts["enabled"]++
		}
	}
	verdicts := uiTunnelVerdicts()
	tuCounts := overviewTunnelCounts(tunnels, verdicts)
	tunnelIDs := make([]int64, 0, len(tunnels))
	for _, t := range tunnels {
		tunnelIDs = append(tunnelIDs, t.ID)
	}

	// Aggregate agent resources (never the panel host — it has no agent).
	type maxEntry struct {
		agent string
		name  string
		value float64
	}
	var res map[string]any
	{
		var n int
		var cpuSum, cpuMaxV, memSum, memPctSum, memMaxV, diskSum, diskPctSum, diskMaxV float64
		var coresSum, loadSum, memTotSum, diskTotSum, maxUp float64
		memMax, diskMax, cpuMax := maxEntry{}, maxEntry{}, maxEntry{}
		for _, a := range agents {
			if a.MemTotalMB == 0 && a.CPUCores == 0 {
				continue // no report yet
			}
			n++
			cpuSum += a.CPUPct
			coresSum += float64(a.CPUCores)
			loadSum += a.Load1
			memTotSum += float64(a.MemTotalMB)
			diskTotSum += a.DiskTotalGB
			if a.UptimeS > int64(maxUp) {
				maxUp = float64(a.UptimeS)
			}
			if a.CPUPct > cpuMaxV {
				cpuMaxV, cpuMax = a.CPUPct, maxEntry{agent: a.ID, name: a.Name, value: a.CPUPct}
			}
			memSum += float64(a.MemUsedMB)
			if a.MemTotalMB > 0 {
				pct := float64(a.MemUsedMB) / float64(a.MemTotalMB) * 100
				memPctSum += pct
				if pct > memMaxV {
					memMaxV, memMax = pct, maxEntry{agent: a.ID, name: a.Name, value: pct}
				}
			}
			diskSum += a.DiskUsedGB
			if a.DiskTotalGB > 0 {
				pct := a.DiskUsedGB / a.DiskTotalGB * 100
				diskPctSum += pct
				if pct > diskMaxV {
					diskMaxV, diskMax = pct, maxEntry{agent: a.ID, name: a.Name, value: pct}
				}
			}
		}
		agentRef := func(m maxEntry) any {
			if m.agent == "" {
				return nil // no agent reported yet: unknown, never a fake zero row
			}
			return map[string]any{"agent": m.agent, "name": m.name, "value": m.value}
		}
		avg := func(sum float64) any {
			if n == 0 {
				return nil
			}
			return sum / float64(n)
		}
		res = map[string]any{
			"agent_count":  n,
			"cpu_pct":      map[string]any{"sum": overviewSumOrNil(n, cpuSum), "avg": avg(cpuSum), "max": agentRef(cpuMax)},
			"mem":          map[string]any{"sum_used_mb": overviewSumOrNil(n, memSum), "sum_total_mb": overviewSumOrNil(n, memTotSum), "avg_pct": avg(memPctSum), "max": agentRef(memMax)},
			"disk":         map[string]any{"sum_used_gb": overviewSumOrNil(n, diskSum), "sum_total_gb": overviewSumOrNil(n, diskTotSum), "avg_pct": avg(diskPctSum), "max": agentRef(diskMax)},
			"cores_total":  overviewSumOrNil(n, coresSum),
			"avg_load1":    avg(loadSum),
			"max_uptime_s": overviewMaxUptimeValue(n, maxUp),
		}
	}

	// Traffic: the WHOLE block is cached at the UI poll cadence (10 s) —
	// every poller shares one computation instead of N concurrent range
	// scans (the phase-12 soak's worst hotspot after write batching).
	uiOverviewMu.Lock()
	if uiOverviewTraffic == nil || overviewTrafficCacheExpired(now, uiOverviewAt) {
		uiOverviewTraffic = h.uiTrafficTotals(tunnelIDs, now)
		uiOverviewTraffic["per_datacenter"] = h.uiDatacenterBlock(now)
		uiOverviewAt = now
	}
	cachedBlock := uiOverviewTraffic
	cacheAge := now - uiOverviewAt
	trafficComputedAt := uiOverviewAt
	uiOverviewMu.Unlock()

	alertsOpen := 0
	if open, _, _ := meshAlertEng.currentAlertsView(); open != nil {
		alertsOpen = len(open)
	}
	cert := map[string]any{"state": "unknown"}
	if tlsHasCert() {
		if exp, _, err := tlsCertExpiry(); err == nil {
			days := int(time.Until(exp).Hours() / 24)
			state := overviewCertState(days)
			cert = map[string]any{
				"expiry":    exp.Format("2006-01-02 15:04:05"),
				"days_left": days,
				"state":     state,
			}
		}
	}

	resp := map[string]any{
		"generated_at": now,
		"cached":       overviewCachedFlag(cacheAge),
		"counts": map[string]any{
			"datacenters": dcCounts,
			"servers":     svCounts,
			"agents":      agCounts,
			"topologies":  tpCounts,
			"tunnels":     tuCounts,
		},
		"resources":             res,
		"host":                  hostStats(),
		"traffic":               overviewTrafficBlock(cachedBlock),
		"alerts":                overviewAlertsBlock(alertsOpen),
		"pending_confirmations": len(profilePendingBy),
		"certificate":           cert,
	}
	overviewContractFields(resp, len(dcs)+len(servers)+len(agents)+len(topos)+len(tunnels), len(sectionErrors))
	resp["errors"] = sectionErrors
	resp["sources"] = overviewSources(now, failedSections, trafficComputedAt)
	resp["connections"] = overviewConnections(now)
	resp["age_ms"] = overviewAgeMs(cacheAge)
	resp["generated_at_rfc3339"] = overviewGeneratedAtRFC3339(now)
	writeJSON(w, resp)
}

// overviewContractFields stamps the shared payload contract pair on
// every overview response state (empty, ready and partial_error
// alike), so a partial failure never drops the contract fields.
func overviewContractFields(resp map[string]any, totalEntities, sectionErrorCount int) {
	resp["contract_version"] = 1
	resp["data_state"] = overviewDataState(totalEntities, sectionErrorCount)
	if sectionErrorCount > 0 {
		// Standard partial_error envelope, same shape as benchmark:
		// top-level error_code/hint from the catalog, per-section
		// detail stays in errors[].
		resp["error_code"] = "E-SYS-01"
		resp["hint"] = errCatalog["E-SYS-01"].Hint
	}
}

// overviewSectionError is one failed overview section in the standard
// error shape: section, catalog code, message, and catalog hint.
func overviewSectionError(section string, err error) map[string]any {
	return map[string]any{
		"section": section,
		"code":    "E-SYS-01",
		"message": err.Error(),
		"hint":    errCatalog["E-SYS-01"].Hint,
	}
}

// overviewDataState is the dashboard skeleton state contract: "empty" when
// nothing exists yet (render the empty state, not zeros as if measured),
// "partial_error" when a section failed (render ready sections plus an
// error state for the failed ones), otherwise "ready". Loading is the
// client state before this response arrives; the API never fabricates
// placeholder data for it.
// overviewCertState classifies certificate days-left: expired
// below 0, expiring_soon under 15 days, else valid.
func overviewCertState(days int) string {
	if days < 0 {
		return "expired"
	}
	if days < 15 {
		return "expiring_soon"
	}
	return "valid"
}

func overviewDataState(totalEntities, sectionErrorCount int) string {
	if sectionErrorCount > 0 {
		return "partial_error"
	}
	if totalEntities == 0 {
		return "empty"
	}
	return "ready"
}

// overviewTrafficWindows names the traffic window boundaries:
// today starts at the UTC day boundary, 7d/30d are rolling spans
// ending now. All windows end at now.
func overviewTrafficWindows(now int64) (todayFrom, weekFrom, monthFrom int64) {

	return now - now%86400, now - 7*86400, now - 30*86400
}

// overviewTrafficBlock assembles the computable traffic windows.
func overviewTrafficBlock(cached map[string]any) map[string]any {
	return map[string]any{
		"today":          cached["today"],
		"7d":             cached["7d"],
		"30d":            cached["30d"],
		"per_datacenter": cached["per_datacenter"],
	}
}

// overviewAlertsBlock is the alerts summary: open count only.
func overviewAlertsBlock(open int) map[string]any {
	return map[string]any{"open": open}
}

// overviewSumOrNil follows the same rule as the resources avg/max
// entries: with no agent report yet a sum is unknown (null), never a
// fake measured zero. agent_count stays a real 0.
func overviewSumOrNil(reportingAgents int, sum float64) any {
	if reportingAgents == 0 {
		return nil
	}
	return sum
}

// overviewTunnelCounts splits tunnels into the honest dashboard states
// (dashboard spec Q3): "disabled" is only Enabled=false, while enabled
// tunnels follow their health verdict — healthy is "up", degraded and
// down stay separate, and an enabled tunnel with no report counts as
// down, never as disabled. total-up therefore equals
// degraded+down+disabled, so clients must not label that remainder
// "Disabled".
// overviewAgentCounts splits agents online/offline with the same
// verdict the agents list uses.
func overviewAgentCounts(agents []store.Agent) map[string]int {
	counts := map[string]int{"online": 0, "offline": 0}
	for _, a := range agents {
		if uiAgentOnline(a) {
			counts["online"]++
		} else {
			counts["offline"]++
		}
	}
	return counts
}

func overviewTunnelCounts(tunnels []store.Tunnel, verdicts map[string]string) map[string]int {
	counts := map[string]int{"total": len(tunnels), "up": 0, "degraded": 0, "down": 0, "disabled": 0}
	for _, t := range tunnels {
		if !t.Enabled {
			counts["disabled"]++
			continue
		}
		switch verdicts[t.TunnelKey] {
		case "healthy":
			counts["up"]++
		case "degraded":
			counts["degraded"]++
		case "down":
			counts["down"]++
		default:
			counts["down"]++ // enabled but no report = not up
		}
	}
	return counts
}

// overviewSources is the dashboard spec Q1 contract: an authoritative
// last-success timestamp per data source, so the UI can label stale
// data honestly (D3/D12 stale style). Store sections read live in this
// handler succeed at `now` or fail (last_success_at null, never a
// fabricated time); host and alerts are also read live here. Traffic
// is the one cached source, so it reports when its block was actually
// computed and its cache age. No staleness threshold is set here —
// the limit comes from QA evidence, not from this payload.
func overviewSources(now int64, failed map[string]bool, trafficComputedAt int64) map[string]any {
	live := func(section string) map[string]any {
		if failed[section] {
			return map[string]any{"ok": false, "last_success_at": nil}
		}
		return map[string]any{
			"ok":                      true,
			"last_success_at":         now,
			"last_success_at_rfc3339": time.Unix(now, 0).UTC().Format(time.RFC3339),
		}
	}
	age := now - trafficComputedAt
	if age < 0 {
		age = 0
	}
	return map[string]any{
		"datacenters": live("datacenters"),
		"servers":     live("servers"),
		"agents":      live("agents"),
		"topologies":  live("topologies"),
		"tunnels":     live("tunnels"),
		"host":        live("host"),
		"alerts":      live("alerts"),
		"traffic": map[string]any{
			"ok":                  true,
			"computed_at":         trafficComputedAt,
			"computed_at_rfc3339": time.Unix(trafficComputedAt, 0).UTC().Format(time.RFC3339),
			"cache_age_seconds":   age,
		},
	}
}

// overviewTrafficCacheExpired is the traffic cache contract: the
// whole block refreshes at the UI poll cadence (uiOverviewCacheTTL,
// 10s); at exactly the TTL the block is expired and recomputed.
func overviewTrafficCacheExpired(now, computedAt int64) bool {
	return now-computedAt >= int64(uiOverviewCacheTTL.Seconds())
}

// overviewCachedFlag is the wire "cached" contract: true only when
// the traffic block is more than 5s old, so a just-computed or
// near-fresh block never claims to be stale cache.
func overviewCachedFlag(cacheAgeSeconds int64) bool {
	return cacheAgeSeconds > 5
}

// overviewMaxUptimeValue: null with no reporting agent.
func overviewMaxUptimeValue(n int, maxUp float64) any {
	if n == 0 {
		return nil
	}
	return int64(maxUp)
}

// overviewGeneratedAtRFC3339 renders the unix generated_at stamp.
func overviewGeneratedAtRFC3339(now int64) string {
	return time.Unix(now, 0).UTC().Format(time.RFC3339)
}

// overviewConnections is the dashboard spec Q2 contract. Definition
// (manager-approved): established TCP (ESTABLISHED) on tunnel service
// ports at sampling time, split Iran/foreign — never all connections
// and never UDP sessions. No agent reports this datum yet (the agent
// protocol carries listening ports only, and the panel host carries
// no tunnels), so counts are null with an honest error instead of a
// fabricated number or the online-agent count under a connections
// label. When agent sampling lands, this block fills with the real
// per-side counts, sampling timestamp, and included ports.
func overviewConnections(now int64) map[string]any {
	side := func() map[string]any {
		return map[string]any{
			"established_tcp": nil,
			"included_ports":  []int{},
			"sampled_at":      nil,
		}
	}
	return map[string]any{
		"definition": "established TCP (ESTABLISHED) on tunnel service ports at sampling time",
		"data_state": "error",
		"error":      "agent connection sampling not reported yet",
		"hint":       "Counts appear once agents report established TCP on tunnel service ports; online agents are not connections.",
		"iran":       side(),
		"foreign":    side(),
	}
}

// overviewAgeMs is the contract section 3.4 age_ms for overview: the
// age of the oldest cached block in the payload (traffic, cached at
// the UI poll cadence). Everything else is read live in the handler,
// so this is the honest payload age, clamped at zero.
func overviewAgeMs(cacheAgeSeconds int64) int64 {
	if cacheAgeSeconds < 0 {
		return 0
	}
	return cacheAgeSeconds * 1000
}
