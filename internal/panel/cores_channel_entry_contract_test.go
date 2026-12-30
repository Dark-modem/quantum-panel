package panel

import "testing"

// Channel entry contract: a catalog entry is selectable only when
// its artifact name is exactly <core>-linux-<arch>.tar.gz; a
// mismatched name (wrong core or arch) is never selected, and an
// absent entry selects nothing.
func TestSelectCoreChannelEntryNameContract(t *testing.T) {
	mk := func(name string) *releaseChannelCatalog {
		return &releaseChannelCatalog{entries: map[releaseChannelSelector]releaseChannelEntry{
			{"core/frp", "stable", "linux", "amd64"}: {Name: name},
		}}
	}
	if e, ok := selectCoreChannelEntry(mk("frp-linux-amd64.tar.gz"), "frp", "stable", "amd64"); !ok || e.Name != "frp-linux-amd64.tar.gz" {
		t.Errorf("exact name = %v,%v want selected", e, ok)
	}
	for _, name := range []string{"frp-linux-arm64.tar.gz", "gost-linux-amd64.tar.gz", "frp-linux-amd64.zip", ""} {
		if _, ok := selectCoreChannelEntry(mk(name), "frp", "stable", "amd64"); ok {
			t.Errorf("name %q must not be selected for frp/amd64", name)
		}
	}
	if _, ok := selectCoreChannelEntry(&releaseChannelCatalog{}, "frp", "stable", "amd64"); ok {
		t.Error("empty catalog must not select an entry")
	}
}
