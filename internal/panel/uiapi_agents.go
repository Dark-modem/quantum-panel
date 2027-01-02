package panel

// uiapi_agents.go — agent list/detail/engines endpoints (Phase 11
// contract §2.3–2.7).

import (
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
	"github.com/Dark-modem/quantum-protocol"
)

// uiAgentResourceViews builds the cpu/mem/disk maps the UI renders — the
// SAME shape at both serving spots (§2.3 rows and the §2.4 detail object),
// so the agents pages' resource columns carry the detail page's semantics:
// a metric stays nil until the agent's heartbeat reported it (mem/disk need
// their totals, cpu needs cores).
func uiAgentResourceViews(ag store.Agent) (cpu, mem, disk any) {
	mem = nil
	if ag.MemTotalMB > 0 {
		mem = map[string]any{"total_mb": ag.MemTotalMB, "used_mb": ag.MemUsedMB}
	}
	disk = nil
	if ag.DiskTotalGB > 0 {
		disk = map[string]any{"total_gb": ag.DiskTotalGB, "used_gb": ag.DiskUsedGB}
	}
	cpu = nil
	if ag.CPUCores > 0 {
		cpu = map[string]any{"cores": ag.CPUCores, "percent": ag.CPUPct, "load1": ag.Load1}
	}
	return cpu, mem, disk
}

// An enrollment records a label, not ownership of a datacenter row. SQLite
// may reuse a deleted ID. Keep the label as provenance but expose no live
// reference unless the row still has the recorded name and role.
func (h uiStoreHandle) onboardDisplayFacts() (map[string]agentOnboardFacts, error) {
	facts, err := agentOnboardSnapshot()
	if err != nil {
		return nil, err
	}
	needed := false
	for _, f := range facts {
		if f.EnrollmentDCID != 0 {
			needed = true
			break
		}
	}
	if !needed {
		return facts, nil
	}
	dcs, err := h.ListDatacenters()
	if err != nil {
		return nil, err
	}
	byID := make(map[int64]store.Datacenter, len(dcs))
	for _, dc := range dcs {
		byID[dc.ID] = dc
	}
	for id, f := range facts {
		dc, ok := byID[f.EnrollmentDCID]
		if !ok || dc.Kind != f.role || !store.SameDisplayName(dc.Name, f.EnrollmentDC) {
			f.EnrollmentDCID = 0
			facts[id] = f
		}
	}
	return facts, nil
}

func handleUIAgentsList(w http.ResponseWriter, r *http.Request) {
	h, ok := uiOpen(w, r)
	if !ok {
		return
	}
	agents, err := h.ListAgents()
	if err != nil {
		uiErrWrite(w, r, "E-STORE", map[string]any{"op": "list agents"}, err.Error())
		return
	}
	// Read public onboarding facts once; do not dump credential records or
	// discover addresses while rendering a page.
	facts, err := h.onboardDisplayFacts()
	if err != nil {
		uiErrWrite(w, r, "E-STORE", nil, "cannot read agent facts")
		return
	}
	// agent -> topology names (via the agent's server membership)
	topoName := map[int64]string{}
	if topos, err := h.ListTopologies(); err == nil {
		for _, tp := range topos {
			topoName[tp.ID] = tp.Name
		}
	}
	serverTopos := map[int64][]int64{}
	seenSrv := map[int64]bool{}
	for _, a := range agents {
		if a.ServerID == 0 || seenSrv[a.ServerID] {
			continue
		}
		seenSrv[a.ServerID] = true
		if ids, err := h.TopologyMemberships(a.ServerID); err == nil {
			serverTopos[a.ServerID] = ids
		}
	}
	out := []map[string]any{}
	for _, a := range agents {
		f := facts[a.ID]
		ref, rerr := h.uiServerRefErr(a.ServerID)
		if rerr != nil {
			uiErrWrite(w, r, "E-STORE", map[string]any{"op": "server ref", "server": a.ServerID}, rerr.Error())
			return
		}
		dcName := f.EnrollmentDC
		var dcID any
		if f.EnrollmentDCID > 0 {
			dcID = f.EnrollmentDCID
		}
		if m, ok := ref.(map[string]any); ok {
			dcName, _ = m["datacenter"].(string)
			dcID = m["datacenter_id"]
		}
		agentTopos := []string{}
		for _, id := range serverTopos[a.ServerID] {
			if nm, ok := topoName[id]; ok {
				agentTopos = append(agentTopos, nm)
			}
		}
		sort.Strings(agentTopos)
		out = append(out, map[string]any{
			"id": a.ID, "name": a.Name, "role": a.Role, "country": a.Country,
			"topologies": agentTopos,
			"status":     uiAgentStatus(a),
			"version":    a.Version, "arch": a.Arch,
			"last_seen": a.LastSeen,
			"server":    ref, "datacenter": dcName, "datacenter_id": dcID, "addresses": f.addresses(), "public_ip_override": nilIfEmpty(a.PublicIPOverride),
			// UI-API-REQUESTS #3 (decided: option b): an UNLINKED agent is
			// invisible in the per-datacenter views by design (bytes need
			// a datacenter to land in); the UI shows the "link this
			// agent" nudge when linked=false.
			"linked": a.ServerID != 0,
		})
	}
	// BACKEND-28: the rows carry the SAME cpu/mem/disk views the §2.4
	// detail serves. Both accepted agents pages render their resource
	// columns from this list; the store rows already hold the heartbeat
	// values, so this enrichment costs no extra queries on the poll.
	for i := range out {
		out[i]["cpu"], out[i]["mem"], out[i]["disk"] = uiAgentResourceViews(agents[i])
	}
	writeJSON(w, map[string]any{"agents": out})
}

