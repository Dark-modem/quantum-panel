# Automated test specifications for the top coverage gaps

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Builds on the ctunnel/agent coverage gap map and the approved thresholds and result template.

## Priority specifications

| ID | Gap | Input | Expected result | Acceptance |
|---|---|---|---|---|
| A1 | L1 loss steps | Loss 0, 1, 3, 5, 10, 20 percent, 15 s settle, 60 s sample | Metrics and status recorded per step | `degraded` at 3 percent or higher sustained 30 s; unmeasured values `null`, never `0` |
| A2 | L3 jitter threshold | Jitter 0, 5, 15, 30, 60 ms | Status transitions recorded with `observed_at` | `degraded` at 30 ms or higher sustained 30 s |
| A3 | L4 combined bad path | 5 percent loss, 100 ms delay, 30 ms jitter | Correct status and `failure_cause` | No healthy claim on an impaired path |
| A4 | Backup switch timing | Cut primary path in isolated lab | Traffic restored on backup | Within 60 s of failure detection; full status sequence stored |
| A5 | Failback stability | Restore primary, then flap it inside 120 s | No early failback | Failback only after 120 s stable `up`; no flapping |
| A6 | Recovery rule | Remove impairment after A3 | Return to `up` | Only after 15 s below degraded thresholds; recovery time recorded |
| A7 | Benchmark repeatability | Three repetitions, panel vs iperf3, same conditions | Winner and variance recorded | Same winner in at least two of three or variance reported; throughput within 15 percent or documented explanation |
| A8 | Multiple backups | Primary plus two backups; fail primary, then first backup | Ordered switch to next healthy backup | Each switch timed; no switch to an unhealthy backup |
| A9 | Degraded backup honesty | L4 impairment on backup while primary fails | Backup reported degraded | System never claims healthy failover on a degraded backup |
| A10 | Asymmetric impairment | Loss/delay in one direction only | Direction recorded in result | Benchmark result does not hide asymmetry |

## Common requirements

- Isolated lab only: endpoints A and B plus observer, no production route, credential, secret, or real user traffic.
- Pinned panel, agent, and ctunnel versions/commits recorded in every result.
- Result record follows the approved template, with `not_executed` until a real run.
- Cleanup verified after each case: impairment rules, test processes, and namespaces/containers removed and verified absent.
- Stop and report after three failed attempts at the same step.

## Dependency

Depends on the coverage gap map, execution runbook, readiness checklist, and approved thresholds documents. Execution requires separate manager permission.
