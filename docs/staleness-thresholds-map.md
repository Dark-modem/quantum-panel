# Freshness and staleness threshold mapping

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Evidence basis: merged status/data contract and thresholds documents; repository mapping on 2026-12-26 and deep read on 2026-12-27. The real feed interval in current code must be rechecked on fresh `dev` before implementation.

## Approved proposed values

| Data | Proposed `stale_after_s` | Source of value | Status |
|---|---|---|---|
| Tunnel/core status | 30 seconds | Manager-approved proposed default in the thresholds document | Proposal, not a measured feed interval |
| Benchmark history summary | 120 seconds | Manager-approved proposed default in the thresholds document | Proposal, not a measured feed interval |

Both values are defaults to recalibrate after a real Iran/abroad baseline. Neither value is evidence of the actual feed interval in code.

## Contract requirements

- Every payload carries `observed_at` and `source`.
- Data older than `stale_after_s` is visibly stale; it is never presented as fresh.
- Unmeasured metrics are `null` with a reason, never `0`.
- A stale status keeps its last known value plus the stale marker and age; it does not silently become `up`, `down`, or `unknown` without a manager decision.

## Values without a proven source

- The real agent-to-panel feed interval was not proven in the mapped code evidence available to this document. If the real interval is longer than 30 seconds, healthy status would flap stale; if it is much shorter, 30 seconds may hide a dead feed. This must be measured from code and then from a real run before the values are treated as final.
- The real benchmark history refresh interval was likewise not proven; 120 seconds remains a proposal.
- No jitter allowance for feed timing is defined yet. Proposal: stale threshold equals at least three missed feed intervals, once the real interval is known, with the manager approving the final numbers.

## Verification plan, execution phase only

1. Read the current feed interval from agent/panel code on fresh `dev` and record the file evidence.
2. In the isolated lab, stop the feed and record when the UI marks data stale against the approved threshold.
3. Restore the feed and record when the stale marker clears.
4. Recalibrate after the real Iran/abroad baseline; record results with the approved result template.

## Dependency

Depends on the merged status/data contract, thresholds, failure-cause taxonomy map, and benchmark score explanation documents. Implementation and execution require separate manager permission.
