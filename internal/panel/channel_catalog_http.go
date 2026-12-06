package panel

import (
	"bytes"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/url"
	"runtime"
	"strconv"
	"strings"
	"time"
)

type releaseChannelCandidate struct {
	ID         string `json:"candidate_id"`
	Channel    string `json:"channel"`
	Component  string `json:"component"`
	OS         string `json:"os"`
	Arch       string `json:"arch"`
	Version    string `json:"version"`
	Commit     string `json:"commit"`
	SHA256     string `json:"sha256"`
	Generation uint64 `json:"generation"`
	Name       string `json:"name"`
	AgentID    string `json:"agent_id,omitempty"`
}

func (c *releaseChannelCatalog) candidate(e releaseChannelEntry, agentID string) releaseChannelCandidate {
	// proof binds all signed fields (including URL/signature) and the actual
	// publisher even if someone republishes at the same generation number.
	id := sha256HexBytes([]byte(strings.Join([]string{
		"quantum-release-candidate-v1", c.proof, strconv.FormatUint(c.Generation, 10),
		e.Channel, e.Component, e.OS, e.Arch, e.Version, e.Commit, e.SHA256, agentID,
	}, "\x00")))
	return releaseChannelCandidate{ID: id, Channel: e.Channel, Component: e.Component, OS: e.OS, Arch: e.Arch,
		Version: e.Version, Commit: e.Commit, SHA256: e.SHA256, Generation: c.Generation, Name: e.Name, AgentID: agentID}
}

func writeReleaseChannelJSON(w http.ResponseWriter, status int, body any) {
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(body)
}

func writeReleaseChannelError(w http.ResponseWriter, status int, code, detail string) {
	writeReleaseChannelJSON(w, status, map[string]string{"error_code": code, "error": detail, "hint": ""})
}

// releaseChannelQuery splits explicit catalog reads from omitted legacy reads.
// Malformed input or multiple selectors are never treated as omission.
func releaseChannelQuery(w http.ResponseWriter, rawQuery string) (channel string, handled bool) {
	q, err := url.ParseQuery(rawQuery)
	if err == nil {
		for k, values := range q {
			if !strings.EqualFold(k, "channel") {
				continue
			}
			if k != "channel" || len(values) != 1 || !isReleaseChannel(values[0]) {
				err = errors.New("invalid channel")
				break
			}
			channel = values[0]
		}
	}
	if err != nil {
		writeReleaseChannelError(w, http.StatusBadRequest, "E-CHANNEL-01", "channel must be exactly one of stable, beta, or dev")
		return "", true
	}
	return channel, false
}

// readReleaseChannelApplyBody detects presence, not truthiness. A null, empty,
// misspelled-by-case, partially parsed or query-supplied selection cannot
// accidentally trigger a legacy latest update.
func readReleaseChannelApplyBody(w http.ResponseWriter, r *http.Request, limit int64) (data []byte, explicit bool, err error) {
	q, err := url.ParseQuery(r.URL.RawQuery)
	if err != nil {
		return nil, true, err
	}
	for k := range q {
		if strings.EqualFold(k, "channel") || strings.EqualFold(k, "candidate_id") {
			return nil, true, errors.New("apply selectors must be in the JSON body")
		}
	}
	if r.Body == nil {
		return nil, false, nil
	}
	data, err = io.ReadAll(http.MaxBytesReader(w, r.Body, limit))
	if err != nil {
		return nil, true, err
	}
	data = bytes.TrimSpace(data)
	if len(data) == 0 {
		return nil, false, nil
	}
	var fields map[string]json.RawMessage
	if err := json.Unmarshal(data, &fields); err != nil {
		return nil, true, err
	}
	for k := range fields {
		if strings.EqualFold(k, "channel") || strings.EqualFold(k, "candidate_id") {
			return data, true, nil
		}
	}
	return data, false, nil
}

type releaseChannelSelection struct {
	Channel     string `json:"channel"`
	CandidateID string `json:"candidate_id"`
}

func parseReleaseChannelApply(w http.ResponseWriter, data []byte) (releaseChannelSelection, bool) {
	var s releaseChannelSelection
	if _, err := decodeReleaseChannelObject(data, &s, "channel", "candidate_id"); err != nil ||
		!isReleaseChannel(s.Channel) || !releaseChannelIDRE.MatchString(s.CandidateID) {
		writeReleaseChannelError(w, http.StatusBadRequest, "E-CHANNEL-01", "apply requires exactly channel and candidate_id from discovery")
		return releaseChannelSelection{}, false
	}
	return s, true
}

func loadReleaseChannelForRequest(w http.ResponseWriter) *releaseChannelCatalog {
	c, err := loadReleaseChannelCatalog()
	if err != nil {
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-CHANNEL-02", err.Error())
		return nil
	}
	return c
}

func refuseStaleReleaseChannelCandidate(w http.ResponseWriter) {
	writeReleaseChannelError(w, http.StatusConflict, "E-CHANNEL-03", "candidate is no longer available for this exact scope; rediscover before applying")
}

