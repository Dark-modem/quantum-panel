# Test-server tunnel test matrix (TW-NETWORK-08)

- Author: Network & Lab Engineer, network/lab testing. Finalised with the runbook in TW-NETWORK-12; still preparation only.
- Status: **preparation only. No server test was executed for this document.** Every scenario below is `not_executed` until a separate execution permission is given and secure access is used.
- Scope: a bounded first run on the Iran test server against one outside peer. Preparation and documentation only in this step; no installation, configuration change, traffic generation, or server access is authorised by this document.
- Builds on: `docs/ctunnel-test-matrix-and-lab-plan.md`, `docs/tunnel-benchmark-test-preparation.md`, `docs/scenario-thresholds-and-result-template.md`, `docs/lab-emergency-stop-rollback-design.md`, and `docs/network-lab-document-index.md`.

## 1. Entry prerequisites (all must hold before any execution window)

| # | Prerequisite | Evidence required before starting |
|---|---|---|
| P1 | The test server update to the current panel is finished by its owner and verified by QA | QA verification note naming the panel/agent versions observed; no version is assumed from this document |
| P2 | Separate execution permission for this matrix, naming the window, the Iran test server, and the outside peer | Manager permission recorded with start/end time (Tehran) |
| P3 | Access only through the registered secure-access route; no credential, key, address book, or secret in chat, logs, or this repository | Access route named without secret material |
| P4 | Pre-server simulation of the mandatory set has passed, or the manager explicitly waives it in writing | Simulation result links, or the written waiver |
| P5 | Baseline snapshot of pre-run state: panel/agent versions, tunnel list and roles, routes, firewall rules, running processes, clock offset | Timestamped baseline record, scrubbed before sharing |
| P6 | Rollback path proven on paper: how tunnels, routes, and firewall rules return to the P5 baseline, and who executes it | Named rollback owner and steps |
| P7 | Observer/logging ready: synchronised clocks on both ends, log capture started, result template opened | Clock offsets recorded; empty result record created |
| P8 | Stop authority clear: the tester may stop immediately on any §4 condition without waiting for approval | Named tester and manager contact route |

If any prerequisite is missing, the run does not start; the missing item is reported with the scenario left `not_executed`.

## 2. Bounded scenario matrix

Run in order; a failed or stopped scenario blocks later scenarios until the manager rules otherwise. One variable changes at a time. Approved defaults from the thresholds document apply until recalibrated after a real Iran/outside baseline: 60-second backup-switch target, 120-second failback stability, 15% benchmark tolerance, three repetitions.

| ID | Scenario | Pass condition |
|---|---|---|
| S1 | Baseline health: panel/agent status, tunnel list, versions vs manifest, clock offset | Status coherent on both ends; versions match manifest; offsets recorded |
| S2 | Primary tunnel bring-up, Iran to outside and outside to Iran, one ctunnel method at a time | Tunnel `up`, traffic verified both directions, metrics non-null only after `up` |
| S3 | Idle metrics per method: RTT avg/min/max, jitter, packet loss | Complete metric set or explicit null with reason per metric |
| S4 | Loaded metrics per method: download/upload, RTT/jitter/loss under load, CPU/RAM | Complete set; three repetitions; spread within 15% or variance explained |
| S5 | Probe-through correctness vs independent traffic check | Probe result matches the independent check for every method tested |
| S6 | TCP and UDP relay per method | Both pass, or failure cause recorded per method and protocol |
| S7 | Main-path outage: controlled cut of the primary path, backup switch timed | Backup carries traffic within the 60-second target; switch time and loss window recorded |
| S8 | Failback after primary recovery, stability observed | No flapping during the 120-second stability window; return time recorded |
| S9 | Recovery after panel/agent restart on the test server (only if the window explicitly allows restart) | Tunnels return to the S1 baseline state without manual repair, or repair steps recorded |
| S10 | Benchmark repeatability and recommendation check | Ranking stable across repetitions or variance explained; recommendation compared with independent measurement; nothing auto-applied |
| S11 | Negative check: wrong checksum/signing material in a throwaway configuration (only if explicitly allowed) | Tunnel stays `down` (or `unknown` if no entity created) with `failure_cause` recorded — `error` is not a shared-vocabulary status (PR #854) — no tunnel `up`, no secret material in errors or logs |

Out of scope for this bounded run: production traffic, user data, method changes on any live topology, applying a benchmark winner, and any tunnel method or peer not named in the execution permission.

## 3. Logging and evidence

- One result record per scenario: ID, start/end (Tehran and UTC), `observed_at` per measurement, versions, method, repetitions, raw metrics (null never written as 0), verdict including `measured_threshold_pending` where no acceptance threshold is approved yet, `failure_cause` from the runbook vocabulary, and links to scrubbed logs with SHA-256. The runbook §5 field list is authoritative.
- Logs are scrubbed before sharing: no credential, key, token, or real user data; a log that cannot be scrubbed is quarantined and reported, never shared.
- Timing claims (switch, failback, recovery) cite both ends' timestamps and the recorded clock offsets; a timing without synchronised clocks is reported as unmeasured, not estimated.
- Every number in the report traces to a log line or a named measurement; no fabricated percentages or times.

## 4. Stop conditions

Stop immediately, run §5 cleanup, and report to the manager when any of these is observed:

- Any effect, route, or firewall change could reach outside the named test server and peer.
- Resource exhaustion threatens the test server or anything sharing it.
- A secret, credential, or real user data appears in traffic or logs.
- Cleanup from a previous scenario cannot be verified.
- The same step fails three times.
- Clock synchronisation is lost, invalidating timing evidence.
- The cleanup reserve begins (default 15 minutes before window end): start cleanup, start nothing new.

## 5. Cleanup and rollback verification

1. Stop traffic generators first; remove any impairment (loss, delay, jitter, link cut) and verify removal.
2. Return tunnels to the P5 baseline roles, or stop test tunnels if they were created for the run.
3. Remove test-only routes and firewall rules; restore originals from the baseline record.
4. Verify absence: no impairment rule, test process, test route, or test firewall rule remains; panel/agent status matches the S1 baseline.
5. Record cleanup verification per item (item, verification command, result, timestamp) in the result record, compared item by item against the P5 baseline. If any item is unverified 10 minutes after cleanup starts, or rollback itself fails, escalate at once to the rollback owner and senior manager; any unverified element keeps the server out of further test use and is reported to the manager by name.

## 6. Exit criteria

- Every scenario is `passed`, `failed` with cause, or `not_executed` with reason; none is silently skipped.
- Cleanup verification (§5) is complete, or unverified elements are named and escalated.
- The report links the scrubbed evidence and states what was not run and why.
- Merge of any follow-up document waits for the QA ruling; execution of this matrix waits for the separate permission in P2.

## Reconciliation note (TW-NETWORK-30)

- Author: Network & Lab Engineer, network/lab testing, 2026-12-30. This matrix is the S1-S11 sub-denominator inside L1 of the phase 2 package (PR #855/#856): 11 rows, 0/11 executed, never added to the A/L denominator of 20. Entity status follows the shared vocabulary of PR #854 only; `measured_threshold_pending` is a verdict and stale marking is a marking with age, neither is a status. During S7 the tunnel entity records `failover` -> `up` (backup) separately from agent status. The result-record cause list in the runbook section 5 is distinct from the entity `failure_cause` taxonomy (Backend #1); an S-row record carries both. Core/panel-agent inputs S2/S5/S6 and manager permissions S9/S11 keep their owners in runbook section 0. Documentation only; nothing executed.
