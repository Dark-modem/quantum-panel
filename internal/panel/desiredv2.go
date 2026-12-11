package panel

// desiredv2.go — the desired-state compiler. Per agent it builds a
// protocol.DesiredV2 (engines, tunnels, balancing policy from the weight
// policies, hardening ref) from the store, fences it with a fresh
// revision, and delivers it over the agent WebSocket (v2 sessions only;
// v1 agents keep the frozen v1 matrix flow).
//
// Minimal revisions: identical content to the last ACKED document needs
// no push unless a different revision is pending. The pending document may
// already be on the agent, so reverting still needs a new revision.

import (
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"math"
	"net/http"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
	"github.com/Dark-modem/quantum-protocol"
)

// meshDefaultHealth / meshDefaultFailover are the balancing defaults agents
// enforce locally when a topology sets none (the panel only sets POLICY —
// enforcement, health checks and failover happen on the agent, even when
// this panel is dead).
func meshDefaultHealth() protocol.HealthCheckParams {
	return protocol.HealthCheckParams{IntervalS: 10, TimeoutMS: 2000, Probe: "engine", ConsecutiveDown: 3, ConsecutiveUp: 2}
}

func meshDefaultFailover() protocol.FailoverRules {
	return protocol.FailoverRules{SwitchBackS: 300, MaxLossPct: 20}
}

// compileDesiredV2 builds the DesiredV2 for one agent + its warnings.
// A non-empty skip means there is no safe document to deliver.
func compileDesiredV2(s *store.Store, ag store.Agent) (*protocol.DesiredV2, string, []string, error) {
	return compileDesiredV2WithState(s, ag, nil, "")
}

func compileDesiredV2WithState(s *store.Store, ag store.Agent, state *store.AgentV2State, install string) (*protocol.DesiredV2, string, []string, error) {
	server, specs, engineUsed, topoSeen, warnings, skip, err := compileDesiredTunnelSpecs(s, ag)
	if err != nil || skip != "" {
		return nil, skip, warnings, err
	}
	if state == nil {
		v, err := s.AgentV2(ag.ID)
		if err != nil {
			return nil, "", nil, fmt.Errorf("agent v2 state: %w", err)
		}
		state = &v
	}
	if install == "" && len(specs) == 0 && !desiredV2ForServer(currentDesiredV2(*state), server) {
		return nil, "no enabled tunnels reference this server yet", tunnellessWarnings(s, server, warnings), nil
	}
	// Compile the requested flag without writing it first: only the winning
	// install transaction will persist it and this exact document together.
	if install != "" {
		engineUsed[install] = true
	}
	engines, err := compileDesiredEngines(s, ag, specs, engineUsed, state.EngineCatalog)
	if err != nil {
		return nil, "", nil, err
	}
	bal, forwards, targetGroups, err := compileDesiredBalancing(s, server, specs, topoSeen)
	if err != nil {
		return nil, "", warnings, err
	}
	desired := &protocol.DesiredV2{
		Engines: engines, Tunnels: specs, Balancing: &bal,
		TargetGroups: targetGroups, Forwards: forwards,
	}
	warnings = stampDesiredSelf(server, specs, desired, warnings)
	return desired, "", warnings, nil
}

// A pending revision may already be on the wire, even when applied_v2
// still shows the old configuration (or the agent hasn't completed hello).
func currentDesiredV2(state store.AgentV2State) string {
	if state.DesiredV2 != "" {
		return state.DesiredV2
	}
	return state.AppliedV2
}

// An authoritative empty set retires previous workloads. Without a
// document scoped to this link, an unwired or relinked server is only a skip.
func desiredV2ForServer(doc string, server store.Server) bool {
	var prior protocol.DesiredV2
	return doc != "" && json.Unmarshal([]byte(doc), &prior) == nil &&
		strings.TrimSpace(prior.Revision) != "" && strings.TrimSpace(server.Name) != "" &&
		prior.IsSelfServer(server.Name) && (prior.Self.Role == "" || prior.Self.Role == server.Role)
}

