package panel

// Only the explicitly provisioned systemd profile below is supported. This
// adapter is not started by the Panel, and is not a provisioning mechanism.

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"sync/atomic"
	"time"

	"golang.org/x/sys/unix"
)

const (
	managedPanelSystemctl     = "/usr/bin/systemctl"
	managedPanelSystemdBin    = "/usr/local/bin/quantum-panel"
	managedPanelSystemdData   = "/etc/quantum-panel"
	managedPanelSystemdDB     = managedPanelSystemdData + "/quantum.db"
	managedPanelSystemdUnit   = "/etc/systemd/system/" + managedPanelUnit
	managedPanelSystemdCgroup = "/system.slice/" + managedPanelUnit
	managedPanelSystemdLimit  = 16 << 10
)

var errManagedPanelSystemdEvidence = errors.New("managed Panel systemd evidence not accepted")

// These values are provisioned by a trusted root launcher, never from the
// request or the Panel's own configuration. uid/gid are a dedicated non-root
// account/group; there must not be other writers run under that account.
type managedPanelSystemdSpec struct {
	uid, gid uint32
	port     uint16
	basePath string
}

func (s managedPanelSystemdSpec) valid() bool {
	return s.uid != 0 && s.gid != 0 && s.uid != ^uint32(0) && s.gid != ^uint32(0) && s.port >= 1024 && basePathRe.MatchString(s.basePath)
}

func (s managedPanelSystemdSpec) environment() []string {
	return []string{
		"QUANTUM_PANEL_DIR=" + managedPanelSystemdData,
		"GRE_PANEL_DIR=" + managedPanelSystemdData,
		"GRE_PANEL_HTTP_BIND=127.0.0.1",
		"GRE_PANEL_PORT=" + strconv.Itoa(int(s.port)),
		releaseChannelCatalogEnv + "=/etc/quantum/channels",
	}
}

// Compare the entire administrator-owned fragment, not an approximation of
// systemd's directive/override grammar. No install section, restart policy,
// helper commands, delegation, socket activation or writable DB directory.
func (s managedPanelSystemdSpec) fragment() string {
	return fmt.Sprintf(`[Unit]
Description=Quantum Panel (managed update profile)

[Service]
Type=exec
ExitType=main
User=%d
Group=%d
Environment=%s
WorkingDirectory=/
ExecStart=%s
Slice=system.slice
Restart=no
Delegate=no
KillMode=control-group
SendSIGKILL=yes
TimeoutStartSec=10s
TimeoutStopSec=10s
NoNewPrivileges=yes
CapabilityBoundingSet=
ProtectControlGroups=yes
`, s.uid, s.gid, strings.Join(s.environment(), " "), managedPanelSystemdBin)
}

type managedPanelSystemdOp uint8

const (
	managedPanelSystemdShow managedPanelSystemdOp = iota
	managedPanelSystemdStop
	managedPanelSystemdStart
)

// systemctl versions can omit the display of some empty structured arrays
// even with --all. If any of these arrays is emitted it must be empty. The
// byte-exact fragment and the loaded fragment/drop-in/reload checks also apply.
var managedPanelSystemdEmptyArrays = []string{
	"EnvironmentFiles", "ExecCondition", "ExecStartPre", "ExecStartPost", "ExecReload", "ExecStop", "ExecStopPost",
}

var managedPanelSystemdRequired = []string{
	"Id", "Names", "LoadState", "UnitFileState", "FragmentPath", "SourcePath", "DropInPaths", "NeedDaemonReload", "Transient",
	"User", "Group", "DynamicUser", "Type", "ExitType", "Restart", "Delegate", "KillMode", "SendSIGKILL", "Slice", "NoNewPrivileges", "ProtectControlGroups",
	"RootDirectory", "RootImage", "WorkingDirectory", "Environment", "PassEnvironment", "UnsetEnvironment", "ExecStart",
	"TriggeredBy", "UpheldBy", "Job", "ControlPID", "FreezerState", "MainPID", "ActiveState", "SubState", "ControlGroup",
	"Requires", "Conflicts", "Wants", "BindsTo", "BoundBy", "RequiredBy", "Requisite", "RequisiteOf", "ConflictedBy", "ConsistsOf", "PropagatesStopTo", "OnFailure", "OnSuccess",
}

