package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Unknown version contract: empty fields present, not fabricated.
func TestCoresUnknownVersionContract(t *testing.T) {
	data, _ := json.Marshal(coreRow{Core: "frp"})
	for _, want := range []string{`"latest_tag":""`, `"latest_version":""`, `"installed_version":""`} {
		if !strings.Contains(string(data), want) {
			t.Errorf("wire = %s, want %s", data, want)
		}
	}
}