const panelReleaseChannelApplyBlocked = "Panel apply requires an administrator-installed update transaction for quantum-panel.service with pre-armed rollback and a verified health check; no update was performed."

// maybeHandleReleaseChannelPanelDiscovery leaves the omitted legacy contract
// intact on all three existing discovery routes, and every contract intact
// while no catalog directory is configured.
func maybeHandleReleaseChannelPanelDiscovery(w http.ResponseWriter, rawQuery string) bool {
	if !releaseChannelConfigured() {
		return false
	}
	ch, bad := releaseChannelQuery(w, rawQuery)
	if bad || ch == "" {
		return bad
	}
	c := loadReleaseChannelForRequest(w)
	if c == nil {
		return true
	}
	var candidate *releaseChannelCandidate
	if e, ok := c.Select("panel", ch, runtime.GOOS, runtime.GOARCH); ok {
		v := c.candidate(e, "")
		candidate = &v
	}
	supported := candidate != nil && managedPanelClient != nil && managedPanelClient.probe()
	blocked := ""
	if !supported {
		blocked = panelReleaseChannelApplyBlocked
	}
	writeReleaseChannelJSON(w, http.StatusOK, map[string]any{
		"channel": ch, "generation": c.Generation, "expires_at": c.ExpiresAt, "current": panelVersion,
		"candidate": candidate, "update_available": candidate != nil && panelVersion != "" && panelVersion != candidate.Version,
		"apply_supported": supported, "apply_blocked_reason": blocked,
	})
	return true
}

func handleReleaseChannelPanelApply(w http.ResponseWriter, r *http.Request, data []byte) {
	s, ok := parseReleaseChannelApply(w, data)
	if !ok {
		return
	}
	c := loadReleaseChannelForRequest(w)
	if c == nil {
		return
	}
	e, ok := c.Select("panel", s.Channel, runtime.GOOS, runtime.GOARCH)
	if !ok || !time.Now().Before(c.ExpiresAt) || c.candidate(e, "").ID != s.CandidateID {
		refuseStaleReleaseChannelCandidate(w)
		return
	}
	// Explicit channel apply never enters the legacy gre-panel updater. The
	// managed executor alone owns verification, staging and service mutation.
	err := errManagedPanelUnavailable
	if managedPanelClient != nil {
		err = managedPanelClient.queue(s)
	}
	switch {
	case err == nil:
		LogSecurityAudit("panel_channel_queued", cfg.Username, ClientIP(r), "channel="+s.Channel+" candidate="+s.CandidateID)
		writeReleaseChannelJSON(w, http.StatusAccepted, map[string]string{
			"status": "queued", "channel": s.Channel, "candidate_id": s.CandidateID,
			"note": "The managed updater accepted the selection; rediscover after the Panel restarts to confirm the running version.",
		})
	case errors.Is(err, errManagedPanelStale):
		refuseStaleReleaseChannelCandidate(w)
	case errors.Is(err, errManagedPanelUnavailable):
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-CHANNEL-04", panelReleaseChannelApplyBlocked)
	case errors.Is(err, errManagedPanelRefused):
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-CHANNEL-05", "Managed updater refused this selection or cannot verify the staged Panel artifact.")
	default:
		writeReleaseChannelError(w, http.StatusBadGateway, "E-CHANNEL-06", "Managed updater acknowledgement could not be confirmed; rediscover before retrying.")
	}
}

type releaseChannelAgentRow struct {
	ID              string                   `json:"id"`
	Name            string                   `json:"name,omitempty"`
	OS              string                   `json:"os,omitempty"`
	Arch            string                   `json:"arch,omitempty"`
	Version         string                   `json:"version"`
	Status          string                   `json:"status"`
	Candidate       *releaseChannelCandidate `json:"candidate"`
	UpdateAvailable bool                     `json:"update_available"`
}

func handleReleaseChannelAgentDiscovery(w http.ResponseWriter, ch string) {
	c := loadReleaseChannelForRequest(w)
	if c == nil {
		return
	}
	agentRegMu.Lock()
	agents, _, err := agentRegistryLoad()
	agentRegMu.Unlock()
	if err != nil {
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-AGENT-06", "cannot read the agent registry")
		return
	}
	rows := make([]releaseChannelAgentRow, 0, len(agents))
	for _, a := range agents {
		row := releaseChannelAgentRow{ID: a.ID, Name: a.Name, OS: a.OS, Arch: a.Arch, Version: a.Version, Status: agentRowStatus(a)}
		if releaseChannelAgentEligible(a) {
			if e, ok := c.Select("agent", ch, a.OS, a.Arch); ok {
				v := c.candidate(e, a.ID)
				row.Candidate = &v
				row.UpdateAvailable = a.Version != "" && a.Version != e.Version
			}
		}
		rows = append(rows, row)
	}
	writeReleaseChannelJSON(w, http.StatusOK, map[string]any{
		"channel": ch, "generation": c.Generation, "expires_at": c.ExpiresAt, "agents": rows,
	})
}
