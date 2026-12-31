package panel

// backup_agent_state_test.go — TW-BACKEND1-73 (Backend Developer #1):
// the live agent/tunnel state files (agents.json enrollment registry,
// agent_tunnels.json tunnel store, tunnel_links.json peer links) must
// ride the encrypted backup bundle and survive a restore round trip,
// like mesh-alerts.json (finding F3). They are NOT in quantum.db, so a
// backup without them silently loses agent enrollment tokens and the
// agent-tunnel assignments on restore.

import (
	"os"
	"path/filepath"
	"testing"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

func TestBackupCoversAgentTunnelStateFiles(t *testing.T) {
	newTestEngine(t, time.Now().Add(-time.Hour)) // temp config + in-memory store
	db, err := store.Open(meshDBPath())
	if err != nil {
		t.Fatal(err)
	}
	if err := db.Close(); err != nil {
		t.Fatal(err)
	}
	want := map[string]string{
		"agents.json":        `{"agents":[{"id":"agt_tw73"}],"tokens":[{"token_hash":"sentinel-hash"}]}`,
		"agent_tunnels.json": `{"at_tw73":{"id":"at_tw73","topology":"topo-tw73"}}`,
		"tunnel_links.json":  `{"7":{"base_path":"/qp","tls_pin":"sentinel-pin"}}`,
	}
	for name, body := range want {
		if err := os.WriteFile(filepath.Join(configDir, name), []byte(body), 0o600); err != nil {
			t.Fatal(err)
		}
	}
	tarBytes, man, err := buildBackupTar()
	if err != nil {
		t.Fatal(err)
	}
	for name := range want {
		found := false
		for _, m := range man.Members {
			if m.Name == name {
				found = true
				if m.Mode != 0o600 {
					t.Fatalf("%s must be backed up as 0600, got %o", name, m.Mode)
				}
				if m.Hashed {
					t.Fatalf("%s must carry its content, not hash-only", name)
				}
			}
		}
		if !found {
			t.Fatalf("%s missing from the backup manifest: %+v", name, man.Members)
		}
	}
	_, files, err := untarBackup(tarBytes)
	if err != nil {
		t.Fatal(err)
	}
	fresh := t.TempDir()
	if rc := restoreMembers(&man, files, fresh); rc != 0 {
		t.Fatalf("restore rc=%d", rc)
	}
	for name, body := range want {
		got, err := os.ReadFile(filepath.Join(fresh, name))
		if err != nil {
			t.Fatalf("%s not restored: %v", name, err)
		}
		if string(got) != body {
			t.Fatalf("restored %s differs: %s", name, got)
		}
		if fi, err := os.Stat(filepath.Join(fresh, name)); err != nil || fi.Mode().Perm() != 0o600 {
			t.Fatalf("restored %s mode = %v, %v; want 0600", name, fi.Mode().Perm(), err)
		}
	}
}
