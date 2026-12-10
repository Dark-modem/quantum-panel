package store

// engine_jobs.go — engine install jobs (migration 14). The install runs on the
// agent, so nothing in the browser could show it: a refresh lost the request
// and the card read «not installed» again. A job row keeps the request and the
// progress the panel can prove from the agent's own reports, and it outlives
// the page and the panel process.

import "time"

// EngineInstallJob is one engine installation the panel asked for.
type EngineInstallJob struct {
	AgentID    string
	Engine     string
	State      string // running | done | failed
	Percent    int
	StartedAt  int64
	FinishedAt int64
	Note       string
}

func clampPercent(p int) int {
	if p < 0 {
		return 0
	}
	if p > 100 {
		return 100
	}
	return p
}

// StartEngineInstallJob records a new install request (a second request for
// the same engine restarts the job).
func (s *Store) StartEngineInstallJob(agentID, engine string, percent int, note string) error {
	_, err := s.db.Exec(`INSERT INTO engine_install_jobs (agent_id, engine, state, percent, started_at, finished_at, note)
		VALUES (?, ?, 'running', ?, ?, 0, ?)
		ON CONFLICT(agent_id, engine) DO UPDATE SET state='running', percent=excluded.percent,
		  started_at=excluded.started_at, finished_at=0, note=excluded.note`,
		agentID, engine, clampPercent(percent), time.Now().Unix(), note)
	return err
}

// EngineInstallJob reads one agent's job for one engine.
func (s *Store) EngineInstallJob(agentID, engine string) (EngineInstallJob, bool, error) {
	var j EngineInstallJob
	err := s.db.QueryRow(`SELECT agent_id, engine, state, percent, started_at, finished_at, note
		FROM engine_install_jobs WHERE agent_id=? AND engine=?`, agentID, engine).
		Scan(&j.AgentID, &j.Engine, &j.State, &j.Percent, &j.StartedAt, &j.FinishedAt, &j.Note)
	if isNoRows(err) {
		return EngineInstallJob{}, false, nil
	}
	if err != nil {
		return EngineInstallJob{}, false, err
	}
	return j, true, nil
}

// AdvanceEngineInstallJob raises the percent of a RUNNING job. It never lowers
// it and never reaches 100: only FinishEngineInstallJob closes a job.
func (s *Store) AdvanceEngineInstallJob(agentID, engine string, percent int, note string) (EngineInstallJob, bool, error) {
	j, ok, err := s.EngineInstallJob(agentID, engine)
	if err != nil || !ok || j.State != "running" {
		return j, false, err
	}
	next := clampPercent(percent)
	if next < j.Percent {
		next = j.Percent
	}
	if next > 99 {
		next = 99
	}
	if note == "" {
		note = j.Note
	}
	if next == j.Percent && note == j.Note {
		return j, true, nil
	}
	if _, err = s.db.Exec(`UPDATE engine_install_jobs SET percent=?, note=? WHERE agent_id=? AND engine=?`,
		next, note, agentID, engine); err != nil {
		return j, false, err
	}
	j.Percent, j.Note = next, note
	return j, true, nil
}

// FinishEngineInstallJob closes a running job at 100%. ok=false means there was
// no running job (a finish reported twice is not an event).
func (s *Store) FinishEngineInstallJob(agentID, engine, note string) (EngineInstallJob, bool, error) {
	j, ok, err := s.EngineInstallJob(agentID, engine)
	if err != nil || !ok || j.State != "running" {
		return j, false, err
	}
	now := time.Now().Unix()
	if note == "" {
		note = j.Note
	}
	if _, err = s.db.Exec(`UPDATE engine_install_jobs SET state='done', percent=100, finished_at=?, note=?
		WHERE agent_id=? AND engine=?`, now, note, agentID, engine); err != nil {
		return j, false, err
	}
	j.State, j.Percent, j.FinishedAt, j.Note = "done", 100, now, note
	return j, true, nil
}

// FailEngineInstallJob closes a running job with the reason the agent gave.
func (s *Store) FailEngineInstallJob(agentID, engine, note string) (EngineInstallJob, bool, error) {
	j, ok, err := s.EngineInstallJob(agentID, engine)
	if err != nil || !ok || j.State != "running" {
		return j, false, err
	}
	now := time.Now().Unix()
	if _, err = s.db.Exec(`UPDATE engine_install_jobs SET state='failed', finished_at=?, note=?
		WHERE agent_id=? AND engine=?`, now, note, agentID, engine); err != nil {
		return j, false, err
	}
	j.State, j.FinishedAt, j.Note = "failed", now, note
	return j, true, nil
}

// EngineInstallJobs lists one agent's jobs keyed by engine.
func (s *Store) EngineInstallJobs(agentID string) (map[string]EngineInstallJob, error) {
	rows, err := s.db.Query(`SELECT agent_id, engine, state, percent, started_at, finished_at, note
		FROM engine_install_jobs WHERE agent_id=?`, agentID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := map[string]EngineInstallJob{}
	for rows.Next() {
		var j EngineInstallJob
		if err := rows.Scan(&j.AgentID, &j.Engine, &j.State, &j.Percent, &j.StartedAt, &j.FinishedAt, &j.Note); err != nil {
			return nil, err
		}
		out[j.Engine] = j
	}
	return out, rows.Err()
}
