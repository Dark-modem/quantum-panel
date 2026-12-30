package panel

import "testing"

// Version comparison contract behind outdated: numeric ordering
// (1.10 > 1.9), equal versions compare 0 (not outdated), and the
// naive five-part scheme compares component-wise.
func TestCoresVersionOutdatedContract(t *testing.T) {
	if compareCoreTagVersions("frp", "0.61.2", "0.62.0") >= 0 {
		t.Error("0.61.2 must compare older than 0.62.0 (outdated)")
	}
	if compareCoreTagVersions("frp", "0.61.10", "0.61.9") <= 0 {
		t.Error("0.61.10 must compare newer than 0.61.9 (numeric, not lexical)")
	}
	if compareCoreTagVersions("frp", "0.61.2", "0.61.2") != 0 {
		t.Error("equal versions must compare 0 (not outdated)")
	}
	if compareCoreTagVersions("naive", "154.0.8037.49-5", "154.0.8037.49-6") >= 0 {
		t.Error("naive build 5 must compare older than build 6")
	}
}
