//go:build !windows

package panel

import (
	"os"
	"syscall"
)

func preserveCredentialOwner(f *os.File, original os.FileInfo) error {
	staged, err := f.Stat()
	if err != nil {
		return err
	}
	want := original.Sys().(*syscall.Stat_t)
	have := staged.Sys().(*syscall.Stat_t)
	if have.Uid == want.Uid && have.Gid == want.Gid {
		return nil
	}
	// Chown before Chmod: changing ownership may clear special mode bits.
	return f.Chown(int(want.Uid), int(want.Gid))
}
