package panel

import (
	"testing"
	"time"
)

// checked stamp contract: UTC RFC3339.
func TestDashboardCheckedStampContract(t *testing.T) {
	loc := time.FixedZone("x", 3*3600+1800)
	got := dashboardCheckedStamp(time.Date(2026, 12, 29, 3, 30, 0, 0, loc))
	if got != "2026-12-29T00:00:00Z" {
		t.Errorf("stamp = %q, want UTC RFC3339", got)
	}
}
