# Local simulation environment and tool readiness checklist

- Author: Quantum Network Lab, network testing / lab.
- Status: preparation document. **Nothing was installed and no simulation or server test was executed.** Every scenario remains `not_executed`.
- Builds on: `docs/local-simulation-preparation.md`, `docs/local-simulation-scripts-and-templates.md`, `docs/scenario-thresholds-and-result-template.md`.
- Installation and execution require separate manager permission.

## 1. Tool review evidence

| Tool | Official source | Purpose | Access required | Status |
|---|---|---|---|---|
| iperf3 | ESnet, es.net, official project repository | Independent TCP/UDP throughput, UDP jitter and loss | Client and server on lab endpoints A/B, one test port inside the lab | Reviewed, not installed |
| tc / netem | iproute2 package and Linux kernel | Packet loss, delay, jitter, and controlled link cut | Network admin on the isolated lab host only | Reviewed, not installed in current environment |
| ip / ping | iproute2 / iputils | Reachability and RTT baseline | Lab only | Already present locally, not run for simulation |

No other tool is proposed. No tool is installed by this document, and no script from the laptop archive is used or executed.

## 2. Environment checklist

- [ ] Manager gives separate permission for installation and for simulation execution.
- [ ] Lab host confirmed isolated: endpoints A and B plus observer, no production route, credential, secret, or real user traffic.
- [ ] Topology chosen: network namespaces preferred, containers second, cheap VMs only if isolation is insufficient.
- [ ] Panel, agent, and ctunnel versions/commits pinned and recorded.
- [ ] Result template and baseline record prepared before any run.
- [ ] Cleanup verified in a dry run without impairment: namespaces/containers, netem rules, and test processes removed and verified absent.
- [ ] Stop conditions agreed: unexpected route outside the lab, host resource exhaustion, or any effect outside A/B/observer.

## 3. Tool installation checklist, execution phase only

- [ ] iperf3 installed from the official ESnet source or the distribution's official repository; version recorded.
- [ ] tc/netem available from the official iproute2 package; kernel netem support verified; versions recorded.
- [ ] Least privilege confirmed: network admin only on the isolated lab host, test port only inside the lab.
- [ ] No credentials in commands, logs, results, pull requests, or chat.

## 4. Mandatory simulation set

All of L1–L5, primary-path outage with backup switch, failback after stability, recovery after impairment removal, and benchmark repeatability validation with three repetitions. Approved defaults and acceptance criteria are in `docs/scenario-thresholds-and-result-template.md`.

Estimated execution time after the lab is ready: optimistic 4 hours 15 minutes, likely 8 hours 45 minutes. Start time depends on manager permission.

## 5. Dependency

Depends on the merged thresholds, scripts/templates, and local-simulation preparation documents on `dev`. No dependency on an open pull request at preparation time.
