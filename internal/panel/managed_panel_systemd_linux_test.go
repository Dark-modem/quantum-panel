package panel

import (
	"context"
	"errors"
	"fmt"
	"net"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync/atomic"
	"testing"
	"time"
)

const managedSystemdTestBase = "synthetic-health"

const managedSystemdTestFragment = `[Unit]
Description=Quantum Panel (managed update profile)

[Service]
Type=exec
ExitType=main
User=23001
Group=23002
Environment=QUANTUM_PANEL_DIR=/etc/quantum-panel GRE_PANEL_DIR=/etc/quantum-panel GRE_PANEL_HTTP_BIND=127.0.0.1 GRE_PANEL_PORT=%d QUANTUM_CHANNEL_CATALOG_DIR=/etc/quantum/channels
WorkingDirectory=/
ExecStart=/usr/local/bin/quantum-panel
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
`

type managedSystemdTestProcess struct {
	epoch uint64
	dig   string
	owns  bool
	seen  atomic.Int32
}

func (p *managedSystemdTestProcess) identity() (managedPanelSystemdIdentity, error) {
	return managedPanelSystemdIdentity{start: p.epoch, dev: 1, ino: 42}, nil
}

func (p *managedSystemdTestProcess) digest(context.Context, managedPanelSystemdIdentity) (string, error) {
	return p.dig, nil
}

func (p *managedSystemdTestProcess) ownsConnection(context.Context, *net.TCPAddr, *net.TCPAddr) (bool, error) {
	p.seen.Add(1)
	return p.owns, nil
}

func (*managedSystemdTestProcess) Close() error { return nil }

type managedSystemdTestHost struct {
	service    *managedPanelSystemdService
	properties map[string]string
	fragment   string
	trailer    string
	empty      bool
	emptyErr   error
	proc       *managedSystemdTestProcess
	opened     []int
	operations []managedPanelSystemdOp
	change     func(managedPanelSystemdOp)
}

func newManagedSystemdTestHost(port uint16) *managedSystemdTestHost {
	f := &managedSystemdTestHost{
		fragment: fmt.Sprintf(managedSystemdTestFragment, port),
		proc:     &managedSystemdTestProcess{epoch: 73, dig: strings.Repeat("b", 64), owns: true},
		properties: map[string]string{
			"Id": "quantum-panel.service", "Names": "quantum-panel.service", "LoadState": "loaded", "UnitFileState": "static",
			"FragmentPath": "/etc/systemd/system/quantum-panel.service", "SourcePath": "", "DropInPaths": "", "NeedDaemonReload": "no", "Transient": "no",
			"User": "23001", "Group": "23002", "DynamicUser": "no", "Type": "exec", "ExitType": "main", "Restart": "no", "Delegate": "no",
			"KillMode": "control-group", "SendSIGKILL": "yes", "Slice": "system.slice", "NoNewPrivileges": "yes", "ProtectControlGroups": "yes",
			"RootDirectory": "", "RootImage": "", "WorkingDirectory": "/", "PassEnvironment": "", "UnsetEnvironment": "",
			"Environment": "QUANTUM_PANEL_DIR=/etc/quantum-panel GRE_PANEL_DIR=/etc/quantum-panel GRE_PANEL_HTTP_BIND=127.0.0.1 GRE_PANEL_PORT=" + strconv.Itoa(int(port)) + " QUANTUM_CHANNEL_CATALOG_DIR=/etc/quantum/channels",
			"ExecStart":   "{ path=/usr/local/bin/quantum-panel ; argv[]=/usr/local/bin/quantum-panel ; ignore_errors=no ; start_time=[n/a] ; stop_time=[n/a] ; pid=0 ; code=(null) ; status=0/0 }",
			"TriggeredBy": "", "UpheldBy": "", "Job": "", "ControlPID": "0", "FreezerState": "running",
			"Requires": "system.slice sysinit.target", "Conflicts": "shutdown.target",
			"Wants": "", "BindsTo": "", "BoundBy": "", "RequiredBy": "", "Requisite": "", "RequisiteOf": "", "ConflictedBy": "", "ConsistsOf": "", "PropagatesStopTo": "", "OnFailure": "", "OnSuccess": "",
			"MainPID": "23456", "ActiveState": "active", "SubState": "running", "ControlGroup": "/system.slice/quantum-panel.service",
		},
	}
	f.service = &managedPanelSystemdService{
		spec:         managedPanelSystemdSpec{uid: 23001, gid: 23002, port: port, basePath: managedSystemdTestBase},
		readFragment: func() ([]byte, error) { return []byte(f.fragment), nil },
		cgroupEmpty:  func() (bool, error) { return f.empty, f.emptyErr },
		openProcess: func(pid int) (managedPanelSystemdProcess, error) {
			f.opened = append(f.opened, pid)
			return f.proc, nil
		},
		run: func(_ context.Context, op managedPanelSystemdOp) ([]byte, error) {
			f.operations = append(f.operations, op)
			if op != managedPanelSystemdShow {
				if f.change != nil {
					f.change(op)
				}
				return nil, nil
			}
			var b strings.Builder
			for k, v := range f.properties {
				fmt.Fprintf(&b, "%s=%s\n", k, v)
			}
			return []byte(b.String() + f.trailer), nil
		},
	}
	return f
}

