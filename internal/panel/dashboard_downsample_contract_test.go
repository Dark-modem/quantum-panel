package panel

import "testing"

// Downsample contract: history caps at 240 points keeping first
// and last; small input passes through; empty stays [].
func TestDashboardDownsampleContract(t *testing.T) {
	if got := dashboardDownsampleHistory(nil, 240); got == nil || len(got) != 0 {
		t.Errorf("empty = %v, want []", got)
	}
	in := make([]trafficPoint, 1000)
	for i := range in {
		in[i].T = int64(i)
	}
	out := dashboardDownsampleHistory(in, 240)
	if len(out) != 240 || out[0].T != 0 || out[239].T != 999 {
		t.Errorf("downsample len/first/last = %d/%d/%d", len(out), out[0].T, out[len(out)-1].T)
	}
}
