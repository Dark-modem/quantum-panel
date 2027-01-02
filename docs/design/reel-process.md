# Reel process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (horizontal-scroll
presentation, overflow affordance and position wording,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface whose content is wider than its box and is
reached by scrolling sideways — chip and filter strips,
legend rows, step strips, wide tables, maps, and code or
error blocks — and how the existence, direction, and extent
of off-view content are declared. It changes no surface,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Reel presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared reel treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Item meaning, eligibility, order, hidden-item semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each item means, which items exist, and their authoritative
order; UI/UX states how overflow, affordance, and position
are presented. Neither may invent the other's half:
presentation never reorders, drops, merges, or relabels items
Backend published, and no item is hidden off-view because a
layout found it convenient.

## 2. Reels on merged `dev` today

No reel component ships. In the ten panel files, `reel` and
`scroll-snap` appear nowhere, and no named horizontal-scroll
region, overflow affordance, or scroll-position statement
exists. Sideways scrolling is instead a layout escape each
surface invents locally, in at least four dialects that
disagree about whether the operator may even see that more
content waits.

The strip dialect hides its own evidence. Agent engine
filters and the dashboard MTR legend are single non-wrapping
rows with `overflow-x:auto` and the scrollbar removed in both
engines (`enterprise.css:1821-1822`, `1842`), so off-view
chips and legend entries exist with no visible sign, no
position statement, and no previous/next control; the
benchmark wizard step strip scrolls the same way but keeps
its scrollbar (`enterprise.css:2443`), so two strips in one
panel teach opposite lessons about whether sideways content
announces itself. The table dialect wraps wide tables in
scroll boxes with three local names and two overflow
spellings — `.ctun-tblwrap` (`enterprise.css:2586`),
`.art-tblwrap` (`enterprise.css:2101`), `.kt-tblwrap`
(`enterprise.css:2709`), and the mesh shell's bare
`.card > table` rule (`quantum-mesh.css:93`) — none stating
which columns wait off-view or that the first column stays
identifiable while scrolling. The map dialect forces
`direction:ltr` on its scroll box and centres it once by
script (`enterprise.css:606-607`, `1381`; `app.js:11724`),
so a FA/RTL operator starts mid-map with neither edge
visible and no statement of where they are. The code dialect
scrolls error text sideways in a fourth spelling
(`quantum-mesh.css:369`) while neighbouring log and output
blocks wrap instead (`enterprise.css:1024`, `1633`), so the
same kind of text is reachable two different ways.

The supporting grammar is equally local. A global 6px
scrollbar is styled in tokens (`tokens.css:281-284`), the
sidebar nav restyles its own thin scrollbar that only
appears on hover (`index.html:920-944`), and the two strips
above delete theirs, so scrollbar presence currently means
nothing. `overscroll-behavior:contain` appears on vertical
regions (`index.html:88`, `1007`; `enterprise.css:382`) but
on no horizontal reel, so a sideways swipe can chain to the
page. No reel is a focusable, named region: keyboard reach
to off-view items depends on each item happening to be a
control, and a non-interactive legend entry or table cell
off-view has no keyboard path at all. `forced-colors`
appears nowhere in the ten panel files, so a fade edge,
shadow, or scrollbar thumb would have no system-colour
survival story.

## 3. The reel contract

- **A reel must earn its overflow.** Sideways scrolling is
  allowed only where Backend publishes a genuinely ordered
  or wide set, one row or one wide artefact is the honest
  unit, and a manager verdict records why wrapping,
  stacking, a grid, or disclosure — where every item stays
  visible and comparable — would misrepresent the content.
  Operational state, alerts, errors, and anything an
  operator must not miss are never reel-only: the same
  items stay reachable without sideways scrolling, and
  hiding required state off-view is forbidden. Inventing a
  reel dialect per section is forbidden.