func (f *managedSystemdTestHost) stopped() {
	f.properties["MainPID"], f.properties["ControlGroup"] = "0", ""
	f.properties["ActiveState"], f.properties["SubState"] = "inactive", "dead"
	f.empty = true
}

func (f *managedSystemdTestHost) running() {
	f.properties["MainPID"], f.properties["ControlGroup"] = "23456", "/system.slice/quantum-panel.service"
	f.properties["ActiveState"], f.properties["SubState"] = "active", "running"
	f.empty = false
}

func TestManagedPanelSystemdAttestsOnlyFixedUnit(t *testing.T) {
	f := newManagedSystemdTestHost(17777)
	u, err := f.service.inspect(context.Background())
	if err != nil || u != (managedPanelUnitState{Unit: "quantum-panel.service", Executable: "/usr/local/bin/quantum-panel", Database: "/etc/quantum-panel/quantum.db", UID: 23001, Active: true}) || len(f.opened) != 1 || f.opened[0] != 23456 {
		t.Fatalf("did not attest the fixed active unit and its MainPID: %v", err)
	}
	for _, test := range []struct{ key, value string }{
		{"Id", "other.service"}, {"Names", "quantum-panel.service alias.service"}, {"FragmentPath", "/tmp/quantum-panel.service"}, {"SourcePath", "/etc/init.d/quantum-panel"},
		{"DropInPaths", "/etc/systemd/system/quantum-panel.service.d/later.conf"}, {"NeedDaemonReload", "yes"}, {"Transient", "yes"}, {"UnitFileState", "enabled"},
		{"Group", "0"}, {"User", "root"}, {"DynamicUser", "yes"}, {"Environment", "GRE_PANEL_DIR=/untrusted"}, {"EnvironmentFiles", "/tmp/untrusted (ignore_errors=no)"},
		{"PassEnvironment", "LD_PRELOAD"}, {"UnsetEnvironment", "GRE_PANEL_DIR"}, {"WorkingDirectory", "/untrusted"}, {"RootDirectory", "/untrusted"},
		{"ExecStartPre", "unexpected"}, {"ExecStop", "unexpected"}, {"ExecStart", strings.Replace(f.properties["ExecStart"], "argv[]=/usr/local/bin/quantum-panel", "argv[]=/usr/local/bin/quantum-panel password", 1)},
		{"ExecStart", f.properties["ExecStart"] + " " + f.properties["ExecStart"]}, {"Type", "forking"}, {"Restart", "always"}, {"KillMode", "process"},
		{"ExitType", "cgroup"}, {"Delegate", "yes"}, {"ProtectControlGroups", "no"}, {"TriggeredBy", "quantum-panel.socket"}, {"UpheldBy", "watcher.service"},
		{"ControlGroup", "/other.slice/quantum-panel.service"}, {"MainPID", "0"}, {"ControlPID", "42"}, {"Job", "32"}, {"FreezerState", "frozen"},
		{"Requires", "system.slice sysinit.target other.service"}, {"Requires", "sysinit.target sysinit.target"}, {"Wants", "other.service"},
		{"ConsistsOf", "other.service"}, {"BoundBy", "other.service"}, {"RequiredBy", "other.service"}, {"OnSuccess", "other.service"},
		{"PropagatesStopTo", "other.service"}, {"Conflicts", "other.service"},
	} {
		t.Run(test.key, func(t *testing.T) {
			f := newManagedSystemdTestHost(17777)
			f.properties[test.key] = test.value
			if _, err := f.service.inspect(context.Background()); err == nil || len(f.opened) != 0 {
				t.Fatal("unapproved unit evidence reached process inspection")
			}
		})
	}
	for _, change := range []func(*managedSystemdTestHost){
		func(f *managedSystemdTestHost) { f.fragment += "ExecStartPre=/unapproved\n" },
		func(f *managedSystemdTestHost) { f.trailer = "User=23001\n" },
		func(f *managedSystemdTestHost) { delete(f.properties, "NeedDaemonReload") },
		func(f *managedSystemdTestHost) { f.trailer = strings.Repeat("x", 65536) },
	} {
		f := newManagedSystemdTestHost(17777)
		change(f)
		if _, err := f.service.inspect(context.Background()); err == nil {
			t.Fatal("accepted changed fragment or ambiguous show output")
		}
	}
}

