package panel

import (
	"bytes"
	"context"
	"crypto/ed25519"
	"crypto/sha256"
	"crypto/x509"
	"database/sql"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"encoding/pem"
	"errors"
	"fmt"
	"io"
	"net/url"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"time"

	"golang.org/x/sys/unix"
)

const (
	managedPanelUnit        = "quantum-panel.service"
	managedPanelBinaryLimit = 128 << 20
	managedPanelJournal     = "recovery.json"
	managedPanelOldBinary   = "previous-panel"
	managedPanelOldDB       = "previous.sqlite"
)

type managedPanelUnitState struct {
	Unit, Executable, Database string
	UID                        uint32
	Active, Quiescent          bool
}

type managedPanelRuntime struct{ Version, SHA256 string }

// Adapter contract: inspect attests the actual fixed unit, executable and DB
// (not desired settings). Quiescent means no remaining or restarting writer.
// health observes the unit's running executable digest and exact version from
// its own loopback endpoint; it must not infer either from the on-disk binary.
// Only an externally provisioned, privileged adapter may drive this seam.
// Nothing in the Panel constructs a service adapter or starts the executor.
type managedPanelService interface {
	inspect(context.Context) (managedPanelUnitState, error)
	health(context.Context) (managedPanelRuntime, error)
	stop(context.Context) error
	start(context.Context) error
}

// Paths and UID are fixed by the trusted executor, never by a request or the
// Panel environment. owner is root in production; the fake uses its test UID.
// This deliberately requires admin-controlled directories even for the DB:
// the Panel must not be able to replace trusted pathnames or SQLite sidecars.
type managedPanelExecutor struct {
	catalogDir, stageDir, recoveryDir, executable, database string
	owner, panelUID                                         uint32
	service                                                 managedPanelService
}

// Presence of a snapshot hash separates "may have stopped" from "may have
// switched bytes or migrated data". Backups are synced before this advances.
type managedPanelRecovery struct {
	Layout     string `json:"layout"`
	OldVersion string `json:"old_version"`
	OldSHA     string `json:"old_sha256"`
	DBSHA      string `json:"db_sha256"`
	DBSchema   int    `json:"db_schema"`
	DBMode     uint32 `json:"db_mode"`
	DBGID      uint32 `json:"db_gid"`
}

// Moving the service or changing its UID must not replay a pending backup
// into a different installation. Catalog/key rotation does not block recovery.
func (e *managedPanelExecutor) layoutID() string {
	return sha256HexBytes([]byte(fmt.Sprintf("%s\x00%s\x00%s\x00%d", managedPanelUnit, e.executable, e.database, e.panelUID)))
}

func managedPanelDirectory(dir string, owner uint32, private bool) error {
	if !filepath.IsAbs(dir) || filepath.Clean(dir) != dir || dir == "/" {
		return errors.New("managed Panel paths require a fixed absolute directory")
	}
	var st unix.Stat_t
	if err := unix.Lstat("/", &st); err != nil || st.Uid != 0 || st.Mode&0022 != 0 {
		return errors.New("managed Panel trust anchor is not protected")
	}
	path := "/"
	for _, part := range strings.Split(strings.TrimPrefix(dir, "/"), "/") {
		path = filepath.Join(path, part)
		if err := unix.Lstat(path, &st); err != nil || st.Mode&unix.S_IFMT != unix.S_IFDIR || (st.Uid != 0 && st.Uid != owner) {
			return errors.New("managed Panel directory is missing, linked, or untrusted")
		}
		// Allow the synthetic, non-root fixtures below a root-owned sticky /tmp.
		if st.Mode&0022 != 0 && !(owner != 0 && path != dir && st.Uid == 0 && st.Mode&unix.S_ISVTX != 0) {
			return errors.New("managed Panel directory is writable by an untrusted account")
		}
	}
	if st.Uid != owner || (private && st.Mode&0077 != 0) {
		return errors.New("managed Panel directory does not have its required owner or privacy")
	}
	return nil
}

