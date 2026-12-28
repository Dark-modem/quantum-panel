package panel

import "testing"

// Wire: overview with a seeded world is the ready state — contract
// pair, data_state ready, errors [], no partial_error envelope, and
// real non-zero counts. Subset pin, like the empty state, so queued
// additive blocks do not break it when they merge.
func TestOverviewReadyStateWireShape(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)

	c := meshSession(t)
	ov := meshGetMap(t, c, srv, "/api/ui/overview")

	if ov["contract_version"] != float64(1) || ov["data_state"] != "ready" {
		t.Fatalf("contract = %v/%v (%v)", ov["contract_version"], ov["data_state"], ov)
	}
	if errs, ok := ov["errors"].([]any); !ok || len(errs) != 0 {
		t.Fatalf("errors must be [] on a healthy seeded store, got %v", ov["errors"])
	}
	for _, k := range []string{"error_code", "hint"} {
		if _, has := ov[k]; has {
			t.Fatalf("%s must stay absent in the ready state: %v", k, ov)
		}
	}
	counts := ov["counts"].(map[string]any)
	tu := counts["tunnels"].(map[string]any)
	if tu["total"] == float64(0) {
		t.Errorf("ready tunnels.total must be non-zero: %v", tu)
	}
	if counts["datacenters"].(map[string]any)["iran"] != float64(1) {
		t.Errorf("datacenters.iran = %v, want 1", counts["datacenters"])
	}
	for _, k := range []string{"generated_at", "generated_at_rfc3339", "cached",
		"resources", "host", "traffic", "alerts", "pending_confirmations", "certificate"} {
		if _, has := ov[k]; !has {
			t.Errorf("overview block %q missing: %v", k, ov)
		}
	}
}
