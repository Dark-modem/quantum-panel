package panel

import (
	"testing"
	"time"
)

// Checked stale contract: false at exactly 600s, true past it.
func TestCoresCheckedStaleContract(t *testing.T) {
	base := time.Unix(1700000000, 0)
	if _, stale := coresCheckedStaleness(base, base.Add(600*time.Second)); stale {
		t.Error("600s must not be stale")
	}
	if _, stale := coresCheckedStaleness(base, base.Add(601*time.Second)); !stale {
		t.Error("601s must be stale")
	}
}
