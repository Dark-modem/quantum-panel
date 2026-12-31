package panel

// uiapi_agents_topologies_tunnels_integration_test.go — cross-resource
// integration coverage for the three main UI list reads (agents,
// topologies, tunnels). The neighbouring tests pin each list's empty,
// seeded and store-error states in isolation; this file pins that the
// three lists AGREE with each other in one seeded world and that the
// identifiers a list returns (agent id, topology id, tunnel_key)
// resolve through the matching detail endpoints to the same rows.

import (
	"fmt"
	"testing"
)

func TestUIAgentsTopologiesTunnelsIntegrationSeeded(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, agFr := uiSeedWorld(t, s)
	c := meshSession(t)

	// Agents list: both seeded agents, linked, naming the topology.
	agentRows := meshGetMap(t, c, srv, "/api/ui/agents")["agents"].([]any)
	if len(agentRows) != 2 {
		t.Fatalf("agents: %v", agentRows)
	}
	agentsByID := map[string]map[string]any{}
	for _, raw := range agentRows {
		row := raw.(map[string]any)
		agentsByID[row["id"].(string)] = row
		if row["linked"] != true {
			t.Fatalf("seeded agent must be linked: %v", row)
		}
		topos, ok := row["topologies"].([]any)
		if !ok || len(topos) != 1 || topos[0] != "main" {
			t.Fatalf("agent topologies must name main: %v", row)
		}
	}
	if agentsByID[agIr]["role"] != "iran" || agentsByID[agFr]["role"] != "foreign" {
		t.Fatalf("agent roles: %v", agentsByID)
	}

	// Topologies list: the one seeded topology with both tunnels.
	topoRows := meshGetMap(t, c, srv, "/api/ui/topologies")["topologies"].([]any)
	if len(topoRows) != 1 {
		t.Fatalf("topologies: %v", topoRows)
	}
	topoRow := topoRows[0].(map[string]any)
	topoID := topoRow["id"].(float64)
	if topoID <= 0 || topoRow["name"] != "main" || topoRow["enabled"] != true {
		t.Fatalf("topology row: %v", topoRow)
	}

	// Tunnels list: both tunnels, each pointing back at that topology.
	tunnelRows := meshGetMap(t, c, srv, "/api/ui/tunnels")["tunnels"].([]any)
	if len(tunnelRows) != 2 {
		t.Fatalf("tunnels: %v", tunnelRows)
	}
	// The topology's tunnel_count and the tunnels list must agree.
	if topoRow["tunnel_count"].(float64) != float64(len(tunnelRows)) {
		t.Fatalf("tunnel_count %v disagrees with tunnels list %v",
			topoRow["tunnel_count"], tunnelRows)
	}
	tunnelKeys := map[string]bool{}
	for _, raw := range tunnelRows {
		row := raw.(map[string]any)
		tunnelKeys[row["tunnel_key"].(string)] = true
		ref := row["topology"].(map[string]any)
		if ref["id"].(float64) != topoID || ref["name"] != "main" {
			t.Fatalf("tunnel topology ref disagrees with topologies list: %v", row)
		}
		if row["engine"] != "chisel" {
			t.Fatalf("tunnel row: %v", row)
		}
	}
	if !tunnelKeys["tl-a"] || !tunnelKeys["tl-b"] {
		t.Fatalf("tunnel keys: %v", tunnelKeys)
	}

	// Every identifier the lists returned resolves via its detail read.
	for id := range agentsByID {
		d := meshGetMap(t, c, srv, "/api/ui/agents/"+id)
		ag := d["agent"].(map[string]any)
		if ag["id"] != id || ag["linked"] != true {
			t.Fatalf("agent detail for list id %s: %v", id, ag)
		}
		if topos := d["topologies"].([]any); len(topos) != 1 {
			t.Fatalf("agent detail topologies for %s: %v", id, topos)
		}
	}

	td := meshGetMap(t, c, srv, fmt.Sprintf("/api/ui/topologies/%d", int64(topoID)))
	topo := td["topology"].(map[string]any)
	if topo["id"].(float64) != topoID || topo["name"] != "main" {
		t.Fatalf("topology detail: %v", topo)
	}
	detailTunnels := td["tunnels"].([]any)
	if len(detailTunnels) != len(tunnelRows) {
		t.Fatalf("topology detail tunnels %v disagree with tunnels list %v",
			detailTunnels, tunnelRows)
	}
	for _, raw := range detailTunnels {
		if !tunnelKeys[raw.(map[string]any)["tunnel_key"].(string)] {
			t.Fatalf("topology detail tunnel not in tunnels list: %v", raw)
		}
	}
	if total := td["totals"].(map[string]any)["tunnels"].(map[string]any)["total"]; total.(float64) != 2 {
		t.Fatalf("topology detail totals: %v", td["totals"])
	}

	for key := range tunnelKeys {
		d := meshGetMap(t, c, srv, "/api/ui/tunnels/"+key)
		tun := d["tunnel"].(map[string]any)
		if tun["tunnel_key"] != key || tun["engine"] != "chisel" {
			t.Fatalf("tunnel detail for list key %s: %v", key, tun)
		}
		ref := tun["topology"].(map[string]any)
		if ref["id"].(float64) != topoID || ref["name"] != "main" {
			t.Fatalf("tunnel detail topology ref for %s: %v", key, ref)
		}
	}
}

func TestUIAgentsTopologiesTunnelsIntegrationEmptyAndStoreError(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)

	// Empty world: all three main lists answer 200 + [] together —
	// never null, never fabricated rows.
	for path, key := range map[string]string{
		"/api/ui/agents":     "agents",
		"/api/ui/topologies": "topologies",
		"/api/ui/tunnels":    "tunnels",
	} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status != 200 {
			t.Fatalf("%s: status %d: %s", path, status, body[key])
		}
		if got := string(body[key]); got != "[]" {
			t.Fatalf("%s: empty state must be [], got %s", path, got)
		}
	}

	// Broken store: all three lists fail loudly with the UI error
	// envelope, so an error can never be read as an empty world.
	if err := meshStoreMust(t).Close(); err != nil {
		t.Fatal(err)
	}
	for _, path := range []string{"/api/ui/agents", "/api/ui/topologies", "/api/ui/tunnels"} {
		status, body := uiListRaw(t, c, srv.URL, path)
		if status == 200 {
			t.Fatalf("%s: store error must be non-200, got 200: %v", path, body)
		}
		if got := string(body["error_code"]); got != `"E-STORE"` {
			t.Fatalf("%s: error_code must be E-STORE, got %s", path, got)
		}
		if _, ok := body["ui"]; !ok {
			t.Fatalf("%s: missing UI error envelope: %v", path, body)
		}
	}
}
