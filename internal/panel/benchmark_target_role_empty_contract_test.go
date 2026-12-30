package panel

import "testing"

// Empty target_role contract: an omitted role keeps defaults and
// validates; only iran/foreign are accepted when present.
func TestBenchmarkTargetRoleEmptyContract(t *testing.T) {
	for _, role := range []string{"", "iran", "foreign"} {
		if err := validateBenchmarkRunRequest(benchmarkRunRequest{TargetRole: role}); err != nil {
			t.Errorf("target_role %q rejected: %v", role, err)
		}
	}
	if err := validateBenchmarkRunRequest(benchmarkRunRequest{TargetRole: "master"}); err == nil {
		t.Error("target_role master accepted, want rejection")
	}
}