// compileDesiredTunnelSpecs resolves the linked server and compiles all
// enabled tunnels. A disabled tunnel or topology is an intentional omission;
// incomplete wiring isn't: pushing a partial set would stop omitted tunnels.
func compileDesiredTunnelSpecs(s *store.Store, ag store.Agent) (server store.Server, specs []protocol.TunnelSpec, engineUsed map[string]bool, topoSeen map[int64]bool, warnings []string, skip string, err error) {
	if ag.ServerID == 0 {
		return server, nil, nil, nil, nil, "agent not linked to a configured server (link it first)", nil
	}
	server, err = s.GetServer(ag.ServerID)
	if err != nil {
		return store.Server{}, nil, nil, nil, nil, "", fmt.Errorf("linked server: %v", err)
	}
	tunnels, err := s.TunnelsForServer(server.ID)
	if err != nil {
		return store.Server{}, nil, nil, nil, nil, "", err
	}
	engineUsed = map[string]bool{}
	topoSeen = map[int64]bool{}
	incomplete := false
	for _, t := range tunnels {
		if !t.Enabled {
			continue
		}
		topo, err := s.GetTopology(t.TopologyID)
		if err != nil {
			warnings = append(warnings, fmt.Sprintf("tunnel %s: topology %d unreadable (%v)", t.TunnelKey, t.TopologyID, err))
			incomplete = true
			continue
		}
		if !topo.Enabled {
			continue
		}
		if strings.TrimSpace(t.Engine) == "" {
			warnings = append(warnings, fmt.Sprintf("tunnel %s has no engine assigned", t.TunnelKey))
			incomplete = true
			continue
		}
		local, remote := server.Name, server.Name
		peerID := t.RemoteServerID
		if t.LocalServerID != server.ID {
			peerID = t.LocalServerID
		}
		if peerID != server.ID {
			peer, err := s.GetServer(peerID)
			if err != nil {
				warnings = append(warnings, fmt.Sprintf("tunnel %s: peer server %d unreadable (%v)", t.TunnelKey, peerID, err))
				incomplete = true
				continue
			}
			if strings.TrimSpace(peer.Name) == "" {
				warnings = append(warnings, fmt.Sprintf("tunnel %s: peer server %d has no name", t.TunnelKey, peerID))
				incomplete = true
				continue
			}
			if t.LocalServerID == server.ID {
				remote = peer.Name
			} else {
				local = peer.Name
			}
		}
		params := json.RawMessage(t.EngineParams)
		if t.Engine == "frp" {
			params, err = normalizeLegacyFRPParams(t.TunnelKey, params)
			if err != nil {
				return store.Server{}, nil, nil, nil, nil, "", err
			}
		}
		if t.Engine == "matrix" {
			params, err = normalizeMatrixInstanceParam(t.TunnelKey, params)
			if err != nil {
				return store.Server{}, nil, nil, nil, nil, "", err
			}
		}
		specs = append(specs, protocol.TunnelSpec{
			ID:           t.TunnelKey,
			TopologyID:   topo.Name,
			LocalServer:  local,
			RemoteServer: remote,
			Engine:       t.Engine,
			EngineParams: params,
			Enabled:      true,
		})
		engineUsed[t.Engine] = true
		topoSeen[topo.ID] = true
	}
	if incomplete {
		if len(specs) == 0 {
			warnings = tunnellessWarnings(s, server, warnings)
		}
		return server, nil, nil, nil, warnings, "desired tunnel configuration is incomplete; no changes sent", nil
	}
	return server, specs, engineUsed, topoSeen, warnings, "", nil
}

// compileDesiredEngines stamps the artifact engines' tunnel params and
// builds the desired engine list, including explicitly enabled idle engines.
func compileDesiredEngines(s *store.Store, ag store.Agent, specs []protocol.TunnelSpec, engineUsed map[string]bool, catalogJSON string) (engines []protocol.EngineSpec, err error) {
	// Phase 31 (contract §2.6, UI-API-REQUESTS §10.4): stamp the artifact
	// engines' tunnel params with the LATEST artifact version for this
	// agent's arch. A newly uploaded artifact then changes the desired
	// document → the push reaches the agent → the tunnels restart (artifact
	// engines never live-reload) → the restart re-resolves the signed
	// manifest and downloads the new version. Stored engine_params are
	// never modified; the stamp is derived per compile.
	if err := stampArtifactVersions(s, specs, agentArchForArtifacts(ag)); err != nil {
		return nil, err
	}

	// Engines (Phase 11): a tunnel's engine is always enabled; the
	// per-agent DESIRED flags (the enable/disable endpoints) also enable
	// engines with no tunnels yet. NO engine is on by default — matrix
	// is only enabled after the operator enables it on that agent (the
	// legacy rowless state installs whatever the stored flag says, and a
	// rowless engine is off unless tunnels already use it).
	// Catalog engines nobody desires stay disabled (idle engines consume
	// zero resources).
	engEnabled := map[string]bool{}
	for e := range engineUsed {
		engEnabled[e] = true
	}
	rows, err := s.AgentEngines(ag.ID)
	if err != nil {
		return nil, fmt.Errorf("agent engine flags: %w", err)
	}
	for _, row := range rows {
		if row.Desired || !engineUsed[row.Engine] {
			engEnabled[row.Engine] = row.Desired
		}
	}
	for e, on := range engEnabled {
		engines = append(engines, protocol.EngineSpec{ID: e, Enabled: on})
	}
	if strings.TrimSpace(catalogJSON) != "" {
		var catalog []struct {
			ID string `json:"id"`
		}
		if err := json.Unmarshal([]byte(catalogJSON), &catalog); err != nil {
			return nil, fmt.Errorf("engine catalog: %v", err)
		}
		for _, c := range catalog {
			if c.ID != "" && !engEnabled[c.ID] {
				engines = append(engines, protocol.EngineSpec{ID: c.ID, Enabled: false})
			}
		}
	}
	sort.Slice(engines, func(i, j int) bool { return engines[i].ID < engines[j].ID })
	sort.Slice(specs, func(i, j int) bool { return specs[i].ID < specs[j].ID })
	return engines, nil
}

