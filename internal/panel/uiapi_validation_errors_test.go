package panel

// uiapi_validation_errors_test.go — mutation validation sites in the
// agents/topologies UI scope must speak UI catalog codes: the mesh
// E-IN-04/E-IN-06 codes are not in the UI catalog, so uiErrWrite
// silently rewrote them to E-ENGINE-UNKNOWN-ERROR with status 502.
// Rename and member-add validation is 400 E-VALIDATION with the UI
// envelope.

import (
	"net/http/httptest"
	"strings"
	"testing"
)

func TestUIMutationValidationErrors(t *testing.T) {
	srv := uiServer(t)
	c := meshSession(t)

	// Rename with an empty name.
	r, raw := meshPutRaw(t, c, srv, "POST", "/api/ui/agents/some-agent/rename", map[string]any{"name": ""})
	if r.StatusCode != 400 || !strings.Contains(raw, `"E-VALIDATION"`) || !strings.Contains(raw, `"ui"`) {
		t.Fatalf("rename empty name: %d %s", r.StatusCode, raw)
	}
	// Rename with a malformed body (a JSON string, not an object).
	r, raw = meshPutRaw(t, c, srv, "POST", "/api/ui/agents/some-agent/rename", "not-an-object")
	if r.StatusCode != 400 || !strings.Contains(raw, `"E-VALIDATION"`) || !strings.Contains(raw, `"ui"`) {
		t.Fatalf("rename bad body: %d %s", r.StatusCode, raw)
	}
	// Member add with a malformed body, driven at the handler.
	req := httptest.NewRequest("POST", "/api/ui/topologies/topo1/members", strings.NewReader("{bad"))
	req.SetPathValue("name", "topo1")
	rr := httptest.NewRecorder()
	handleUITopoMemberAdd(rr, req)
	if rr.Code != 400 || !strings.Contains(rr.Body.String(), `"E-VALIDATION"`) || !strings.Contains(rr.Body.String(), `"ui"`) {
		t.Fatalf("member add bad body: %d %s", rr.Code, rr.Body.String())
	}
}
