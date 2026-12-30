# Iran/abroad server-window readiness package

- Author: Quantum Network Lab, network testing / lab.
- Status: **preparation only. No server was requested, no installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Iran/abroad servers are expensive and time-limited; the manager requests them only after this readiness gate passes and local simulation evidence exists.

## Gate before any server request

- [ ] Local simulation mandatory nine executed with result records, or failures understood and accepted by the manager.
- [ ] Panel, agent, and ctunnel versions/commits pinned for the window.
- [ ] Local or container install test passed for the pinned versions.
- [ ] Test, log-collection, and cleanup scripts prepared and dry-run verified in the lab.
- [ ] Prioritized test matrix for the window agreed, with explicit acceptance criteria per case.
- [ ] Clock synchronization verified on both ends; offset recorded.
- [ ] Evidence scrubbing and emergency stop/rollback procedures reviewed by the people running the window.
- [ ] People available for the whole window, with named owner per case.
- [ ] Stop and rollback procedure agreed before the window starts.

## Prioritized window matrix, proposal

| Priority | Case | Why first | Acceptance |
|---|---|---|---|
| 1 | Baseline throughput, RTT, jitter, loss both directions | Recalibrates every proposed default | Complete metric set, three repetitions |
| 2 | Benchmark method ranking with iperf3 validation | Core product claim | Same winner in at least two of three; within 15 percent or explained |
| 3 | Primary outage and backup switch | Core resilience claim | Traffic restored within 60 s or measured gap reported |
| 4 | Failback after stability | Flapping risk | Only after 120 s stable `up` |
| 5 | L4-like bad path if safely reproducible | Degraded honesty | Correct status and failure cause |
| 6 | Session survival TCP/UDP/DNS during switch | User-visible impact | Per-session outcome with evidence |
| 7 | Resource use per method | Cost of each method | Idle/load CPU, RAM, overhead recorded |

## Window discipline

- One named owner per case; results recorded in the approved template during the window, not reconstructed afterwards.
- Stop conditions from the emergency-stop design apply unchanged; any effect outside the test servers stops the window.
- Cleanup verified before the window closes: test processes, rules, and accounts removed; evidence scrubbed before sharing.
- Defaults recalibrated only from recorded baseline evidence, with manager approval; no threshold changes silently.

## Dependency

Depends on the simulation permission package, execution runbook, readiness checklist, and evidence-scrubbing design. A server request itself is the manager's decision after this gate.