// compileDesiredBalancing resolves policy and forwards only for the
// topologies this agent tunnels for. A failed read is not an absent rule.
func compileDesiredBalancing(s *store.Store, server store.Server, specs []protocol.TunnelSpec, topoSeen map[int64]bool) (bal protocol.BalancingPolicy, forwards []protocol.ForwardRule, targetGroups []protocol.TargetGroup, _ error) {
	bal = protocol.BalancingPolicy{HealthCheck: meshDefaultHealth(), Failover: meshDefaultFailover()}
	specByID := make(map[string]protocol.TunnelSpec, len(specs))
	for _, sp := range specs {
		specByID[sp.ID] = sp
	}
	var (
		groupSeen = map[string]bool{}
		groupDefs = map[string]protocol.TargetGroup{}
	)
	for topoID := range topoSeen {
		tp, err := s.GetTopology(topoID)
		if err != nil {
			return bal, nil, nil, fmt.Errorf("topology %d: %w", topoID, err)
		}
		if !tp.Enabled {
			return bal, nil, nil, fmt.Errorf("topology %d was disabled while compiling desired state", topoID)
		}
		topoTunnels, err := s.ListTunnels(topoID)
		if err != nil {
			return bal, nil, nil, fmt.Errorf("topology %d tunnels: %w", topoID, err)
		}
		for _, t := range topoTunnels {
			sp, ok := specByID[t.TunnelKey]
			if !ok {
				continue
			}
			w, err := s.WeightFor(topoID, t.LocalServerID, t.RemoteServerID, t.ID)
			if err != nil {
				return bal, nil, nil, fmt.Errorf("tunnel %s weight: %w", t.TunnelKey, err)
			}
			bal.Weights = append(bal.Weights, protocol.WeightRule{
				TopologyID:   sp.TopologyID,
				TunnelID:     sp.ID,
				LocalServer:  sp.LocalServer,
				RemoteServer: sp.RemoteServer,
				Weight:       w,
			})
		}
		if tp.HealthCheck != "" {
			var hc protocol.HealthCheckParams
			if json.Unmarshal([]byte(tp.HealthCheck), &hc) == nil {
				bal.HealthCheck = hc
			}
		}
		if tp.Failover != "" {
			var fo protocol.FailoverRules
			if json.Unmarshal([]byte(tp.Failover), &fo) == nil {
				bal.Failover = fo
			}
		}
		// Forwards of this topology scoped to this agent's server
		// (PROTOCOL-REQUESTS R1 delivery): rules targeting another
		// server's listen side are skipped. A rule with a RemoteServerID
		// balances across that one server's tunnels; without one it
		// spans the topology's whole foreign pool.
		topoForwards, err := s.ListForwardRules(topoID)
		if err != nil {
			return bal, nil, nil, fmt.Errorf("topology %s: forward rules unreadable: %w", tp.Name, err)
		}
		for _, f := range topoForwards {
			if !f.Enabled || f.LocalServerID != server.ID {
				continue
			}
			fw, grp, err := compileForwardRule(s, tp.Name, f)
			if err != nil {
				return bal, nil, nil, fmt.Errorf("forward %d: %w", f.ID, err)
			}
			forwards = append(forwards, *fw)
			if grp != nil {
				groupSeen[grp.ID] = true
				groupDefs[grp.ID] = *grp
			}
		}
	}

	// Target groups referenced by the compiled rules (the agent resolves
	// a group to its running tunnels via topology + optional remote
	// server — never a tunnel list, so any N/M/K and engine mix works).
	for gid := range groupSeen {
		if g, ok := groupDefs[gid]; ok {
			targetGroups = append(targetGroups, g)
		}
	}
	sort.Slice(targetGroups, func(i, j int) bool { return targetGroups[i].ID < targetGroups[j].ID })
	sort.Slice(forwards, func(i, j int) bool { return forwards[i].ID < forwards[j].ID })
	return bal, forwards, targetGroups, nil
}

