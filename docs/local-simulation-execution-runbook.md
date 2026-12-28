# Local simulation execution runbook

- Author: Quantum Network Lab, network testing / lab.
- Status: **preparation only. No installation, simulation, or server test was executed.** Every scenario remains `not_executed` until it actually runs under separate manager permission.
- Builds on the merged thresholds/result-template, scripts/templates, local-simulation preparation, and readiness-checklist documents on `dev`.

## Common steps for every case

1. Confirm separate manager permission for installation and for execution.
2. Pin panel, agent, and ctunnel versions/commits; record them in the result record.
3. Bring up isolated endpoints A and B plus observer with no production route, credential, or real user traffic.
4. Record baseline: throughput, RTT, jitter, loss, and status before impairment.
5. Apply only the planned impairment for the case; settle 15 seconds; sample at least 60 seconds.
6. Record the full result template: run/scenario IDs, method, direction, environment, impairment profile, metrics with `null` for unmeasured values, status sequence with `observed_at` and `failure_cause`, and scrubbed notes.
7. Remove impairment, verify return toward baseline, and verify cleanup of rules, processes, and namespaces/containers.

## Mandatory cases in order

| # | Case | Planned input | Acceptance |
|---|---|---|---|
| 1 | L1 stepped packet loss | 0, 1, 3, 5, 10, 20 percent | Correct metrics/status at each step; `degraded` at 3 percent or higher sustained 30 seconds |
| 2 | L2 added delay | 0, 25, 50, 100, 200 ms one-way | Correct RTT/jitter/status recording at each step |
| 3 | L3 jitter | 0, 5, 15, 30, 60 ms | `degraded` at 30 ms or higher sustained 30 seconds |
| 4 | L4 combined bad path | 5 percent loss, 100 ms delay, 30 ms jitter | Correct `degraded`/`down` status and failure cause |
| 5 | L5 recovery | Remove all impairment | Return to `up` only after 15 seconds below degraded thresholds; recovery time recorded |
| 6 | Primary outage and backup switch | Cut primary path in the lab | Traffic restored within 60 seconds of failure detection; full status sequence recorded |
| 7 | Failback | Restore primary and hold it stable | Failback only after 120 seconds stable `up`; no flapping |
| 8 | Overall recovery and cleanup | Remove outage/impairment | Metrics/status return to baseline; cleanup verified |
| 9 | Benchmark repeatability | Three repetitions, panel vs iperf3 | Same winner in at least two of three or variance reported; throughput within 15 percent or documented explanation |

Estimated execution time after the lab is ready: optimistic 4 hours 15 minutes, likely 8 hours 45 minutes. Start depends on manager permission.

## Stop conditions

Stop and report to the manager if traffic could leave the isolated lab, the host is resource-exhausted, cleanup cannot be verified, or the same step fails three times.
