# Phase 2 agent connection limited lab execution package (TW-NETWORK-25)

- Author: Network & Lab Engineer, network/lab testing.
- Status: **final preparation package only, nothing executed.** Executed 0/20. Every scenario A1-A15 and L1-L5 below is `not_executed` with its reason, because no separate execution permission naming an authorised environment and window, no deployed-commit manifest, and no phase-1/QA closure ruling are evidenced at package time. Simulation was not run and is not a substitute for real execution.
- Sources: `docs/phase2-agent-connection-test-matrix.md` (TW-NETWORK-21) and `docs/phase2-agent-connection-lab-checklist.md` (TW-NETWORK-23) in this pull request. This package fixes the limited first-window scope, order, entry/exit gates, stop criteria, owners, and required evidence; it does not redefine thresholds or status vocabulary.
- Hard boundary: execution only on the authorised lab/test-server environment named in a separate manager permission, reached only by the secure-access route. No connection detail, credential, secret, or unmasked IP appears in chat, this document, a pull request, or a log; such values live only in the secure window record. Pull requests go to `dev` only, never `main`. Green CI alone is not merge readiness; a separate QA ruling is required and merging is by the CEO's Muse.

## Limited first-window scope

- One lab agent identity, one variable at a time, scenarios in the wave order below. A wave starts only when every row it depends on has a recorded verdict (`passed`, `failed` with cause, or `not_executed` with reason and owner); a `failed` or stopped row blocks dependent rows until the manager rules otherwise.
- Wave 0 (entry, no scenario): gates G1-G5 evidenced, baseline snapshot, clock offsets, log capture, empty evidence record per row.
- Wave 1 (core lifecycle): A1 -> A3 -> A4 -> A6 -> A9 -> A14. This is the limited window if permission covers nothing more.
- Wave 2 (negative and impairment, each only if named in the permission): A2, A5, A8, A10, A11, in that order.
- Wave 3 (change and restart, each only if explicitly permitted): A7, A13, A12, in that order (agent before panel).
- Wave 4 (close-out of agent rows): A15 scrub and `not_executed` serialisation check over all A-row evidence collected.
- Wave 5 (lab rows, only after their A-row dependencies pass): L1, L2, L3, L4 in that order, then L5 QA ruling. L-rows are not part of a limited first window unless the permission says so explicitly.
- Any row outside the permitted scope stays `not_executed` with reason "outside permitted window scope" and its owner; it is never silently skipped or rendered as passed.

## Entry gates (all must hold, else do not start)

| Gate | Prerequisite | Evidence required before start | Owner |
|---|---|---|---|
| G1 | Phase-1 closure ruling and separate QA ruling recorded, denominator named | Ruling link and exact denominator in the window record | Senior manager, QA |
| G2 | Separate execution permission: environment, window (Tehran and UTC), peer, allowed actions, restart/impairment explicitly in or out | Permission record; secure-access route confirmed without writing connection details anywhere else | Senior manager |
| G3 | Deployed panel/agent/core tied to exact commit SHAs and versions | DevOps manifest; results recorded against those SHAs only | DevOps |
| G4 | Status-contract fields present or waived per scenario in writing (`observed_at`, `stale_after_s`, `failure_cause`, shared vocabulary, `not_executed`, null-vs-zero, masking) | Field check or written waiver per affected row | Backend #1/#2 |
| G5 | Rollback/cleanup owner present, stop criteria briefed, stop authority confirmed without waiting for approval | Named owner in window record; baseline snapshot taken | Network & Lab Engineer |

## Stop criteria

Stop at once, clean up/roll back, verify cleanup, and report to the manager in the same window when any of these occurs: an effect could reach outside the authorised environment; a secret, credential, real user data, or unmasked IP appears in traffic, logs, browser payload, or evidence; cleanup from a previous scenario cannot be verified; the same step fails three times; clock synchronisation is lost; status is emitted outside the shared vocabulary or an unexecuted row renders as passed; a deployed commit differs from the G3 manifest; or the execution window ends. Per-scenario stop criteria in the TW-NETWORK-23 checklist add to this list and never replace it. The stop, its reason, affected rows marked `not_executed`, and cleanup verification are recorded in the same window; silence is not an option.

## Owner and required evidence per scenario

Common evidence for every row: scenario ID; start/end (Tehran and UTC); panel/agent/core commit SHAs; prerequisite evidence; steps actually run; observed status sequence with `observed_at` (RFC 3339 UTC, millisecond precision); raw values (`null` with reason when unmeasured, never `0`); verdict (`passed`, `failed` with cause, or `not_executed` with reason and owner); cleanup verification; scrubbed evidence link.