func TestManagedPanelSystemdQuiescenceAndMutations(t *testing.T) {
	ctx := context.Background()
	for _, unitState := range []string{"inactive", "failed"} {
		f := newManagedSystemdTestHost(17777)
		f.stopped()
		if unitState == "failed" {
			f.properties["ActiveState"], f.properties["SubState"] = "failed", "failed"
		}
		u, err := f.service.inspect(ctx)
		if err != nil || !u.Quiescent || u.Active {
			t.Fatalf("provably empty %s unit not accepted: %v", unitState, err)
		}
	}
	for _, change := range []func(*managedSystemdTestHost){
		func(f *managedSystemdTestHost) { f.empty = false },
		func(f *managedSystemdTestHost) { f.emptyErr = errors.New("unknown cgroup state") },
		func(f *managedSystemdTestHost) { f.properties["ControlPID"] = "42" },
		func(f *managedSystemdTestHost) { f.properties["MainPID"] = "42" },
		func(f *managedSystemdTestHost) { f.properties["Job"] = "42" },
		func(f *managedSystemdTestHost) { delete(f.properties, "Job") },
		func(f *managedSystemdTestHost) { f.properties["SubState"] = "auto-restart" },
	} {
		f := newManagedSystemdTestHost(17777)
		f.stopped()
		change(f)
		if err := f.service.start(ctx); err == nil || len(f.operations) != 1 || f.operations[0] != managedPanelSystemdShow {
			t.Fatal("issued start without verified quiescence")
		}
	}
	f := newManagedSystemdTestHost(17777)
	f.change = func(op managedPanelSystemdOp) {
		if op == managedPanelSystemdStop {
			f.stopped()
			f.empty = false
		}
	}
	if err := f.service.stop(ctx); err == nil {
		t.Fatal("stop did not reject a remaining descendant")
	}
	f.empty = true
	f.change = func(op managedPanelSystemdOp) {
		if op == managedPanelSystemdStart {
			f.running()
		}
	}
	if err := f.service.start(ctx); err != nil {
		t.Fatalf("verified start failed: %v", err)
	}
	f.change = func(op managedPanelSystemdOp) {
		if op == managedPanelSystemdStop {
			f.stopped()
		}
	}
	if err := f.service.stop(ctx); err != nil {
		t.Fatalf("verified stop failed: %v", err)
	}
}

func TestManagedPanelSystemdFixedArgs(t *testing.T) {
	for op, verb := range map[managedPanelSystemdOp]string{managedPanelSystemdShow: "show", managedPanelSystemdStop: "stop", managedPanelSystemdStart: "start"} {
		args, err := managedPanelSystemdArgs(op)
		if err != nil || len(args) < 6 || args[len(args)-3] != verb || args[len(args)-2] != "--" || args[len(args)-1] != "quantum-panel.service" {
			t.Fatalf("unexpected fixed command argv for %s: %v", verb, err)
		}
		if op != managedPanelSystemdShow && strings.Join(args, " ") != "--system --no-pager --no-ask-password --job-mode=fail "+verb+" -- quantum-panel.service" {
			t.Fatal("mutation command accepted an unexpected argument")
		}
	}
	if _, err := managedPanelSystemdArgs(managedPanelSystemdOp(255)); err == nil {
		t.Fatal("allowed an unknown systemctl operation")
	}
}

