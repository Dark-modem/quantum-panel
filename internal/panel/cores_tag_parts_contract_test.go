package panel

import "testing"

// Tag contract: only <core>-v<semver> tags are discoverable;
// anything else is rejected, never guessed into a core/version.
func TestCoresTagPartsContract(t *testing.T) {
	core, ver, ok := coresTagParts("frp-v0.61.2")
	if !ok || core != "frp" || ver != "0.61.2" {
		t.Errorf("frp-v0.61.2 = %q/%q/%v, want frp/0.61.2/true", core, ver, ok)
	}
	for _, tag := range []string{"v0.61.2", "frp-0.61.2", "frp-vlatest", "", "frp-v"} {
		if _, _, ok := coresTagParts(tag); ok {
			t.Errorf("tag %q must not parse", tag)
		}
	}
}
