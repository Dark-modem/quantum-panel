package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// installed_version contract: present on the wire (empty when
// unknown, never fabricated).
func TestCoresInstalledVersionContract(t *testing.T) {
	unknown, _ := json.Marshal(coreRow{Core: "frp"})
	if !strings.Contains(string(unknown), `"installed_version":""`) {
		t.Errorf("wire = %s, want installed_version empty", unknown)
	}
	known, _ := json.Marshal(coreRow{Core: "frp", InstalledVersion: "0.61.1"})
	if !strings.Contains(string(known), `"installed_version":"0.61.1"`) {
		t.Errorf("wire = %s, want installed_version verbatim", known)
	}
}