func managedPanelSystemdArgs(op managedPanelSystemdOp) ([]string, error) {
	args := []string{"--system", "--no-pager", "--no-ask-password"}
	switch op {
	case managedPanelSystemdShow:
		properties := strings.Join(managedPanelSystemdRequired, ",") + "," + strings.Join(managedPanelSystemdEmptyArrays, ",")
		args = append(args, "--all", "--property="+properties, "show")
	case managedPanelSystemdStop:
		args = append(args, "--job-mode=fail", "stop")
	case managedPanelSystemdStart:
		args = append(args, "--job-mode=fail", "start")
	default:
		return nil, errManagedPanelSystemdEvidence
	}
	return append(args, "--", managedPanelUnit), nil
}

type managedPanelSystemdOutput struct{ bytes.Buffer }

func (b *managedPanelSystemdOutput) Write(p []byte) (int, error) {
	if len(p) > managedPanelSystemdLimit-b.Len() {
		return 0, errManagedPanelSystemdEvidence
	}
	return b.Buffer.Write(p)
}

func managedPanelRunSystemd(ctx context.Context, op managedPanelSystemdOp) ([]byte, error) {
	args, err := managedPanelSystemdArgs(op)
	if err != nil || os.Geteuid() != 0 || managedPanelDirectory(filepath.Dir(managedPanelSystemctl), 0, false) != nil {
		return nil, errManagedPanelSystemdEvidence
	}
	f, st, err := managedPanelOpen(managedPanelSystemctl, 0, 0755)
	if err != nil {
		return nil, errManagedPanelSystemdEvidence
	}
	trusted := st.Mode&0777 == 0755 && managedPanelNoXattrs(f)
	_ = f.Close()
	if !trusted {
		return nil, errManagedPanelSystemdEvidence
	}
	limit := 15 * time.Second
	if op == managedPanelSystemdShow {
		limit = time.Second
	}
	ctx, cancel := context.WithTimeout(ctx, limit)
	defer cancel()
	cmd := exec.CommandContext(ctx, managedPanelSystemctl, args...)
	cmd.Dir = "/"
	cmd.Env = []string{"PATH=/usr/bin:/usr/sbin", "LC_ALL=C", "TZ=UTC", "SYSTEMD_COLORS=0", "SYSTEMD_URLIFY=0"}
	cmd.WaitDelay = 250 * time.Millisecond
	var output managedPanelSystemdOutput
	// Do not expose raw stdout, stderr or command errors to a caller.
	if op == managedPanelSystemdShow {
		cmd.Stdout = &output
	}
	if err := cmd.Run(); err != nil {
		return nil, errManagedPanelSystemdEvidence
	}
	return output.Bytes(), nil
}

type managedPanelSystemdIdentity struct{ start, dev, ino uint64 }

type managedPanelSystemdProcess interface {
	identity() (managedPanelSystemdIdentity, error)
	digest(context.Context, managedPanelSystemdIdentity) (string, error)
	ownsConnection(context.Context, *net.TCPAddr, *net.TCPAddr) (bool, error)
	Close() error
}

type managedPanelSystemdService struct {
	spec         managedPanelSystemdSpec
	run          func(context.Context, managedPanelSystemdOp) ([]byte, error)
	readFragment func() ([]byte, error)
	openProcess  func(int) (managedPanelSystemdProcess, error)
	cgroupEmpty  func() (bool, error)
}

var _ managedPanelService = (*managedPanelSystemdService)(nil)

