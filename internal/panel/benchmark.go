package panel

import (
	"context"
	"crypto/tls"
	"encoding/json"
	"fmt"
	"log"
	"math"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"
)

type carrierMetric struct {
	ID            string  `json:"id"`             // e.g. "direct", "fou:443", "fou:55555", "wss:8443", "backhaul:tcp"
	Name          string  `json:"name"`           // Friendly display name
	Type          string  `json:"type"`           // "gre", "fou", "wss", "backhaul", "frp"
	Port          int     `json:"port"`           // Port number (or 0 for raw)
	AvgRTTMs      float64 `json:"avg_rtt_ms"`     // Average RTT in milliseconds
	MinRTTMs      float64 `json:"min_rtt_ms"`     // Minimum RTT
	MaxRTTMs      float64 `json:"max_rtt_ms"`     // Maximum RTT
	PacketLoss    float64 `json:"packet_loss"`    // Percentage 0.0 - 100.0%
	JitterMs      float64 `json:"jitter_ms"`      // Jitter in milliseconds
	Score         int     `json:"score"`          // Health / performance score 0 - 100
	Status        string  `json:"status"`         // "healthy", "good", "warning", "critical", "down"
	IsActive      bool    `json:"is_active"`      // Currently active carrier
	IsRecommended bool    `json:"is_recommended"` // Recommended winner by benchmark
	ErrorDetail   string  `json:"error_detail,omitempty"`
}

type benchmarkReport struct {
	ContractVersion int             `json:"contract_version,omitempty"`
	DataState       string          `json:"data_state,omitempty"`
	Error           string          `json:"error,omitempty"`
	ErrorCode       string          `json:"error_code,omitempty"`
	Hint            string          `json:"hint,omitempty"`
	Timestamp       string          `json:"timestamp"`
	DurationSec     float64         `json:"duration_sec"`
	TargetHost      string          `json:"target_host,omitempty"`
	TargetRole      string          `json:"target_role,omitempty"`
	PeerURL         string          `json:"peer_url"`
	PeerInternalIP  string          `json:"peer_internal_ip"`
	ActiveCarrier   string          `json:"active_carrier"`
	BestCarrier     string          `json:"best_carrier"`
	BestCarrierName string          `json:"best_carrier_name,omitempty"`
	AutoPilot       autoPilotStatus `json:"auto_pilot"`
	Metrics         []carrierMetric `json:"metrics"`

	ReportAgeSeconds  *int64 `json:"report_age_seconds,omitempty"`
	ReportGeneratedAt string `json:"report_generated_at_rfc3339,omitempty"`

	// Status-contract fields (TW-BACKEND1-113, TW-NETWORK-170 rows
	// #1/#2/#3/#5): shared benchmark status vocabulary, per-report
	// observed_at/source, stale_after_s/stale, failure_cause and the
	// not_executed reason. Pointers serialize explicit nulls.
	Status            string  `json:"status"`
	ObservedAt        *string `json:"observed_at"`
	Source            *string `json:"source"`
	StaleAfterS       int     `json:"stale_after_s"`
	Stale             *bool   `json:"stale"`
	FailureCause      *string `json:"failure_cause"`
	FailureDetail     string  `json:"failure_detail,omitempty"`
	NotExecutedReason *string `json:"not_executed_reason"`
}

type autoPilotStatus struct {
	Enabled       bool    `json:"enabled"`
	ThresholdLoss float64 `json:"threshold_loss"`
	LastTriggered string  `json:"last_triggered"`
	TriggerCount  int     `json:"trigger_count"`
}

type benchmarkRunRequest struct {
	TargetHost   string `json:"target_host,omitempty"`
	TargetRole   string `json:"target_role,omitempty"`
	FrpPort      int    `json:"frp_port,omitempty"`
	WssPort      int    `json:"wss_port,omitempty"`
	SshPort      int    `json:"ssh_port,omitempty"`
	BackhaulPort int    `json:"backhaul_port,omitempty"`
}

type benchmarkApplyRequest struct {
	Carrier string `json:"carrier"` // e.g. "fou:443"
}

type benchmarkAutoPilotRequest struct {
	Enabled   *bool    `json:"enabled,omitempty"`
	Threshold *float64 `json:"threshold,omitempty"`
}

var (
	benchmarkMu           sync.RWMutex
	benchmarkRunning      atomic.Bool
	lastBenchmarkReport   *benchmarkReport
	autoPilotTriggerCount int
	lastAutoPilotSwitch   string
)

func benchmarkReportFile() string {
	return filepath.Join(configDir, "benchmark_report.json")
}

func loadSavedBenchmarkReport() *benchmarkReport {
	rep, _ := loadSavedBenchmarkReportState()
	return rep
}

