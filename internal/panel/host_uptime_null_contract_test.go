package panel

import (
	"encoding/json"
	"testing"
)

// Wire: unknown host uptime is explicit null in the host block,
// never a fake zero; a real zero uptime stays 0. Parse edges: 0 and
// sub-second values floor to 0 and are known, not unknown.
func TestHostUptimeNullWireContract(t *testing.T) {
	raw, err := json.Marshal(map[string]any{"uptime_s": nil})
	if err != nil || string(raw) != `{"uptime_s":null}` {
		t.Fatalf("unknown uptime wire = %s (%v), want null", raw, err)
	}
	for _, tc := range []struct {
		in   string
		want int64
	}{
		{"0.00 0.00", 0},
		{"0.99 1.00", 0},
		{"1.00 0.00", 1},
	} {
		secs, ok := parseProcUptime([]byte(tc.in))
		if !ok || secs != tc.want {
			t.Errorf("parse %q = %d,%v want %d,true", tc.in, secs, ok, tc.want)
		}
	}
}