func uiAgentStatus(a store.Agent) string {
	if uiAgentOnline(a) {
		return "online"
	}
	return "offline"
}

func (h uiStoreHandle) uiServerRef(serverID int64) any {
	ref, _ := h.uiServerRefErr(serverID)
	return ref
}

// uiServerRefErr is uiServerRef with the store error surfaced: a
// missing server/datacenter row stays a nil ref, any other store
// failure is an error the caller must not render as "no server".
func (h uiStoreHandle) uiServerRefErr(serverID int64) (any, error) {
	if serverID == 0 {
		return nil, nil
	}
	sv, err := h.GetServer(serverID)
	if err != nil {
		if errors.Is(err, store.ErrNotFound) {
			return nil, nil
		}
		return nil, err
	}
	dcName, dcEn := "", ""
	if sv.DatacenterID != 0 {
		dc, err := h.GetDatacenter(sv.DatacenterID)
		if err != nil && !errors.Is(err, store.ErrNotFound) {
			return nil, err
		}
		if err == nil {
			dcName = dc.Name
			dcEn = dc.DatacenterEN // phase 26 §9: English display name (empty = unset)
		}
	}
	var dcID any
	if sv.DatacenterID != 0 {
		dcID = sv.DatacenterID
	}
	return map[string]any{"id": sv.ID, "name": sv.Name, "role": sv.Role, "datacenter_id": dcID,
		"datacenter": dcName, "datacenter_en": dcEn}, nil
}