// stampDesiredSelf stamps the receiving agent's SELF (R6) and validates
// spec alignment against it, extending warnings (S4 extract, body verbatim).
func stampDesiredSelf(server store.Server, specs []protocol.TunnelSpec, desired *protocol.DesiredV2, warnings []string) []string {
	// R6 (PROTOCOL-REQUESTS.md): stamp the receiving agent's SELF — the
	// mesh server name it is linked to (the enrollment name), spelled
	// exactly like the LocalServer/RemoteServer strings above — so the
	// agent locates itself by NAME (FRP frps/frpc role resolution).
	// Alignment validation: every spec must reference this server name
	// on one end, else the agent cannot find itself in the document.
	if strings.TrimSpace(server.Name) == "" {
		warnings = append(warnings, fmt.Sprintf("server %d has an empty name: self identifier NOT stamped (R6)", server.ID))
	} else {
		desired.Self = &protocol.SelfInfo{Name: server.Name, Role: server.Role}
		for _, sp := range specs {
			if sp.LocalServer != server.Name && sp.RemoteServer != server.Name {
				warnings = append(warnings, fmt.Sprintf("tunnel %s references %q/%q but self is %q (R6 alignment)", sp.ID, sp.LocalServer, sp.RemoteServer, server.Name))
			}
		}
	}
	return warnings
}

// agentArchForArtifacts resolves the arch an agent's artifacts resolve
// against (the enable handler's same default).
func agentArchForArtifacts(ag store.Agent) string {
	if strings.TrimSpace(ag.Arch) == "" {
		return "amd64"
	}
	return ag.Arch
}

// latestArtifactVersionFor picks the artifact version the agent's own
// manifest resolution would download: highest version string for the
// engine+arch, ties resolved to the newest upload (ListEngineArtifacts
// is uploaded_at DESC — the same order the R5 manifest serves and the
// agent's strict `>` walk keeps). "" = no artifact for that arch.
func latestArtifactVersionFor(s *store.Store, engine, arch string) string {
	arts, err := s.ListEngineArtifacts()
	if err != nil {
		return ""
	}
	return latestArtifactVersionIn(arts, engine, arch)
}

// latestArtifactVersionIn delegates the artifact-pin pick to the shared
// protocol.PickArtifactVersion (REFACTOR-S6/A6 D5: the logic was mirrored
// panel-side; the protocol now owns it — same plain-string comparison
// with the pinned "1.9">"1.10" lexicographic quirk, first row wins ties,
// empty versions never win).
func latestArtifactVersionIn(arts []store.EngineArtifact, engine, arch string) string {
	rows := make([]protocol.ArtifactVersionRow, 0, len(arts))
	for _, a := range arts {
		rows = append(rows, protocol.ArtifactVersionRow{Engine: a.Engine, Goarch: a.Goarch, Version: a.Version})
	}
	return protocol.PickArtifactVersion(rows, engine, arch)
}

// stampArtifactVersions is the phase-31 re-sync-on-enable lever (§2.6):
// every artifact-engine tunnel spec whose operator params are a JSON
// object gains `_artifact_version` = the latest artifact version for the
// agent's arch. Params that are absent, invalid JSON, or not objects stay
// untouched (the operator's params are opaque and never rewritten in the
// store). The stamp is what makes a newly uploaded artifact change the
// desired document — the minimal-revision rule then delivers the push and
// the agent's restart re-resolves the manifest.
func stampArtifactVersions(s *store.Store, specs []protocol.TunnelSpec, arch string) error {
	latest := map[string]string{}
	for _, sp := range specs {
		if uiArtifactEngines[sp.Engine] && len(sp.EngineParams) != 0 {
			latest[sp.Engine] = ""
		}
	}
	if len(latest) == 0 {
		return nil
	}
	arts, err := s.ListEngineArtifacts()
	if err != nil {
		return fmt.Errorf("engine artifacts: %w", err)
	}
	for _, a := range arts {
		if _, wanted := latest[a.Engine]; a.Goarch == arch && wanted {
			latest[a.Engine] = latestArtifactVersionIn(arts, a.Engine, arch)
		}
	}
	for i := range specs {
		version := latest[specs[i].Engine]
		if version == "" || len(specs[i].EngineParams) == 0 {
			continue
		}
		var fields map[string]any
		if json.Unmarshal(specs[i].EngineParams, &fields) != nil || fields == nil {
			continue // arrays/scalars stay untouched: only object params get the stamp
		}
		if s2, _ := fields["_artifact_version"].(string); s2 == version {
			continue // already stamped at this version — keep the bytes stable
		}
		fields["_artifact_version"] = version
		if b, merr := json.Marshal(fields); merr == nil {
			specs[i].EngineParams = json.RawMessage(b)
		}
	}
	return nil
}

