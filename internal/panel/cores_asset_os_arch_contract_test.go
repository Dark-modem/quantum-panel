package panel

import "testing"

// Asset name contract: os/arch come from the right-anchored
// <core>-<os>-<arch>.tar.gz segments, so dashed core names parse;
// a name without them yields nil/nil, never guessed segments.
func TestParseCoreAssetOSArchContract(t *testing.T) {
	osName, arch := parseCoreAssetOSArch("my-core-linux-arm64.tar.gz")
	if osName == nil || *osName != "linux" || arch == nil || *arch != "arm64" {
		t.Errorf("dashed core = %v/%v, want linux/arm64", osName, arch)
	}
	for _, name := range []string{"frp.tar.gz", "frp-linux.tar.gz", ""} {
		if o, a := parseCoreAssetOSArch(name); o != nil || a != nil {
			t.Errorf("%q = %v/%v, want nil/nil", name, o, a)
		}
	}
}
