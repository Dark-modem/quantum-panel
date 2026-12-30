# Post-window report template and acceptance decision matrix

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No server was requested, no installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Applies after a local-simulation run or an Iran/abroad server window, using the approved result template per case.

## Report structure

1. Window identity: date, environment, pinned panel/agent/ctunnel versions, owners, preflight record reference.
2. Case table: every planned case with status `passed`, `failed`, or `not_executed` with reason; no case silently omitted.
3. Evidence per case: result record, metrics with `null` for unmeasured values, status sequence with `observed_at` and `failure_cause`, clock offsets, cleanup verification.
4. Baseline and recalibration: measured baseline next to each proposed default, with any recommended threshold change stated as a proposal for manager approval.
5. Benchmark recommendation: winner, repetitions, variance, iperf3 tolerance result. Recommendation only; applying the winner requires employer approval.
6. Incidents and stops: stop condition, order followed, verification outcome, unverified elements if any.
7. Next actions: owner and next step for every failed, incomplete, or `not_executed` case.

## Decision matrix

| Outcome | Evidence required | Decision | Next action |
|---|---|---|---|
| All mandatory cases passed | Complete result records, cleanup verified | Accept window; propose recalibrated defaults | Manager approves defaults; plan next phase |
| Mandatory case failed with understood cause | Failure record with cause and reproduction steps | Do not accept that claim | Fix owner assigned; retest in lab first |
| Mandatory case `not_executed` | Explicit reason and stop record | Window incomplete for that claim | Reschedule only the missing case |
| Benchmark ranking unstable | Three repetitions with variance | No winner claimed | More repetitions or lab investigation |
| Cleanup unverified | Exact unverified element named | Host out of test use | Manager informed immediately; verify before reuse |
| Evidence incomplete or unscrubbed | Missing field or scrubbing failure named | Report not publishable | Complete/scrub from recorded data; never reconstruct |

## Rules

- An incomplete result is reported as incomplete; it is never rounded up to a pass.
- Numbers are reported with uncertainty where clock offset or repetition spread affects them.
- No secret, unmasked IP by default, or user data appears in the report.

## Dependency

Depends on the server-window minute plan, preflight design, evidence-scrubbing design, and approved result template. Use after a real window requires the manager's window decision first.