// All call sites first establish protected ancestors. O_NOFOLLOW and the
// fd checks also reject symlinks, hardlinks, devices and unsafe metadata.
func managedPanelOpen(path string, owner, mode uint32) (*os.File, unix.Stat_t, error) {
	var st unix.Stat_t
	fd, err := unix.Open(path, unix.O_RDONLY|unix.O_NOFOLLOW|unix.O_NONBLOCK|unix.O_CLOEXEC, 0)
	if err != nil {
		return nil, st, err
	}
	f := os.NewFile(uintptr(fd), path)
	if err := unix.Fstat(fd, &st); err != nil || st.Uid != owner || st.Nlink != 1 || st.Mode&unix.S_IFMT != unix.S_IFREG || st.Mode & ^(uint32(unix.S_IFMT)|mode) != 0 {
		f.Close()
		return nil, st, errors.New("untrusted managed Panel file")
	}
	return f, st, nil
}

func managedPanelRead(path string, owner, mode uint32, limit int64) ([]byte, error) {
	f, st, err := managedPanelOpen(path, owner, mode)
	if err != nil {
		return nil, err
	}
	defer f.Close()
	if st.Size <= 0 || st.Size > limit {
		return nil, errors.New("invalid managed Panel file size")
	}
	b, err := io.ReadAll(io.LimitReader(f, limit+1))
	if err != nil || int64(len(b)) != st.Size {
		return nil, errors.New("cannot read complete managed Panel file")
	}
	return b, nil
}

func managedPanelSyncDir(path string) error {
	f, err := os.Open(path)
	if err != nil {
		return err
	}
	defer f.Close()
	return f.Sync()
}

// The temp and target share a directory. Sync the complete file before
// rename, then the directory entry. A file capability/ACL is not copied.
func managedPanelReplace(path string, from io.Reader, mode os.FileMode, uid, gid int) error {
	dir := filepath.Dir(path)
	f, err := os.CreateTemp(dir, ".managed-panel-*")
	if err != nil {
		return err
	}
	defer os.Remove(f.Name())
	defer f.Close()
	if _, err := io.Copy(f, from); err != nil {
		return err
	}
	if uid >= 0 {
		if err := f.Chown(uid, gid); err != nil {
			return err
		}
	}
	if err := f.Chmod(mode); err != nil {
		return err
	}
	if err := f.Sync(); err != nil {
		return err
	}
	if err := f.Close(); err != nil {
		return err
	}
	if err := os.Rename(f.Name(), path); err != nil {
		return err
	}
	return managedPanelSyncDir(dir)
}

func (e *managedPanelExecutor) lock() (*os.File, error) {
	if e.owner != uint32(os.Geteuid()) || e.panelUID == 0 || e.service == nil {
		return nil, errManagedPanelUnavailable
	}
	if err := managedPanelDirectory(e.recoveryDir, e.owner, true); err != nil {
		return nil, err
	}
	f, err := os.Open(e.recoveryDir)
	if err != nil {
		return nil, err
	}
	if err := unix.Flock(int(f.Fd()), unix.LOCK_EX|unix.LOCK_NB); err != nil {
		f.Close()
		return nil, errManagedPanelUnavailable
	}
	// Do not reuse backup slots until any previous journal removal is durable.
	if err := f.Sync(); err != nil {
		f.Close()
		return nil, err
	}
	return f, nil
}

func (e *managedPanelExecutor) livePaths() error {
	if filepath.Base(e.executable) != "quantum-panel" || filepath.Base(e.database) != "quantum.db" ||
		filepath.Clean(e.executable) != e.executable || filepath.Clean(e.database) != e.database {
		return errors.New("unexpected managed Panel executable or database path")
	}
	if err := managedPanelDirectory(filepath.Dir(e.executable), e.owner, false); err != nil {
		return err
	}
	return managedPanelDirectory(filepath.Dir(e.database), e.owner, false)
}