// compileForwardRule maps one store forward rule to its wire form and
// the target group it needs (balancing group for the topology's pool,
// scoped to one remote server when the rule names one). group == nil for
// explicit-target rules.
func compileForwardRule(s *store.Store, topoName string, f store.ForwardRule) (*protocol.ForwardRule, *protocol.TargetGroup, error) {
	wire := &protocol.ForwardRule{
		ID:         fmt.Sprintf("fw-%d", f.ID),
		ListenPort: f.ListenPort,
		Proto:      f.Proto,
		Enabled:    &f.Enabled,
		TopologyID: topoName,
	}
	if !protocol.ValidForwardProto(f.Proto) {
		return nil, nil, fmt.Errorf("invalid proto %q", f.Proto)
	}
	if f.Target != "" {
		wire.Target = f.Target // explicit single target (panel-chosen)
		return wire, nil, nil
	}
	var gid, remoteName string
	if f.RemoteServerID != nil && *f.RemoteServerID != 0 {
		remote, err := s.GetServer(*f.RemoteServerID)
		if err != nil {
			return nil, nil, fmt.Errorf("remote server %d: %w", *f.RemoteServerID, err)
		}
		if strings.TrimSpace(remote.Name) == "" {
			return nil, nil, fmt.Errorf("remote server %d has no name", remote.ID)
		}
		remoteName = remote.Name
		gid = fmt.Sprintf("grp-%s-%s", topoName, remoteName)
	} else {
		gid = fmt.Sprintf("grp-%s-pool", topoName)
	}
	wire.TargetGroup = gid
	// TargetPort carries the rule's explicit foreign-side port when the
	// operator set one; 0 keeps the historical default (serve the same
	// port as the listen side).
	wire.TargetPort = f.TargetPort
	if wire.TargetPort <= 0 {
		wire.TargetPort = f.ListenPort
	}
	return wire, &protocol.TargetGroup{ID: gid, TopologyID: topoName, RemoteServer: remoteName}, nil
}

// namedByEnabledTopologies lists tunnel keys that still name serverID on
// one of their ends AND belong to an ENABLED topology (BACKLOG-PANEL
// P18-1): a server wired into active topologies whose agent compiles a
// tunnel-less document is the mis-link / silently-unwired signal. Disabled
// tunnels of an enabled topology count (a disabled row is exactly why the
// doc ends up tunnel-less); tunnels of disabled topologies do not (that
// wiring was deliberately retired). Returns up to maxNamedWarningKeys keys
// for the message plus the TOTAL count.
func namedByEnabledTopologies(s *store.Store, serverID int64) (keys []string, total int) {
	const maxNamedWarningKeys = 5
	rows, err := s.TunnelsForServer(serverID)
	if err != nil {
		return nil, 0
	}
	for _, t := range rows {
		topo, err := s.GetTopology(t.TopologyID)
		if err != nil || !topo.Enabled {
			continue
		}
		total++
		if len(keys) < maxNamedWarningKeys {
			keys = append(keys, t.TunnelKey)
		}
	}
	return keys, total
}

func tunnellessWarnings(s *store.Store, server store.Server, warnings []string) []string {
	if named, total := namedByEnabledTopologies(s, server.ID); total > 0 {
		more := ""
		if total > len(named) {
			more = " …"
		}
		warnings = append(warnings, fmt.Sprintf(
			"server %q compiles NO tunnels but is still named by %d tunnel(s) of enabled topologies (%s%s) — the agent would receive a tunnel-less document; check disabled tunnels, missing engines, or a mis-link (R6)",
			server.Name, total, strings.Join(named, ", "), more))
	}
	return warnings
}

// A push publishes under a compare-and-set, so it can be refused by an ACK
// or another push landing between its read and its write. That costs one
// more compile; only a state that keeps changing gives up.
const compilePushAttempts = 3

