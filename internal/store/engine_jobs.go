package store

// engine_jobs.go — engine install jobs (migration 14). The durable job and the
// pending desired document must agree, even if the panel or browser restarts.

import (
	"database/sql"
	"fmt"
	"time"
)

type EngineInstallJob struct {
	AgentID    string
	Engine     string
	State      string // running | done | failed
	Percent    int
	StartedAt  int64
	FinishedAt int64
	Note       string
}

const jobColumns = `agent_id, engine, state, percent, started_at, finished_at, note`

const startInstall = `INSERT INTO engine_install_jobs (` + jobColumns + `)
	VALUES (?, ?, 'running', ?, ?, 0, ?)
	ON CONFLICT(agent_id, engine) DO UPDATE SET state='running', percent=excluded.percent,
	started_at=excluded.started_at, finished_at=0, note=excluded.note
	WHERE engine_install_jobs.state IN ('done', 'failed')`

// StartEngineInstallJob never restarts an active attempt. The dispatch path
// uses QueueEngineInstall, which includes this same claim in its transaction.
func (s *Store) StartEngineInstallJob(agentID, engine string, percent int, note string) error {
	_, err := s.db.Exec(startInstall, agentID, engine, min(99, max(0, percent)), time.Now().Unix(), note)
	return err
}

// QueueEngineInstall commits the running job, desired flag and exact pending
// revision together, before the first socket write. active means another
// request owns the dispatch; !queued && !active means recompile on newer state.
func (s *Store) QueueEngineInstall(agentID string, serverID int64, before AgentV2State, doc, engine string) (queued, active bool, err error) {
	if engine != NewManagedCore {
		return false, false, ErrCoreRestricted
	}
	if len(doc) > maxDesiredV2Size {
		return false, false, fmt.Errorf("desired state too large")
	}
	tx, err := s.db.Begin()
	if err != nil {
		return false, false, err
	}
	defer tx.Rollback()
	now := time.Now().Unix()
	res, err := tx.Exec(startInstall, agentID, engine, 20, now, "")
	if err != nil {
		return false, false, err
	}
	n, err := res.RowsAffected()
	if err != nil || n == 0 {
		return false, n == 0 && err == nil, err
	}
	res, err = tx.Exec(queueCompiledDesiredSQL, doc, agentID, serverID, before.DesiredV2, before.AppliedV2)
	if err != nil {
		return false, false, err
	}
	n, err = res.RowsAffected()
	if err != nil || n == 0 {
		return false, false, err
	}
	if _, err = tx.Exec(setAgentEngineDesiredSQL, agentID, engine, 1, now); err != nil {
		return false, false, err
	}
	if err = tx.Commit(); err != nil {
		return false, false, err
	}
	return true, false, nil
}

func scanInstall(row *sql.Row) (EngineInstallJob, bool, error) {
	var j EngineInstallJob
	err := row.Scan(&j.AgentID, &j.Engine, &j.State, &j.Percent, &j.StartedAt, &j.FinishedAt, &j.Note)
	if isNoRows(err) {
		return j, false, nil
	}
	return j, err == nil, err
}

func (s *Store) EngineInstallJob(agentID, engine string) (EngineInstallJob, bool, error) {
	return scanInstall(s.db.QueryRow(`SELECT `+jobColumns+` FROM engine_install_jobs WHERE agent_id=? AND engine=?`, agentID, engine))
}

// A report (or NACK) is evidence only for the current document, and only if
// that document enables this engine. A retry atomically replaces the document
// with a new revision. Check it inside the UPDATE, never on a prior read.
const installRevisionFence = ` AND EXISTS (SELECT 1 FROM (
	SELECT COALESCE(NULLIF(desired_v2,''), NULLIF(applied_v2,'')) AS doc FROM agents WHERE id=?1
	) AS a, json_each(a.doc,'$.engines') AS e WHERE json_extract(a.doc,'$.revision')=?7
	AND json_extract(e.value,'$.id')=?2 AND json_extract(e.value,'$.enabled')=1)`

func (s *Store) changeInstall(agentID, engine, state string, percent int, note, revision string) (EngineInstallJob, bool, error) {
	query := `UPDATE engine_install_jobs SET state=?3,
		percent=CASE ?3 WHEN 'done' THEN 100 WHEN 'running' THEN MAX(percent,?4) ELSE percent END,
		finished_at=CASE WHEN ?3='running' THEN 0 ELSE ?5 END,
		note=CASE WHEN ?6='' OR (?3='running' AND ?4 < percent) THEN note ELSE ?6 END
		WHERE agent_id=?1 AND engine=?2 AND state='running'`
	args := []any{agentID, engine, state, min(99, max(0, percent)), time.Now().Unix(), note}
	if revision != "" {
		query += installRevisionFence
		args = append(args, revision)
	}
	return scanInstall(s.db.QueryRow(query+` RETURNING `+jobColumns, args...))
}

func (s *Store) AdvanceEngineInstallJob(agentID, engine string, percent int, note string) (EngineInstallJob, bool, error) {
	return s.changeInstall(agentID, engine, "running", percent, note, "")
}
func (s *Store) FinishEngineInstallJob(agentID, engine, note string) (EngineInstallJob, bool, error) {
	return s.changeInstall(agentID, engine, "done", 100, note, "")
}
func (s *Store) FailEngineInstallJob(agentID, engine, note string) (EngineInstallJob, bool, error) {
	return s.changeInstall(agentID, engine, "failed", 0, note, "")
}

// ObserveEngineInstallJob applies evidence scoped to an actual desired revision.
// An ACK alone never proves installation. An unversioned report cannot close a retry.
func (s *Store) ObserveEngineInstallJob(agentID, engine, revision string, percent int, installed bool, failure string) (EngineInstallJob, bool, error) {
	if revision == "" {
		return EngineInstallJob{}, false, nil
	}
	state := "running"
	if failure != "" {
		state = "failed"
	} else if installed {
		state = "done"
	}
	return s.changeInstall(agentID, engine, state, percent, failure, revision)
}

// RecoverOrphanInstall closes only a local, running tracker for an enrolled
// row that has never recorded a pending/applied/acknowledged document. Age
// and offline status are not evidence. No desired flag or wire state changes.
func (s *Store) RecoverOrphanInstall(agentID, engine string) (EngineInstallJob, bool, error) {
	return scanInstall(s.db.QueryRow(`UPDATE engine_install_jobs SET state='failed', finished_at=?, note='Recovered local tracker: no desired document; remote install state unknown' WHERE agent_id=? AND engine=? AND state='running' AND EXISTS(SELECT 1 FROM agents WHERE id=engine_install_jobs.agent_id AND desired_v2='' AND applied_v2='' AND last_ack='' AND applied_revision='') RETURNING `+jobColumns, time.Now().Unix(), agentID, engine))
}

// EngineInstallJobs lists one agent's jobs keyed by engine.
func (s *Store) EngineInstallJobs(agentID string) (map[string]EngineInstallJob, error) {
	rows, err := s.db.Query(`SELECT `+jobColumns+` FROM engine_install_jobs WHERE agent_id=?`, agentID)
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
