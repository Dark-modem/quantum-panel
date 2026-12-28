# Frontend handoff acceptance checklist

Owner: Quantum UI Lead — UI/UX. Status: handoff and acceptance
contract for Frontend implementation of the six sections
(dashboard, agents, topologies, tunnels, cores, benchmark). It
implements nothing and passes nothing by itself. Evidence base:
merged `dev` `4c782e9`, verified live 2026-12-28. Open or pending
PRs are inputs only and earn no credit until merged and re-measured.

Real screenshots today: **0/108** (94 shootable, 14 blocked). There
is no visual sign-off, accessibility compliance claim, device claim
or section acceptance until the exit evidence in this checklist
exists and UI/UX reviews it.

## 1. Ownership and non-negotiable decisions

- **Frontend #1** owns design-system implementation and the pilot:
  tokens, shared shells, modal/drawer shell, table, toolbar, badge,
  toast/banner, skeleton, empty/error, button pending and focus.
  Frontend #1 also owns connecting the agent detail drawer.
- **Frontend #2** owns section adoption in its sections, including
  connecting the shared drawer there; it does not fork shared shells.
- **UI/UX** owns standards, exact copy, visual acceptance and final
  sign-off recommendation. **QA** only verifies and records evidence.
  **Backend** owns data semantics, transitions, thresholds, retention
  and error contracts. **DevOps** owns the screenshot host/runtime.
  The senior manager gives final verdict and merge order.
- D1 stands: no bulk actions in phase 2. D4 stands: agents keep
  fixed order, no sorting. No new metric, threshold, role, format or
  Backend semantic may be invented in UI code or copy.
- DD1 verdict amends D5: agent detail is an **inline-end detail
  drawer**, not a separate page and not a long working dialog.
  Dialogs remain for confirmation and bounded forms. Drawer shell
  and agent connection: Frontend #1. Text/acceptance: UI/UX.
  Verification: QA. Frontend #2 connects the drawer only in its own
  sections. This decision is not an implementation claim.
- SC9 verdict: one copy system only. The approved `state.*` keys and
  exact FA/EN text in [state copy FA/EN](./state-copy-fa-en.md) are
  the single source for state text. No parallel system, synonymous
  key or new hardcoded state text. Wire the same 62 keys, add
  `tuNoVitals` with the approved dashboard copy-pack text, and remove
  the 29 dead keys only after proof of no consumption plus tests.
- Both P0s gate every section: `entConfirm` initial focus on the
  danger button (`app.js:260` on the evidence base) and the shadowed
  `setBtnLoading` definition that leaves `aria-busy` dead. A section
  cannot pass while either P0 is open in its reachable flows.

Normative merged sources include the
[design standard](./design-standard.md),
[phase 1 acceptance](./phase1-acceptance.md),
[frontend pilot acceptance](./frontend-pilot-acceptance.md),
[component inventory](./component-inventory.md),
[modal/dialog standard](./modal-dialog-standard.md),
[table standard](./table-standard.md),
[search/filter/toolbar standard](./search-filter-toolbar-standard.md),
[status/badge standard](./status-badge-standard.md),
[feedback/toast standard](./feedback-toast-standard.md),
[loading/skeleton standard](./loading-skeleton-standard.md),
[empty/error standard](./empty-error-state-standard.md),
[accessibility standard](./accessibility-standard.md),
[responsive standard](./responsive-layout-standard.md),
[keyboard/focus audit](./keyboard-focus-audit.md),
[screenshot execution pack](./screenshot-execution-pack.md),
[screenshot run preparation](./screenshot-run-preparation.md) and
[open decisions D1-D12](./open-design-decisions.md). If a merged
topic standard and a summary disagree, record the conflict for the
manager; do not silently invent precedence. A manager verdict such
as SC9 or DD1 supersedes the older wording it explicitly amends.

## 2. Denominator and evidence rule

**40 handoff items: 10 entry (H-E1-H-E10) + 12 build handoff
(H-B1-H-B12) + 18 exit (H-X1-H-X18).** Current honest score:
**0/40 passed**, because no Frontend handoff package with the
required evidence has been accepted yet. The pilot pack remains a
separate 48-item denominator (8 entry + 40 exit); do not add the
two denominators together or count one item twice.

Evidence types are exact: `PR` (merged or reviewable diff plus CI
read from GitHub), `grep` (repeatable command and output), `test`
(named automated test actually run), `keyboard`, `AT` (assistive
technology run), `device`, `screenshot`, or `QA` (manual run record).
Code reading alone passes no exit item. Green CI alone is never
merge-ready and never acceptance. An unrun test is reported unrun.
A blocked item names blocker, owner and next step; it is never
silently skipped, waived in chat, or converted to pass.

