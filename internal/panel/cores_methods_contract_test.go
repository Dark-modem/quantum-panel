package panel

import (
	"encoding/json"
	"strings"
	"testing"
)

// Phase 1 piece 3 contract: cores API methods[] ids are always JSON
// strings. Numeric manifest ids become their decimal string, string ids
// stay as-is, every other field (known or unknown) is carried verbatim,
// a manifest without methods[] stays an honest null, and malformed
// methods[] fails the manifest read instead of passing through silently.
func TestCoresMethodsIDNormalization(t *testing.T) {
	body := []byte(`{"core":"ctunnel","license":"AGPL-3.0","upstream":"https://example.invalid","methods":[` +
		`{"id":49,"name":"6to4","layer":"L3","overhead":42,"future_field":{"x":1}},` +
		`{"id":"udpcrypt-1","name":"udpcrypt-1","layer":"L3"}]}`)
	methods, license, upstream, err := parseCoresManifest("ctunnel", body)
	if err != nil {
		t.Fatalf("parse: %v", err)
	}
	if license != "AGPL-3.0" || upstream != "https://example.invalid" {
		t.Fatalf("license/upstream altered: %q %q", license, upstream)
	}
	var rows []map[string]any
	if err := json.Unmarshal(methods, &rows); err != nil || len(rows) != 2 {
		t.Fatalf("methods decode: %v rows=%d", err, len(rows))
	}
	if rows[0]["id"] != "49" {
		t.Fatalf("numeric id not normalized to decimal string: %#v", rows[0]["id"])
	}
	if rows[1]["id"] != "udpcrypt-1" {
		t.Fatalf("string id altered: %#v", rows[1]["id"])
	}
	if rows[0]["name"] != "6to4" || rows[0]["layer"] != "L3" || rows[0]["overhead"] != float64(42) {
		t.Fatalf("known fields altered: %+v", rows[0])
	}
	future, ok := rows[0]["future_field"].(map[string]any)
	if !ok || future["x"] != float64(1) {
		t.Fatalf("unknown field not carried verbatim: %+v", rows[0]["future_field"])
	}
	if strings.Contains(string(methods), `"id":49`) {
		t.Fatalf("numeric id leaked into wire shape: %s", methods)
	}
}

func TestCoresMethodsMissingStaysNull(t *testing.T) {
	methods, license, _, err := parseCoresManifest("gost",
		[]byte(`{"core":"gost","license":"MIT"}`))
	if err != nil {
		t.Fatalf("manifest without methods is not a failure: %v", err)
	}
	if methods != nil || license != "MIT" {
		t.Fatalf("missing methods must stay honest null: %s %q", methods, license)
	}
}

func TestCoresMethodsMalformedFailsHonestly(t *testing.T) {
	for name, body := range map[string]string{
		"not an array":   `{"methods":{"not":"an array"}}`,
		"row not object": `{"methods":[42]}`,
		"null row":       `{"methods":[null]}`,
		"object id":      `{"methods":[{"id":{"x":1},"name":"a"}]}`,
		"array id":       `{"methods":[{"id":[1],"name":"a"}]}`,
		"bool id":        `{"methods":[{"id":true,"name":"a"}]}`,
		"null id":        `{"methods":[{"id":null,"name":"a"}]}`,
		"empty id":       `{"methods":[{"id":"","name":"a"}]}`,
	} {
		methods, license, upstream, err := parseCoresManifest("x", []byte(body))
		if err == nil {
			t.Errorf("%s: malformed methods must fail, got %s", name, methods)
		}
		if methods != nil || license != "" || upstream != "" {
			t.Errorf("%s: failed read must not half-land: %s %q %q", name, methods, license, upstream)
		}
	}
}
