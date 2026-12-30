# Session survival test design

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Session survival is recorded per scenario; no survival claim is made without evidence.

## Sessions under test

| Session | Planned probe | Survival evidence |
|---|---|---|
| Long-lived TCP | Continuous byte stream with sequence numbers through the tunnel | Same connection, no reset, sequence continuity or exact gap recorded |
| Short TCP requests | Repeated request/response during the event | Success rate, latency, and failure times recorded |
| UDP stream | Sequenced datagrams at a fixed rate | Loss, duplication, reordering, and gap duration recorded |
| DNS | Repeated queries to a lab resolver through the tunnel | Answer rate, latency, and failure window recorded |

## Events

1. Primary-path outage with backup switch: traffic restored within the approved 60-second target.
2. Failback after 120 seconds stable `up` on the primary.
3. L4 combined bad path: 5 percent loss, 100 ms delay, 30 ms jitter.
4. Recovery after impairment removal: return to `up` only after 15 seconds below degraded thresholds.

Each event runs in the isolated lab with endpoints A and B plus observer, pinned versions, 15-second settle, and at least 60 seconds of sampling where the event allows it. Three repetitions for any survival claim.

## Acceptance criteria

- Every session type has a recorded outcome per event: survived, reset, stalled with duration, or failed, with evidence. `not_executed` until a real run.
- A survival claim requires the same connection or stream identity before and after the event; a silent reconnect is reported as a reconnect, not survival.
- Gap duration, loss, and failure window are reported numerically; unmeasured values are `null` with a reason, never `0`.
- DNS failure during an event is reported even if TCP survives; no aggregate pass hides a failed session type.

## Result recording

Use the approved result template extended with session type, event, survival outcome, gap duration, loss/duplication/reordering counts, success rate, status sequence with `observed_at` and `failure_cause`, and scrubbed notes. No credential or production traffic is used.

## Dependency

Depends on the execution runbook, automated test specifications, failure-cause taxonomy map, and approved thresholds documents. Execution requires separate manager permission and the readiness checklist.
