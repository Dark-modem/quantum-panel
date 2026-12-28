# Next-phase network scenario design

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No simulation or server test was executed.** Every scenario remains `not_executed`.
- Builds on the merged phase-one documents and the local-simulation readiness checklist and execution runbook.

## Proposed scenarios after the mandatory nine

| ID | Scenario | Planned input | Acceptance idea |
|---|---|---|---|
| N1 | Long outage | Primary down for 10, 30, and 60 minutes in simulation | Backup stays stable, status and failure cause remain correct, no resource leak |
| N2 | Link flapping | Primary up/down every 10, 30, and 60 seconds | No failback before 120 seconds stable `up`; flapping is visible in status history |
| N3 | Multiple backups | Primary plus two backups, then fail primary and first backup in order | Ordered switch to the next healthy backup; each switch timed and recorded |
| N4 | Degraded backup | Backup path with L4 impairment while primary fails | System reports degraded backup honestly instead of claiming healthy failover |
| N5 | Partial packet loss burst | Short 50 percent loss bursts of 5, 15, and 30 seconds | Correct `degraded`/`down` transitions at the approved thresholds |
| N6 | Asymmetric impairment | Loss/delay in one direction only | Direction is recorded correctly and benchmark does not hide asymmetry |
| N7 | Benchmark under impairment | Repeat B-series ranking on L4 path, three repetitions | Ranking repeatability rule still holds or variance is reported |
| N8 | Recovery after long outage | Restore primary after N1 | Failback only after 120 seconds stable `up`; recovery time recorded |

## Ordering and dependency

N1–N8 run only after the mandatory nine local-simulation cases pass or their failures are understood, and only with separate manager permission for execution. Server-window use additionally requires the readiness checklist and a manager request for Iran/abroad servers.

## Result recording

Use the approved result template for every case, with `not_executed` until a real run, full metrics with `null` for unmeasured values, status sequence with `observed_at` and `failure_cause`, and scrubbed notes.