// loadSavedBenchmarkReportState distinguishes "no report yet" (nil, nil)
// from a saved report that exists but is unreadable/corrupt (nil, err), so
// GET /api/benchmark can answer data_state "error" instead of pretending
// the benchmark never ran.
func loadSavedBenchmarkReportState() (*benchmarkReport, error) {
	benchmarkMu.RLock()
	if lastBenchmarkReport != nil {
		defer benchmarkMu.RUnlock()
		return lastBenchmarkReport, nil
	}
	benchmarkMu.RUnlock()

	data, err := os.ReadFile(benchmarkReportFile())
	if err != nil {
		if os.IsNotExist(err) {
			return nil, nil
		}
		return nil, err
	}
	var r benchmarkReport
	if err := json.Unmarshal(data, &r); err != nil {
		return nil, err
	}
	benchmarkMu.Lock()
	lastBenchmarkReport = &r
	benchmarkMu.Unlock()
	return &r, nil
}

func saveBenchmarkReport(r *benchmarkReport) {
	benchmarkMu.Lock()
	lastBenchmarkReport = r
	benchmarkMu.Unlock()

	_ = os.MkdirAll(configDir, 0700)
	data, err := json.Marshal(r)
	if err == nil {
		tmpPath := benchmarkReportFile() + ".tmp"
		if err := os.WriteFile(tmpPath, data, 0600); err == nil {
			_ = os.Rename(tmpPath, benchmarkReportFile())
		}
	}
}

// calculateScore derives a 0..100 quality score based on loss, RTT, and jitter.
func calculateScore(loss, rtt, jitter float64) int {
	if loss >= 100.0 {
		return 0
	}
	// Base score 100
	// Loss has highest penalty (-1.5 per 1% loss)
	// RTT penalty (-0.15 per ms, capped at 300ms)
	// Jitter penalty (-0.2 per ms, capped at 100ms)
	effectiveRTT := rtt
	if effectiveRTT > 300 {
		effectiveRTT = 300
	}
	effectiveJitter := jitter
	if effectiveJitter > 100 {
		effectiveJitter = 100
	}

	raw := 100.0 - (loss * 1.5) - (effectiveRTT * 0.15) - (effectiveJitter * 0.2)
	if raw < 1 {
		raw = 1
	}
	if raw > 100 {
		raw = 100
	}
	return int(math.Round(raw))
}

// benchmarkDurationSec is the report duration in whole
// milliseconds expressed as seconds, never negative.
func benchmarkDurationSec(start, now time.Time) float64 {
	d := float64(now.Sub(start).Milliseconds()) / 1000.0
	if d < 0 {
		return 0
	}
	return d
}

// benchUnmeasured marks a carrier the benchmark cannot probe for real.
const benchUnmeasured = "unmeasured"

func determineStatus(score int, loss float64) string {
	if loss >= 100.0 || score == 0 {
		return "down"
	}
	if score >= 80 {
		return "healthy"
	}

	if score >= 60 {
		return "good"
	}
	if score >= 35 {
		return "warning"
	}
	return "critical"
}

// benchmarkRTTStats returns mean/min/max of RTT samples;
// no samples means all zero.
func benchmarkRTTStats(rtts []float64) (avg, min, max float64) {
	if len(rtts) == 0 {
		return 0, 0, 0
	}
	min, max = rtts[0], rtts[0]
	total := 0.0
	for _, r := range rtts {
		if r < min {
			min = r
		}
		if r > max {
			max = r
		}
		total += r
	}
	return total / float64(len(rtts)), min, max
}

// probeTCP attempts multiple TCP connections to measure latency and packet loss.
// benchmarkJitterMs is the mean absolute step between
// consecutive RTT samples; fewer than two samples means 0.
func benchmarkJitterMs(rtts []float64) float64 {
	if len(rtts) < 2 {
		return 0
	}
	var diffSum float64
	for i := 1; i < len(rtts); i++ {
		diffSum += math.Abs(rtts[i] - rtts[i-1])
	}
	return diffSum / float64(len(rtts)-1)
}

// benchmarkLossPercent is failed probes as a percentage.
func benchmarkLossPercent(failed, count int) float64 {
	if count <= 0 {
		return 100
	}
	return (float64(failed) / float64(count)) * 100.0
}

// benchmarkProbeCount defaults a non-positive probe count to 3.
func benchmarkProbeCount(count int) int {
	if count <= 0 {
		return 3
	}
	return count
}

func probeTCP(ctx context.Context, addr string, count int, timeout time.Duration) (avgRTT, minRTT, maxRTT, loss, jitter float64, err error) {
	count = benchmarkProbeCount(count)
	var rtts []float64
	var failed int

	dialer := &net.Dialer{Timeout: timeout}

	for i := 0; i < count; i++ {
		if ctx.Err() != nil {
			failed += (count - i)
			break
		}
		start := time.Now()
		conn, dialErr := dialer.DialContext(ctx, "tcp", addr)
		if dialErr != nil {
			failed++
			continue
		}
		rtt := float64(time.Since(start).Microseconds()) / 1000.0
		_ = conn.Close()
		rtts = append(rtts, rtt)
	}

	loss = benchmarkLossPercent(failed, count)
	if len(rtts) == 0 {
		return 0, 0, 0, 100.0, 0, fmt.Errorf("all %d probes failed to %s", count, addr)
	}

	avgRTT, minRTT, maxRTT = benchmarkRTTStats(rtts)

	jitter = benchmarkJitterMs(rtts)

	return avgRTT, minRTT, maxRTT, loss, jitter, nil
}