## 3. Entry checklist: before Frontend code starts

| ID | Entry requirement | Owner | Evidence |
|---|---|---|---|
| H-E1 | Named section, exact scope, branch and PR target `dev`; no `main`, workflow or unrelated section in scope | Frontend #1/#2 | PR |
| H-E2 | Manager verdict and merge order recorded for every pending standard the work cites; pending PRs earn no credit | Manager | QA |
| H-E3 | P0-1 scheduled first: danger confirmation focuses Cancel and Enter after open cannot confirm destruction | Frontend #1 | keyboard |
| H-E4 | P0-2 scheduled first: one unshadowed `setBtnLoading`; pending state and `aria-busy` actually run | Frontend #1 | grep + test |
| H-E5 | SC9 plan names the 62 `state.*` keys to wire, `tuNoVitals`, and proof/test plan for the 29 dead keys | Frontend #1/#2 | grep |
| H-E6 | DD1 drawer scope named: shell and agent connection Frontend #1; Frontend #2 only its own sections | Frontend #1 | PR |
| H-E7 | Seed/fixture states agreed with QA: populated, empty, filtered-empty, loading, error, offline, partial, pending, disabled; no fake production data | Frontend #2 + QA | QA |
| H-E8 | Backend conditions listed with evidence owner: transitions, stale limits, error codes, retention and semantics; no UI threshold invented | Backend | QA |
| H-E9 | Screenshot host, pinned runtime, seed and frozen clock assigned, or blocker explicitly recorded | DevOps + QA | QA |
| H-E10 | Rollback is one revertible PR with no data migration; stop criteria in section 7 acknowledged | Frontend #1 | PR |

Entry passes only when all 10 items have evidence. Starting useful
parallel work is allowed, but calling the handoff entered or ready
before H-E1-H-E10 pass is not.

## 4. Build handoff checklist: what Frontend hands over

| ID | Handoff requirement | Owner | Evidence |
|---|---|---|---|
| H-B1 | PR title and commits carry implementer name and role; one task branch; diff limited to declared scope | Frontend #1/#2 | PR |
| H-B2 | Shared shells reused, not forked: modal/drawer, table, toolbar, badge, toast/banner, skeleton and empty/error | Frontend #1 | grep |
| H-B3 | Token-only styling in touched code; no new hex, physical left/right, off-grid spacing or sub-12px text | Frontend #1/#2 | grep |
| H-B4 | Exact FA/EN copy from UI/UX sources; SC9 single system; no raw Backend text, raw key or synonymous state key reaches users | Frontend #1/#2 | grep + QA |
| H-B5 | Five states are distinct where applicable and never collapse error/offline/partial into empty or fake zero | Frontend #2 | QA |
| H-B6 | Focus contract implemented: visible focus, trap where modal, layered Escape, return to invoker, Cancel focus for danger | Frontend #1 | keyboard |
| H-B7 | Drawer contract implemented: pinned header/footer, body-only scroll, containment, action parity and disabled-with-reason | Frontend #1/#2 | keyboard + QA |
| H-B8 | Responsive contract at 1440/1024/768/375 with no page horizontal scroll and no hidden data | Frontend #2 | screenshot |
| H-B9 | FA RTL and EN LTR both complete; technical Latin values isolated with `<bdi>`; dates follow Q4 | Frontend #2 | screenshot |
| H-B10 | Light and dark themes complete; text pairs at least 4.5:1; forced-colors behaviour not colour-only | Frontend #1/#2 | QA |
| H-B11 | Automated tests relevant to the change actually run and named; failures and unrun tests reported honestly | Frontend #1/#2 | test |
| H-B12 | Known defects, blocked evidence and Backend dependencies listed in the PR with owner and next step | Frontend #1/#2 | PR |

## 5. Exit checklist: acceptance before sign-off

