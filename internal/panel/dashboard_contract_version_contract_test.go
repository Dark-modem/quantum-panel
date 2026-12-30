package panel

import "testing"

// Contract version contract: always 1, in every data state.
func TestDashboardContractVersionContract(t *testing.T) {
	for _, tc := range []struct {
		links  int
		bagher bool
	}{{0, false}, {3, false}, {0, true}} {
		d := map[string]any{}
		dashboardContractFields(d, tc.links, tc.bagher)
		if d["contract_version"] != 1 {
			t.Errorf("d = %v", d)
		}
	}
}
