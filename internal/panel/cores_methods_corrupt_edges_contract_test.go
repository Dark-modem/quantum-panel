package panel

import (
	"encoding/json"
	"testing"
)

// Corrupt/edge methods contract beyond the malformed table: explicit
// null and empty methods[] are honest null (not failures), a row
// without an id keeps no id (never invented), and a non-JSON manifest
// body fails the whole read without half-landing license/upstream.
func TestCoresMethodsNullAndEmptyStayHonestNull(t *testing.T) {
	for name, body := range map[string]string{
		"null methods":  `{"core":"gost","license":"MIT","methods":null}`,
		"empty methods": `{"core":"gost","license":"MIT","methods":[]}`,
	} {
		methods, license, _, err := parseCoresManifest("gost", []byte(body))
		if err != nil {
			t.Errorf("%s: must not fail: %v", name, err)
		}
		if methods != nil || license != "MIT" {
			t.Errorf("%s: want honest null + license, got %s %q", name, methods, license)
		}
	}
}

func TestCoresMethodsRowWithoutIDKeepsNoID(t *testing.T) {
	methods, _, _, err := parseCoresManifest("x",
		[]byte(`{"methods":[{"name":"no-id-row","layer":"L3"}]}`))
	if err != nil {
		t.Fatalf("parse: %v", err)
	}
	var rows []map[string]any
	if err := json.Unmarshal(methods, &rows); err != nil || len(rows) != 1 {
		t.Fatalf("methods decode: %v %s", err, methods)
	}
	if _, has := rows[0]["id"]; has {
		t.Fatalf("id must never be invented: %+v", rows[0])
	}
	if rows[0]["name"] != "no-id-row" {
		t.Fatalf("row fields altered: %+v", rows[0])
	}
}

func TestCoresManifestNonJSONFailsHonestly(t *testing.T) {
	methods, license, upstream, err := parseCoresManifest("x", []byte(`not json`))
	if err == nil {
		t.Fatalf("non-JSON manifest must fail, got %s", methods)
	}
	if methods != nil || license != "" || upstream != "" {
		t.Fatalf("failed read must not half-land: %s %q %q", methods, license, upstream)
	}
}