func handleUIAgentDetail(w http.ResponseWriter, r *http.Request) {
	h, ok := uiOpen(w, r)
	if !ok {
		return
	}
	id := r.PathValue("id")
	ag, err := h.GetAgent(id)
	if err != nil {
		uiDetailGetErr(w, r, err, map[string]any{"agent": id})
		return
	}
	cpu, mem, disk := uiAgentResourceViews(ag)
	effective := ag.PublicIP
	if ag.PublicIPOverride != "" {
		effective = ag.PublicIPOverride
	}
	// A deliberate server link supplies its datacenter; until then display
	// only the enrollment snapshot, which confers no topology membership.
	facts, e := h.onboardDisplayFacts()
	if e != nil {
		uiErrWrite(w, r, "E-STORE", nil, "cannot read agent facts")
		return
	}
	f := facts[id]
	dcName, dcEn := f.EnrollmentDC, ""
	var dcID any
	if f.EnrollmentDCID > 0 {
		dcID = f.EnrollmentDCID
	}
	agRef, rerr := h.uiServerRefErr(ag.ServerID)
	if rerr != nil {
		uiErrWrite(w, r, "E-STORE", map[string]any{"op": "server ref", "server": ag.ServerID}, rerr.Error())
		return
	}
	if ref := agRef; ref != nil {
		if m, ok := ref.(map[string]any); ok {
			dcID = m["datacenter_id"]
			dcName, _ = m["datacenter"].(string)
			dcEn, _ = m["datacenter_en"].(string)
		}
	}

	// Topologies this agent is a member of, via its server.
	topos := h.uiAgentTopologies(h.Store, ag, false)

	// Tunnels terminating on this agent's server (compact rows, live state).
	tunRows := []map[string]any{}
	// serverID -> agent country (the servers table carries no country; the
	// agent enrolled against it does) — feeds the destination flag cell.
	tnCountry := h.uiAgentCountries()
	if ag.ServerID != 0 {
		if allTopos, err := h.ListTopologies(); err == nil {
			verdicts := uiVerdictsFn()
			for _, tp := range allTopos {
				tunnels, terr := h.ListTunnels(tp.ID)
				if terr != nil {
					continue
				}
				pcts := h.uiResolvedPercents(tp.ID, tunnels, verdicts)
				lat := uiLatencyMap()
				now := timeNowUnix()
				for _, tn := range tunnels {
					if tn.LocalServerID != ag.ServerID && tn.RemoteServerID != ag.ServerID {
						continue
					}
					state := uiTunnelVerdict(tn, verdicts)
					usage, _, uerr := h.RangeUsageDetailed([]int64{tn.ID}, now-now%86400, now)
					var todayBytes uint64
					if uerr == nil {
						todayBytes = usage.WireRx + usage.WireTx
					}
					row := map[string]any{
						"tunnel_key": tn.TunnelKey, "engine": tn.Engine, "topology": tp.Name,
						"local": h.uiServerRef(tn.LocalServerID), "remote": h.uiServerRef(tn.RemoteServerID),
						"country": tnCountry[tn.RemoteServerID],
						"state":   state, "latency_ms": lat[tn.TunnelKey],
						"today_bytes": todayBytes,
					}
					// Only connected tunnels carry weight — a dropped tunnel
					// shows «—» and its share flows to the surviving ones.
					if p := pcts[tn.ID]; p > 0 {
						row["weight_pct"] = p
					}
					tunRows = append(tunRows, row)
				}
			}
		}
	}

	// Recent per-tunnel errors on this agent's tunnels (translated).
	recent := []map[string]any{}
	if ag.ServerID != 0 {
		tunnels, _ := h.TunnelsForServer(ag.ServerID)
		for _, t := range tunnels {
			events, _ := h.TunnelEvents(t.ID, 20)
			for _, ev := range events {
				if ev.Kind != "error" {
					continue
				}
				code := ev.Code
				if c := classifyAgentError(ev.Text); c != "" {
					code = c
				}
				recent = append(recent, map[string]any{"at": ev.At, "code": code, "text": ev.Text})
			}
			if len(recent) >= 10 {
				break
			}
		}
	}

	// The map-card sparkline's data: this agent's last 24 hourly traffic
	// totals (dl+ul) from the traffic_hourly rollup, dense across the window.
	traffic24 := []int64{}
	{
		nowHour := time.Now().Unix() / 3600
		lo := nowHour - 24
		trows, terr := h.Store.DB().Query(`SELECT hour, SUM(MAX(last_rx - first_rx, 0)) + SUM(MAX(last_tx - first_tx, 0))
			FROM traffic_hourly WHERE agent_id = ? AND hour >= ? AND hour < ? GROUP BY hour`, ag.ID, lo, nowHour)
		if terr == nil {
			byHour := map[int64]int64{}
			for trows.Next() {
				var hour, v int64
				if trows.Scan(&hour, &v) == nil {
					byHour[hour] = v
				}
			}
			trows.Close()
			for hh := lo; hh < nowHour; hh++ {
				traffic24 = append(traffic24, byHour[hh])
			}
		}
	}

	writeJSON(w, map[string]any{
		"agent": map[string]any{
			"id": ag.ID, "name": ag.Name, "role": ag.Role, "country": ag.Country,
			"linked":  ag.ServerID != 0,
			"status":  uiAgentStatus(ag),
			"version": ag.Version, "arch": ag.Arch, "os": ag.OS,
			"hostname":           ag.Hostname,
			"last_seen":          ag.LastSeen,
			"applied_revision":   ag.AppliedRevision,
			"public_ip":          ag.PublicIP,
			"public_ip_override": nilIfEmpty(ag.PublicIPOverride),
			"addresses":          f.addresses(), "datacenter_id": dcID, "enrollment_datacenter": nilIfEmpty(f.EnrollmentDC), "server": agRef,
			"effective_public_ip": effective,
			"cpu":                 cpu, "mem": mem, "disk": disk,
			"uptime_s": ag.UptimeS, "virt": nilIfEmpty(ag.Virt),
			"datacenter": dcName, "datacenter_en": dcEn, "cpu_model": nilIfEmpty(ag.CPUModel),
		},
		"topologies":    topos,
		"tunnels":       tunRows,
		"engines":       h.uiEngineList(ag, h.uiCatalogOf(ag.ID), h.uiCatalogSchemas(ag.ID)),
		"recent_errors": recent,
		"traffic24":     traffic24,
	})
}

