package panel

import (
	"context"
	"debug/elf"
	"encoding/base64"
	"encoding/json"
	"errors"
	"net/http"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
)

const managedTestVersion = "v1.30.0-beta.2"

type managedTestService struct {
	state         managedPanelUnitState
	live          managedPanelRuntime
	expectedNew   string
	beforeStop    func() error
	afterStart    func(newBinary bool) error
	stops, starts int
}

func (s *managedTestService) inspect(context.Context) (managedPanelUnitState, error) {
	return s.state, nil
}
func (s *managedTestService) health(context.Context) (managedPanelRuntime, error) { return s.live, nil }
func (s *managedTestService) stop(context.Context) error {
	s.stops++
	if s.beforeStop != nil {
		if err := s.beforeStop(); err != nil {
			return err
		}
	}
	s.state.Active, s.state.Quiescent = false, true
	return nil
}
func (s *managedTestService) start(context.Context) error {
	s.starts++
	b, err := os.ReadFile(s.state.Executable)
	if err != nil {
		return err
	}
	s.state.Active, s.state.Quiescent = true, false
	s.live = managedPanelRuntime{Version: "v1.0.0", SHA256: sha256HexBytes(b)}
	isNew := s.live.SHA256 == s.expectedNew
	if isNew {
		s.live.Version = managedTestVersion
	}
	if s.afterStart != nil {
		return s.afterStart(isNew)
	}
	return nil
}

type managedTestFixture struct {
	executor           managedPanelExecutor
	service            *managedTestService
	selected           releaseChannelSelection
	doc, entry         map[string]any
	oldBytes, newBytes []byte
}

func newManagedTestFixture(t *testing.T) *managedTestFixture {
	t.Helper()
	if os.Geteuid() == 0 {
		t.Skip("fixture models the unprivileged Panel UID; run as a nonroot Linux user")
	}
	var machine elf.Machine
	switch runtime.GOARCH {
	case "amd64":
		machine = elf.EM_X86_64
	case "arm64":
		machine = elf.EM_AARCH64
	default:
		t.Skip("no catalog Panel artifacts for this architecture")
	}
	root := t.TempDir()
	privateDir := func(name string) string {
		dir := filepath.Join(root, name)
		if err := os.Mkdir(dir, 0700); err != nil {
			t.Fatal(err)
		}
		return dir
	}
	f := &managedTestFixture{
		executor: managedPanelExecutor{
			catalogDir: privateDir("catalog"), stageDir: privateDir("staged"), recoveryDir: privateDir("recovery"),
			executable: filepath.Join(privateDir("bin"), "quantum-panel"), database: filepath.Join(privateDir("data"), "quantum.db"),
			owner: uint32(os.Geteuid()), panelUID: uint32(os.Geteuid()),
		},
		oldBytes: append(catalogTestELF(machine), 1), newBytes: append(catalogTestELF(machine), 2),
	}
	oldCatalogUID := releaseChannelTrustedUID
	releaseChannelTrustedUID = f.executor.owner
	t.Cleanup(func() { releaseChannelTrustedUID = oldCatalogUID })
	f.entry = catalogTestEntry("panel", "beta", runtime.GOARCH, "quantum-panel-linux-"+runtime.GOARCH, f.newBytes)
	f.doc = catalogTestDocument(f.entry)
	catalogTestFile(t, f.executor.catalogDir, "publisher.pem", catalogTestSPKI(t, catalogTestSigningKey("fixture publisher")))
	catalogTestFile(t, f.executor.catalogDir, "panel-signing.pem", catalogTestSPKI(t, catalogTestSigningKey("fixture artifact")))
	// Discovery uses the same signed fixture. The executor must read its own
	// fixed catalog directory, even if the Panel environment changes later.
	t.Setenv(releaseChannelCatalogEnv, f.executor.catalogDir)
	f.resign(t)
	if err := os.WriteFile(f.executor.executable, f.oldBytes, 0755); err != nil {
		t.Fatal(err)
	}
	f.service = &managedTestService{
		state: managedPanelUnitState{Unit: "quantum-panel.service", Executable: f.executor.executable, Database: f.executor.database, UID: f.executor.panelUID, Active: true},
		live:  managedPanelRuntime{Version: "v1.0.0", SHA256: sha256HexBytes(f.oldBytes)}, expectedNew: sha256HexBytes(f.newBytes),
	}
	f.executor.service = f.service
	managedTestDB(t, f.executor.database, `CREATE TABLE schema_migrations (version INTEGER PRIMARY KEY); INSERT INTO schema_migrations VALUES (1); CREATE TABLE data (value TEXT); INSERT INTO data VALUES ('original');`)
	if err := os.Chmod(f.executor.database, 0600); err != nil {
		t.Fatal(err)
	}
	return f
}