- **One family, named variants.** A reel is exactly one of:
  strip (a single row of items, such as chips, legend
  entries, or steps); table (a wide table in a scroll box);
  canvas (a map or graph wider than its box); or code (a
  preformatted block that must not wrap). Each variant is a
  labelled region whose name states its content, and
  carousel, tab, menu, listbox, or feed naming is never
  borrowed for a reel. A wizard step sequence is a strip
  only for its overflow; its step semantics stay with the
  wizard.
- **Off-view content announces itself.** Wherever content
  waits off-view, a visible affordance states it in words
  or in a shape that survives colour removal — never a
  hidden scrollbar, a fade alone, or a clipped item alone.
  The reel states its extent where a denominator exists —
  items shown of items total, or columns shown of columns
  total — in the single copy system, and the affordance
  updates or disappears honestly at each end. Unknown,
  loading, and failed sets are named states, never an
  empty reel or the previous set presented as current.
- **The scrollbar is part of the contract.** A reel keeps
  one declared scrollbar treatment from the token layer;
  removing it requires the worded affordance above plus
  named previous/next controls, and hover-only appearance
  is forbidden because touch and keyboard operators never
  hover. Scrollbar, affordance, and boundary survive
  forced-colors in system colours and words.
- **Keyboard reaches everything the pointer reaches.** The
  reel region is focusable and named where it contains
  non-interactive off-view content, arrow-key travel
  follows the declared FA/RTL and EN/LTR direction, and
  Home/End reach both ends. Focus is never clipped
  invisibly: a focused item scrolls fully into view with
  its focus ring, and tab order follows the published item
  order, never the scroll position. Previous/next controls,
  where present, name their direction and destination,
  meet the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`), and state
  end-of-reel behaviour without hover.
- **Touch and page scroll do not fight.** A sideways swipe
  on the reel never fires an item action, never chains to
  page scroll or browser back/forward navigation
  (`overscroll-behavior` is declared per reel), and never
  becomes the only way to reach an item. Vertical page
  scrolling that starts on the reel still scrolls the
  page. Scroll snapping, where approved, never traps an
  item half-shown and never moves focus.
- **Direction is declared, not forced silently.** A reel
  scrolls from inline-start in FA/RTL and EN/LTR alike;
  a canvas or code block that is genuinely LTR states that
  exception in its accessible name, starts at a declared
  position rather than a scripted middle with no
  statement, and Latin values inside FA text stay isolated
  in `<bdi>` under Q4. Geometry holds at 1440/1024/768/375
  and 200% zoom with no page horizontal scroll and no
  neighbouring data hidden.
- **States and actions are honest.** Loading, empty,
  filtered-empty, unavailable, failed, stale-with-last-good,
  and end-of-reel are separate named states; unknown is
  never zero, empty, healthy, or current. Item actions name
  their item, confirm destructive effects with focus on
  Cancel, announce busy and result once, and never fire
  twice. Refresh never resets scroll position or moves
  focus without stating it. Bulk actions follow D1: none
  are introduced in phase 2, and no reel reorders the
  fixed agent order under D4.

## 4. Proposal gate

Every reel change is one record naming: the change class
(add, re-variant, re-order, restyle, remove); why wrapping,
stacking, a grid, or disclosure would misrepresent the
content; the item semantics, eligibility, and order as
published by Backend, including what an off-view item or an
item action actually changes; the variant; the surfaces and
sections affected; the item and call-site denominator
counted on merged `dev` before the change, script-built
items included; affordance, extent statement, scrollbar
treatment, and end-of-reel behaviour; keyboard, touch, and
direction behaviour; the executing and accepting owners; the
single denominator that will move; and the rollback, which
is the exact merge commit to revert. A record missing any
field is returned, not queued. Repurposing a reel to hide
required state off-view is forbidden. No order or
eligibility is invented here; an unproven reel stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Reel proof, every change

Proof is per surface, never per item in isolation, in FA
and EN, light and dark.

- With no pointer at all, the region, every off-view item,
  and every item action are reachable in logical order;
  focus is never clipped invisibly and Home/End reach both
  ends.
- The affordance and extent statement read as declared at
  the start, middle, and end of the reel; loading, empty,
  filtered-empty, failed, unavailable, stale, and
  end-of-reel states each read as their named state, and
  unknown never reads as zero or current.
- The scrollbar treatment matches the declaration with no
  hover; removing it is proven only alongside the worded
  affordance and named controls.
- A sideways swipe fires no item action, chains to no page
  scroll or navigation, and vertical scrolling from the
  reel still scrolls the page; snapping traps nothing.
- Direction follows FA/RTL and EN/LTR as declared; an LTR
  canvas or code exception states itself and its start
  position; Latin values stay isolated.
- Item actions name their item, confirm destructive
  effects with focus on Cancel, announce busy and result,
  and cannot double-fire; refresh keeps scroll position
  and focus as declared.
- At 1440/1024/768/375 and 200% zoom, controls meet the
  32/44 floors, the reel causes no layout shift under the
  reader or page horizontal scroll, and the same items
  remain reachable without sideways scrolling where
  required state is concerned.
- In forced-colors, affordance, boundary, scrollbar, and
  focus survive in system colours and words; under
  reduced-motion, scroll travel stills without removing
  the position signal.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never reel acceptance, and code reading alone
never passes a keyboard or touch item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected items included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, affordance, and direction effect before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared reel
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, affordance,
   scrollbar, and keyboard change together, never the
   surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across refresh success and
   failure, and travel to both ends of the reel; the
   denominator never silently shrinks, and a removed
   dialect needs scripted proof of no consumption on the
   merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Reel affordance, extent,
  empty/error text, and item action labels are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A reel inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No reel change waives either gate; a
  destructive item action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no item is labelled fresh
  or stale from an invented age, and no bulk-selection
  reel pattern is introduced under D1.

## 8. Denominators — kept separate, never summed

| Denominator | Current merged-evidence tally |
| --- | --- |
| Visual criteria, 59 | 7 pass / 41 partial / 11 fail |
| Screenshots, 108 | 0 taken; 94 shootable / 14 blocked |
| Frontend pilot, 48 | 0 pass |
| Keyboard/focus, 48 | 11 pass / 32 partial / 5 fail |
| RTL/theme, 48 | 12 pass / 35 partial / 1 fail |
| Accessibility audit, 48 | 0 pass / 43 partial / 5 fail |
| Fix queue 1, 28 | 2 closed / 14 partial / 12 open |
| SC9 copy keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into
one reel score. A reel change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 off-view
affordance and extent stated, C4 scrollbar treatment
declared, C5 keyboard reach to every off-view item,
C6 touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family, affordance/extent, scrollbar,
keyboard reach, and touch/RTL/forced-colors are partial
because no reel ships while sideways scrolling lives in
hidden-scrollbar strips, three table-wrap dialects, forced-
LTR centred maps, and a code block that scrolls where its
neighbours wrap, no reel is a named focusable region, and
no forced-colors layer exists, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| REL1 | Manager verdict adopting this reel process | Manager, UI/UX |
| REL2 | One reel family; retire local overflow dialects | Frontend #1, UI/UX |
| REL3 | Off-view affordance and extent stated in words | Frontend #1, Backend |
| REL4 | One declared scrollbar treatment; no silent removal | Frontend #1, QA |
| REL5 | Named focusable region; keyboard reach to both ends | Frontend #2, UI/UX |
| REL6 | Touch containment; swipe fires and chains nothing | Frontend #1, QA |
| REL7 | Named states distinct: empty, failed, unknown, stale | Frontend #2, Backend |
| REL8 | Reel copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| REL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| REL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next chip strip, legend row, wide
table, map, or code block change so affordance, scrollbar,
keyboard reach, and direction apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
