package panel

// statuscontract.go — Backend implementation of the network-status
// contract gaps kept open for Backend in TW-NETWORK-170 (PR #854,
// handover rows #1-#6; row #7 contract_version/data_state was already
// closed scoped for overview/dashboard/benchmark). Additive only: the
// legacy verdict/state fields keep their exact values for existing
// clients, and these fields sit beside them.
//
// Honest limits: failure_cause is "unknown" unless a data source proves
// a narrower taxonomy label (none does yet, so no narrower cause is ever
// guessed); the degraded/down/recovery thresholds are pinned as a pure
// classifier with boundary tests, but no live per-tunnel loss/jitter/
// baseline feed exists yet to drive transitions from, so live status
// still comes from the existing verdict sources.

import (
	"regexp"
	"strings"
	"time"

	"github.com/Dark-modem/quantum-panel/internal/store"
)

// Staleness budgets from the handover: 30 s for tunnel/core status,
// 120 s for benchmark summary, until recalibrated after a real baseline.
const (
	staleAfterStatusS    = 30
	staleAfterBenchmarkS = 120
)

// tunnelStatusVocabulary is the shared status set (contract §2.1).
var tunnelStatusVocabulary = map[string]bool{
	"unknown": true, "provisioning": true, "up": true, "degraded": true,
	"failover": true, "down": true, "recovering": true, "disabled": true,
}

// normalizeTunnelStatus maps a legacy verdict onto the shared vocabulary.
// Unknown input maps to "unknown", never to an invented local string.
func normalizeTunnelStatus(verdict string, enabled bool) string {
	if !enabled {
		return "disabled"
	}
	switch verdict {
	case "healthy":
		return "up"
	case "degraded", "down", "unknown", "provisioning", "failover", "recovering":
		return verdict
	default:
		return "unknown"
	}
}

// failureCauseForStatus: explicit null when up/disabled; otherwise the
// taxonomy fallback "unknown" — never a guessed narrower cause.
func failureCauseForStatus(status string) any {
	if status == "up" || status == "disabled" {
		return nil
	}
	return "unknown"
}

// formatObservedAt renders RFC 3339 UTC with millisecond precision.
func formatObservedAt(t time.Time) string {
	return t.UTC().Format("2006-01-02T15:04:05.000Z07:00")
}

// statusIsStale: age equal to stale_after_s is still fresh; older, or no
// observation at all, is stale and must never be shown as current.
func statusIsStale(observedAt *time.Time, now time.Time, staleAfterS int) bool {
	if observedAt == nil {
		return true
	}
	return now.Sub(*observedAt) > time.Duration(staleAfterS)*time.Second
}

// statusMetrics is one sustained measurement window for the threshold
// classifier (handover boundary table).
type statusMetrics struct {
	LossPct        float64
	RTTRatio       float64 // RTT / baseline
	JitterMs       float64
	SustainedS     int // how long the breaching condition has held
	SilenceS       int // seconds since last successful probe/traffic
	BelowDegradedS int // seconds continuously below all degraded thresholds
}

// classifyTunnelStatus applies the approved boundaries exactly, given
// the prior status: degraded at loss>=3% / RTT>=2x / jitter>=30ms
// sustained 30 s (a breach held for less does not transition); down at
// loss>=50% sustained 30 s or 30 s of silence; recovery to up only
// after 15 s below all degraded thresholds (a previously down tunnel
// is "recovering" until then, a degraded one stays degraded).
func classifyTunnelStatus(prior string, m statusMetrics) string {
	if m.SilenceS >= 30 || (m.LossPct >= 50 && m.SustainedS >= 30) {
		return "down"
	}
	breach := m.LossPct >= 3 || m.RTTRatio >= 2 || m.JitterMs >= 30
	if breach {
		if m.SustainedS >= 30 {
			return "degraded"
		}
		if tunnelStatusVocabulary[prior] {
			return prior
		}
		return "up"
	}
	if m.BelowDegradedS >= 15 {
		return "up"
	}
	switch prior {
	case "down", "recovering":
		return "recovering"
	case "degraded":
		return "degraded"
	default:
		return "up"
	}
}

var (
	scrubIPv4Re   = regexp.MustCompile(`\b(?:\d{1,3}\.){3}\d{1,3}\b`)
	scrubSecretRe = regexp.MustCompile(`(?i)\b(password|passwd|token|secret|api[_-]?key|authorization)\b\s*[:=]?\s*\S+`)
	scrubBearerRe = regexp.MustCompile(`(?i)\bbearer\s+\S+`)
)

// scrubFailureDetail removes secrets and unmasked IPs from a free-text
// failure detail before it can reach a browser payload (contract §4).
func scrubFailureDetail(s string) string {
	s = scrubBearerRe.ReplaceAllString(s, "Bearer [masked]")
	s = scrubSecretRe.ReplaceAllString(s, "$1=[masked]")
	s = scrubIPv4Re.ReplaceAllString(s, "[masked-ip]")
	return strings.TrimSpace(s)
}

type tunnelObservation struct {
	at     time.Time
	source string // agent | panel_probe
}

// uiTunnelObservations is the latest real observation per tunnel_key:
// agent runtime reports (meshRuntimeSeen of the reporting agent) and the
// panel tunnel-health probe cache. No observation is invented: a tunnel
// neither source has seen is simply absent from the map.
func uiTunnelObservations() map[string]tunnelObservation {
	out := map[string]tunnelObservation{}
	meshRuntimeMu.Lock()
	for agentID, rts := range meshRuntimeBy {
		seen := meshRuntimeSeen[agentID]
		if seen <= 0 {
			continue
		}
		at := time.Unix(seen, 0).UTC()
		for _, tr := range rts {
			if cur, ok := out[tr.TunnelID]; !ok || at.After(cur.at) {
				out[tr.TunnelID] = tunnelObservation{at: at, source: "agent"}
			}
		}
	}
	meshRuntimeMu.Unlock()
	if res := tunnelHealthCached(); res != nil && !res.checkedAt.IsZero() {
		for _, e := range res.Tunnels {
			if cur, ok := out[e.Name]; !ok || res.checkedAt.After(cur.at) {
				out[e.Name] = tunnelObservation{at: res.checkedAt, source: "panel_probe"}
			}
		}
	}
	return out
}

// statusContractTunnelFields stamps the additive status-contract fields
// on one shared tunnel row (rows #1, #2, #3, #4, #6 of the handover).
func statusContractTunnelFields(row map[string]any, t store.Tunnel, verdict string, now int64) {
	status := normalizeTunnelStatus(verdict, t.Enabled)
	row["status"] = status
	row["stale_after_s"] = staleAfterStatusS
	row["failure_cause"] = failureCauseForStatus(status)
	if row["latency_ms"] == nil {
		row["latency_ms_reason"] = "not_measured"
	} else {
		row["latency_ms_reason"] = nil
	}
	obs, ok := uiTunnelObservations()[t.TunnelKey]
	if !ok {
		row["observed_at"] = nil
		row["source"] = nil
		row["stale"] = status != "disabled"
		return
	}
	row["observed_at"] = formatObservedAt(obs.at)
	row["source"] = obs.source
	row["stale"] = statusIsStale(&obs.at, time.Unix(now, 0).UTC(), staleAfterStatusS)
}
