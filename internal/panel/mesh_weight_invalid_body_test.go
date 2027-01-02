package panel

// mesh_weight_invalid_body_test.go — regression: POST
// /api/mesh/topologies/{id}/weights with a malformed or empty body must
// answer exactly ONE JSON error object. meshReadBody already writes
// E-IN-03/E-IN-02 for those bodies; the handler must not write a second
// E-IN-02 on top (two concatenated objects are not valid JSON for the
// client, and the error journal recorded the failure twice).

import (
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestMeshWeightSetInvalidBodySingleError(t *testing.T) {
	withTempConfig(t)
	withMeshStore(t)

	cases := []struct {
		name string
		body string
		code string
	}{
		{"malformed JSON", `{"weight":`, "E-IN-03"},
		{"empty body", ``, "E-IN-02"},
		{"missing weight", `{}`, "E-IN-02"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			req := httptest.NewRequest(http.MethodPost,
				"/api/mesh/topologies/1/weights", strings.NewReader(tc.body))
			req.SetPathValue("id", "1")
			rec := httptest.NewRecorder()
			handleMeshWeightSet(rec, req)

			if rec.Code != http.StatusBadRequest {
				t.Fatalf("status = %d, want 400; body %q", rec.Code, rec.Body.String())
			}
			dec := json.NewDecoder(strings.NewReader(rec.Body.String()))
			var v map[string]any
			if err := dec.Decode(&v); err != nil {
				t.Fatalf("response is not one JSON object: %v; body %q", err, rec.Body.String())
			}
			if v["error_code"] != tc.code {
				t.Fatalf("error_code = %v, want %s; body %q", v["error_code"], tc.code, rec.Body.String())
			}
			var extra any
			if err := dec.Decode(&extra); err != io.EOF {
				t.Fatalf("response carries a second JSON value (%v, err %v); body %q",
					extra, err, rec.Body.String())
			}
		})
	}
}
