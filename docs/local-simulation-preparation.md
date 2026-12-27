# Local simulation preparation for ctunnel outage and impairment scenarios

- Owner: network testing / lab (Quantum Network Lab), with the tunnel-cores specialist.
- Status: preparation document. **No simulation and no server test was executed for this document.** Every scenario remains `not_executed` until it runs.
- Builds on: `docs/outage-packet-loss-scenarios.md`, `docs/tunnel-benchmark-test-preparation.md`, `docs/network-lab-status-data-contract.md`.
- Scope: ctunnel only, local isolated environment first. No production server, no laptop-archive script execution.

## 1. Goal

Run outage scenarios O1–O6 and impairment scenarios L1–L5 in a controlled local lab before any Iran/abroad server window, so scenario scripts, status transitions, failover timing, and the result template are proven cheaply.

## 2. Lab topology

Two isolated endpoints, A (Iran side stand-in) and B (abroad side stand-in), each running the agent and one ctunnel endpoint, connected through a controlled middle link where loss, delay, jitter, and cuts are applied. A third observer records panel status, metrics, and timestamps. No route to production.

Options, in preference order:

1. Two Linux network namespaces on one host with a veth pair and `tc netem` on the middle link.
2. Two containers with a dedicated bridge and netem on the bridge ports.
3. Two cheap VMs when namespace/container isolation is not enough for reboot scenarios.

## 3. Tools, reviewed, install only at execution

| Tool | Official source | Use | Access needed |
|---|---|---|---|
| iperf3 | ESnet, es.net | Independent throughput, UDP jitter/loss | Client+server on A/B, test port |
| tc / netem | iproute2 + Linux kernel | Loss, delay, jitter, link cut | Network admin on lab host only |
| ip / ping | iproute2 / iputils, already present | Reachability, RTT baseline | None beyond lab |

No tool is installed by this document. Install happens only when the manager approves simulation execution, from official sources, with least privilege, on the isolated lab only.

## 4. Scenario execution order

1. Baseline: T1 bring-up per method, T4 probe-through, B1 benchmark shape with null-vs-zero checks.
2. Impairment: L1 stepped loss, L2 delay, L3 jitter, L4 combined bad path, L5 recovery after impairment removal.
3. Outage: O1 link cut, O2 ctunnel process death, O3 agent death, O4 panel death, O5 backup switch, O6 failback.
4. Validation: B3 independent iperf3 comparison, B4 recommendation check, B5 repeatability.

Each run records: scenario id, method, direction, impairment profile, status sequence with `observed_at`, `failure_cause`, recovery time, full metric set, pinned versions/commits, and scrubbed notes. Null means not measured; zero means measured zero.

## 5. Safety and cleanup

- Lab only; no production credentials, no real user traffic, no secrets in logs or results.
- Every impairment is removed and verified after its scenario; link state is checked before the next run.
- Stop conditions: unexpected route outside the lab, resource exhaustion on the host, or any effect outside A/B/observer.
- Cleanup script removes namespaces/containers, netem rules, and test processes, then verifies removal.

## 6. Readiness checklist before execution

- [ ] Manager approves local simulation execution and scenario order.
- [ ] Lab host confirmed isolated; no production route or credential present.
- [ ] Pinned panel/agent/ctunnel versions recorded.
- [ ] iperf3 and tc/netem installed from official sources with least privilege, versions recorded.
- [ ] Baseline run template and result record ready.
- [ ] Cleanup verified on a dry run without impairment.

## 7. Reporting

Report each executed scenario with real results, and each unexecuted one as `not_executed` with a reason. Weekly-limit reports at 30%, 70%, and 90%; light work only at 90%; stop at 95%. Small PRs to `dev`; merge by the employer's Muse after the manager's ruling.

## 8. Open questions for the senior manager

1. Approve namespace lab on one host, or require containers/VMs?
2. Impairment step values for L1–L4: use the scenario document proposals?
3. Which scenarios are mandatory in simulation before the first server window?
4. Session-survival expectation during O5 backup switch?
