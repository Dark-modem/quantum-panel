package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Assets contract: null when unreported, never fabricated.
func TestCoresAssetsEmptyContract(t *testing.T) {
	data, _ := json.Marshal(coreRow{})
	if !strings.Contains(string(data), `"assets":null`) {
		t.Errorf("wire = %s", data)
	}
}
