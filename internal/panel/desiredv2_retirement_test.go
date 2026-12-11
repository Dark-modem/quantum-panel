package panel

import (
	"encoding/json"
	"fmt"
	"strconv"
	"strings"
	"testing"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
	"github.com/Dark-modem/quantum-protocol"
)

func TestDesiredV2RetiresLastTunnel(t *testing.T) {
	for _, name := range []string{"disable-live", "delete-offline", "disable-topology"} {
		t.Run(name, func(t *testing.T) {
			f := e2eSetup(t)
			topoID := offlineSeed(t, f, "retire-last")
			tunnels, err := f.s.ListTunnels(topoID)
			if err != nil || len(tunnels) != 1 {
				t.Fatalf("fixture: want one tunnel, got %d (%v)", len(tunnels), err)
			}
			if _, err := f.s.CreateForwardRule(store.ForwardRule{TopologyID: &topoID, LocalServerID: f.iran[0],
				ListenPort: 18080, Proto: "tcp", Enabled: true}); err != nil {
				t.Fatal(err)
			}
			id, key := f.enrollLinkCatalog(t, "retire-last", f.iran[0])
			if err := f.s.SetAgentEngineDesired(id, "fake", true); err != nil {
				t.Fatal(err)
			}
			fa := dialFakeAgentV2(t, f.srv, id, key)
			agentTestWaitFor(t, "hello catalog persisted", func() bool {
				return strings.Contains(readDesiredState(t, f.s, id).EngineCatalog, `"id":"fake"`)
			})
			path := "/api/mesh/agents/" + id + "/push"
			push := meshPut(t, f.client, f.srv, "POST", path, nil)
			if push["pushed"] != true {
				t.Fatal("initial mesh state was not sent")
			}
			_ = fa.ws.SetReadDeadline(time.Now().Add(5 * time.Second))
			active := fa.readDesired()
			if len(active.Tunnels) != 1 || len(active.Forwards) != 1 || len(active.TargetGroups) != 1 || active.Self == nil {
				t.Fatal("initial revision must carry the tunnel, its forwarding policy, and self")
			}
			fa.ack(active, true, "")
			waitApplied := func(revision string) {
				t.Helper()
				agentTestWaitFor(t, "desired revision applied", func() bool {
					v := readDesiredState(t, f.s, id)
					var applied protocol.DesiredV2
					return v.DesiredV2 == "" && json.Unmarshal([]byte(v.AppliedV2), &applied) == nil && applied.Revision == revision
				})
			}
			waitApplied(active.Revision)

			// Each side must be pushed independently, even when the same row was edited.
			peer, _ := f.enrollLinkCatalog(t, "other-agent", f.foreign[0])
			pushOfflineDesired(t, f.s, peer)
			peerBefore := readDesiredState(t, f.s, peer)
			tunnelPath := fmt.Sprintf("/api/mesh/tunnels/%d", tunnels[0].ID)
			switch name {
			case "disable-live":
				meshPut(t, f.client, f.srv, "PATCH", tunnelPath, map[string]any{"enabled": false})
			case "delete-offline":
				fa.ws.Close()
				agentTestWaitFor(t, "session removed from hub", func() bool { return !agentHubOnline(id) })
				meshPut(t, f.client, f.srv, "DELETE", tunnelPath, nil)
			case "disable-topology":
				meshPut(t, f.client, f.srv, "PATCH", fmt.Sprintf("/api/mesh/topologies/%d", topoID), map[string]any{"enabled": false})
				// The retired tunnel must not block the push on engine readiness.
				if err := f.s.SetAgentEngineDesired(id, "matrix", false); err != nil {
					t.Fatal(err)
				}
			}
			result := meshPut(t, f.client, f.srv, "POST", path, nil)
			offline := name == "delete-offline"
			if result["pushed"] != !offline || (result["queued"] == true) != offline {
				t.Fatalf("retiring the last tunnel must send or queue a replacement: %v", result)
			}
			if got := readDesiredState(t, f.s, peer); got != peerBefore {
				t.Fatal("pushing one endpoint changed the other agent's desired state")
			}
			if offline {
				fa = dialFakeAgentV2(t, f.srv, id, key)
			}
			_ = fa.ws.SetReadDeadline(time.Now().Add(5 * time.Second))
			retired := fa.readDesired()
			if retired.Revision != result["revision"] || !protocol.RevisionNewer(retired.Revision, active.Revision) ||
				len(retired.Tunnels) != 0 || len(retired.Forwards) != 0 || len(retired.TargetGroups) != 0 ||
				retired.Self == nil || *retired.Self != *active.Self {
				t.Fatal("agent must receive a newer empty tunnel/forward set for the same server")
			}
			engines := map[string]bool{}
			for _, e := range retired.Engines {
				engines[e.ID] = e.Enabled
			}
			if !engines["fake"] || engines["matrix"] {
				t.Fatal("retirement must preserve explicit engine settings; matrix has no default-on")
			}
			fa.ack(retired, true, "")
			waitApplied(retired.Revision)
			assertNoDesiredPush(t, meshPut(t, f.client, f.srv, "POST", path, nil))
		})
	}
}

