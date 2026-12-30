package panel

import "testing"

// Dashboard spec Q2 contract: definition is established TCP on
// tunnel service ports at sampling time, split Iran/foreign. Until
// agents report it, counts are null with an honest error — never a
// fabricated number, never the online-agent count.
func TestOverviewConnectionsHonestNull(t *testing.T) {
	got := overviewConnections(1767000000)
	if got["definition"] != "established TCP (ESTABLISHED) on tunnel service ports at sampling time" {
		t.Errorf("definition = %v", got["definition"])
	}
	if got["data_state"] != "error" || got["error"] == "" || got["hint"] == "" {
		t.Errorf("honest error missing: %v", got)
	}
	for _, side := range []string{"iran", "foreign"} {
		s, ok := got[side].(map[string]any)
		if !ok {
			t.Fatalf("connections[%q] missing: %v", side, got)
		}
		if v, has := s["established_tcp"]; !has || v != nil {
			t.Errorf("%s established_tcp = %v, want null", side, v)
		}
		if v, has := s["sampled_at"]; !has || v != nil {
			t.Errorf("%s sampled_at = %v, want null", side, v)
		}
		ports, ok := s["included_ports"].([]int)
		if !ok || len(ports) != 0 {
			t.Errorf("%s included_ports = %v, want empty until sampling lands", side, s["included_ports"])
		}
	}
	if len(got) != 6 {
		t.Errorf("unexpected keys: %v", got)
	}
}
