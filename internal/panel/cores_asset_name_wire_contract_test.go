package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Asset name wire contract: explicit, verbatim.
func TestCoresAssetNameWireContract(t *testing.T) {
	data, _ := json.Marshal(coreAssetView{Name: "frp-linux-amd64.tar.gz"})
	if !strings.Contains(string(data), `"name":"frp-linux-amd64.tar.gz"`) {
		t.Errorf("wire = %s", data)
	}
}
