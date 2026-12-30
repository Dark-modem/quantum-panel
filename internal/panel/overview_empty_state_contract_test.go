package panel

import "testing"

// Wire: overview on an empty store is the honest empty state —
// contract pair, data_state empty, errors [], real zero counts,
// traffic windows present, and no partial_error envelope fields.
// Key set is a subset pin: queued additive blocks (sources,
// connections) must not break this contract when they merge.
func TestOverviewEmptyStateWireShape(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)
	ov := meshGetMap(t, c, srv, "/api/ui/overview")

	if ov["contract_version"] != float64(1) || ov["data_state"] != "empty" {
		t.Fatalf("contract = %v/%v (%v)", ov["contract_version"], ov["data_state"], ov)
	}
	if errs, ok := ov["errors"].([]any); !ok || len(errs) != 0 {
		t.Fatalf("errors must be [] on a healthy empty store, got %v", ov["errors"])
	}
	for _, k := range []string{"error_code", "hint"} {
		if _, has := ov[k]; has {
			t.Fatalf("%s must stay absent in the empty state: %v", k, ov)
		}
	}
	counts := ov["counts"].(map[string]any)
	tu := counts["tunnels"].(map[string]any)
	for _, k := range []string{"total", "up", "degraded", "down", "disabled"} {
		if tu[k] != float64(0) {
			t.Errorf("tunnels.%s = %v, want real 0", k, tu[k])
		}
	}
	traffic := ov["traffic"].(map[string]any)
	for _, w := range []string{"today", "7d", "30d"} {
		win, ok := traffic[w].(map[string]any)
		if !ok {
			t.Fatalf("traffic.%s missing: %v", w, traffic)
		}
		if win["billable_download_bytes"] != float64(0) {
			t.Errorf("traffic.%s billable = %v, want honest 0", w, win["billable_download_bytes"])
		}
	}
	for _, k := range []string{"generated_at", "generated_at_rfc3339", "cached",
		"resources", "host", "alerts", "pending_confirmations", "certificate"} {
		if _, has := ov[k]; !has {
			t.Errorf("overview block %q missing: %v", k, ov)
		}
	}
}
