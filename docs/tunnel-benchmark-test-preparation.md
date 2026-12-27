# Tunnel and benchmark phase test preparation

- Owner: network testing / lab (Quantum Network Lab), with the tunnel-cores specialist.
- Status: preparation document. **No server test was executed for this document.** Anything not run is `not_executed` with a reason, never passed.
- Builds on: `docs/ctunnel-test-matrix-and-lab-plan.md`, `docs/network-lab-status-data-contract.md`, `docs/outage-packet-loss-scenarios.md` (proposed).
- Scope: ctunnel only. Benchmark recommends; applying a winner requires employer approval.

## 1. What is already covered (evidence, read-only)

- quantum-agent: ctunnel driver tests (validation, env rendering, forward rules, kernel-direct/L4 start, all-methods, wire-bytes filter, version, reload, probe-through, TCP/UDP relay), integration tests (relay leg, kernel legs), ensure-binary tests (install, signing-key failure), UDP failover lab, firewall lab.
- quantum-panel: benchmark scoring, execution/endpoints, seven protocols + custom target; ctunnel UI test.
- quantum-lab: failover/failtest/overhead/smoke material, phase/FRP oriented.

Not covered by that evidence: real Iran↔abroad ctunnel method comparison with the full metric set, outage/recovery timing on a real topology, backup-tunnel behaviour for ctunnel, and benchmark recommendation accuracy against independent measurement. This document prepares exactly those.

## 2. Test environments, in order

1. **Local simulation** — two isolated network namespaces/containers with a controlled link for loss/delay/jitter and link cuts. Purpose: scenario scripts, status-transition assertions, result template. No server cost.
2. **Lab pair** — two cheap VMs in different locations if available. Purpose: real processes, reboot recovery, panel/agent death.
3. **Iran/abroad servers** — expensive and time-limited; only after the readiness checklist (§6) and only for scenarios that passed simulation.

## 3. Tunnel phase test set

| ID | Test | Pass condition |
|---|---|---|
| T1 | Bring up each ctunnel method from the manifest, both directions | `up` status, traffic verified, metrics non-null only after `up` |
| T2 | Primary/backup roles in one topology | Roles shown correctly; backup idle until failover |
| T3 | Reload / forward-address change under traffic | No unexplained drop; status sequence recorded |
| T4 | Probe-through correctness | Probe result matches independent traffic check |
| T5 | TCP and UDP relay per method | Both protocols pass or failure cause recorded per method |
| T6 | Version reporting vs manifest | Reported ctunnel version equals manifest version |
| T7 | Signing-key / checksum failure | Clean `error`, no tunnel `up`, no secret material in errors |
| T8 | Multi-tunnel topology | Per-tunnel metrics isolated; no cross-talk in status |

## 4. Benchmark phase test set

| ID | Test | Pass condition |
|---|---|---|
| B1 | Benchmark run over all ctunnel methods | Run `completed`, or `partial` with `not_executed` reasons |
| B2 | Metric completeness per method | Download/upload, RTT avg/min/max, jitter idle/under load, loss idle/under load, recovery time, CPU/RAM present or explicitly null with reason |
| B3 | Independent validation | Panel numbers vs independent measurement within agreed tolerance (proposal: 15% throughput); larger gaps explained with data |
| B4 | Recommendation accuracy | Recommended method equals independent winner, or difference explained; nothing auto-applied |
| B5 | Repeatability | Same topology, repeated runs: ranking stable or variance reported |
| B6 | Impaired-path benchmark | Ranking under loss/delay profile reported separately from clean-path ranking |
| B7 | History integrity | Past runs immutable, timestamps and versions recorded, partial runs labelled partial |

## 5. Data recording

Every run records: run id, scenario/test id, method, direction, repetitions, pinned versions/commits (panel, agent, ctunnel), topology labels (datacenter/country only), the full metric set, status sequence with `observed_at` and `failure_cause`, and scrubbed notes. Null means not measured; zero means measured zero.

## 6. Readiness checklist before requesting Iran/abroad servers

- [ ] Simulation pass for T1–T8 and B1–B7 scenario scripts, or recorded reason a script cannot be simulated.
- [ ] Pinned versions/commits; local/container install test done.
- [ ] Log collection and cleanup scripts reviewed; nothing executed from the laptop archive.
- [ ] Selected scenarios prioritised for the window: T1, T2, B1, B3, B4 first, then outage/packet-loss set.
- [ ] Acceptance criteria and tolerances agreed with the manager.
- [ ] People, window, stop/rollback, and cleanup confirmed.
- [ ] Result template ready before the window starts.

## 7. Reporting

Report at weekly-limit 30%, 70%, and 90%; light work only at 90%; stop at 95%. Each PR is small, docs-only until test execution is authorised, one document write per PR, base `dev`, merge by the employer. Test status is reported honestly: executed with results, or `not_executed` with a reason.

## 8. Open questions for the senior manager

1. Throughput tolerance for B3: 15% acceptable?
2. Ranking stability requirement for B5: how many repetitions?
3. Lab pair availability before the Iran/abroad window?
4. Which of T1–T8 / B1–B7 are mandatory for the first server window?