// uiAgentTopologies lists the topologies the agent's server belongs to.
// withTunnels adds the per-topology tunnel rows (the detail view).
func (h uiStoreHandle) uiAgentTopologies(s *store.Store, ag store.Agent, withTunnels bool) []map[string]any {
	out := []map[string]any{}
	if ag.ServerID == 0 {
		return out
	}
	members, err := h.TopologyMemberships(ag.ServerID)
	if err != nil || len(members) == 0 {
		return out
	}
	verdicts := uiVerdictsFn()
	lat := uiLatencyMap()
	now := timeNowUnix()
	// serverID → agent country (the servers table carries no country; the
	// agent enrolled against it does). Feeds the per-side diagram summary.
	agentCountry := h.uiAgentCountries()
	for _, topoID := range members {
		topo, err := h.GetTopology(topoID)
		if err != nil {
			continue
		}
		memberServers, _ := h.TopologyMembers(topoID)
		// Per-side summary: distinct servers on the agent's side vs the
		// peers' side, and the country representing each side (the client
		// renders the flag; iran sides are always ir).
		myServers, peerServers := 0, 0
		peerRole, peerCountry := "", ""
		for _, sid := range memberServers {
			sv, serr := h.GetServer(sid)
			if serr != nil {
				continue
			}
			if sv.Role == ag.Role {
				myServers++
				continue
			}
			peerServers++
			if peerRole == "" {
				peerRole = sv.Role
			}
			if peerCountry == "" && agentCountry[sid] != "" {
				peerCountry = agentCountry[sid]
			}
		}
		if peerRole == "" {
			if ag.Role == "iran" {
				peerRole = "foreign"
			} else {
				peerRole = "iran"
			}
		}
		if peerRole == "iran" && peerCountry == "" {
			peerCountry = "ir"
		}
		myCountry := ag.Country
		if ag.Role == "iran" {
			myCountry = "ir"
		}
		peers := []map[string]any{}
		tunnelCount := 0
		for _, sid := range memberServers {
			if sid == ag.ServerID {
				continue
			}
			if ref := h.uiServerRef(sid); ref != nil {
				peers = append(peers, ref.(map[string]any))
			}
		}
		entry := map[string]any{
			"id": topo.ID, "name": topo.Name, "my_role": ag.Role,
			"my_server": h.uiServerRef(ag.ServerID),
			"peers":     peers, "enabled": topo.Enabled,
			"members":   len(memberServers),
			"my_side":   map[string]any{"role": ag.Role, "servers": myServers, "country": myCountry},
			"peer_side": map[string]any{"role": peerRole, "servers": peerServers, "country": peerCountry},
		}
		if withTunnels {
			tunnels, _ := h.ListTunnels(topoID)
			rows := []map[string]any{}
			pcts := h.uiResolvedPercents(topoID, tunnels, verdicts)
			for _, t := range tunnels {
				if t.LocalServerID != ag.ServerID && t.RemoteServerID != ag.ServerID {
					continue
				}
				tunnelCount++
				rows = append(rows, h.uiTunnelRow(s, topo, t, verdicts, now, pcts, lat))
			}
			entry["tunnel_count"] = tunnelCount
			entry["tunnels"] = rows
		} else {
			tunnels, _ := h.ListTunnels(topoID)
			for _, t := range tunnels {
				if t.LocalServerID == ag.ServerID || t.RemoteServerID == ag.ServerID {
					tunnelCount++
				}
			}
			entry["tunnel_count"] = tunnelCount
		}
		out = append(out, entry)
	}
	sort.Slice(out, func(i, j int) bool { return out[i]["name"].(string) < out[j]["name"].(string) })
	return out
}

func handleUIAgentTopologies(w http.ResponseWriter, r *http.Request) {
	h, ok := uiOpen(w, r)
	if !ok {
		return
	}
	ag, err := h.GetAgent(r.PathValue("id"))
	if err != nil {
		uiDetailGetErr(w, r, err, map[string]any{"agent": r.PathValue("id")})
		return
	}
	writeJSON(w, map[string]any{
		"agent_id":   ag.ID,
		"topologies": h.uiAgentTopologies(h.Store, ag, true),
	})
}

