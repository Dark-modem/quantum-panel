package panel

import "testing"

// Channel name contract: only known channels select entries.
func TestCoresChannelNameContract(t *testing.T) {
	catalog := &releaseChannelCatalog{entries: map[releaseChannelSelector]releaseChannelEntry{
		{"core/frp", "stable", "linux", "amd64"}: {Name: "frp-linux-amd64.tar.gz"},
	}}
	if _, ok := selectCoreChannelEntry(catalog, "frp", "beta", "amd64"); ok {
		t.Error("unknown channel must not select")
	}
	if _, ok := selectCoreChannelEntry(catalog, "frp", "stable", "amd64"); !ok {
		t.Error("stable channel must select")
	}
}
