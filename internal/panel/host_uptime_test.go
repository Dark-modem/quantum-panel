package panel

import "testing"

// Dashboard spec Q6 contract: host uptime is its own real datum
// (/proc/uptime), separate from resources.max_uptime_s (agents).
// Unparseable input is unknown, never a fake zero.
func TestParseProcUptime(t *testing.T) {
	if secs, ok := parseProcUptime([]byte("123456.78 98765.43\n")); !ok || secs != 123456 {
		t.Errorf("parse = %d,%v want 123456,true", secs, ok)
	}
	for _, bad := range []string{"", "  \n", "abc def", "-5 0"} {
		if secs, ok := parseProcUptime([]byte(bad)); ok {
			t.Errorf("parse %q = %d,true want unknown", bad, secs)
		}
	}
}

func TestHostStatsCarriesUptimeKey(t *testing.T) {
	out := hostStats()
	v, has := out["uptime_s"]
	if !has {
		t.Fatalf("host block must carry uptime_s (null when unknown): %v", out)
	}
	if v != nil {
		if secs, ok := v.(int64); !ok || secs < 0 {
			t.Errorf("uptime_s = %v (%T), want non-negative int64 or null", v, v)
		}
	}
}
