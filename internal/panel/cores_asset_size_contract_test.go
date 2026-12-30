package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Asset size contract: size passes through verbatim, zero stays
// explicit.
func TestCoresAssetSizeContract(t *testing.T) {
	data, _ := json.Marshal(coreAssetView{Name: "frp-linux-amd64.tar.gz", Size: 12345})
	if !strings.Contains(string(data), `"size":12345`) {
		t.Errorf("wire = %s, want size verbatim", data)
	}
	zero, _ := json.Marshal(coreAssetView{Name: "x"})
	if !strings.Contains(string(zero), `"size":0`) {
		t.Errorf("wire = %s, want size 0 explicit", zero)
	}
}
