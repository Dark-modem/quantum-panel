# Local simulation scripts and templates — preparation only

- Author: Quantum Network Lab, network testing / lab.
- Status: preparation document. **No simulation and no server test was executed.** Every scenario remains `not_executed`.
- Builds on: `docs/local-simulation-preparation.md`, `docs/outage-packet-loss-scenarios.md`, `docs/scenario-thresholds-and-result-template.md` (PR #137).
- Execution requires separate manager permission. Nothing in this document is run by merging it.

## 1. Script set to prepare

| Script | Purpose | Runs when |
|---|---|---|
| `lab-up.sh` | Create isolated A/B namespaces or containers and the controlled middle link | Execution phase only |
| `lab-down.sh` | Remove namespaces/containers, netem rules, and test processes; verify removal | After every run |
| `impair.sh` | Apply one impairment profile: loss, delay, jitter, or link cut | Per scenario |
| `impair-clear.sh` | Remove impairment and verify baseline link state | After every scenario |
| `probe.sh` | Record reachability, RTT, and status transitions with timestamps | During scenarios |
| `measure.sh` | Independent iperf3 throughput and UDP jitter/loss measurement | Benchmark validation |
| `record-result.py` | Write one result record in the approved template, scrubbed | After every scenario |

Scripts are prepared and reviewed before execution. They are not executed from the laptop archive, and no script from that archive is used.

## 2. Safety rules for every script

- Lab only: no production route, credential, secret, or real user traffic.
- Fail closed: stop if the lab topology, versions, or cleanup state cannot be verified.
- Every impairment is removed and verified before the next scenario.
- Cleanup runs even after failure and verifies namespaces, rules, and processes are gone.
- Logs and results are scrubbed: no keys, tokens, passwords, or raw credentials.
- Tools install only at execution, from official sources, with least privilege: iperf3 from ESnet, tc/netem from iproute2 and the Linux kernel.

## 3. Mandatory simulation set before the first server window

Per manager decision: all of L1–L5, primary-path outage with backup switch, failback after stability, recovery after impairment removal, and benchmark repeatability validation with three repetitions.

Approved defaults: impairment steps and degraded/down thresholds from the thresholds document, 60-second backup-switch target, 120-second failback stability, 15% benchmark validation tolerance, three repetitions. Values are proposed defaults, not measured results, and are recalibrated after a real Iran/abroad baseline.

## 4. Result template

Use the result record template in `docs/scenario-thresholds-and-result-template.md`. One record per scenario run, with `status` of `not_executed`, `executed`, or `partial`, a reason for anything not executed, full metric set with null for unmeasured values, status sequence with `observed_at` and `failure_cause`, pinned versions, and scrubbed notes.

## 5. Readiness checklist

- [ ] Manager gives separate permission to execute local simulation.
- [ ] Lab host confirmed isolated, with no production route or credential.
- [ ] Scripts reviewed; dry-run cleanup verified without impairment.
- [ ] iperf3 and tc/netem installed from official sources, versions recorded.
- [ ] Result template ready and baseline record prepared.
- [ ] Cleanup verified after a dry run.

## 6. Dependency

This document depends on the thresholds and result template in PR #137 for values and record format. It does not depend on PR #137 being merged to be reviewed, but merge order should follow the manager's ruling.
