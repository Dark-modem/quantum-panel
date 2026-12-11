package panel

// enginejobs.go — engine install jobs: the panel side of migration 14.
//
// An install runs on the agent. The panel asked for it, so the panel can prove
// three steps and nothing more: the request was accepted and pushed (20–40%),
// the agent named the engine in its own report (60%), and the agent reports it
// installed (100%). Every step comes from stored data, never from a timer, so
// the same percentage shows again after a refresh or a reopened page.

import (
	"fmt"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

// uiEngineInstallNote writes one line about an install into the alerts history
// (the bell's activity list). A nil engine (tests, early boot) is a no-op.
func uiEngineInstallNote(agentID, engine, phase string, percent int, note string) {
	if meshAlertEng == nil {
		return
	}
	name := agentID
	if st, err := MeshStore(); err == nil {
		if ag, err := st.GetAgent(agentID); err == nil && ag.Name != "" {
			name = ag.Name
		}
	}
	text := ""
	switch phase {
	case "start":
		text = fmt.Sprintf("installing %s on %s (%d%%)", engine, name, percent)
	case "done":
		text = fmt.Sprintf("%s installed on %s", engine, name)
	case "failed":
		text = fmt.Sprintf("%s install failed on %s: %s", engine, name, note)
	}
	if text == "" {
		return
	}
	key := "engine_install:" + agentID + ":" + engine
	if phase == "start" {
		meshAlertEng.note("engine_install", key, agentID, "info", text)
		return
	}
	// The job transaction already inserted its terminal notification.
	// Keep the independent alert history, without duplicating that message.
	sev := "info"
	if phase == "failed" {
		sev = "warn"
	}
	meshAlertEng.mu.Lock()
	defer meshAlertEng.mu.Unlock()
	meshAlertEng.appendHistoryLocked(meshAlertHistoryItem{At: time.Now().Unix(), Key: key, Rule: "engine_install", Sev: sev, Text: text})
}

func installAlreadyRunning(agentID string) map[string]any {
	return map[string]any{"agent_id": agentID, "pushed": false, "already_running": true, "skip": "install already running"}
}

// uiEngineInstalled reports whether the stored rows say the engine is installed.
func uiEngineInstalled(s *store.Store, agentID, engine string) bool {
	rows, err := s.AgentEngines(agentID)
	if err != nil {
		return false
	}
	for _, row := range rows {
		if row.Engine == engine {
			return row.Installed
		}
	}
	return false
}

// uiAdvanceEngineInstallJobs moves the agent's running install jobs forward
// with what its report proves. Installed closes the job at 100% and writes the
// completion line; a reported error closes it as failed.
func uiAdvanceEngineInstallJobs(s *store.Store, agentID, revision string, rows []store.AgentEngine) {
	if revision == "" {
		return
	}
	jobs, err := s.EngineInstallJobs(agentID)
	if err != nil || len(jobs) == 0 {
		return
	}
	for _, row := range rows {
		if jobs[row.Engine].State != "running" || (!row.Installed && row.LastError == "" && !row.Desired) {
			continue
		}
		uiObserveInstall(s, agentID, row.Engine, revision, 60, row.Installed, row.LastError)
	}
}

func uiObserveInstall(s *store.Store, agentID, engine, revision string, step int, installed bool, failure string) {
	job, changed, err := s.ObserveEngineInstallJob(agentID, engine, revision, step, installed, redactErrorText(failure))
	if err == nil && changed && job.State != "running" {
		uiEngineInstallNote(agentID, engine, job.State, job.Percent, job.Note)
	}
}
