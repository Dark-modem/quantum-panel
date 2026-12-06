package panel

// channel_catalog_apply_audit_test.go — a queued Panel apply is a mutation
// like any other: the audit line names the administrator who asked for it
// and the address the request came from.

import (
	"debug/elf"
	"net/http"
	"net/http/httptest"
	"os"
	"runtime"
	"strings"
	"testing"
)

type channelAuditFakeRemote struct{}

func (channelAuditFakeRemote) probe() bool { return true }

func (channelAuditFakeRemote) queue(releaseChannelSelection) error { return nil }

func TestReleaseChannelPanelApplyIsAuditedAsTheRequester(t *testing.T) {
	withTempConfig(t)
	catalogTestNoLegacy(t)
	doc := catalogTestDocument(catalogTestEntry("panel", "beta", runtime.GOARCH, "panel-linux-"+runtime.GOARCH, catalogTestELF(elf.EM_X86_64)))
	catalogTestFixture(t, doc)
	previous := managedPanelClient
	managedPanelClient = channelAuditFakeRemote{}
	t.Cleanup(func() { managedPanelClient = previous })
	oldUser := cfg.Username
	cfg.Username = "admin-fixture"
	t.Cleanup(func() { cfg.Username = oldUser })
	_ = os.Remove(auditLogPath())

	discover := getJSON2(t, handleUpdateAvailable, "/api/update/available?channel=beta")
	if discover["apply_supported"] != true {
		t.Fatalf("fixture: apply must look supported here: %v", discover)
	}
	id := catalogTestCandidate(t, discover, "")
	r := httptest.NewRequest(http.MethodPost, "/api/update", strings.NewReader(`{"channel":"beta","candidate_id":"`+id+`"}`))
	r.RemoteAddr = "203.0.113.7:41234"
	w := httptest.NewRecorder()
	handleUpdate(w, r)
	if w.Code != http.StatusAccepted {
		t.Fatalf("apply status = %d: %s", w.Code, w.Body.String())
	}
	line, err := os.ReadFile(auditLogPath())
	if err != nil {
		t.Fatal(err)
	}
	for _, want := range []string{`EVENT=panel_channel_queued user="admin-fixture"`, "ip=203.0.113.7", "channel=beta candidate=" + id} {
		if !strings.Contains(string(line), want) {
			t.Fatalf("audit line lacks %q: %s", want, line)
		}
	}
}
