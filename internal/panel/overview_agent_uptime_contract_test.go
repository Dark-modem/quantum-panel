package panel

import "testing"

// Agent uptime contract: null when none report.
func TestOverviewAgentUptimeContract(t *testing.T) {
	if overviewMaxUptimeValue(0, 99) != nil {
		t.Error("none reporting must be null")
	}
	if overviewMaxUptimeValue(1, 99.9) != int64(99) {
		t.Error("max uptime seconds")
	}
}
