package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Methods id contract: numeric id re-encoded as string.
func TestCoresMethodsIDContract(t *testing.T) {
	out, err := normalizeCoresMethods("frp", []json.RawMessage{json.RawMessage(`{"id":7}`)})
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(out), `"id":"7"`) {
		t.Errorf("out = %s, want string id", out)
	}
	if _, err := normalizeCoresMethods("frp", []json.RawMessage{json.RawMessage(`{"id":true}`)}); err == nil {
		t.Error("bool id must error")
	}
}
