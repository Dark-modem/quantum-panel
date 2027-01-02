package panel

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

// TW-BACKEND1-113: Backend gaps from TW-NETWORK-170 (PR #854) — the shared
// tunnel row must carry the status-contract fields, not only the legacy
// verdict string.
func TestStatusContractTunnelRowFields(t *testing.T) {
	withTempConfig(t)
	s := withMeshStore(t)
	iranServer, foreignServer, agIr, _ := uiSeedWorld(t, s)
	s2SeedMatrix(t, s, iranServer, foreignServer)
	s2VerdictSeam(t)
	s2LatencySeam(t, agIr)
	h := uiStoreHandle{s}
	topos, _ := s.ListTopologies()
	topo := topos[0]
	tunnels, _ := s.ListTunnels(topo.ID)
	lat := uiLatencyMap()
	now := time.Now().Unix()
	rows := map[string]map[string]any{}
	for _, tun := range tunnels {
		rows[tun.TunnelKey] = h.uiTunnelRow(s, topo, tun, uiVerdictsFn(), now, nil, lat)
	}
	// tl-a: healthy verdict + fresh agent runtime observation.
	a := rows["tl-a"]
	if a["status"] != "up" {
		t.Errorf("tl-a status = %v, want up (row %v)", a["status"], a)
	}
	obs, _ := a["observed_at"].(string)
	if _, err := time.Parse("2006-01-02T15:04:05.000Z07:00", obs); err != nil {
		t.Errorf("tl-a observed_at = %q, want RFC3339 millisecond UTC: %v", obs, err)
	}
	if a["source"] != "agent" || a["stale_after_s"] != 30 || a["stale"] != false {
		t.Errorf("tl-a source/stale_after_s/stale = %v/%v/%v", a["source"], a["stale_after_s"], a["stale"])
	}
	if v, ok := a["failure_cause"]; !ok || v != nil {
		t.Errorf("tl-a failure_cause = %v (present %v), want explicit null when up", v, ok)
	}
	if v, ok := a["latency_ms_reason"]; !ok || v != nil {
		t.Errorf("tl-a latency_ms_reason = %v (present %v), want null when measured", v, ok)
	}
	// tl-b: degraded verdict, no observation of its own.
	b := rows["tl-b"]
	if b["status"] != "degraded" || b["failure_cause"] != "unknown" {
		t.Errorf("tl-b status/failure_cause = %v/%v, want degraded/unknown", b["status"], b["failure_cause"])
	}
	// tl-c: enabled, no verdict, no latency: unknown, stale, honest nulls.
	c := rows["tl-c"]
	if c["status"] != "unknown" || c["stale"] != true {
		t.Errorf("tl-c status/stale = %v/%v, want unknown/true", c["status"], c["stale"])
	}
	if v, ok := c["observed_at"]; !ok || v != nil {
		t.Errorf("tl-c observed_at = %v (present %v), want explicit null", v, ok)
	}
	if c["latency_ms"] != nil || c["latency_ms_reason"] != "not_measured" {
		t.Errorf("tl-c latency = %v reason %v, want null/not_measured", c["latency_ms"], c["latency_ms_reason"])
	}
	// tl-d: disabled is its own vocabulary value, no failure cause.
	d := rows["tl-d"]
	if d["status"] != "disabled" || d["failure_cause"] != nil {
		t.Errorf("tl-d status/failure_cause = %v/%v, want disabled/null", d["status"], d["failure_cause"])
	}
}

