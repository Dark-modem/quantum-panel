# Phase 2 agent connection: acceptance, stop criteria, and Backend dependencies (TW-NETWORK-28)

- Author: Network & Lab Engineer, network/lab testing.
- Status: **preparation only, nothing executed.** Executed 0/20; every scenario A1-A15 and L1-L5 is `not_executed`. No server execution, simulation, installation, or code change was performed for TW-NETWORK-28, and none is authorised by this document.
- Purpose: one unambiguous start package for phase 2 once phase 1 is closed, consolidating TW-NETWORK-21 (matrix, PR #855), TW-NETWORK-23 (lab checklist, PR #855), TW-NETWORK-25 (limited execution package, PR #855), and the status-contract gap reconciliation in PR #854. This document fixes denominators, acceptance, stop criteria, and Backend dependencies; it does not redefine thresholds or status vocabulary, and it does not widen any earlier scope.
- Phase order (manager ruling, restated so the start is unambiguous): first the backlog, then phase 1 completion (53/56; official screenshots 0/109, visual confirmation, and the Iran test server remain). Phase 2 execution starts only after that closure. Pull requests go to `dev` only, never `main`; name/role appears in the PR title or a comment; green CI alone is not merge readiness and a separate QA ruling is required; merging is by the CEO's Muse, the manager does not merge.

## Exact output denominator

| Output | Denominator | State at TW-NETWORK-28 |
|---|---|---|
| Agent connection scenarios A1-A15, each with owner, expected status sequence, and acceptance criterion | 15 | 15/15 prepared, 0/15 executed, 15/15 `not_executed` with reason |
| Phase 2 lab scenarios L1-L5, each with dependencies and owner | 5 | 5/5 prepared, 0/5 executed, 5/5 `not_executed` with reason |
| Total scenarios | 20 | 20/20 prepared, 0/20 executed |
| Entry gates G1-G5, each with owner and required evidence | 5 | 0/5 evidenced for execution |
| Execution waves 0-5 (entry, core lifecycle, negative/impairment, change/restart, A-row close-out, lab rows + QA) | 6 | 6/6 defined, 0/6 started |
| Status-contract gap rows (PR #854) | 7 | 1 closed (scoped), 2 partially closed, 4 open |
| Documents in the phase 2 package on PR #855 (matrix, checklist, limited execution package) plus this consolidation | 4 | 4/4 prepared, awaiting QA ruling, not merge-ready before it |

No output outside this denominator is claimed. A row that cannot run stays in the denominator as `not_executed` with reason and owner; it is never dropped, silently skipped, or rendered as passed.

## Scenario acceptance (summary; full rows in PR #855)

Common acceptance for every executed row: observed status sequence matches the expected sequence within the stated time; timestamps are RFC 3339 UTC with millisecond precision from a synchronised clock; unmeasured metrics are `null` with a reason, never `0`; no secret, credential, or unmasked IP reaches the browser or the evidence; cleanup is verified against the Wave 0 baseline; verdict is exactly one of `passed`, `failed` with cause, or `not_executed` with reason and owner.

| ID | Wave | Acceptance in one line | Owner |
|---|---|---|---|
| A1 | 1 | Fresh registration `unknown` -> `provisioning` -> `up`, single entity, first `observed_at` within 60 s, version/commit vs manifest | Network & Lab Engineer |
| A2 | 2 | Invalid/expired credential rejected, no entity created, `failure_cause` label or `unknown`, no secret in logs | Backend #1 |
| A3 | 1 | Duplicate registration stays a single `up` entity; idempotent or explicitly rejected with reason | Backend #1 |
| A4 | 1 | Graceful stop reaches `down` within 30 s; last metrics stale past `stale_after_s`, never fresh | Network & Lab Engineer |
| A5 | 2 | Ungraceful disconnect reaches `down` within 30 s; `failure_cause` honest, never a guessed narrower cause | Network & Lab Engineer |
| A6 | 1 | Reconnect `down` -> `recovering` -> `up` only after 15 s below degraded thresholds; history gap visible | Network & Lab Engineer |
| A7 | 3 | Reconnect with changed version/commit updates the manifest; new exact commit visible in payload | DevOps |
| A8 | 2 | Flapping records every transition timestamped, no stuck/latched state, no status outside the shared vocabulary | Backend #1 |
| A9 | 1 | Reporting pause marks stale past 30 s with age, then `down`; never silently fresh | Backend #2 |
| A10 | 2 | Degraded at loss >= 3%, RTT >= 2x baseline, or jitter >= 30 ms sustained 30 s; recovery after 15 s below thresholds | Network & Lab Engineer |
| A11 | 2 | Clock skew detected and recorded; `observed_at` from an unsynchronised clock never presented as exact | Backend #1 |
| A12 | 3 | Panel restart loses and duplicates no agent; agents `recovering` -> `up` or explicit `down` | DevOps |
| A13 | 3 | Agent restart `up` -> `down` -> `recovering` -> `up`, baseline restored or repair steps recorded | Senior manager (permission), Network & Lab Engineer (run) |
| A14 | 1 | Disabled agent emits no traffic and is excluded from up/degraded/down counts | Backend #1 |
| A15 | 4 | Scrub check over all A1-A14 evidence: no secret/unmasked IP; unexecuted rows serialise as `not_executed` with reason | Backend #2, QA verification |
| L1 | 5 | Tunnel matrix S1-S11 re-run per PR #853 runbook, agent status sequence attached per S-row | Network & Lab Engineer |
| L2 | 5 | Backup switch within the 60 s target, failback only after 120 s stable, both via agent status | Network & Lab Engineer |
| L3 | 5 | Benchmark three repetitions, spread vs 15% tolerance, stale/null honesty | Network & Lab Engineer, Backend #2 |
| L4 | 5 | Multi-agent register/disconnect/reconnect with counts and identities exact at every step | DevOps (environment), Network & Lab Engineer (run) |
| L5 | 5 | QA ruling separate from green CI, ready/not-ready rows named, defects returned to owners | QA |

Wave order is fixed: Wave 0 entry gates, Wave 1 A1 -> A3 -> A4 -> A6 -> A9 -> A14, Wave 2 A2, A5, A8, A10, A11 (each only if named in the permission), Wave 3 A7, A13, A12 (each only if explicitly permitted), Wave 4 A15, Wave 5 L1-L4 then L5. A wave starts only when every row it depends on has a recorded verdict; a `failed` or stopped row blocks dependent rows until the manager rules otherwise.

## Entry gates (all five, else do not start)

| Gate | Requirement | Owner |
|---|---|---|
| G1 | Phase 1 closed by manager ruling naming the closed denominator, plus the separate QA ruling | Senior manager, QA |
| G2 | Separate execution permission naming environment, window (Tehran and UTC), peer, and allowed actions, with restart/impairment explicitly in or out | Senior manager |
| G3 | Deployed panel/agent/core tied to exact commit SHAs and versions in a manifest; results recorded against those SHAs only | DevOps |
| G4 | Status-contract fields present, or waived per scenario in writing (see Backend dependencies below) | Backend #1/#2 |
| G5 | Rollback/cleanup owner present, stop criteria briefed, stop authority confirmed without waiting for approval | Network & Lab Engineer |

## Stop criteria

Stop at once, clean up/roll back, verify cleanup, and report to the manager in the same window when any of these occurs: an effect could reach outside the authorised environment; a secret, credential, real user data, or unmasked IP appears in traffic, logs, browser payload, or evidence; cleanup from a previous scenario cannot be verified; the same step fails three times (then register the problem and wait for manager review); clock synchronisation is lost; status is emitted outside the shared vocabulary or an unexecuted row renders as passed; a deployed commit differs from the G3 manifest; or the execution window ends. Per-scenario stop criteria in the TW-NETWORK-23 checklist add to this list and never replace it. The stop, its reason, affected rows marked `not_executed`, and cleanup verification are recorded in the same window; silence is not an option.

## Backend dependencies (from PR #854 gap reconciliation)

Gate G4 is satisfied per scenario only when the rows that scenario depends on are closed on `dev` with their contract tests, or explicitly waived in writing for that scenario. Waiving a row does not close it and does not change the 7-row denominator (1 closed scoped, 2 partially closed, 4 open).

| # | Dependency | State | Owner | Scenarios blocked until closed or waived |
|---|---|---|---|---|
| 1 | Per-entity `observed_at`, RFC 3339 UTC, millisecond precision, synchronised clock | Open | Backend #1; Backend #2 for dashboard surfaces | A1, A4-A6, A8-A11, L1-L4 (any row asserting timing or sequence) |
| 2 | `stale_after_s` (30 s status, 120 s benchmark summary) with stale marking and age in both paths | Open | Backend #1; Backend #2 for dashboard/benchmark | A4, A6, A9, L3 |
| 3 | `failure_cause` taxonomy label or `unknown` on every non-`up` transition | Open | Backend #1 | A2, A5, A8 |
| 4 | Shared status vocabulary as entity status plus degraded/down/recovery thresholds at exact boundaries and sustain times | Partially closed | Backend #1, coverage Backend #2 | A1, A3, A6, A10, A12-A14, L2, L4 |
| 5 | `not_executed` with reason serialised in code, never rendered as `passed` | Open | Backend #2, coverage Backend #1 | A15, L5, and honest reporting of every unexecuted row |
| 6 | Null-versus-zero in every status/benchmark path, and secret/unmasked-IP scrubbing of browser payloads | Partially closed | Backend #1 (masking), Backend #2 (null contracts) | A2, A15, L3 |
| 7 | `contract_version` / `data_state` envelope | Closed for overview/dashboard scope | Backend #2 | None for overview/dashboard; reopens for any new status surface until it carries the envelope |

Backend PRs #221, #485, and #497 were still open and dirty at the last reconciliation, so their age/`generated_at` naming is not counted as closing any row above. Implementation belongs to the named Backend owners; this document changes no code and closes no Backend row.

## Exit and handover

- Exit denominator is stated exactly: executed rows with verdicts plus `not_executed` rows with reason and owner, of 20. No row omitted.
- Cleanup verified against the Wave 0 baseline after each scenario and at window end; evidence scrubbed before linking; no connection detail, credential, secret, or unmasked IP in chat, documents, pull requests, or logs.
- Next action after any execution window is the L5 QA ruling; merge readiness requires that ruling, not green CI alone. Defects are fixed on the same existing branches; no new pull request without manager notice.
- Tests for this document: documentation only, no code change; tests not run, with that reason. No simulation or server execution was performed for TW-NETWORK-28; all 20 scenarios remain `not_executed`.

## Cross-document reconciliation (TW-NETWORK-30)

- Author: Network & Lab Engineer, network/lab testing. Reconciled 2026-12-30 against PR #853 (tunnel matrix S1-S11 + runbook, head `68b7739f`), PR #854 (status-contract gaps, head `19e4bf73`), and PR #855 (A1-A15/L1-L5, head `37e540b0`), all open to `dev` `16b5fcdb`. Documentation only: no server, simulation, installation, or code change; executed stays 0/20 and 0/11, every row `not_executed`. This section closes documentation gaps only; it closes no Backend/Core code row and does not make any PR merge-ready before the QA ruling.
- Denominator, no double count: L1 is 1 of the 20 phase 2 rows and contains the S1-S11 sub-denominator of PR #853 (11 rows: 0/11 executed, 1/11 executable once gates hold (S1), 6/11 procedure-complete, 5/11 blocked on named inputs). S-rows are never added to the 20, and the 20 are never added to the 11. The 7 status-contract rows of PR #854 (1 closed scoped, 2 partially closed, 4 open) are a third, separate denominator.

### Vocabulary and timing rulings (supersede any looser reading in #853/#855)

1. Entity status is only the shared vocabulary of PR #854: `unknown`, `provisioning`, `up`, `degraded`, `failover`, `down`, `recovering`, `disabled`. `error` (former S11 wording in PR #853, corrected on that branch in TW-NETWORK-30) is not a status: a rejected throwaway configuration leaves the tunnel `down` (or `unknown` if no entity was created) with a `failure_cause`. `measured_threshold_pending` is a result verdict, never an entity status. Stale marking is a marking with age, never a status value.
2. `failover` belongs to the tunnel entity during a backup switch (S7/L2), not to the agent entity: in L2 the agent status sequence and the tunnel `failover` -> `up` (backup) sequence are recorded separately, each with `observed_at`. If `failover` is not emitted, gap row 4 of PR #854 is not closed for L2/S7 and the switch-time claim needs a written waiver naming that row.
3. A5 timing: an ungraceful disconnect with no successful probe/traffic goes `up` -> `down` at the 30 s silence bound; an intermediate `degraded` is accepted only when probe/traffic data actually proves a degraded threshold sustained 30 s before the silence bound. Absence of data is never rendered as `degraded`.
4. A9 timing: stale marking applies once age exceeds `stale_after_s` (30 s; age equal to 30 s is still fresh, per PR #854 boundary table) and `down` applies at 30 s without a successful probe/report. The two can therefore coincide: acceptance is that the last value is never shown fresh past `stale_after_s`, is shown stale with age while displayed, and the entity reaches `down`; no minimum observable stale interval is required, and both timestamps are recorded.
5. Two `failure_cause` vocabularies, kept apart: the entity `failure_cause` is the Backend taxonomy label or `unknown` (PR #854 row 3, owner Backend #1). The fixed list in PR #853 runbook section 5 (`permission_missing`, `input_missing`, `tool_missing`, `tunnel_not_up`, `traffic_failed`, `resource_stop`, `clock_unsynchronised`, `cleanup_unverified`, `window_ended`, `other_named_in_record`) is the lab result-record cause for why a scenario did not pass or did not run. An S-row/L1 record carries both fields under those names; neither vocabulary substitutes for the other.
6. Gap row 7 envelope scope: `contract_version`/`data_state` are closed only for overview/dashboard. The phase 2 agent-connection status payload is a new surface, so for every A-row that reads that payload row 7 is reopened for that surface until Backend #2 carries the envelope there or waives it in writing per scenario. The earlier "none blocked" reading applies to overview/dashboard only.

### Corrected dependency mapping (replaces the blocked-scenario lists above where they differ)

Gate G4 is met per scenario only when every row mapped to it below is closed on `dev` with contract tests, or waived in writing for that scenario. A waiver closes nothing and changes no denominator.

| # | Dependency (PR #854) | Owner | Scenarios blocked until closed or waived |
|---|---|---|---|
| 1 | Per-entity `observed_at`, RFC 3339 UTC ms, synchronised clock | Backend #1; Backend #2 dashboard | A1-A15 and L1-L4: common acceptance asserts a timestamped sequence on every executed row (A2 rejection time, A3 duplicate outcome, A7 manifest change, A12-A14 transitions, A15 evidence included) |
| 2 | `stale_after_s` + stale marking with age, both paths | Backend #1; Backend #2 dashboard/benchmark | A4, A5, A6, A9, A12, L1 (S3/S4 stale labelling), L3 |
| 3 | Entity `failure_cause` taxonomy label or `unknown` on every non-`up` transition | Backend #1 | A2, A4, A5, A6, A8, A9, A10, A12, A13, L1 (S6/S11), L2 |
| 4 | Shared vocabulary as entity status incl. `failover`, thresholds at exact boundaries/sustain | Backend #1, coverage Backend #2 | A1-A14, L1, L2, L4 (every row asserting a status sequence or counts; A15 verifies it over evidence) |
| 5 | `not_executed` with reason serialised, never rendered `passed` | Backend #2, coverage Backend #1 | A15, L5, and honest reporting of every unexecuted A/L/S row |
| 6 | Null-versus-zero in every status/benchmark path; secret/unmasked-IP scrubbing | Backend #1 masking, Backend #2 null contracts | A1 (metrics null before `up`), A2, A4, A9, A10, A15, L1 (S2-S4), L3 |
| 7 | `contract_version`/`data_state` envelope on the agent status surface (new surface, see ruling 6) | Backend #2 | A1, A3, A6, A7, A12, A14, L4 (rows reading the agent payload/counts); overview/dashboard remain closed |

### Core / panel-agent dependencies inside L1 (from PR #853 section 0)

| S-row | Missing input | Owner | Effect on phase 2 |
|---|---|---|---|
| S2 | Per-method tunnel bring-up/teardown procedure (exact panel action/command per ctunnel method) | Core/panel-agent owner, confirmed by senior manager | Blocks L1 rows S2-S4, S7, S8, S10 unless a tunnel is already `up` in the S1 baseline; L2 backup roles likewise need this input |
| S5 | Probe-through endpoint/semantics and expected result field | Core/panel-agent owner | Blocks S5 verdict in L1; probe-vs-independent comparison cannot be judged without it |
| S6 | Relay entry points per method (TCP/UDP, secure record only) | Core/panel-agent owner | Blocks S6 verdict in L1 |
| S9 | Explicit panel/agent restart permission in the window | Senior manager | S9 `not_executed` without it; A12/A13 permissions are separate and do not substitute |
| S11 | Explicit allowance for the negative checksum/signing check | Senior manager | S11 `not_executed` without it; expected state per ruling 1 above |

No other network/lab decision is pending for QA: thresholds, vocabulary, denominators, owners, and stop criteria above are final until recalibration after a real Iran/outside baseline. Remaining blockers are Backend code rows 1-7 (owners above), Core inputs S2/S5/S6, manager permissions S9/S11 and gates G1/G2, and the QA ruling itself. Tests: documentation only, tests not run for that reason; CI on this head is documentation evidence only, not merge readiness.
