// models2.go — Phase 2B management-plane store surface: forward rules,
// agent v2 session state (engine catalog, negotiated protocol version,
// pending DesiredV2 + last ack), the list/delete half of the CRUD the
// mesh REST API needs, and traffic usage aggregation.
//
// Ground rules carried over from models.go: byte statistics are always
// REAL bytes; unknown overhead stays 0 (never guessed); schema changes go
// through numbered migrations only.

package store

import (
	"context"
	"database/sql"
	"database/sql/driver"
	"encoding/json"
	"fmt"
	"math"
	"net/netip"
	"strings"
	"time"
)

// ForwardRule is one declared port forward: the panel stores the POLICY;
// delivery to agents waits for DesiredV2.Forwards (PROTOCOL-REQUESTS.md).
type ForwardRule struct {
	ID             int64  `json:"id"`
	TopologyID     *int64 `json:"topology_id,omitempty"`
	LocalServerID  int64  `json:"local_server_id"`
	RemoteServerID *int64 `json:"remote_server_id,omitempty"`
	TunnelID       *int64 `json:"tunnel_id,omitempty"`
	ListenPort     int    `json:"listen_port"`
	Proto          string `json:"proto"`
	Target         string `json:"target,omitempty"`
	// TargetPort is the desired port on the foreign side; 0 = same as
	// ListenPort (what the compiler assumed before the column existed).
	TargetPort int    `json:"target_port,omitempty"`
	Enabled    bool   `json:"enabled"`
	Note       string `json:"note,omitempty"`
	CreatedAt  int64  `json:"created_at"`
}

// AgentV2State is the per-agent v2 session state the compiler and the
// report ingester maintain.
type AgentV2State struct {
	EngineCatalog string `json:"engine_catalog"` // JSON: the catalog the agent reported
	DesiredV2     string `json:"desired_v2"`     // pending DesiredV2 JSON ("" = none pending)
	AppliedV2     string `json:"applied_v2"`     // last ACKED DesiredV2 JSON ("" = none)
	LastAck       string `json:"last_ack"`       // JSON {revision, ok, error, at}
	LastError     string `json:"last_error"`
	ProtoVersion  int    `json:"proto_version"` // negotiated (hello envelope V), default 1
}

// ---- datacenters / servers: list, get, update, delete ------------------

func (s *Store) ListDatacenters() ([]Datacenter, error) {
	return scanList(s, `SELECT id, kind, name, price_coefficient, COALESCE(datacenter_en, ''), created_at FROM datacenters ORDER BY id`,
		func(d *Datacenter) []any {
			return []any{&d.ID, &d.Kind, &d.Name, &d.PriceCoefficient, &d.DatacenterEN, &d.CreatedAt}
		})
}

func (s *Store) GetDatacenter(id int64) (Datacenter, error) {
	return scanOne(s, `SELECT id, kind, name, price_coefficient, COALESCE(datacenter_en, ''), created_at FROM datacenters WHERE id = ?`,
		func(d *Datacenter) []any {
			return []any{&d.ID, &d.Kind, &d.Name, &d.PriceCoefficient, &d.DatacenterEN, &d.CreatedAt}
		}, id)
}

// SetDatacenterEN sets the optional English display name (phase 26 §9).
// Empty clears it; anything above 100 characters is refused (the same bound
// as the token's datacenter).
func (s *Store) SetDatacenterEN(id int64, en string) error {
	if len(en) > 100 {
		return fmt.Errorf("datacenter_en out of range")
	}
	res, err := s.db.Exec(`UPDATE datacenters SET datacenter_en = ? WHERE id = ?`, en, id)
	if err != nil {
		return err
	}
	return requireRow(res)
}

// SetDatacenterPriceCoefficient updates the pricing HINT (never applied to
// bytes — DATA-MODEL ground rule 1).
func (s *Store) SetDatacenterPriceCoefficient(id int64, coefficient float64) error {
	if math.IsNaN(coefficient) || coefficient < 0 || coefficient > 1e6 {
		return fmt.Errorf("price coefficient out of range")
	}
	res, err := s.db.Exec(`UPDATE datacenters SET price_coefficient = ? WHERE id = ?`, coefficient, id)
	if err != nil {
		return err
	}
	return requireRow(res)
}

func (s *Store) DeleteDatacenter(id int64) error {
	res, err := s.db.Exec(`DELETE FROM datacenters WHERE id = ?`, id)
	if err != nil {
		return wrapFK(err)
	}
	return requireRow(res)
}

func (s *Store) ListServers() ([]Server, error) {
	return scanList(s, `SELECT id, name, role, COALESCE(datacenter_id, 0), address, created_at FROM servers ORDER BY id`,
		func(sv *Server) []any {
			return []any{&sv.ID, &sv.Name, &sv.Role, &sv.DatacenterID, &sv.Address, &sv.CreatedAt}
		})
}

func (s *Store) GetServer(id int64) (Server, error) {
	return scanOne(s, `SELECT id, name, role, COALESCE(datacenter_id, 0), address, created_at FROM servers WHERE id = ?`,
		func(sv *Server) []any {
			return []any{&sv.ID, &sv.Name, &sv.Role, &sv.DatacenterID, &sv.Address, &sv.CreatedAt}
		}, id)
}

func (s *Store) UpdateServer(sv Server) error {
	if strings.TrimSpace(sv.Name) == "" {
		return fmt.Errorf("server name required")
	}
	res, err := s.db.Exec(`UPDATE servers SET name = ?, role = ?, datacenter_id = ?, address = ? WHERE id = ?`,
		sv.Name, sv.Role, sv.DatacenterID, sv.Address, sv.ID)
	if err != nil {
		return wrapFK(err)
	}
	return requireRow(res)
}

