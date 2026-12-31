package panel

import (
	"net/http"
	"strings"
)

// Conditional-write audit (TW-BACKEND1-94): the agent/topology/tunnel
// APIs issue no ETag and no Last-Modified, and nothing in the panel
// reads If-Match or If-Unmodified-Since. A client that sends either
// precondition on a mesh/UI mutation therefore believed its edit was
// guarded against a concurrent change while the server silently
// ignored the header and overwrote unconditionally — the lost-update
// failure the header exists to prevent, with a success response.
//
// Until real versioning exists, a precondition we cannot honour is
// refused loudly instead of ignored: 412 E-IN-09, handler not called.
// Clients that send no precondition (the panel frontend included) are
// unaffected. If-None-Match / If-Modified-Since on reads are untouched:
// reads answer the full current representation, which is always safe.
func conditionalWriteOK(w http.ResponseWriter, r *http.Request) bool {
	switch r.Method {
	case http.MethodPost, http.MethodPut, http.MethodPatch, http.MethodDelete:
	default:
		return true
	}
	path := r.URL.Path
	if !strings.Contains(path, "/api/mesh/") && !strings.Contains(path, "/api/ui/") {
		return true
	}
	if r.Header.Get("If-Match") == "" && r.Header.Get("If-Unmodified-Since") == "" {
		return true
	}
	// Fixed message only: the client's precondition value is never echoed.
	LogSecurityAudit("precondition_rejected", cfg.Username, ClientIP(r), "path="+path)
	writeAPIError(w, r, "E-IN-09", "")
	return false
}