| ID | Exit requirement | Owner | Evidence |
|---|---|---|---|
| H-X1 | Both P0s closed in reachable flows and regression-tested | Frontend #1 | keyboard + test |
| H-X2 | Pilot denominator re-measured; no pilot item claimed from pending code | QA + UI/UX | QA |
| H-X3 | Six-section visual criteria re-measured against the 59-criterion denominator | QA + UI/UX | QA |
| H-X4 | Keyboard-only completion of the section's primary tasks in FA and EN | QA | keyboard |
| H-X5 | Screen-reader run records names, roles, states, live regions and error association | QA | AT |
| H-X6 | 200% zoom/reflow, forced-colors and reduced-motion runs recorded | QA | device + QA |
| H-X7 | Touch targets and primary flows checked on a real touch device or explicitly blocked | QA | device |
| H-X8 | RTL/theme matrix re-measured; no raw key, clipped action or physical-direction defect remains open | QA | screenshot |
| H-X9 | Responsive matrix re-measured at 1440/1024/768/375; hidden-data defects closed | QA | screenshot |
| H-X10 | SC9 proof: 62 keys wired, `tuNoVitals` rendered as approved text, dead-key removal proven and tested | Frontend #1/#2 | grep + test |
| H-X11 | Error, offline, partial, stale and recovery behaviour verified without invented thresholds | QA + Backend | QA |
| H-X12 | Confirmation tiers verified; destructive action never receives initial focus | QA | keyboard |
| H-X13 | Drawer verified for agents and each adopting section; separate agent detail page removed | QA | keyboard + screenshot |
| H-X14 | Screenshot subset for the section taken from the 108 matrix with seed and frozen clock | QA | screenshot |
| H-X15 | Full phase screenshot denominator reaches 108/108 or every blocked shot has manager-accepted blocker | QA + DevOps | screenshot |
| H-X16 | UI/UX reviews real screenshots and evidence; defects are filed, not waived in chat | UI/UX | screenshot |
| H-X17 | QA verdict recorded per PR; manager verdict and exact merge order recorded | QA + Manager | PR |
| H-X18 | Cleanup complete: merged/finished branches and fixtures removed; active branches untouched | Frontend #1/#2 | PR |

Section acceptance requires H-X1-H-X14 and H-X16-H-X18 for that
section. Phase sign-off additionally requires H-X15 and the full
108-shot review. Until then the honest state remains no sign-off.

## 6. Readiness matrix on the evidence base

Checks: C1 entry scope/owner, C2 P0 gates, C3 SC9 copy, C4 states,
C5 RTL/theme, C6 responsive, C7 keyboard/AT, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Dashboard | pass | fail | fail | partial | partial | partial | partial | fail |
| Agents | pass | fail | fail | partial | partial | partial | partial | fail |
| Topologies | pass | fail | fail | partial | partial | partial | partial | fail |
| Tunnels | pass | fail | fail | partial | partial | partial | partial | fail |
| Cores | pass | fail | fail | partial | partial | partial | partial | fail |
| Benchmark | pass | fail | fail | partial | partial | partial | partial | fail |

**Readiness tally: 6 pass / 24 partial / 18 fail of 48.** C1 passes
because merged section standards and ownership exist. C2, C3 and C8
fail in every section because both P0s remain open, zero of the 62
SC9 keys are wired, and screenshots are 0/108. This matrix is a
readiness audit, not acceptance and not a compliance claim.

## 7. PR handoff record, stop and rollback

Every Frontend PR handoff record states: PR number and link, head,
base, files changed, mergeable state read from GitHub, CI state read
from GitHub, tests actually run, unrun tests, checklist IDs claimed,
evidence links, dependency and proposed merge place, known defects,
blocked items with owner, and screenshots taken versus blocked.
Never claim CI green, mergeable, device, AT or screenshot evidence
that was not read or run.

Stop and report to the manager without widening scope if: a P0
cannot be fixed in the declared PR; SC9 would require a parallel
copy system; a Backend semantic or threshold is missing; screenshot
evidence would be faked or silently skipped; DD1 ownership is being
crossed; or adoption requires touching an undeclared section.
Rollback is a plain revert of the Frontend PR. Because entry item
H-E10 forbids data migration in the handoff PR, revert restores the
previous surface without a data rollback plan.

## 8. Fix queue

| ID | Item | Owner |
|---|---|---|
| FH1 | Close P0 danger-focus and add regression evidence | Frontend #1 |
| FH2 | Close P0 `setBtnLoading` shadow and prove `aria-busy` | Frontend #1 |
| FH3 | Wire SC9 62 keys plus `tuNoVitals`; prove and test dead-key removal | Frontend #1/#2 |
| FH4 | Build drawer shell and connect agent detail under DD1 | Frontend #1 |
| FH5 | Adopt shared shells section by section without forks | Frontend #2 |
| FH6 | Publish Backend evidence for transitions, stale limits and error contracts | Backend |
| FH7 | Provide screenshot host, seed, frozen clock and 108-shot run | DevOps + QA |
| FH8 | Execute keyboard, AT, zoom, forced-colors and device runs | QA |
| FH9 | Re-measure criteria, matrices and queues after Frontend fixes | QA + UI/UX |
| FH10 | Record QA verdict, manager merge order and cleanup per PR | QA + Manager |

## 9. What this checklist does not claim

No Frontend handoff item is passed by this document. Screenshots
remain **0/108**, both P0s remain gates, SC9 remains unwired on the
evidence base, DD1 is a decision rather than implementation, and
there is no section acceptance, compliance claim or visual sign-off.