func handleUIAgentEngines(w http.ResponseWriter, r *http.Request) {
	h, ok := uiOpen(w, r)
	if !ok {
		return
	}
	ag, err := h.GetAgent(r.PathValue("id"))
	if err != nil {
		uiDetailGetErr(w, r, err, map[string]any{"agent": r.PathValue("id")})
		return
	}
	list := h.uiEngineList(ag, h.uiCatalogOf(ag.ID), h.uiCatalogSchemas(ag.ID))
	// Enrich with artifact availability + can_enable/block_reason.
	artifacts, _ := h.ListEngineArtifacts()
	arch := ag.Arch
	if arch == "" {
		arch = "amd64" // the panel build default; honest when unreported
	}
	for _, e := range list {
		engine := e["engine"].(string)
		e["artifact"] = nil
		if e["can_enable"] == false {
			continue
		} // shared with the detail view
		e["can_enable"] = true
		e["block_reason"] = nil
		if !uiArtifactEngines[engine] {
			continue // kernel tooling / distro packages / lab engines need no artifact
		}
		for _, a := range artifacts {
			if a.Engine == engine && a.Goarch == arch {
				e["artifact"] = map[string]any{
					"version": a.Version, "sha256": a.SHA256, "uploaded_at": a.UploadedAt,
				}
				break
			}
		}
		if e["artifact"] == nil && !e["desired_enabled"].(bool) {
			e["can_enable"] = false
			e["block_reason"] = "no signed artifact for arch " + arch
		}
	}
	writeJSON(w, map[string]any{"agent_id": ag.ID, "arch": arch, "engines": list})
}

