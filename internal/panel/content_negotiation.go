package panel

// content_negotiation.go — request Content-Type enforcement for the
// agent/topology/tunnel JSON APIs (TW-BACKEND1-92 audit).
//
// Every body-carrying mutation under /api/mesh/ and /api/ui/ decodes JSON
// (meshReadBody, json.NewDecoder in the UI handlers, the backup and
// maintenance handlers), and the panel frontend already sends
// Content-Type: application/json whenever it sends a body. Before this
// check the header was never read: a JSON body labelled text/plain or
// application/x-www-form-urlencoded (the CORS "simple request" types),
// with no Content-Type at all, or with a non-UTF-8 charset the decoder
// would silently misread, was accepted exactly like a well-formed JSON
// request. The CSRF token header still gated those requests, so this is
// a contract/robustness gap rather than a standalone CSRF hole — but a
// controlled 415 is the honest answer for a media type the API does not
// speak, and it keeps simple-request-shaped traffic out of the JSON
// handlers entirely.
//
// Deliberately NOT changed (audit findings, fixed-JSON contract):
//   - Accept is not negotiated: these APIs have exactly one
//     representation, application/json, and answer it regardless of
//     Accept (including text/html or application/json;q=0). A 406 for
//     every non-JSON Accept would be a broad contract change with no
//     client need; errorPagesMiddleware already keeps HTML error pages
//     off /api/ paths.
//   - Responses say Content-Type: application/json with no charset
//     parameter, which is correct: RFC 8259 defines no charset
//     parameter for application/json and mandates UTF-8.

import (
	"mime"
	"net/http"
	"strings"
)

// jsonContentTypeOK reports whether a state-changing request to the
// mesh/UI JSON APIs carries an acceptable Content-Type, writing the
// controlled 415 (E-IN-08) itself when it does not. It returns true for
// everything outside its scope so callers can gate unconditionally:
//
//   - only POST/PUT/PATCH (DELETE handlers here take no body);
//   - only paths under /api/mesh/ or /api/ui/ (any secret base prefix);
//   - the engine-artifact upload is exempt: it is the one deliberate
//     multipart/form-data mutation on these surfaces;
//   - an empty body needs no media type (the no-body action endpoints:
//     push, profile confirm/rollback, engine enable/disable, ...).
//
// The rejection message is a fixed string: the offending header value is
// never echoed back, so nothing client-controlled leaks into the error.
func jsonContentTypeOK(w http.ResponseWriter, r *http.Request) bool {
	switch r.Method {
	case http.MethodPost, http.MethodPut, http.MethodPatch:
	default:
		return true
	}
	path := r.URL.Path
	if !strings.Contains(path, "/api/mesh/") && !strings.Contains(path, "/api/ui/") {
		return true
	}
	if strings.HasSuffix(path, "/engines/artifacts") {
		return true // multipart upload, by design
	}
	if r.ContentLength == 0 {
		return true // no body, nothing to type (chunked bodies read -1)
	}
	if !isJSONMediaType(r.Header.Values("Content-Type")) {
		LogSecurityAudit("content_type_rejected", cfg.Username, ClientIP(r), "path="+path)
		writeAPIError(w, r, "E-IN-08", "Content-Type must be application/json")
		return false
	}
	return true
}

// isJSONMediaType accepts exactly one Content-Type header naming
// application/json (or a +json structured-syntax suffix type) with no
// charset parameter or charset=utf-8. JSON text is UTF-8 by definition
// (RFC 8259 §8.1); a declared iso-8859-1 (etc.) charset would be
// silently misdecoded by encoding/json, so it is refused rather than
// honoured. Duplicate headers are refused: two Content-Type values are
// ambiguous about which one a downstream reader would believe.
func isJSONMediaType(values []string) bool {
	if len(values) != 1 {
		return false
	}
	mediaType, params, err := mime.ParseMediaType(values[0])
	if err != nil {
		return false
	}
	if mediaType != "application/json" && !strings.HasSuffix(mediaType, "+json") {
		return false
	}
	if charset, ok := params["charset"]; ok && !strings.EqualFold(charset, "utf-8") {
		return false
	}
	return true
}
