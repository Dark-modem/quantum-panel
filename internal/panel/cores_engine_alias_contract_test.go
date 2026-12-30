package panel

import "testing"

// Engine alias contract: wst/singbox map to their core folders
// and back; other engines pass through unchanged.
func TestCoresEngineAliasContract(t *testing.T) {
	if coresCoreOfEngine("wst") != "wstunnel" || coresCoreOfEngine("singbox") != "sing-box" {
		t.Error("engine to core alias broken")
	}
	if coresCoreOfEngine("frp") != "frp" {
		t.Error("unaliased engine must pass through")
	}
	if coresEngineOfCore("wstunnel") != "wst" || coresEngineOfCore("sing-box") != "singbox" {
		t.Error("core to engine alias broken")
	}
	if coresEngineOfCore("frp") != "frp" {
		t.Error("unaliased core must pass through")
	}
}
