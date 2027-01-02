package panel

// Regression tests: a client disconnect must stop the synchronous agent
// command wait promptly instead of holding the handler (and the pending
// entry) for the full 20-90s command timeout. Cancelling the wait does
// not recall a command already sent to the agent.

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/gorilla/websocket"
)

// cancelTestAgent registers a fake live agent session backed by a real
// loopback WebSocket pair. The returned client end reads whatever the
// panel dispatches; it never replies, so command waits would otherwise
// run to their full timeout.
func cancelTestAgent(t *testing.T, id string) (*agentConn, *websocket.Conn) {
	t.Helper()
	serverWS := make(chan *websocket.Conn, 1)
	done := make(chan struct{})
	up := websocket.Upgrader{}
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		ws, err := up.Upgrade(w, r, nil)
		if err != nil {
			return
		}
		serverWS <- ws
		<-done
	}))
	client, _, err := websocket.DefaultDialer.Dial("ws"+strings.TrimPrefix(srv.URL, "http"), nil)
	if err != nil {
		srv.Close()
		t.Fatalf("dial fake agent: %v", err)
	}
	conn := &agentConn{
		id:      id,
		ws:      <-serverWS,
		closed:  make(chan struct{}),
		pending: map[string]chan agentCommandResult{},
	}
	agentHubMu.Lock()
	agentHubConns[id] = conn
	agentHubMu.Unlock()
	t.Cleanup(func() {
		agentHubMu.Lock()
		delete(agentHubConns, id)
		agentHubMu.Unlock()
		close(done)
		_ = client.Close()
		_ = conn.ws.Close()
		srv.Close()
	})
	return conn, client
}

func pendingLen(conn *agentConn) int {
	conn.cmdMu.Lock()
	defer conn.cmdMu.Unlock()
	return len(conn.pending)
}

// A disconnect during the wait must return the handler promptly, without
// a misleading 502 for a request the client already abandoned.
func TestAgentOpPostReturnsPromptlyOnClientCancel(t *testing.T) {
	conn, client := cancelTestAgent(t, "agt_cancel_op")
	ctx, cancel := context.WithCancel(context.Background())
	req := httptest.NewRequest(http.MethodPost, "/api/agents/agt_cancel_op/op",
		strings.NewReader(`{"op":"diag.ping"}`)).WithContext(ctx)
	req.SetPathValue("id", "agt_cancel_op")
	rec := httptest.NewRecorder()
	returned := make(chan struct{})
	go func() {
		defer close(returned)
		handleAgentOpPost(rec, req)
	}()
	// Wait until the command is actually dispatched, then disconnect.
	_ = client.SetReadDeadline(time.Now().Add(2 * time.Second))
	if _, _, err := client.ReadMessage(); err != nil {
		t.Fatalf("command was not dispatched: %v", err)
	}
	cancel()
	select {
	case <-returned:
	case <-time.After(2 * time.Second):
		t.Fatal("handler kept waiting after client cancel (full command timeout would be 20s)")
	}
	if rec.Code == http.StatusBadGateway {
		t.Fatalf("cancelled request got misleading 502: %s", rec.Body.String())
	}
	if n := pendingLen(conn); n != 0 {
		t.Fatalf("pending entries after cancel = %d, want 0", n)
	}
}

func TestAgentHubCommandContextCancelDuringWait(t *testing.T) {
	conn, client := cancelTestAgent(t, "agt_cancel_wait")
	ctx, cancel := context.WithCancel(context.Background())
	errCh := make(chan error, 1)
	go func() {
		_, err := agentHubCommandContext(ctx, "agt_cancel_wait", "diag.ping", nil, 30*time.Second)
		errCh <- err
	}()
	_ = client.SetReadDeadline(time.Now().Add(2 * time.Second))
	if _, _, err := client.ReadMessage(); err != nil {
		t.Fatalf("command was not dispatched: %v", err)
	}
	cancel()
	select {
	case err := <-errCh:
		if !errors.Is(err, context.Canceled) {
			t.Fatalf("err = %v, want context.Canceled", err)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("wait did not stop promptly on cancel")
	}
	if n := pendingLen(conn); n != 0 {
		t.Fatalf("pending entries after cancel = %d, want 0", n)
	}
}

// A pre-cancelled request must never dispatch the command at all.
func TestAgentHubCommandContextPreCancelledSendsNothing(t *testing.T) {
	conn, client := cancelTestAgent(t, "agt_cancel_pre")
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	if _, err := agentHubCommandContext(ctx, "agt_cancel_pre", "fw.apply", nil, 30*time.Second); !errors.Is(err, context.Canceled) {
		t.Fatalf("err = %v, want context.Canceled", err)
	}
	if n := pendingLen(conn); n != 0 {
		t.Fatalf("pending entries = %d, want 0", n)
	}
	_ = client.SetReadDeadline(time.Now().Add(300 * time.Millisecond))
	if _, _, err := client.ReadMessage(); err == nil {
		t.Fatal("pre-cancelled request dispatched a command")
	}
}
