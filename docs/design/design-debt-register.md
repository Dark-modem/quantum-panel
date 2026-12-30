# Quantum Panel — Design Debt Register

Owner of this document: Quantum UI Lead — UI/UX. Implementers:
Frontend #1 (shared shells, tokens, foundations), Frontend #2
(section adoption), Backend (contracts and evidence), DevOps
(hosting and tooling), QA (verify only). Manager holds final
verdict and merge order.

## Why this register exists

Design debt for the six sections (dashboard, agents, topologies,
tunnels, cores, benchmark) is now named in many places: merged
standards and queues, one consolidated queue, re-audit queues, and
a wave of topic specifications, most still open PRs. The same
defect — for example the `entConfirm` danger-focus P0 — is named
in more than a dozen of them. Without one register, debt gets
scheduled twice, closed twice, and summed into a meaningless
total. This register is the single counting authority: it says
which denominator is authoritative, which lists are evidence
only, and how a new item enters the count exactly once.

Evidence base: merged `dev` at `f662e58` at this update; the
register was first written against `4c782e9`. Open PRs
are cited as proposals and receive **no credit**: a pending queue
does not raise or lower any denominator, close any item, or
prove any fix until it merges and its items are mapped here.

## Counting rules (no double count)

1. **Unlike units are never summed.** Criteria, screenshots,
   pilot checks, matrix cells, and queue items measure different
   things. There is no single "total debt number" obtained by
   adding them.
2. **Debt items are counted once, at the highest consolidated
   level available.** Source-queue items mapped into a
   consolidated item are evidence for that item, not additional
   debt.
3. **A superseded denominator stays historical.** It is reported
   for traceability and never added to its successor.
4. **Pending work is inventory, not denominator.** A topic-spec
   queue enters the authoritative count only after manager
   verdict, merge, and a mapping pass that assigns each item to
   exactly one consolidated item or declares it genuinely new.
5. **One defect, one home.** Recurring gates — the two P0s, the
   SC9 copy system, screenshot proof — are counted in their home
   item only, however many specs repeat them as entry gates.
6. **Closure needs merged evidence.** An item closes only when
   its acceptance evidence is attached to a merged PR; an open
   PR, a partial dialect removal, or an unrun test closes
   nothing.

## Authoritative denominators

| Measure | Denominator | State | Source |
|---|---:|---|---|
| Visual criteria | 59 | 7 pass / 41 partial / 11 fail | delta series, latest re-measurement pending in #269 |
| Screenshots | 109 | 0 taken, 94 shootable, 15 blocked | screenshot pack/prep update pending in #822/#823; merged text still says 108 |
| Frontend pilot acceptance | 49 conditional | 0 pass; 48 on merged `dev`, 49 only after #803 merges | [frontend-pilot-acceptance.md](frontend-pilot-acceptance.md), X41 pending in #803 |
| Keyboard/focus checks | 48 | 11 pass / 32 partial / 5 fail | [keyboard-focus-audit.md](keyboard-focus-audit.md) |
| RTL/theme checks | 48 | 12 pass / 35 partial / 1 fail | [six-section-rtl-theme-review.md](six-section-rtl-theme-review.md) |
| Fix queue 1 | 28 | 2 closed / 14 partial / 12 open | [frontend-fix-queue.md](frontend-fix-queue.md) |
| Fix queue 2 | 54 | 0 closed at delta 4; superseded as working list | [frontend-fix-queue-2.md](frontend-fix-queue-2.md) |
| Consolidated queue 3 | 26 (W01–W26) | 0 closed; proposed working denominator, PR #274 pending | frontend-fix-queue-3 (pending) |
| Re-audit source items | 131 | mapped into W01–W26, each exactly once | 14 re-audit queues, PRs #250–#272 |
| Topic-spec queue items | 295 | historical snapshot inventory only, no credit, not added, not current | 30 spec queues, PRs #275–#308 as first written |
| State-copy keys | 69 | 0 wired in code; 62 merged + 7 approved shared keys pending in #817 | [state-copy-fa-en.md](state-copy-fa-en.md) |

These eleven measures stay separate. Unlike units are never
summed and no combined total is announced. Queue 2's 54 and queue 3's 26 describe the same surfaces at
different consolidation levels; only one is ever the working
denominator. The 131 source items are already inside the 26.
The 295 topic-spec items overlap both, heavily, and are listed
below purely so nothing is lost before mapping.

## Consolidated register: W01–W26

