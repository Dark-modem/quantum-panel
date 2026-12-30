package panel

import "testing"

// Latest version contract: latest_version drops the v prefix
// while latest_tag keeps the full tag.
func TestCoresLatestVersionContract(t *testing.T) {
	rows := discoverCores([]ghRelease{{Tag: "frp-v0.61.2"}})
	if len(rows) != 1 {
		t.Fatalf("rows = %v", rows)
	}
	if rows[0].LatestTag != "frp-v0.61.2" || rows[0].LatestVersion != "0.61.2" {
		t.Errorf("row = %+v", rows[0])
	}
}