// compilePushQueueFn is the store write a push publishes under (a seam:
// tests interleave a concurrent ACK between the compile and this write).
var compilePushQueueFn = (*store.Store).QueueCompiledDesiredV2

// compileAndPushAgent compiles for one agent and, when the document
// actually changed, delivers it with a fresh revision. It answers with the
// delivery outcome so the API can show skip/warn reasons. A publication the
// store refused is compiled once more on the state that refused it.
func compileAndPushAgent(s *store.Store, agentID string) (map[string]any, error) {
	return compileAndPush(s, agentID, false, "")
}

// compileAndPushAgentForce republishes an unchanged document for an explicit
// reconciliation (e.g. uninstall). The fresh-install path likewise always
// assigns a new revision so a delayed ACK/report cannot complete a retry.
func compileAndPushAgentForce(s *store.Store, agentID string) (map[string]any, error) {
	return compileAndPush(s, agentID, true, "")
}

func compileAndPush(s *store.Store, agentID string, force bool, install string) (map[string]any, error) {
	for attempt := 1; ; attempt++ {
		res, refused, err := compileAndPushAgentOnce(s, agentID, force, install)
		if err != nil || !refused {
			return res, err
		}
		if attempt == compilePushAttempts {
			return map[string]any{"agent_id": agentID, "pushed": false,
				"skip": "agent link or desired state changed while compiling; retry the push"}, nil
		}
	}
}

// refused asks the caller to recompile on the newer state; nothing was queued.
func compileAndPushAgentOnce(s *store.Store, agentID string, force bool, install string) (res map[string]any, refused bool, err error) {
	ag, err := s.GetAgent(agentID)
	if err != nil {
		return nil, false, err
	}
	v2state, err := s.AgentV2(agentID)
	if err != nil {
		return nil, false, err
	}
	// The live session's negotiated version wins while a session exists
	// (the store value updates at hello time but a push can race it).
	sessionVersion := agentHubSessionVersion(agentID)
	if sessionVersion > 0 {
		v2state.ProtoVersion = sessionVersion
	}
	// A fresh enrollment still has the default protocol and no last_seen.
	// Hello records v2 before the first heartbeat can set last_seen, so a
	// returning v2 agent may also have last_seen == 0. Only fresh enrollments
	// use the first-session queue path; known v1 agents cannot take DesiredV2.
	neverConnected := v2state.ProtoVersion == 1 && ag.LastSeen == 0 && sessionVersion == 0
	if v2state.ProtoVersion == 1 && !neverConnected {
		return map[string]any{
			"agent_id": agentID, "pushed": false,
			"skip": "agent speaks protocol v1; DesiredV2 needs a v2 session (v1 agents keep the frozen matrix flow)",
		}, false, nil
	}
	desired, skip, warnings, err := compileDesiredV2WithState(s, ag, &v2state, install)
	if err != nil {
		return nil, false, err
	}
	if skip != "" {
		return map[string]any{"agent_id": agentID, "pushed": false, "skip": skip, "warnings": warnings}, false, nil
	}
	doc, err := json.Marshal(desired)
	if err != nil {
		return nil, false, err
	}
	// A different pending document wins over applied_v2 for comparison:
	// reverting to the ACKed content must supersede it. Still allow an
	// explicit online retry of pending content with a fresh revision.
	if current := currentDesiredV2(v2state); !force && current != "" && desiredEqual(current, string(doc)) {
		if v2state.DesiredV2 == "" {
			skip = "desired state already applied (no change since last ack)"
		} else if sessionVersion == 0 {
			skip = "desired state already queued (no change since last push)"
		}
		if skip != "" {
			return map[string]any{"agent_id": agentID, "pushed": false, "skip": skip, "warnings": warnings}, false, nil
		}
	}
	desired.Revision, err = newMeshRevision(v2state)
	if err != nil {
		return nil, false, err
	}
	doc, err = json.Marshal(desired)
	if err != nil {
		return nil, false, err
	}
	var stored bool
	if install != "" {
		var active bool
		stored, active, err = s.QueueEngineInstall(agentID, ag.ServerID, v2state, string(doc), install)
		if err == nil && active {
			return installAlreadyRunning(agentID), false, nil
		}
	} else {
		stored, err = compilePushQueueFn(s, agentID, ag.ServerID, v2state, string(doc))
	}
	if err != nil {
		return nil, false, err
	}
	if !stored {
		return nil, true, nil
	}
	if install != "" {
		uiEngineInstallNote(agentID, install, "start", 20, "")
	}
	detail := fmt.Sprintf(`{"agent":%q,"revision":%q,"tunnels":%d,"engines":%d}`,
		agentID, desired.Revision, len(desired.Tunnels), len(desired.Engines))
	if neverConnected {
		meshAudit(meshActor(nil), "mesh.desired.queued", detail)
		return map[string]any{"agent_id": agentID, "pushed": false, "queued": true,
			"revision": desired.Revision,
			"skip":     "agent has not connected yet; desired queued for its first session",
			"warnings": warnings}, false, nil
	}
	if !agentHubSendDesiredV2(agentID, *desired) {
		meshAudit(meshActor(nil), "mesh.desired.queued", detail)
		return map[string]any{"agent_id": agentID, "pushed": false, "queued": true,
			"skip": "agent offline; desired queued for the next connect", "revision": desired.Revision,
			"warnings": warnings}, false, nil
	}
	if install != "" {
		uiObserveInstall(s, agentID, install, desired.Revision, 40, false, "")
	}
	meshAudit(meshActor(nil), "mesh.desired.push", detail)
	return map[string]any{"agent_id": agentID, "pushed": true,
		"revision": desired.Revision, "warnings": warnings}, false, nil
}

