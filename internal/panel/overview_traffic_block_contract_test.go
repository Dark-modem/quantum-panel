package panel

import "testing"

// Traffic block contract: exactly the computable windows.
func TestOverviewTrafficBlockContract(t *testing.T) {
	block := overviewTrafficBlock(map[string]any{"today": 1, "7d": 2, "30d": 3, "per_datacenter": 4, "extra": 5})
	if len(block) != 4 || block["today"] != 1 || block["per_datacenter"] != 4 {
		t.Errorf("block = %v", block)
	}
	if _, ok := block["extra"]; ok {
		t.Error("extra keys must not leak")
	}
}
