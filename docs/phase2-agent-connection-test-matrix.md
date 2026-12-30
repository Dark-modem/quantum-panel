# Phase 2 agent connection test matrix and lab scenarios (TW-NETWORK-21)

- Author: Network & Lab Engineer, network/lab testing.
- Status: **preparation only.** Phase 1 is not yet closed (53/56; official screenshots 0/109, visual confirmation, and the Iran test server remain), so nothing here has been executed. Every scenario is `not_executed` with the reason recorded in the gate table below.
- Scope: agent connection lifecycle — registration, disconnect/reconnect, and status reporting — plus the phase 2 lab scenarios that depend on it. Execution only on an authorised environment named in a separate manager permission; never on production, never with real user traffic or secrets.
- Related documents: `docs/test-server-tunnel-test-matrix.md` and `docs/test-server-tunnel-runbook.md` (PR #853, tunnel matrix S1-S11), `docs/status-contract-implementation-handover.md` (PR #854, status fields and gap owners). This matrix reuses their status vocabulary, thresholds, and stop rules; it does not redefine them.

## Gates before any execution

| # | Gate | Owner | Evidence required |
|---|---|---|---|
| G1 | Phase 1 closed by manager ruling | Senior manager | Ruling naming the closed denominator; QA ruling separate from green CI |
| G2 | Authorised environment named (lab or test server, window in Tehran time, peer) | Senior manager | Separate execution permission; no permission, no execution |
| G3 | Exact panel/agent/core commits and versions deployed | DevOps | Manifest tied to commit SHAs; results are recorded against these SHAs only |
| G4 | Status contract fields available or explicitly waived per scenario | Backend #1 / Backend #2 | `observed_at`, `stale_after_s`, `failure_cause`, shared vocabulary, `not_executed`, null-vs-zero and masking per PR #854 gap table |
| G5 | Rollback and cleanup owner named, stop criteria briefed | Network & Lab Engineer | Named owner present in the window; cleanup verified after each scenario |

## Agent connection matrix

Acceptance for every row: the observed status sequence matches the expected sequence within the stated time, timestamps are RFC 3339 UTC with millisecond precision from a synchronised clock, unmeasured metrics are `null` with a reason (never `0`), and no secret or unmasked IP reaches the browser or the evidence. A row that cannot run stays `not_executed` with its reason; it is never reported as passed.

| # | Scenario | Expected status sequence | Acceptance criterion | Owner |
|---|---|---|---|---|
| A1 | Fresh agent registration against the panel | `unknown` -> `provisioning` -> `up` | Agent appears once, with version and commit in the manifest; first `observed_at` within 60 s of registration | Network & Lab Engineer |
| A2 | Registration with invalid or expired credential | stays `unknown`, no entity created | Rejection logged with `failure_cause` taxonomy label or `unknown`; no partial agent, no secret in logs | Backend #1 |
| A3 | Duplicate registration (same agent identity twice) | single entity, `up` | No duplicate rows; second registration is idempotent or explicitly rejected with reason | Backend #1 |
| A4 | Clean agent disconnect (graceful stop) | `up` -> `down` | `down` within 30 s (no successful probe rule); last metrics marked stale past `stale_after_s`, never shown fresh | Network & Lab Engineer |
| A5 | Ungraceful disconnect (process kill / network cut) | `up` -> `down` at the 30 s silence bound (intermediate `degraded` only if probe/traffic data proves a degraded threshold sustained 30 s first; TW-NETWORK-30) | Same 30 s bound; `failure_cause` is a taxonomy label or `unknown`, never a guessed narrower cause | Network & Lab Engineer |
| A6 | Reconnect after disconnect, same identity | `down` -> `recovering` -> `up` | `up` only after 15 s below degraded thresholds; history shows the gap, not a silent join | Network & Lab Engineer |
| A7 | Reconnect with changed version/commit | `down` -> `recovering` -> `up` | Manifest updated to the new exact commit; version change visible in status payload | DevOps |
| A8 | Flapping connection (repeated connect/disconnect) | transitions recorded, no stuck state | Every transition timestamped; no status outside the shared vocabulary; alert/state does not latch wrongly | Backend #1 |
| A9 | Status staleness: agent stops reporting but stays connected | `up` -> stale marking (a marking, not a status) and `down` at 30 s without a report; the two may coincide (TW-NETWORK-30) | Past `stale_after_s` (30 s; age equal to 30 s still fresh) last value shown stale with age while displayed, never silently fresh; both timestamps recorded, no minimum stale interval required | Backend #2 |
| A10 | Degraded link (loss >= 3%, RTT >= 2x baseline, or jitter >= 30 ms, sustained 30 s) | `up` -> `degraded` -> `up` | Thresholds trigger at the approved boundaries; recovery only after 15 s below thresholds | Network & Lab Engineer |
| A11 | Clock skew between agent and panel | status still ordered and honest | Skew detected and recorded; `observed_at` never from an unsynchronised clock presented as exact | Backend #1 |
| A12 | Panel restart with agents connected | agents `recovering` -> `up`, or explicit `down` | No agent lost or duplicated after restart; re-registration follows A3/A6 rules | DevOps |
| A13 | Agent restart (only if the window explicitly allows it) | `up` -> `down` -> `recovering` -> `up` | Baseline restored without manual repair, or repair steps recorded | Senior manager (permission), Network & Lab Engineer (run) |
| A14 | Disabled agent | `disabled` | Disabled agent emits no traffic and is excluded from up/degraded/down counts | Backend #1 |
| A15 | Masking and honesty check across A1-A14 evidence | n/a | Scrubbing test: no secret, credential, or unmasked IP in any browser payload or evidence link; unexecuted rows serialize as `not_executed` with reason | Backend #2, QA verification |

## Phase 2 lab scenarios depending on this matrix

| # | Scenario | Depends on | Owner |
|---|---|---|---|
| L1 | Tunnel matrix S1-S11 re-run with agent status recorded per scenario | A1, A4-A6, A9, A10; PR #853 runbook gates | Network & Lab Engineer |
| L2 | Backup tunnel switch and failback observed through agent status | A6, A10; 60 s switch / 120 s failback targets until recalibrated | Network & Lab Engineer |
| L3 | Benchmark repeatability (15% tolerance, three repetitions) with stale/null honesty | A9, A15 | Network & Lab Engineer, Backend #2 |
| L4 | Multi-agent lab: several agents registering, disconnecting, reconnecting in one window | A3, A8, A12 | DevOps (environment), Network & Lab Engineer (run) |
| L5 | QA verification pass over A1-A15 and L1-L4 evidence | All rows executed or `not_executed` with reason | QA |

## Stop criteria

Stop at once, run cleanup/rollback, and report to the manager when: an effect could reach outside the authorised environment; a secret, credential, or real user data appears in traffic, logs, or evidence; cleanup from a previous scenario cannot be verified; the same step fails three times; clock synchronisation is lost; or the execution window ends. Silence is not an option: the stop, reason, and verification result are recorded in the same window.

## Evidence and denominator

- Prepared: 15/15 agent scenarios (A1-A15) and 5/5 phase 2 lab scenarios (L1-L5), each with an owner and acceptance criterion.
- Executed: 0/20. All remain `not_executed` until gates G1-G5 hold.
- Evidence per executed scenario: exact panel/agent/core commit SHAs, status sequence with `observed_at` timestamps, pass/fail against the row's acceptance criterion, and cleanup verification. Green CI alone is not merge readiness; a separate QA ruling is required, and merging is by the CEO's Muse.
- Tests for this document: documentation only, no code change; tests not run.

## Reconciliation note (TW-NETWORK-30)

- Author: Network & Lab Engineer, network/lab testing, 2026-12-30. Acceptance for A5/A9 timing, `failover` (tunnel entity in L2, recorded separately from agent status), the two `failure_cause` vocabularies, the S1-S11 sub-denominator inside L1, Core inputs S2/S5/S6, and the corrected Backend dependency mapping per scenario are fixed in PR #856 (TW-NETWORK-30 section) against PR #853 and PR #854; where this matrix reads looser, that section governs. Documentation only; executed 0/20, all `not_executed`.