// desiredEqual compares two DesiredV2 JSON documents ignoring their
// revision fields (the minimal-revision diff).
func desiredEqual(appliedJSON, candidateJSON string) bool {
	var a, b protocol.DesiredV2
	if json.Unmarshal([]byte(appliedJSON), &a) != nil || json.Unmarshal([]byte(candidateJSON), &b) != nil {
		return false
	}
	a.Revision, b.Revision = "", ""
	ab, _ := json.Marshal(a)
	bb, _ := json.Marshal(b)
	return string(ab) == string(bb)
}

// newMeshRevision must beat both stored revisions, even if the wall clock
// went backwards after an earlier push.
func newMeshRevision(state store.AgentV2State) (string, error) {
	next := uint64(time.Now().UnixNano())
	for _, doc := range []string{state.AppliedV2, state.DesiredV2} {
		var prior struct {
			Revision string `json:"revision"`
		}
		if json.Unmarshal([]byte(doc), &prior) != nil {
			continue
		}
		if n, err := strconv.ParseUint(strings.TrimSpace(prior.Revision), 10, 64); err == nil && n >= next {
			if n == math.MaxUint64 {
				return "", errors.New("desired revision space exhausted")
			}
			next = n + 1
		}
	}
	return strconv.FormatUint(next, 10), nil
}

// handleMeshAgentPush is the API entry that forces a compile+push for one
// agent (the CRUD handlers do NOT auto-push; pushing is explicit so the
// operator can batch edits first).
func handleMeshAgentPush(w http.ResponseWriter, r *http.Request) {
	s := meshStoreOr503(w, r)
	if s == nil {
		return
	}
	agentID := r.PathValue("id")
	if !validAgentID(agentID) {
		writeAPIError(w, r, "E-IN-06", "bad agent id")
		return
	}
	// Phase 11 requirement 5: pushing must not ship tunnels whose engine
	// is not enabled (or has no artifact) on one of the two ends.
	if !uiValidateAgentTunnels(w, r, s, agentID) {
		return
	}
	res, err := compileAndPushAgent(s, agentID)
	if err != nil {
		if errors.Is(err, store.ErrNotFound) {
			meshErr(w, r, err)
			return
		}
		writeAPIError(w, r, "E-AGENT-01", err.Error())
		return
	}
	writeJSON(w, res)
}

// ---- hub-side v2 helpers ------------------------------------------------

// recordSessionV2 persists the negotiated protocol version to the store
// (best effort: the session runs even if the store is unavailable).
func (c *agentConn) recordSessionV2() {
	s, err := MeshStore()
	if err != nil {
		noteStoreRetry()
		return
	}
	v2, err := s.AgentV2(c.id)
	if err != nil {
		return // not in the store (legacy registry only): nothing to record
	}
	if v2.ProtoVersion == c.protoV {
		return
	}
	_ = s.SetAgentV2Session(c.id, c.protoV, v2.EngineCatalog)
}

// recordEngineCatalog persists the engine catalog the agent reported in
// hello (PROTOCOL-REQUESTS R3): rich entries when present, else the id
// list. Best effort like recordSessionV2. Round-4 input security: the
// hello path had NO caps (bounded only by the 256 KiB WS envelope) while
// the operator-side catalog route enforces ≤256 entries — apply the same
// policy plus per-field string bounds.
const (
	maxHelloCatalogEntries = 256
	maxHelloCatalogIDLen   = 128
	maxHelloCatalogVerLen  = 128
	maxHelloCatalogSchema  = 4 << 10
)

