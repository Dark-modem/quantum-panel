package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// History point contract: t/up/down/total/conns keys, nil
// counters stay explicit null.
func TestDashboardHistoryPointContract(t *testing.T) {
	up := uint64(5)
	data, _ := json.Marshal(trafficPoint{T: 100, Up: &up})
	for _, want := range []string{`"t":100`, `"up":5`, `"down":null`, `"total":null`, `"conns":null`} {
		if !strings.Contains(string(data), want) {
			t.Errorf("wire = %s, want %s", data, want)
		}
	}
}
