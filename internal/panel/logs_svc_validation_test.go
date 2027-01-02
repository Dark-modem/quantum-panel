package panel

// logs_svc_validation_test.go — GET /api/logs must serve the unit the
// caller asked for or say so: an unknown svc used to fall back silently
// to frps/frpc, so QA verifying the Iran test server could read a
// different service's log with a 200 and conclude the asked unit was
// clean. Invalid n likewise became 100 without a signal, and empty
// log/error reads answered lines/events null instead of [].

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestLogsUnknownSvcRejected(t *testing.T) {
	for _, svc := range []string{"quantum-agnet", "agent", "sshd", "frps-../../etc/passwd", "backhaul-/etc/shadow"} {
		rr := httptest.NewRecorder()
		handleLogs(rr, httptest.NewRequest("GET", "/api/logs?svc="+svc+"&n=50", nil))
		if rr.Code != http.StatusBadRequest || !strings.Contains(rr.Body.String(), `"E-IN-06"`) {
			t.Fatalf("svc=%s: want 400 E-IN-06, got %d %s", svc, rr.Code, rr.Body.String())
		}
	}
}

func TestLogsInvalidNRejected(t *testing.T) {
	for _, n := range []string{"abc", "0", "4", "1001", "-50", "10.5"} {
		rr := httptest.NewRecorder()
		handleLogs(rr, httptest.NewRequest("GET", "/api/logs?svc=frps&n="+n, nil))
		if rr.Code != http.StatusBadRequest || !strings.Contains(rr.Body.String(), `"E-IN-06"`) {
			t.Fatalf("n=%s: want 400 E-IN-06, got %d %s", n, rr.Code, rr.Body.String())
		}
	}
}

func TestLogsValidSvcServedAndLinesNotNull(t *testing.T) {
	for _, path := range []string{"/api/logs?svc=frps&n=50", "/api/logs?svc=quantum-agent&n=1000", "/api/logs?svc=frps-2&n=5"} {
		rr := httptest.NewRecorder()
		handleLogs(rr, httptest.NewRequest("GET", path, nil))
		if rr.Code != http.StatusOK {
			t.Fatalf("%s: want 200, got %d %s", path, rr.Code, rr.Body.String())
		}
		if strings.Contains(rr.Body.String(), `"lines":null`) {
			t.Fatalf("%s: lines must be [] not null: %s", path, rr.Body.String())
		}
	}
	if got := splitLogLines(""); got == nil || len(got) != 0 {
		t.Fatalf("splitLogLines empty: want non-nil [], got %#v", got)
	}
}

func TestErrorsEmptyEventsNotNull(t *testing.T) {
	errMu.Lock()
	saved := errEvents
	errEvents = nil
	errMu.Unlock()
	savedDir := configDir
	configDir = t.TempDir()
	defer func() {
		errMu.Lock()
		errEvents = saved
		errMu.Unlock()
		configDir = savedDir
	}()
	rr := httptest.NewRecorder()
	handleErrors(rr, httptest.NewRequest("GET", "/api/errors?n=50", nil))
	if rr.Code != http.StatusOK || !strings.Contains(rr.Body.String(), `"events":[]`) {
		t.Fatalf("empty errors: want 200 events:[], got %d %s", rr.Code, rr.Body.String())
	}
}
