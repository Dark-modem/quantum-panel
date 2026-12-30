package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Release name contract: latest_tag verbatim.
func TestCoresReleaseNameContract(t *testing.T) {
	data, _ := json.Marshal(coreRow{LatestTag: "frp-v0.61.2"})
	if !strings.Contains(string(data), `"latest_tag":"frp-v0.61.2"`) {
		t.Errorf("wire = %s", data)
	}
}
