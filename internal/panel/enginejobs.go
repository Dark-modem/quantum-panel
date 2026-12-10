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
	meshAlertEng.note("engine_install", "engine_install:"+agentID+":"+engine, agentID, "info", text)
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
func uiAdvanceEngineInstallJobs(s *store.Store, agentID string, rows []store.AgentEngine) {
	jobs, err := s.EngineInstallJobs(agentID)
	if err != nil || len(jobs) == 0 {
		return
	}
	for _, row := range rows {
		job, ok := jobs[row.Engine]
		if !ok || job.State != "running" {
			continue
		}
		if row.Installed {
			if done, changed, err := s.FinishEngineInstallJob(agentID, row.Engine, ""); err == nil && changed {
				uiEngineInstallNote(agentID, row.Engine, "done", done.Percent, "")
			}
			continue
		}
		if row.LastError != "" {
			if failed, changed, err := s.FailEngineInstallJob(agentID, row.Engine, row.LastError); err == nil && changed {
				uiEngineInstallNote(agentID, row.Engine, "failed", failed.Percent, row.LastError)
			}
			continue
		}
		// The agent naming the engine as desired means it read the document
		// that asks for the install: the download is running on its side.
		if row.Desired {
			_, _, _ = s.AdvanceEngineInstallJob(agentID, row.Engine, 60, "")
		}
	}
}
