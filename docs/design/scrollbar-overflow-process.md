# Scrollbar and overflow process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (scroll-region vocabulary, overflow
acceptance, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how a scroll region, a
scrollbar treatment, or an overflow behaviour enters, changes, or
leaves the panel. It changes no overflow, implements nothing, waives
no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[table](table-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Scroll vocabulary, overflow meaning, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Scroll implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backend semantics, list completeness, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own
a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. A scrollbar is an affordance for one input
method at a time: it is never the only proof that more content exists,
and hiding it never hides the content contract.

## 2. Scroll and overflow behaviour on merged `dev` today

Overflow is everywhere and governed locally. Across the eight panel
files read on merged `dev`, `overflow` appears 167 times in
`enterprise.css`, 45 in `index.html`, 16 in `meshtabs.js`, and 14 in
`quantum-mesh.css`; `overflow: hidden` in its two spellings appears
72 times in `enterprise.css` alone, against 17 `overflow: auto`
declarations there. One global scrollbar rule ships in
`tokens.css:281-284` (6px, `--ln2` thumb, `--ln3` on hover), but
beside it the sidebar nav invents its own treatment: transparent
until hover, `scrollbar-width: thin`, and a `scrollbar-color`
transition (`index.html:921-944`), so the one surface an operator
scrolls most shows no scrollbar at rest. Two filter rows hide theirs
entirely with `scrollbar-width: none` and
`::-webkit-scrollbar { display:none }` while scrolling horizontally
(`enterprise.css:1821-1822`, `1842`), so overflow there has no
visible affordance at all. `overscroll-behavior: contain` appears
only five times in total (three in `index.html`, two in
`enterprise.css`); `scrollbar-gutter`, `scroll-margin`, and
`scroll-snap` appear nowhere, and `scroll-padding` once, so layout
shift when a scrollbar appears, focus landing under sticky chrome,
and chained scrolling are handled surface by surface, not by
contract. Truncation is the other overflow dialect: `text-overflow`
with `ellipsis` appears 31 times in `enterprise.css` and
`white-space: nowrap` 78 times there, with no shared rule for when a
truncated value must still be reachable in full. `forced-colors`
appears nowhere in the panel files, so a custom thumb colour is the
only scrollbar styling and its forced-colors behaviour is unproven.
No horizontal page scroll is the merged responsive rule, yet the
hidden-scrollbar filter rows and fixed-width tables are exactly the
surfaces where that rule is hardest to see being kept.

## 3. The scrollbar and overflow contract

- **One scroll region, named.** Every scrollable surface names its
  region, its axis, and what stays pinned outside it (header, footer,
  toolbar). Nested scroll regions on the same axis need a named
  exception; the page itself scrolls on one axis only, and no
  section introduces horizontal page scroll at the acceptance
  widths 1440/1024/768/375.
- **Overflow is announced, never silent.** Content that continues
  past a region edge is discoverable without scrolling first: a
  visible scrollbar, a fade or edge affordance, a count, or a
  labelled region. A hidden scrollbar (`scrollbar-width: none`,
  `display:none` on the pseudo-element) is forbidden unless a
  replacement affordance is named and proven by touch and keyboard.
- **One scrollbar treatment.** Thumb, track, width, and hover come
  from the shared token rule; a surface does not invent its own
  width, colour, or hover-only reveal. The thumb meets at least
  3:1 against its track and adjacent surface in both themes, and
  forced-colors uses system colours with the same geometry.
- **No layout shift from the scrollbar.** Regions reserve their
  gutter (`scrollbar-gutter` or reserved geometry) so content does
  not jump when overflow appears, and a modal or drawer opening
  never shifts the page behind it.
- **Overscroll is contained.** Dialog, drawer, palette, and inner
  list regions use `overscroll-behavior: contain`; reaching the end
  of an inner region never scrolls the page, and pull-to-refresh or
  chained gestures never trigger a panel action.
- **Keyboard reaches everything scroll hides.** Every control and
  value inside a scroll region is reachable by keyboard in logical
  order, focus is scrolled into view with `scroll-padding` or
  `scroll-margin` clear of sticky headers and footers, and focus is
  never obscured or clipped by the region edge. A region that only
  a pointer can scroll is a defect.
- **Touch scrolls without traps.** Touch targets inside a region
  keep the 44px coarse floor, horizontal regions do not capture
  vertical page scroll, and no action requires a precise scrollbar
  drag. Density never shrinks a target to fit a region.
- **Truncation keeps the full value reachable.** Ellipsis is for
  display only: the full value is reachable by focus, expansion, or
  the detail surface, never by `title=` alone, and identifiers,
  status text, and error text are never truncated into ambiguity.
  Hiding data to avoid overflow is forbidden; stacking and wrapping
  come before hiding.
- **Scroll position is state, honestly kept.** Returning from a
  detail drawer or dialog restores the list position and focus;
  a live update never yanks a region the operator is reading, and
  new content is announced, not auto-scrolled into view. RTL mirrors
  the inline axis only; scroll meaning does not change with
  direction, and the inline-start edge is where reading begins in
  both FA and EN.

## 4. Proposal gate

Every scrollbar or overflow change is one record naming: the region
and change class (add region, change axis, change treatment, hide or
reveal scrollbar, truncate, remove); the surfaces and sections
affected; the call-site denominator counted on merged `dev` before
the change, literals in scripts included; the non-scroll path that
reaches the same content (keyboard, touch, assistive technology);
behaviour at the four acceptance widths and at 200% zoom; pinned
chrome and focus-landing behaviour; the executing and accepting
owners; the single denominator that will move; and the rollback,
which is the exact merge commit to revert. A record missing any
field is returned, not queued. Repurposing an existing region to a
new axis or meaning is forbidden. No scroll threshold, region
height, or truncation length is invented here; any such number
needs a manager verdict with Frontend and QA evidence. A proposal
without a manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Keyboard and touch proof, every change

Proof is per surface, never per scrollbar value in isolation, in FA
and EN, light and dark.

- With no pointer at all, every item inside the region is reachable
  and operable by keyboard, focus lands fully visible clear of
  sticky chrome, and Escape and focus return behave as the dialog
  and drawer standards require.
- With touch only, the region scrolls without trapping the page,
  overflow is discoverable before scrolling, and coarse targets
  meet the 44px floor inside the region at the acceptance widths.
- The overflow affordance and any truncated value are announced or
  reachable without reading the scrollbar; a screen reader user
  reaches the same content a pointer user scrolls to.
- Overscroll at both ends of every inner region leaves the page
  still, and opening or closing a dialog or drawer does not shift
  or reset the region behind it.
- Forced-colors behaviour is stated in the record: thumb, track,
  region boundary, and focus survive with system colours, and no
  meaning depends on the custom thumb colour.
- Reduced-motion users lose no meaning when smooth scrolling is
  removed; programmatic scroll becomes instant and the landing
  position is identical.

A surface that cannot be proven without a pointer is recorded as
unproven with its owner and next step, never rounded up to a pass.
Green CI alone is never overflow acceptance, and code reading alone
never passes a keyboard or touch item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals included.
2. **Verdict** — the senior manager decides; UI/UX states the
   overflow meaning and non-scroll effect before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared treatment and the
   pilot surface in one pull request per task branch, titled with
   name and role; Frontend #2 adopts in its own sections. Region,
   affordance, gutter, and keyboard path change together, never
   the scrollbar now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard and
   touch, overscroll containment, focus landing, and forced-colors
   behaviour; the denominator never silently shrinks, and a removed
   region needs scripted proof of no consumption on the merged
   tree, including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and meaning result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies.
  Zero of 62 keys are wired today. Overflow labels, counts, and
  truncated-state text are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. The
  drawer body is the one scroll region, its header and footer stay
  pinned, and closing it restores list position and focus. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No overflow change waives either gate;
  a contained scroll region is not a fix for focus landing on the
  danger button.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no overflow state is defined from an invented age.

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

Unlike denominators are never added, averaged, or turned into one
overflow score. A scroll change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one named scroll region per surface with pinned chrome,
C3 overflow discoverable without scrolling first,
C4 keyboard reaches and lands clear inside every region,
C5 touch scroll without traps at the 44px floor,
C6 truncation keeps the full value reachable, data never hidden,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; region naming, overflow affordance, keyboard landing, touch
containment, and truncation reachability are partial because the
global treatment coexists with hover-only and hidden scrollbars,
overscroll containment is rare, and gutter and scroll-margin are
absent, while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SBO1 | Manager verdict adopting this scrollbar and overflow process | Manager, UI/UX |
| SBO2 | One named scroll region per surface; pinned chrome declared | Frontend #1, UI/UX |
| SBO3 | Remove hover-only and hidden scrollbars or name the replacement affordance | Frontend #1, Frontend #2 |
| SBO4 | Reserved gutter; no layout shift when overflow or a dialog appears | Frontend #1, QA |
| SBO5 | `overscroll-behavior: contain` on dialog, drawer, palette, inner lists | Frontend #1, QA |
| SBO6 | Focus landing clear of sticky chrome in every region, FA and EN | Frontend #2, QA |
| SBO7 | Truncated values reachable in full; data never hidden to fit | Frontend #2, UI/UX |
| SBO8 | Scroll position and focus restored after drawer and dialog return | Frontend #1, QA |
| SBO9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SBO10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next scroll region, scrollbar treatment, or
truncation change so parity applies from the start. It takes its
exact place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
