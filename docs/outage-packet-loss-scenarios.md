# Outage and packet-loss scenarios — tunnel and benchmark phase preparation

- Owner: network testing / lab (Quantum Network Lab), with the tunnel-cores specialist.
- Status: preparation document. **No server test was executed for this document.** Every scenario below is `not_executed` until it actually runs and its result is recorded.
- Builds on: `docs/ctunnel-test-matrix-and-lab-plan.md`, `docs/network-lab-status-data-contract.md`.
- Scope: ctunnel core only, Iran ↔ abroad topologies, primary + backup tunnels, benchmark validation. Benchmark only recommends; applying a winner requires employer approval.

## 1. Evidence checked while preparing this document

Read-only inspection on `dev` (no execution):

- quantum-agent `internal/agent/ctunnel_driver_test.go` (999 lines): parameter validation, env rendering, forward-rule args, kernel-direct and L4 start, all-methods coverage, wire-bytes protocol filter, version reporting, reload/forward address, probe-through, TCP/UDP relay.
- quantum-agent `internal/agent/ctunnel_integration_test.go` (1029 lines): integration, relay leg, kernel legs.
- quantum-agent `internal/agent/ctunnel_ensure_test.go`: engine install, failure without a signing key.
- quantum-agent `internal/agent/balancer_lab_integration_test.go`: UDP failover lab. `firewall_lab_test.go`: iptables lifecycle, listener conflicts, nft reads, ufw detection.
- quantum-agent `perf_test.go` / `perf_tcpmux_test.go`: perf config/pool behaviour — not tunnel throughput benchmarking.
- quantum-panel `internal/panel/benchmark_test.go`: scoring, execution/endpoints, seven protocols + custom target, pair-clear safety. `ctunnel_ui_test.go` is UI-facing only.
- quantum-lab (branch `phase1/lab`): failtests, phase3 failover/panel-death, overhead and smoke scripts/results — phase/FRP oriented, no ctunnel-named scenario.

Gap this document closes: there is automated driver/integration coverage and lab material, but no named ctunnel outage/packet-loss scenario set with preconditions, steps, measurements, acceptance criteria, and a result record. That is what §3–§5 define.

## 2. Common rules for every scenario

1. Pin versions/commits of panel, agent, and ctunnel core; record them in the result.
2. Read the method list from `ctunnel/MANIFEST.json` in quantum-cores at run time; never hard-code a stale method list.
3. Each measurement: at least 3 repetitions, report median and spread, both directions (Iran→abroad, abroad→Iran).
4. Record status transitions using the phase-one contract enums (`up`, `degraded`, `failover`, `down`, `recovering`, `unknown`) with `observed_at` and `failure_cause`.
5. A scenario that did not run is recorded `not_executed` with a reason. It is never reported as passed.
6. No secrets, tokens, private keys, or credential-bearing URLs in logs, screenshots, or result files.
7. Expensive Iran/abroad servers are requested only after the readiness checklist in §6 passes; simulate first on a cheap/container setup.

## 3. Outage scenarios

### O1 — Primary link cut
- Preconditions: topology up on primary ctunnel method M, backup tunnel configured, traffic generator running.
- Steps: cut the primary path (firewall drop / link down) without touching processes; observe; restore path.
- Measure: detection time, failover time to backup, packet loss during switch, session survival count, recovery time after restore, status sequence.
- Accept: automatic failover without manual action; status shows `down`/`failover` with `failure_cause=link_down`; no flapping after restore.

### O2 — ctunnel process killed (one side, then both sides)
- Steps: kill the ctunnel process on the Iran side; repeat on the abroad side; repeat both.
- Measure: detection time, restart/recovery time, sessions lost, cause recorded as `process_died`.
- Accept: service recovers automatically or fails with a recorded cause; recovery time recorded per side.

### O3 — Panel death / agent death
- Steps: stop the panel while tunnels are up; separately stop an agent; restart each.
- Measure: whether tunnels keep passing traffic, status freshness (`stale` → `unknown`), time to full status after restart.
- Accept: behaviour matches the contract; stale data is visibly stale, never presented as current.

### O4 — Backup failover and failback
- Steps: force primary failure (O1), let backup carry traffic for a fixed window, restore primary.
- Measure: switch time, loss during both switches, throughput on backup vs primary, failback time, oscillation count.
- Accept: exactly one switch each way; backup throughput and loss reported, not assumed equal to primary.