func (s *Store) DeleteServer(id int64) error {
	res, err := s.db.Exec(`DELETE FROM servers WHERE id = ?`, id)
	if err != nil {
		return wrapFK(err)
	}
	return requireRow(res)
}

// ---- topologies: list, get, update, delete ------------------------------

func (s *Store) ListTopologies() ([]Topology, error) {
	return scanList(s, `SELECT id, name, enabled, created_at, health_check, failover FROM topologies ORDER BY id`,
		func(t *Topology) []any {
			return []any{&t.ID, &t.Name, &t.Enabled, &t.CreatedAt, &t.HealthCheck, &t.Failover}
		})
}

func (s *Store) GetTopology(id int64) (Topology, error) {
	return scanOne(s, `SELECT id, name, enabled, created_at, health_check, failover FROM topologies WHERE id = ?`,
		func(t *Topology) []any {
			return []any{&t.ID, &t.Name, &t.Enabled, &t.CreatedAt, &t.HealthCheck, &t.Failover}
		}, id)
}

// SetTopologyBalancing stores the balancing defaults (health check +
// failover JSON) the compiler copies into DesiredV2.Balancing.
func (s *Store) SetTopologyBalancing(id int64, healthCheckJSON, failoverJSON string) error {
	if err := validJSONOrEmpty(healthCheckJSON); err != nil {
		return fmt.Errorf("health_check: %v", err)
	}
	if err := validJSONOrEmpty(failoverJSON); err != nil {
		return fmt.Errorf("failover: %v", err)
	}
	res, err := s.db.Exec(`UPDATE topologies SET health_check = ?, failover = ? WHERE id = ?`, healthCheckJSON, failoverJSON, id)
	if err != nil {
		return err
	}
	return requireRow(res)
}

// PatchTopology applies only the provided fields in ONE update, so a
// balancing-only patch cannot resurrect a stale enabled value read by
// an earlier concurrent request (lost update), and a failure cannot
// leave enabled changed with balancing unwritten behind an error
// response. Nil fields keep their stored values. Repeating the same
// patch converges to the same row.
func (s *Store) PatchTopology(id int64, enabled *bool, healthCheck, failover *string) error {
	if healthCheck != nil {
		if err := validJSONOrEmpty(*healthCheck); err != nil {
			return fmt.Errorf("health_check: %v", err)
		}
	}
	if failover != nil {
		if err := validJSONOrEmpty(*failover); err != nil {
			return fmt.Errorf("failover: %v", err)
		}
	}
	var sets []string
	var args []any
	if enabled != nil {
		sets = append(sets, "enabled = ?")
		args = append(args, boolInt(*enabled))
	}
	if healthCheck != nil {
		sets = append(sets, "health_check = ?")
		args = append(args, *healthCheck)
	}
	if failover != nil {
		sets = append(sets, "failover = ?")
		args = append(args, *failover)
	}
	if len(sets) == 0 {
		_, err := s.GetTopology(id)
		return err
	}
	args = append(args, id)
	res, err := s.db.Exec(`UPDATE topologies SET `+strings.Join(sets, ", ")+` WHERE id = ?`, args...)
	if err != nil {
		return err
	}
	return requireRow(res)
}

// DeleteTopology removes an empty group only. Foreign keys are checked in
// the same write; a confirmation cannot authorize deleting other records.
func (s *Store) DeleteTopology(id int64) error {
	res, err := s.db.Exec(`DELETE FROM topologies WHERE id=?`, id)
	if err != nil {
		return wrapFK(err)
	}
	return requireRow(res)
}

// ---- tunnels: get, update, delete ---------------------------------------

func (s *Store) GetTunnel(id int64) (Tunnel, error) {
	return scanOne(s, `SELECT id, tunnel_key, topology_id, local_server_id, remote_server_id, engine, engine_params, enabled, created_at FROM tunnels WHERE id = ?`,
		func(t *Tunnel) []any {
			return []any{&t.ID, &t.TunnelKey, &t.TopologyID, &t.LocalServerID, &t.RemoteServerID, &t.Engine, &t.EngineParams, &t.Enabled, &t.CreatedAt}
		}, id)
}

func (s *Store) UpdateTunnel(t Tunnel) error {
	if err := validJSONOrEmpty(t.EngineParams); err != nil {
		return fmt.Errorf("engine_params: %v", err)
	}
	res, err := s.db.Exec(`UPDATE tunnels SET engine=?1,engine_params=?2,enabled=?3
		WHERE id=?4 AND tunnel_key=?5 AND topology_id=?6 AND local_server_id=?7 AND remote_server_id=?8
		AND ?7<>?8 AND EXISTS(SELECT 1 FROM topology_members WHERE topology_id=?6 AND server_id=?7)
		AND EXISTS(SELECT 1 FROM topology_members WHERE topology_id=?6 AND server_id=?8)`,
		t.Engine, t.EngineParams, boolInt(t.Enabled), t.ID, t.TunnelKey, t.TopologyID, t.LocalServerID, t.RemoteServerID)
	if err != nil {
		return wrapFK(err)
	}
	if err = requireRow(res); err == ErrNotFound {
		if _, e := s.GetTunnel(t.ID); e != nil {
			return e
		}
		return fmt.Errorf("%w: the tunnel's original endpoints must both be topology members", ErrRelationship)
	}
	return err
}

