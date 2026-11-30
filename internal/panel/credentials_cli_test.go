package panel

import (
	"context"
	"encoding/json"
	"errors"
	"os"
	"os/exec"
	"path/filepath"
	"reflect"
	"strings"
	"testing"
	"time"
)

const (
	credentialFixturePassword = "Fixture-only9!D"
	credentialFixtureHash     = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"
	credentialFixtureBase     = "fixture-private-path"
	credentialFixtureConfig   = `{"username":"fixture-admin","pass_hash":"` + credentialFixtureHash + `","base_path":"` + credentialFixtureBase + `","port":7777,"future":{"n":9007199254740993,"a":[null,false]}}`
	credentialFixtureSessions = `{"tokens":{"fixture-session":4102444800}}`
)

// Run the actual dispatcher in a child so its exit status and both output
// streams are observable, including on builds that still call os.Exit there.
func TestCredentialCLIProcess(t *testing.T) {
	if len(os.Args) >= 4 && os.Args[2] == "--" {
		os.Exit(Main(os.Args[3:]))
	}
}

func runCredentialCLI(t *testing.T, dir, input string, args ...string) (int, string) {
	t.Helper()
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()
	tmp := t.TempDir() // Includes the child TestMain's scratch directory.
	cmd := exec.CommandContext(ctx, os.Args[0], append([]string{"-test.run=^TestCredentialCLIProcess$", "--"}, args...)...)
	cmd.Env = append(cmd.Environ(), "GRE_PANEL_DIR="+dir, "GRE_PANEL_PASSWORD=", "TMPDIR="+tmp, "TMP="+tmp, "TEMP="+tmp)
	cmd.Stdin = strings.NewReader(input)
	out, err := cmd.CombinedOutput()
	if ctx.Err() != nil {
		t.Fatal("credential CLI timed out")
	}
	if err != nil {
		var exit *exec.ExitError
		if !errors.As(err, &exit) {
			t.Fatal(err)
		}
		return exit.ExitCode(), string(out)
	}
	return 0, string(out)
}

func credentialFixtureWrite(t *testing.T, path, data string, mode os.FileMode) os.FileInfo {
	t.Helper()
	if err := os.WriteFile(path, []byte(data), mode); err != nil {
		t.Fatal(err)
	}
	if err := os.Chmod(path, mode); err != nil {
		t.Fatal(err)
	}
	return credentialFixtureStat(t, path)
}

func credentialFixtureStat(t *testing.T, path string) os.FileInfo {
	t.Helper()
	// Stat via a handle so the original file ID stays available after the
	// rename (on Windows os.Stat(path) can resolve the ID lazily).
	f, err := os.Open(path)
	if err != nil {
		t.Fatal(err)
	}
	defer f.Close()
	info, err := f.Stat()
	if err != nil {
		t.Fatal(err)
	}
	return info
}

func credentialFixtureRead(t *testing.T, path string) []byte {
	t.Helper()
	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	return data
}

func assertCredentialOutputNeutral(t *testing.T, output string) {
	t.Helper()
	for _, forbidden := range []string{credentialFixturePassword, credentialFixtureHash, credentialFixtureBase, "argon2id$", "http://", "https://"} {
		if strings.Contains(output, forbidden) {
			t.Fatal("credential CLI output disclosed fixture data")
		}
	}
}

func assertCredentialReplacement(t *testing.T, path string, before os.FileInfo) {
	t.Helper()
	after := credentialFixtureStat(t, path)
	if os.SameFile(before, after) || before.Mode() != after.Mode() {
		t.Fatal("file was not replaced or its mode changed")
	}
}

func assertCredentialConfigChange(t *testing.T, path, field string) json.RawMessage {
	t.Helper()
	var before, after map[string]json.RawMessage
	if err := json.Unmarshal([]byte(credentialFixtureConfig), &before); err != nil {
		t.Fatal(err)
	}
	if err := json.Unmarshal(credentialFixtureRead(t, path), &after); err != nil {
		t.Fatal("updated config is not a JSON object")
	}
	value := after[field]
	delete(before, field)
	delete(after, field)
	// Compact each value so formatting changes are immaterial, but numbers
	// greater than the range of exact float64 integers must round-trip.
	beforeJSON, _ := json.Marshal(before)
	afterJSON, _ := json.Marshal(after)
	if string(beforeJSON) != string(afterJSON) {
		t.Fatal("credential CLI changed unrelated config fields")
	}
	return value
}

