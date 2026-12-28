package panel

import (
	"testing"
	"time"
)

// Successful checked_at contract: a healthy feed stamps a
// parseable RFC3339 checked_at close to now, with fresh age.
func TestCoresCheckedAtSuccessContract(t *testing.T) {
	swapCoresSeams(t, fakeCoresReleases(), nil, nil)
	code, got := coresAvailable(t, "")
	if code != 200 {
		t.Fatalf("code = %d", code)
	}
	stamp, _ := got["checked_at"].(string)
	parsed, err := time.Parse(time.RFC3339, stamp)
	if err != nil {
		t.Fatalf("checked_at %q not RFC3339: %v", stamp, err)
	}
	if age := time.Since(parsed); age < -time.Minute || age > time.Minute {
		t.Errorf("checked_at age = %v, want fresh", age)
	}
	if got["checked_stale"] != false {
		t.Errorf("checked_stale = %v, want false", got["checked_stale"])
	}
}