// handleUIEngineEnable / handleUIEngineDisable implement the
// enable-before-use flow (requirement 5): desired flag + immediate
// compile+push; enable validates the artifact for the agent's arch
// (non-kernel engines), disable refuses while enabled tunnels exist.
//
// Phase 31 (contract §2.6, UI-API-REQUESTS §10.4): enable of an ALREADY
// desired-enabled artifact engine is the Update re-POST. An engine with
// tunnels upgrades through the compile-time version stamp (the restart
// re-resolves the manifest); an IDLE installed engine has nothing to
// restart, so a stale one re-syncs through a disable→enable cycle — the
// agent uninstalls the idle engine and reinstalls from the latest
// artifact. The cycle never runs while enabled tunnels exist and is
// skipped honestly when the agent is offline or versions are unknown.
func handleUIEngineEnable(w http.ResponseWriter, r *http.Request) {
	h, ok := uiOpen(w, r)
	if !ok {
		return
	}
	agentID, engine := r.PathValue("id"), r.PathValue("engine")
	ag, err := h.GetAgent(agentID)
	if err != nil {
		uiDetailGetErr(w, r, err, map[string]any{"agent": agentID})
		return
	}
	if q := r.URL.Query(); q.Has("recover") {
		if q.Get("recover") != "orphan" || len(q["recover"]) != 1 {
			uiErrWrite(w, r, "E-VALIDATION", nil, "unknown recovery action")
			return
		}
		j, changed, err := h.RecoverOrphanInstall(agentID, engine)
		if err != nil {
			uiErrWrite(w, r, "E-STORE", nil, meshSafeDetail(err))
			return
		}
		if !changed {
			uiErrWrite(w, r, "E-TOPOLOGY-DC-CONFLICT", map[string]any{"agent": agentID, "engine": engine}, "")
			return
		}
		meshAudit(meshActor(r), "engine.install.recover", fmt.Sprintf(`{"agent":%q,"engine":%q}`, agentID, engine))
		uiEngineInstallNote(agentID, engine, "failed", j.Percent, j.Note)
		writeJSON(w, map[string]any{"status": "local_tracker_recovered", "agent": agentID, "engine": engine, "remote_state": "unknown", "pushed": false})
		return
	}
	if !knownEngineName(h.Store, agentID, engine) {
		uiErrWrite(w, r, "E-ENGINE-UNKNOWN", map[string]any{"engine": engine, "agent": agentID}, "")
		return
	}
	// Joining an active install must not dispatch or turn a transient gate
	// failure into a terminal result for the request already on the wire.
	job, _, err := h.EngineInstallJob(agentID, engine)
	if err != nil {
		uiErrWrite(w, r, "E-STORE", map[string]any{"op": "read install"}, err.Error())
		return
	}
	if job.State == "running" {
		state, e := h.AgentV2(agentID)
		if e != nil {
			uiErrWrite(w, r, "E-STORE", nil, meshSafeDetail(e))
			return
		}
		var d protocol.DesiredV2
		proven := false
		if json.Unmarshal([]byte(currentDesiredV2(state)), &d) == nil && d.Revision != "" {
			for _, spec := range d.Engines {
				if spec.ID == engine && spec.Enabled {
					proven = true
					break
				}
			}
		}
		if !proven {
			writeAPIError(w, r, "E-IN-05", "Running tracker has no matching desired document. Review before requesting local orphan recovery (?recover=orphan).")
			return
		}
		writeJSON(w, map[string]any{"status": "ok", "engine": engine, "desired": true, "agent": agentID, "push": installAlreadyRunning(agentID)})
		return
	}
	// Only an actual installed report qualifies for legacy maintenance;
	// a desired flag or hello catalog alone is not an installation.
	if engine != newManagedCore && !uiEngineInstalled(h.Store, agentID, engine) {
		requireNewManagedCore(w, r, engine)
		return
	}
	if uiArtifactEngines[engine] {
		arch := agentArchForArtifacts(ag)
		artifacts, _ := h.ListEngineArtifacts()
		found := false
		for _, a := range artifacts {
			if a.Engine == engine && a.Goarch == arch {
				found = true
				break
			}
		}
		if !found {
			uiErrWrite(w, r, "E-ENGINE-NO-ARTIFACT",
				map[string]any{"engine": engine, "agent": agentID, "arch": arch}, "")
			return
		}
	}
	if !uiEngineInstalled(h.Store, agentID, engine) {
		if !requireNewManagedCore(w, r, engine) {
			return
		}
		push, err := compileAndPush(h.Store, agentID, true, engine)
		if err != nil {
			uiErrWrite(w, r, "E-STORE", map[string]any{"op": "queue engine install"}, err.Error())
			return
		}
		if push["pushed"] != true && push["queued"] != true && push["already_running"] != true {
			reason, _ := push["skip"].(string)
			uiErrWrite(w, r, "E-VALIDATION", map[string]any{"agent": agentID, "engine": engine}, reason)
			return
		}
		writeJSON(w, map[string]any{"status": "ok", "engine": engine, "desired": true, "agent": agentID, "push": push})
		return
	}
	var push map[string]any
	update := ""
	cycled := false
	if desired, _ := h.AgentEngineDesired(agentID, engine); desired && uiArtifactEngines[engine] {
		latest := latestArtifactVersionFor(h.Store, engine, agentArchForArtifacts(ag))
		if latest != "" && !uiEngineHasEnabledTunnel(h.Store, ag, engine) &&
			uiEngineStaleInstalled(h.Store, agentID, engine, latest) {
			// The cycle needs a LIVE v2 session: both pushes must actually
			// reach the agent (a durable pending is not enough — the disable
			// document would be overwritten by the enable one before hello).
			if uiEngineLiveV2Session(agentID) >= protocol.ProtoVersionV2 {
				if err := h.SetAgentEngineDesired(agentID, engine, false); err != nil {
					uiErrWrite(w, r, "E-STORE", map[string]any{"op": "engine enable"}, err.Error())
					return
				}
				pre := uiPushAgent(w, r, h.Store, agentID)
				if pushed, _ := pre["pushed"].(bool); pushed && pre["error"] == nil {
					if err := h.SetAgentEngineDesired(agentID, engine, true); err != nil {
						// Revert: the operator asked for ENABLED — the store
						// must not keep the engine disabled after a failure.
						_ = h.SetAgentEngineDesired(agentID, engine, true)
						_ = uiPushAgent(w, r, h.Store, agentID)
						uiErrWrite(w, r, "E-STORE", map[string]any{"op": "engine enable"}, err.Error())
						return
					}
					push = uiPushAgent(w, r, h.Store, agentID)
					update = "cycled"
					cycled = true
				}
			}
			if !cycled {
				// Offline, tunnel-less compile skip, or a session that died
				// mid-cycle: restore the desired-enabled flag (the flow below
				// recompiles and queues the ENABLED document — overwriting any
				// half-delivered disable) and say the update did not run.
				_ = h.SetAgentEngineDesired(agentID, engine, true)
				update = "skipped"
			}
		}
	}
	if !cycled {
		if err := h.SetAgentEngineDesired(agentID, engine, true); err != nil {
			uiErrWrite(w, r, "E-STORE", map[string]any{"op": "engine enable"}, err.Error())
			return
		}
		push = uiPushAgent(w, r, h.Store, agentID)
	}
	if push["error"] != nil {
		return
	} // uiPushAgent already wrote the error
	resp := map[string]any{
		"status": "ok", "engine": engine, "desired": true, "agent": agentID, "push": push,
	}
	if update != "" {
		resp["update"] = update
	}
	writeJSON(w, resp)
}

// uiEngineLiveV2Session reports the live agent session's negotiated
// protocol version (0 = no session). Package var: tests stub it.
var uiEngineLiveV2Session = agentHubSessionVersion

// uiEngineHasEnabledTunnel: does the agent have enabled tunnels of the
// engine? Unknown (store error) counts as YES — the update cycle must
// never risk stopping live tunnels.
func uiEngineHasEnabledTunnel(s *store.Store, ag store.Agent, engine string) bool {
	if ag.ServerID == 0 {
		return false
	}
	tunnels, err := s.TunnelsForServer(ag.ServerID)
	if err != nil {
		return true
	}
	for _, t := range tunnels {
		if t.Enabled && t.Engine == engine {
			return true
		}
	}
	return false
}