// probeTLS attempts TLS handshakes to verify obfuscated WSS transport and measure RTT.
func probeTLS(ctx context.Context, addr string, count int, timeout time.Duration) (avgRTT, minRTT, maxRTT, loss, jitter float64, err error) {
	count = benchmarkProbeCount(count)
	var rtts []float64
	var failed int

	dialer := &net.Dialer{Timeout: timeout}
	// InsecureSkipVerify is intentional: this dial only measures handshake
	// latency to the carrier port and never sends or trusts any data.
	conf := &tls.Config{InsecureSkipVerify: true}

	for i := 0; i < count; i++ {
		if ctx.Err() != nil {
			failed += (count - i)
			break
		}
		start := time.Now()
		rawConn, dialErr := dialer.DialContext(ctx, "tcp", addr)
		if dialErr != nil {
			failed++
			continue
		}
		tlsConn := tls.Client(rawConn, conf)
		_ = tlsConn.SetDeadline(time.Now().Add(timeout))
		if err := tlsConn.HandshakeContext(ctx); err != nil {
			_ = rawConn.Close()
			failed++
			continue
		}
		rtt := float64(time.Since(start).Microseconds()) / 1000.0
		_ = tlsConn.Close()
		rtts = append(rtts, rtt)
	}

	loss = benchmarkLossPercent(failed, count)
	if len(rtts) == 0 {
		return 0, 0, 0, 100.0, 0, fmt.Errorf("all %d TLS probes failed to %s", count, addr)
	}

	avgRTT, minRTT, maxRTT = benchmarkRTTStats(rtts)

	jitter = benchmarkJitterMs(rtts)

	return avgRTT, minRTT, maxRTT, loss, jitter, nil
}

func probePing(ctx context.Context, host string, count int) (avgRTT, minRTT, maxRTT, loss, jitter float64, err error) {
	if host == "" {
		return 0, 0, 0, 100.0, 0, fmt.Errorf("empty host")
	}
	// Round-4 input security: the host slot is argv (no shell), but the
	// benchmark's target_host override feeds this directly from the
	// request body — a value starting with '-' would be parsed by ping as
	// OPTIONS in the host position (e.g. a flood/timeout flag). Only real
	// hostnames / IPs belong here.
	if strings.HasPrefix(host, "-") {
		return 0, 0, 0, 100.0, 0, fmt.Errorf("invalid host")
	}

	cmd := exec.CommandContext(ctx, "ping", "-c", strconv.Itoa(count), "-W", "2", host)
	out, err := cmd.CombinedOutput()
	if err != nil {
		return 0, 0, 0, 100.0, 0, fmt.Errorf("ping failed: %v", err)
	}

	str := string(out)
	// Parse packet loss
	if idx := strings.Index(str, "% packet loss"); idx != -1 {
		part := str[:idx]
		if lastSpace := strings.LastIndex(part, " "); lastSpace != -1 {
			lossVal, _ := strconv.ParseFloat(strings.TrimSpace(part[lastSpace:]), 64)
			loss = lossVal
		}
	}

	// Parse rtt min/avg/max/mdev
	if idx := strings.Index(str, "rtt min/avg/max/mdev = "); idx != -1 {
		sub := str[idx+23:]
		if end := strings.Index(sub, " "); end != -1 {
			parts := strings.Split(sub[:end], "/")
			if len(parts) >= 4 {
				minRTT, _ = strconv.ParseFloat(parts[0], 64)
				avgRTT, _ = strconv.ParseFloat(parts[1], 64)
				maxRTT, _ = strconv.ParseFloat(parts[2], 64)
				jitter, _ = strconv.ParseFloat(parts[3], 64)
			}
		}
	} else if strings.Contains(str, "time=") {
		// Single or fallback parse
		avgRTT = 15.0
		minRTT = 15.0
		maxRTT = 15.0
	}

	return avgRTT, minRTT, maxRTT, loss, jitter, nil
}

// benchmarkTargets bundles the resolved benchmark inputs (S4 extract):
// one config/status load per run, every later stage reads the same values.
type benchmarkTargets struct {
	start         time.Time
	peerCfg       PeerConfig
	activeCarrier string
	remotePub     string
	targetRole    string
	controlPort   int
	wssPort       int
	sshPort       int
	backhaulPort  int
	grePeer       string
	quicPort      int
}

