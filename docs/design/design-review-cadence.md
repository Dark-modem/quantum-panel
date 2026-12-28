# Design review cadence

**Owner:** Quantum UI Lead — UI/UX
**Scope:** dashboard, agents, topologies, tunnels, cores, benchmark
**Evidence base:** merged `dev` at `4c782e9` when this cadence was written.
Open pull requests receive no credit and cannot close a review item until
merged and remeasured.

This document defines when a design review happens, what evidence it needs,
who owns each decision, and how the result is recorded. It is a proposed
operating cadence, not a record that reviews have happened on schedule. No
calendar compliance is claimed: there is no merged review log to measure
against, so no on-time percentage exists and none may be invented. The
cadence takes effect only after a manager verdict; until then it is a
proposal awaiting that verdict.

## 1. Principles

1. **Event-driven first, calendar second.** A review is triggered by a
   change or a gate, not by the date alone. A calendar slot with no new
   merged evidence reviews nothing and must say so.
2. **Evidence before verdict.** Every review names its denominator, the
   merged commit it measured, and the evidence type for each item: merged
   code, grep, automated test, keyboard run, assistive-technology run,
   device run, screenshot, or QA record. Code reading alone never passes a
   visual, keyboard, AT, or device item.
3. **Pending work is inventory, not progress.** An open pull request, an
   unmerged specification, and an unexecuted test plan close nothing.
4. **No double counting.** Denominators that measure different things are
   reported side by side, never added into one percentage. A superseded
   queue stays historical and is never added to its successor.
5. **Quality gate before speed.** No review may waive a P0, a missing
   screenshot set, or an unwired approved copy system to keep a schedule.
6. **One decision log.** Each review appends its verdicts, owners, and
   remeasurement date or trigger to a single log; a decision recorded only
   in chat is not recorded.

## 2. Current evidence the cadence must track

| Evidence | Denominator | Current result |
| --- | ---: | --- |
| Visual criteria | 59 | 7 pass / 41 partial / 11 fail |
| Screenshot pack | 108 | 0 taken; 94 shootable / 14 blocked |
| Frontend pilot acceptance | 48 | 0 pass |
| Keyboard and focus audit | 48 | 11 pass / 32 partial / 5 fail |
| RTL and theme review | 48 | 12 pass / 35 partial / 1 fail |
| Fix queue 1 | 28 | 2 closed / 14 partial / 12 open |
| State copy | 62 keys | 0 wired in merged code |
| P0 defects | 2 | 2 open |

These numbers are the starting baseline. A review that reports movement must
remeasure on a named merged commit; it may not carry a number forward as if
it were fresh, and it may not credit a pending fix.

### Standing blockers every review must check first

1. `entConfirm` focuses the danger action when it opens
   (`internal/panel/app.js:260`). The safe default must be Cancel in every
   confirmation. Until merged and remeasured, this P0 fails the safety
   check in all six sections.
2. `setBtnLoading` is defined twice (`internal/panel/app.js:117` and
   `internal/panel/app.js:1542`); the later definition shadows the earlier
   one and `aria-busy` is dead. Until merged and remeasured, this P0 fails
   the loading-feedback check in all six sections.
3. Screenshots are **0/108**. No visual acceptance, baseline, or sign-off
   may be claimed from code reading.
4. **SC9:** the 62 approved `state.*` keys are the single source for state
   text. No parallel system, synonymous key, or new hardcoded state text is
   allowed. `tuNoVitals` takes its approved text, and the 29 dead keys are
   removed only after proof of no consumption, with tests. Frontend #1 and
   Frontend #2 execute in their own sections; UI/UX owns text and
   acceptance.
5. **DD1:** D5 is formally amended to an inline-end detail drawer for agent
   detail; the separate detail page is removed and dialog is only for
   confirmation or a limited form. Frontend #1 owns both the drawer shell
   and the agent-detail connection, UI/UX owns text and acceptance, QA
   verifies, and Frontend #2 owns drawer connection only in its own
   sections. The decision is not an implementation claim.

## 3. Review types and triggers

| Review | Trigger | Denominator | Decision owner | Output |
| --- | --- | --- | --- | --- |
| R1 PR design check | A UI/UX or Frontend PR is opened or its head changes | The PR's own files and checks | UI/UX for design, manager for merge order | Head, CI, mergeable, tests, dependency reported immediately |
| R2 Merge-wave remeasure | A wave of design or Frontend PRs has merged | Criteria 59 and the affected queue | UI/UX | Delta against the last measured commit; no carried-forward numbers |
| R3 Section review | A section claims implementation complete | That section's acceptance items | UI/UX, QA verifies | Pass, partial, or fail per item with evidence type |
| R4 Shell review | A shared shell, token, modal, drawer, toast, or copy change merges | All six sections | Frontend #1 builds, UI/UX accepts | Six-section matrix remeasured, not sampled |
| R5 Accessibility review | Keyboard, focus, AT, forced-colors, zoom, or touch work merges | 48 keyboard checks plus the AT and device sets | QA executes, UI/UX accepts | Executed runs only; unexecuted runs stay not-run |
| R6 Screenshot review | A screenshot run completes | 108 shots | UI/UX and QA | Approved, rejected, or blocked per shot with manifest |
| R7 Phase gate | A phase or release candidate is named | Every must-pass gate item | Senior manager | Go or no-go with named blockers; no waiver for P0, screenshots, or SC9 |
| R8 Incident review | A UX defect escapes to users | The affected flows | UI/UX with the owning Frontend | Root cause, fix owner, and the check that must catch it next time |

