package panel

import "testing"

// generated_at contract: RFC3339 twin of the unix stamp.
func TestOverviewGeneratedAtContract(t *testing.T) {
	if got := overviewGeneratedAtRFC3339(0); got != "1970-01-01T00:00:00Z" {
		t.Errorf("got %q", got)
	}
	if got := overviewGeneratedAtRFC3339(1700000000); got != "2023-11-14T22:13:20Z" {
		t.Errorf("got %q", got)
	}
}
