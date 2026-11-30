package panel

import (
	"os"
	"path/filepath"
	"syscall"
	"testing"
)

func TestCredentialCLIPreservesOwnership(t *testing.T) {
	uid, gid := os.Geteuid(), os.Getegid()
	if uid == 0 {
		// Check both fields when privileged; otherwise use a different group
		// the current user can assign to a file they own.
		uid, gid = 12345, 12346
	} else {
		groups, err := os.Getgroups()
		if err != nil {
			t.Fatal(err)
		}
		for _, group := range groups {
			if group != gid {
				gid = group
				break
			}
		}
		if gid == os.Getegid() {
			t.Skip("requires a supplementary group or root to vary fixture ownership")
		}
	}
	dir := t.TempDir()
	config := filepath.Join(dir, "panel.json")
	sessions := filepath.Join(dir, "sessions.json")
	credentialFixtureWrite(t, config, credentialFixtureConfig, 0o640)
	credentialFixtureWrite(t, sessions, credentialFixtureSessions, 0o640)
	for _, path := range []string{config, sessions} {
		if err := os.Chown(path, uid, gid); err != nil {
			t.Fatal(err)
		}
	}

	code, output := runCredentialCLI(t, dir, "", "set-username", "new-admin")
	assertCredentialOutputNeutral(t, output)
	if code != 0 {
		t.Fatalf("set-username exited %d, want 0", code)
	}
	for _, path := range []string{config, sessions} {
		info := credentialFixtureStat(t, path)
		st := info.Sys().(*syscall.Stat_t)
		if int(st.Uid) != uid || int(st.Gid) != gid || info.Mode().Perm() != 0o640 {
			t.Fatal("credential CLI changed file ownership or mode")
		}
	}
	if valid := string(credentialFixtureRead(t, sessions)); valid == credentialFixtureSessions {
		t.Fatal("set-username did not replace the persisted session store")
	}
}