// No caller-supplied paths, unit names, executables or commands are accepted.
// There is intentionally no launcher until a compatible DB lifecycle is
// reviewed: the stock Panel requires SQLite sidecar creation in this parent.
func newManagedPanelSystemdService(spec managedPanelSystemdSpec) (*managedPanelSystemdService, error) {
	if os.Geteuid() != 0 || !spec.valid() {
		return nil, errManagedPanelSystemdEvidence
	}
	return &managedPanelSystemdService{
		spec: spec, run: managedPanelRunSystemd, readFragment: managedPanelReadSystemdFragment,
		openProcess: func(pid int) (managedPanelSystemdProcess, error) { return managedPanelOpenSystemdProcess(pid, spec) },
		cgroupEmpty: managedPanelSystemdGroupEmpty,
	}, nil
}

func managedPanelReadSystemdFragment() ([]byte, error) {
	// Reject the stock layout before contacting systemd, irrespective of what
	// the loaded unit says. The executor independently enforces this as well.
	for _, dir := range []string{filepath.Dir(managedPanelSystemdBin), managedPanelSystemdData, filepath.Dir(managedPanelSystemdUnit)} {
		if managedPanelDirectory(dir, 0, false) != nil {
			return nil, errManagedPanelSystemdEvidence
		}
	}
	return managedPanelRead(managedPanelSystemdUnit, 0, 0644, 4096)
}

var managedPanelSystemdExecStart = regexp.MustCompile(`^\{ path=` + regexp.QuoteMeta(managedPanelSystemdBin) +
	` ; argv\[\]=` + regexp.QuoteMeta(managedPanelSystemdBin) +
	` ; ignore_errors=no ; start_time=\[[^\[\]{};\r\n]{1,128}\] ; stop_time=\[[^\[\]{};\r\n]{1,128}\] ; pid=[0-9]{1,10} ; code=[A-Za-z0-9_()\-]+ ; status=[A-Za-z0-9_+\-/]+ \}$`)

func (s *managedPanelSystemdService) observe(ctx context.Context) (state managedPanelUnitState, pid int, err error) {
	refuse := func() (managedPanelUnitState, int, error) {
		return managedPanelUnitState{}, 0, errManagedPanelSystemdEvidence
	}
	if ctx.Err() != nil || !s.spec.valid() {
		return refuse()
	}
	fragment, err := s.readFragment()
	if err != nil || string(fragment) != s.spec.fragment() {
		return refuse()
	}
	body, err := s.run(ctx, managedPanelSystemdShow)
	if err != nil || ctx.Err() != nil || len(body) > managedPanelSystemdLimit || len(body) == 0 || body[len(body)-1] != '\n' {
		return refuse()
	}
	props := make(map[string]string)
	for _, line := range strings.Split(string(body[:len(body)-1]), "\n") {
		key, val, ok := strings.Cut(line, "=")
		if _, duplicate := props[key]; duplicate || !ok || strings.ContainsAny(val, "\x00\r") {
			return refuse()
		}
		props[key] = val
	}
	expected := map[string]string{
		"Id": managedPanelUnit, "Names": managedPanelUnit, "LoadState": "loaded", "UnitFileState": "static",
		"FragmentPath": managedPanelSystemdUnit, "SourcePath": "", "DropInPaths": "", "NeedDaemonReload": "no", "Transient": "no",
		"User": strconv.FormatUint(uint64(s.spec.uid), 10), "Group": strconv.FormatUint(uint64(s.spec.gid), 10), "DynamicUser": "no",
		"Type": "exec", "ExitType": "main", "Restart": "no", "Delegate": "no", "KillMode": "control-group", "SendSIGKILL": "yes", "Slice": "system.slice",
		"NoNewPrivileges": "yes", "ProtectControlGroups": "yes", "RootDirectory": "", "RootImage": "", "WorkingDirectory": "/",
		"Environment": strings.Join(s.spec.environment(), " "), "PassEnvironment": "", "UnsetEnvironment": "",
		// With --all, systemctl renders a zero Job ID as a present, empty
		// property. A missing key is not proof of no job.
		"TriggeredBy": "", "UpheldBy": "", "Job": "", "ControlPID": "0", "FreezerState": "running",
		// No other service may be pulled in, stopped by propagation, or
		// started by an OnFailure/OnSuccess hook. Keep default boot/shutdown
		// ordering, but accept only the standard prerequisites and conflict.
		"Conflicts": "shutdown.target", "Wants": "", "BindsTo": "", "BoundBy": "", "RequiredBy": "", "Requisite": "",
		"RequisiteOf": "", "ConflictedBy": "", "ConsistsOf": "", "PropagatesStopTo": "", "OnFailure": "", "OnSuccess": "",
	}
	if requires := props["Requires"]; requires != "system.slice sysinit.target" && requires != "sysinit.target system.slice" {
		return refuse()
	}
	for key, want := range expected {
		if got, present := props[key]; !present || got != want {
			return refuse()
		}
	}
	for _, key := range managedPanelSystemdEmptyArrays {
		if props[key] != "" {
			return refuse()
		}
		delete(props, key)
	}
	if len(props) != len(managedPanelSystemdRequired) || !managedPanelSystemdExecStart.MatchString(props["ExecStart"]) {
		return refuse()
	}
	for _, key := range managedPanelSystemdRequired {
		if _, ok := props[key]; !ok {
			return refuse()
		}
	}
	state = managedPanelUnitState{Unit: managedPanelUnit, Executable: managedPanelSystemdBin, Database: managedPanelSystemdDB, UID: s.spec.uid}
	cg := props["ControlGroup"]
	if props["ActiveState"] == "active" && props["SubState"] == "running" && cg == managedPanelSystemdCgroup {
		pid, err := strconv.ParseUint(props["MainPID"], 10, 31)
		if err == nil && pid > 1 && strconv.FormatUint(pid, 10) == props["MainPID"] {
			state.Active = true
			return state, int(pid), nil
		}
	}
	stopped := (props["ActiveState"] == "inactive" && props["SubState"] == "dead") || (props["ActiveState"] == "failed" && props["SubState"] == "failed")
	if stopped && props["MainPID"] == "0" && (cg == "" || cg == managedPanelSystemdCgroup) {
		if empty, err := s.cgroupEmpty(); err == nil && empty && ctx.Err() == nil {
			state.Quiescent = true
			return state, 0, nil
		}
	}
	return refuse()
}

