# Frontend pilot acceptance pack

Owner: Quantum UI Lead — UI/UX. Status: acceptance contract for the
Frontend design-system pilot; it implements nothing and passes nothing
by itself. Evidence base: merged `dev` `97f84ab` (verified live
2026-12-28). Open PRs #176, #177, #184, #188, #190, #193, #196, #198
and #200 are pending inputs only and earn no credit here.

Real screenshots today: **0/109** (94 shootable / 15 blocked). There is no visual sign-off until
the pilot exit evidence below exists and UI/UX reviews real shots.

## 1. Pilot scope and ownership

The pilot proves the shared design system on one section before the
remaining five adopt it:

- **Frontend #1** owns the design-system implementation and pilot:
  token-only styling, shared shells (modal, table, toolbar, badge,
  toast/banner, skeleton, empty/error), button pending, focus rules.
- **Frontend #2** owns section adoption, starting with **agents** as
  the pilot section, then the other sections in manager order.
- **UI/UX** owns the standards, this acceptance pack and final visual
  acceptance. **QA** only verifies. **Backend** owns data semantics,
  pending transitions and every threshold named below. **DevOps** owns
  the Docker host for the screenshot run.
- Out of scope for the pilot: bulk actions (D1, none in phase 2),
  agents sorting (D4, fixed order), a separate agent detail page
  (removed by DD1, 2026-12-28), new metrics, new thresholds,
  workflow changes. **In scope:** the DD1 inline-end agent-detail
  drawer and its acceptance criterion X41 below; dialog is only
  for confirmation and limited forms. DD1 is a decision, not an
  implementation claim: X41 passes only after Frontend #1
  implementation, QA verification and real screenshots.

Normative sources (merged): [design standard](./design-standard.md),
[phase 1 acceptance](./phase1-acceptance.md),
[agents spec](./agents-design-spec.md),
[component inventory](./component-inventory.md),
[modal/dialog](./modal-dialog-standard.md),
[table](./table-standard.md),
[search/filter/toolbar](./search-filter-toolbar-standard.md),
[status/badge](./status-badge-standard.md),
[feedback/toast](./feedback-toast-standard.md),
[loading/skeleton](./loading-skeleton-standard.md),
[empty/error](./empty-error-state-standard.md),
[form/validation](./form-validation-standard.md),
[accessibility](./accessibility-standard.md),
[responsive](./responsive-layout-standard.md),
[iconography](./iconography-standard.md),
[typography/spacing](./typography-spacing-standard.md),
[motion](./motion-standard.md),
[state copy FA/EN](./state-copy-fa-en.md),
[open decisions D1–D12](./open-design-decisions.md),
[screenshot pack](./screenshot-execution-pack.md) and the
[design docs index](./README.md). Where a topic standard and the
component inventory disagree, the pilot follows the topic standard and
records the conflict for the manager; no silent precedence invention.

## 2. Denominator

**49 checklist items: 8 entry (E1–E8) + 41 exit (X1–X41).** Every
item names its evidence type: `screenshot`, `grep`, `keyboard` or
`QA` (real device/screen-reader/manual test by QA). An item passes
only with that evidence attached to the pilot PR; code reading alone
passes nothing. Current score at pack publication: **0/49 passed**,
because no pilot PR or screenshot exists yet.

## 3. Entry criteria (all 8 required before pilot code starts)

| ID | Criterion | Owner | Evidence |
|---|---|---|---|
| E1 | Pilot branch and PR target `dev`; scope limited to shared shells plus agents adoption | Frontend #1 | QA |
| E2 | Manager merge order for pending standards the pilot cites is recorded; pending PRs are not treated as merged | Manager | QA |
| E3 | P0 gate scheduled first: `entConfirm` initial focus moves from the danger button (`app.js:260` on the evidence base) to Cancel, per modal standard danger tiers | Frontend #1 | keyboard |
| E4 | `setBtnLoading` shadow gate scheduled: the shadowed definition (`app.js:117` vs `app.js:1542`) is removed so the `aria-busy` pending path actually runs | Frontend #1 | grep |
| E5 | Seed/fixture plan for agents states (populated, empty, error, loading, pending, disabled) agreed with QA; no fake data in production paths | Frontend #2 + QA | QA |
| E6 | Docker host and pinned Playwright container from the screenshot pack are assigned to DevOps/QA with a date or an explicit blocker | DevOps | QA |
| E7 | Backend conditions listed: pending transition ownership (D2), stale limits only from Backend/QA evidence (D3/D12); no UI-invented threshold in the pilot | Backend | QA |
| E8 | Rollback path named: pilot is revertible as one PR without data migration; stop criteria in §6 acknowledged | Frontend #1 | QA |