func (e *managedPanelExecutor) unit(ctx context.Context) (managedPanelUnitState, error) {
	if err := ctx.Err(); err != nil {
		return managedPanelUnitState{}, err
	}
	u, err := e.service.inspect(ctx)
	if err != nil || u.Unit != managedPanelUnit || u.Executable != e.executable || u.Database != e.database || u.UID != e.panelUID || u.Active == u.Quiescent {
		return managedPanelUnitState{}, errors.New("fixed managed Panel unit, executable, data or service state could not be attested")
	}
	return u, nil
}

func (e *managedPanelExecutor) ready(ctx context.Context) error {
	if err := e.livePaths(); err != nil {
		return err
	}
	if err := managedPanelDirectory(e.catalogDir, e.owner, false); err != nil {
		return err
	}
	if err := managedPanelDirectory(e.stageDir, e.owner, true); err != nil {
		return err
	}
	if _, err := os.Lstat(filepath.Join(e.recoveryDir, managedPanelJournal)); !errors.Is(err, os.ErrNotExist) {
		return errors.New("managed Panel recovery is pending or unavailable")
	}
	if u, err := e.unit(ctx); err != nil || !u.Active {
		return errManagedPanelUnavailable
	}
	return nil
}

func managedPanelPublicKey(b []byte) (ed25519.PublicKey, error) {
	b = bytes.TrimSpace(b)
	p, rest := pem.Decode(b)
	if p == nil || p.Type != "PUBLIC KEY" || len(p.Headers) != 0 || len(bytes.TrimSpace(rest)) != 0 ||
		!bytes.HasPrefix(b, []byte("-----BEGIN PUBLIC KEY-----")) || bytes.Count(b, []byte("-----BEGIN")) != 1 {
		return nil, errManagedPanelRefused
	}
	v, err := x509.ParsePKIXPublicKey(p.Bytes)
	key, ok := v.(ed25519.PublicKey)
	if err != nil || !ok {
		return nil, errManagedPanelRefused
	}
	return key, nil
}

// Root verifies its own catalog and publisher pin. It never uses
// QUANTUM_CHANNEL_CATALOG_DIR or accepts claims/paths from the Panel.
func (e *managedPanelExecutor) selectCandidate(s releaseChannelSelection) (releaseChannelEntry, ed25519.PublicKey, error) {
	refuse := func(err error) (releaseChannelEntry, ed25519.PublicKey, error) {
		return releaseChannelEntry{}, nil, err
	}
	if !isReleaseChannel(s.Channel) || !releaseChannelIDRE.MatchString(s.CandidateID) {
		return refuse(errManagedPanelRefused)
	}
	if err := managedPanelDirectory(e.catalogDir, e.owner, false); err != nil {
		return refuse(errManagedPanelRefused)
	}
	read := func(name string, n int64) ([]byte, error) {
		return managedPanelRead(filepath.Join(e.catalogDir, name), e.owner, 0644, n)
	}
	body, e1 := read("catalog.json", releaseChannelCatalogMax)
	sig, e2 := read("catalog.json.sig", ed25519.SignatureSize)
	publisher, e3 := read("publisher.pem", 4096)
	pub, e4 := managedPanelPublicKey(publisher)
	if errors.Join(e1, e2, e3, e4) != nil || !ed25519.Verify(pub, body, sig) {
		return refuse(errManagedPanelRefused)
	}
	c, err := parseReleaseChannelCatalog(body)
	if err != nil {
		return refuse(errManagedPanelRefused)
	}
	h := sha256.New()
	_, _ = h.Write(pub)
	_, _ = h.Write(body)
	c.proof = hex.EncodeToString(h.Sum(nil))
	entry, ok := c.Select("panel", s.Channel, "linux", runtime.GOARCH)
	if !ok || !time.Now().Before(c.ExpiresAt) || c.candidate(entry, "").ID != s.CandidateID {
		return refuse(errManagedPanelStale)
	}
	artifactPin, err := read("panel-signing.pem", 4096)
	key, keyErr := managedPanelPublicKey(artifactPin)
	if err != nil || keyErr != nil || bytes.Equal(pub, key) {
		return refuse(errManagedPanelRefused)
	}
	return entry, key, nil
}

