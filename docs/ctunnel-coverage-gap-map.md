# ctunnel and agent test coverage gap map

- Author: Quantum Network Lab, network testing / lab.
- Status: **read-only mapping. No installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Evidence basis: repository mapping on 2026-12-26 and deep read on 2026-12-27; filenames must be rechecked on current `dev` before execution because later merges may have renamed files.

## Existing coverage found

| Area | Evidence | What it covers |
|---|---|---|
| ctunnel driver | `quantum-agent/internal/agent/ctunnel_driver_test.go` | Parameter validation, env rendering, forward-rule args, kernel-direct and L4 start, all-methods coverage, wire-bytes protocol filter, version reporting, reload/forward address, probe-through, TCP/UDP relay |
| ctunnel integration | `quantum-agent/internal/agent/ctunnel_integration_test.go` | Integration, relay-leg, and kernel-leg tests |
| ctunnel ensure | `quantum-agent/internal/agent/ctunnel_ensure_test.go` | Engine installation and failure without a signing key |
| Balancer lab | `quantum-agent/internal/agent/balancer_lab_integration_test.go` | UDP failover lab |
| Firewall lab | `quantum-agent/internal/agent/firewall_lab_test.go` | iptables lifecycle, listener conflicts, nft reads, ufw detection |
| Panel benchmark | `quantum-panel/internal/panel/benchmark_test.go` | Scoring, execution/endpoints, seven protocols plus custom target, pair-clear safety |
| ctunnel UI | `quantum-panel/internal/panel/ctunnel_ui_test.go` | UI-facing behavior only, not data-plane or benchmark testing |
| quantum-lab | docs, results, scripts for overhead, failtests, failover, panel-death, smoke, phase8 | Phase/FRP/panel-oriented material; no ctunnel-named scenario, engine, or result set found |

## Mapping to the mandatory nine

| Mandatory case | Existing coverage | Gap |
|---|---|---|
| L1 stepped packet loss | No ctunnel loss-step scenario found | Real gap: status/metric behavior at 0–20 percent loss unproven |
| L2 added delay | No ctunnel delay-step scenario found | Real gap: RTT/jitter/status recording unproven |
| L3 jitter | Benchmark code records jitter metrics | Gap: degraded threshold behavior at 30 ms unproven |
| L4 combined bad path | None found | Real gap |
| L5 recovery | Failover/lab material exists, not ctunnel impairment recovery | Gap: 15-second recovery rule unproven |
| Primary outage and backup switch | UDP failover lab in agent | Gap: ctunnel backup switch within 60 seconds unproven |
| Failback | Balancer lab material | Gap: 120-second stability rule unproven |
| Overall recovery and cleanup | Firewall/lab lifecycle tests | Gap: end-to-end baseline return and cleanup verification unproven |
| Benchmark repeatability | Panel benchmark scoring/tests | Gap: three-repetition winner stability and 15 percent iperf3 tolerance unproven |

## Mapping to N1–N8

N1 long outage, N2 link flapping, N3 multiple backups, N4 degraded backup, N5 loss bursts, N6 asymmetric impairment, N7 benchmark under impairment, and N8 recovery after long outage have no named ctunnel scenario found in the mapped repositories. All are real design gaps until a current-`dev` filename recheck proves otherwise.

## Cross-repository gap

No repository had a complete ctunnel benchmark matrix simultaneously covering method comparison, download/upload, ping/jitter idle and under load, packet loss, failure causes, recovery time, and resource use. Backup-tunnel behavior for ctunnel had no named scenario.

## Next step

Recheck filenames on current `dev` immediately before the execution window, then run the mandatory nine in the isolated lab only with separate manager permission.