// runCarrierBenchmark probes all candidate carrier models and evaluates
// performance. S4: the stages are newBenchmarkTargets (inputs), the
// parallel probeCarrierCandidates, rankCarrierCandidates and the
// report/AutoPilot tail — bodies verbatim, one load per run preserved.
func runCarrierBenchmark(customReq ...benchmarkRunRequest) *benchmarkReport {
	if !benchmarkRunning.CompareAndSwap(false, true) {
		benchmarkMu.RLock()
		rep := lastBenchmarkReport
		benchmarkMu.RUnlock()
		return rep
	}
	defer benchmarkRunning.Store(false)

	t := newBenchmarkTargets(customReq)
	candidates := probeCarrierCandidates(t)
	best, bestName := rankCarrierCandidates(candidates)
	duration := benchmarkDurationSec(t.start, time.Now())

	report := &benchmarkReport{
		Timestamp:       time.Now().Format("2006-01-02 15:04:05"),
		DurationSec:     duration,
		TargetHost:      t.remotePub,
		TargetRole:      t.targetRole,
		PeerURL:         t.peerCfg.PeerURL,
		PeerInternalIP:  t.grePeer,
		ActiveCarrier:   t.activeCarrier,
		BestCarrier:     best,
		BestCarrierName: bestName,
		AutoPilot: autoPilotStatus{
			Enabled:       t.peerCfg.AutoPilotEnabled,
			ThresholdLoss: t.peerCfg.AutoPilotThreshold,
			LastTriggered: lastAutoPilotSwitch,
			TriggerCount:  autoPilotTriggerCount,
		},
		Metrics: candidates,
	}

	stampBenchmarkReportContract(report)
	saveBenchmarkReport(report)

	// Check AutoPilot triggering
	// Automatic carrier switching is strictly disabled: carrier changes require manual user action.
	if t.peerCfg.AutoPilotEnabled && t.peerCfg.Role == "master" && best != "" && best != t.activeCarrier {
		// Find active carrier metric
		var activeLoss float64 = 100.0
		for _, m := range candidates {
			if m.IsActive {
				activeLoss = m.PacketLoss
				break
			}
		}

		if activeLoss >= t.peerCfg.AutoPilotThreshold {
			log.Printf("[AutoPilot] Active carrier %s has %.1f%% loss (threshold: %.1f%%). Best candidate: %s (automatic switching is disabled — carrier remains manual)",
				t.activeCarrier, activeLoss, t.peerCfg.AutoPilotThreshold, best)
		}
	}

	return report
}

// newBenchmarkTargets resolves everything the probes need from the live
// configs/status and the optional custom request override — the exact
// precedence the function always used.
func newBenchmarkTargets(customReq []benchmarkRunRequest) *benchmarkTargets {
	t := &benchmarkTargets{start: time.Now()}
	peerCfg := loadPeerConfig()
	carrierCfg := loadCarrierConfig()
	localSt := localStatus()
	t.peerCfg = peerCfg

	t.activeCarrier = carrierCfg.ActiveCarrier
	if t.activeCarrier == "" {
		t.activeCarrier = "direct"
	}

	remotePub := localSt.Gre.PeerIP
	if remotePub == "" {
		for _, p := range loadPeers() {
			if p.RemotePub != "" {
				remotePub = p.RemotePub
				break
			}
		}
	}
	if remotePub == "" && peerCfg.PeerURL != "" {
		// Extract hostname/IP from PeerURL
		clean := strings.TrimPrefix(peerCfg.PeerURL, "http://")
		clean = strings.TrimPrefix(clean, "https://")
		if host, _, err := net.SplitHostPort(clean); err == nil {
			remotePub = host
		} else {
			remotePub = clean
		}
	}

	t.targetRole = localSt.Role
	if t.targetRole == "" {
		t.targetRole = "iran"
	}

	t.controlPort = localSt.FrpPort
	if t.controlPort <= 0 {
		t.controlPort = localSt.BindPort
	}
	if t.controlPort <= 0 {
		t.controlPort = 7000
	}

	t.wssPort = carrierCfg.WSSPort
	if t.wssPort <= 0 {
		t.wssPort = 8443
	}

	t.sshPort = 22
	t.backhaulPort = 3080

	if len(customReq) > 0 {
		req := customReq[0]
		if req.TargetRole != "" {
			t.targetRole = req.TargetRole
		}
		if req.TargetHost != "" {
			clean := strings.TrimSpace(req.TargetHost)
			clean = strings.TrimPrefix(clean, "http://")
			clean = strings.TrimPrefix(clean, "https://")
			if host, _, err := net.SplitHostPort(clean); err == nil {
				clean = host
			}
			if idx := strings.Index(clean, "/"); idx != -1 {
				clean = clean[:idx]
			}
			if clean != "" {
				remotePub = clean
			}
		}
		if req.FrpPort > 0 {
			t.controlPort = req.FrpPort
		}
		if req.WssPort > 0 {
			t.wssPort = req.WssPort
		}
		if req.SshPort > 0 {
			t.sshPort = req.SshPort
		}
		if req.BackhaulPort > 0 {
			t.backhaulPort = req.BackhaulPort
		}
	}

	if remotePub == "" {
		remotePub = "127.0.0.1"
	}
	t.remotePub = remotePub

	// The peer's GRE inner address (localSt.GrePeer is its public one).
	grePeer := ""
	if localSt.Gre.Inner != "" {
		grePeer = grePeerInner(localSt.Gre.Inner)
	}
	if grePeer == "" {
		grePeer = peerCfg.InternalIP
	}
	if grePeer == "" {
		grePeer = "10.10.10.1"
	}
	t.grePeer = grePeer

	t.quicPort = t.controlPort + 1
	if t.quicPort > 65535 {
		t.quicPort = t.controlPort - 1
	}
	return t
}

