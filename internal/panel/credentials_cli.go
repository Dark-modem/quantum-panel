package panel

import (
	"bufio"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"unicode/utf8"
)

var localUsernamePattern = regexp.MustCompile(`^[A-Za-z0-9._-]{3,32}$`)

func cliSetPasswordStdin(in io.Reader) int {
	// Bound reads to one line (including CRLF) plus one byte to reject
	// trailing data. The caller must close stdin after supplying the line.
	input := bufio.NewReaderSize(io.LimitReader(in, passwordMaxBytes+3), passwordMaxBytes+2)
	raw, err := input.ReadSlice('\n')
	line := string(raw) // ReadByte may refill the reader's buffer.
	if err == nil {
		line = strings.TrimSuffix(line[:len(line)-1], "\r")
		_, err = input.ReadByte()
	}
	if err != io.EOF || len(line) > passwordMaxBytes || strings.ContainsAny(line, "\r\n\x00") || !utf8.ValidString(line) {
		fmt.Fprintln(os.Stderr, "Error: expected one bounded password line on stdin.")
		return 1
	}
	password := strings.TrimSpace(line) // Same normalization as web login.
	if err := ValidatePasswordStrength(password); err != nil {
		fmt.Fprintln(os.Stderr, "Error:", err)
		return 1
	}
	return cliChangeLocalCredential("pass_hash", hashPassword(password))
}

func cliSetUsername(args []string) int {
	if len(args) != 1 || !localUsernamePattern.MatchString(args[0]) {
		fmt.Fprintln(os.Stderr, "Usage: quantum-panel set-username NEW (3–32 ASCII letters, digits, dots, underscores or hyphens)")
		return 2
	}
	return cliChangeLocalCredential("username", args[0])
}

// cliChangeLocalCredential edits the active config only, without loadOrInit's
// provisioning, recovery or environment password override. The console
// handles the restart and reports a revocation failure as a partial update.
func cliChangeLocalCredential(field, value string) int {
	if v := os.Getenv("GRE_PANEL_DIR"); v != "" {
		configDir = v
	}
	path := cfgPath()
	info, err := os.Lstat(path)
	if err != nil || !info.Mode().IsRegular() {
		fmt.Fprintln(os.Stderr, "Error: an existing valid panel.json is required.")
		return 1
	}
	data, err := os.ReadFile(path)
	var current panelConfig
	var fields map[string]json.RawMessage
	if err != nil || json.Unmarshal(data, &current) != nil || strings.TrimSpace(current.PassHash) == "" || json.Unmarshal(data, &fields) != nil {
		fmt.Fprintln(os.Stderr, "Error: an existing valid panel.json is required.")
		return 1
	}
	fields[field], _ = json.Marshal(value) // A string always marshals.
	updated, err := json.MarshalIndent(fields, "", "  ")
	if err != nil || replaceCredentialFile(path, info, updated) != nil {
		fmt.Fprintln(os.Stderr, "Error: credential update could not be saved.")
		return 1
	}
	if err := revokePersistedSessions(); err != nil {
		LogSecurityAudit("local_credential_changed", "local-cli", "terminal", "session revocation failed")
		fmt.Fprintln(os.Stderr, "Credential updated, but session revocation failed.")
		return 3
	}
	LogSecurityAudit("local_credential_changed", "local-cli", "terminal", "existing sessions revoked")
	fmt.Println("Credential updated. Existing sessions revoked.")
	return 0
}

func revokePersistedSessions() error {
	path := sessionFile()
	info, err := os.Lstat(path)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	if err != nil {
		return err
	}
	return replaceCredentialFile(path, info, mustJSON(sessionStore{Tokens: map[string]int64{}}))
}

// replaceCredentialFile never creates a new destination. Stage with 0600
// permissions and restore the original metadata only just before publishing.
func replaceCredentialFile(path string, info os.FileInfo, data []byte) error {
	if !info.Mode().IsRegular() {
		return errors.New("credential state is not a regular file")
	}
	f, err := os.CreateTemp(filepath.Dir(path), ".credential-*")
	if err != nil {
		return err
	}
	tmp := f.Name()
	defer os.Remove(tmp)
	defer f.Close()
	if _, err := f.Write(data); err != nil {
		return err
	}
	if err := preserveCredentialOwner(f, info); err != nil {
		return err
	}
	if err := f.Chmod(info.Mode()); err != nil {
		return err
	}
	if err := f.Sync(); err != nil {
		return err
	}
	if err := f.Close(); err != nil {
		return err
	}
	// Don't knowingly replace a destination that changed or disappeared
	// during staging (for example, a concurrent config save).
	current, err := os.Lstat(path)
	if err != nil {
		return err
	}
	if !os.SameFile(info, current) || info.Mode() != current.Mode() || info.Size() != current.Size() || !info.ModTime().Equal(current.ModTime()) {
		return errors.New("credential state changed during update")
	}
	return os.Rename(tmp, path)
}