func TestManagedPanelSystemdHealthUsesOnlyAttestedLoopbackConnection(t *testing.T) {
	for _, tt := range []struct {
		name, body        string
		redirect, noOwner bool
		changed           string
		ok                bool
	}{
		{name: "healthy", body: `{"status":"ok","version":"v1.30.0-beta.2"}`, ok: true},
		{name: "wrong connection owner", noOwner: true},
		{name: "redirect", redirect: true},
		{name: "MainPID changed", body: `{"status":"ok","version":"v1.30.0-beta.2"}`, changed: "pid"},
		{name: "process identity changed", body: `{"status":"ok","version":"v1.30.0-beta.2"}`, changed: "identity"},
		{name: "oversized", body: strings.Repeat("x", 2048)},
		{name: "ambiguous version", body: `{"status":"ok","version":"v1","version":"v2"}`},
		{name: "unhealthy", body: `{"status":"loading","version":"v1"}`},
	} {
		t.Run(tt.name, func(t *testing.T) {
			var count atomic.Int32
			served := make(chan struct{})
			f := newManagedSystemdTestHost(17777)
			run := f.service.run
			f.service.run = func(ctx context.Context, op managedPanelSystemdOp) ([]byte, error) {
				select {
				case <-served:
					if tt.changed == "pid" {
						f.properties["MainPID"] = "33333"
					} else if tt.changed == "identity" {
						f.proc.epoch++
					}
				default:
				}
				return run(ctx, op)
			}
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				count.Add(1)
				if r.URL.Path != "/"+managedSystemdTestBase+"/api/health" || r.Header.Get("Authorization") != "" {
					t.Error("health requested an unexpected route or credentials")
				}
				if tt.redirect {
					w.Header().Set("Location", "/unexpected")
					w.WriteHeader(http.StatusFound)
					return
				}
				close(served)
				w.Header().Set("Content-Type", "application/json")
				_, _ = w.Write([]byte(tt.body))
			}))
			t.Cleanup(server.Close)
			port := uint16(server.Listener.Addr().(*net.TCPAddr).Port)
			f.service.spec.port = port
			f.fragment = fmt.Sprintf(managedSystemdTestFragment, port)
			f.properties["Environment"] = strings.Replace(f.properties["Environment"], "17777", strconv.Itoa(int(port)), 1)
			f.proc.owns = !tt.noOwner
			ctx, cancel := context.WithTimeout(context.Background(), time.Second)
			defer cancel()
			got, err := f.service.health(ctx)
			if tt.ok {
				if err != nil || got.Version != "v1.30.0-beta.2" || got.SHA256 != f.proc.dig || f.proc.seen.Load() == 0 || count.Load() != 1 {
					t.Fatalf("health did not return the exact runtime evidence: %v", err)
				}
			} else if err == nil || strings.Contains(err.Error(), managedSystemdTestBase) || (tt.noOwner && count.Load() != 0) || (tt.redirect && count.Load() != 1) {
				t.Fatal("untrusted health evidence was accepted, followed, or exposed")
			}
		})
	}
}

