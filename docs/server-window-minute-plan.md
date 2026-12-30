# Server-window minute-by-minute plan

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No server was requested, no installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Goal: minimize expensive Iran/abroad server time by deciding every step, owner, and stop point before the window opens.

## Before the window, zero server minutes

- Pinned versions, install test, scripts, result templates, clock-sync check method, evidence scrubbing, and emergency stop all prepared and dry-run in the lab.
- One named owner per case; one person owns timekeeping and stop decisions.
- Result records pre-created with `not_executed` so the window only fills measured values.

## Minute plan, proposal

| Minutes | Step | Output | Stop point |
|---|---|---|---|
| 0–10 | Bring up both ends, verify versions and clock sync | Sync offsets recorded | Unsynchronized clock stops the window |
| 10–25 | Baseline both directions, three repetitions | Throughput, RTT, jitter, loss baseline | No stable baseline stops ranking |
| 25–55 | Benchmark method ranking with iperf3 validation | Winner/variance, 15 percent check | Unstable ranking reported, not forced |
| 55–70 | Primary outage and backup switch | Switch time against 60 s target | Any effect outside test servers stops |
| 70–85 | Failback after 120 s stability | Flapping evidence | Early failback recorded as failure |
| 85–100 | Session survival TCP/UDP/DNS during switch | Per-session outcome | Silent reconnect reported as reconnect |
| 100–115 | Resource use per method, idle and load | CPU, RAM, overhead | Missing method recorded with reason |
| 115–130 | Bad-path check if safely reproducible | Status and failure cause | Unsafe impairment skipped, not improvised |
| 130–145 | Cleanup and verification | Absence of processes, rules, accounts | Unverified element reported immediately |
| 145–150 | Final record check and close | Complete result records | Incomplete record stays `not_executed`/failed with reason |

Total planned window: 150 minutes, with early exit at any stop point. Lower-priority cases are cut from the bottom when time slips; baseline, ranking, switch, and cleanup are never cut.

## Cost discipline

- No exploratory work inside the window; anything not in this plan waits for the lab.
- A failed step gets at most three attempts, then the window moves on or stops under the emergency-stop design.
- Evidence is scrubbed after the window from recorded data; server minutes are never spent on formatting.

## Dependency

Depends on the server-window readiness package, simulation permission package, execution runbook, and evidence-scrubbing design. Requesting servers remains the manager's decision after the readiness gate.
