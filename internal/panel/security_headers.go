package panel

import (
	"net/http"
	"strings"
)

// maxRequestBodyBytes caps JSON/API request bodies on state-changing methods.
const maxRequestBodyBytes = 1 << 20

const panelCSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; " +
	"style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; " +
	"connect-src 'self' ws: wss:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"

// isWebSocketUpgrade reports whether the request asks for a protocol upgrade.
func isWebSocketUpgrade(r *http.Request) bool {
	return strings.EqualFold(r.Header.Get("Upgrade"), "websocket") ||
		strings.Contains(strings.ToLower(r.Header.Get("Connection")), "upgrade")
}

// securityMiddleware sets hardening headers on every response and caps request
// body size for mutating methods. It never wraps the ResponseWriter so
// WebSocket hijacking and streaming keep working. The panel has no
// upload-style endpoints (updates are downloaded server-side), so every
// mutating request except websocket upgrades is capped.
func securityMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		h := w.Header()
		h.Set("X-Frame-Options", "DENY")
		h.Set("X-Content-Type-Options", "nosniff")
		h.Set("Referrer-Policy", "same-origin")
		h.Set("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
		h.Set("Content-Security-Policy", panelCSP)
		// Authenticated API responses carry sensitive data (agents,
		// topologies, tunnels, one-time tokens, client configs) and auth
		// is a session cookie, not an Authorization header, so shared
		// caches get no RFC 9111 protection: forbid storage outright.
		// The policy is scoped to requests that carry a session cookie
		// or mutate state; unauthenticated read-only boot/health
		// responses carry no sensitive data and keep the default policy
		// (applying no-store there broke the login page reaching
		// network idle in ui-smoke, TW-BACKEND1-102). Handlers may still
		// override with their own policy; static assets and the index
		// keep theirs.
		if rel := relPath(r.URL.Path); rel == "/api" || strings.HasPrefix(rel, "/api/") {
			_, sessErr := r.Cookie("gre_session")
			mutating := r.Method != http.MethodGet && r.Method != http.MethodHead
			if sessErr == nil || mutating {
				h.Set("Cache-Control", "private, no-store")
			}
		}
		if isRequestHTTPS(r) {
			h.Set("Strict-Transport-Security", "max-age=31536000")
		}
		switch r.Method {
		case http.MethodPost, http.MethodPut, http.MethodPatch, http.MethodDelete:
			// The engine-artifact upload carries its OWN, larger
			// MaxBytesReader (engineArtifactMaxUpload); the global 1 MiB
			// JSON cap must not swallow it (caught by the pack-engine
			// end-to-end test, phase 6).
			if !isEngineArtifactUpload(r) && !isWebSocketUpgrade(r) && r.Body != nil && r.Body != http.NoBody {
				r.Body = http.MaxBytesReader(w, r.Body, maxRequestBodyBytes)
			}
		}
		next.ServeHTTP(w, r)
	})
}

// panelHandler returns the panel mux wrapped with the security middleware.
// Resolved lazily so the HTTPS listener always serves the current mux.
func panelHandler() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		panelChain(errorPagesMiddleware(panelMux)).ServeHTTP(w, r)
	})
}

// isEngineArtifactUpload matches the R5 artifact upload route regardless
// of the secret base path prefix.
func isEngineArtifactUpload(r *http.Request) bool {
	return r.Method == http.MethodPost && strings.HasSuffix(r.URL.Path, "/api/mesh/engines/artifacts")
}