// TW-BACKEND1-113 gap #5/#2/#1: a benchmark that never ran serializes as
// not_executed with a reason (never passed/ready), observed_at null,
// stale_after_s 120 for the benchmark summary path.
func TestStatusContractBenchmarkNotExecuted(t *testing.T) {
	withTempConfig(t)
	benchmarkMu.Lock()
	old := lastBenchmarkReport
	lastBenchmarkReport = nil
	benchmarkMu.Unlock()
	defer func() {
		benchmarkMu.Lock()
		lastBenchmarkReport = old
		benchmarkMu.Unlock()
	}()
	rr := httptest.NewRecorder()
	handleBenchmarkGet(rr, httptest.NewRequest("GET", "/api/benchmark", nil))
	if rr.Code != http.StatusOK {
		t.Fatalf("handleBenchmarkGet %d: %s", rr.Code, rr.Body.String())
	}
	var out map[string]any
	if err := json.Unmarshal(rr.Body.Bytes(), &out); err != nil {
		t.Fatal(err)
	}
	if out["status"] != "not_executed" {
		t.Errorf("status = %v, want not_executed (%v)", out["status"], out)
	}
	if reason, _ := out["not_executed_reason"].(string); strings.TrimSpace(reason) == "" {
		t.Errorf("not_executed_reason = %v, want non-empty reason", out["not_executed_reason"])
	}
	if v, ok := out["observed_at"]; !ok || v != nil {
		t.Errorf("observed_at = %v (present %v), want explicit null", v, ok)
	}
	if out["stale_after_s"] != float64(120) {
		t.Errorf("stale_after_s = %v, want 120", out["stale_after_s"])
	}
	if out["data_state"] == "ready" || out["status"] == "passed" {
		t.Errorf("unexecuted benchmark must never read ready/passed: %v", out)
	}
}

// Boundary table from the TW-NETWORK-14 handover, pinned exactly.
func TestStatusContractThresholdBoundaries(t *testing.T) {
	cases := []struct {
		prior string
		m     statusMetrics
		want  string
	}{
		{"up", statusMetrics{LossPct: 2.99, SustainedS: 60}, "up"},
		{"up", statusMetrics{LossPct: 3, SustainedS: 29}, "up"},
		{"up", statusMetrics{LossPct: 3, SustainedS: 30}, "degraded"},
		{"up", statusMetrics{RTTRatio: 1.99, SustainedS: 60}, "up"},
		{"up", statusMetrics{RTTRatio: 2, SustainedS: 30}, "degraded"},
		{"up", statusMetrics{JitterMs: 29.9, SustainedS: 60}, "up"},
		{"up", statusMetrics{JitterMs: 30, SustainedS: 30}, "degraded"},
		{"degraded", statusMetrics{LossPct: 49.9, SustainedS: 60}, "degraded"},
		{"degraded", statusMetrics{LossPct: 50, SustainedS: 29}, "degraded"},
		{"degraded", statusMetrics{LossPct: 50, SustainedS: 30}, "down"},
		{"up", statusMetrics{SilenceS: 29}, "up"},
		{"up", statusMetrics{SilenceS: 30}, "down"},
		{"down", statusMetrics{BelowDegradedS: 14}, "recovering"},
		{"down", statusMetrics{BelowDegradedS: 15}, "up"},
		{"bogus", statusMetrics{LossPct: 3, SustainedS: 29}, "up"},
	}
	for i, c := range cases {
		if got := classifyTunnelStatus(c.prior, c.m); got != c.want {
			t.Errorf("case %d classify(%q,%+v) = %q, want %q", i, c.prior, c.m, got, c.want)
		}
		if !tunnelStatusVocabulary[classifyTunnelStatus(c.prior, c.m)] {
			t.Errorf("case %d emitted status outside shared vocabulary", i)
		}
	}
	if normalizeTunnelStatus("something-else", true) != "unknown" {
		t.Errorf("unknown verdict must map to unknown")
	}
	// Stale boundary: age == stale_after_s fresh, greater stale.
	obs := time.Unix(1000, 0).UTC()
	if statusIsStale(&obs, obs.Add(30*time.Second), staleAfterStatusS) {
		t.Errorf("age == stale_after_s must still be fresh")
	}
	if !statusIsStale(&obs, obs.Add(31*time.Second), staleAfterStatusS) {
		t.Errorf("age > stale_after_s must be stale")
	}
	if !statusIsStale(nil, obs, staleAfterStatusS) {
		t.Errorf("no observation must be stale, never fresh")
	}
}

// Scrubbing: no secret or unmasked IP in a browser-bound failure detail.
func TestStatusContractScrubFailureDetail(t *testing.T) {
	got := scrubFailureDetail("dial 203.0.113.9 failed token=abc123 password: hunter2 Bearer xyz789")
	for _, bad := range []string{"203.0.113.9", "abc123", "hunter2", "xyz789"} {
		if strings.Contains(got, bad) {
			t.Errorf("scrubbed detail %q still contains %q", got, bad)
		}
	}
}
