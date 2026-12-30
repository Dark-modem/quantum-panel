package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// error_detail contract: present verbatim when a carrier failed,
// omitted when empty.
func TestBenchmarkErrorDetailContract(t *testing.T) {
	failed, _ := json.Marshal(carrierMetric{ID: "frp", ErrorDetail: "dial timeout"})
	if !strings.Contains(string(failed), `"error_detail":"dial timeout"`) {
		t.Errorf("wire = %s, want error_detail verbatim", failed)
	}
	ok, _ := json.Marshal(carrierMetric{ID: "frp"})
	if strings.Contains(string(ok), "error_detail") {
		t.Errorf("wire = %s, want error_detail omitted", ok)
	}
}
