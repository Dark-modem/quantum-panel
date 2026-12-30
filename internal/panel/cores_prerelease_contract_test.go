package panel

import "testing"

// Prerelease contract: a prerelease-shaped tag never wins
// discovery; the newest stable tag stays latest.
func TestDiscoverCoresPrereleaseContract(t *testing.T) {
	rows := discoverCores([]ghRelease{
		{Tag: "frp-v0.62.0-rc1"},
		{Tag: "frp-v0.61.2"},
	})
	if len(rows) != 1 || rows[0].LatestVersion != "0.61.2" {
		t.Fatalf("rows = %+v, want frp 0.61.2", rows)
	}
	if got := discoverCores([]ghRelease{{Tag: "frp-v0.62.0-beta.1"}}); got != nil {
		t.Errorf("prerelease-only discovery = %v, want nil", got)
	}
}
