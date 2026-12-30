package panel

import "testing"

// Latency zero contract: measured zero stays zero, unknown null.
func TestDashboardLatencyZeroContract(t *testing.T) {
	if got := dashboardLatencyValue(0); got != float64(0) {
		t.Errorf("latency 0 = %v", got)
	}
	if got := dashboardLatencyValue(-1); got != nil {
		t.Errorf("latency unknown = %v, want nil", got)
	}
}