func (s *managedPanelSystemdService) inspect(ctx context.Context) (managedPanelUnitState, error) {
	state, pid, err := s.observe(ctx)
	if err != nil || !state.Active {
		return state, err
	}
	p, err := s.openProcess(pid)
	if err != nil {
		return managedPanelUnitState{}, errManagedPanelSystemdEvidence
	}
	defer p.Close()
	if _, err := p.identity(); err != nil || ctx.Err() != nil {
		return managedPanelUnitState{}, errManagedPanelSystemdEvidence
	}
	return state, nil
}

func (s *managedPanelSystemdService) stop(ctx context.Context) error {
	return s.change(ctx, managedPanelSystemdStop)
}

func (s *managedPanelSystemdService) start(ctx context.Context) error {
	return s.change(ctx, managedPanelSystemdStart)
}

func (s *managedPanelSystemdService) change(ctx context.Context, op managedPanelSystemdOp) error {
	if op != managedPanelSystemdStop && op != managedPanelSystemdStart {
		return errManagedPanelSystemdEvidence
	}
	starting := op == managedPanelSystemdStart
	state, err := s.inspect(ctx)
	if err != nil || (starting && !state.Quiescent) || (!starting && !state.Active) {
		return errManagedPanelSystemdEvidence
	}
	if _, err := s.run(ctx, op); err != nil {
		return errManagedPanelSystemdEvidence
	}
	state, err = s.inspect(ctx)
	if err != nil || (starting && !state.Active) || (!starting && !state.Quiescent) {
		return errManagedPanelSystemdEvidence
	}
	return nil
}

func managedPanelSystemdParseCgroup(body []byte) (bool, error) {
	// populated includes all descendant cgroups, not just cgroup.procs.
	switch string(body) {
	case "populated 0\nfrozen 0\n":
		return true, nil
	case "populated 1\nfrozen 0\n":
		return false, nil
	default:
		return false, errManagedPanelSystemdEvidence
	}
}