func (e *managedPanelExecutor) stagedArtifact(s releaseChannelSelection) (releaseChannelEntry, []byte, error) {
	entry, pin, err := e.selectCandidate(s)
	if err != nil {
		return releaseChannelEntry{}, nil, err
	}
	body, err := managedPanelRead(filepath.Join(e.stageDir, s.CandidateID), e.owner, 0600, managedPanelBinaryLimit)
	sig, sigErr := base64.StdEncoding.Strict().DecodeString(entry.Signature)
	if err != nil || sigErr != nil || sha256HexBytes(body) != strings.ToLower(entry.SHA256) || !ed25519.Verify(pin, body, sig) ||
		verifyReleaseChannelAgentELF(body, runtime.GOARCH) != nil {
		return releaseChannelEntry{}, nil, errManagedPanelRefused
	}
	return entry, body, nil
}

func managedPanelNoXattrs(f *os.File) bool {
	n, err := unix.Flistxattr(int(f.Fd()), nil)
	return err == nil && n == 0
}

func (e *managedPanelExecutor) binary() ([]byte, error) {
	f, st, err := managedPanelOpen(e.executable, e.owner, 0755)
	if err != nil {
		return nil, err
	}
	defer f.Close()
	if st.Mode&0777 != 0755 || st.Size <= 0 || st.Size > managedPanelBinaryLimit || !managedPanelNoXattrs(f) {
		return nil, errors.New("managed Panel executable mode, size or extended attributes not supported")
	}
	b, err := io.ReadAll(io.LimitReader(f, managedPanelBinaryLimit+1))
	if err != nil || int64(len(b)) != st.Size {
		return nil, errors.New("cannot read the installed Panel executable")
	}
	return b, nil
}

var managedPanelSidecars = [...]string{"-wal", "-shm", "-journal"}

func (e *managedPanelExecutor) databaseFiles(allowMissing bool) (unix.Stat_t, [3]bool, error) {
	var sidecars [3]bool
	f, st, err := managedPanelOpen(e.database, e.panelUID, 0640)
	if err == nil {
		ok := st.Mode&0600 == 0600 && managedPanelNoXattrs(f)
		f.Close()
		if !ok {
			return st, sidecars, errors.New("managed Panel database permissions or extended attributes not supported")
		}
	} else if !allowMissing || !errors.Is(err, os.ErrNotExist) {
		return st, sidecars, err
	}
	for i, suffix := range managedPanelSidecars {
		f, _, err = managedPanelOpen(e.database+suffix, e.panelUID, 0640)
		if errors.Is(err, os.ErrNotExist) {
			continue
		}
		if err != nil {
			return st, sidecars, err
		}
		f.Close()
		sidecars[i] = true
	}
	return st, sidecars, nil
}

// Use the existing pure-Go SQLite seam: no sqlite3/PATH, global configDir,
// or SQL constructed from caller input. In WAL mode require both protected
// sidecars so a privileged read cannot create sidecars in the live directory.
// An orphan sidecar or rollback journal is unsupported; fail closed.
func managedPanelSQLite(path string, sidecars [3]bool) (*sql.DB, error) {
	if sidecars[0] != sidecars[1] || sidecars[2] {
		return nil, errors.New("managed Panel SQLite sidecars not safe to open")
	}
	q := url.Values{"mode": {"ro"}, "_pragma": {"trusted_schema(OFF)", "busy_timeout(2000)"}}
	if !sidecars[0] {
		q.Set("immutable", "1")
	}
	u := url.URL{Scheme: "file", Path: path, RawQuery: q.Encode()}
	return openSQLiteForBackup(u.String())
}

