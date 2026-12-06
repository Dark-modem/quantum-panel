package panel

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net"
	"path/filepath"
	"time"

	"golang.org/x/sys/unix"
)

const (
	managedPanelSocket    = "/run/quantum-panel-updater/apply.sock"
	managedPanelGreeting  = "quantum-panel-updater/1 ready\n"
	managedPanelHandshake = 2 * time.Second
	managedPanelAckWait   = 20 * time.Second
	managedPanelWireLimit = 512
)

var errManagedPanelPeer = errors.New("managed Panel updater peer rejected")

type managedPanelUnixClient struct {
	path       string
	trustedUID uint32
}

func init() { managedPanelClient = managedPanelUnixClient{path: managedPanelSocket, trustedUID: 0} }

func managedPanelPeerUID(conn *net.UnixConn) (uint32, error) {
	raw, err := conn.SyscallConn()
	if err != nil {
		return 0, err
	}
	var cred *unix.Ucred
	var credErr error
	if err := raw.Control(func(fd uintptr) { cred, credErr = unix.GetsockoptUcred(int(fd), unix.SOL_SOCKET, unix.SO_PEERCRED) }); err != nil {
		return 0, err
	}
	if credErr != nil || cred == nil {
		return 0, errManagedPanelPeer
	}
	return cred.Uid, nil
}

func (c managedPanelUnixClient) connect() (*net.UnixConn, error) {
	if err := managedPanelDirectory(filepath.Dir(c.path), c.trustedUID, false); err != nil {
		return nil, errManagedPanelUnavailable
	}
	var st unix.Stat_t
	if err := unix.Lstat(c.path, &st); err != nil || st.Mode&unix.S_IFMT != unix.S_IFSOCK || st.Uid != c.trustedUID || st.Mode&0007 != 0 {
		return nil, errManagedPanelUnavailable
	}
	raw, err := net.DialTimeout("unix", c.path, managedPanelHandshake)
	if err != nil {
		return nil, errManagedPanelUnavailable
	}
	conn := raw.(*net.UnixConn)
	uid, err := managedPanelPeerUID(conn)
	if err != nil || uid != c.trustedUID {
		conn.Close()
		return nil, errManagedPanelUnavailable
	}
	if err := conn.SetDeadline(time.Now().Add(managedPanelHandshake)); err != nil {
		conn.Close()
		return nil, errManagedPanelUnavailable
	}
	b := make([]byte, len(managedPanelGreeting))
	if _, err := io.ReadFull(conn, b); err != nil || string(b) != managedPanelGreeting {
		conn.Close()
		return nil, errManagedPanelUnavailable
	}
	return conn, nil
}

func (c managedPanelUnixClient) probe() bool {
	conn, err := c.connect()
	if err != nil {
		return false
	}
	conn.Close() // An authenticated empty request is read-only.
	return true
}

func (c managedPanelUnixClient) queue(s releaseChannelSelection) error {
	if !isReleaseChannel(s.Channel) || !releaseChannelIDRE.MatchString(s.CandidateID) {
		return errManagedPanelRefused
	}
	conn, err := c.connect()
	if err != nil {
		return err
	}
	defer conn.Close()
	if err := conn.SetDeadline(time.Now().Add(managedPanelAckWait)); err != nil {
		return errManagedPanelUnavailable
	}
	body, err := json.Marshal(s)
	if err != nil {
		return errManagedPanelRefused
	}
	if _, err := conn.Write(body); err != nil {
		return errManagedPanelUnconfirmed
	}
	if err := conn.CloseWrite(); err != nil {
		return errManagedPanelUnconfirmed
	}
	reply, err := io.ReadAll(io.LimitReader(conn, managedPanelWireLimit))
	if err != nil {
		return errManagedPanelUnconfirmed
	}
	switch string(reply) {
	case "queued\n":
		return nil
	case "stale\n":
		return errManagedPanelStale
	case "unavailable\n":
		return errManagedPanelUnavailable
	case "refused\n":
		return errManagedPanelRefused
	default:
		return errManagedPanelUnconfirmed
	}
}

// The root-side protocol handler is separate from the Panel and is not
// exposed as a command or listener here. An operator-owned supervisor must
// finish recover before serving, set the socket UID/mode, and supply a real
// managed service adapter. This handler does not read or log request details.
func (e *managedPanelExecutor) serveConn(ctx context.Context, conn *net.UnixConn) error {
	defer conn.Close()
	uid, err := managedPanelPeerUID(conn)
	if err != nil || uid != e.panelUID || uid == 0 {
		return errManagedPanelPeer
	}
	lock, err := e.lock()
	if err != nil {
		return err
	}
	defer lock.Close()
	offerCtx, cancel := context.WithTimeout(ctx, managedPanelHandshake)
	defer cancel()
	if err := e.ready(offerCtx); err != nil {
		return err
	}
	if err := conn.SetDeadline(time.Now().Add(managedPanelHandshake)); err != nil {
		return err
	}
	if _, err := io.WriteString(conn, managedPanelGreeting); err != nil {
		return err
	}
	body, err := io.ReadAll(io.LimitReader(conn, managedPanelWireLimit+1))
	if err != nil || len(body) > managedPanelWireLimit {
		return errManagedPanelRefused
	}
	if len(body) == 0 {
		return nil
	}
	if err := conn.SetWriteDeadline(time.Now().Add(managedPanelAckWait)); err != nil {
		return err
	}
	var s releaseChannelSelection
	if _, err := decodeReleaseChannelObject(body, &s, "channel", "candidate_id"); err != nil || !isReleaseChannel(s.Channel) || !releaseChannelIDRE.MatchString(s.CandidateID) {
		_, _ = io.WriteString(conn, "refused\n")
		return errManagedPanelRefused
	}
	// The journey of the caller HTTP request must not determine rollback.
	applyCtx, cancelApply := context.WithTimeout(context.WithoutCancel(ctx), 90*time.Second)
	defer cancelApply()
	accepted := false
	err = e.applyLocked(applyCtx, s, func() error {
		if _, err := io.WriteString(conn, "queued\n"); err != nil {
			return err
		}
		accepted = true
		_ = conn.CloseWrite()
		return nil
	})
	if !accepted {
		reply := "refused\n"
		if errors.Is(err, errManagedPanelStale) {
			reply = "stale\n"
		}
		if errors.Is(err, errManagedPanelUnavailable) {
			reply = "unavailable\n"
		}
		_, _ = io.WriteString(conn, reply)
	}
	return err
}
