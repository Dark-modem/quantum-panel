# Test-server tunnel execution runbook (TW-NETWORK-10, finalised TW-NETWORK-12)

- Author: Network & Lab Engineer, network/lab testing.
- Status: **preparation only. No server was activated and no live test was executed for this document.** Every scenario below is `not_executed` until a separate manager execution permission names the window, the Iran test server, and the outside peer, and access is through the registered secure-access route.
- Source matrix: `docs/test-server-tunnel-test-matrix.md` (TW-NETWORK-08, PR #853), scenarios S1-S11 and prerequisites P1-P8. This runbook turns that matrix into step-by-step execution instructions; it does not widen the scope.
- Approved defaults until recalibrated after a real Iran/outside baseline: 60-second backup-switch target, 120-second failback stability, 15% benchmark tolerance, three repetitions.

## 0. Readiness count (exact)

- Runbook-complete scenarios, executable as written once P1-P8 hold and the §1 variables are filled in the secure window record: **6 of 11** (S1, S3, S4, S7, S8, S10).
- Incomplete scenarios, blocked on a named input below: **5 of 11** (S2, S5, S6, S9, S11). They stay `not_executed` until their input arrives; do not improvise the missing detail inside the window.
- Executed scenarios: **0 of 11**. All remain `not_executed`.
- **Executable today, once P1-P8 hold: 1 of 11 (S1 only).** "Runbook-complete" above means the procedure is written, not that it can run today: S3, S4, S7, S8 and S10 additionally need a tunnel already `up` in the S1 baseline or the S2 bring-up input, and S7/S8 additionally need the impairment method named in the permission (§1). Without those, they stay `not_executed` with that reason; do not improvise inside the window.
- Limited scope of a first window: S1 plus only those further scenarios whose every §0/§1 input is filled before the window opens. No scenario is added mid-window.

| ID | Missing input | Owner of the missing item |
|---|---|---|
| S2 | Per-method tunnel bring-up/teardown procedure in the panel (exact action or command per ctunnel method) | Panel/agent owner, confirmed by the senior manager |
| S5 | Probe-through endpoint/semantics: what the panel probe measures and its expected result field | Panel/agent owner |
| S6 | Relay entry points per method (local listen address/port for TCP and UDP checks, filled only in the secure record) | Panel/agent owner |
| S9 | Explicit restart permission for panel/agent on the test server inside the window | Senior manager |
| S11 | Explicit allowance for the negative checksum/signing check with throwaway material | Senior manager |

## 1. Window variables (secure record only, never this repository)

Fill before the window opens; a blank variable blocks its scenarios. No credential, key, token, or real user data is written here or in any log.

```text
WINDOW_START_TEHRAN / WINDOW_END_TEHRAN   permission reference (P2)
IRAN_HOST / OUTSIDE_PEER                  names only in the secure record
METHODS                                   ordered list, one at a time
PANEL_STATUS_CMD / AGENT_STATUS_CMD       exact read-only status commands (S1)
TUNNEL_LIST_CMD                           tunnel list with roles (S1, S7, S8)
LOG_CMD                                   bounded log read per end (journal or file)
BASELINE_RECORD                           P5 snapshot location (scrubbed)
ROLLBACK_OWNER / TESTER / QA_VERIFIER     named people (P6, P8, P1)
PEER_TEST_ADDRESS                         test-only address per end (S2-S8)
IPERF3_BIND / IPERF3_PORT                 test-only bind address and port (S4)
IMPAIRMENT_METHOD                         exact permitted cut method (S7/S8), or "none"
VERSION_MANIFEST                          P1 manifest location (S1)
LOG_DIR / RESULT_RECORD                   per-window log directory and result record (§5)
CLEANUP_RESERVE_MIN                       minutes reserved before window end; default 15
```

## 2. Global preflight (P1-P8, in order, before any scenario)

1. P1: read the QA verification note; record observed panel/agent versions. Stop if versions are unrecorded or the update is unverified. Owner: QA verifier.
2. P2: read the execution permission aloud in the record: window, server, peer, methods, restart allowed or not (S9), negative check allowed or not (S11). Stop if any element is missing. Owner: senior manager.
3. P3: confirm the secure-access route name (no secret material). Stop on any request to paste a credential into chat or logs.
4. P4: link the mandatory pre-server simulation results, or the written waiver. Stop if neither exists.
5. Clock check on both ends, then record offsets:
   - Command: `date -u +%FT%T.%3NZ` and `timedatectl status` (or `chronyc tracking` where chrony is the sync service).
   - Expected log: both timestamps plus sync state; offset written into the result record.
   - Stop immediately if either end is unsynchronised: timing evidence would be invalid.
6. P5 baseline snapshot on both ends (scrub before sharing):
   - Commands: `ip route show`, `ss -tulnp`, `uptime`, `free -m`, plus `$PANEL_STATUS_CMD`, `$AGENT_STATUS_CMD`, `$TUNNEL_LIST_CMD`.
   - Expected log: timestamped baseline record; tunnel roles match the permission's topology.
   - Stop if the baseline shows tunnels, routes, or listeners outside the permitted topology.
7. P6: rollback owner restates the return-to-baseline steps (§6) and confirms they can execute them. P7: log capture started on both ends, empty result record opened per scenario. P8: tester confirms stop authority without waiting for approval.
8. Tool check (read-only): `iperf3 --version`, `nc -h`, `ping -V` on both ends where S4/S6 are in scope; record versions. A missing tool blocks only its scenarios (`not_executed`, owner: test-server owner); do not install inside the window.
9. Confirm `CLEANUP_RESERVE_MIN` (default 15): no new scenario starts inside the reserve, and §6 starts no later than window end minus the reserve.
10. Dry-run the stop order once with no impairment (§6 steps 1-5 read-only verification). Stop the window if absence verification cannot be performed.

## 3. Scenario steps

Run in order. A failed or stopped scenario blocks later scenarios until the manager rules otherwise. One variable changes at a time. Each scenario records: ID, start/end (Tehran and UTC), method, repetitions, raw metrics, pass/fail/`not_executed` with reason, scrubbed log links.

### S1 Baseline health (runbook-complete)

- Steps: run `$PANEL_STATUS_CMD`, `$AGENT_STATUS_CMD`, `$TUNNEL_LIST_CMD` on both ends; repeat the §2 clock check; compare versions with the P1 manifest.
- Expected log: coherent status on both ends, versions equal to the manifest, clock offsets recorded, tunnel list equals baseline roles.
- Pass: all four checks agree. Stop immediately: version mismatch, incoherent status between ends, or lost clock sync.
- Cleanup/rollback: none (read-only). Owner of any gap: QA verifier (versions), panel/agent owner (status commands).

### S2 Primary tunnel bring-up (incomplete: per-method procedure)

- Blocked until the panel/agent owner supplies the exact bring-up/teardown action per method. Do not substitute manual core configuration.
- Once supplied, per method, one at a time: bring up Iran-to-outside, verify status `up`, then outside-to-Iran; verify traffic both directions with a bounded check (`ping -c 5 <peer-test-address>` from the secure record, or the panel's own traffic counter delta over 60 s).
- Expected log: status transition to `up` with timestamps on both ends; metrics null before `up`, non-null only after.
- Pass: `up` plus bidirectional traffic. Stop immediately: tunnel `up` on one end only after 3 attempts, or traffic appearing outside the named peer.
- Cleanup/rollback: tear down by the supplied procedure; verify absence in `$TUNNEL_LIST_CMD` before the next method.

### S3 Idle metrics (runbook-complete)

- Steps, per method with tunnel `up` (pre-existing in S1 or via S2) and no generated load: `ping -D -c 50 -i 0.2 <peer-test-address>` each direction, raw output saved to `LOG_DIR`; record RTT avg/min/max and loss from the summary line; jitter is computed from the raw per-reply RTTs as the mean absolute difference between successive replies (state the sample count; with fewer than 2 replies jitter is null with reason, never 0). Capture panel-reported metrics at the same minute.
- Expected log: one summary line per direction per method, timestamps, clock offsets.
- Pass (measurement): complete metric set, or explicit null with reason per metric. There is no approved RTT/loss/jitter acceptance threshold yet, so the quality verdict is recorded as `measured_threshold_pending` (owner: QA/senior manager) and is never reported as a quality pass. Stop: loss on an idle path that also affects anything outside the test pair, or clock sync lost.
- Cleanup: none. Owner of a missing panel metric field: panel/agent owner.

### S4 Loaded metrics (runbook-complete)

- Steps, per method, three repetitions: start a one-off server bound only to the test address on the receiving end (`iperf3 -s -1 -B $IPERF3_BIND -p $IPERF3_PORT`, never a wildcard bind), run `iperf3 -c <peer-test-address> -p $IPERF3_PORT -t 30` and the reverse `-R` run; during load repeat the S3 ping set; record `uptime`, `free -m` and `vmstat 1 3` before/during/after (CPU from the `vmstat` user+system columns, not load average alone).
- Expected log: iperf3 sender/receiver summaries per repetition, RTT/jitter/loss under load, CPU/RAM snapshots.
- Pass (measurement): complete set; spread per direction is `(max-min)/median*100` across the three repetitions and is within 15%, or the variance is explained in writing with the raw values. Quality verdict stays `measured_threshold_pending` as in S3. Stop immediately: resource exhaustion threatening the server or anything sharing it; kill the load generator first (§6).
- Cleanup/rollback: stop `iperf3` server and client on both ends; verify with `ss -tulnp` that the test port is closed and no generator process remains.

### S5 Probe-through correctness (incomplete: probe semantics)

- Blocked until the panel/agent owner defines what the probe measures and which result field is authoritative.
- Once defined, per method: run the panel probe, then the independent check (S3 ping set) within the same minute; compare.
- Expected log: probe result, independent result, timestamps, verdict per method.
- Pass: probe matches the independent check for every method. Stop: probe reports success while independent traffic fails (record as failed, do not proceed to ranking S10).
- Cleanup: none. Owner: panel/agent owner.

### S6 TCP and UDP relay (incomplete: relay entry points)

- Blocked until relay listen addresses/ports per method are filled in the secure record by the panel/agent owner.
- Once filled, per method: TCP check `nc -vz -w 5 <relay-address> <relay-port>` plus a bounded payload echo; UDP check with a single datagram tool agreed in the record, expecting the defined response or recorded timeout.
- Expected log: connect result, bytes echoed, duration, per protocol and method.
- Pass: both protocols pass, or failure cause recorded per method/protocol. Stop: relay reachable from outside the named test pair.
- Cleanup: close any test listener started for the check; verify with `ss -tulnp`.

### S7 Main-path outage and backup switch (runbook-complete)

- Preconditions: primary and backup roles confirmed in S1; `IMPAIRMENT_METHOD` named in the permission and not `none` (panel action preferred; host impairment only if explicitly permitted, with the exact command in the secure record); observer logging on both ends. If the method is `none` or unnamed, S7 and S8 are `not_executed` (owner: senior manager) and the window proceeds no further down this chain.
- Steps: start a continuous timestamped probe (`ping -D -i 1 <peer-test-address>` logged to file) through the primary; record T0; cut the primary path by the permitted method; record when backup carries traffic (first successful probe plus `$TUNNEL_LIST_CMD` role change); switch duration is first-backup-success timestamp minus T0, and the loss window is first-backup-success minus last-primary-success, both computed from the probe log with clock offsets applied and the raw timestamps kept beside the result.
- Expected log: T0, last primary success, first backup success, role-change timestamps on both ends, clock offsets.
- Pass: backup carries traffic within the 60-second target. Stop immediately: any effect outside the named server/peer, or backup not carrying traffic after 3 attempts: restore the primary (§6) and report.
- Cleanup/rollback: remove the cut/impairment, verify removal (`tc qdisc show` / firewall listing scrubbed, or panel state), confirm roles before S8.

### S8 Failback and stability (runbook-complete)

- Steps: restore the primary path; timestamp recovery; observe 120 seconds with the S7 probe log running and `$TUNNEL_LIST_CMD` sampled every 15 s; record return time and any role flapping.
- Expected log: recovery timestamp, failback timestamp, 120 s stability trace with no role change after failback.
- Pass: no flapping in the 120 s window; return time recorded. Stop: flapping, defined as 3 or more role changes in total during the 120 s window (the initial failback counts as the first) - pin to the stable path per rollback owner and report; do not keep cycling.
- Cleanup: stop the probe logger; archive the scrubbed log; roles equal to S1 baseline or deviation recorded.

### S9 Restart recovery (incomplete: restart permission)

- Blocked unless the permission explicitly allows panel/agent restart on the test server. Owner: senior manager.
- Once allowed: record S1 state; restart only the named unit (`systemctl restart <unit-from-secure-record>`); poll `$PANEL_STATUS_CMD`/`$TUNNEL_LIST_CMD` every 10 s up to the window limit; record time to baseline state.
- Expected log: restart timestamp, status transitions, tunnel list returning to S1 roles, any manual repair step named.
- Pass: baseline restored without manual repair, or repair steps recorded. Stop: service not recovering after 3 attempts, or restart affecting anything beyond the test server: rollback owner takes over.
- Cleanup/rollback: restore baseline configuration from the P5 record if state diverged; verify against S1.

### S10 Benchmark repeatability and recommendation (runbook-complete)

- Steps: tabulate S3/S4 repetitions per method; compute spread against the 15% tolerance; compare the panel recommendation (if shown) with the independent iperf3 ranking; record agreement or disagreement with numbers.
- Expected log: per-method table, spread values, recommendation vs independent ranking, explicit statement that nothing was auto-applied.
- Pass: ranking stable across repetitions or variance explained. Stop: recommendation would change a live topology - record only, never apply in this window.
- Cleanup: none. Owner of an unexplained recommendation field: panel/agent owner.

### S11 Negative checksum/signing check (incomplete: explicit allowance)

- Blocked unless the permission explicitly allows it with throwaway material. Owner: senior manager. Real signing material is never used or altered.
- Once allowed: apply the throwaway wrong-checksum configuration in an isolated test entry; attempt bring-up once; capture the error.
- Expected log: tunnel stays `down` (or `unknown` if no entity created) with `failure_cause` recorded (`error` is not a shared-vocabulary status, PR #854), no tunnel `up`, error text scrubbed and containing no secret material.
- Pass: rejection as above, with the shared-vocabulary status and `failure_cause` recorded (TW-NETWORK-30). Stop immediately: tunnel reaches `up`, or any secret appears in errors/logs: quarantine the log, §6 stop order, report.
- Cleanup/rollback: delete the throwaway entry; verify absence in `$TUNNEL_LIST_CMD` and configuration listing.

## 4. Immediate stop conditions (any scenario)

Stop at once, run §6, and report to the manager when any of these holds:
- An effect could reach outside the named test server/peer, or a test listener is reachable from outside the test pair.
- Resource stop triggers (safety triggers, not acceptance thresholds): load average above the CPU count for 2 consecutive minutes, free memory below 10% of total, or log disk above 90% full, on either end.
- A secret, credential, or real user data appears in traffic or logs.
- Cleanup from a previous scenario cannot be verified.
- The same step fails three times. An attempt is one execution of the step as written; changing a variable starts a new step only with manager ruling, otherwise it counts toward the three.
- Clock synchronisation is lost on either end.
- The cleanup reserve begins (window end minus `CLEANUP_RESERVE_MIN`, default 15 minutes): start §6, start nothing new.
Silence is not an option: the stop, reason, and verification result are recorded the same window.

## 5. Evidence rules

- Timing claims cite both ends' timestamps and recorded clock offsets; without synchronised clocks a timing is reported as unmeasured, never estimated.
- Logs are scrubbed before sharing; an unscrubbable log is quarantined and reported, never shared.
- Every number traces to a log line or named measurement; no fabricated percentages or times.
- Unexecuted scenarios stay `not_executed` with the blocking input and its owner from §0.
- One result record per scenario with exactly these fields: scenario ID, method, repetitions, start/end in Tehran and UTC, `observed_at` per measurement, versions, raw values (null never written as 0), verdict (`passed` / `failed` / `measured_threshold_pending` / `not_executed`), `failure_cause` from a fixed vocabulary (`permission_missing`, `input_missing`, `tool_missing`, `tunnel_not_up`, `traffic_failed`, `resource_stop`, `clock_unsynchronised`, `cleanup_unverified`, `window_ended`, `other_named_in_record`), and scrubbed log links. Stale data is labelled with its `observed_at` and never presented as current.
- Log files are named `<scenario>-<method>-<end>-<UTC timestamp>.log` in `LOG_DIR`; after scrubbing, record each file's SHA-256 in the result record. Scrub check before sharing: search the file for credential/key/token patterns, real user data, and addresses outside the test pair; any hit quarantines the file (not shared, reported by name) until the manager rules.

## 6. Cleanup and rollback (end of window or any stop)

1. Stop traffic generators first (`iperf3`, probe loggers); verify no test process remains (`ps` filtered to the test tools, `ss -tulnp` for test ports).
2. Remove every impairment (link cut, loss/delay/jitter) and verify removal (`tc qdisc show`, firewall listing, or panel state, scrubbed).
3. Return tunnels to the P5 baseline roles, or tear down test tunnels created for the run (S2 procedure); delete throwaway entries (S11).
4. Remove test-only routes/firewall rules; restore originals from the P5 baseline record.
5. Verify absence item by item: no impairment rule, test process, test route, test firewall rule, or throwaway entry remains; `$PANEL_STATUS_CMD` and `$TUNNEL_LIST_CMD` match the S1 baseline.
6. Record cleanup verification per item: item, verification command, result, timestamp. Compare routes, listeners and tunnel roles against the P5 baseline record item by item; a difference is a failed verification, not a note.
7. Time-box: §6 steps 1-5 complete within the cleanup reserve. If any item is still unverified 10 minutes after §6 starts, or rollback itself fails, escalate at once to the rollback owner and senior manager with the named item; do not retry a failed rollback step more than three times, and do not start any further scenario. Any unverified element keeps the server out of further test use until the manager rules, with the rollback owner responsible for closure.

## 7. Exit criteria

- Every scenario is `passed`, `failed` with cause, or `not_executed` with reason and owner; none silently skipped.
- Cleanup verification (§6) complete, or unverified elements named and escalated.
- Report links scrubbed evidence (with SHA-256 per §5), states the exact denominator (executed / procedure-complete / blocked, of 11), and states what was not run and why.
- Execution of this runbook still waits for the separate permission (P2); merge of this document waits for the QA ruling. Green CI alone is not merge readiness.

## 8. Limited execution package (TW-NETWORK-15, preparation only)

- Author: Network & Lab Engineer, network/lab testing.
- Precondition state at finalisation (2026-12-30): no DevOps test-server update confirmation and no QA verification note for that update had been received in team-workspace messages up to that point, and no separate execution permission or secure-access grant for a window had been issued. This package therefore finalises preparation only. It does not authorise execution, no server was contacted, and every scenario remains `not_executed` (0 of 11 executed; 1 of 11 executable once gates below hold; 6 of 11 procedure-complete; 5 of 11 blocked on named inputs in §0).
- Connection information is never written in chat, this repository, a PR, or a log. Access, if ever granted, is only through the registered secure team-workspace route named in the permission.

### 8.1 Readiness checklist (all gates must hold before a window opens)

| Gate | Check | Owner | State required |
|---|---|---|---|
| G1 | DevOps test-server update completed and version manifest recorded (P1) | DevOps, manifest to QA | Manifest linked in the secure window record |
| G2 | QA verification of the updated server (versions observed, not assumed) | QA verifier | Written verification note; mismatch stops the window (S1) |
| G3 | Separate execution permission naming window, Iran test server, outside peer, methods, restart allowance (S9), negative-check allowance (S11), impairment method (S7/S8) | Senior manager | Every element named; a missing element blocks its scenarios only |
| G4 | Secure-access route confirmed by name, with no credential in chat/PR/log | Senior manager / access owner | Route name in the secure record |
| G5 | Mandatory pre-server simulation results linked, or written waiver (P4) | Network/lab, waiver by senior manager | Link or waiver in the secure record |
| G6 | Baseline snapshot plan, rollback owner, tester stop authority, log capture (P5-P8) | Rollback owner / tester | Named people and empty result records ready |
| G7 | §1 window variables filled in the secure record; blank variable blocks its scenarios | Tester with panel/agent owner inputs | No blank for any scenario claimed in scope |
| G8 | Core inputs for blocked scenarios in scope: S2 per-method bring-up/teardown, S5 probe semantics, S6 relay entry points | Core / panel-agent owner | Exact procedure or semantics supplied before the window, never improvised inside it |

### 8.2 Limited first-window order (only scenarios whose gates hold)

1. Preflight §2 in order (P1-P8, clock check, baseline, tool check, cleanup reserve). Any stop condition in §4 ends the window here.
2. S1 baseline health. A failure here blocks everything after it.
3. Only if a tunnel is already `up` in the S1 baseline (or S2 input G8 is supplied and S2 passes): S3 idle metrics, then S4 loaded metrics (three repetitions), per method, one method at a time.
4. Only if the permission names an impairment method other than `none`: S7 main-path outage/backup switch (60-second target), then S8 failback with 120-second stability observation.
5. S10 benchmark tabulation from S3/S4 data already collected; record recommendation agreement or disagreement, apply nothing.
6. S5, S6, S9, S11 run only when their §0 input and, where required, explicit permission allowance are present before the window opens. Otherwise each is recorded `not_executed` with its owner; none is added mid-window.
7. Cleanup/rollback §6 starts no later than window end minus `CLEANUP_RESERVE_MIN` (default 15), with item-by-item absence verification and escalation on any unverified item.

### 8.3 Data and logs required per scenario

- Result record with exactly the §5 fields (ID, method, repetitions, Tehran and UTC start/end, `observed_at`, versions, raw values with null never written as 0, verdict, `failure_cause`, scrubbed log links with SHA-256).
- Clock offsets from both ends beside every timing claim; unsynchronised clocks make timings unmeasured, never estimated.
- Raw probe/iperf3/status output in `LOG_DIR` under the §5 naming rule, scrubbed before sharing; a scrub hit quarantines the file and is reported by name.
- Denominator stated in the window report: executed, procedure-complete, and blocked, each of 11, plus what was not run and why. Green CI is not execution evidence and is not merge readiness; merge still needs the separate QA ruling, base `dev` only.

### 8.4 Alignment asks (Core and QA)

- Core / panel-agent owner: supply S2 per-method bring-up/teardown, S5 probe endpoint and authoritative result field, and S6 relay entry points (secure record only), or confirm they stay out of the first window.
- QA: supply the G2 verification note against the DevOps manifest (G1) and rule on the pending quality thresholds behind `measured_threshold_pending` (S3/S4); until then no quality pass is claimed.
- Senior manager: issue or withhold G3/G4 explicitly; silence is treated as no permission and no execution.

## 9. Phase-1 lab closure checklist (TW-NETWORK-17)

- Author: Network & Lab Engineer, network/lab testing.
- Scope of this closure: the network/lab preparation package only. It does not close phase 1 as a whole, does not merge anything, and does not execute any scenario. Merge remains only with a QA ruling, by the CEO's Muse, base `dev` only.
- Denominators, stated exactly and not blended: tunnel matrix 11 scenarios (executed 0, executable once §8.1 gates hold 1, procedure-complete 6, blocked 5 with owners in §0); status-contract gaps 7 rows in PR #854 (1 closed scoped, 2 partially closed, 4 open, Backend #1/#2 owners). Phase-1 items outside network/lab ownership (official screenshots, visual verification, Iran test-server update/verification) are not counted here and remain with their owners.
- Lab preparation is closed when all of the following hold, and each is checked in this package: matrix and runbook on a single branch to `dev` (PR #853), status-contract handover on its branch to `dev` (PR #854), readiness gates G1-G8 written with owners, limited first-window order fixed, stop/rollback and cleanup-verification criteria fixed, evidence/log schema fixed, and every unexecuted item labelled `not_executed` with its blocking input and owner.
- Remaining blockers to any execution, unchanged: DevOps update confirmation and manifest, QA verification and ruling, separate execution permission naming window/server/peer/methods, secure-access route, Core inputs for S2/S5/S6, and Backend code for status-contract rows 1-6. Until each lands, its scenarios stay `not_executed`; silence is not permission.
- Handover: the next action is the QA ruling on PR #853/#854. Defects from that ruling are closed on the same branches; no new PR is opened without manager notice.
