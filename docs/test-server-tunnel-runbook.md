# Test-server tunnel execution runbook (TW-NETWORK-10)

- Author: Quantum Network Lab, network/lab testing.
- Status: **preparation only. No server was activated and no live test was executed for this document.** Every scenario below is `not_executed` until a separate manager execution permission names the window, the Iran test server, and the outside peer, and access is through the registered secure-access route.
- Source matrix: `docs/test-server-tunnel-test-matrix.md` (TW-NETWORK-08, PR #853), scenarios S1-S11 and prerequisites P1-P8. This runbook turns that matrix into step-by-step execution instructions; it does not widen the scope.
- Approved defaults until recalibrated after a real Iran/outside baseline: 60-second backup-switch target, 120-second failback stability, 15% benchmark tolerance, three repetitions.

## 0. Readiness count (exact)

- Runbook-complete scenarios, executable as written once P1-P8 hold and the §1 variables are filled in the secure window record: **6 of 11** (S1, S3, S4, S7, S8, S10).
- Incomplete scenarios, blocked on a named input below: **5 of 11** (S2, S5, S6, S9, S11). They stay `not_executed` until their input arrives; do not improvise the missing detail inside the window.
- Executed scenarios: **0 of 11**. All remain `not_executed`.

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
8. Dry-run the stop order once with no impairment (§6 steps 1-5 read-only verification). Stop the window if absence verification cannot be performed.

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

- Steps, per method with tunnel `up` and no generated load: `ping -c 50 -i 0.2 <peer-test-address>` each direction; record RTT avg/min/max, jitter, loss from the summary line; capture panel-reported metrics at the same minute.
- Expected log: one summary line per direction per method, timestamps, clock offsets.
- Pass: complete metric set, or explicit null with reason per metric. Stop: loss on an idle path that also affects anything outside the test pair, or clock sync lost.
- Cleanup: none. Owner of a missing panel metric field: panel/agent owner.

### S4 Loaded metrics (runbook-complete)

- Steps, per method, three repetitions: start `iperf3 -s` on the receiving end (test port from the secure record), run `iperf3 -c <peer-test-address> -t 30` and the reverse `-R` run; during load repeat the S3 ping set; record `uptime` and `free -m` before/during/after.
- Expected log: iperf3 sender/receiver summaries per repetition, RTT/jitter/loss under load, CPU/RAM snapshots.
- Pass: complete set; spread across repetitions within 15% or variance explained in writing. Stop immediately: resource exhaustion threatening the server or anything sharing it; kill the load generator first (§6).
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

- Preconditions: primary and backup roles confirmed in S1; impairment method named in the permission (panel action preferred; host impairment only if explicitly permitted); observer logging on both ends.
- Steps: start a continuous timestamped probe (`ping -D -i 1 <peer-test-address>` logged to file) through the primary; record T0; cut the primary path by the permitted method; record when backup carries traffic (first successful probe plus `$TUNNEL_LIST_CMD` role change); record switch duration and loss window from the probe log.
- Expected log: T0, last primary success, first backup success, role-change timestamps on both ends, clock offsets.
- Pass: backup carries traffic within the 60-second target. Stop immediately: any effect outside the named server/peer, or backup not carrying traffic after 3 attempts: restore the primary (§6) and report.
- Cleanup/rollback: remove the cut/impairment, verify removal (`tc qdisc show` / firewall listing scrubbed, or panel state), confirm roles before S8.

### S8 Failback and stability (runbook-complete)

- Steps: restore the primary path; timestamp recovery; observe 120 seconds with the S7 probe log running and `$TUNNEL_LIST_CMD` sampled every 15 s; record return time and any role flapping.
- Expected log: recovery timestamp, failback timestamp, 120 s stability trace with no role change after failback.
- Pass: no flapping in the 120 s window; return time recorded. Stop: repeated flapping (3 role changes) - pin to the stable path per rollback owner and report; do not keep cycling.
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
- Expected log: clean `error` state, no tunnel `up`, error text scrubbed and containing no secret material.
- Pass: clean error as above. Stop immediately: tunnel reaches `up`, or any secret appears in errors/logs: quarantine the log, §6 stop order, report.
- Cleanup/rollback: delete the throwaway entry; verify absence in `$TUNNEL_LIST_CMD` and configuration listing.

## 4. Immediate stop conditions (any scenario)

Stop at once, run §6, and report to the manager when: an effect could reach outside the named test server/peer; resource exhaustion threatens the server; a secret, credential, or real user data appears in traffic or logs; cleanup from a previous scenario cannot be verified; the same step fails three times; clock synchronisation is lost; or the execution window ends. Silence is not an option: the stop, reason, and verification result are recorded the same window.

## 5. Evidence rules

- Timing claims cite both ends' timestamps and recorded clock offsets; without synchronised clocks a timing is reported as unmeasured, never estimated.
- Logs are scrubbed before sharing; an unscrubbable log is quarantined and reported, never shared.
- Every number traces to a log line or named measurement; no fabricated percentages or times.
- Unexecuted scenarios stay `not_executed` with the blocking input and its owner from §0.

## 6. Cleanup and rollback (end of window or any stop)

1. Stop traffic generators first (`iperf3`, probe loggers); verify no test process remains (`ps` filtered to the test tools, `ss -tulnp` for test ports).
2. Remove every impairment (link cut, loss/delay/jitter) and verify removal (`tc qdisc show`, firewall listing, or panel state, scrubbed).
3. Return tunnels to the P5 baseline roles, or tear down test tunnels created for the run (S2 procedure); delete throwaway entries (S11).
4. Remove test-only routes/firewall rules; restore originals from the P5 baseline record.
5. Verify absence item by item: no impairment rule, test process, test route, test firewall rule, or throwaway entry remains; `$PANEL_STATUS_CMD` and `$TUNNEL_LIST_CMD` match the S1 baseline.
6. Record cleanup verification per item. Any unverified element keeps the server out of further test use and is reported to the manager by name, with the rollback owner responsible for closure.

## 7. Exit criteria

- Every scenario is `passed`, `failed` with cause, or `not_executed` with reason and owner; none silently skipped.
- Cleanup verification (§6) complete, or unverified elements named and escalated.
- Report links scrubbed evidence and states what was not run and why.
- Execution of this runbook still waits for the separate permission (P2); merge of this document waits for the QA ruling. Green CI alone is not merge readiness.
