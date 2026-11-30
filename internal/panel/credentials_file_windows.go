package panel

import "os"

// Windows has no POSIX uid/gid. The shared writer preserves the file mode
// representable by os.Chmod (the Windows read-only attribute).
func preserveCredentialOwner(_ *os.File, _ os.FileInfo) error { return nil }