## 4. Exit criteria (41)

### 4.1 Shared shells and components (X1–X12)

| ID | Criterion | Owner | Evidence |
|---|---|---|---|
| X1 | One modal shell only in pilot surfaces; legacy modal dialect not used by agents flows | Frontend #1 | grep |
| X2 | Danger confirm focuses Cancel; Enter immediately after open never confirms the destructive action | Frontend #1 | keyboard |
| X3 | Wizard/add-agent flow is the single Add-agent path, three steps plus result, 640px | Frontend #2 | screenshot |
| X4 | One table shell: labelled wrapper, `scope="col"` headers, identity `scope="row"`, no bulk selection, no sorting (D1/D4) | Frontend #1 | grep |
| X5 | One toolbar dialect for agents search/filter; client-side filtering only, no invented server search | Frontend #2 | screenshot |
| X6 | One badge component, five variants (ok/warn/err/info/dim), token colour plus text plus shape; status words match the merged status standard | Frontend #1 | screenshot |
| X7 | One toast/banner shell; error/action toasts do not auto-dismiss; no raw backend text shown | Frontend #1 | QA |
| X8 | Button pending works through the unshadowed `setBtnLoading`; `aria-busy` present while pending, label stable | Frontend #1 | keyboard |
| X9 | Skeleton in final geometry on first load; refresh never blanks current values | Frontend #2 | screenshot |
| X10 | Empty, no-result, error, offline and partial states are distinct and use state-copy keys | Frontend #2 | screenshot |
| X11 | Form validation uses the form standard keys; field error wiring has a real call site in pilot forms | Frontend #2 | QA |
| X12 | Icons on the 24 grid, stroke 1.9, sizes 14/16/18/22 only, `currentColor` token colour | Frontend #1 | grep |

### 4.2 Language, theme and viewport (X13–X24)

| ID | Criterion | Owner | Evidence |
|---|---|---|---|
| X13 | FA RTL complete on agents: logical properties only, no physical left/right in pilot CSS | Frontend #2 | grep |
| X14 | EN LTR complete; no hardcoded user-facing string in pilot markup | Frontend #2 | grep |
| X15 | Technical values (IP, port, version, IDs) stay Latin inside `<bdi>` in FA | Frontend #2 | screenshot |
| X16 | Light theme: text pairs at least 4.5:1, sky-blue brand pairs included | Frontend #1 | QA |
| X17 | Dark theme: text pairs at least 4.5:1; no hex/rgba literal leakage in pilot code | Frontend #1 | grep |
| X18 | Theme switch keeps filter, dialog and scroll state | Frontend #2 | QA |
| X19 | Language switch keeps filter and dialog state; direction flips without reload artefacts | Frontend #2 | QA |
| X20 | 1440px: full table, no page horizontal scroll | Frontend #2 | screenshot |
| X21 | 1024px: contract layout, no hidden data | Frontend #2 | screenshot |
| X22 | 768px: contract layout, no hidden data, targets at least 32px | Frontend #2 | screenshot |
| X23 | 375px: stacked cards, full-width actions, targets at least 32/44px per standard | Frontend #2 | screenshot |
| X24 | 200% zoom reflow without loss of content or function | QA | QA |

### 4.3 Keyboard and accessibility (X25–X32)