func managedPanelCheckDB(ctx context.Context, db *sql.DB) (int, error) {
	var check string
	var schema int
	if err := db.QueryRowContext(ctx, "PRAGMA quick_check(1)").Scan(&check); err != nil || check != "ok" {
		return 0, errors.New("managed Panel database integrity check failed")
	}
	if err := db.QueryRowContext(ctx, "SELECT max(version) FROM schema_migrations").Scan(&schema); err != nil || schema <= 0 {
		return 0, errors.New("managed Panel database migration ledger unavailable")
	}
	return schema, nil
}

func (e *managedPanelExecutor) verify(ctx context.Context, sha, version string) (managedPanelRuntime, int, error) {
	u, err := e.unit(ctx)
	if err != nil || !u.Active {
		return managedPanelRuntime{}, 0, errors.New("managed Panel service is not active")
	}
	live, err := e.service.health(ctx)
	if err != nil || live.SHA256 != sha || !releaseChannelVersionRE.MatchString(live.Version) || (version != "" && live.Version != version) {
		return managedPanelRuntime{}, 0, errors.New("running managed Panel digest or loopback version did not match")
	}
	binary, err := e.binary()
	if err != nil || sha256HexBytes(binary) != sha {
		return live, 0, errors.New("installed managed Panel digest did not match")
	}
	_, sidecars, err := e.databaseFiles(false)
	if err != nil {
		return live, 0, err
	}
	db, err := managedPanelSQLite(e.database, sidecars)
	if err != nil {
		return live, 0, err
	}
	defer db.Close()
	schema, err := managedPanelCheckDB(ctx, db)
	return live, schema, err
}

func (e *managedPanelExecutor) stop(ctx context.Context) error {
	u, err := e.unit(ctx)
	if err != nil {
		return err
	}
	if u.Active {
		if err := e.service.stop(ctx); err != nil {
			return err
		}
		u, err = e.unit(ctx)
	}
	if err != nil || !u.Quiescent {
		return errors.New("managed Panel quiescence not proven")
	}
	return nil
}

func (e *managedPanelExecutor) start(ctx context.Context) error {
	u, err := e.unit(ctx)
	if err != nil || !u.Quiescent {
		return errors.New("managed Panel cannot start without a verified stopped unit")
	}
	return e.service.start(ctx)
}

func (e *managedPanelExecutor) saveJournal(j managedPanelRecovery) error {
	b, err := json.Marshal(j)
	if err != nil {
		return err
	}
	return managedPanelReplace(filepath.Join(e.recoveryDir, managedPanelJournal), bytes.NewReader(b), 0600, -1, -1)
}

func (e *managedPanelExecutor) clearJournal() error {
	if err := os.Remove(filepath.Join(e.recoveryDir, managedPanelJournal)); err != nil {
		return err
	}
	if err := managedPanelSyncDir(e.recoveryDir); err != nil {
		return err
	}
	// Backups must survive until journal removal is durable.
	_ = os.Remove(filepath.Join(e.recoveryDir, managedPanelOldBinary))
	_ = os.Remove(filepath.Join(e.recoveryDir, managedPanelOldDB))
	return nil
}

func (e *managedPanelExecutor) snapshot(ctx context.Context, j *managedPanelRecovery) error {
	st, sidecars, err := e.databaseFiles(false)
	if err != nil {
		return err
	}
	db, err := managedPanelSQLite(e.database, sidecars)
	if err != nil {
		return err
	}
	defer db.Close()
	f, err := os.CreateTemp(e.recoveryDir, ".sqlite-snapshot-*")
	if err != nil {
		return err
	}
	defer os.Remove(f.Name())
	defer f.Close()
	if _, err := db.ExecContext(ctx, "VACUUM INTO ?", f.Name()); err != nil {
		return err
	}
	copyDB, err := managedPanelSQLite(f.Name(), [3]bool{})
	if err != nil {
		return err
	}
	schema, err := managedPanelCheckDB(ctx, copyDB)
	closeErr := copyDB.Close()
	if err != nil || closeErr != nil {
		return errors.Join(err, closeErr)
	}
	h := sha256.New()
	if _, err := io.Copy(h, f); err != nil {
		return err
	}
	if err := f.Sync(); err != nil {
		return err
	}
	if err := os.Rename(f.Name(), filepath.Join(e.recoveryDir, managedPanelOldDB)); err != nil {
		return err
	}
	if err := managedPanelSyncDir(e.recoveryDir); err != nil {
		return err
	}
	j.DBSHA, j.DBSchema, j.DBMode, j.DBGID = hex.EncodeToString(h.Sum(nil)), schema, st.Mode&0777, st.Gid
	return e.saveJournal(*j)
}

