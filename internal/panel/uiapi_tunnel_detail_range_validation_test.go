package panel

// uiapi_tunnel_detail_range_validation_test.go — GET
// /api/ui/tunnels/{key}?range= serves exactly three history ranges
// (24h, 7d, 30d; the tunnels screenshot section's range buttons).
// An unrecognised range must answer 400 E-VALIDATION in the UI error
// envelope, never silently serve the 24h history as if it were the
// requested window. Omitting range keeps the 24h default.

import (
	"strings"
	"testing"
)

func TestUITunnelDetailInvalidRangeRejected(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	c := meshSession(t)

	for _, bad := range []string{"30dd", "7D", "1y", "-7d", "24", "week"} {
		status, body := uiListRaw(t, c, srv.URL, "/api/ui/tunnels/tl-a?range="+bad)
		if status != 400 || string(body["error_code"]) != `"E-VALIDATION"` || body["ui"] == nil {
			t.Fatalf("range=%s: want 400 E-VALIDATION with UI envelope, got %d %s",
				bad, status, body["error_code"])
		}
	}
}

func TestUITunnelDetailValidRangesServed(t *testing.T) {
	srv := uiServer(t)
	s := meshStoreMust(t)
	uiSeedWorld(t, s)
	c := meshSession(t)

	cases := []struct{ path, want string }{
		{"/api/ui/tunnels/tl-a", `"range":"24h"`},
		{"/api/ui/tunnels/tl-a?range=24h", `"range":"24h"`},
		{"/api/ui/tunnels/tl-a?range=7d", `"range":"7d"`},
		{"/api/ui/tunnels/tl-a?range=30d", `"range":"30d"`},
	}
	for _, tc := range cases {
		status, body := uiListRaw(t, c, srv.URL, tc.path)
		if status != 200 {
			t.Fatalf("%s: status %d: %s", tc.path, status, body["error_code"])
		}
		if !strings.Contains(string(body["history"]), tc.want) {
			t.Fatalf("%s: history must carry %s, got %s", tc.path, tc.want, body["history"])
		}
	}
}
