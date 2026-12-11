package store

import (
	"fmt"
	"testing"
)

func TestEngineInstallJobActiveStartPreservesAttempt(t *testing.T) {
	s := openTestStore(t)
	const agent, engine = "agent", "matrix"
	if err := s.StartEngineInstallJob(agent, engine, 20, "accepted"); err != nil {
		t.Fatal(err)
	}
	before, _, err := s.AdvanceEngineInstallJob(agent, engine, 65, "agent report")
	if err != nil {
		t.Fatal(err)
	}
	if err := s.StartEngineInstallJob(agent, engine, 20, "second click"); err != nil {
		t.Fatal(err)
	}
	after, ok, err := s.EngineInstallJob(agent, engine)
	if err != nil || !ok || after != before {
		t.Fatalf("active start changed stored attempt: before=%+v after=%+v err=%v", before, after, err)
	}
}

func TestEngineInstallJobConcurrentTransitions(t *testing.T) {
	s := openTestStore(t)
	// The trigger enforces the invariant at EVERY intermediate write, not
	// merely the final read (a later higher step could hide a regression).
	if _, err := s.DB().Exec(`CREATE TRIGGER no_regression BEFORE UPDATE ON engine_install_jobs
		WHEN NEW.percent < OLD.percent OR OLD.state <> 'running'
		BEGIN SELECT RAISE(ABORT, 'job regressed or terminal row overwritten'); END`); err != nil {
		t.Fatal(err)
	}
	if err := s.StartEngineInstallJob("agent", "matrix", 0, ""); err != nil {
		t.Fatal(err)
	}
	const workers = 32
	type result struct {
		job     EngineInstallJob
		changed bool
		err     error
	}
	for _, phase := range []string{"progress", "terminal"} {
		start := make(chan struct{})
		results := make(chan result, workers)
		for i := range workers {
			go func() {
				<-start
				var r result
				if phase == "progress" {
					r.job, r.changed, r.err = s.AdvanceEngineInstallJob("agent", "matrix", i*5, fmt.Sprint(i))
				} else if i%2 == 0 {
					r.job, r.changed, r.err = s.FinishEngineInstallJob("agent", "matrix", "installed")
				} else {
					r.job, r.changed, r.err = s.FailEngineInstallJob("agent", "matrix", "agent error")
				}
				results <- r
			}()
		}
		close(start)
		var winner EngineInstallJob
		wins := 0
		for range workers {
			r := <-results
			if r.err != nil {
				t.Errorf("%s: %v", phase, r.err)
			}
			if r.changed {
				wins++
				winner = r.job
			}
		}
		actual, ok, err := s.EngineInstallJob("agent", "matrix")
		if !ok || err != nil {
			t.Fatal(actual, ok, err)
		}
		if phase == "progress" && (actual.Percent != 99 || actual.State != "running") {
			t.Errorf("progress: %+v", actual)
		}
		if phase == "terminal" && (wins != 1 || winner != actual || actual.FinishedAt == 0) {
			t.Errorf("terminal winners=%d winner=%+v stored=%+v", wins, winner, actual)
		}
	}
}

func TestEngineInstallJobNackAndTerminalCommitTogether(t *testing.T) {
	s := openTestStore(t)
	const id = "agent"
	if err := s.UpsertAgent(Agent{ID: id, Name: id}); err != nil {
		t.Fatal(err)
	}
	const doc = `{"revision":"21","engines":[{"id":"matrix","enabled":true},{"id":"ctunnel","enabled":false}]}`
	if err := s.SetPendingDesiredV2(id, doc); err != nil {
		t.Fatal(err)
	}
	for _, engine := range []string{"matrix", "ctunnel"} {
		if err := s.StartEngineInstallJob(id, engine, 40, ""); err != nil {
			t.Fatal(err)
		}
	}
	if _, err := s.DB().Exec(`CREATE TRIGGER fail_terminal BEFORE UPDATE ON engine_install_jobs WHEN NEW.state='failed' BEGIN SELECT RAISE(ABORT,'fixture terminal failure'); END`); err != nil {
		t.Fatal(err)
	}
	matched, err := s.AckDesiredV2(id, "21", false, "rejected")
	state, e := s.AgentV2(id)
	if err == nil || matched || e != nil || state.LastAck != "" {
		t.Errorf("partial NACK committed: matched=%v error=%v lastAck=%q read=%v", matched, err, state.LastAck, e)
	}
	if _, err = s.DB().Exec(`DROP TRIGGER fail_terminal`); err != nil {
		t.Fatal(err)
	}
	matched, err = s.AckDesiredV2(id, "21", false, "rejected")
	if !matched || err != nil {
		t.Fatal(matched, err)
	}
	jobs, err := s.EngineInstallJobs(id)
	if err != nil || jobs["matrix"].State != "failed" || jobs["ctunnel"].State != "running" {
		t.Fatalf("did not atomically fail exactly the enabled install: %+v (%v)", jobs, err)
	}
}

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