func (f *managedTestFixture) resign(t *testing.T) {
	t.Helper()
	catalogTestSign(t, f.executor.catalogDir, mustJSON(f.doc))
	c, err := loadReleaseChannelCatalog()
	if err != nil {
		t.Fatal(err)
	}
	e, ok := c.Select("panel", "beta", "linux", runtime.GOARCH)
	if !ok {
		t.Fatal("test catalog has no Panel entry")
	}
	f.selected = releaseChannelSelection{Channel: "beta", CandidateID: c.candidate(e, "").ID}
	catalogTestFile(t, f.executor.stageDir, f.selected.CandidateID, f.newBytes)
}

func managedTestDB(t *testing.T, path, sql string) {
	t.Helper()
	db, err := openSQLiteForBackup(path)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	if _, err := db.Exec(sql); err != nil {
		t.Fatal(err)
	}
}

func (f *managedTestFixture) assertData(t *testing.T, want string, schema int) {
	t.Helper()
	db, err := openSQLiteForBackup(f.executor.database)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	var value string
	if err := db.QueryRow(`SELECT value FROM data`).Scan(&value); err != nil || value != want {
		t.Fatalf("SQLite value = %q, want %q (%v)", value, want, err)
	}
	var version int
	if err := db.QueryRow(`SELECT max(version) FROM schema_migrations`).Scan(&version); err != nil || version != schema {
		t.Fatalf("SQLite migration = %d, want %d (%v)", version, schema, err)
	}
}

func (f *managedTestFixture) assertBinary(t *testing.T, want []byte) {
	t.Helper()
	b, err := os.ReadFile(f.executor.executable)
	if err != nil || string(b) != string(want) {
		t.Fatalf("wrong installed bytes (%v)", err)
	}
}

func (f *managedTestFixture) journal() string {
	return filepath.Join(f.executor.recoveryDir, "recovery.json")
}

func (f *managedTestFixture) assertJournal(t *testing.T, want bool) {
	t.Helper()
	st, err := os.Lstat(f.journal())
	if want {
		if err != nil || !st.Mode().IsRegular() || st.Mode().Perm() != 0600 {
			t.Fatalf("missing private recovery journal (%v)", err)
		}
	} else if !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("journal was not cleared (%v)", err)
	}
}