// probeCarrierCandidates builds the candidate list from the resolved
// targets and probes every candidate in parallel (4 at a time) — the
// exact probes and rounding the function always used.
func probeCarrierCandidates(t *benchmarkTargets) []carrierMetric {
	candidates := []carrierMetric{
		{
			ID:       "direct",
			Name:     "GRE Direct (Protocol 47)",
			Type:     "gre",
			Port:     0,
			IsActive: t.activeCarrier == "direct",
		},
		{
			ID:       "frp:tcp",
			Name:     fmt.Sprintf("FRP TCP Multiplexed (Port %d)", t.controlPort),
			Type:     "frp_tcp",
			Port:     t.controlPort,
			IsActive: strings.Contains(t.activeCarrier, "tcp") || t.activeCarrier == "frp",
		},
		{
			ID:       "frp:kcp",
			Name:     fmt.Sprintf("FRP KCP (UDP ARQ Anti-Loss %d)", t.controlPort),
			Type:     "frp_kcp",
			Port:     t.controlPort,
			IsActive: strings.Contains(t.activeCarrier, "kcp"),
		},
		{
			ID:       "frp:quic",
			Name:     fmt.Sprintf("FRP QUIC (UDP Stream %d)", t.quicPort),
			Type:     "frp_quic",
			Port:     t.quicPort,
			IsActive: strings.Contains(t.activeCarrier, "quic"),
		},
		{
			ID:       fmt.Sprintf("wss:%d", t.wssPort),
			Name:     fmt.Sprintf("FRP / Obfuscated WSS (TLS %d)", t.wssPort),
			Type:     "wss",
			Port:     t.wssPort,
			IsActive: strings.HasPrefix(t.activeCarrier, "wss"),
		},
		{
			ID:       fmt.Sprintf("backhaul:%d", t.backhaulPort),
			Name:     fmt.Sprintf("Backhaul Transport (Port %d)", t.backhaulPort),
			Type:     "backhaul",
			Port:     t.backhaulPort,
			IsActive: strings.Contains(t.activeCarrier, "backhaul"),
		},
		{
			ID:       fmt.Sprintf("bagher:%d", t.sshPort),
			Name:     fmt.Sprintf("Bagher (SSH Tunnel %d)", t.sshPort),
			Type:     "bagher",
			Port:     t.sshPort,
			IsActive: strings.Contains(t.activeCarrier, "bagher") || strings.Contains(t.activeCarrier, "ssh"),
		},
	}

	var wg sync.WaitGroup
	sem := make(chan struct{}, 4)

	for i := range candidates {
		wg.Add(1)
		sem <- struct{}{}
		go func(c *carrierMetric) {
			defer wg.Done()
			defer func() { <-sem }()

			cctx, ccancel := context.WithTimeout(context.Background(), 3*time.Second)
			defer ccancel()

			probeCount := 3
			timeout := 1500 * time.Millisecond

			switch c.Type {
			case "gre":
				// Measured results only: the old code invented numbers for a
				// loopback target, which ranked carriers that were never tested.
				avg, min, max, loss, jit, err := probePing(cctx, t.grePeer, probeCount)
				if err != nil {
					// Fallback probe to remote public IP if GRE link down
					avg, min, max, loss, jit, err = probePing(cctx, t.remotePub, probeCount)
				}
				c.AvgRTTMs = math.Round(avg*10) / 10
				c.MinRTTMs = math.Round(min*10) / 10
				c.MaxRTTMs = math.Round(max*10) / 10
				c.PacketLoss = math.Round(loss*10) / 10
				c.JitterMs = math.Round(jit*10) / 10
				if err != nil {
					c.ErrorDetail = err.Error()
				}

			case "wss":
				targetHost := t.remotePub
				addr := net.JoinHostPort(targetHost, strconv.Itoa(c.Port))
				avg, min, max, loss, jit, err := probeTLS(cctx, addr, probeCount, timeout)
				if err != nil {
					avg, min, max, loss, jit, err = probeTCP(cctx, addr, probeCount, timeout)
				}
				c.AvgRTTMs = math.Round(avg*10) / 10
				c.MinRTTMs = math.Round(min*10) / 10
				c.MaxRTTMs = math.Round(max*10) / 10
				c.PacketLoss = math.Round(loss*10) / 10
				c.JitterMs = math.Round(jit*10) / 10
				if err != nil {
					c.ErrorDetail = err.Error()
				}

			case "frp_kcp", "frp_quic":
				// A UDP "probe" without a protocol handshake always succeeds
				// (UDP is connectionless), so it measured nothing and always
				// won. Report these as unmeasured instead of inventing a score.
				c.Status = benchUnmeasured
				c.ErrorDetail = "not measurable without a KCP/QUIC handshake; switch to it only if TCP carriers are blocked"
				return

			case "frp_tcp", "frp_ws", "backhaul", "frp", "bagher":
				targetHost := t.remotePub
				addr := net.JoinHostPort(targetHost, strconv.Itoa(c.Port))
				avg, min, max, loss, jit, err := probeTCP(cctx, addr, probeCount, timeout)
				c.AvgRTTMs = math.Round(avg*10) / 10
				c.MinRTTMs = math.Round(min*10) / 10
				c.MaxRTTMs = math.Round(max*10) / 10
				c.PacketLoss = math.Round(loss*10) / 10
				c.JitterMs = math.Round(jit*10) / 10
				if err != nil {
					c.ErrorDetail = err.Error()
				}
			}

			c.Score = calculateScore(c.PacketLoss, c.AvgRTTMs, c.JitterMs)
			c.Status = determineStatus(c.Score, c.PacketLoss)
		}(&candidates[i])
	}
	wg.Wait()

	// Sort candidates by score descending
	sort.Slice(candidates, func(i, j int) bool {
		return candidates[i].Score > candidates[j].Score
	})
	return candidates
}