func TestCredentialCLIPassword(t *testing.T) {
	for _, tc := range []struct{ name, input, password string }{
		{"LF", "\t " + credentialFixturePassword + " \t\n", credentialFixturePassword},
		{"CRLF at limit", credentialFixturePassword + strings.Repeat("x", 128-len(credentialFixturePassword)) + "\r\n", credentialFixturePassword + strings.Repeat("x", 128-len(credentialFixturePassword))},
		{"EOF", credentialFixturePassword, credentialFixturePassword},
	} {
		t.Run(tc.name, func(t *testing.T) {
			dir := t.TempDir()
			config := filepath.Join(dir, "panel.json")
			sessions := filepath.Join(dir, "sessions.json")
			configInfo := credentialFixtureWrite(t, config, credentialFixtureConfig, 0o640)
			sessionsInfo := credentialFixtureWrite(t, sessions, credentialFixtureSessions, 0o660)

			code, output := runCredentialCLI(t, dir, tc.input, "password", "--stdin")
			assertCredentialOutputNeutral(t, output)
			if code != 0 {
				t.Fatalf("password --stdin exited %d, want 0", code)
			}
			var hash string
			if err := json.Unmarshal(assertCredentialConfigChange(t, config, "pass_hash"), &hash); err != nil || !strings.HasPrefix(hash, argonPrefix) {
				t.Fatal("new password was not stored as an Argon2id hash")
			}
			if ok, upgrade := verifyPassword(hash, tc.password); !ok || upgrade {
				t.Fatal("new hash is not accepted by login in the current format")
			}
			assertCredentialReplacement(t, config, configInfo)
			assertCredentialReplacement(t, sessions, sessionsInfo)
			var saved sessionStore
			want := sessionStore{Tokens: map[string]int64{}}
			if err := json.Unmarshal(credentialFixtureRead(t, sessions), &saved); err != nil || !reflect.DeepEqual(saved, want) {
				t.Fatal("persisted sessions were not cleared in the session store format")
			}
		})
	}
}

func TestCredentialCLIUsername(t *testing.T) {
	for _, name := range []string{"a0_", "Q.0_-a" + strings.Repeat("Z", 26)} {
		t.Run(name, func(t *testing.T) {
			dir := t.TempDir()
			config := filepath.Join(dir, "panel.json")
			before := credentialFixtureWrite(t, config, credentialFixtureConfig, 0o640)
			code, output := runCredentialCLI(t, dir, "", "set-username", name)
			assertCredentialOutputNeutral(t, output)
			if code != 0 {
				t.Fatalf("set-username exited %d, want 0", code)
			}
			var username string
			if err := json.Unmarshal(assertCredentialConfigChange(t, config, "username"), &username); err != nil || username != name {
				t.Fatal("username not saved as supplied")
			}
			assertCredentialReplacement(t, config, before)
			if _, err := os.Lstat(filepath.Join(dir, "sessions.json")); !errors.Is(err, os.ErrNotExist) {
				t.Fatal("CLI created a session store unnecessarily")
			}
		})
	}
}

