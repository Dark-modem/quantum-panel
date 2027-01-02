package panel

import "testing"

// A failed profile-confirm attempt must restore the pending entry with
// its ORIGINAL applied_at/deadline: the agent armed its rollback timer
// at apply time and a failed confirm does not restart it (fail-closed).
// Re-recording with the full timer would extend the panel countdown
// past the agent's real rollback moment.
func TestProfilePendingRestorePreservesDeadline(t *testing.T) {
	const agentID = "agent-confirm-deadline-test"
	t.Cleanup(func() { profilePendingResolve(agentID) })

	pending := profilePendingRecord(agentID, "hardening", 120, "")
	// Simulate time already elapsed inside the window.
	pending.AppliedAt = 1_700_000_000
	pending.Deadline = 1_700_000_120
	pending.Revision = "rev-1"

	resolved := profilePendingResolve(agentID)
	if resolved == nil {
		t.Fatal("pending entry missing before confirm attempt")
	}
	restored := profilePendingRestore(resolved, "confirm attempt failed")
	if restored == nil {
		t.Fatal("restore returned nil")
	}
	if restored.Deadline != 1_700_000_120 {
		t.Fatalf("deadline re-armed: got %d, want original 1700000120", restored.Deadline)
	}
	if restored.AppliedAt != 1_700_000_000 {
		t.Fatalf("applied_at reset: got %d, want original 1700000000", restored.AppliedAt)
	}
	if restored.TimerSec != 120 || restored.Kind != "hardening" || restored.Revision != "rev-1" {
		t.Fatalf("pending context lost: %+v", restored)
	}
	if restored.Note != "confirm attempt failed" {
		t.Fatalf("note not updated: %q", restored.Note)
	}
	again := profilePendingResolve(agentID)
	if again == nil || again.Deadline != 1_700_000_120 {
		t.Fatalf("restored entry not pending with original deadline: %+v", again)
	}
}