Queue 3 (PR #274, pending) is the proposed working register.
Waves are dependency order: wave 0 P0 safety (2), wave 1 shells
and foundations (14), wave 2 section adoption (8), wave 3
accessibility sweep and proof (2). Until #274 merges, queue 2
remains the merged denominator of record and W-items are the
agreed consolidation proposal, not merged fact.

| Wave | Items | Lead owner |
|---|---|---|
| 0 — P0 safety | W01 `entConfirm` focus, W02 `setBtnLoading` shadow | Frontend #1 |
| 1 — shells/foundations | W03 modal, W05 toast, W06 skeleton/state, W07 form, W09 table, W11 breakpoints, W13 navigation, W15 filter bar, W17 badge, W20 icons, W21 type/spacing, W22 motion, W23 button/card, W25 copy system | Frontend #1 (16 items incl. wave 0) |
| 2 — section adoption | W04 modal adoption, W08 form adoption, W10 table, W12 responsive, W14 navigation, W16 filter, W18 status semantics, W19 chart/graph | Frontend #2 lead 5, shared 4 |
| 3 — sweep and proof | W24 accessibility sweep, W26 contract tests + 109 screenshots + sign-off | QA verify, UI/UX sign-off |

Ownership totals: Frontend #1 lead 16, Frontend #2 lead 5,
shared Frontend #1 + #2 four (W08, W18, W19, W24), QA/UI/UX
one (W26) — 26 in total. Backend owns evidence inside W05
(error codes), W08 (field mapping), and W18 (D2/D3/D12 pending
and stale transitions and limits); no UI threshold is invented
for pending or stale. QA verifies only and does not implement.

Two manager verdicts already change register wording and are
recorded here so no spec re-litigates them:

- **SC9 (copy):** one copy system only. The approved
  denominator is 69 `state.*` keys (the 62 merged keys of #77
  plus 7 approved shared keys, registry update pending in
  #817) with exact FA/EN text as the single source for state
  text; no parallel system, synonymous key, or new hardcoded
  text. Implementation is 0/69 wired. The 15 `badge.*` keys
  and 16 `form.*` keys (0/16 wired) are separate namespaces in
  the same single registry; neither is counted inside the 69
  and neither is summed with it. Add `tuNoVitals` with the
  approved #200 text, remove the 29 dead keys only after proof
  of no consumption, with tests. Home item: W25.
  Frontend #1/#2 execute their own sections; UI/UX owns text
  and acceptance.
- **DD1 (detail surface):** option B approved. D5 is formally
  amended from dialog-only to an inline-end **agent detail
  drawer**; the separate agent-detail page is removed, dialog
  remains for confirmation and bounded forms. The mobile
  navigation surface is always the **nav drawer**; the bare
  word drawer is not used where the two could be confused.
  The agent detail drawer is an independent tenth component,
  not a modal subset. Drawer shell and agent detail
  connection: Frontend #1. Text and acceptance: UI/UX.
  Verification: QA. Frontend #2 owns drawer connection only in
  its own sections. Home items: W03/W04.
- **Drawer submatrices:** the separate agent detail drawer
  submatrices (responsive, form, table, chart, navigation,
  modal-over-drawer, status badge, loading, icon/type,
  search/filter, accessibility, motion, and visual baseline)
  are evidence gates under W03/W04 (with W24/W26 where the
  gate belongs there), not new consolidated items. Each keeps
  its own explicit denominator and tally, is never summed
  with its main matrix, with the other submatrices, or with
  W26, and is never counted twice. The defined agent detail
  drawer screenshot is already the one blocked shot inside
  the 109 denominator; no submatrix adds a second shot. The
  W26 denominator changes only by an explicit recount with
  manager verdict, never silently.

D1 (no bulk in phase 2) remains in force, and the sorting
verdict generalises D4: in the current phase none of the six
sections has sorting, fixed order stands, and `i-sort` is not
used and must not be drawn. No item adds bulk selection,
sorting, a new capability, or a new threshold without a
manager verdict and real-need evidence.

## Pending topic-spec inventory (no credit)

Each queue below was an open PR when this snapshot was first
written (PRs #275–#308). It is a historical snapshot, not a
current inventory: later PRs and queue changes are not in it.
Items are counted here only to prove the snapshot is complete;
they are **not** added to any denominator. The mapping column names the W-item
theme each queue primarily feeds, or NEW where the theme has
no W home yet and will need a consolidated item after verdict.

| PR | Queue | Items | Primary mapping |
|---|---|---:|---|
| #275 | TK1–TK10 design tokens | 10 | W21, W24 |
| #276 | SA1–SA5 section-spec alignment | 5 | register hygiene, no W item |
| #278 | ER1–ER10 error recovery | 10 | W05, W06 |
| #279 | DV1–DV10 data-viz accessibility | 10 | W19, W24 |
| #280 | PR1–PR10 permission/role | 10 | NEW, Backend-gated |
| #281 | OB1–OB10 onboarding | 10 | W06, NEW first-run |
| #283 | SP1–SP10 settings/preferences | 10 | W07, NEW settings shell |
| #284 | AL1–AL10 audit log | 10 | W09, NEW timeline |
| #285 | NC1–NC10 notification center | 10 | W05, W17 |
| #286 | CP1–CP10 command palette | 10 | W13, NEW palette contract |
| #287 | IE1–IE10 import/export/backup | 10 | NEW, Backend-gated |
| #288 | HD1–HD10 help/documentation | 10 | W06, W25 |
| #289 | TC1–TC10 terminal console | 10 | NEW, safety-gated |
| #290 | RT1–RT10 realtime live update | 10 | W06, W18 |
| #291 | MT1–MT10 mobile touch/gesture | 10 | W11, W12, W24 |
| #292 | PE1–PE10 print/export report | 10 | W09, NEW print shell |
| #293 | DT1–DT10 date/time/number format | 10 | W21, W25 |
| #294 | LO1–LO10 long-operation progress | 10 | W06, NEW job model |
| #295 | CD1–CD10 confirmation/destructive | 10 | W01, W03 |
| #296 | CB1–CB10 copy/clipboard/share | 10 | W25, NEW copy service |
| #297 | VC1–VC10 validation copy FA/EN | 10 | W07, W25 |
| #299 | TI1–TI10 table interaction | 10 | W09, W10, W15 |
| #300 | DL1–DL10 deep link/URL state | 10 | W13, W14 |
| #301 | FL1–FL10 first-load performance | 10 | W06, NEW asset budget |
| #303 | BS1–BS10 bulk readiness | 10 | future only, D1 gate |
| #304 | SR1–SR10 search relevance | 10 | W15, W16 |
| #305 | DD1–DD10 detail drawer/dialog | 10 | W03, W04, DD1 verdict |
| #306 | WZ1–WZ10 wizard flow | 10 | W03, W04, W07 |
| #307 | AX1–AX10 accessibility scripts | 10 | W24, W26 |
| #308 | VR1–VR10 visual regression | 10 | W26 |
| **Total inventory** | **30 queues** | **295** | **not added to denominators** |

Prefix collisions are resolved by PR number, never by prefix
alone: modal and motion source queues both used MQ (renamed MD
and MO in queue 3), and PR1–PR10 in #280 means permission/role,
not a pull request. QA master acceptance (#273) reports each
gate denominator separately with explicit overlaps; its former
297 total is retired and must never be read as a denominator
or a unique-item count, and gate denominators are never summed
into a new total without manager verdict. The screenshot seed
specification (#271) belongs to the 109 denominator above.
These are acceptance instruments, not debt queues. The
design-docs index (#190) merges last, after a recount against
this register.

## Recurring gates counted once

| Gate | Home | Repeated as entry gate in |
|---|---|---|
| P0 `entConfirm` danger focus | W01 | nearly every topic spec |
| P0 `setBtnLoading` shadow, dead `aria-busy` | W02 | nearly every topic spec |
| SC9 single copy system, 69 `state.*` keys; `badge.*`/`form.*` separate namespaces, same registry | W25 | every topic spec |
| 109 screenshots (94 shootable / 15 blocked / 0 taken), visual sign-off | W26 | QA gates, visual regression |
| D1 no bulk; sorting banned in all six sections, `i-sort` unused | register-wide | table, search, bulk specs |
| D3/D12/Q1 stale evidence, no invented threshold | W18 | realtime, error, audit specs |

A spec repeating a gate does not create a second debt item and
does not close the home item; only the home item's merged
evidence closes it, once, for every dependent spec.

## Item lifecycle

1. **Proposed:** named in a spec or re-audit queue; inventory
   only, no credit, no denominator change.
2. **Verdict:** manager accepts, amends, or rejects; rejected
   items leave the inventory with the verdict recorded.
3. **Mapped:** each accepted item is assigned to exactly one
   consolidated W-item, or a new consolidated item is created
   with owner and wave; the mapping is script-checked for
   duplicates and omissions, as queue 3's 131-item mapping was.
4. **Scheduled:** the consolidated item enters a wave with a
   named lead owner; Frontend #1 shell work lands before
   Frontend #2 adoption within a wave.
5. **Closed:** merged PR attaches the item's acceptance
   evidence — grep counts at zero where zero was demanded,
   DOM/keyboard checks where interaction was demanded, FA-RTL
   and EN-LTR in light and dark where locale/theme proof was
   demanded. Partial dialect removal keeps the item open.
6. **Re-measured:** criteria, matrix tallies, and screenshot
   counts move only on merged code, in a delta document that
   restates the denominator it re-measured.

Cleanup follows the team rules: merged task branches only are
deleted, verified by read-back, at the end of each wave and
phase; an active branch is never deleted without manager
verdict.

## Current state, honestly

Screenshots stand at **0 of 109** (94 shootable, 15 blocked).
Criteria stand at 7 pass / 41 partial / 11 fail of 59. No
consolidated W-item is closed, no topic-spec queue has merged,
and there is no visual sign-off, accessibility compliance
claim, or device/AT execution claim anywhere in this register.
The next register update is due when queue 3 (#274) merges or
the first topic-spec queue receives a verdict and mapping,
whichever comes first; the update restates every denominator
it touches rather than silently editing totals.

— Quantum UI Lead, UI/UX