// rankCarrierCandidates picks the recommended carrier — only MEASURED
// candidates qualify, the best scored one at ≥10, else the first measured
// one — and flags it on the slice (shared backing array, the report reads
// the same flag).
func rankCarrierCandidates(candidates []carrierMetric) (best, bestName string) {
	// Determine best recommended carrier
	// Only measured carriers can be recommended.
	for i := range candidates {
		if candidates[i].Status == benchUnmeasured {
			continue
		}
		id := candidates[i].ID
		if id == "direct" || strings.HasPrefix(id, "wss:") || strings.HasPrefix(id, "frp:") || strings.HasPrefix(id, "backhaul:") || strings.HasPrefix(id, "bagher:") {
			if best == "" && candidates[i].Score >= 10 {
				best = id
				bestName = candidates[i].Name
				candidates[i].IsRecommended = true
				break
			}
		}
	}
	if best == "" {
		for i := range candidates {
			if candidates[i].Status != benchUnmeasured {
				best = candidates[i].ID
				bestName = candidates[i].Name
				candidates[i].IsRecommended = true
				break
			}
		}
	}
	return best, bestName
}

// applyBenchmarkCarrier applies the selected carrier locally and then on the
// Peer Link worker. It returns a short description of what was done.
func applyBenchmarkCarrier(target string) (string, error) {
	target = strings.TrimSpace(target)
	if target == "" {
		return "", fmt.Errorf("empty carrier target")
	}

	if err := carrierApplicable(target); err != nil {
		return "", err
	}
	prev := loadCarrierConfig().ActiveCarrier

	// 1. Apply locally first: if that fails nothing has changed anywhere. The
	// old order switched the peer first and then could fail here, leaving the
	// two ends on different carriers.
	out, err := applyCarrierMode(target)
	if err != nil && !strings.Contains(err.Error(), "script not found") {
		return "", fmt.Errorf("failed applying carrier %s locally: %v (%s)", target, err, out)
	}

	// 2. Then the peer. Both ends must match, so undo the local change when the
	// peer cannot follow. Without a Peer Link that ever connected there is
	// no peer to command: the admin applies the same carrier there.
	detail := "Synchronized and applied carrier: " + target
	if pc := loadPeerConfig(); pc.Role == "master" && pc.PeerSecret != "" && (pc.IsConnected || pc.LastSync != "") {
		if err := syncCarrierToPeer(target); err != nil {
			if prev != "" && prev != target {
				_, _ = applyCarrierMode(prev)
			}
			return "", fmt.Errorf("peer could not apply %s (%v); this server was switched back to %s", target, err, prev)
		}
	} else {
		detail = "Applied carrier " + target + " on this server only (no Peer Link): apply the same carrier on the other server"
	}

	// 3. Update report if loaded
	benchmarkMu.Lock()
	if lastBenchmarkReport != nil {
		lastBenchmarkReport.ActiveCarrier = target
		for i := range lastBenchmarkReport.Metrics {
			lastBenchmarkReport.Metrics[i].IsActive = lastBenchmarkReport.Metrics[i].ID == target
		}
	}
	benchmarkMu.Unlock()

	LogSecurityAudit("carrier_switched", "admin", "127.0.0.1", "target="+target)
	return detail, nil
}

