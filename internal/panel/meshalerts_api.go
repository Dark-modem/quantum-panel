// meshalerts_api.go — TASK 3 REST surface for the /mesh Alerts tab.
//
//	GET  /api/mesh/alerts           (open alerts + history + settings,
//	                                 secrets NEVER echoed — only booleans)
//	POST /api/mesh/alerts/settings  (auth+CSRF; thresholds + notifiers;
//	                                 empty secret fields keep the old
//	                                 sealed values)
//	POST /api/mesh/alerts/test      (auth+CSRF; send a test event)

package panel

import (
	"net/http"
	"strconv"
	"strings"
	"time"
)

func registerMeshAlertRoutes(mux *http.ServeMux, base string) {
	p := base + "/api/mesh/alerts"
	mux.HandleFunc("GET "+p, requireAuth(handleMeshAlertsView))
	mux.HandleFunc("GET "+p+"/inbox", requireAuth(handleBellInbox))
	mux.HandleFunc("POST "+p+"/inbox/{id}/read", requireAuth(requireCSRF(handleBellAction)))
	mux.HandleFunc("DELETE "+p+"/inbox/{id}", requireAuth(requireCSRF(handleBellAction)))
	mux.HandleFunc("POST "+p+"/settings", requireAuth(requireCSRF(handleMeshAlertsSettings)))
	mux.HandleFunc("POST "+p+"/test", requireAuth(requireCSRF(handleMeshAlertsTest)))
}

func handleMeshAlertsView(w http.ResponseWriter, r *http.Request) {
	open, history, st := meshAlertEng.currentAlertsView()
	writeJSON(w, map[string]any{
		"enabled":           st.Enabled,
		"agent_offline_min": st.AgentOfflineMin,
		"cert_expire_days":  st.CertExpireDays,
		"disk_max_percent":  st.DiskMaxPercent,
		"clock_drift_max_s": st.ClockDriftMaxS,
		"telegram_set":      st.TelegramToken != "" && st.TelegramChat != "",
		"webhook_set":       st.WebhookURL != "",
		"open":              open,
		"history":           history,
		// Phase 16: ACTIVE maintenance windows (contract §2.15) so the
		// rules card renders them without extra calls.
		"maintenance":           meshAlertEng.maintenanceWindows(),
		"quiet_until_startup_s": int(meshAlertQuietStart.Seconds()),
	})
}

func handleMeshAlertsSettings(w http.ResponseWriter, r *http.Request) {
	var q struct {
		Enabled         *bool  `json:"enabled"`
		AgentOfflineMin *int   `json:"agent_offline_min"`
		CertExpireDays  *int   `json:"cert_expire_days"`
		DiskMaxPercent  *int   `json:"disk_max_percent"`
		ClockDriftMaxS  *int   `json:"clock_drift_max_s"`
		TelegramToken   string `json:"telegram_token"` // "" = keep, "-" = clear
		TelegramChat    string `json:"telegram_chat"`
		WebhookURL      string `json:"webhook_url"`
	}
	if !meshReadBody(w, r, &q) {
		return
	}
	meshAlertEng.mu.Lock()
	st := &meshAlertEng.settings
	if q.Enabled != nil {
		st.Enabled = *q.Enabled
	}
	if q.AgentOfflineMin != nil && *q.AgentOfflineMin >= 1 && *q.AgentOfflineMin <= 1440 {
		st.AgentOfflineMin = *q.AgentOfflineMin
	}
	if q.CertExpireDays != nil && *q.CertExpireDays >= 1 && *q.CertExpireDays <= 365 {
		st.CertExpireDays = *q.CertExpireDays
	}
	if q.DiskMaxPercent != nil && *q.DiskMaxPercent >= 10 && *q.DiskMaxPercent <= 99 {
		st.DiskMaxPercent = *q.DiskMaxPercent
	}
	// R7: the clock_drift threshold (|panel − agent reported_at|). The floor
	// keeps transport jitter from spamming; the ceiling is one day.
	if q.ClockDriftMaxS != nil && *q.ClockDriftMaxS >= meshAlertDriftFloorS && *q.ClockDriftMaxS <= meshAlertDriftCeilS {
		st.ClockDriftMaxS = *q.ClockDriftMaxS
	}
	if q.TelegramToken == "-" {
		st.TelegramToken = ""
	} else if strings.TrimSpace(q.TelegramToken) != "" {
		st.TelegramToken = strings.TrimSpace(q.TelegramToken)
	}
	if q.TelegramChat == "-" {
		st.TelegramChat = ""
	} else if strings.TrimSpace(q.TelegramChat) != "" {
		st.TelegramChat = strings.TrimSpace(q.TelegramChat)
	}
	if q.WebhookURL == "-" {
		st.WebhookURL = ""
	} else if strings.TrimSpace(q.WebhookURL) != "" {
		u := strings.TrimSpace(q.WebhookURL)
		if !strings.HasPrefix(u, "https://") && !strings.HasPrefix(u, "http://") {
			meshAlertEng.mu.Unlock()
			writeAPIError(w, r, "E-IN-04", "webhook_url must be http(s)")
			return
		}
		st.WebhookURL = u
	}
	err := meshAlertEng.persistMeshSettings()
	meshAlertEng.rebuildMeshNotifiers()
	meshAlertEng.mu.Unlock()
	if err != nil {
		writeAPIError(w, r, "E-SYS-01", "cannot persist alert settings: "+err.Error())
		return
	}
	LogSecurityAudit("alerts_settings_changed", cfg.Username, ClientIP(r),
		"telegram_set="+(boolToStr(st.TelegramToken != ""))+" webhook_set="+(boolToStr(st.WebhookURL != "")))
	writeJSON(w, map[string]any{"status": "ok"})
}

// handleMeshAlertsTest fires a test event through the configured notifiers
// (and records it in history) so the operator can prove delivery works.
func handleMeshAlertsTest(w http.ResponseWriter, r *http.Request) {
	ev := meshAlertEvent{
		Key: "test", Rule: "test", Target: cfg.Username, Sev: "info",
		Text: "test notification from the Quantum panel Alerts tab",
		Now:  time.Now(),
	}
	meshAlertEng.notifyMu.Lock()
	ns := append([]meshAlertNotifier(nil), meshAlertEng.notifiers...)
	meshAlertEng.notifyMu.Unlock()
	if len(ns) == 0 {
		writeJSON(w, map[string]any{"sent": 0, "note": "no notifier configured — fill Telegram or webhook first"})
		return
	}
	sent := 0
	for _, n := range ns {
		if err := n.Send(ev); err == nil {
			sent++
		}
	}
	// Round-3 audit (SECURITY-AUDIT-PANEL): the test send pokes REAL
	// notifiers — it is an operator action on the alerting surface and gets
	// an audit line like settings changes do (no secrets in details).
	LogSecurityAudit("alerts_test_sent", cfg.Username, ClientIP(r),
		"sent="+strconv.Itoa(sent)+" notifiers="+strconv.Itoa(len(ns)))
	meshAlertEng.mu.Lock()
	meshAlertEng.addHistoryLocked(meshAlertHistoryItem{
		At: ev.Now.Unix(), Key: "test", Rule: "test", Sev: "info", Text: ev.Text,
	})
	meshAlertEng.mu.Unlock()
	writeJSON(w, map[string]any{"sent": sent, "notifiers": len(ns)})
}