// uiEngineStaleInstalled: the agent's last report says the engine is
// installed with a version that differs from the latest artifact for its
// arch. Unknown/empty reported versions never count as stale (no churn
// without evidence).
func uiEngineStaleInstalled(s *store.Store, agentID, engine, latest string) bool {
	rows, err := s.AgentEngines(agentID)
	if err != nil {
		return false
	}
	for _, e := range rows {
		if e.Engine == engine {
			return e.Installed && e.Version != "" && e.Version != latest
		}
	}
	return false
}

func handleUIEngineDisable(w http.ResponseWriter, r *http.Request) {
	h, ok := uiOpen(w, r)
	if !ok {
		return
	}
	agentID, engine := r.PathValue("id"), r.PathValue("engine")
	ag, err := h.GetAgent(agentID)
	if err != nil {
		uiDetailGetErr(w, r, err, map[string]any{"agent": agentID})
		return
	}
	_ = ag
	// Refuse while enabled tunnels of this engine exist on this agent.
	if ag.ServerID != 0 {
		tunnels, err := h.TunnelsForServer(ag.ServerID)
		if err != nil {
			uiErrWrite(w, r, "E-STORE", nil, "cannot verify tunnel dependencies")
			return
		}
		var blocking []string
		for _, t := range tunnels {
			if t.Enabled && t.Engine == engine {
				blocking = append(blocking, t.TunnelKey)
			}
		}
		if len(blocking) > 0 {
			uiErrWrite(w, r, "E-VALIDATION",
				map[string]any{"agent": agentID, "engine": engine, "tunnels": blocking, "field": "tunnels"},
				"disable the engine's tunnels first")
			return
		}
	}
	if err := h.SetAgentEngineDesired(agentID, engine, false); err != nil {
		if errors.Is(err, store.ErrRelationship) {
			uiErrWrite(w, r, "E-TOPOLOGY-DC-CONFLICT", map[string]any{"agent": agentID, "engine": engine}, meshSafeDetail(err))
			return
		}
		uiErrWrite(w, r, "E-STORE", map[string]any{"op": "engine disable"}, err.Error())
		return
	}
	// A forced push: the flag may already be off (an engine installed by an
	// earlier run or by hand), so the document would look unchanged and the
	// agent would never run the pass that deletes it.
	push := uiPushAgentForce(w, r, h.Store, agentID)
	if push["error"] != nil {
		return
	}
	writeJSON(w, map[string]any{
		"status": "ok", "engine": engine, "desired": false, "agent": agentID, "push": push,
	})
}

// uiPushAgentForce is uiPushAgent but publishes even when the document did
// not change (see compileAndPushAgentForce).
func uiPushAgentForce(w http.ResponseWriter, r *http.Request, st *store.Store, agentID string) map[string]any {
	res, err := compileAndPushAgentForce(st, agentID)
	if err != nil {
		uiErrWrite(w, r, "E-AGENT-OFFLINE", map[string]any{"agent": agentID}, err.Error())
		return map[string]any{"pushed": false, "error": err.Error()}
	}
	return res
}

// uiPushAgent recompiles + pushes the agent's desired state; the result
// is the compileAndPushAgent map (pushed=false = queued for the next
// connect — enabling while offline is allowed and queued).
func uiPushAgent(w http.ResponseWriter, r *http.Request, st *store.Store, agentID string) map[string]any {
	res, err := compileAndPushAgent(st, agentID)
	if err != nil {
		uiErrWrite(w, r, "E-AGENT-OFFLINE", map[string]any{"agent": agentID}, err.Error())
		return map[string]any{"pushed": false, "error": err.Error()}
	}
	return res
}

// knownEngineName: the engine is known from the panel's own set
// (uiKnownEngines — the same list the engines grid renders install rows
// from), from the agent's hello catalog, or from its stored rows.
// The catalog check is what admits the cores engines the panel list
// has never carried (ctunnel): the Cores page offers Install for every
// engine the agent itself reported, so enable must accept the same set
// the list shows — a shorter hand list here rejected ctunnel with
// E-ENGINE-UNKNOWN after the grid had offered it.
func knownEngineName(s *store.Store, agentID, engine string) bool {
	for _, known := range uiKnownEngines {
		if known == engine {
			return true
		}
	}
	h := uiStoreHandle{s}
	for _, entry := range h.uiCatalogEntries(agentID) {
		if entry.ID == engine {
			return true
		}
	}
	rows, _ := s.AgentEngines(agentID)
	for _, row := range rows {
		if row.Engine == engine {
			return true
		}
	}
	return false
}