func TestDesiredV2SupersedesUnackedTunnel(t *testing.T) {
	for _, firstSession := range []bool{false, true} {
		t.Run(fmt.Sprintf("first-session=%t", firstSession), func(t *testing.T) {
			s := engineSyncFixture(t)
			const id = "agt_es"
			if firstSession {
				if err := s.SetAgentV2Session(id, protocol.ProtoVersionV1, ""); err != nil {
					t.Fatal(err)
				}
				desiredFixtureSQL(t, s, `UPDATE agents SET last_seen = 0 WHERE id = ?`, id)
			}
			active := pushOfflineDesired(t, s, id)
			tu, err := s.GetTunnelByKey("tl_es_1")
			if err != nil {
				t.Fatal(err)
			}
			tu.Enabled = false
			if err := s.UpdateTunnel(tu); err != nil {
				t.Fatal(err)
			}
			retired := pushOfflineDesired(t, s, id)
			if len(retired.Tunnels) != 0 || !protocol.RevisionNewer(retired.Revision, active.Revision) {
				t.Fatal("empty desired must supersede a potentially in-flight tunnel, even without an ACK")
			}
			before := readDesiredState(t, s, id)
			if matched, err := s.AckDesiredV2(id, active.Revision, true, ""); err != nil || matched {
				t.Fatalf("late ACK must not acknowledge a superseding revision: matched=%t (%v)", matched, err)
			}
			if _, err := compileAndPushAgent(s, id); err != nil {
				t.Fatal(err)
			}
			if got := readDesiredState(t, s, id); got != before {
				t.Fatal("late ACK or unchanged offline push replaced the queued retirement")
			}
		})
	}
}

func TestDesiredV2RevertSupersedesDifferentPending(t *testing.T) {
	s := engineSyncFixture(t)
	const id = "agt_es"
	active := pushOfflineDesired(t, s, id)
	ackDesiredForTest(t, s, id, active.Revision)
	// A queued empty document may already be on the wire without an ACK.
	// Put it ahead of the wall clock, as can happen after a clock correction.
	retired := active
	retired.Revision = "9999999999999999999"
	retired.Tunnels = nil
	retired.Balancing = &protocol.BalancingPolicy{HealthCheck: meshDefaultHealth(), Failover: meshDefaultFailover()}
	if err := s.SetPendingDesiredV2(id, docWithRevision(&retired)); err != nil {
		t.Fatal(err)
	}
	reverted := pushOfflineDesired(t, s, id)
	if !protocol.RevisionNewer(reverted.Revision, retired.Revision) || !desiredEqual(docWithRevision(&reverted), docWithRevision(&active)) {
		t.Fatal("re-enabling the ACKed tunnel must supersede the queued retirement with a newer revision")
	}
}

