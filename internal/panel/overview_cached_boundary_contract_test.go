package panel

import "testing"

// Cached boundary: false at exactly 5s, true past it.
func TestOverviewCachedBoundaryContract(t *testing.T) {
	if overviewCachedFlag(5) {
		t.Error("5s must not be cached")
	}
	if !overviewCachedFlag(6) {
		t.Error("6s must be cached")
	}
}
