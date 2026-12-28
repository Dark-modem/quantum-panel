# Scenario thresholds, values, and result template

- Author: Quantum Network Lab, network testing / lab.
- Status: preparation document. **No simulation and no server test was executed.** Every scenario remains `not_executed` until it runs.
- Builds on: `docs/outage-packet-loss-scenarios.md`, `docs/tunnel-benchmark-test-preparation.md`, `docs/local-simulation-preparation.md`, `docs/network-lab-status-data-contract.md`.
- Values below are proposed defaults for manager approval, not measured results.

## 1. Impairment values

| Scenario | Proposed values |
|---|---|
| L1 stepped packet loss | 0%, 1%, 3%, 5%, 10%, 20% |
| L2 added delay | 0, 25, 50, 100, 200 ms one-way |
| L3 jitter | 0, 5, 15, 30, 60 ms |
| L4 combined bad path | 5% loss, 100 ms delay, 30 ms jitter |
| L5 recovery | Remove impairment, measure return to baseline |

Each step runs long enough for a stable sample, proposed minimum 60 seconds of traffic after a 15-second settle period, with at least three repetitions for benchmark ranking.

## 2. Degraded and down thresholds

Proposed defaults, to be confirmed against real Iran/abroad baselines:

- `degraded`: loss at or above 3%, or RTT at or above 2x baseline, or jitter at or above 30 ms, sustained for 30 seconds.
- `down`: no successful probe or traffic for 30 seconds, or loss at or above 50% sustained for 30 seconds.
- Recovery: status returns to `up` only after 15 seconds below degraded thresholds.
- Stale data: `stale_after_s` proposed 30 seconds for tunnel/core status and 120 seconds for benchmark history summaries.

Null means not measured, with a reason. Measured zero remains zero. Stale values are shown as stale, never as current.

## 3. Failover expectations

- Backup switch target: traffic restored within 60 seconds of primary failure detection in simulation.
- Failback: only after primary is stable `up` for 120 seconds, to avoid flapping.
- Session survival: record per scenario whether existing TCP sessions survive, reset, or recover; no survival claim without evidence.
- Every transition records `observed_at`, previous and new status, and `failure_cause`.

## 4. Benchmark validation tolerances

- Independent throughput comparison tolerance: proposed 15% between panel and iperf3 under the same conditions.
- Ranking repeatability: proposed three repetitions; ranking is stable when the same method wins at least two of three, otherwise variance is reported.
- Recommendation only: benchmark never auto-applies the winner; employer approval is required.

## 5. Result record template

```json
{
  "run_id": "",
  "scenario_id": "O1|L1|T1|B1",
  "status": "not_executed|executed|partial",
  "not_executed_reason": null,
  "method": "",
  "direction": "iran_to_abroad|abroad_to_iran",
  "environment": "local_simulation|lab_pair|iran_abroad",
  "versions": {"panel": "", "agent": "", "ctunnel": ""},
  "impairment": {"loss_pct": null, "delay_ms": null, "jitter_ms": null},
  "metrics": {
    "download_mbps": null,
    "upload_mbps": null,
    "rtt_avg_ms": null,
    "rtt_min_ms": null,
    "rtt_max_ms": null,
    "jitter_idle_ms": null,
    "jitter_loaded_ms": null,
    "loss_idle_pct": null,
    "loss_loaded_pct": null,
    "recovery_time_s": null,
    "cpu_pct": null,
    "ram_mb": null
  },
  "status_sequence": [
    {"observed_at": "", "from": "", "to": "", "failure_cause": null}
  ],
  "notes_scrubbed": ""
}
```

## 6. Data-contract review notes

- Pages must use the shared status vocabulary; no local status strings.
- Payloads carry `observed_at` and `source`; stale data is visibly stale.
- IP display remains masked by default until the manager decides otherwise.
- Secrets, tokens, keys, and raw credentials never reach the browser, logs, pull requests, or result records.
- Benchmark score explanation remains an open manager decision; until then, show component metrics, not only a score.

## 7. Manager decisions

1. Impairment steps and degraded/down thresholds are approved as proposed defaults, not measured results. They will be recalibrated after a real Iran/abroad baseline.
2. The 60-second backup-switch target and 120-second failback stability target are approved for simulation.
3. The 15% benchmark validation tolerance and three repetitions are approved.
4. Mandatory in simulation before the first server window: all of L1–L5, primary-path outage with backup switch, failback after stability, recovery after impairment removal, and benchmark repeatability validation with three repetitions.

All scenarios remain `not_executed` until they run.