func TestDesiredV2PreservesQueueOnUncertainInput(t *testing.T) {
	for _, name := range []string{"unlinked", "relinked", "missing-self", "pending-for-other-server", "malformed-pending",
		"tunnel-read", "topology-read", "missing-engine-among-valid-tunnels", "peer-read", "engine-flags-read", "forwards-read",
		"weights-read", "artifacts-read"} {
		t.Run(name, func(t *testing.T) {
			s := engineSyncFixture(t)
			const id = "agt_es"
			tu, err := s.GetTunnelByKey("tl_es_1")
			if err != nil {
				t.Fatal(err)
			}
			if _, err := s.CreateForwardRule(store.ForwardRule{TopologyID: &tu.TopologyID, LocalServerID: tu.LocalServerID,
				ListenPort: 18080, Proto: "tcp", Enabled: true}); err != nil {
				t.Fatal(err)
			}
			if name == "missing-engine-among-valid-tunnels" {
				addTunnel(t, s, "tl_es_2", tu.TopologyID, tu.LocalServerID, tu.RemoteServerID, "matrix", true)
			}
			if name == "weights-read" {
				if err := s.SetWeightPolicy(tu.TopologyID, 0, 0, tu.ID, 5); err != nil {
					t.Fatal(err)
				}
			}
			if name == "artifacts-read" {
				tu.Engine = "chisel"
				if err := s.UpdateTunnel(tu); err != nil {
					t.Fatal(err)
				}
				seedArtifact(t, s, "chisel", "amd64", "1.1", 100)
			}
			active := pushOfflineDesired(t, s, id)
			ackDesiredForTest(t, s, id, active.Revision)
			if err := s.SetAgentEngineDesired(id, "fake", true); err != nil {
				t.Fatal(err)
			}
			pending := pushOfflineDesired(t, s, id)
			switch name {
			case "unlinked":
				desiredFixtureSQL(t, s, `UPDATE agents SET server_id = NULL WHERE id = ?`, id)
			case "relinked":
				other, err := s.UpsertServer(store.Server{Name: "unwired", Role: "iran"})
				if err != nil {
					t.Fatal(err)
				}
				// Simulate legacy on-disk drift, not a legal operator action:
				// the guarded link API now refuses this populated source.
				desiredFixtureSQL(t, s, `UPDATE agents SET server_id=? WHERE id=?`, other, id)
			case "missing-self", "pending-for-other-server", "malformed-pending":
				if err := s.DeleteTunnel(tu.ID); err != nil {
					t.Fatal(err)
				}
				switch name {
				case "missing-self":
					pending.Self = nil
				case "pending-for-other-server":
					pending.Self.Name = "previous-link"
					pending.Tunnels[0].LocalServer = pending.Self.Name
				}
				doc := docWithRevision(&pending)
				if name == "malformed-pending" {
					doc = "invalid json"
				}
				if err := s.SetPendingDesiredV2(id, doc); err != nil {
					t.Fatal(err)
				}
			case "tunnel-read":
				desiredFixtureSQL(t, s, `ALTER TABLE tunnels RENAME TO unreadable_tunnels`)
			case "topology-read":
				desiredFixtureSQL(t, s, `ALTER TABLE topologies RENAME TO unreadable_topologies`)
			case "missing-engine-among-valid-tunnels":
				tu.Engine = ""
				if err := s.UpdateTunnel(tu); err != nil {
					t.Fatal(err)
				}
			case "peer-read":
				desiredFixtureSQL(t, s, `UPDATE servers SET created_at = 'not an integer' WHERE id = ?`, tu.RemoteServerID)
			case "engine-flags-read":
				desiredFixtureSQL(t, s, `ALTER TABLE agent_engines RENAME TO unreadable_agent_engines`)
			case "forwards-read":
				desiredFixtureSQL(t, s, `ALTER TABLE forward_rules RENAME TO unreadable_forward_rules`)
			case "weights-read":
				desiredFixtureSQL(t, s, `ALTER TABLE weight_policies RENAME TO unreadable_weight_policies`)
			case "artifacts-read":
				desiredFixtureSQL(t, s, `ALTER TABLE engine_artifacts RENAME TO unreadable_engine_artifacts`)
			}
			before := readDesiredState(t, s, id)
			res, err := compileAndPushAgent(s, id)
			if err == nil {
				assertNoDesiredPush(t, res)
			}
			if got := readDesiredState(t, s, id); got != before {
				t.Fatal("incomplete or unscoped input changed the pending or applied revision")
			}
		})
	}
}

// A push publishes under a compare-and-set, so an ACK that lands between
// its read and its write refuses it. The operator's edit must still be
// delivered: the push compiles again on the state the ACK left behind.
func TestDesiredV2PushRetriesAfterConcurrentAck(t *testing.T) {
	s := engineSyncFixture(t)
	const id = "agt_es"
	active := pushOfflineDesired(t, s, id)
	tu, err := s.GetTunnelByKey("tl_es_1")
	if err != nil {
		t.Fatal(err)
	}
	if _, err := s.CreateForwardRule(store.ForwardRule{TopologyID: &tu.TopologyID, LocalServerID: tu.LocalServerID,
		ListenPort: 18080, Proto: "tcp", Enabled: true}); err != nil {
		t.Fatal(err)
	}
	calls := 0
	compilePushQueueFn = func(s *store.Store, agentID string, serverID int64, before store.AgentV2State, doc string) (bool, error) {
		calls++
		if calls == 1 {
			ackDesiredForTest(t, s, id, active.Revision) // the agent ACKs the older revision mid-push
		}
		return s.QueueCompiledDesiredV2(agentID, serverID, before, doc)
	}
	t.Cleanup(func() { compilePushQueueFn = (*store.Store).QueueCompiledDesiredV2 })

	pushed := pushOfflineDesired(t, s, id)
	if calls != 2 {
		t.Fatalf("queue attempts: %d (want 2: the refused one, then the retry)", calls)
	}
	if !protocol.RevisionNewer(pushed.Revision, active.Revision) || len(pushed.Forwards) != 1 {
		t.Fatal("the retry must deliver the edit under a revision newer than the ACKed one")
	}
	v := readDesiredState(t, s, id)
	var applied protocol.DesiredV2
	if json.Unmarshal([]byte(v.AppliedV2), &applied) != nil || applied.Revision != active.Revision {
		t.Fatal("the concurrent ACK must survive the retried push")
	}
}

