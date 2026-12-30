# Automated preflight design before a test window

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No check was run on any server, and no installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Preflight runs in the lab before a window is requested, and again at window start; it never changes state by itself.

## Checks

| Area | Check | Pass condition | Failure action |
|---|---|---|---|
| Versions | Panel, agent, ctunnel version/commit on each end | Exactly the pinned versions | Stop; do not improvise an upgrade inside the window |
| Tools | iperf3 and tc/netem presence and version | Official source, recorded version | Stop; installation needs separate permission |
| Clock | NTP synchronization state and estimated offset per host | Within the approved offset limit | Stop; timing evidence would be invalid |
| Isolation | Routes and firewall scope limited to lab/test ends | No production route or credential present | Stop immediately; emergency-stop design applies |
| Baseline record | Pre-run routes, rules, and process set captured | Record complete for rollback comparison | Stop; rollback could not be verified |
| Result template | Record pre-created per case with `not_executed` | Every mandatory case has a record | Fix before the window, never during |
| Evidence scrubbing | Scrubbing check ready, masked IPs by default | Zero unmasked address/secret in a dry sample | Block sharing until fixed |
| People and stop owner | Named owner per case and one stop decision owner | All present for the window | Postpone the window |

## Output

One preflight record per window: each check, observed value, pass/fail, `observed_at`, and the exact failure reason where applicable. A single failed mandatory check means the window does not start; there is no partial pass.

## Automation boundary

- Preflight is read-only: it reports, it does not install, upgrade, reconfigure, or clean anything.
- Any fix is a separate, explicitly approved action, after which preflight runs again from the start.
- No secret, credential, or production address is printed in preflight output; hosts are lab labels.

## Dependency

Depends on the readiness checklist, server-window readiness package, minute plan, clock-sync design, and evidence-scrubbing design. Running preflight on real servers requires the manager's window decision.
