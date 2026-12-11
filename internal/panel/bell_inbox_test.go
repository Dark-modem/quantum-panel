package panel

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func TestBellReadAndDeletePreserveAlertHistory(t *testing.T) {
	e, _ := newTestEngine(t, time.Now())
	previous := meshAlertEng
	meshAlertEng = e
	t.Cleanup(func() { meshAlertEng = previous })
	e.Run()
	t.Cleanup(e.Stop)
	mux := http.NewServeMux()
	registerMeshAlertRoutes(mux, "/test")
	tok := newSessionToken()
	addSession(tok)
	t.Cleanup(func() { dropSession(tok) })
	const inbox = "/test/api/mesh/alerts/inbox"
	request := func(method, path string, session, csrf bool, status int) *httptest.ResponseRecorder {
		t.Helper()
		r := httptest.NewRequest(method, path, nil)
		if session {
			r.AddCookie(&http.Cookie{Name: "gre_session", Value: tok})
		}
		if csrf {
			r.Header.Set("X-CSRF-Token", GenerateCSRFToken(tok))
		}
		w := httptest.NewRecorder()
		mux.ServeHTTP(w, r)
		if w.Code != status {
			t.Fatalf("%s %s: got %d, want %d", method, path, w.Code, status)
		}
		return w
	}
	type message struct {
		ID     int64                `json:"id"`
		ReadAt int64                `json:"read_at"`
		Event  meshAlertHistoryItem `json:"event"`
	}
	page := func(wantCount, wantUnread int) []message {
		t.Helper()
		w := request("GET", inbox, true, false, 200)
		var p struct {
			Items  []message `json:"items"`
			Unread int       `json:"unread"`
		}
		if err := json.Unmarshal(w.Body.Bytes(), &p); err != nil || p.Items == nil || len(p.Items) != wantCount || p.Unread != wantUnread {
			t.Fatalf("inbox count=%d unread=%d, want %d and %d; err=%v", len(p.Items), p.Unread, wantCount, wantUnread, err)
		}
		return p.Items
	}
	request("GET", inbox, false, false, 401)
	page(0, 0)
	e.note("engine_install", "first", "agt_a", "info", "First result")
	e.note("engine_install", "second", "agt_a", "warn", "Second result")
	msgs := page(2, 2)
	if msgs[0].ID <= msgs[1].ID || msgs[0].Event.Key != "second" || msgs[1].Event.Key != "first" {
		t.Fatalf("message identity/order: %+v", msgs)
	}
	item := fmt.Sprintf("%s/%d", inbox, msgs[1].ID)
	request("POST", item+"/read", true, false, 403)
	request("DELETE", item, true, false, 403)
	page(2, 2)
	request("POST", item+"/read", true, true, 200)
	readAt := page(2, 1)[1].ReadAt
	request("POST", item+"/read", true, true, 200)
	if next := page(2, 1)[1].ReadAt; readAt == 0 || next != readAt {
		t.Fatalf("first read time changed: %d -> %d", readAt, next)
	}
	request("DELETE", item, true, true, 200)
	request("DELETE", item, true, true, 200)
	if got := page(1, 1); got[0].ID != msgs[0].ID {
		t.Fatal("deletion removed a different message")
	}
	_, history, _ := e.currentAlertsView()
	if len(history) != 2 {
		t.Fatal("deleting an inbox message erased operator history")
	}
}

func TestBellInstallHistoryDoesNotDuplicateDurableOutcome(t *testing.T) {
	e, _ := newTestEngine(t, time.Now())
	previous := meshAlertEng
	meshAlertEng = e
	t.Cleanup(func() { meshAlertEng = previous })
	e.Run()
	t.Cleanup(e.Stop)
	s := meshStoreMust(t)
	if err := s.StartEngineInstallJob("fixture", "fixture-core", 20, ""); err != nil {
		t.Fatal(err)
	}
	if _, won, err := s.FinishEngineInstallJob("fixture", "fixture-core", ""); err != nil || !won {
		t.Fatalf("finish: %v %v", won, err)
	}
	uiEngineInstallNote("fixture", "fixture-core", "done", 100, "")
	page, err := s.BellInbox(0, time.Now().Unix())
	_, history, _ := e.currentAlertsView()
	if err != nil || len(page.Items) != 1 || len(history) != 1 {
		t.Fatalf("inbox=%d history=%d err=%v", len(page.Items), len(history), err)
	}
}
