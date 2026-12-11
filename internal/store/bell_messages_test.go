package store

import (
	"encoding/json"
	"path/filepath"
	"testing"
)

func TestBellExpiryIsBasedOnFirstReadAndSurvivesRestart(t *testing.T) {
	path := filepath.Join(t.TempDir(), "quantum.db")
	open := func() *Store {
		t.Helper()
		s, err := Open(path)
		if err != nil {
			t.Fatal(err)
		}
		return s
	}
	s := open()
	const start int64 = 2_100_000_000
	for _, key := range []string{"older-unread", "read-me", "newer-unread"} {
		body, _ := json.Marshal(map[string]string{"key": key})
		if _, err := s.db.Exec(`INSERT INTO bell_messages(event) VALUES (?)`, string(body)); err != nil {
			_ = s.Close()
			t.Fatalf("saving a notification: %v", err)
		}
	}
	var readID int64
	if err := s.db.QueryRow(`SELECT id FROM bell_messages WHERE event LIKE '%read-me%'`).Scan(&readID); err != nil {
		t.Fatal(err)
	}
	if err := s.ReadBellMessage(readID, start); err != nil {
		t.Fatal(err)
	}
	if err := s.ReadBellMessage(readID, start+3600); err != nil {
		t.Fatal(err)
	}
	if err := s.Close(); err != nil {
		t.Fatal(err)
	}
	s = open()
	defer s.Close()
	var first int64
	if err := s.db.QueryRow(`SELECT read_at FROM bell_messages WHERE id=?`, readID).Scan(&first); err != nil || first != start {
		t.Fatalf("after reopen: first read=%d err=%v", first, err)
	}
	for _, tc := range []struct {
		now   int64
		count int
	}{{start + 86399, 3}, {start + 86400, 2}, {start + 604800, 2}} {
		if err := s.PruneBellMessages(tc.now); err != nil {
			t.Fatal(err)
		}
		var count int
		if err := s.db.QueryRow(`SELECT count(*) FROM bell_messages`).Scan(&count); err != nil || count != tc.count {
			t.Fatalf("at %d: count=%d want=%d err=%v", tc.now, count, tc.count, err)
		}
	}
}