func TestManagedPanelTransaction(t *testing.T) {
	f := newManagedTestFixture(t)
	t.Setenv(releaseChannelCatalogEnv, "/synthetic-untrusted-catalog")
	f.service.beforeStop = func() error {
		f.assertJournal(t, true)
		f.assertBinary(t, f.oldBytes)
		return nil
	}
	f.service.afterStart = func(newBinary bool) error {
		if !newBinary {
			t.Error("successful apply started old bytes")
		}
		f.assertJournal(t, true)
		managedTestDB(t, f.executor.database, `UPDATE data SET value = 'migrated'; INSERT INTO schema_migrations VALUES (2);`)
		return nil
	}
	ack := false
	if err := f.executor.apply(context.Background(), f.selected, func() error {
		f.assertJournal(t, true)
		if f.service.stops != 0 {
			t.Fatal("stopped before acknowledgement")
		}
		ack = true
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	if !ack || f.service.stops != 1 || f.service.starts != 1 {
		t.Fatal("apply did not perform one stopped swap")
	}
	f.assertBinary(t, f.newBytes)
	f.assertData(t, "migrated", 2)
	f.assertJournal(t, false)
}

// Capture an actual committed WAL before the synthetic writer's clean close
// can checkpoint it. No process is killed; the live path now models a stopped
// service with its most recent commit present only in WAL.
func managedTestLeaveWAL(t *testing.T, target string) {
	t.Helper()
	source := filepath.Join(t.TempDir(), "source.db")
	old, err := os.ReadFile(target)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(source, old, 0600); err != nil {
		t.Fatal(err)
	}
	db, err := openSQLiteForBackup(source)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	db.SetMaxOpenConns(1)
	if _, err := db.Exec(`PRAGMA journal_mode=WAL; PRAGMA wal_autocheckpoint=0; UPDATE data SET value = 'last old commit';`); err != nil {
		t.Fatal(err)
	}
	for _, suffix := range []string{"", "-wal", "-shm"} {
		b, err := os.ReadFile(source + suffix)
		if err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(target+suffix, b, 0600); err != nil {
			t.Fatal(err)
		}
	}
	mainOnly, err := openSQLiteForBackup("file:" + target + "?immutable=1")
	if err != nil {
		t.Fatal(err)
	}
	defer mainOnly.Close()
	var value string
	if err := mainOnly.QueryRow(`SELECT value FROM data`).Scan(&value); err != nil || value != "original" {
		t.Fatalf("the test's old commit must be WAL-only (%v)", err)
	}
}

func TestManagedPanelRollback(t *testing.T) {
	for _, failure := range []string{"version", "running digest", "database", "old health fails"} {
		t.Run(failure, func(t *testing.T) {
			f := newManagedTestFixture(t)
			f.service.beforeStop = func() error {
				if f.service.stops == 1 {
					managedTestLeaveWAL(t, f.executor.database)
				}
				return nil
			}
			f.service.afterStart = func(newBinary bool) error {
				if newBinary {
					managedTestDB(t, f.executor.database, `UPDATE data SET value = 'new write'; INSERT INTO schema_migrations VALUES (2);`)
					switch failure {
					case "version", "old health fails":
						f.service.live.Version = "v99.0.0"
					case "running digest":
						f.service.live.SHA256 = sha256HexBytes(f.oldBytes)
					case "database":
						managedTestDB(t, f.executor.database, `DROP TABLE schema_migrations;`)
					}
				} else if failure == "old health fails" {
					f.service.live.Version = "v99.0.0"
				}
				return nil
			}
			if err := f.executor.apply(context.Background(), f.selected, nil); err == nil {
				t.Fatal("unhealthy candidate was accepted")
			}
			if f.service.starts != 2 || f.service.stops != 2 {
				t.Fatal("rollback did not restart the previous executable")
			}
			f.assertBinary(t, f.oldBytes)
			f.assertData(t, "last old commit", 1)
			f.assertJournal(t, failure == "old health fails")
		})
	}
}

func TestManagedPanelRecoveryAfterInterruption(t *testing.T) {
	for _, phase := range []string{"prepared", "armed"} {
		t.Run(phase, func(t *testing.T) {
			f := newManagedTestFixture(t)
			crashed := errors.New("simulated updater interruption")
			if phase == "prepared" {
				f.service.beforeStop = func() error {
					f.service.state.Active, f.service.state.Quiescent = false, true
					panic(crashed)
				}
			} else {
				f.service.afterStart = func(newBinary bool) error {
					if newBinary {
						managedTestDB(t, f.executor.database, `PRAGMA journal_mode=WAL; UPDATE data SET value = 'interrupted'; INSERT INTO schema_migrations VALUES (2);`)
						panic(crashed)
					}
					return nil
				}
			}
			func() {
				defer func() {
					if recover() != crashed {
						t.Error("did not reach simulated interruption")
					}
				}()
				_ = f.executor.apply(context.Background(), f.selected, nil)
			}()
			f.assertJournal(t, true)
			f.service.beforeStop = nil
			// No reliance on a matching future catalog or staged candidate.
			if err := os.Remove(filepath.Join(f.executor.catalogDir, "catalog.json")); err != nil {
				t.Fatal(err)
			}
			restarted := f.executor
			if err := restarted.recover(context.Background()); err != nil {
				t.Fatal(err)
			}
			f.assertBinary(t, f.oldBytes)
			f.assertData(t, "original", 1)
			f.assertJournal(t, false)
		})
	}
}

func TestManagedPanelRecoveryRefusesDifferentLayout(t *testing.T) {
	f := newManagedTestFixture(t)
	crashed := errors.New("simulated interruption after swap")
	f.service.afterStart = func(newBinary bool) error {
		if newBinary {
			panic(crashed)
		}
		return nil
	}
	func() {
		defer func() {
			if recover() != crashed {
				t.Fatal("did not reach prepared recovery state")
			}
		}()
		_ = f.executor.apply(context.Background(), f.selected, nil)
	}()
	f.assertJournal(t, true)

	other := newManagedTestFixture(t)
	other.executor.recoveryDir = f.executor.recoveryDir
	managedTestDB(t, other.executor.database, `UPDATE data SET value = 'unrelated installation';`)
	if err := other.executor.recover(context.Background()); err == nil {
		t.Fatal("a pending snapshot could be replayed into another service layout")
	}
	if other.service.starts != 0 || other.service.stops != 0 {
		t.Fatal("reprovisioned service was operated on before the journal was checked")
	}
	other.assertData(t, "unrelated installation", 1)
	f.assertJournal(t, true)
}

func TestManagedPanelRefusesUntrustedInputBeforeStop(t *testing.T) {
	for _, problem := range []string{"catalog signature", "artifact signature", "stage digest", "wrong ELF", "stale", "agent id", "stage symlink", "stage hardlink", "wrong unit", "wrong executable", "writable DB parent", "DB sidecar symlink", "running file mismatch"} {
		t.Run(problem, func(t *testing.T) {
			f := newManagedTestFixture(t)
			stage := filepath.Join(f.executor.stageDir, f.selected.CandidateID)
			switch problem {
			case "catalog signature":
				catalogTestFile(t, f.executor.catalogDir, "catalog.json.sig", make([]byte, 64))
			case "artifact signature":
				f.entry["signature"] = base64.StdEncoding.EncodeToString(make([]byte, 64))
				f.resign(t)
			case "stage digest":
				catalogTestFile(t, f.executor.stageDir, f.selected.CandidateID, f.oldBytes)
			case "wrong ELF":
				f.newBytes = []byte("not a panel executable")
				f.entry = catalogTestEntry("panel", "beta", runtime.GOARCH, "quantum-panel-linux-"+runtime.GOARCH, f.newBytes)
				f.doc = catalogTestDocument(f.entry)
				f.resign(t)
			case "stale":
				previous := f.selected
				f.doc["generation"] = 8
				f.resign(t)
				f.selected = previous
			case "agent id":
				c, err := loadReleaseChannelCatalog()
				if err != nil {
					t.Fatal(err)
				}
				e, _ := c.Select("panel", "beta", "linux", runtime.GOARCH)
				f.selected.CandidateID = c.candidate(e, catalogTestAgentA).ID
			case "stage symlink":
				if err := os.Rename(stage, stage+".other"); err != nil {
					t.Fatal(err)
				}
				if err := os.Symlink(stage+".other", stage); err != nil {
					t.Fatal(err)
				}
			case "stage hardlink":
				if err := os.Link(stage, stage+".other"); err != nil {
					t.Fatal(err)
				}
			case "wrong unit":
				f.service.state.Unit = "gre-panel.service"
			case "wrong executable":
				f.service.state.Executable += ".other"
			case "writable DB parent":
				if err := os.Chmod(filepath.Dir(f.executor.database), 0770); err != nil {
					t.Fatal(err)
				}
			case "DB sidecar symlink":
				if err := os.Symlink(f.executor.database, f.executor.database+"-wal"); err != nil {
					t.Fatal(err)
				}
			case "running file mismatch":
				f.service.live.SHA256 = sha256HexBytes(f.newBytes)
			}
			if err := f.executor.apply(context.Background(), f.selected, nil); err == nil {
				t.Fatal("untrusted input was accepted")
			}
			if f.service.stops != 0 || f.service.starts != 0 {
				t.Fatal("untrusted input caused a service transition")
			}
			f.assertBinary(t, f.oldBytes)
			f.assertJournal(t, false)
		})
	}
}

type managedTestRemote struct {
	available  bool
	selections []releaseChannelSelection
	result     error
}

func (r *managedTestRemote) probe() bool { return r.available }
func (r *managedTestRemote) queue(s releaseChannelSelection) error {
	if !r.available {
		return errManagedPanelUnavailable
	}
	r.selections = append(r.selections, s)
	return r.result
}

func TestManagedPanelExplicitHTTP(t *testing.T) {
	withTempConfig(t)
	catalogTestNoLegacy(t)
	f := newManagedTestFixture(t)
	fake := &managedTestRemote{}
	previous := managedPanelClient
	managedPanelClient = fake
	t.Cleanup(func() { managedPanelClient = previous })
	find := func() map[string]any { return getJSON2(t, handleUpdateAvailable, "/api/update/available?channel=beta") }
	apply := func(s releaseChannelSelection, extra string, want int) map[string]any {
		t.Helper()
		body := strings.TrimSuffix(string(mustJSON(s)), "}") + extra + "}"
		w := catalogTestRequest(handleUpdate, http.MethodPost, "/api/update", body, "")
		if w.Code != want {
			t.Fatalf("apply status = %d, want %d", w.Code, want)
		}
		var response map[string]any
		if err := json.Unmarshal(w.Body.Bytes(), &response); err != nil {
			t.Fatal(err)
		}
		return response
	}
	if d := find(); d["apply_supported"] != false || d["apply_blocked_reason"] == "" {
		t.Fatal("absent executor was not blocked")
	}
	apply(f.selected, "", http.StatusServiceUnavailable)
	fake.available = true
	if d := find(); d["apply_supported"] != true || (d["apply_blocked_reason"] != nil && d["apply_blocked_reason"] != "") {
		t.Fatal("trusted executor capability was not advertised")
	}
	apply(f.selected, `,"unit":"other.service"`, http.StatusBadRequest)
	apply(releaseChannelSelection{Channel: "dev", CandidateID: f.selected.CandidateID}, "", http.StatusConflict)
	if len(fake.selections) != 0 {
		t.Fatal("invalid selection reached the executor")
	}
	if reply := apply(f.selected, "", http.StatusAccepted); reply["status"] != "queued" {
		t.Fatal("apply did not disclose that acceptance was only queuing")
	}
	if len(fake.selections) != 1 || fake.selections[0] != f.selected {
		t.Fatal("executor did not receive exactly the reviewed selection")
	}
	fake.result = errManagedPanelUnconfirmed
	if reply := apply(f.selected, "", http.StatusBadGateway); reply["error_code"] != "E-CHANNEL-06" {
		t.Fatal("uncertain handoff was not distinguished from refusal")
	}
}