func managedPanelSystemdGroupEmpty() (bool, error) {
	const root = "/sys/fs/cgroup"
	dir := root + managedPanelSystemdCgroup
	var fs unix.Statfs_t
	if unix.Statfs(root, &fs) != nil || fs.Type != unix.CGROUP2_SUPER_MAGIC || managedPanelDirectory(filepath.Dir(dir), 0, false) != nil {
		return false, errManagedPanelSystemdEvidence
	}
	if _, err := os.Lstat(dir); errors.Is(err, os.ErrNotExist) {
		return true, nil // Known cgroup-v2 parent, and no remaining unit cgroup.
	}
	if managedPanelDirectory(dir, 0, false) != nil {
		return false, errManagedPanelSystemdEvidence
	}
	f, _, err := managedPanelOpen(filepath.Join(dir, "cgroup.events"), 0, 0444)
	if err != nil {
		return false, errManagedPanelSystemdEvidence
	}
	defer f.Close()
	body, err := io.ReadAll(io.LimitReader(f, 128))
	if err != nil {
		return false, errManagedPanelSystemdEvidence
	}
	return managedPanelSystemdParseCgroup(body)
}

// Keep the proc PID directory open. A recycled numeric PID cannot retarget
// reads made relative to this descriptor.
type managedPanelLinuxProcess struct {
	dir        *os.File
	pid        int
	spec       managedPanelSystemdSpec
	executable string
	owner      uint32
}

func managedPanelOpenSystemdProcess(pid int, spec managedPanelSystemdSpec) (*managedPanelLinuxProcess, error) {
	var fs unix.Statfs_t
	if pid < 2 || unix.Statfs("/proc", &fs) != nil || fs.Type != unix.PROC_SUPER_MAGIC || managedPanelDirectory("/proc", 0, false) != nil {
		return nil, errManagedPanelSystemdEvidence
	}
	fd, err := unix.Open("/proc/"+strconv.Itoa(pid), unix.O_RDONLY|unix.O_DIRECTORY|unix.O_NOFOLLOW|unix.O_CLOEXEC, 0)
	if err != nil {
		return nil, errManagedPanelSystemdEvidence
	}
	return &managedPanelLinuxProcess{dir: os.NewFile(uintptr(fd), "panel proc"), pid: pid, spec: spec, executable: managedPanelSystemdBin}, nil
}

func (p *managedPanelLinuxProcess) Close() error { return p.dir.Close() }

func (p *managedPanelLinuxProcess) read(name string, limit int64) ([]byte, error) {
	fd, err := unix.Openat(int(p.dir.Fd()), name, unix.O_RDONLY|unix.O_NOFOLLOW|unix.O_CLOEXEC|unix.O_NONBLOCK, 0)
	if err != nil {
		return nil, errManagedPanelSystemdEvidence
	}
	f := os.NewFile(uintptr(fd), "panel proc entry")
	defer f.Close()
	body, err := io.ReadAll(io.LimitReader(f, limit+1))
	if err != nil || int64(len(body)) > limit {
		return nil, errManagedPanelSystemdEvidence
	}
	return body, nil
}

func (p *managedPanelLinuxProcess) startTime() (uint64, error) {
	body, err := p.read("stat", 4096)
	end := bytes.LastIndexByte(body, ')')
	if err != nil || end < 0 || !bytes.HasPrefix(body, []byte(strconv.Itoa(p.pid)+" (")) {
		return 0, errManagedPanelSystemdEvidence
	}
	fields := strings.Fields(string(body[end+1:]))
	if len(fields) <= 19 || len(fields[0]) != 1 || !strings.Contains("RSDI", fields[0]) {
		return 0, errManagedPanelSystemdEvidence
	}
	start, err := strconv.ParseUint(fields[19], 10, 64) // Field 22 of /proc/PID/stat.
	if err != nil || start == 0 {
		return 0, errManagedPanelSystemdEvidence
	}
	return start, nil
}

