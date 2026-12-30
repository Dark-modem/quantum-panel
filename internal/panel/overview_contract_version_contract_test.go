package panel

import "testing"

// Contract version contract: always 1, in every data state.
func TestOverviewContractVersionContract(t *testing.T) {
	for _, tc := range []struct{ total, errs int }{{0, 0}, {5, 0}, {5, 2}} {
		resp := map[string]any{}
		overviewContractFields(resp, tc.total, tc.errs)
		if resp["contract_version"] != 1 {
			t.Errorf("resp = %v", resp)
		}
	}
}
