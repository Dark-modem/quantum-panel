package panel

import "testing"

// Canonical pack contract: every quantum-cores pack ID maps to at
// least one executable role, ctunnel is a known pack (#43), frp
// carries both frpc and frps, and only amd64/arm64 are valid arches.
func TestCoreChannelPackRolesContract(t *testing.T) {
	if roles, ok := coreChannelPackRoles["ctunnel"]; !ok || len(roles) != 1 || roles[0] != "ctunnel-engine" {
		t.Errorf("ctunnel roles = %v (present %v)", roles, ok)
	}
	frp := coreChannelPackRoles["frp"]
	if len(frp) != 2 || frp[0] != "frpc" || frp[1] != "frps" {
		t.Errorf("frp roles = %v, want [frpc frps]", frp)
	}
	for pack, roles := range coreChannelPackRoles {
		if pack == "" || len(roles) == 0 {
			t.Errorf("pack %q has no roles", pack)
		}
		for _, role := range roles {
			if role == "" {
				t.Errorf("pack %q has an empty role", pack)
			}
		}
	}
	for _, arch := range []string{"amd64", "arm64"} {
		if !coreChannelArchValid(arch) {
			t.Errorf("arch %q must be valid", arch)
		}
	}
	for _, arch := range []string{"", "386", "arm", "AMD64"} {
		if coreChannelArchValid(arch) {
			t.Errorf("arch %q must be invalid", arch)
		}
	}
}
