package panel

import "testing"

// Host fields contract: the overview host block always carries
// uptime_s (null when unknown, never absent).
func TestOverviewHostFieldsContract(t *testing.T) {
	host := hostStats()
	if _, ok := host["uptime_s"]; !ok {
		t.Errorf("host = %v, want uptime_s key present", host)
	}
	if len(host) == 0 {
		t.Error("host block must not be empty")
	}
}