func TestManagedPanelSystemdKernelEvidence(t *testing.T) {
	for body, expected := range map[string]bool{"populated 0\nfrozen 0\n": true, "populated 1\nfrozen 0\n": false} {
		empty, err := managedPanelSystemdParseCgroup([]byte(body))
		if err != nil || empty != expected {
			t.Fatalf("wrong cgroup population: %t, %v", empty, err)
		}
	}
	for _, body := range []string{"frozen 0\n", "populated 0\npopulated 1\nfrozen 0\n", "populated 0\nfrozen 1\n"} {
		if empty, err := managedPanelSystemdParseCgroup([]byte(body)); err == nil || empty {
			t.Fatal("uncertain cgroup evidence was accepted")
		}
	}
	dir := t.TempDir()
	write := func(name, body string, mode os.FileMode) {
		t.Helper()
		if err := os.WriteFile(filepath.Join(dir, name), []byte(body), mode); err != nil {
			t.Fatal(err)
		}
	}
	file := filepath.Join(dir, "running-quantum-panel")
	write(filepath.Base(file), "running bytes", 0755)
	write("stat", "23456 (odd) comm) S"+strings.Repeat(" 0", 18)+" 730 0\n", 0600)
	write("status", "Uid:\t23001\t23001\t23001\t23001\nGid:\t23002\t23002\t23002\t23002\nNoNewPrivs:\t1\nCapEff:\t0000000000000000\n", 0600)
	write("cgroup", "0::/system.slice/quantum-panel.service\n", 0600)
	write("cmdline", file+"\x00", 0600)
	write("environ", "QUANTUM_PANEL_DIR=/etc/quantum-panel\x00GRE_PANEL_DIR=/etc/quantum-panel\x00GRE_PANEL_HTTP_BIND=127.0.0.1\x00GRE_PANEL_PORT=17777\x00QUANTUM_CHANNEL_CATALOG_DIR=/etc/quantum/channels\x00PATH=/usr/bin\x00", 0600)
	if err := os.Symlink(file, filepath.Join(dir, "exe")); err != nil {
		t.Fatal(err)
	}
	for _, sub := range []string{"fd", "net"} {
		if err := os.Mkdir(filepath.Join(dir, sub), 0700); err != nil {
			t.Fatal(err)
		}
	}
	write("net/tcp", "  sl  local_address rem_address st tx_queue rx_queue tr tm->when retrnsmt uid timeout inode\n   3: 0100007F:4571 0100007F:A123 01 00000000:00000000 00:00000000 00000000 23001 0 2773 1 001\n", 0600)
	fd, err := os.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	p := &managedPanelLinuxProcess{dir: fd, pid: 23456, spec: newManagedSystemdTestHost(17777).service.spec, executable: file, owner: uint32(os.Geteuid())}
	t.Cleanup(func() { _ = p.Close() })
	id, err := p.identity()
	if err != nil || id.start != 730 {
		t.Fatalf("valid synthetic process was not attested: %v", err)
	}
	digest, err := p.digest(context.Background(), id)
	if err != nil || digest != sha256HexBytes([]byte("running bytes")) {
		t.Fatalf("did not hash the actual process executable descriptor: %v", err)
	}
	loopback := net.IPv4(127, 0, 0, 1)
	local, remote := &net.TCPAddr{IP: loopback, Port: 17777}, &net.TCPAddr{IP: loopback, Port: 41251}
	if owned, err := p.ownsConnection(context.Background(), local, remote); owned || err != nil {
		t.Fatal("a namespace TCP table match also needs an fd in the observed process")
	}
	if err := os.Symlink("socket:[2773]", filepath.Join(dir, "fd", "4")); err != nil {
		t.Fatal(err)
	}
	if owned, err := p.ownsConnection(context.Background(), local, remote); !owned || err != nil {
		t.Fatalf("valid accepted socket was not attributed to the process: %v", err)
	}
	write("cgroup", "0::/system.slice/other.service\n", 0600)
	if _, err := p.identity(); err == nil {
		t.Fatal("accepted a PID from another unit")
	}
	write("cgroup", "0::/system.slice/quantum-panel.service\n", 0600)
	write("environ", "QUANTUM_PANEL_DIR=/etc/quantum-panel\x00GRE_PANEL_DIR=/etc/quantum-panel\x00GRE_PANEL_HTTP_BIND=127.0.0.1\x00GRE_PANEL_PORT=17777\x00QUANTUM_CHANNEL_CATALOG_DIR=/etc/quantum/channels\x00LD_PRELOAD=/unexpected.so\x00", 0600)
	if _, err := p.identity(); err == nil {
		t.Fatal("accepted an unexpected effective process environment")
	}
	write("environ", "QUANTUM_PANEL_DIR=/etc/quantum-panel\x00GRE_PANEL_DIR=/etc/quantum-panel\x00GRE_PANEL_HTTP_BIND=127.0.0.1\x00GRE_PANEL_PORT=17777\x00QUANTUM_CHANNEL_CATALOG_DIR=/etc/quantum/channels\x00", 0600)
	write("status", "Uid:\t23001\t0\t23001\t23001\nGid:\t23002\t23002\t23002\t23002\nNoNewPrivs:\t1\nCapEff:\t0000000000000000\n", 0600)
	if _, err := p.identity(); err == nil {
		t.Fatal("accepted the wrong effective UID")
	}
}
