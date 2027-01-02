package panel

// Regression tests for TW-BACKEND1-87 (slow/hung internal dependencies):
// the agent-update artifact/signature fetch used http.Get (no deadline at
// all) and the tunnel log/action paths shelled out with exec.Command (no
// deadline), while non-GET routes and /api/logs are exempt from the server
// write deadline — a hung upstream or systemctl pinned the request
// goroutine and an in-flight slot indefinitely, and the raw transport
// error leaked the full artifact URL into the API response.

import (
	"context"
	"net/http"
	"net/http/httptest"
	"os/exec"
	"strings"
	"testing"
	"time"
)

func TestAgentUpdateFetchTimesOutOnHangingUpstream(t *testing.T) {
	release := make(chan struct{})
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		select {
		case <-r.Context().Done():
		case <-release:
		}
	}))
	defer srv.Close()
	defer close(release)

	oldClient := agentUpdateHTTPClient
	agentUpdateHTTPClient = &http.Client{Transport: &http.Transport{Proxy: nil}}
	t.Cleanup(func() { agentUpdateHTTPClient = oldClient })
	oldArtifact, oldSig := agentUpdateArtifactTimeout, agentUpdateSignatureTimeout
	agentUpdateArtifactTimeout = 50 * time.Millisecond
	agentUpdateSignatureTimeout = 50 * time.Millisecond
	t.Cleanup(func() {
		agentUpdateArtifactTimeout, agentUpdateSignatureTimeout = oldArtifact, oldSig
	})

	for _, tc := range []struct {
		name string
		call func() error
	}{
		{"artifact", func() error { _, err := agentUpdateFetch(srv.URL + "/agent.bin"); return err }},
		{"signature", func() error { _, err := agentUpdateSignature(srv.URL + "/agent.bin"); return err }},
	} {
		start := time.Now()
		err := tc.call()
		if err == nil {
			t.Fatalf("%s: hanging upstream returned no error", tc.name)
		}
		if elapsed := time.Since(start); elapsed > 2*time.Second {
			t.Fatalf("%s: took %v, want the bounded deadline to fire", tc.name, elapsed)
		}
		if !strings.Contains(err.Error(), "timed out") {
			t.Fatalf("%s: err = %v, want a controlled timeout error", tc.name, err)
		}
		if strings.Contains(err.Error(), srv.URL) || strings.Contains(err.Error(), "127.0.0.1") {
			t.Fatalf("%s: err leaks upstream details: %v", tc.name, err)
		}
	}
}

// The tunnel action/log shell-outs must carry a deadline on the context
// handed to the command runner; the stub records it instead of waiting the
// production timeout out.
func TestTunnelShellOutsCarryDeadline(t *testing.T) {
	var deadlines []time.Duration
	withRunner(t, func(ctx context.Context, name string, args ...string) ([]byte, error) {
		dl, ok := ctx.Deadline()
		if !ok {
			t.Errorf("%s %v ran without a deadline", name, args)
			return []byte("ok"), nil
		}
		deadlines = append(deadlines, time.Until(dl))
		return []byte("ok"), nil
	})

	if _, err := runAction("restart-frpc", 0); err != nil {
		t.Fatalf("runAction restart-frpc: %v", err)
	}
	if len(deadlines) != 1 || deadlines[0] <= 0 || deadlines[0] > 61*time.Second {
		t.Fatalf("restart deadlines = %v, want one bounded deadline", deadlines)
	}

	if _, err := exec.LookPath("journalctl"); err != nil {
		t.Skip("journalctl not installed; log path falls back to files")
	}
	deadlines = nil
	rr := httptest.NewRecorder()
	handleLogs(rr, httptest.NewRequest("GET", "/api/logs?svc=stream&n=10", nil))
	if len(deadlines) != 1 || deadlines[0] <= 0 || deadlines[0] > 11*time.Second {
		t.Fatalf("journalctl deadlines = %v, want one bounded deadline (body %s)", deadlines, rr.Body.String())
	}
}
