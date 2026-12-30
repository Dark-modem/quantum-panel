package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Duplicate manifest row contract: duplicate method rows are
// preserved verbatim, never silently deduplicated.
func TestCoresManifestDuplicateContract(t *testing.T) {
	methods, _, _, err := parseCoresManifest("frp", []byte(`{"methods":[{"id":"a"},{"id":"a"}]}`))
	if err != nil {
		t.Fatal(err)
	}
	var rows []map[string]any
	if err := json.Unmarshal(methods, &rows); err != nil {
		t.Fatal(err)
	}
	if len(rows) != 2 || !strings.Contains(string(methods), `"a"`) {
		t.Errorf("methods = %s, want both duplicate rows", methods)
	}
}