func (e *managedPanelExecutor) apply(ctx context.Context, s releaseChannelSelection, acknowledge func() error) error {
	lock, err := e.lock()
	if err != nil {
		return err
	}
	defer lock.Close()
	return e.applyLocked(ctx, s, acknowledge)
}

func (e *managedPanelExecutor) applyLocked(ctx context.Context, s releaseChannelSelection, acknowledge func() error) error {
	if err := e.ready(ctx); err != nil {
		return fmt.Errorf("%w: %v", errManagedPanelUnavailable, err)
	}
	entry, candidate, err := e.stagedArtifact(s)
	if err != nil {
		return err
	}
	old, err := e.binary()
	if err != nil {
		return err
	}
	oldSHA := sha256HexBytes(old)
	live, schema, err := e.verify(ctx, oldSHA, "")
	if err != nil {
		return err
	}
	j := managedPanelRecovery{Layout: e.layoutID(), OldVersion: live.Version, OldSHA: oldSHA, DBSchema: schema}
	if err := managedPanelReplace(filepath.Join(e.recoveryDir, managedPanelOldBinary), bytes.NewReader(old), 0600, -1, -1); err != nil {
		return err
	}
	if err := e.saveJournal(j); err != nil {
		return err
	}
	// Acknowledge only after responsibility and recovery are durable; the
	// service may stop before its HTTP response reaches the browser.
	var runErr error
	if acknowledge != nil {
		runErr = acknowledge()
	}
	if runErr == nil {
		runErr = e.switchTo(ctx, s, entry, candidate, &j)
	}
	if runErr == nil {
		return e.clearJournal()
	}
	rollbackCtx, cancel := context.WithTimeout(context.WithoutCancel(ctx), 60*time.Second)
	defer cancel()
	if err := e.restoreLocked(rollbackCtx); err != nil {
		return errors.Join(runErr, fmt.Errorf("managed Panel recovery retained: %w", err))
	}
	return runErr
}

func (e *managedPanelExecutor) switchTo(ctx context.Context, s releaseChannelSelection, entry releaseChannelEntry, body []byte, j *managedPanelRecovery) error {
	if err := e.stop(ctx); err != nil {
		return err
	}
	if err := e.snapshot(ctx, j); err != nil {
		return err
	}
	// A rotated or expired catalog between preflight and swap must not apply.
	_, pin, err := e.selectCandidate(s)
	if err != nil {
		return err
	}
	sig, err := base64.StdEncoding.Strict().DecodeString(entry.Signature)
	if err != nil || !ed25519.Verify(pin, body, sig) {
		return errManagedPanelRefused
	}
	if err := ctx.Err(); err != nil {
		return err
	}
	if err := managedPanelReplace(e.executable, bytes.NewReader(body), 0755, -1, -1); err != nil {
		return err
	}
	if err := e.start(ctx); err != nil {
		return err
	}
	_, schema, err := e.verify(ctx, strings.ToLower(entry.SHA256), entry.Version)
	if err == nil && schema < j.DBSchema {
		return errors.New("managed Panel database migration ledger moved backwards")
	}
	return err
}

// Recover exclusively from local, private journal/backups. No browser-driven
// recovery RPC and no reliance on a still-published candidate or signing key.
func (e *managedPanelExecutor) recover(ctx context.Context) error {
	lock, err := e.lock()
	if err != nil {
		return err
	}
	defer lock.Close()
	return e.restoreLocked(ctx)
}

