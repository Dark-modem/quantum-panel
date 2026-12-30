package panel

import (
	"strings"
	"testing"
)

// Checksum contract: channel SHA-256 fields are exactly 64 hex
// characters; shorter, longer, or non-hex values never validate.
func TestReleaseChannelSHA256Contract(t *testing.T) {
	valid := strings.Repeat("a1", 32)
	if !releaseChannelSHA256RE.MatchString(valid) {
		t.Errorf("64 hex chars must validate: %q", valid)
	}
	if !releaseChannelSHA256RE.MatchString(strings.ToUpper(valid)) {
		t.Error("uppercase hex must validate")
	}
	for _, bad := range []string{"", valid[:63], valid + "0", strings.Repeat("g", 64), " " + valid} {
		if releaseChannelSHA256RE.MatchString(bad) {
			t.Errorf("checksum %q must not validate", bad)
		}
	}
}