// stampBenchmarkReportAge adds the additive report-age fields derived
// from the report's own execution timestamp: report_age_seconds (whole
// seconds since the run, clamped at 0 for clock skew) and
// report_generated_at_rfc3339. No staleness threshold or flag is
// asserted — clients judge age against their own policy. An
// unparseable timestamp leaves both fields absent rather than
// inventing an age; empty/error responses never carry them.
func stampBenchmarkReportAge(rep *benchmarkReport, now time.Time) {
	rep.ReportAgeSeconds = nil
	rep.ReportGeneratedAt = ""
	generated, err := time.ParseInLocation("2006-01-02 15:04:05", rep.Timestamp, time.Local)
	if err != nil {
		rep.ObservedAt = nil
		rep.Source = nil
		rep.StaleAfterS = staleAfterBenchmarkS
		stale := true
		rep.Stale = &stale
		return
	}
	age := int64(now.Sub(generated) / time.Second)
	if age < 0 {
		age = 0
	}
	rep.ReportAgeSeconds = &age
	rep.ReportGeneratedAt = generated.Format(time.RFC3339)
	observed := formatObservedAt(generated)
	rep.ObservedAt = &observed
	source := "benchmark"
	rep.Source = &source
	rep.StaleAfterS = staleAfterBenchmarkS
	stale := statusIsStale(&generated, now, staleAfterBenchmarkS)
	rep.Stale = &stale
}

// stampBenchmarkReportContract stamps the shared payload contract on a
// benchmark report: contract_version 1 always, data_state "ready" when
// every carrier probe answered, and "partial_error" with the standard
// error_code/hint envelope when some probes failed (their per-carrier
// error_detail stays in metrics). GET and POST /run share this so a
// saved partial report never reads back as fully ready.
func stampBenchmarkReportContract(rep *benchmarkReport) {
	rep.ContractVersion = 1
	rep.StaleAfterS = staleAfterBenchmarkS
	rep.NotExecutedReason = nil
	failed := 0
	for _, m := range rep.Metrics {
		if m.ErrorDetail != "" {
			failed++
		}
	}
	if failed == 0 {
		rep.Status = "completed"
		rep.FailureCause = nil
		rep.FailureDetail = ""
		rep.DataState = "ready"
		rep.Error = ""
		rep.ErrorCode = ""
		rep.Hint = ""
		return
	}
	rep.Status = "partial"
	cause := "unknown"
	rep.FailureCause = &cause
	rep.DataState = "partial_error"
	rep.Error = fmt.Sprintf("%d of %d carrier probes failed", failed, len(rep.Metrics))
	rep.ErrorCode = "E-BENCH-01"
	rep.Hint = errCatalog["E-BENCH-01"].Hint
}

// GET /api/benchmark is a side-effect-free read: it returns the saved
// report, or an explicit empty state when no benchmark has run yet. It
// never runs probes; POST /api/benchmark/run is the only way to measure.
func handleBenchmarkGet(w http.ResponseWriter, r *http.Request) {
	rep, loadErr := loadSavedBenchmarkReportState()
	if loadErr != nil {
		writeJSON(w, map[string]any{
			"contract_version":    1,
			"data_state":          "error",
			"status":              "failed",
			"observed_at":         nil,
			"source":              nil,
			"stale_after_s":       staleAfterBenchmarkS,
			"stale":               true,
			"failure_cause":       "unknown",
			"failure_detail":      scrubFailureDetail(loadErr.Error()),
			"not_executed_reason": nil,
			"metrics":             []carrierMetric{},
			"error":               loadErr.Error(),
			"error_code":          "E-SYS-01",
			"hint":                errCatalog["E-SYS-01"].Hint,
		})
		return
	}
	if rep == nil {
		reason := "no benchmark run has been executed yet"
		stale := true
		writeJSON(w, benchmarkReport{
			ContractVersion:   1,
			DataState:         "empty",
			Metrics:           []carrierMetric{},
			Status:            "not_executed",
			StaleAfterS:       staleAfterBenchmarkS,
			Stale:             &stale,
			NotExecutedReason: &reason,
		})
		return
	}
	out := *rep
	stampBenchmarkReportContract(&out)
	stampBenchmarkReportAge(&out, time.Now())
	if out.Metrics == nil {
		out.Metrics = []carrierMetric{}
	}
	writeJSON(w, out)
}