func (p *managedPanelLinuxProcess) credentials() bool {
	body, err := p.read("status", managedPanelSystemdLimit)
	if err != nil {
		return false
	}
	uid, gid := strconv.FormatUint(uint64(p.spec.uid), 10), strconv.FormatUint(uint64(p.spec.gid), 10)
	want := map[string]string{"Uid:": uid, "Gid:": gid, "NoNewPrivs:": "1", "CapEff:": "0000000000000000"}
	for _, line := range strings.Split(string(body), "\n") {
		key, _, _ := strings.Cut(line, "\t")
		val, ok := want[key]
		if !ok {
			continue
		}
		fields := strings.Fields(line)
		n := 2
		if key == "Uid:" || key == "Gid:" {
			n = 5
		}
		if len(fields) != n {
			return false
		}
		for _, field := range fields[1:] {
			if field != val {
				return false
			}
		}
		delete(want, key)
	}
	return len(want) == 0
}

func (p *managedPanelLinuxProcess) environment() bool {
	body, err := p.read("environ", managedPanelSystemdLimit)
	if err != nil || len(body) == 0 || body[len(body)-1] != 0 {
		return false
	}
	want := make(map[string]string)
	for _, pair := range p.spec.environment() {
		key, value, _ := strings.Cut(pair, "=")
		want[key] = value
	}
	seen := make(map[string]bool)
	for _, pair := range strings.Split(string(body[:len(body)-1]), "\x00") {
		key, value, ok := strings.Cut(pair, "=")
		if !ok || seen[key] {
			return false
		}
		seen[key] = true
		if expected, required := want[key]; required {
			if value != expected {
				return false
			}
			delete(want, key)
			continue
		}
		switch key {
		case "PATH", "USER", "LOGNAME", "HOME", "SHELL", "LANG", "LANGUAGE", "INVOCATION_ID", "JOURNAL_STREAM", "SYSTEMD_EXEC_PID":
			// Ordinary systemd execution metadata. Do not accept other
			// Panel switches, injected libraries, or network proxy settings.
		default:
			if !strings.HasPrefix(key, "LC_") {
				return false
			}
		}
	}
	return len(want) == 0
}

func (p *managedPanelLinuxProcess) openExe() (*os.File, unix.Stat_t, error) {
	var st unix.Stat_t
	var target [512]byte
	n, err := unix.Readlinkat(int(p.dir.Fd()), "exe", target[:])
	if err != nil || string(target[:n]) != p.executable {
		return nil, st, errManagedPanelSystemdEvidence
	}
	// This one magic link is intentional: open the inode the process is
	// executing, not the file presently installed at the pathname.
	fd, err := unix.Openat(int(p.dir.Fd()), "exe", unix.O_RDONLY|unix.O_CLOEXEC|unix.O_NONBLOCK, 0)
	if err != nil {
		return nil, st, errManagedPanelSystemdEvidence
	}
	f := os.NewFile(uintptr(fd), "running panel executable")
	if unix.Fstat(fd, &st) != nil || st.Uid != p.owner || st.Nlink != 1 || st.Mode != unix.S_IFREG|0755 || st.Size <= 0 || st.Size > managedPanelBinaryLimit {
		f.Close()
		return nil, st, errManagedPanelSystemdEvidence
	}
	return f, st, nil
}

func (p *managedPanelLinuxProcess) identity() (managedPanelSystemdIdentity, error) {
	start, err := p.startTime()
	cg, cgErr := p.read("cgroup", 4096)
	argv, argErr := p.read("cmdline", 4096)
	if err != nil || cgErr != nil || argErr != nil || string(cg) != "0::"+managedPanelSystemdCgroup+"\n" || string(argv) != p.executable+"\x00" || !p.credentials() || !p.environment() {
		return managedPanelSystemdIdentity{}, errManagedPanelSystemdEvidence
	}
	f, st, err := p.openExe()
	if err != nil {
		return managedPanelSystemdIdentity{}, errManagedPanelSystemdEvidence
	}
	f.Close()
	if after, err := p.startTime(); err != nil || after != start {
		return managedPanelSystemdIdentity{}, errManagedPanelSystemdEvidence
	}
	return managedPanelSystemdIdentity{start: start, dev: uint64(st.Dev), ino: uint64(st.Ino)}, nil
}

