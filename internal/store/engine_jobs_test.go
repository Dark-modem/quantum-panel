package store

import "testing"

// An engine install runs on the agent, so its job must outlive the browser:
// the row is what the card reads after a refresh.
func TestEngineInstallJobKeepsProgressAcrossReads(t *testing.T) {
	s, err := Open(t.TempDir() + "/quantum.db")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = s.Close() })
	if err := s.StartEngineInstallJob("agt_1", "matrix", 20, ""); err != nil {
		t.Fatal(err)
	}
	job, ok, err := s.EngineInstallJob("agt_1", "matrix")
	if err != nil || !ok {
		t.Fatalf("job after start: ok=%v err=%v", ok, err)
	}
	if job.State != "running" || job.Percent != 20 || job.StartedAt == 0 {
		t.Fatalf("unexpected running job: %+v", job)
	}
	// The agent naming the engine moves it forward; a lower step never wins.
	if _, _, err := s.AdvanceEngineInstallJob("agt_1", "matrix", 60, ""); err != nil {
		t.Fatal(err)
	}
	if _, _, err := s.AdvanceEngineInstallJob("agt_1", "matrix", 40, ""); err != nil {
		t.Fatal(err)
	}
	job, _, _ = s.EngineInstallJob("agt_1", "matrix")
	if job.Percent != 60 {
		t.Fatalf("percent went backwards: %+v", job)
	}
	// A finished job closes at 100 and a second finish is not a change.
	done, changed, err := s.FinishEngineInstallJob("agt_1", "matrix", "")
	if err != nil || !changed || done.Percent != 100 || done.State != "done" {
		t.Fatalf("finish: %+v changed=%v err=%v", done, changed, err)
	}
	if _, changed, _ := s.FinishEngineInstallJob("agt_1", "matrix", ""); changed {
		t.Fatal("a second finish must not count as a change")
	}
	// An advance on a closed job is refused: only a running job moves.
	if _, moved, _ := s.AdvanceEngineInstallJob("agt_1", "matrix", 90, ""); moved {
		t.Fatal("a closed job must not advance")
	}
	jobs, err := s.EngineInstallJobs("agt_1")
	if err != nil || len(jobs) != 1 || jobs["matrix"].State != "done" {
		t.Fatalf("jobs list: %+v err=%v", jobs, err)
	}
}