// PatchTunnel applies only the provided fields in ONE update under the
// same identity/membership guard as UpdateTunnel, so a params-only
// patch cannot resurrect a stale enabled value (and vice versa) when
// two PATCHes race. Nil fields keep their stored values; repeating
// the same patch converges.
func (s *Store) PatchTunnel(t Tunnel, engineParams *string, enabled *bool) error {
	if engineParams != nil {
		if err := validJSONOrEmpty(*engineParams); err != nil {
			return fmt.Errorf("engine_params: %v", err)
		}
	}
	var sets []string
	var args []any
	if engineParams != nil {
		sets = append(sets, "engine_params = ?")
		args = append(args, *engineParams)
	}
	if enabled != nil {
		sets = append(sets, "enabled = ?")
		args = append(args, boolInt(*enabled))
	}
	if len(sets) == 0 {
		_, err := s.GetTunnel(t.ID)
		return err
	}
	args = append(args, t.ID, t.TunnelKey, t.TopologyID, t.LocalServerID, t.RemoteServerID)
	res, err := s.db.Exec(`UPDATE tunnels SET `+strings.Join(sets, ", ")+`
		WHERE id=? AND tunnel_key=? AND topology_id=? AND local_server_id=? AND remote_server_id=?
		AND local_server_id<>remote_server_id
		AND EXISTS(SELECT 1 FROM topology_members WHERE topology_id=tunnels.topology_id AND server_id=tunnels.local_server_id)
		AND EXISTS(SELECT 1 FROM topology_members WHERE topology_id=tunnels.topology_id AND server_id=tunnels.remote_server_id)`, args...)
	if err != nil {
		return wrapFK(err)
	}
	if err = requireRow(res); err == ErrNotFound {
		if _, e := s.GetTunnel(t.ID); e != nil {
			return e
		}
		return fmt.Errorf("%w: the tunnel's original endpoints must both be topology members", ErrRelationship)
	}
	return err
}

func (s *Store) DeleteTunnel(id int64) error {
	// The original foreign keys protect weights, forwards and raw samples.
	// Newer history tables have no FK; letting SQLite later reuse this ID
	// would attach somebody else's accounting/events to the new tunnel.
	res, err := s.db.Exec(`DELETE FROM tunnels WHERE id=?1
		AND NOT EXISTS(SELECT 1 FROM traffic_hourly WHERE tunnel_id=?1)
		AND NOT EXISTS(SELECT 1 FROM tunnel_events WHERE tunnel_id=?1)
		AND NOT EXISTS(SELECT 1 FROM tunnel_proc WHERE tunnel_id=?1)`, id)
	if err != nil {
		return wrapFK(err)
	}
	if err = requireRow(res); err == ErrNotFound {
		if _, e := s.GetTunnel(id); e != nil {
			return e
		}
		return fmt.Errorf("%w: tunnel has recorded history", ErrRelationship)
	}
	return err
}

// TunnelsBetween lists the tunnels of one (local, remote) server pair
// across every topology.
func (s *Store) TunnelsBetween(localServerID, remoteServerID int64) ([]Tunnel, error) {
	return scanList(s, `SELECT id, tunnel_key, topology_id, local_server_id, remote_server_id, engine, engine_params, enabled, created_at
		FROM tunnels WHERE local_server_id = ? AND remote_server_id = ? ORDER BY id`, func(t *Tunnel) []any {
		return []any{&t.ID, &t.TunnelKey, &t.TopologyID, &t.LocalServerID, &t.RemoteServerID, &t.Engine, &t.EngineParams, &t.Enabled, &t.CreatedAt}
	}, localServerID, remoteServerID)
}

// TunnelsForServer lists tunnels where the server is either end.
func (s *Store) TunnelsForServer(serverID int64) ([]Tunnel, error) {
	return scanList(s, `SELECT id, tunnel_key, topology_id, local_server_id, remote_server_id, engine, engine_params, enabled, created_at
		FROM tunnels WHERE local_server_id = ? OR remote_server_id = ? ORDER BY id`, func(t *Tunnel) []any {
		return []any{&t.ID, &t.TunnelKey, &t.TopologyID, &t.LocalServerID, &t.RemoteServerID, &t.Engine, &t.EngineParams, &t.Enabled, &t.CreatedAt}
	}, serverID, serverID)
}

// ---- weight policies ----------------------------------------------------

// WeightPolicy is one stored weight row (resolved weights live in WeightFor).
type WeightPolicy struct {
	ID             int64  `json:"id"`
	TopologyID     int64  `json:"topology_id"`
	LocalServerID  *int64 `json:"local_server_id,omitempty"`
	RemoteServerID *int64 `json:"remote_server_id,omitempty"`
	TunnelID       *int64 `json:"tunnel_id,omitempty"`
	Weight         int    `json:"weight"`
}

func (s *Store) ListWeights(topologyID int64) ([]WeightPolicy, error) {
	return scanList(s, `SELECT id, topology_id, local_server_id, remote_server_id, tunnel_id, weight
		FROM weight_policies WHERE topology_id = ? ORDER BY id`, func(w *WeightPolicy) []any {
		return []any{&w.ID, &w.TopologyID, &w.LocalServerID, &w.RemoteServerID, &w.TunnelID, &w.Weight}
	}, topologyID)
}

func (s *Store) DeleteWeightPolicy(id int64) error {
	res, err := s.db.Exec(`DELETE FROM weight_policies WHERE id = ?`, id)
	if err != nil {
		return err
	}
	return requireRow(res)
}

// ---- forward rules ------------------------------------------------------