A calendar rhythm may be layered on top of these triggers for coordination,
but the rhythm itself is not evidence. If a scheduled slot arrives with no
new merged evidence, the honest output is "no movement; denominators
unchanged", with the same numbers as the last measured commit and that
commit named. Inventing a fresher number to fill the slot is forbidden.

## 4. Evidence pack for every review

Each review record contains, at minimum:

- Review type (R1–R8), date and time in Tehran time, and participants by
  name and role.
- The exact merged commit measured, and the previous measured commit for
  any delta claim.
- Every denominator used, kept separate, with pass, partial, and fail or
  closed, partial, and open counts that sum to that denominator.
- Evidence type per item. A grep proves presence in code; it does not prove
  what a user sees, hears, or can operate.
- Screenshots taken out of 108, with blocked shots named and their blocker
  owned. Zero taken is reported as zero.
- P0 status, SC9 wiring count out of 62, and DD1 implementation status,
  each as measured, never as planned.
- Decisions with owner and trigger or date for remeasurement, and questions
  routed to the manager without stopping unblocked work.
- Stop or rollback criteria when the review gates a merge wave or release.

## 5. Ownership

| Role | Owns | Does not own |
| --- | --- | --- |
| Quantum UI Lead — UI/UX | Design standard, tokens, component states, copy text, visual acceptance, this cadence | Frontend implementation, merge execution |
| Frontend #1 | Design-system shell and pilot, drawer shell and agent-detail connection, P0 fixes in the shell | Section adoption outside the pilot, design verdicts |
| Frontend #2 | Adoption and drawer connection in its own sections | Shell design, copy text |
| Backend | Data, timestamps, error and denial contracts, retention evidence | Thresholds invented in the UI, copy |
| DevOps | Environments, screenshot and device infrastructure, release mechanism | Acceptance verdicts |
| QA | Executing checks, evidence records, verification | Waiving a failed gate, design decisions |
| Senior manager | Final verdict, merge order, phase and release decisions | Substituting for system approvals or account access |

Ownership is named per item, never shared silently. A shared item names a
lead; the lead reports, the other party verifies.

## 6. Readiness matrix

Six sections against eight cadence checks, measured on merged `dev` only.
Pass means the check can be satisfied today with merged evidence; partial
means part of the evidence exists; fail means the evidence does not exist
or a blocker stands.

Checks: C1 review trigger defined by merged standards, C2 owner named,
C3 evidence pack producible, C4 P0 safety gate clear, C5 SC9 copy wired,
C6 screenshot evidence exists, C7 keyboard/AT/device evidence executed,
C8 decision log and remeasurement recorded.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | partial | pass | partial | fail | fail | fail | partial | partial |
| agents | partial | pass | partial | fail | fail | fail | partial | partial |
| topologies | partial | pass | partial | fail | fail | fail | partial | partial |
| tunnels | partial | pass | partial | fail | fail | fail | partial | partial |
| cores | partial | pass | partial | fail | fail | fail | partial | partial |
| benchmark | partial | pass | partial | fail | fail | fail | partial | partial |

**Tally: 6 pass / 24 partial / 18 fail of 48.** Ownership is the only pass.
C4, C5, and C6 fail in every section because both P0s stand, zero of 62
SC9 keys are wired, and screenshots are 0/108; these are shell-level
blockers, so no section can pass a phase gate today. C7 is partial because
the keyboard audit is merged evidence but AT and device execution are zero.
This matrix measures review readiness, not product quality, and must not be
added to the denominators in section 2.

## 7. Queue

| ID | Item | Owner | Gate |
| --- | --- | --- | --- |
| RC1 | Manager verdict on this cadence; cadence starts only then | Senior manager | Before any schedule claim |
| RC2 | Fix `entConfirm` danger focus; Cancel is the safe default | Frontend #1 | P0, blocks R7 |
| RC3 | Remove the `setBtnLoading` shadow; restore `aria-busy` | Frontend #1 | P0, blocks R7 |
| RC4 | Wire the 62 SC9 `state.*` keys; add `tuNoVitals`; prove then remove 29 dead keys | Frontend #1 and #2, UI/UX text | Blocks R3 and R7 |
| RC5 | Implement the DD1 inline-end drawer; remove the separate detail page | Frontend #1, QA verifies | Blocks agents R3 |
| RC6 | Seed data and environment for the 14 blocked shots; take the 108 | DevOps and QA, UI/UX accepts | Blocks R6 and R7 |
| RC7 | Execute AT, device, zoom, and forced-colors runs; record not-run honestly | QA | Blocks R5 pass |
| RC8 | Single decision log adopted by every review type | UI/UX | Before R2 deltas are trusted |
| RC9 | Remeasure criteria 59 and queues after each merge wave | UI/UX | Every R2 |
| RC10 | Phase-gate rehearsal with named blockers and rollback criteria | Senior manager, QA, DevOps | Before R7 is real |

## 8. What this cadence never claims

- No review has been measured against this cadence yet, so there is no
  schedule-compliance rate, streak, or on-time percentage.
- No screenshot, AT run, device run, baseline, compliance, or sign-off is
  claimed anywhere in this document.
- Green CI is never design acceptance, and a merged specification is never
  an implemented feature.
- A review may report no movement. Reporting no movement honestly is a
  successful review; inventing movement is a failed one.

## Related merged documents

- [Design standard](design-standard.md)
- [Phase 1 acceptance](phase1-acceptance.md)
- [Frontend pilot acceptance](frontend-pilot-acceptance.md)
- [Keyboard and focus audit](keyboard-focus-audit.md)
- [Six-section RTL and theme review](six-section-rtl-theme-review.md)
- [Screenshot run preparation](screenshot-run-preparation.md)
- [State copy FA/EN](state-copy-fa-en.md)
- [Open design decisions](open-design-decisions.md)
