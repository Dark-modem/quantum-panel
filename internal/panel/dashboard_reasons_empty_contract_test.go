package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Reasons contract: [] never null.
func TestDashboardReasonsEmptyContract(t *testing.T) {
	data, _ := json.Marshal(map[string]any{"reasons": dashboardReasonsOrEmpty(nil)})
	if !strings.Contains(string(data), `"reasons":[]`) {
		t.Errorf("wire = %s", data)
	}
}
