package panel

import "testing"

// Empty methods contract: absent/empty methods stay nil with
// license/upstream kept, never fabricated rows.
func TestCoresMethodsEmptyContract(t *testing.T) {
	for _, body := range []string{
		`{"license":"MIT","upstream":"x"}`,
		`{"license":"MIT","upstream":"x","methods":[]}`,
		`{"license":"MIT","upstream":"x","methods":null}`,
	} {
		methods, license, upstream, err := parseCoresManifest("frp", []byte(body))
		if err != nil {
			t.Fatalf("%s: %v", body, err)
		}
		if len(methods) != 0 && string(methods) != "[]" {
			t.Errorf("%s: methods = %s, want empty", body, methods)
		}
		if license != "MIT" || upstream != "x" {
			t.Errorf("%s: license/upstream = %q/%q", body, license, upstream)
		}
	}
}
