package panel

import (
	"context"
	"errors"
	"io"
	"net"
	"os"
	"path/filepath"
	"testing"
	"time"
)

func managedTestSocket(t *testing.T, e *managedPanelExecutor) (managedPanelUnixClient, <-chan error) {
	t.Helper()
	// AF_UNIX addresses have a short maximum path length on Linux.
	d, err := os.MkdirTemp("", "qp-unit-")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(d) })
	path := filepath.Join(d, "update.sock")
	l, err := net.ListenUnix("unix", &net.UnixAddr{Name: path, Net: "unix"})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = l.Close() })
	if err := os.Chmod(path, 0600); err != nil {
		t.Fatal(err)
	}
	if err := l.SetDeadline(time.Now().Add(3 * time.Second)); err != nil {
		t.Fatal(err)
	}
	done := make(chan error, 1)
	go func() {
		c, err := l.AcceptUnix()
		if err == nil {
			err = e.serveConn(context.Background(), c)
		}
		done <- err
	}()
	return managedPanelUnixClient{path: path, trustedUID: uint32(os.Geteuid())}, done
}

func TestManagedPanelUnixProtocol(t *testing.T) {
	f := newManagedTestFixture(t)
	client, done := managedTestSocket(t, &f.executor)
	if !client.probe() {
		t.Fatal("authenticated executor did not advertise availability")
	}
	if err := <-done; err != nil {
		t.Fatal(err)
	}
	if f.service.stops != 0 {
		t.Fatal("capability probe initiated apply")
	}
	f.assertJournal(t, false)

	client, done = managedTestSocket(t, &f.executor)
	c, err := client.connect()
	if err != nil {
		t.Fatal(err)
	}
	defer c.Close()
	if _, err := io.WriteString(c, `{"channel":"beta","candidate_id":"`+f.selected.CandidateID+`","url":"https://example.invalid/file"}`); err != nil {
		t.Fatal(err)
	}
	if err := c.CloseWrite(); err != nil {
		t.Fatal(err)
	}
	if b, err := io.ReadAll(c); err != nil || string(b) == "queued\n" {
		t.Fatalf("unstructured request was queued (%v)", err)
	}
	if err := <-done; !errors.Is(err, errManagedPanelRefused) {
		t.Fatalf("received %v, want strict request refusal", err)
	}
	f.assertJournal(t, false)

	client, done = managedTestSocket(t, &f.executor)
	if err := client.queue(f.selected); err != nil {
		t.Fatal(err)
	}
	if err := <-done; err != nil {
		t.Fatal(err)
	}
	f.assertBinary(t, f.newBytes)
	f.assertJournal(t, false)
}

func TestManagedPanelUnixRejectsWrongPanelUID(t *testing.T) {
	f := newManagedTestFixture(t)
	f.executor.panelUID++
	client, done := managedTestSocket(t, &f.executor)
	if client.probe() {
		t.Fatal("executor advertised to the wrong Unix peer UID")
	}
	if err := <-done; !errors.Is(err, errManagedPanelPeer) {
		t.Fatalf("incorrect Panel UID was not independently checked (%v)", err)
	}
	if f.service.stops != 0 {
		t.Fatal("wrong Unix peer caused service mutation")
	}
}
