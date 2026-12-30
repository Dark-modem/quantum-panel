# Clock synchronization and timestamp accuracy design

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Applies to `observed_at`, staleness decisions, backup-switch timing, failback stability, and recovery-time measurement.

## Time sources

- Each lab endpoint and the observer use the operating system's NTP-synchronized wall clock for `observed_at`, recorded in UTC with millisecond precision.
- Durations inside one host use a monotonic clock, never wall-clock subtraction, so NTP steps cannot fabricate or erase recovery time.
- Cross-host durations state both hosts' estimated clock offset at run start and end; if offset is unknown, the duration is reported with that uncertainty, not as an exact number.

## Allowed error, proposed

| Use | Proposed maximum clock offset | Reason |
|---|---|---|
| Staleness, 30 s threshold | 1 second | Small against the threshold |
| Backup switch, 60 s target | 1 second | Small against the target |
| Failback stability, 120 s | 1 second | Small against the window |
| Recovery time reporting | 100 milliseconds in the lab, 1 second on real servers | Recovery differences smaller than the offset are not claimed |

These are proposals for manager approval, not measured facts.

## Acceptance criteria

- Before each run, record each host's NTP synchronization state and estimated offset; a host that is not synchronized fails readiness.
- `observed_at` values in one status sequence are non-decreasing; any backward step is reported as a clock fault, not silently sorted away.
- A recovery or switch duration is claimed only when it exceeds the combined clock uncertainty; otherwise it is reported as below measurement resolution.
- Stale marking is tested against the approved `stale_after_s` values with the recorded offset included in the result.

## Result recording

Use the approved result template extended with time source, synchronization state, estimated offset per host at start and end, monotonic duration where available, and the uncertainty attached to every cross-host duration. Unmeasured values are `null` with a reason, never `0`.

## Dependency

Depends on the staleness thresholds map, session survival design, execution runbook, and approved thresholds documents. Execution requires separate manager permission and the readiness checklist.
