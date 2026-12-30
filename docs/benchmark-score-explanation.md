# Benchmark score explanation proposal

- Author: Quantum Network Lab, network testing / lab.
- Status: **design proposal only. No code change, installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Benchmarking only recommends the better method. Applying the winner still requires employer approval.

## Principle

A score without its components is not explainable. Every displayed score must be reproducible from the stored component metrics, the published weights, and the missing-data rule below. Until the manager decides otherwise, show component metrics alongside any score.

## Components and proposed weights

| Component | Source metric | Proposed weight | Direction |
|---|---|---|---|
| Throughput | Download and upload speed, shown separately | 40 percent | Higher is better |
| Latency | Ping/RTT idle and under load | 20 percent | Lower is better |
| Jitter | Jitter idle and under load | 15 percent | Lower is better |
| Packet loss | Loss percent during the run | 15 percent | Lower is better |
| Recovery | Recovery time after failure/impairment removal | 10 percent | Lower is better |

Resource use (CPU/RAM), failure cause, and session survival are reported as facts next to the score, not hidden inside it, until the manager decides to weight them.

## Missing data

- An unmeasured component is `null` with a reason, never `0`.
- If any weighted component is `null`, either no total score is shown, or the score is shown as partial with the missing components named and weights renormalized only if the manager approves renormalization. Default proposal: **no total score when a weighted component is missing**; show the measured components instead.
- A measured zero remains `0` and is scored as zero.

## Uncertainty display

- Show the number of repetitions, the median, and the spread (min–max) for throughput, RTT, jitter, and loss.
- Ranking is stable only when the same method wins at least two of three repetitions; otherwise display variance and mark the recommendation as unstable.
- Show the independent-validation result: panel throughput within 15 percent of iperf3 under the same conditions, or the documented explanation.
- Show `observed_at`, environment, direction, and pinned versions with every result; stale results are visibly stale after 120 seconds for benchmark history summaries.

## Display contract

Each benchmark result shows: method, direction, environment, download, upload, ping idle/under load, jitter idle/under load, packet loss, failure cause, recovery time, resource use, repetitions and spread, component scores, weights, total score or the reason it is withheld, and the recommendation. The recommendation never applies itself.

## Open decision for the manager

Whether to approve these weights, the no-total-score missing-data default, and whether resource use should enter the score. Weights are proposals, not measured facts, and are recalibrated after a real Iran/abroad baseline.