| ID | Criterion | Owner | Evidence |
|---|---|---|---|
| X25 | Full agents task flow keyboard-only: search, filter, add, edit, delete-cancel | QA | keyboard |
| X26 | Visible `:focus-visible` ring on every interactive pilot element, both themes | Frontend #1 | keyboard |
| X27 | Modal focus trap, Escape, backdrop rules and focus return to invoker | Frontend #1 | keyboard |
| X28 | Skip link or equivalent landmark bypass present in the shell | Frontend #1 | keyboard |
| X29 | Every pilot input has `label[for]` or an accessible name; error text is programmatically associated | Frontend #2 | grep |
| X30 | Live regions announce toast, pending completion and filter result count without duplication | Frontend #1 | QA |
| X31 | No positive `tabindex`; roving tabindex where the standard requires it, RTL arrow direction correct | Frontend #1 | keyboard |
| X32 | Reduced-motion honoured; no animation is the only carrier of state | Frontend #1 | QA |

### 4.4 Screenshots, QA and handover (X33–X40)

| ID | Criterion | Owner | Evidence |
|---|---|---|---|
| X33 | Pilot screenshot subset taken: agents A+B+C 16 shots from the 109 matrix | QA | screenshot |
| X34 | Pilot sampled shots taken: agents D-matrix 2 shots (1024/768 sampling) | QA | screenshot |
| X35 | FA and EN, light and dark represented inside the 18-shot subset; naming follows the screenshot pack | QA | screenshot |
| X36 | Blocked shots reported with blocker and owner, never silently skipped | QA | QA |
| X37 | UI/UX reviews the 18 real shots against this pack; defects filed as fix items, not waived in chat | UI/UX | screenshot |
| X38 | Relevant automated tests run and reported honestly; unrun tests are named unrun | Frontend #1 | QA |
| X39 | Adoption notes for the remaining five sections: what transfers unchanged, what is section-specific | Frontend #2 | QA |
| X40 | Cleanup: pilot-only branches and fixtures removed or explicitly kept by manager verdict | Frontend #1 | QA |
| X41 | Agent detail opens in the DD1 inline-end detail drawer (no separate detail page, no dialog-only detail); drawer shell and agent-detail connection by Frontend #1, text/acceptance by UI/UX; passes only with Frontend #1 implementation, QA verification and the defined real drawer shot `agents-agent-detail-drawer-1440-dark-fa.png` from the 109 matrix | Frontend #1 | screenshot |

Pilot screenshot subset denominator: **19 of the 109 matrix**
(agents 16 A+B+C plus 2 D samples plus the defined drawer shot).
The full 109 remain the phase
sign-off denominator; the pilot subset does not replace it.

## 5. Order of work

1. Frontend #1: E3 and E4 gates first (danger focus, button pending),
   then shared shells X1, X4, X6–X8, X12, X16–X17, X26–X28, X30–X32
   and the DD1 agent-detail drawer X41.
2. Frontend #2: agents adoption X3, X5, X9–X11, X13–X15, X18–X23,
   X29, X39 on top of the shells.
3. QA: E5–E6 fixtures and host, then X7, X11, X16, X18–X19, X24–X25,
   X30, X32–X36, X38 and X41 drawer evidence.
4. UI/UX: X37 review of real shots; sign-off only for the pilot scope,
   explicitly not for the six sections.
5. Manager: merge verdict and order; employer's Muse merges.

## 6. Stop and rollback criteria

Stop the pilot and report to the manager, without widening scope, if:
the danger-focus gate (E3/X2) cannot be fixed inside the pilot PR;
the screenshot host (E6) is unavailable and shots would be faked or
skipped silently; a Backend condition (E7) is being replaced by an
invented UI threshold; or adoption requires touching a second section
before agents passes. Rollback is a plain revert of the pilot PR;
because the pilot carries no data migration (E8), revert restores the
previous agents surface and shells.

## 7. What this pack does not claim

No pilot code exists yet, no checklist item is passed, screenshots are
0/109, and there is no visual sign-off for agents or any section.
Pending PRs #176–#200 may change queues, wording and reviews once
merged; this pack is updated after those merges, not before.
