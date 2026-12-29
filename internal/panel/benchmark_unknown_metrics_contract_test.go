package panel

import (
	"encoding/json"
	"testing"
)

// Unknown metrics contract: an unmeasured carrier reports status
// unmeasured with its error_detail and zero score, never a
// fabricated healthy measurement, and is never recommended.
func TestBenchmarkUnknownMetricsContract(t *testing.T) {
	m := carrierMetric{ID: "frp_kcp", Status: benchUnmeasured,
		ErrorDetail: "not measurable without a KCP/QUIC handshake; switch to it only if TCP carriers are blocked"}
	raw, err := json.Marshal(m)
	if err != nil {
		t.Fatalf("marshal: %v", err)
	}
	var out map[string]any
	if err := json.Unmarshal(raw, &out); err != nil {
		t.Fatalf("parse: %v", err)
	}
	if out["status"] != "unmeasured" || out["score"] != float64(0) || out["is_recommended"] != false {
		t.Errorf("unmeasured wire = %v, want unmeasured/0/false", out)
	}
	if detail, ok := out["error_detail"].(string); !ok || detail == "" {
		t.Errorf("error_detail = %v, want honest reason", out["error_detail"])
	}
	if best, _ := rankCarrierCandidates([]carrierMetric{m}); best != "" {
		t.Errorf("unmeasured-only best = %q, want empty", best)
	}
}
