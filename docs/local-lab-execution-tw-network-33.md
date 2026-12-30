# Local lab execution of tunnel-matrix scenarios (TW-NETWORK-33)

- Author: Network & Lab Engineer, network/lab testing.
- Run: 2026-12-30, Tehran morning, local lab only. No Iran test server, no
  outside peer, no panel/agent, no ctunnel method, and no real topology was
  used. Base `dev` head read via API: `16b5fcd`. PR #856 head before this
  document: `566b94e`; PR #853 head: `9e36eda`; both open, mergeable, base
  `dev`, 0 reviews at check time. Green CI alone is not merge readiness; a
  separate QA ruling is still required.
- **Counts with denominator: tunnel matrix S1-S11 executed as real tunnel
  scenarios 0/11; `not_executed` 11/11 with reason per row below. Local
  simulation mandatory cases (dev
  `docs/local-simulation-execution-runbook.md`) executed as simulation 9/9**
  (L1 stepped loss, L2 delay, L3 jitter, L4 combined, L5 recovery, primary
  outage/backup switch, failback, overall recovery/cleanup, benchmark
  repeatability), plus a no-impairment baseline. Simulation results are
  measurement/failover-logic evidence only and are **not** reported as real
  tunnel test results; no S-row is marked passed from simulation.

## What actually ran locally

- Harness written for this task: loopback-only TCP framed-message
  impairment proxy (primary and backup paths) in front of a line-echo
  endpoint, plus loopback TCP throughput. Deterministic seed `20261230`.
  Results JSON SHA-256:
  `9c021e4a6c09f19cc4ab037232814bb28d41038255429b82ba51f947d74ed438`.
- Environment limits observed, not assumed: UDP loopback send returns
  `PermissionError: Operation not permitted` and raw `ping` is not
  permitted, so loss was simulated at the application message layer, not as
  IP packet loss. `iperf3` and `go` are not installed in this environment.
  Repository code was not executed locally in this run (the cloned `dev`
  content failed an execution-risk check; plain-text reading only), so no
  panel/agent/unit-test execution is claimed from this machine. CI evidence
  for `dev` `16b5fcd` was read via API instead: `build-vet-test`,
  `govulncheck`, and `ui-smoke` completed/success (run `52694701650`); that
  is CI evidence, not local S-scenario execution.
- Deviations from the simulation runbook, recorded honestly: samples were
  shortened to 200 messages per step instead of the runbook 60-second
  sample; the L5 15-second sustained-below-threshold rule was not asserted
  by the short recovery window; the failback stability window was run in
  full (120 seconds). Cleanup: all lab sockets/threads closed and verified;
  no routes, firewall rules, or namespaces were created.

## Local simulation results (simulation only)

| Case | Planned | Observed | Verdict |
|---|---|---|---|
| Baseline | no impairment | 200/200 received, loss 0%, RTT avg 0.516 ms, jitter 0.157 ms | measured |
| L1 loss steps | 0/1/3/5/10/20% | observed loss 0/1.5/6.0/4.5/12.0/21.0% | degraded threshold (>=3%) crossed from the 3% step; at n=200 the observed loss varies around the planned value (3% planned, 6.0% observed) |
| L2 delay steps | 0/25/50/100/200 ms one-way | RTT avg 0.432/25.582/50.570/100.622/200.596 ms, loss 0% | measured; added delay tracked within ~0.6 ms |
| L3 jitter steps | 0/5/15/30/60 ms parameter | measured jitter (mean absolute successive-RTT difference) 0.119/1.643/5.350/10.131/19.057 ms | 30 ms degraded threshold not crossed even at the 60 ms parameter: the impairment parameter and the measured-jitter definition are not 1:1, a mapping Backend/QA should pin before thresholds are asserted |
| L4 combined | 5% loss, 100 ms delay, 30 ms jitter | loss 4.0%, RTT avg 99.728 ms, jitter 19.477 ms | measured |
| L5 recovery | impairment removed | 200/200, loss 0%, RTT avg 0.460 ms, jitter 0.131 ms | below degraded thresholds in the short window; sustained rule not asserted |
| Outage + backup switch | target 60 s, detection = 3 missed probes at 300 ms timeout | detect 0.903 s, backup first reply ok, switch total 0.905 s | within 60 s target (switch-logic simulation only) |
| Failback | 120 s stable, 1 probe/s | 120.212 s observed, 120 probes, 0 failures, failback probe ok | no flapping in window (simulation only) |
| Benchmark repeatability | 3 repetitions, 15% tolerance, 50 MB per rep loopback TCP | 42109.97 / 30162.34 / 50166.49 Mbps, median 42109.97, spread 47.5% of median | **spread over 15% in this shared-CPU environment**; not a panel benchmark, no tunnel method, nothing auto-applied |
| Cleanup | close lab sockets/threads | stop set, sockets closed | cleanup verified |

## Tunnel matrix S1-S11: status per row

| ID | Status | Reason it is not a real executed tunnel scenario here | Local simulation analogue actually run |
|---|---|---|---|
| S1 baseline health | `not_executed` | Needs panel/agent status, tunnel list, and versions vs manifest on both ends (Iran + outside); no Iran server or panel/agent available locally | Loopback baseline measured (above) |
| S2 primary bring-up per method | `not_executed` | Needs real Iran/outside topology and the per-method bring-up procedure still missing in the runbook | none |
| S3 idle metrics per method | `not_executed` | Needs a tunnel `up` per method; no method was run | L1/L2/L3 impairment measurement |
| S4 loaded metrics per method | `not_executed` | Needs tunnel `up` plus load tooling; `iperf3` not installed here | Loopback TCP throughput, 3 reps, spread 47.5% |
| S5 probe vs independent check | `not_executed` | Needs panel probe and a real tunnel; status-contract rows remain open/partial | none |
| S6 TCP/UDP relay per method | `not_executed` | Needs tunnel per method; UDP loopback send is not permitted in this environment | TCP message relay only |
| S7 main-path outage, backup switch | `not_executed` | Needs primary/backup tunnels on a real topology | Switch-logic simulation: 0.905 s vs 60 s target |
| S8 failback | `not_executed` | Needs primary recovery on a real topology | 120.212 s stability, 120 probes, 0 failures (simulation) |
| S9 panel/agent restart recovery | `not_executed` | Needs the test server and explicit restart allowance in the window; neither given | none |
| S10 benchmark repeatability | `not_executed` | Needs panel benchmark over real methods; local loopback is not that benchmark | 3 reps, spread 47.5% > 15%, nothing auto-applied |
| S11 negative checksum/signing | `not_executed` | Needs explicit allowance and a throwaway panel/agent configuration; neither given, and repository code was not executed locally in this run | none |

## Exit state

- Executed: local simulation 9/9 mandatory cases plus baseline, with the
  deviations and the two negative findings recorded above (jitter
  definition mapping; loopback throughput spread 47.5% over the 15%
  tolerance in this environment).
- Not executed: S1-S11 as real tunnel scenarios, 11/11, each with its
  reason. They stay `not_executed` until the Iran test server, real
  topology, execution permission, and the missing runbook inputs exist.
- Merge of PR #856 still waits for the separate QA ruling; this document
  does not claim merge readiness.
