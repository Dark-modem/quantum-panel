package panel

import "testing"

// best_carrier contract: only measured carriers can be
// recommended; an all-unmeasured field recommends nothing (empty
// best_carrier, never a fabricated winner), and the recommended
// carrier is flagged IsRecommended.
func TestBenchmarkBestCarrierContract(t *testing.T) {
	none := []carrierMetric{
		{ID: "direct", Status: benchUnmeasured, Score: 99},
		{ID: "wss:443", Status: benchUnmeasured, Score: 99},
	}
	if best, name := rankCarrierCandidates(none); best != "" || name != "" {
		t.Errorf("all-unmeasured best = %q/%q, want empty", best, name)
	}
	mixed := []carrierMetric{
		{ID: "direct", Status: benchUnmeasured, Score: 99},
		{ID: "wss:443", Name: "WSS", Score: 50},
	}
	best, name := rankCarrierCandidates(mixed)
	if best != "wss:443" || name != "WSS" || !mixed[1].IsRecommended {
		t.Errorf("best = %q/%q recommended=%v, want wss:443/WSS/true", best, name, mixed[1].IsRecommended)
	}
	if best, _ := rankCarrierCandidates(nil); best != "" {
		t.Errorf("no candidates best = %q, want empty", best)
	}
}