// handleUIAgentPublicIP sets/clears the manual public-IP override.
func handleUIAgentPublicIP(w http.ResponseWriter, r *http.Request) {
	h, ok := uiOpen(w, r)
	if !ok {
		return
	}
	agentID := r.PathValue("id")
	ag, err := h.GetAgent(agentID)
	if err != nil {
		uiDetailGetErr(w, r, err, map[string]any{"agent": agentID})
		return
	}
	var body struct {
		PublicIP *string `json:"public_ip"`
	}
	if err = json.NewDecoder(http.MaxBytesReader(w, r.Body, 4<<10)).Decode(&body); err != nil || body.PublicIP == nil {
		uiErrWrite(w, r, "E-VALIDATION", map[string]any{"field": "public_ip"}, "provide a literal address or an explicit empty string")
		return
	}
	raw := strings.TrimSpace(*body.PublicIP)
	ip := store.CanonicalAgentAddress(raw)
	if raw != "" && ip == "" {
		uiErrWrite(w, r, "E-VALIDATION", map[string]any{"field": "public_ip"}, "not a usable IPv4 or IPv6 literal")
		return
	}
	if err = editRegisteredAgent(h.Store, agentID, agentEditOverride, ip); err != nil {
		uiAgentChangeError(w, r, agentID, err)
		return
	}
	effective := ag.PublicIP
	if ip != "" {
		effective = ip
	}
	meshAudit(meshActor(r), "mesh.agent.public_ip", fmt.Sprintf(`{"agent":%q}`, agentID))
	writeJSON(w, map[string]any{"status": "ok", "ok": true, "agent": agentID, "public_ip_override": ip, "effective_public_ip": effective})
}

func timeNowUnix() int64 { return time.Now().Unix() }

func atoiDefault(s string, d int64) int64 {
	v, err := strconv.ParseInt(s, 10, 64)
	if err != nil {
		return d
	}
	return v
}

// handleUIAgentRename renames an agent (registry + store mirror).
func handleUIAgentRename(w http.ResponseWriter, r *http.Request) {
	h, ok := uiOpen(w, r)
	if !ok {
		return
	}
	id := r.PathValue("id")
	var body struct {
		Name string `json:"name"`
	}
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4<<10)).Decode(&body); err != nil {
		uiErrWrite(w, r, "E-IN-04", map[string]any{"agent": id}, "bad body")
		return
	}
	name := agentValidText(body.Name, 120)
	if name == "" {
		uiErrWrite(w, r, "E-IN-04", map[string]any{"agent": id}, "name required")
		return
	}
	name = strings.Join(strings.Fields(name), " ")
	if err := editRegisteredAgent(h.Store, id, agentEditName, name); err != nil {
		uiAgentChangeError(w, r, id, err)
		return
	}
	writeJSON(w, map[string]any{"ok": true, "name": name})
}

// Decommission is not local record deletion. No frozen agent supports a
// verified post-cleanup receipt. Never dispatch a command or retire identity.
func handleUIAgentDelete(w http.ResponseWriter, r *http.Request) {
	h, ok := uiOpen(w, r)
	if !ok {
		return
	}
	id := r.PathValue("id")
	facts, err := agentOnboardSnapshot()
	if err != nil {
		uiErrWrite(w, r, "E-STORE", nil, "cannot verify enrolled identity")
		return
	}
	if _, ok := facts[id]; !ok {
		uiErrWrite(w, r, "E-NOTFOUND", map[string]any{"agent": id}, "")
		return
	}
	if err := h.AgentDecommissionPreflight(id); err != nil {
		uiAgentChangeError(w, r, id, err)
		return
	}
	uiErrWrite(w, r, "E-DECOMMISSION-UNAVAILABLE", map[string]any{"agent": id, "op": "decommission"}, "")
}

func uiAgentChangeError(w http.ResponseWriter, r *http.Request, id string, err error) {
	if errors.Is(err, store.ErrNameConflict) || errors.Is(err, store.ErrRelationship) {
		uiErrWrite(w, r, "E-TOPOLOGY-DC-CONFLICT", map[string]any{"agent": id}, meshSafeDetail(err))
		return
	}
	code := "E-STORE"
	if errors.Is(err, agentErrUnknownAgent) || errors.Is(err, store.ErrNotFound) {
		code = "E-NOTFOUND"
	}
	uiErrWrite(w, r, code, map[string]any{"agent": id}, meshSafeDetail(err))
}