func (s *Store) CreateForwardRule(f ForwardRule) (int64, error) {
	if f.ListenPort < 1 || f.ListenPort > 65535 {
		return 0, fmt.Errorf("listen_port out of range")
	}
	if f.TargetPort < 0 || f.TargetPort > 65535 {
		return 0, fmt.Errorf("target_port out of range")
	}
	if f.Proto != "tcp" && f.Proto != "udp" {
		return 0, fmt.Errorf("proto must be tcp or udp")
	}
	if len(f.Note) > 500 || len(f.Target) > 255 {
		return 0, fmt.Errorf("note/target too long")
	}
	res, err := s.db.Exec(`INSERT INTO forward_rules
		(topology_id, local_server_id, remote_server_id, tunnel_id, listen_port, proto, target, target_port, enabled, note, created_at)
		VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
		f.TopologyID, f.LocalServerID, f.RemoteServerID, f.TunnelID,
		f.ListenPort, f.Proto, f.Target, f.TargetPort, boolInt(f.Enabled), f.Note, time.Now().Unix())
	if err != nil {
		return 0, wrapFK(err)
	}
	return lastInsertID(res)
}

func (s *Store) GetForwardRule(id int64) (ForwardRule, error) {
	return scanOne(s, `SELECT id, topology_id, local_server_id, remote_server_id, tunnel_id, listen_port, proto, target, target_port, enabled, note, created_at
		FROM forward_rules WHERE id = ?`, func(f *ForwardRule) []any {
		return []any{&f.ID, &f.TopologyID, &f.LocalServerID, &f.RemoteServerID, &f.TunnelID, &f.ListenPort, &f.Proto, &f.Target, &f.TargetPort, &f.Enabled, &f.Note, &f.CreatedAt}
	}, id)
}

func (s *Store) ListForwardRules(topologyID int64) ([]ForwardRule, error) {
	q := `SELECT id, topology_id, local_server_id, remote_server_id, tunnel_id, listen_port, proto, target, target_port, enabled, note, created_at
		FROM forward_rules ORDER BY id`
	var args []any
	if topologyID > 0 {
		q = `SELECT id, topology_id, local_server_id, remote_server_id, tunnel_id, listen_port, proto, target, target_port, enabled, note, created_at
			FROM forward_rules WHERE topology_id = ? ORDER BY id`
		args = []any{topologyID}
	}
	return scanList(s, q, func(f *ForwardRule) []any {
		return []any{&f.ID, &f.TopologyID, &f.LocalServerID, &f.RemoteServerID, &f.TunnelID, &f.ListenPort, &f.Proto, &f.Target, &f.TargetPort, &f.Enabled, &f.Note, &f.CreatedAt}
	}, args...)
}

func (s *Store) UpdateForwardRule(f ForwardRule) error {
	if f.ListenPort < 1 || f.ListenPort > 65535 {
		return fmt.Errorf("listen_port out of range")
	}
	if f.TargetPort < 0 || f.TargetPort > 65535 {
		return fmt.Errorf("target_port out of range")
	}
	res, err := s.db.Exec(`UPDATE forward_rules SET topology_id=?, local_server_id=?, remote_server_id=?, tunnel_id=?, listen_port=?, proto=?, target=?, target_port=?, enabled=?, note=?
		WHERE id = ?`,
		f.TopologyID, f.LocalServerID, f.RemoteServerID, f.TunnelID, f.ListenPort, f.Proto, f.Target, f.TargetPort, boolInt(f.Enabled), f.Note, f.ID)
	if err != nil {
		return wrapFK(err)
	}
	return requireRow(res)
}

func (s *Store) DeleteForwardRule(id int64) error {
	res, err := s.db.Exec(`DELETE FROM forward_rules WHERE id = ?`, id)
	if err != nil {
		return err
	}
	return requireRow(res)
}

// ---- pasarguard nodes ----------------------------------------------------

func (s *Store) ListPasarguardNodes() ([]PasarguardNode, error) {
	rows, err := s.db.Query(`SELECT id, server_id, datacenter_id, name, coefficient FROM pasarguard_nodes ORDER BY id`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []PasarguardNode
	for rows.Next() {
		var n PasarguardNode
		if err := rows.Scan(&n.ID, &n.ServerID, &n.DatacenterID, &n.Name, &n.Coefficient); err != nil {
			return nil, err
		}
		out = append(out, n)
	}
	return out, rows.Err()
}

func (s *Store) DeletePasarguardNode(id int64) error {
	res, err := s.db.Exec(`DELETE FROM pasarguard_nodes WHERE id = ?`, id)
	if err != nil {
		return err
	}
	return requireRow(res)
}

// SetPasarguardCoefficient updates the Pasarguard-side quota coefficient
// (record only in this phase; Quantum byte stats are never multiplied).
func (s *Store) SetPasarguardCoefficient(id int64, coefficient float64) error {
	if math.IsNaN(coefficient) || coefficient <= 0 || coefficient > 1e6 {
		return fmt.Errorf("coefficient out of range")
	}
	res, err := s.db.Exec(`UPDATE pasarguard_nodes SET coefficient = ? WHERE id = ?`, coefficient, id)
	if err != nil {
		return err
	}
	return requireRow(res)
}

// ---- agents: v2 state + linking ------------------------------------------

func (s *Store) ListAgents() ([]Agent, error) {
	return scanList(s, `SELECT id, COALESCE(server_id, 0), name, role, country, key_hash, status, version, hostname, public_ip, last_seen, applied_revision,
		arch, os, cpu_cores, cpu_pct, load1, mem_total_mb, mem_used_mb, disk_total_gb, disk_used_gb, uptime_s, virt, public_ip_override, COALESCE(cpu_model, '')
		FROM agents ORDER BY id`, func(a *Agent) []any {
		return []any{&a.ID, &a.ServerID, &a.Name, &a.Role, &a.Country, &a.KeyHash, &a.Status, &a.Version, &a.Hostname, &a.PublicIP, &a.LastSeen, &a.AppliedRevision,
			&a.Arch, &a.OS, &a.CPUCores, &a.CPUPct, &a.Load1, &a.MemTotalMB, &a.MemUsedMB, &a.DiskTotalGB, &a.DiskUsedGB, &a.UptimeS, &a.Virt, &a.PublicIPOverride, &a.CPUModel}
	})
}

// AgentV2 reads the v2 session columns of one agent.
func (s *Store) AgentV2(id string) (AgentV2State, error) {
	return scanOne(s, `SELECT engine_catalog, desired_v2, applied_v2, last_ack, last_error, proto_version FROM agents WHERE id = ?`,
		func(v *AgentV2State) []any {
			return []any{&v.EngineCatalog, &v.DesiredV2, &v.AppliedV2, &v.LastAck, &v.LastError, &v.ProtoVersion}
		}, id)
}

// SetAgentV2Session updates the negotiated protocol version and the
// engine catalog the agent reported. catalog is stored verbatim after a
// size check (it is JSON the panel only forwards for display/validation).
func (s *Store) SetAgentV2Session(id string, protoVersion int, engineCatalogJSON string) error {
	if protoVersion != 1 && protoVersion != 2 {
		return fmt.Errorf("unsupported protocol version %d", protoVersion)
	}
	if len(engineCatalogJSON) > 64<<10 {
		return fmt.Errorf("engine catalog too large")
	}
	res, err := s.db.Exec(`UPDATE agents SET proto_version = ?, engine_catalog = ? WHERE id = ?`, protoVersion, engineCatalogJSON, id)
	if err != nil {
		return err
	}
	return requireRow(res)
}

const maxDesiredV2Size = 1 << 20

// SetPendingDesiredV2 stores the pending DesiredV2 JSON (overwrite = the
// last write wins, same as v1 desired) or clears it ("" after ack).
func (s *Store) SetPendingDesiredV2(id, desiredJSON string) error {
	if len(desiredJSON) > maxDesiredV2Size {
		return fmt.Errorf("desired state too large")
	}
	res, err := s.db.Exec(`UPDATE agents SET desired_v2 = ? WHERE id = ?`, desiredJSON, id)
	if err != nil {
		return err
	}
	return requireRow(res)
}

const queueCompiledDesiredSQL = `UPDATE agents SET desired_v2 = ?
	WHERE id = ? AND server_id = ? AND desired_v2 = ? AND applied_v2 = ?`

// QueueCompiledDesiredV2 publishes a compile only if its link and the
// desired state it was based on are still current. A concurrent push or
// ACK must not be overwritten by a compile based on an earlier read.
func (s *Store) QueueCompiledDesiredV2(id string, serverID int64, before AgentV2State, desiredJSON string) (bool, error) {
	if len(desiredJSON) > maxDesiredV2Size {
		return false, fmt.Errorf("desired state too large")
	}
	res, err := s.db.Exec(queueCompiledDesiredSQL, desiredJSON, id, serverID, before.DesiredV2, before.AppliedV2)
	if err != nil {
		return false, err
	}
	n, err := res.RowsAffected()
	return n > 0, err
}

// AckDesiredV2 records the ack result for a pending v2 desired revision:
// ok clears the pending row and moves applied_revision; failure keeps the
// pending row and records last_error (the compiler re-pushes on change).
func (s *Store) AckDesiredV2(id, revision string, ok bool, ackErr string) (bool, error) {
	matched, _, err := s.AckDesiredV2Jobs(id, revision, ok, ackErr)
	return matched, err
}

// AckDesiredV2Jobs returns only terminal transitions that committed with the
// ACK. An ACK never proves installation; a rejection fails running installs
// enabled by that exact document. Duplicate or superseded ACKs emit no result.
func (s *Store) AckDesiredV2Jobs(id, revision string, ok bool, ackErr string) (bool, []EngineInstallJob, error) {
	pending, err := scanOne(s, `SELECT desired_v2 FROM agents WHERE id=?`, func(p *string) []any { return []any{p} }, id)
	if err != nil {
		return false, nil, err
	}
	var doc struct {
		Revision string `json:"revision"`
	}
	if revision == "" || json.Unmarshal([]byte(pending), &doc) != nil || doc.Revision != revision {
		return false, nil, nil
	}
	now := time.Now().Unix()
	ackJSON := fmt.Sprintf(`{"revision":%q,"ok":%t,"error":%q,"at":%d}`, revision, ok, ackErr, now)
	tx, err := s.db.Begin()
	if err != nil {
		return false, nil, err
	}
	defer tx.Rollback()
	var res sql.Result
	if ok {
		res, err = tx.Exec(`UPDATE agents SET applied_v2=desired_v2, desired_v2='', applied_revision=?, last_ack=?, last_error='' WHERE id=? AND desired_v2=?`, revision, ackJSON, id, pending)
	} else {
		res, err = tx.Exec(`UPDATE agents SET last_ack=?,last_error=? WHERE id=? AND desired_v2=?`, ackJSON, ackErr, id, pending)
	}
	if err != nil {
		return false, nil, err
	}
	n, err := res.RowsAffected()
	if err != nil || n == 0 {
		return false, nil, err
	}
	var failed []EngineInstallJob
	if !ok {
		note := "desired document rejected"
		if ackErr != "" {
			note += ": " + ackErr
		}
		rows, e := tx.Query(`UPDATE engine_install_jobs SET state='failed',finished_at=?,note=? WHERE agent_id=? AND state='running'
			AND engine IN(SELECT json_extract(value,'$.id') FROM json_each(?,'$.engines') WHERE json_extract(value,'$.enabled')=1) RETURNING `+jobColumns, now, note, id, pending)
		if e != nil {
			return false, nil, e
		}
		defer rows.Close()
		for rows.Next() {
			var j EngineInstallJob
			if e = rows.Scan(&j.AgentID, &j.Engine, &j.State, &j.Percent, &j.StartedAt, &j.FinishedAt, &j.Note); e != nil {
				return false, nil, e
			}
			failed = append(failed, j)
		}
		if e = rows.Err(); e != nil {
			return false, nil, e
		}
	}
	if err = tx.Commit(); err != nil {
		return false, nil, err
	}
	return true, failed, nil
}

// The source may be an old, partially wired DB: check tunnels directly as
// well as membership. No online/enabled filter belongs in a relationship gate.
const agentFreeOfWork = `NOT EXISTS(SELECT 1 FROM topology_members m WHERE m.server_id=agents.server_id)
	AND NOT EXISTS(SELECT 1 FROM tunnels t WHERE agents.server_id IN(t.local_server_id,t.remote_server_id))
	AND NOT EXISTS(SELECT 1 FROM engine_install_jobs j WHERE j.agent_id=agents.id AND j.state='running')`

// AgentDecommissionPreflight reads an exact SQLite snapshot. Acceptance of
// this check alone is never authority to remove credentials or host files.
func (s *Store) AgentDecommissionPreflight(id string) error {
	var free bool
	err := s.db.QueryRow(`SELECT (`+agentFreeOfWork+`) AND desired_v2='' FROM agents WHERE id=?`, id).Scan(&free)
	if err != nil {
		return wrapNotFound(err)
	}
	if !free {
		return fmt.Errorf("%w: agent has membership, tunnel or pending work", ErrRelationship)
	}
	return nil
}

func (s *Store) LinkAgentServer(agentID string, serverID int64) error {
	res, err := s.db.Exec(`UPDATE agents SET server_id=?2 WHERE id=?1
		AND (server_id IS ?2 OR `+agentFreeOfWork+`)
		AND NOT EXISTS(SELECT 1 FROM agents other WHERE other.server_id=?2 AND other.id<>?1)`, agentID, nullInt(serverID))
	if err != nil {
		return wrapFK(err)
	}
	if err = requireRow(res); err == ErrNotFound {
		if _, e := s.GetAgent(agentID); e != nil {
			return e
		}
		return fmt.Errorf("%w: detach dependencies first and choose an unclaimed server", ErrRelationship)
	}
	return err
}

// MarkStaleAgents flips agents whose last_seen is older than staleAfter to
// offline (panel keeps every other field — an agent drop must never lose
// state). Returns the number of rows flipped.
func (s *Store) MarkStaleAgents(staleAfter time.Duration) (int64, error) {
	res, err := s.db.Exec(`UPDATE agents SET status = 'offline' WHERE status = 'online' AND last_seen > 0 AND last_seen < ?`,
		time.Now().Add(-staleAfter).Unix())
	if err != nil {
		return 0, err
	}
	return res.RowsAffected()
}

// ---- audit ----------------------------------------------------------------

// Audit is the paged audit reader for the mesh API.
func (s *Store) Audit(limit int) ([]AuditEntry, error) {
	if limit <= 0 || limit > 500 {
		limit = 100
	}
	return scanList(s, `SELECT id, at, actor, action, detail FROM audit_log ORDER BY id DESC LIMIT ?`,
		func(e *AuditEntry) []any {
			return []any{&e.ID, &e.At, &e.Actor, &e.Action, &e.Detail}
		}, limit)
}

// ---- traffic usage ---------------------------------------------------------

// Usage is an aggregated byte view over traffic_samples. Values are REAL
// bytes summed from consecutive-sample deltas; a counter reset (current <
// previous) contributes the current value with a zero base, mirroring the
// hub's rate derivation — a reboot can never double-count.
type Usage struct {
	WireRx    uint64 `json:"wire_rx"`
	WireTx    uint64 `json:"wire_tx"`
	PayloadRx uint64 `json:"payload_rx"`
	PayloadTx uint64 `json:"payload_tx"`
}

func (u Usage) add(o Usage) Usage {
	u.WireRx += o.WireRx
	u.WireTx += o.WireTx
	u.PayloadRx += o.PayloadRx
	u.PayloadTx += o.PayloadTx
	return u
}

// TunnelUsage sums the deltas of one tunnel's samples with `at` in
// (fromAt, toAt]. Every reporter (agent) is an independent counter
// stream; unknown counters must never invent bytes: the wire view is
// gated by counters_known, the payload view by payload_known.
func (s *Store) TunnelUsage(tunnelID int64, fromAt, toAt int64) (Usage, error) {
	all, _, err := s.TunnelUsageDetailed(tunnelID, fromAt, toAt)
	return all, err
}

// TunnelUsageDetailed returns (all, iran) usage for one tunnel. `iran`
// sums only the streams reported by agents whose registry role is 'iran'
// — the Iran DC's billable view (download into Iran = the iran-side
// agent's wire rx). Legacy rows (agent_id ”) stay in the all view only.
func (s *Store) TunnelUsageDetailed(tunnelID int64, fromAt, toAt int64) (Usage, Usage, error) {
	rows, err := s.db.Query(`SELECT ts.at, ts.agent_id, COALESCE(a.role,''),
		ts.wire_rx, ts.wire_tx, ts.payload_rx, ts.payload_tx, ts.counters_known, ts.payload_known
		FROM traffic_samples ts LEFT JOIN agents a ON a.id = ts.agent_id
		WHERE ts.tunnel_id = ? AND ts.at > ? AND ts.at <= ? ORDER BY ts.agent_id, ts.at`, tunnelID, fromAt, toAt)
	if err != nil {
		return Usage{}, Usage{}, err
	}
	defer rows.Close()
	// Retention fallback: the raw samples older than the retention window
	// are pruned after being folded into traffic_hourly — when the window
	// holds NO raw rows, serve the period from the hourly rollups (the
	// prune must never make history read as zero bytes).
	hadRows := false
	var all, iran Usage
	acc := usageAccum{}
	iranAcc := usageAccum{}
	curAgent, curRole := "", ""
	for rows.Next() {
		hadRows = true
		var at, rx, tx, prx, ptx int64
		var agent, role string
		var wireKnown, payloadKnown bool
		if err := rows.Scan(&at, &agent, &role, &rx, &tx, &prx, &ptx, &wireKnown, &payloadKnown); err != nil {
			return Usage{}, Usage{}, err
		}
		if agent != curAgent {
			// New reporter stream: flush the finished one, reset the bases.
			all = all.add(acc.usage)
			iran = iran.add(iranAcc.usage)
			acc, iranAcc = usageAccum{}, usageAccum{}
			curAgent, curRole = agent, role
		}
		acc.ingest(rx, tx, prx, ptx, wireKnown, payloadKnown)
		if curRole == "iran" {
			iranAcc.ingest(rx, tx, prx, ptx, wireKnown, payloadKnown)
		}
	}
	if err := rows.Err(); err != nil {
		return Usage{}, Usage{}, err
	}
	all = all.add(acc.usage)
	iran = iran.add(iranAcc.usage)
	if !hadRows {
		// The retention fallback: old periods read from the hourly
		// rollups (the raw rows were pruned after folding).
		return s.HourlyUsageDetailed([]int64{tunnelID}, fromAt, toAt)
	}
	return all, iran, nil
}

// usageAccum accumulates one reporter's delta stream with independent
// bases for the wire and payload views (a sample whose counters are
// unknown resets that view's base; the other view keeps accumulating).
type usageAccum struct {
	usage                            Usage
	prevRX, prevTX, prevPRX, prevPTX int64
	haveWire, havePayload            bool
}

func (a *usageAccum) ingest(rx, tx, prx, ptx int64, wireKnown, payloadKnown bool) {
	if wireKnown {
		if a.haveWire {
			a.usage.WireRx += deltaUint(a.prevRX, rx)
			a.usage.WireTx += deltaUint(a.prevTX, tx)
		} else {
			// First known sample of the stream/window: nothing to subtract,
			// so its counters are the usage (same zero-base rule as a reset).
			a.usage.WireRx += uint64(rx)
			a.usage.WireTx += uint64(tx)
			a.haveWire = true
		}
		a.prevRX, a.prevTX = rx, tx
	} else {
		a.haveWire = false // wire counters unreadable: reset the wire base
	}
	if payloadKnown {
		if a.havePayload {
			a.usage.PayloadRx += deltaUint(a.prevPRX, prx)
			a.usage.PayloadTx += deltaUint(a.prevPTX, ptx)
		} else {
			a.usage.PayloadRx += uint64(prx)
			a.usage.PayloadTx += uint64(ptx)
			a.havePayload = true
		}
		a.prevPRX, a.prevPTX = prx, ptx
	} else {
		a.havePayload = false
	}
}

func deltaUint(prev, cur int64) uint64 {
	if cur >= prev {
		return uint64(cur - prev)
	}
	return uint64(cur) // counter reset (reboot): zero base, never negative
}

// UsageForTunnels aggregates usage across a set of tunnels (server /
// datacenter / topology views).
func (s *Store) UsageForTunnels(tunnelIDs []int64, fromAt, toAt int64) (Usage, error) {
	all, _, err := s.UsageForTunnelsDetailed(tunnelIDs, fromAt, toAt)
	return all, err
}

// UsageForTunnelsDetailed is UsageForTunnels with the Iran-side billable
// view summed across the same tunnels.
func (s *Store) UsageForTunnelsDetailed(tunnelIDs []int64, fromAt, toAt int64) (Usage, Usage, error) {
	var all, iran Usage
	for _, id := range tunnelIDs {
		u, ir, err := s.TunnelUsageDetailed(id, fromAt, toAt)
		if err != nil {
			return all, iran, err
		}
		all = all.add(u)
		iran = iran.add(ir)
	}
	return all, iran, nil
}

// PruneTrafficSamples drops samples older than keepBefore (retention).
func (s *Store) PruneTrafficSamples(keepBefore int64) (int64, error) {
	res, err := s.db.Exec(`DELETE FROM traffic_samples WHERE at < ?`, keepBefore)
	if err != nil {
		return 0, err
	}
	return res.RowsAffected()
}

// ---- helpers ---------------------------------------------------------------

func requireRow(res sql.Result) error {
	n, err := res.RowsAffected()
	if err != nil {
		return err
	}
	if n == 0 {
		return ErrNotFound
	}
	return nil
}

// wrapFK turns FOREIGN KEY constraint failures into a user-actionable
// error (the REST layer maps it to 409).
func wrapFK(err error) error {
	if err != nil && strings.Contains(strings.ToLower(err.Error()), "foreign key") {
		return fmt.Errorf("referenced by other records (delete or re-link them first): %v", err)
	}
	return err
}

func validJSONOrEmpty(s string) error {
	if strings.TrimSpace(s) == "" {
		return nil
	}
	return validJSON(s)
}

// validJSON reports whether s parses as a JSON value.
func validJSON(s string) error {
	var v any
	return json.Unmarshal([]byte(s), &v)
}

// CanonicalAgentAddress normalizes literal address evidence only. Never
// resolve a hostname or confuse a mapped IPv4 with a second IPv6 address.
func CanonicalAgentAddress(raw string) string {
	a, err := netip.ParseAddr(strings.TrimSpace(raw))
	if err != nil || a.Zone() != "" {
		return ""
	}
	a = a.Unmap()
	if !a.IsGlobalUnicast() {
		return ""
	}
	return a.String()
}

// Keep registry-backed writes on one physical SQLite connection through
// COMMIT cleanup. A rejected deferred FK leaves SQLite in the transaction,
// even after database/sql has marked the Tx done.
func (s *Store) withIdentityTx(write func(*sql.Tx) error) error {
	ctx := context.Background()
	conn, err := s.db.Conn(ctx)
	if err != nil {
		return err
	}
	defer conn.Close()
	tx, err := conn.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if err = write(tx); err != nil {
		return err
	}
	if err = tx.Commit(); err != nil {
		if _, e := conn.ExecContext(ctx, `ROLLBACK`); e != nil {
			_ = conn.Raw(func(any) error { return driver.ErrBadConn })
		}
		return err
	}
	return nil
}

// Run after taking the SQLite writer lock. The current agent may use its
// own linked server address, but must not claim another inventory record.
func checkIdentityInventory(tx *sql.Tx, id, wantName, wantIP string) error {
	rows, err := tx.Query(`SELECT name,address,'' FROM servers WHERE id IS NOT (SELECT server_id FROM agents WHERE id=?1)
		UNION ALL SELECT name,public_ip,public_ip_override FROM agents WHERE id<>?1`, id)
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var name, ip, override string
		if err = rows.Scan(&name, &ip, &override); err != nil {
			return err
		}
		if (wantName != "" && SameDisplayName(name, wantName)) || (wantIP != "" && (CanonicalAgentAddress(ip) == wantIP || CanonicalAgentAddress(override) == wantIP)) {
			return ErrNameConflict
		}
	}
	return rows.Err()
}

// EnrollIdentity inserts only an unlinked identity. The first statement
// takes the SQLite writer lock, so inventory validation and token/registry
// publication see exactly the state against which this insert will commit.
func (s *Store) EnrollIdentity(a Agent, dcName string, publish func(Datacenter) error) error {
	return s.withIdentityTx(func(tx *sql.Tx) error {
		if _, err := tx.Exec(`INSERT INTO agents(id,name,role,country,status,version,hostname,arch,os,public_ip) VALUES(?,?,?,?,?,?,?,?,?,?)`, a.ID, a.Name, a.Role, a.Country, a.Status, a.Version, a.Hostname, a.Arch, a.OS, a.PublicIP); err != nil {
			return err
		}
		if err := checkIdentityInventory(tx, a.ID, a.Name, a.PublicIP); err != nil {
			return err
		}
		var dc Datacenter
		if dcName != "" {
			drs, e := tx.Query(`SELECT id,name,kind,datacenter_en FROM datacenters`)
			if e != nil {
				return e
			}
			for drs.Next() {
				var candidate Datacenter
				if e = drs.Scan(&candidate.ID, &candidate.Name, &candidate.Kind, &candidate.DatacenterEN); e != nil {
					drs.Close()
					return e
				}
				if SameDisplayName(candidate.Name, dcName) {
					if dc.ID != 0 || candidate.Kind != a.Role {
						drs.Close()
						return fmt.Errorf("%w: datacenter is ambiguous or belongs to a different role", ErrRelationship)
					}
					dc = candidate
				}
			}
			if e = drs.Err(); e != nil {
				drs.Close()
				return e
			}
			drs.Close()
			if dc.ID == 0 {
				dc.Name, dc.Kind = dcName, a.Role
				err := tx.QueryRow(`INSERT INTO datacenters(name,kind,created_at) VALUES(?,?,?) RETURNING id`, dc.Name, dc.Kind, time.Now().Unix()).Scan(&dc.ID)
				if err != nil {
					return err
				}
			}
		}
		return publish(dc)
	})
}

func (s *Store) ChangeAgentOverride(id, ip string, save func() error) error {
	if ip != "" {
		canonical := CanonicalAgentAddress(ip)
		if canonical == "" {
			return fmt.Errorf("invalid address override")
		}
		ip = canonical
	}
	return s.withIdentityTx(func(tx *sql.Tx) error {
		res, err := tx.Exec(`UPDATE agents SET public_ip_override=? WHERE id=?`, ip, id)
		if err != nil {
			return err
		}
		if err = requireRow(res); err != nil {
			return err
		}
		if err = checkIdentityInventory(tx, id, "", ip); err != nil {
			return err
		}
		if save != nil {
			return save()
		}
		return nil
	})
}

// SameDisplayName compares user-facing names, not immutable IDs. Do not
// rename old records: case folding and Unicode whitespace are lookup rules.
func SameDisplayName(a, b string) bool {
	return strings.EqualFold(strings.Join(strings.Fields(a), " "), strings.Join(strings.Fields(b), " "))
}

// Call after the prospective write, under the same SQLite writer transaction.
func checkOtherNames(tx *sql.Tx, query string, id any, name string) error {
	rows, err := tx.Query(query, id)
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var other string
		if err = rows.Scan(&other); err != nil {
			return err
		}
		if SameDisplayName(other, name) {
			return ErrNameConflict
		}
	}
	return rows.Err()
}

func (s *Store) SetAgentName(id, name string) error { return s.ChangeAgentIdentity(id, &name, nil) }
func (s *Store) DeleteAgent(id string) error        { return s.ChangeAgentIdentity(id, nil, nil) }

// ChangeAgentIdentity checks and writes the SQLite mirror before asking the
// caller to save its registry. A denied write, or a failed registry save,
// leaves both intact. A nil name requests deletion, never a cascade.
func (s *Store) ChangeAgentIdentity(id string, name *string, save func() error) error {
	return s.withIdentityTx(func(tx *sql.Tx) error {
		var err error
		var res sql.Result
		if name == nil {
			res, err = tx.Exec(`DELETE FROM agents WHERE id=? AND `+agentFreeOfWork, id)
		} else {
			if strings.TrimSpace(*name) == "" {
				return fmt.Errorf("agent name required")
			}
			res, err = tx.Exec(`UPDATE agents SET name=? WHERE id=?`, *name, id)
		}
		if err != nil {
			return wrapFK(err)
		}
		if err = requireRow(res); err != nil {
			if err == ErrNotFound && name == nil {
				var n int
				if e := tx.QueryRow(`SELECT COUNT(*) FROM agents WHERE id=?`, id).Scan(&n); e != nil {
					return e
				}
				if n != 0 {
					return fmt.Errorf("%w: detach memberships and remove tunnel or install dependencies first", ErrRelationship)
				}
			}
			return err
		}
		if name != nil {
			if err = checkIdentityInventory(tx, id, *name, ""); err != nil {
				return err
			}
		}
		if save != nil {
			return save()
		}
		return nil
	})
}