// A state that changes under every attempt is somebody else's push: this
// one gives up with a reason instead of writing over it.
func TestDesiredV2PushGivesUpWhenStateKeepsChanging(t *testing.T) {
	s := engineSyncFixture(t)
	const id = "agt_es"
	pushOfflineDesired(t, s, id)
	tu, err := s.GetTunnelByKey("tl_es_1")
	if err != nil {
		t.Fatal(err)
	}
	if _, err := s.CreateForwardRule(store.ForwardRule{TopologyID: &tu.TopologyID, LocalServerID: tu.LocalServerID,
		ListenPort: 18080, Proto: "tcp", Enabled: true}); err != nil {
		t.Fatal(err)
	}
	const rivalBase = uint64(9999999999999999900) // ahead of the wall clock, as after a clock correction
	rival := protocol.DesiredV2{Self: &protocol.SelfInfo{Name: "es-ir", Role: "iran"}}
	calls := 0
	compilePushQueueFn = func(s *store.Store, agentID string, serverID int64, before store.AgentV2State, doc string) (bool, error) {
		calls++
		rival.Revision = strconv.FormatUint(rivalBase+uint64(calls), 10) // a different document every time
		if err := s.SetPendingDesiredV2(id, docWithRevision(&rival)); err != nil {
			return false, err
		}
		return s.QueueCompiledDesiredV2(agentID, serverID, before, doc)
	}
	t.Cleanup(func() { compilePushQueueFn = (*store.Store).QueueCompiledDesiredV2 })

	res, err := compileAndPushAgent(s, id)
	if err != nil {
		t.Fatal(err)
	}
	assertNoDesiredPush(t, res)
	if calls != compilePushAttempts {
		t.Fatalf("queue attempts: %d (want %d)", calls, compilePushAttempts)
	}
	var queued protocol.DesiredV2
	v := readDesiredState(t, s, id)
	last := strconv.FormatUint(rivalBase+compilePushAttempts, 10)
	if json.Unmarshal([]byte(v.DesiredV2), &queued) != nil || queued.Revision != last {
		t.Fatalf("the last rival document (%s) must be left as it was written: %s", last, v.DesiredV2)
	}
}

func readDesiredState(t *testing.T, s *store.Store, id string) store.AgentV2State {
	t.Helper()
	v, err := s.AgentV2(id)
	if err != nil {
		t.Fatal(err)
	}
	return v
}

func pushOfflineDesired(t *testing.T, s *store.Store, id string) protocol.DesiredV2 {
	t.Helper()
	res, err := compileAndPushAgent(s, id)
	if err != nil || res["queued"] != true || res["pushed"] != false || res["revision"] == nil {
		t.Fatalf("want queued desired state, got %v (%v)", res, err)
	}
	var d protocol.DesiredV2
	if err := json.Unmarshal([]byte(readDesiredState(t, s, id).DesiredV2), &d); err != nil || d.Revision != res["revision"] {
		t.Fatalf("queue does not contain the reported revision (%v)", err)
	}
	return d
}

func ackDesiredForTest(t *testing.T, s *store.Store, id, revision string) {
	t.Helper()
	if matched, err := s.AckDesiredV2(id, revision, true, ""); err != nil || !matched {
		t.Fatalf("ACK of fixture revision did not match (%v)", err)
	}
}

func assertNoDesiredPush(t *testing.T, res map[string]any) {
	t.Helper()
	if res["pushed"] != false || res["queued"] == true || res["revision"] != nil || res["skip"] == nil {
		t.Fatalf("want skip without a new desired revision, got %v", res)
	}
}

func desiredFixtureSQL(t *testing.T, s *store.Store, query string, args ...any) {
	t.Helper()
	if _, err := s.DB().Exec(query, args...); err != nil {
		t.Fatal(err)
	}
}
