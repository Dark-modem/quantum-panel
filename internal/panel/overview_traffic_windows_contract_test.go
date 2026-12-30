package panel

import "testing"

// Traffic window boundaries: today starts at the UTC day
// boundary; 7d/30d are rolling spans; all end at now.
func TestOverviewTrafficWindowsContract(t *testing.T) {
	now := int64(1767000000) // fixed instant
	today, week, month := overviewTrafficWindows(now)
	if today%86400 != 0 || today > now || now-today >= 86400 {
		t.Errorf("todayFrom = %d, want UTC day boundary <= %d", today, now)
	}
	if now-week != 7*86400 || now-month != 30*86400 {
		t.Errorf("7d/30d spans = %d/%d, want %d/%d", now-week, now-month, 7*86400, 30*86400)
	}
	if today, _, _ := overviewTrafficWindows(86400 * 10); today != 86400*10 {
		t.Errorf("midnight todayFrom = %d, want itself", today)
	}
}