func TestCredentialCLIRejectsInvalidInput(t *testing.T) {
	for _, tc := range []struct {
		name, input string
		args        []string
	}{
		{"empty", "", []string{"password", "--stdin"}},
		{"whitespace only", "\t \r\n", []string{"password", "--stdin"}},
		{"weak", "weakpassword9\n", []string{"password", "--stdin"}},
		{"oversized", credentialFixturePassword + strings.Repeat("x", 4096), []string{"password", "--stdin"}},
		{"oversized before trim", credentialFixturePassword + strings.Repeat(" ", 128), []string{"password", "--stdin"}},
		{"multiline", credentialFixturePassword + "\nsecond line\n", []string{"password", "--stdin"}},
		{"extra newline", credentialFixturePassword + "\n\n", []string{"password", "--stdin"}},
		{"bare CR", credentialFixturePassword + "\r", []string{"password", "--stdin"}},
		{"NUL", credentialFixturePassword + "\x00\n", []string{"password", "--stdin"}},
		{"broken UTF-8", credentialFixturePassword + "\xff\n", []string{"password", "--stdin"}},
		{"password extra argument", credentialFixturePassword, []string{"password", "--stdin", "extra"}},
		{"password flag after value", credentialFixturePassword, []string{"password", credentialFixturePassword, "--stdin"}},
		{"password inline value", credentialFixturePassword, []string{"password", "--stdin=" + credentialFixturePassword}},
		{"username missing", "", []string{"set-username"}},
		{"username extra argument", "", []string{"set-username", "name", "extra"}},
		{"username too short", "", []string{"set-username", "ab"}},
		{"username too long", "", []string{"set-username", strings.Repeat("a", 33)}},
		{"username Unicode", "", []string{"set-username", "misé"}},
		{"username newline", "", []string{"set-username", "good\n"}},
		{"username spaces", "", []string{"set-username", " name "}},
		{"username slash", "", []string{"set-username", "a/b"}},
	} {
		t.Run(tc.name, func(t *testing.T) {
			dir := t.TempDir()
			config := filepath.Join(dir, "panel.json")
			sessions := filepath.Join(dir, "sessions.json")
			credentialFixtureWrite(t, config, credentialFixtureConfig, 0o600)
			credentialFixtureWrite(t, sessions, credentialFixtureSessions, 0o600)
			code, output := runCredentialCLI(t, dir, tc.input, tc.args...)
			assertCredentialOutputNeutral(t, output)
			if code <= 0 || code == 3 {
				t.Fatalf("exit = %d, want an input error", code)
			}
			if string(credentialFixtureRead(t, config)) != credentialFixtureConfig || string(credentialFixtureRead(t, sessions)) != credentialFixtureSessions {
				t.Fatal("CLI changed state on invalid input")
			}
		})
	}
}

func TestCredentialCLIRequiresExistingConfig(t *testing.T) {
	for _, args := range [][]string{{"password", "--stdin"}, {"set-username", "new-admin"}} {
		for _, tc := range []struct{ name, config string }{
			{"missing", ""}, {"malformed", `{"username":`}, {"not an object", `null`},
			{"missing hash", `{"username":"fixture-admin"}`},
			{"bad field type", `{"pass_hash":"` + credentialFixtureHash + `","port":"invalid"}`},
		} {
			t.Run(args[0]+"/"+tc.name, func(t *testing.T) {
				dir := t.TempDir()
				config := filepath.Join(dir, "panel.json")
				if tc.config != "" {
					credentialFixtureWrite(t, config, tc.config, 0o600)
				}
				sessions := filepath.Join(dir, "sessions.json")
				credentialFixtureWrite(t, sessions, credentialFixtureSessions, 0o600)
				code, output := runCredentialCLI(t, dir, credentialFixturePassword, args...)
				assertCredentialOutputNeutral(t, output)
				if code <= 0 || code == 3 {
					t.Fatalf("exit = %d, want a config error", code)
				}
				if tc.config == "" {
					if _, err := os.Lstat(config); !errors.Is(err, os.ErrNotExist) {
						t.Fatal("CLI initialized a missing config")
					}
				} else if string(credentialFixtureRead(t, config)) != tc.config {
					t.Fatal("CLI overwrote invalid config")
				}
				if string(credentialFixtureRead(t, sessions)) != credentialFixtureSessions {
					t.Fatal("CLI revoked sessions without committing a credential change")
				}
			})
		}
	}
}

func TestCredentialCLISessionRevocationFailure(t *testing.T) {
	dir := t.TempDir()
	config := filepath.Join(dir, "panel.json")
	credentialFixtureWrite(t, config, credentialFixtureConfig, 0o600)
	if err := os.Mkdir(filepath.Join(dir, "sessions.json"), 0o700); err != nil {
		t.Fatal(err)
	}
	code, output := runCredentialCLI(t, dir, "", "set-username", "new-admin")
	assertCredentialOutputNeutral(t, output)
	if code != 3 {
		t.Fatalf("exit = %d, want 3 for committed config and failed revocation", code)
	}
	if !strings.Contains(output, "Credential updated") || !strings.Contains(output, "revocation failed") {
		t.Fatal("CLI did not report the partial result")
	}
	if string(assertCredentialConfigChange(t, config, "username")) != `"new-admin"` {
		t.Fatal("credential was not committed before the revocation failure")
	}
}