func (c *agentConn) recordEngineCatalog(h *agentHello) {
	if len(h.Engines) == 0 && len(h.EngineCatalog) == 0 {
		return
	}
	s, err := MeshStore()
	if err != nil {
		noteStoreRetry()
		return
	}
	if _, err := s.AgentV2(c.id); err != nil {
		return // not in the store (legacy registry only)
	}
	type catEntry struct {
		ID           string          `json:"id"`
		Version      string          `json:"version,omitempty"`
		ParamsSchema json.RawMessage `json:"params_schema,omitempty"`
	}
	entries := make([]catEntry, 0, len(h.Engines))
	for _, e := range h.Engines {
		if e.ID == "" {
			continue
		}
		schema := e.ParamsSchema
		if len(schema) > maxHelloCatalogSchema {
			schema = nil // an oversized schema is dropped, not truncated (must stay valid JSON)
		}
		entries = append(entries, catEntry{
			ID:           capReportString(e.ID, maxHelloCatalogIDLen),
			Version:      capReportString(e.Version, maxHelloCatalogVerLen),
			ParamsSchema: schema,
		})
		if len(entries) >= maxHelloCatalogEntries {
			break
		}
	}
	if len(entries) == 0 {
		for _, id := range h.EngineCatalog {
			if id == "" {
				continue
			}
			entries = append(entries, catEntry{ID: capReportString(id, maxHelloCatalogIDLen)})
			if len(entries) >= maxHelloCatalogEntries {
				break
			}
		}
	}
	if len(entries) == 0 {
		return
	}
	b, err := json.Marshal(entries)
	if err != nil {
		return
	}
	if err := s.SetAgentV2Session(c.id, c.protoV, string(b)); err != nil {
		log.Printf("[agents] cannot store engine catalog for %s: %v", c.id, err)
	}
}

// docWithRevision re-marshals a desired document that already carries
// its assigned revision (the caller assigns before queuing).
func docWithRevision(d *protocol.DesiredV2) string {
	b, _ := json.Marshal(d)
	return string(b)
}

// meshPendingDesiredV2 returns the agent's pending DesiredV2 document.
func meshPendingDesiredV2(agentID string) (protocol.DesiredV2, bool) {
	var d protocol.DesiredV2
	s, err := MeshStore()
	if err != nil {
		noteStoreRetry()
		return d, false
	}
	v2, err := s.AgentV2(agentID)
	if err != nil || strings.TrimSpace(v2.DesiredV2) == "" {
		return d, false
	}
	if json.Unmarshal([]byte(v2.DesiredV2), &d) != nil || d.Revision == "" {
		return d, false
	}
	return d, true
}

// agentHubSendDesiredV2 attempts a live send of an already queued document.
// False leaves delivery to the hello/heartbeat retry path.
func agentHubSendDesiredV2(agentID string, d protocol.DesiredV2) bool {
	agentHubMu.Lock()
	conn := agentHubConns[agentID]
	agentHubMu.Unlock()
	if conn == nil || conn.protoV < protocol.ProtoVersionV2 {
		return false
	}
	if err := conn.sendVersioned(protocol.MsgDesired, d); err != nil {
		// The session died between lookup and write. Drop it, but leave
		// the durably pending document for the next session to deliver.
		log.Printf("[mesh] push to %s hit a dead session (will deliver on reconnect): %v", agentID, err)
		agentHubMu.Lock()
		if agentHubConns[agentID] == conn {
			delete(agentHubConns, agentID)
		}
		agentHubMu.Unlock()
		go conn.shutdown("dead session on push: " + err.Error())
		return false
	}
	return true
}

// meshHandleAckV2 bridges an ack to the store's v2 desired state. The v1
// registry handling in handleAck is unchanged (frozen flow); this only
// maintains the store mirror.
func meshHandleAckV2(agentID, revision string, ok bool, ackErr string) {
	s, err := MeshStore()
	if err != nil {
		noteStoreRetry()
		return
	}
	matched, failed, err := s.AckDesiredV2Jobs(agentID, revision, ok, ackErr)
	if err == nil && matched {
		for _, j := range failed {
			uiEngineInstallNote(agentID, j.Engine, "failed", j.Percent, j.Note)
		}
		meshAudit("agent:"+agentID, "mesh.desired.ack",
			fmt.Sprintf(`{"agent":%q,"revision":%q,"ok":%t}`, agentID, revision, ok))
	}
}