### O5 — Server reboot recovery
- Steps: reboot one side; then the other.
- Measure: time from boot to tunnel `up`, manual steps required (target: none), status sequence.
- Accept: automatic recovery or a recorded cause for every manual step.

### O6 — Method unsupported / config invalid
- Steps: configure a method the platform cannot run; separately an invalid parameter set.
- Measure: error surface in panel/agent, `failure_cause` (`method_unsupported` / `config_invalid`), no partial tunnel left running.
- Accept: clean failure, no zombie process, cause visible in UI data.

## 4. Packet-loss and impairment scenarios

Impairment is applied on the simulated link first (e.g. tc/netem-style delay/loss/jitter), then confirmed on real servers only for scenarios that passed simulation.

### L1 — Loss steps 1% / 5% / 10%
- Per ctunnel method and direction: download/upload Mbps, RTT avg/min/max, jitter idle and under load, measured loss vs injected loss.
- Accept: measured loss within tolerance of injected loss; `degraded` status at the agreed threshold with `packet_loss_breach`; breaking point per method identified.

### L2 — Added delay steps
- Added one-way delay steps agreed with the manager; measure RTT error vs applied delay, throughput change per method.
- Accept: RTT tracks applied delay; method ranking under delay reported separately from the no-impairment ranking.

### L3 — Jitter injection, idle vs under load
- Measure jitter idle and under saturating load, with and without injected jitter.
- Accept: idle and under-load jitter reported separately; breach cause `jitter_breach` when threshold crossed.

### L4 — Loss + delay combined (bad-path profile)
- One combined profile representing a poor Iran↔abroad path; full metric set per method.
- Accept: complete per-method table; benchmark recommendation compared against independent measurement (see §5).

### L5 — Burst loss / short outages
- Repeated short cuts (e.g. 1 s, 5 s, 30 s) at fixed intervals.
- Measure: session survival, recovery time per cut, status flapping count.
- Accept: no permanent failure from short cuts; flapping bounded and reported.

## 5. Benchmark validation protocol

1. Run the panel benchmark for all ctunnel methods on the pinned topology.
2. Independently measure the same methods (e.g. iperf3 for throughput, counted ping for RTT/jitter/loss) in the same window.
3. Compare per method: download/upload, RTT, jitter idle/under load, loss, recovery time, CPU/RAM.
4. A difference over 15% on throughput, or a different recommended winner, requires a written explanation with data before any recommendation is trusted.
5. The benchmark output is a recommendation only. Applying the winner requires employer approval.
6. Result record per run: run id, timestamps, versions/commits, topology labels, per-method metrics with repetitions, `not_executed` methods with reasons, failure causes, and the comparison table.

## 6. Readiness checklist before requesting test servers

- [ ] Pinned versions/commits for panel, agent, ctunnel core.
- [ ] Local/container install test done.
- [ ] Scenario scripts, log collection, and cleanup prepared and reviewed; nothing executed from the laptop archive.
- [ ] Scenarios selected for the server window, in priority order O1, O2, O4, L1, L4 first.
- [ ] Simulation pass for every selected scenario, or a recorded reason it cannot be simulated.
- [ ] Acceptance criteria agreed per scenario.
- [ ] People and time window confirmed; stop/rollback and cleanup procedure written.
- [ ] Result template (§5 item 6) ready before the window starts.

## 7. Result record template

```text
scenario_id: O1 | O2 | O3 | O4 | O5 | O6 | L1 | L2 | L3 | L4 | L5
status: passed | failed | not_executed (+ reason)
method_id / direction / repetitions:
versions: panel=<commit> agent=<commit> ctunnel=<version>
metrics: download_mbps, upload_mbps, rtt_ms{avg,min,max},
         jitter_ms{idle,under_load}, packet_loss_pct{idle,under_load},
         detection_time_s, failover_time_s, recovery_time_s, cpu_pct, ram_mb
status_sequence: [(observed_at, status, failure_cause), ...]
notes: (scrubbed; no secrets)
```

## 8. Open questions for the senior manager

1. Degraded thresholds for loss/jitter/RTT: global or per method?
2. Delay/loss step values for L1/L2 and the L4 bad-path profile.
3. Session-survival expectation during failover: hard requirement or best effort?
4. Which scenarios are mandatory before the first real-server window?
