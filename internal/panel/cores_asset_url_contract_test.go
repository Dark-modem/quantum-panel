package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Asset URL contract: url passes through verbatim.
func TestCoresAssetURLContract(t *testing.T) {
	data, _ := json.Marshal(coreAssetView{Name: "x.tar.gz", URL: "https://example.com/x.tar.gz"})
	if !strings.Contains(string(data), `"url":"https://example.com/x.tar.gz"`) {
		t.Errorf("wire = %s, want url verbatim", data)
	}
}
