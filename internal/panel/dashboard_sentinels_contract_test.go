package panel

import (
	"encoding/json"
	"testing"
)

// Phase 2 dashboard sentinel contract: remaining fake/zero placeholders
// in the dashboard snapshots render as honest unknowns (null) or empty
// arrays, never sentinel values. No fake data anywhere.
func TestDashboardSnapshotAgeValue(t *testing.T) {
	if got := dashboardSnapshotAgeValue(-1); got != nil {
		t.Errorf("unknown snapshot age: got %v, want nil", got)
	}
	if got := dashboardSnapshotAgeValue(0); got != int64(0) {
		t.Errorf("fresh snapshot age: got %v, want 0", got)
	}
	if got := dashboardSnapshotAgeValue(1500); got != int64(1500) {
		t.Errorf("measured snapshot age: got %v, want 1500", got)
	}
}

func TestOverviewSumOrNil(t *testing.T) {
	if got := overviewSumOrNil(0, 0); got != nil {
		t.Errorf("no agent report: got %v, want nil", got)
	}
	if got := overviewSumOrNil(2, 60); got != 60.0 {
		t.Errorf("agents reported: got %v, want 60", got)
	}
	if got := overviewSumOrNil(1, 0); got != 0.0 {
		t.Errorf("reported zero sum: got %v, want 0", got)
	}
}

// Empty collections in the dashboard snapshot are [] on the wire, never
// null, and an unknown latency kind is null, never "".
func TestDashboardEmptyCollectionsAndKind(t *testing.T) {
	body, err := json.Marshal(map[string]any{
		"peers":        nonNil([]peerLive(nil)),
		"proxies":      nonNil([]string(nil)),
		"proxy_ports":  nonNil([]int(nil)),
		"latency_kind": nilIfEmpty(""),
	})
	if err != nil {
		t.Fatal(err)
	}
	want := `{"latency_kind":null,"peers":[],"proxies":[],"proxy_ports":[]}`
	if string(body) != want {
		t.Errorf("wire shape: got %s, want %s", body, want)
	}
}
