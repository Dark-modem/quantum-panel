package panel

import (
	"testing"
	"time"
)

// Successful checked_at contract: a healthy feed stamps a fresh
// unix checked_at with checked_stale=false.
func TestCoresCheckedAtSuccessContract(t *testing.T) {
	swapCoresSeams(t, fakeCoresReleases(), nil, nil)
	code, got := coresAvailable(t, "")
	if code != 200 {
		t.Fatalf("code = %d", code)
	}
	stamp, ok := got["checked_at"].(float64)
	if !ok || stamp == 0 {
		t.Fatalf("checked_at = %v, want fresh unix stamp", got["checked_at"])
	}
	if age := time.Since(time.Unix(int64(stamp), 0)); age < -time.Minute || age > time.Minute {
		t.Errorf("checked_at age = %v, want fresh", age)
	}
	if got["checked_stale"] != false {
		t.Errorf("checked_stale = %v, want false", got["checked_stale"])
	}
}
