package panel

import "testing"

// Phase 1 dashboard skeleton contract: empty/ready/partial_error states,
// honest unknowns, and pinned range values. No fake data anywhere.
func TestOverviewDataState(t *testing.T) {
	if got := overviewDataState(0, 0); got != "empty" {
		t.Errorf("no entities: got %q, want empty", got)
	}
	if got := overviewDataState(3, 0); got != "ready" {
		t.Errorf("entities present: got %q, want ready", got)
	}
	if got := overviewDataState(0, 1); got != "partial_error" {
		t.Errorf("section error: got %q, want partial_error", got)
	}
	if got := overviewDataState(5, 2); got != "partial_error" {
		t.Errorf("entities plus errors: got %q, want partial_error", got)
	}
}

func TestDashboardDataState(t *testing.T) {
	if got := dashboardDataState(0, false); got != "empty" {
		t.Errorf("no links: got %q, want empty", got)
	}
	if got := dashboardDataState(0, true); got != "ready" {
		t.Errorf("bagher active: got %q, want ready", got)
	}
	if got := dashboardDataState(2, false); got != "ready" {
		t.Errorf("links present: got %q, want ready", got)
	}
}

func TestDashboardLatencyValue(t *testing.T) {
	if got := dashboardLatencyValue(-1); got != nil {
		t.Errorf("unknown latency: got %v, want nil", got)
	}
	if got := dashboardLatencyValue(0); got != 0.0 {
		t.Errorf("zero latency: got %v, want 0", got)
	}
	if got := dashboardLatencyValue(12.5); got != 12.5 {
		t.Errorf("measured latency: got %v, want 12.5", got)
	}
}

func TestDashboardRangeValid(t *testing.T) {
	for _, rng := range []string{"", "1h", "24h", "7d", "30d", "90d"} {
		if !dashboardRangeValid(rng) {
			t.Errorf("range %q should be valid", rng)
		}
	}
	for _, rng := range []string{"2h", "1d", "all", "24H", "-1"} {
		if dashboardRangeValid(rng) {
			t.Errorf("range %q should be invalid", rng)
		}
	}
}