| ID | Wave | Owner | Row-specific evidence required in addition to the common record | Status at package time |
|---|---|---|---|---|
| A1 | 1 | Network & Lab Engineer | Registration-to-`up` timing, first `observed_at` within 60 s, single entity, version vs manifest | `not_executed` (G1-G5 not evidenced) |
| A2 | 2 | Backend #1 | Rejection with `failure_cause` label or `unknown`, zero entities created, scrubbed log excerpt | `not_executed` (G1-G5 not evidenced; invalid-credential attempt not permitted yet) |
| A3 | 1 | Backend #1 | Entity count before/after second registration, idempotent-or-rejected outcome with reason | `not_executed` (G1-G5 not evidenced) |
| A4 | 1 | Network & Lab Engineer | Graceful-stop to `down` timing within 30 s, stale marking past `stale_after_s` | `not_executed` (G1-G5 not evidenced) |
| A5 | 2 | Network & Lab Engineer | Named impairment/kill method from permission, transition timings, `failure_cause` honesty | `not_executed` (G1-G5 not evidenced; impairment not permitted yet) |
| A6 | 1 | Network & Lab Engineer | Recovery sequence and 15 s stability before `up`, history gap visible, single entity | `not_executed` (G1-G5 not evidenced) |
| A7 | 3 | DevOps | Old/new version and exact commits, manifest update, version visible in payload | `not_executed` (G1-G5 not evidenced; deploy change not permitted yet) |
| A8 | 2 | Backend #1 | Fixed flap cadence, every transition timestamped, no latched or dropped state | `not_executed` (G1-G5 not evidenced) |
| A9 | 1 | Backend #2 | Pause method, stale age past 30 s shown stale never fresh, resume recovery | `not_executed` (G1-G5 not evidenced) |
| A10 | 2 | Network & Lab Engineer | Baseline RTT/loss/jitter, one impairment variable at a time at approved thresholds, 15 s recovery | `not_executed` (G1-G5 not evidenced; impairment not permitted yet) |
| A11 | 2 | Backend #1 | Approved skew amount, detection record, resync verification, no exact claim while skewed | `not_executed` (G1-G5 not evidenced; clock skew not permitted yet) |
| A12 | 3 | DevOps | Pre/post-restart agent list diff, no lost or duplicated agent, baseline restored | `not_executed` (G1-G5 not evidenced; panel restart not permitted yet) |
| A13 | 3 | Senior manager (permission), Network & Lab Engineer (run) | Full `up`->`down`->`recovering`->`up` sequence, baseline restored, any repair steps | `not_executed` (G1-G5 not evidenced; agent restart not permitted yet) |
| A14 | 1 | Backend #1 | Disabled state, zero traffic from disabled agent, excluded from up/degraded/down counts | `not_executed` (G1-G5 not evidenced) |
| A15 | 4 | Backend #2, QA verification | Scrub check over every payload/evidence link, `not_executed` serialisation with reasons | `not_executed` (depends on A1-A14 evidence) |
| L1 | 5 | Network & Lab Engineer | S1-S11 verdicts per PR #853 runbook, each with agent status sequence attached | `not_executed` (depends on A-rows and #853 gates) |
| L2 | 5 | Network & Lab Engineer | Backup switch vs 60 s target, failback only after 120 s stable, via agent status | `not_executed` (depends on A6/A10) |
| L3 | 5 | Network & Lab Engineer, Backend #2 | Three benchmark repetitions, spread vs 15% tolerance, stale/null honesty | `not_executed` (depends on A9/A15) |
| L4 | 5 | DevOps (environment), Network & Lab Engineer (run) | Multi-agent counts and identities at every step, no duplicates/losses | `not_executed` (depends on A3/A8/A12) |
| L5 | 5 | QA | QA ruling separate from green CI, ready/not-ready rows named, defects to owners | `not_executed` (depends on all rows) |

## Exit criteria and handover

- Denominator stated exactly: executed rows with verdicts plus `not_executed` rows with reason and owner, of 20. No row omitted.
- Cleanup verified against the Wave 0 baseline snapshot after each scenario and at window end; lab agents left in the agreed end state; log capture closed; evidence scrubbed before linking.
- Defects are fixed on the same existing branches; no new pull request without manager notice. Next action after execution is the L5 QA ruling; merge readiness requires that ruling, not green CI alone.
- Tests for this document: documentation only, no code change; tests not run, with that reason. No simulation or server execution was performed for TW-NETWORK-25.
