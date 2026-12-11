package store

import (
	"encoding/json"
	"path/filepath"
	"strings"
	"testing"
)

func TestBellInstallResultCommitsWithJob(t *testing.T) {
	path := filepath.Join(t.TempDir(), "panel.db")
	s, err := Open(path)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = s.Close() })
	const id, core = "fixture-agent", "fixture-core"
	if err = s.StartEngineInstallJob(id, core, 40, ""); err != nil {
		t.Fatal(err)
	}
	if _, err = s.DB().Exec(`CREATE TRIGGER reject_test_bell BEFORE INSERT ON bell_messages BEGIN SELECT RAISE(ABORT,'test storage failure'); END`); err != nil {
		t.Fatal(err)
	}
	if _, _, err = s.FinishEngineInstallJob(id, core, ""); err == nil {
		t.Fatal("job completed despite failure to store its notification")
	}
	j, ok, err := s.EngineInstallJob(id, core)
	if err != nil || !ok || j.State != "running" {
		t.Fatalf("non-atomic job: %+v %v", j, err)
	}
	if _, err = s.DB().Exec(`DROP TRIGGER reject_test_bell`); err != nil {
		t.Fatal(err)
	}
	if _, _, err = s.FinishEngineInstallJob(id, core, ""); err != nil {
		t.Fatal(err)
	}
	if _, won, err := s.FinishEngineInstallJob(id, core, ""); err != nil || won {
		t.Fatalf("duplicate finish: won=%v err=%v", won, err)
	}
	if err = s.StartEngineInstallJob(id, core, 20, "retry"); err != nil {
		t.Fatal(err)
	}
	if _, _, err = s.FailEngineInstallJob(id, core, "private diagnostic fixture"); err != nil {
		t.Fatal(err)
	}
	if err = s.Close(); err != nil {
		t.Fatal(err)
	}
	s, err = Open(path)
	if err != nil {
		t.Fatal(err)
	}
	page, err := s.BellInbox(0, 2_100_000_000)
	if err != nil || len(page.Items) != 2 || page.Unread != 2 {
		t.Fatalf("after restart: messages=%d unread=%d err=%v", len(page.Items), page.Unread, err)
	}
	for i, m := range page.Items {
		var e struct {
			Rule, Sev string
			UI        struct{ Title map[string]string }
		}
		if err := json.Unmarshal(m.Event, &e); err != nil {
			t.Fatal(err)
		}
		if e.Rule != "engine_install" || e.UI.Title["fa"] == "" || !strings.Contains(e.UI.Title["en"], id) || strings.Contains(string(m.Event), "private diagnostic") {
			t.Fatalf("invalid result message %d", i)
		}
		if (e.Sev == "warn") != (i == 0) {
			t.Fatalf("wrong severity %d: %s", i, e.Sev)
		}
	}
}
