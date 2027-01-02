package panel

import (
	"os/exec"
	"testing"
)

// TestBidiUI runs the bidi helper test: Latin technical values are wrapped
// in <bdi dir="ltr"> by the global bdi helper in app.js (Q4).
func TestBidiUI(t *testing.T) {
	node, err := exec.LookPath("node")
	if err != nil {
		t.Skip("Node unavailable")
	}
	out, err := exec.Command(node, "bidi_ui.test.cjs").CombinedOutput()
	if err != nil {
		t.Fatalf("bidi UI regression failed: %v\n%s", err, out)
	}
}
