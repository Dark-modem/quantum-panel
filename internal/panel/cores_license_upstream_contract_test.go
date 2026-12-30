package panel

import "testing"

// License/upstream contract: unknown license/upstream stay empty
// (never invented); present values pass through verbatim.
func TestCoresLicenseUpstreamContract(t *testing.T) {
	_, license, upstream, err := parseCoresManifest("frp", []byte(`{"methods":[]}`))
	if err != nil || license != "" || upstream != "" {
		t.Errorf("unknown = %q/%q err %v, want empty", license, upstream, err)
	}
	_, license, upstream, err = parseCoresManifest("frp", []byte(`{"license":"Apache-2.0","upstream":"https://example.invalid/frp"}`))
	if err != nil || license != "Apache-2.0" || upstream != "https://example.invalid/frp" {
		t.Errorf("known = %q/%q err %v", license, upstream, err)
	}
}
