package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// latency_kind contract: null when unknown, verbatim when known.
func TestDashboardLatencyKindContract(t *testing.T) {
	unknown, _ := json.Marshal(map[string]any{"latency_kind": nilIfEmpty("")})
	if !strings.Contains(string(unknown), `"latency_kind":null`) {
		t.Errorf("wire = %s, want null", unknown)
	}
	known, _ := json.Marshal(map[string]any{"latency_kind": nilIfEmpty("tcp")})
	if !strings.Contains(string(known), `"latency_kind":"tcp"`) {
		t.Errorf("wire = %s, want verbatim", known)
	}
}
