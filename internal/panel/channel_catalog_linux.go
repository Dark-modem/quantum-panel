package panel

import (
	"crypto/ed25519"
	"errors"
	"fmt"
	"io"
	"os"
	"strings"

	"golang.org/x/sys/unix"
)

// Production trusts ROOT, not the unprivileged Panel service account. Only
// synthetic tests substitute the fixture owner to exercise this without root.
var releaseChannelTrustedUID uint32

// Walk from a trusted anchor using directory descriptors and then open the
// three fixed names relative to that snapshot. A symlink or replaceable path
// component must not let the service account replace its own trust anchor.
func readReleaseChannelFiles(dir string) (body, sig, publisher []byte, err error) {
	fd, err := unix.Open("/", unix.O_RDONLY|unix.O_DIRECTORY|unix.O_CLOEXEC, 0)
	if err != nil {
		return nil, nil, nil, errors.New("cannot open release catalog trust anchor")
	}
	defer func() { _ = unix.Close(fd) }()
	var root unix.Stat_t
	if err := unix.Fstat(fd, &root); err != nil || root.Uid != 0 || root.Mode&0022 != 0 {
		return nil, nil, nil, errors.New("release catalog trust anchor is not protected")
	}
	parts := strings.Split(strings.TrimPrefix(dir, "/"), "/")
	for i, part := range parts {
		next, err := unix.Openat(fd, part, unix.O_RDONLY|unix.O_DIRECTORY|unix.O_NOFOLLOW|unix.O_CLOEXEC, 0)
		if err != nil {
			return nil, nil, nil, errors.New("cannot open release catalog directory without following symlinks")
		}
		_ = unix.Close(fd)
		fd = next
		var st unix.Stat_t
		if err := unix.Fstat(fd, &st); err != nil || (st.Uid != 0 && st.Uid != releaseChannelTrustedUID) {
			return nil, nil, nil, errors.New("release catalog directory is not administrator-owned")
		}
		// A root-owned sticky ancestor (e.g. /tmp) cannot have a checked,
		// administrator-owned child replaced by a different uid. The catalog
		// directory itself must never allow group or other writes.
		if st.Mode&0022 != 0 && (i == len(parts)-1 || st.Uid != 0 || st.Mode&unix.S_ISVTX == 0) {
			return nil, nil, nil, errors.New("release catalog directory has an untrusted writable component")
		}
	}
	if body, err = readReleaseChannelFile(fd, "catalog.json", releaseChannelCatalogMax); err != nil {
		return nil, nil, nil, err
	}
	if sig, err = readReleaseChannelFile(fd, "catalog.json.sig", ed25519.SignatureSize); err != nil {
		return nil, nil, nil, err
	}
	if publisher, err = readReleaseChannelFile(fd, "publisher.pem", 4096); err != nil {
		return nil, nil, nil, err
	}
	return body, sig, publisher, nil
}

func readReleaseChannelFile(dirFD int, name string, max int64) ([]byte, error) {
	fd, err := unix.Openat(dirFD, name, unix.O_RDONLY|unix.O_NONBLOCK|unix.O_NOFOLLOW|unix.O_CLOEXEC, 0)
	if err != nil {
		return nil, fmt.Errorf("cannot open release catalog %s", name)
	}
	f := os.NewFile(uintptr(fd), name)
	defer f.Close()
	var st unix.Stat_t
	if err := unix.Fstat(fd, &st); err != nil || st.Mode&unix.S_IFMT != unix.S_IFREG || st.Mode&0022 != 0 ||
		st.Uid != releaseChannelTrustedUID || st.Size > max {
		return nil, fmt.Errorf("release catalog %s must be a bounded, administrator-owned non-writable regular file", name)
	}
	b, err := io.ReadAll(io.LimitReader(f, max+1))
	if err != nil || int64(len(b)) > max {
		return nil, fmt.Errorf("cannot read bounded release catalog %s", name)
	}
	return b, nil
}