func (p *managedPanelLinuxProcess) digest(ctx context.Context, id managedPanelSystemdIdentity) (string, error) {
	f, st, err := p.openExe()
	if err != nil {
		return "", errManagedPanelSystemdEvidence
	}
	defer f.Close()
	if uint64(st.Dev) != id.dev || uint64(st.Ino) != id.ino || !managedPanelNoXattrs(f) {
		return "", errManagedPanelSystemdEvidence
	}
	h := sha256.New()
	var buf [64 << 10]byte
	for remaining := st.Size; remaining > 0; {
		if ctx.Err() != nil {
			return "", errManagedPanelSystemdEvidence
		}
		n, err := io.ReadFull(f, buf[:min(int64(len(buf)), remaining)])
		if err != nil {
			return "", errManagedPanelSystemdEvidence
		}
		_, _ = h.Write(buf[:n])
		remaining -= int64(n)
	}
	return hex.EncodeToString(h.Sum(nil)), nil
}

func (p *managedPanelLinuxProcess) ownsConnection(ctx context.Context, local, remote *net.TCPAddr) (bool, error) {
	loopback := net.IPv4(127, 0, 0, 1)
	if local == nil || remote == nil || local.Zone != "" || remote.Zone != "" || !local.IP.Equal(loopback) || !remote.IP.Equal(loopback) || local.Port != int(p.spec.port) || remote.Port <= 0 || remote.Port > 65535 {
		return false, errManagedPanelSystemdEvidence
	}
	// This table is namespace-wide. Find the exact reverse four-tuple (not
	// merely a listener), then prove the accepted socket inode is in MainPID.
	body, err := p.read("net/tcp", 1<<20)
	if err != nil {
		return false, err
	}
	addr := func(port int) string { return fmt.Sprintf("0100007F:%04X", port) }
	server, client := addr(local.Port), addr(remote.Port)
	uid := strconv.FormatUint(uint64(p.spec.uid), 10)
	var inode string
	for _, line := range bytes.Split(body, []byte{'\n'}) {
		fields := strings.Fields(string(line))
		if len(fields) < 10 || fields[1] != server || fields[2] != client || fields[3] != "01" {
			continue
		}
		n, err := strconv.ParseUint(fields[9], 10, 64)
		if err != nil || fields[7] != uid || inode != "" {
			return false, errManagedPanelSystemdEvidence
		}
		if n == 0 {
			return false, nil // TCP handshake may finish before accept(2).
		}
		inode = fields[9]
	}
	if inode == "" {
		return false, nil
	}
	fd, err := unix.Openat(int(p.dir.Fd()), "fd", unix.O_RDONLY|unix.O_DIRECTORY|unix.O_NOFOLLOW|unix.O_CLOEXEC, 0)
	if err != nil {
		return false, errManagedPanelSystemdEvidence
	}
	dir := os.NewFile(uintptr(fd), "panel proc fd")
	defer dir.Close()
	want := "socket:[" + inode + "]"
	for i := 0; i < 64 && ctx.Err() == nil; i++ {
		names, err := dir.Readdirnames(64)
		for _, name := range names {
			var link [128]byte
			if n, err := unix.Readlinkat(fd, name, link[:]); err == nil && string(link[:n]) == want {
				return true, nil
			}
		}
		if err == io.EOF {
			return false, nil
		}
		if err != nil {
			break
		}
	}
	return false, errManagedPanelSystemdEvidence
}

func managedPanelSystemdPause(ctx context.Context, d time.Duration) bool {
	select {
	case <-ctx.Done():
		return false
	case <-time.After(d):
		return true
	}
}

