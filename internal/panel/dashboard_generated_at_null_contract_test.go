package panel

import (
	"encoding/json"
	"testing"
)

// Unknown generated_at contract: before the first snapshot the
// dashboard stamp is an explicit wire null, never epoch/empty.
func TestDashboardGeneratedAtNullWireContract(t *testing.T) {
	raw, err := json.Marshal(map[string]any{"generated_at": nilIfEmpty("")})
	if err != nil {
		t.Fatal(err)
	}
	if string(raw) != `{"generated_at":null}` {
		t.Errorf("wire = %s, want explicit null", raw)
	}
	raw, err = json.Marshal(map[string]any{"generated_at": nilIfEmpty("2026-12-28T00:00:00Z")})
	if err != nil {
		t.Fatal(err)
	}
	if string(raw) != `{"generated_at":"2026-12-28T00:00:00Z"}` {
		t.Errorf("wire = %s, want stamp verbatim", raw)
	}
}
