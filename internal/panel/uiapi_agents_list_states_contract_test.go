package panel

// uiapi_agents_list_states_contract_test.go — agents list wire states:
// empty is 200 with [] (never null), loaded lists the seeded agents,
// and a store failure is a non-200 E-STORE UI envelope, never an
// empty list pretending success. Loading is client-only; the API
// fabricates no placeholder rows.

import "testing"

func TestUIAgentsListEmptyState(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	status, body := uiListRaw(t, c, srv.URL, "/api/ui/agents")
	if status != 200 {
		t.Fatalf("status %d: %s", status, body["agents"])
	}
	if got := string(body["agents"]); got != "[]" {
		t.Fatalf("empty state must be [], got %s", got)
	}
}

func TestUIAgentsListLoadedState(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	_, _, agIr, agFr := uiSeedWorld(t, s)
	c := meshSession(t)
	rows := meshGetMap(t, c, srv, "/api/ui/agents")["agents"].([]any)
	if len(rows) != 2 {
		t.Fatalf("agents: %v", rows)
	}
	ids := map[string]bool{}
	for _, raw := range rows {
		row := raw.(map[string]any)
		ids[row["id"].(string)] = true
		if row["status"] == nil || row["status"] == "" {
			t.Fatalf("agent row missing status: %v", row)
		}
		if _, ok := row["topologies"].([]any); !ok {
			t.Fatalf("agent row topologies must be a list: %v", row)
		}
	}
	if !ids[agIr] || !ids[agFr] {
		t.Fatalf("agent ids: %v want %s and %s", ids, agIr, agFr)
	}
}

func TestUIAgentsListStoreErrorState(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	c := meshSession(t)
	if _, err := s.DB().Exec("DROP TABLE agents"); err != nil {
		t.Fatal(err)
	}
	status, body := uiListRaw(t, c, srv.URL, "/api/ui/agents")
	if status == 200 || string(body["error_code"]) != `"E-STORE"` || body["ui"] == nil {
		t.Fatalf("store failure must be non-200 E-STORE with UI envelope, got %d %s", status, body["error_code"])
	}
}