func (s *managedPanelSystemdService) health(ctx context.Context) (managedPanelRuntime, error) {
	refuse := func() (managedPanelRuntime, error) { return managedPanelRuntime{}, errManagedPanelSystemdEvidence }
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	state, pid, err := s.observe(ctx)
	if err != nil || !state.Active {
		return refuse()
	}
	p, err := s.openProcess(pid)
	if err != nil {
		return refuse()
	}
	defer p.Close()
	id, err := p.identity()
	if err != nil {
		return refuse()
	}
	digest, err := p.digest(ctx, id)
	if err != nil || !releaseChannelIDRE.MatchString(digest) {
		return refuse()
	}
	version, err := s.healthVersion(ctx, p)
	if err != nil {
		return refuse()
	}
	after, afterPID, err := s.observe(ctx)
	if err != nil || !after.Active || afterPID != pid {
		return refuse()
	}
	if current, err := p.identity(); err != nil || current != id || ctx.Err() != nil {
		return refuse()
	}
	return managedPanelRuntime{Version: version, SHA256: digest}, nil
}

func (s *managedPanelSystemdService) healthVersion(ctx context.Context, p managedPanelSystemdProcess) (string, error) {
	refuse := func() (string, error) { return "", errManagedPanelSystemdEvidence }
	address := net.JoinHostPort("127.0.0.1", strconv.Itoa(int(s.spec.port)))
	dialer := net.Dialer{Timeout: 300 * time.Millisecond}
	var conn net.Conn
	for {
		var err error
		conn, err = dialer.DialContext(ctx, "tcp4", address)
		if err == nil {
			break
		}
		// Type=exec may be active before the Go listener is established.
		if !errors.Is(err, unix.ECONNREFUSED) || !managedPanelSystemdPause(ctx, 100*time.Millisecond) {
			return refuse()
		}
	}
	defer conn.Close()
	ownerCtx, cancel := context.WithTimeout(ctx, 400*time.Millisecond)
	defer cancel()
	for {
		owned, err := p.ownsConnection(ownerCtx, conn.RemoteAddr().(*net.TCPAddr), conn.LocalAddr().(*net.TCPAddr))
		if err != nil || ownerCtx.Err() != nil {
			return refuse()
		}
		if owned {
			break
		}
		if !managedPanelSystemdPause(ownerCtx, 15*time.Millisecond) {
			return refuse()
		}
	}
	// Do not send the (private) path until this exact connection has been
	// attributed. No proxy, redirects, cookies, DNS, or second connection.
	target := url.URL{Scheme: "http", Host: address, Path: "/" + s.spec.basePath + "/api/health"}
	var taken atomic.Bool
	transport := &http.Transport{
		DialContext: func(_ context.Context, network, addr string) (net.Conn, error) {
			if network != "tcp" || addr != address || !taken.CompareAndSwap(false, true) {
				return nil, errManagedPanelSystemdEvidence
			}
			return conn, nil
		},
		DisableCompression: true, DisableKeepAlives: true, MaxResponseHeaderBytes: 4096,
	}
	defer transport.CloseIdleConnections()
	client := http.Client{Transport: transport, Timeout: 2 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, target.String(), nil)
	if err != nil {
		return refuse()
	}
	resp, err := client.Do(req)
	if err != nil {
		return refuse() // A raw HTTP error contains the private URL.
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK || resp.Header.Get("Content-Type") != "application/json" || resp.Header.Get("Content-Encoding") != "" {
		return refuse()
	}
	body, err := io.ReadAll(io.LimitReader(resp.Body, 1025))
	if err != nil || len(body) > 1024 {
		return refuse()
	}
	var reply struct {
		Status  string `json:"status"`
		Version string `json:"version"`
	}
	if _, err := decodeReleaseChannelObject(body, &reply, "status", "version"); err != nil || reply.Status != "ok" || !releaseChannelVersionRE.MatchString(reply.Version) {
		return refuse()
	}
	return reply.Version, nil
}