func (e *managedPanelExecutor) restoreLocked(ctx context.Context) error {
	b, err := managedPanelRead(filepath.Join(e.recoveryDir, managedPanelJournal), e.owner, 0600, 4096)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	if err != nil {
		return err
	}
	var j managedPanelRecovery
	fields, err := decodeReleaseChannelObject(b, &j, "layout", "old_version", "old_sha256", "db_sha256", "db_schema", "db_mode", "db_gid")
	if err != nil || len(fields) != 7 || j.Layout != e.layoutID() || !releaseChannelVersionRE.MatchString(j.OldVersion) || !releaseChannelIDRE.MatchString(j.OldSHA) || j.DBSchema <= 0 ||
		(j.DBSHA == "" && (j.DBMode != 0 || j.DBGID != 0)) ||
		(j.DBSHA != "" && (!releaseChannelIDRE.MatchString(j.DBSHA) || (j.DBMode != 0600 && j.DBMode != 0640))) {
		return errors.New("invalid managed Panel recovery journal; not overwriting anything")
	}
	if err := e.livePaths(); err != nil {
		return err
	}
	u, err := e.unit(ctx)
	if err != nil {
		return err
	}
	installed, err := e.binary()
	if err != nil {
		return err
	}
	if j.DBSHA != "" {
		if err := e.restoreFiles(ctx, j); err != nil {
			return err
		}
		u.Active = false // restoreFiles proved quiescence
	} else if sha256HexBytes(installed) != j.OldSHA {
		return errors.New("installed Panel changed before the recorded swap; recovery retained")
	}
	if !u.Active {
		if err := e.start(ctx); err != nil {
			return err
		}
	}
	_, schema, err := e.verify(ctx, j.OldSHA, j.OldVersion)
	if err != nil {
		return err
	}
	if schema != j.DBSchema {
		return errors.New("restored Panel migration ledger did not match")
	}
	return e.clearJournal()
}

func (e *managedPanelExecutor) restoreFiles(ctx context.Context, j managedPanelRecovery) error {
	old, err := managedPanelRead(filepath.Join(e.recoveryDir, managedPanelOldBinary), e.owner, 0600, managedPanelBinaryLimit)
	if err != nil || sha256HexBytes(old) != j.OldSHA {
		return errors.New("previous Panel bytes could not be verified")
	}
	snap, _, err := managedPanelOpen(filepath.Join(e.recoveryDir, managedPanelOldDB), e.owner, 0600)
	if err != nil {
		return err
	}
	defer snap.Close()
	h := sha256.New()
	if _, err := io.Copy(h, snap); err != nil {
		return err
	}
	if hex.EncodeToString(h.Sum(nil)) != j.DBSHA {
		return errors.New("previous Panel SQLite data could not be verified")
	}
	if _, err := snap.Seek(0, io.SeekStart); err != nil {
		return err
	}
	if err := e.stop(ctx); err != nil {
		return err
	}
	_, sidecars, err := e.databaseFiles(true)
	if err != nil {
		return err
	}
	for i, suffix := range managedPanelSidecars {
		if sidecars[i] {
			if err := os.Remove(e.database + suffix); err != nil {
				return err
			}
		}
	}
	if err := managedPanelReplace(e.database, snap, os.FileMode(j.DBMode), int(e.panelUID), int(j.DBGID)); err != nil {
		return err
	}
	// Verify the installed snapshot before startup changes SQLite again.
	f, _, err := managedPanelOpen(e.database, e.panelUID, 0640)
	if err != nil {
		return err
	}
	defer f.Close()
	h.Reset()
	if _, err := io.Copy(h, f); err != nil || hex.EncodeToString(h.Sum(nil)) != j.DBSHA {
		return errors.New("restored Panel SQLite bytes did not match")
	}
	return managedPanelReplace(e.executable, bytes.NewReader(old), 0755, -1, -1)
}
