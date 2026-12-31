# Limited execution readiness package for TW-NETWORK-27 (TW-NETWORK-74)

- Author: Network & Lab Engineer, network/lab testing.
- Status: **readiness package only. Nothing in this document authorises execution, and no server was contacted or executed on for this document.** All tunnel-matrix scenarios remain `not_executed` (0/11 executed, 11/11 `not_executed`).
- Purpose: finalise the limited-execution package for TW-NETWORK-27 so that, the moment (a) QA verification of the Iran test server (TW-QA-21) and (b) completion of TW-DEVOPS-08 are both evidenced, and (c) the senior manager gives explicit execution permission, the window can start without delay or improvisation: exact step order, precondition per step, rollback and cleanup per step, stop criteria, and the owner of every step (Network / DevOps / QA, plus senior manager and panel/agent owner where only they can supply an input).
- Connection information is never written in chat, this repository, a pull request, or a log. Access, when granted, is read only from the secure access route named for that task, inside the window, and is never copied into evidence.
- Builds on: `docs/test-server-tunnel-test-matrix.md` and `docs/test-server-tunnel-runbook.md` (PR #853, gates P1-P8/G1-G8, scenario steps, stop conditions, cleanup section 6), `docs/tunnel-matrix-acceptance-evidence-tw-network-73.md` (PR #859, per-scenario pass/fail/stop criteria and evidence bundle E0), and `docs/scenario-thresholds-and-result-template.md` on `dev` (approved defaults). Pull requests go to `dev` only, never `main`; green CI alone is not merge readiness; a separate QA ruling governs merging, by the CEO's Muse. Phase 1 remains 53/56.

## 1. Entry gates: all must hold before Step 1

If any gate is missing, the window does not open, the missing gate is reported with its owner, and every scenario stays `not_executed`. Silence is not permission and is not completion evidence.

| Gate | Required evidence before the window opens | Owner |
|---|---|---|
| E1 TW-DEVOPS-08 complete | Written completion evidence naming the Iran test-server update finished and the exact panel/agent/core versions and commit SHAs deployed (version manifest). Note: older documents name this DevOps update TW-DEVOPS-07; if TW-DEVOPS-08 is a different or additional item, the manager/QA reconciliation of the two names is recorded here before the window, not assumed | DevOps |
| E2 TW-QA-21 QA verification | Written QA verification note for the Iran test server against the E1 manifest: versions observed (not assumed), server ready for the limited matrix. A version mismatch stops the window at S1 | QA |
| E3 Explicit manager execution permission | Permission naming: window start/end (Tehran and UTC), Iran test server, outside peer, methods in order, impairment method for S7/S8 or `none`, restart allowance for S9 (in or out), negative-check allowance for S11 (in or out), cleanup reserve (default 15 minutes) | Senior manager |
| E4 Secure access route | Route named in the secure window record only; no credential, key, token, or address book in chat, PR, or log. Any request to paste a credential anywhere stops the window | Senior manager / access owner |
| E5 Pre-server simulation | Mandatory simulation set results linked (L1-L5 impairment set, outage/backup switch, failback, recovery, benchmark repeatability), or a written manager waiver | Network (results) / Senior manager (waiver) |
| E6 Core inputs for in-scope blocked scenarios | S2 per-method bring-up/teardown procedure, S5 probe endpoint/semantics and authoritative result field, S6 relay entry points (secure record only) — each supplied before the window or its scenario is declared out of scope and stays `not_executed` with that owner. Nothing is improvised inside the window | Panel/agent owner |
| E7 People and records ready | Named tester (Network), rollback owner, QA verifier; empty result record per in-scope scenario; log capture ready on both ends; tester stop authority confirmed without waiting for approval | Network (tester) / DevOps (rollback support) / QA (verifier) |
| E8 Window variables filled | Every runbook section 1 variable for in-scope scenarios filled in the secure record; a blank variable blocks its scenarios only | Network with panel/agent owner inputs |

## 2. Exact step order

Rules for the whole table: steps run in this order; one variable changes at a time; a failed or stopped step blocks later steps until the manager rules otherwise; no scenario is added mid-window; the same step failing three times stops that scenario and is reported; cleanup (Step 12) starts no later than window end minus the cleanup reserve, and no new step starts inside the reserve. Pass/fail/stop judging per scenario is exactly PR #859 (TW-NETWORK-73); evidence per scenario is bundle E0 from that document plus the runbook section 5 result-record fields.

| Step | Action | Precondition | Owner | Rollback / cleanup for this step | Stop criterion |
|---|---|---|---|---|---|
| 0 | Go/no-go check: read E1-E8 evidence aloud into the window record; confirm in-scope scenario list (only scenarios whose gates and inputs hold) | E1-E8 evidence present or explicitly waived/out-of-scope per gate | Network (chair), QA (E2), DevOps (E1) | None (no change made yet); if no-go, record missing gates with owners and close | Any of E1, E2, E3, E4 missing: window does not open |
| 1 | Preflight: permission read-back (window, server, peer, methods, S9/S11 in/out, impairment method), secure-access route name confirmed, simulation link or waiver confirmed | Step 0 go decision recorded | Network; Senior manager (permission text) | None (read-only) | Any permission element missing, or any request to paste a credential |
| 2 | Clock check both ends; record offsets and sync state | Step 1 complete | Network | None (read-only) | Either end unsynchronised: timing evidence invalid, window stops |
| 3 | Baseline snapshot both ends (versions, tunnel list and roles, routes, listeners, processes, resources), scrubbed before sharing | Step 2 clock check passed | Network; DevOps supports server-side reads | Baseline record is the rollback target for every later step; no change made | Baseline shows tunnels/routes/listeners outside the permitted topology |
| 4 | Rollback rehearsal on paper: rollback owner restates return-to-baseline steps and confirms ability; log capture started; stop authority reconfirmed; tool versions recorded read-only; stop-order dry run (read-only absence verification) | Step 3 complete | DevOps (rollback owner) with Network; QA observes | None (rehearsal only) | Absence verification cannot be performed, or a required tool is missing for an in-scope scenario (that scenario becomes `not_executed`, owner: DevOps/test-server owner; nothing is installed inside the window) |
| 5 | S1 baseline health: status both ends, versions vs E1 manifest, clock offsets, tunnel list vs Step 3 | Steps 1-4 pass; E1 manifest and E2 note in hand | Network; QA (version verdict) | None (read-only) | Version mismatch, incoherent status between ends, or lost clock sync: everything after S1 is blocked |
| 6 | S2 primary tunnel bring-up per method, one method at a time, both directions — only if E6 S2 input supplied; otherwise record S2 `not_executed` (owner: panel/agent owner) and proceed only with scenarios that need no new tunnel | S1 pass; E6 S2 procedure supplied; method named in E3 | Network; Panel/agent owner (procedure) | Tear down by the supplied procedure after each method; verify tunnel absent from list before the next method | `up` on one end only after 3 attempts, or traffic outside the named peer |
| 7 | S3 idle metrics, then S4 loaded metrics (3 repetitions), per method with tunnel `up` (from S1 baseline or Step 6), one method at a time | Tunnel `up` proven; for S4, independent-tool bind/port in secure record | Network | Stop generators on both ends; verify test port closed and no generator process remains | Resource stop triggers (load above CPU count for 2 consecutive minutes, free memory below 10%, log disk above 90%), effect outside the test pair, or clock sync lost |
| 8 | S5 probe-through vs independent check, and S6 TCP/UDP relay per method — only if E6 inputs supplied; otherwise each recorded `not_executed` with its owner | S3 data collected; E6 S5/S6 inputs supplied | Network; Panel/agent owner (semantics/entry points) | Close any test listener started; verify with listener listing | S5: probe success while independent traffic fails (record `failed`, do not proceed to Step 10 ranking). S6: relay reachable from outside the test pair |
| 9 | S7 main-path outage and backup switch (60 s target), then S8 failback with 120 s stability observation — only if E3 names an impairment method other than `none`; otherwise both `not_executed` (owner: senior manager) and the chain ends here | Primary/backup roles confirmed in S1; impairment method named in E3; observer logging both ends | Network; DevOps (server-side impairment support if permitted) | Remove cut/impairment and verify removal; confirm roles before S8; after S8 roles equal S1 baseline or deviation recorded | Any effect outside named server/peer; backup not carrying traffic after 3 attempts (restore primary, report); S8 flapping (3 or more role changes in 120 s including initial failback: pin to stable path, report) |
| 10 | S10 benchmark tabulation from S3/S4 data: spread vs 15% tolerance, ranking across 3 repetitions, recommendation vs independent measurement, nothing auto-applied | S3/S4 data complete for at least one method | Network; QA (threshold-pending verdicts) | None (tabulation only) | Recommendation would change a live topology: record only, never apply in this window |
| 11 | S9 restart recovery and S11 negative check — only if E3 explicitly allows each; otherwise each `not_executed` (owner: senior manager). S11 uses throwaway material only, never real signing material | E3 explicit allowance per scenario; S1 state recorded | Network (run); Senior manager (allowance); DevOps (restart support) | S9: restore baseline configuration if state diverged, verify against S1. S11: delete throwaway entry, verify absence in tunnel list and configuration | S9: service not recovering after 3 attempts or restart affects anything beyond the test server (rollback owner takes over). S11: tunnel reaches `up`, or any secret in errors/logs (quarantine log, stop order, report) |
| 12 | Cleanup and rollback verification: stop generators, remove impairment, return tunnels to baseline roles or tear down test tunnels, remove test routes/firewall rules, verify absence item by item against Step 3 baseline | Window end minus cleanup reserve reached, or any stop condition fired | Network (execute) with DevOps (rollback owner); QA verifies the record | This step is the rollback; per-item verification (item, command/check, result, timestamp) recorded | Any item unverified 10 minutes after Step 12 starts, or rollback itself fails: escalate at once to rollback owner and senior manager; never retry a failed rollback step more than three times; any unverified element keeps the server out of further test use until the manager rules |
| 13 | Window report and handover: per-scenario verdicts with E0 evidence links and SHA-256 per scrubbed log, denominator of 11 (executed/passed/failed/stopped/`not_executed` with reasons and owners), cleanup verification result, what was not run and why | Step 12 complete or escalated with named unverified items | Network (report); QA (verification pass); Senior manager (next ruling) | None (report only, no state change) | Report cannot link scrubbed evidence: unscrubbable logs are quarantined and named, never shared; the report states this instead of linking them |

## 3. Global stop criteria (any step, immediate)

Stop at once, go to Step 12, and report to the manager in the same window when any holds: an effect could reach outside the named test server/peer or a test listener is reachable from outside the test pair; a secret, credential, or real user data appears in traffic or logs; cleanup from a previous step cannot be verified; the same step fails three times; clock synchronisation is lost; resource stop triggers fire (Step 7); the cleanup reserve begins. Silence is not an option: stop, reason, and verification result are recorded in the same window.

## 4. Ownership summary

| Owner | Owns in this package |
|---|---|
| Network (Network & Lab Engineer) | Steps 0-3, 5-11 execution and records, Step 12 execution, Step 13 report; tester stop authority |
| DevOps | E1/TW-DEVOPS-08 completion and manifest, Step 4 rollback ownership, server-side support in Steps 9/11/12, missing-tool fixes outside the window |
| QA | E2/TW-QA-21 verification note, S1 version verdict, `measured_threshold_pending` threshold ruling, Step 12 record verification, Step 13 verification pass; QA ruling separate from CI |
| Senior manager | E3 permission (including S9/S11 allowances and impairment method), E5 waiver if any, rulings after any failure/stop |
| Panel/agent owner | E6 Core inputs (S2 procedure, S5 semantics, S6 entry points), status-command and recommendation-field gaps |

## 5. Ready-to-start checklist (sign-off at Step 0)

- [ ] E1 TW-DEVOPS-08 completion evidence and manifest linked (DevOps).
- [ ] E2 TW-QA-21 QA verification note linked, versions observed (QA).
- [ ] E3 manager permission complete: window, server, peer, methods, impairment, S9/S11 in/out, cleanup reserve (Senior manager).
- [ ] E4 secure-access route named in secure record only; no credential anywhere else.
- [ ] E5 simulation results linked or written waiver present.
- [ ] E6 Core inputs supplied for every in-scope blocked scenario, or scenario declared out of scope.
- [ ] E7 tester, rollback owner, QA verifier named; result records and log capture ready.
- [ ] E8 window variables filled in the secure record for in-scope scenarios.
- [ ] In-scope scenario list frozen; nothing will be added mid-window.

Until every box is checked with evidence, TW-NETWORK-27 does not start and all scenarios remain `not_executed`.

## 6. What was run for this document, and what was not

- Run locally (evidence in the pull-request comment): checklist/configuration validation over this document, checking Steps 0-13 each appear exactly once with precondition, owner, rollback/cleanup, and stop criterion; gates E1-E8 each appear with an owner; TW-QA-21, TW-DEVOPS-08, and explicit manager permission are named as entry conditions; and executed counts read 0/11 with all scenarios `not_executed`.
- Not run: no server connection or execution of any kind, no simulation. Execution waits for TW-QA-21, TW-DEVOPS-08, and explicit manager permission (E1-E3) plus the remaining gates.
- Tests: documentation only; no code changed, so repository tests were not run. CI state is reported as observed and is not merge readiness; the separate QA ruling governs merging into `dev` only, by the CEO's Muse.
