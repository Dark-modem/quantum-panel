package panel

import "testing"

// Discovery contract: draft releases never win, the newest
// non-draft tag per core wins, and rows are sorted by core name.
func TestDiscoverCoresDraftContract(t *testing.T) {
	rows := discoverCores([]ghRelease{
		{Tag: "frp-v0.62.0", Draft: true},
		{Tag: "frp-v0.61.2"},
		{Tag: "frp-v0.61.10"},
		{Tag: "ctunnel-v0.4.2"},
		{Tag: "not-a-core-tag"},
	})
	if len(rows) != 2 || rows[0].Core != "ctunnel" || rows[1].Core != "frp" {
		t.Fatalf("rows = %+v, want [ctunnel frp]", rows)
	}
	if rows[1].LatestVersion != "0.61.10" {
		t.Errorf("frp latest = %q, want 0.61.10 (draft 0.62.0 skipped)", rows[1].LatestVersion)
	}
	if got := discoverCores(nil); got != nil {
		t.Errorf("empty discovery = %v, want nil", got)
	}
}