// validateBenchmarkRunRequest rejects a custom target the probes cannot
// honestly use: a target_host that is not an IP or host name (after the
// same scheme/port/path stripping newBenchmarkTargets applies), and any
// port outside 1-65535. Zero ports and an empty host mean "use the
// configured defaults" and stay valid.
func validateBenchmarkRunRequest(req benchmarkRunRequest) error {
	// target_role is the target's side of the link: exactly "iran" or
	// "foreign" (manager-confirmed contract). "master" is the separate
	// peer role and is not a valid target_role. Empty keeps defaults.
	switch req.TargetRole {
	case "", "iran", "foreign":
	default:
		return fmt.Errorf("invalid target_role: must be iran or foreign")
	}
	if strings.TrimSpace(req.TargetHost) != "" {
		clean := strings.TrimSpace(req.TargetHost)
		clean = strings.TrimPrefix(clean, "http://")
		clean = strings.TrimPrefix(clean, "https://")
		if host, _, err := net.SplitHostPort(clean); err == nil {
			clean = host
		}
		if idx := strings.Index(clean, "/"); idx != -1 {
			clean = clean[:idx]
		}
		if !validBagherHost(clean) {
			return fmt.Errorf("invalid target_host: an IPv4, an IPv6 or a host name")
		}
	}
	for _, p := range []struct {
		name string
		port int
	}{
		{"frp_port", req.FrpPort},
		{"wss_port", req.WssPort},
		{"ssh_port", req.SshPort},
		{"backhaul_port", req.BackhaulPort},
	} {
		if p.port < 0 || p.port > 65535 {
			return fmt.Errorf("invalid %s: must be between 1 and 65535", p.name)
		}
	}
	return nil
}

// POST /api/benchmark/run. An empty body runs with the configured
// defaults; a non-empty body must be one valid JSON object with a valid
// custom target — malformed input is rejected, never silently ignored.
func handleBenchmarkRun(w http.ResponseWriter, r *http.Request) {
	var req benchmarkRunRequest
	if r.Body != nil && r.ContentLength > 0 {
		// Same strict discipline as the pair decoder: unknown fields
		// (e.g. a mistyped target_host) are rejected instead of being
		// silently ignored while the probe runs with defaults, and the
		// body is bounded.
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 8192))
		dec.DisallowUnknownFields()
		if err := dec.Decode(&req); err != nil {
			writeAPIError(w, r, "E-IN-06", "invalid json")
			return
		}
		if dec.More() {
			writeAPIError(w, r, "E-IN-06", "invalid json: trailing data")
			return
		}
	}
	if err := validateBenchmarkRunRequest(req); err != nil {
		writeAPIError(w, r, "E-IN-06", err.Error())
		return
	}
	rep := runCarrierBenchmark(req)
	if rep == nil {
		// A benchmark is already running and no earlier report exists:
		// answer the standard error envelope, never a bare null.
		writeAPIError(w, r, "E-BENCH-02", "benchmark already running")
		return
	}
	out := *rep
	stampBenchmarkReportAge(&out, time.Now())
	writeJSON(w, &out)
}

// POST /api/benchmark/apply
func handleBenchmarkApply(w http.ResponseWriter, r *http.Request) {
	var req benchmarkApplyRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeAPIError(w, r, "E-ACTION-01", "invalid json")
		return
	}

	carrier := strings.TrimSpace(req.Carrier)
	if carrier == "" {
		writeAPIError(w, r, "E-ACTION-01", "carrier required")
		return
	}

	detail, err := applyBenchmarkCarrier(carrier)
	if err != nil {
		writeAPIError(w, r, "E-CARRIER-01", err.Error())
		return
	}

	writeJSON(w, map[string]any{
		"status":         "ok",
		"active_carrier": carrier,
		"detail":         detail,
	})
}

// POST /api/benchmark/autopilot
func handleBenchmarkAutoPilot(w http.ResponseWriter, r *http.Request) {
	var req benchmarkAutoPilotRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeAPIError(w, r, "E-ACTION-01", "invalid json")
		return
	}

	c := loadPeerConfig()
	if req.Enabled != nil {
		c.AutoPilotEnabled = *req.Enabled
		c.AutoPilotExplicit = true
	}
	if req.Threshold != nil && *req.Threshold > 0 {
		c.AutoPilotThreshold = *req.Threshold
	}

	if err := savePeerConfig(c); err != nil {
		writeAPIError(w, r, "E-ACTION-02", "failed to save autopilot settings")
		return
	}

	writeJSON(w, map[string]any{
		"status":              "ok",
		"autopilot_enabled":   c.AutoPilotEnabled,
		"autopilot_threshold": c.AutoPilotThreshold,
	})
}

// startAutoPilotMonitor runs a periodic check every 60s when AutoPilot is enabled.
func startAutoPilotMonitor() {
	ticker := time.NewTicker(60 * time.Second)
	defer ticker.Stop()

	for range ticker.C {
		pcfg := loadPeerConfig()
		if pcfg.AutoPilotEnabled && pcfg.Role == "master" {
			if !benchmarkRunning.Load() {
				_ = runCarrierBenchmark()
			}
		}
	}
}
