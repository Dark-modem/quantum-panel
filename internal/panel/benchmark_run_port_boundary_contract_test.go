package panel

import "testing"

// Run request port contract: 0 keeps the configured default,
// 1..65535 are accepted, anything outside is rejected before
// any probe.
func TestBenchmarkRunPortBoundaryContract(t *testing.T) {
	for _, req := range []benchmarkRunRequest{
		{}, {WssPort: 1}, {WssPort: 65535}, {FrpPort: 443, SshPort: 22},
	} {
		if err := validateBenchmarkRunRequest(req); err != nil {
			t.Errorf("%+v must validate: %v", req, err)
		}
	}
	for _, req := range []benchmarkRunRequest{
		{WssPort: 65536}, {WssPort: -1}, {BackhaulPort: 70000},
	} {
		if err := validateBenchmarkRunRequest(req); err == nil {
			t.Errorf("%+v must be rejected", req)
		}
	}
}
