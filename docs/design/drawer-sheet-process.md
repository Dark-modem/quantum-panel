# Drawer and sheet process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (drawer and sheet kinds, edge and
geometry, focus and dismissal contract, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs every
surface that slides in from an edge over or beside the page — the
navigation drawer, the detail drawer, and any bottom sheet — as
distinct from a centred dialog for a bounded decision and from a
separate detail page. It changes no drawer behaviour, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[modal and dialog](modal-dialog-standard.md),
[navigation shell](navigation-shell-standard.md),
[responsive](responsive-layout-standard.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Drawer/sheet kinds, edge, geometry, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared drawer shell, pilot, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Entity identity, detail truth, action semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager
task explicitly expands scope. Backend owns what is true about the
entity in the drawer and which actions on it are real; UI/UX owns
which edge it enters from, how focus behaves, and how it closes.
DD1 fixes the agent case: the drawer shell and the agent-detail
connection are both Frontend #1, text and acceptance are UI/UX,
QA verifies, and Frontend #2 connects drawers only in its own
sections.

## 2. Drawers and sheets on merged `dev` today

Exactly one drawer ships, and it is navigation, not detail. The
mobile drawer is an `<aside class="drawer" aria-label="Menu">`
(`index.html:1575`) with a cloned sidebar tablist inside
(`index.html:1577`, cloned by `drawerSync` in `app.js:482-504`),
fixed at the inline-start edge, `width:min(84vw,300px)`, sliding
on a `.25s` spring transform with an RTL mirror
(`index.html:626-634`). There is no detail drawer and no bottom
sheet anywhere in the panel files: `bottom-sheet` appears zero
times, and entity detail is still a page drill-in — agents render
a detail view inside the tab (`meshtabs.js:2986-3035`) and tunnels
render a dedicated detail page (`meshtabs.js:1462-1479`,
`1606-1614`), each with its own back button. The nearest second
surface is the right activity sidebar, a non-modal complementary
panel (`index.html:3490-3496`) that is sticky, 320px, hidden
below 1200px (`index.html:976-989`, `1029`), and governed by
neither drawer nor dialog rules. Detail that is not a page falls
to the two modal systems, `.ent-modal` (`enterprise.css:58-74`)
and `.mtb-modal` (`meshtabs.js:525-529`, `1830-1831`).

The navigation drawer's focus contract is half built. Opening
records the opener, focuses the selected tab or the close button,
and closing returns focus to the opener (`app.js:525-540`);
Escape closes it from anywhere (`app.js:548`), the overlay click
closes it, and picking a tab closes it (`app.js:541-547`). But
the drawer is not a dialog: it has no `role="dialog"`, no
`aria-modal`, the menu button carries no `aria-expanded` or
`aria-controls` (`index.html:1534`), the closed drawer is only
translated off-canvas — never `hidden`, `inert`, or
`aria-hidden` — so its cloned tablist remains in the tab order
and the accessibility tree while invisible, and there is no
focus trap and no body scroll lock while it is open, although a
correct trap primitive exists for modals (`trapModal`,
`app.js:162-180`). The drawer nav scrolls (`overflow-y:auto`,
`index.html:644`) without `overscroll-behavior:contain`, so
scroll chains to the page behind it. The sidebar collapse state
also reaches into the drawer and can shrink it to 68px and hide
its close button (`enterprise.css:450-457`), a state the drawer
itself never declares.

Geometry and dismissal are local. Width, edge, overlay tint, and
z-index (60/61) are literals in `index.html`, while modals sit at
z-index 120 (`enterprise.css:59`) and `.mtb-modal` at 200
(`meshtabs.js:525`), so layering between a drawer, a dialog
opened from it, a toast, and the command palette is undeclared.
The close button is 32px and the menu button 40px, raised to the
44px touch floor only by the coarse-pointer rule (`base.css:189-196`).
Entry motion is a transform the global reduced-motion guard
collapses (`base.css:107-114`), which is honest, but no static
alternative state is declared. `forced-colors` appears nowhere
in the panel files, so the drawer boundary, overlay, and selected
tab are unproven there. Nothing records what a detail drawer
must do with unsaved input, a live-updating entity, a deep link,
or the operator's place in the list behind it — because the
surface DD1 decided does not exist yet.

## 3. The drawer and sheet contract

- **One family, named kinds, declared modality.** A drawer or
  sheet is one component in declared kinds: navigation drawer
  (inline-start, modal on narrow screens), detail drawer
  (inline-end, modal while open), and bottom sheet (block-end,
  modal, narrow screens only, for bounded choices). Every kind
  declares whether it is modal; a modal drawer is
  `role="dialog"` with `aria-modal="true"`, labelled by its
  heading, and the page behind it is inert. A non-modal panel
  such as the activity sidebar is a complementary landmark and
  never borrows drawer dismissal or focus rules. No section
  grows a private slide-in; the page drill-in and the two modal
  dialects are migration debt where this contract assigns a
  drawer, not patterns.
- **Edge follows meaning and direction.** Navigation enters
  from inline-start and detail from inline-end, so in FA/RTL
  navigation comes from the right and detail from the left, and
  in EN/LTR the mirror holds; the edge is logical, never a
  physical left/right literal. A bottom sheet is used only where
  the content is a bounded choice set, never as a narrow-screen
  rename of a detail drawer full of working content. Width and
  height come from named tokens with a viewport cap that always
  leaves the overlay visible and tappable; geometry never hides
  the close control, the heading, or the primary action at
  1440/1024/768/375 or 200% zoom.
- **Trigger and state are honest.** The trigger names what it
  opens and carries `aria-haspopup="dialog"`, `aria-expanded`,
  and `aria-controls`; expanded state always matches the
  surface. A closed drawer is removed from the tab order and
  the accessibility tree (`hidden` or `inert`), never merely
  translated off-canvas. The heading names the entity or
  destination in the current language, with identifiers
  bidi-isolated, and status in the header follows the badge and
  single-copy contracts.
- **Focus enters, stays, and returns.** Opening moves focus to
  a declared first target — the heading, the selected item, or
  the first field, never a destructive action — and a modal
  drawer traps Tab and Shift+Tab inside itself. Escape closes
  exactly one layer: a dialog opened from the drawer closes
  first, the drawer second, and nothing behind either. Closing
  by any path — close button, Escape, overlay, completed
  action — returns focus to the opener, or to a named neighbour
  when the opener is gone, never the page top. Focus is visible
  at every step, including on the overlay-adjacent close
  control.
- **Dismissal never loses work silently.** Overlay click and
  swipe-to-dismiss, where offered, are conveniences, never the
  only path: a labelled close control at the 32px fine and 44px
  touch floors always exists. A drawer holding unsaved input
  asks before discarding, with initial focus on the safe choice;
  a drawer whose entity is deleted or becomes unavailable says
  so in place and offers the way back, never a silent close or
  a stale ghost. Background refresh never closes the drawer,
  resets its scroll, or moves its focus.
- **Scroll is contained and the page is still.** The drawer
  body is the only scroll region, with pinned header and footer
  where actions live, `overscroll-behavior:contain`, and the
  page behind a modal drawer does not scroll. The operator's
  list position, filter, and page behind the drawer survive
  opening and closing unchanged. Content inside follows the
  five-state contract: loading is a skeleton in final geometry,
  empty and error are stated with recovery, stale is labelled
  with its Backend timestamp, and no state is a blank sheet.
- **Layering is named.** Drawer, dialog, menu, toast, and
  palette layers come from one named scale; a confirmation
  opened from a drawer always sits above it, a toast never
  covers the drawer's primary action, and no surface invents a
  literal z-index. The overlay is one token in both themes, and
  clicking it is never required to discover how to close.
- **Appearance survives every mode.** Surface, boundary, and
  overlay come from tokens in both themes and every accent
  preset, with text contrast at least 4.5:1. Entry and exit
  motion use the motion tokens and are substituted — instant
  state change with the same focus behaviour — under reduced
  motion, never deleted meaning. In forced-colors the drawer
  boundary, heading, selected item, and close control survive
  in system colours with a `Highlight` focus ring. Safe-area
  insets are respected on every edge a sheet touches.

## 4. Proposal gate

Every drawer or sheet change is one record naming: the change
class (add kind, move edge, resize, change modality, change
dismissal, restyle); the section, surface, and entity it serves;
why a drawer or sheet and not a dialog, a page, or an inline
expansion, with DD1 cited where agent detail is concerned; the
declared modality and semantics; edge and geometry tokens with
viewport caps; trigger labelling and expanded-state wiring; the
first focus target, trap behaviour, Escape layering, and focus
return on every close path; unsaved-input, deleted-entity, and
background-refresh behaviour; scroll containment and page-lock
behaviour; layer position against dialog, menu, toast, and
palette; the exact FA and EN heading, close, and action labels;
the call-site denominator counted on merged `dev` before the
change, the navigation drawer, both drill-ins, the activity
sidebar, and both modal systems included; the keyboard, touch,
and assistive-technology path; contrast pairs in both themes;
the executing and accepting owners; the single denominator that
will move; and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not queued.
Inventing a modality, a dismissal shortcut, or a swipe gesture
without a button equivalent is forbidden. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Focus, dismissal, and geometry proof, every change

Proof is per surface, never per component in isolation, in FA
and EN, light and dark.

- Keyboard only: the trigger announces its expanded state,
  opening lands focus on the declared target, Tab cycles inside
  a modal drawer and never reaches the page behind it, Escape
  closes one layer at a time, and every close path returns
  focus to the opener or its named neighbour.
- A closed drawer contributes nothing to the tab order or the
  accessibility tree; an open modal drawer makes the page
  behind it inert to keyboard, pointer, and assistive
  technology alike.
- Touch only: open, scroll the body without chaining to the
  page, reach every action at the 44px floor, and close by the
  labelled control; swipe or overlay tap, where present, are
  never the only way out.
- Unsaved input survives an accidental overlay click behind a
  confirmation with safe initial focus; a deleted or
  unavailable entity is stated in place; a background refresh
  changes neither scroll, focus, nor open state.
- At 1440/1024/768/375 and 200% zoom, in FA/RTL and EN/LTR, the
  edge is the logical one, heading, close, and primary action
  stay visible, and the page never scrolls horizontally.
- In forced-colors and under reduced motion the boundary,
  heading, selected state, close control, and focus ring
  survive, and the state change is instant with identical focus
  behaviour.

A drawer that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone
is never drawer acceptance, and code reading alone never passes
a focus, trap, or dismissal item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, drill-ins and modal systems
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   kinds, edges, and focus contract before the verdict, not
   after. DD1 is already decided and is not re-opened here.
3. **Implement** — Frontend #1 builds the shared drawer shell
   and the agent-detail connection in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Semantics, trap, and dismissal change together,
   never the slide animation now and the focus contract later.
4. **Verify** — QA re-checks every named surface by keyboard and
   touch, in forced-colors and reduced motion, across a refresh
   cycle and a deleted-entity case; the denominator never
   silently shrinks, and a removed drill-in or modal dialect
   needs scripted proof its call sites are gone from the merged
   tree, including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and interaction result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. This document is the
  process that decision executes under; it is a decision, not
  an implementation claim, and the drill-in pages shipping
  today receive no credit against it.
- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text.
  No parallel system, synonymous key, or new hardcoded text may
  be created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29
  dead keys only after proof of no consumption, with tests.
  Frontend #1 and Frontend #2 execute in their own sections;
  UI/UX owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Drawer headings, state text, and action
  labels are copy and follow the same rule.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No drawer change
  waives either gate: a destructive action inside a drawer
  still confirms with focus on Cancel, in a layer above the
  drawer, and a busy action in the footer is not accepted until
  the helper that announces it is the one that ships.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so a detail drawer labels stale data
  only with a Backend timestamp and limit, offers no bulk
  action, and never reorders what D1 and D4 fix.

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
drawer score. A drawer change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one drawer/sheet family with named kinds and modality,
C3 logical edge and token geometry,
C4 honest trigger, expanded state, and closed-state removal,
C5 focus entry, trap, Escape layering, and return,
C6 dismissal without silent work loss, scroll contained,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; one-family kinds, logical edge, honest trigger state,
focus behaviour, and safe dismissal are partial because the only
drawer that ships is navigation — an `<aside>` with a cloned
tablist, no dialog semantics, no `aria-expanded` on its trigger,
no trap, no page lock, and a closed state that is only
off-canvas — while detail is still two page drill-ins and two
modal dialects, no bottom sheet exists, layering z-indexes are
literals that disagree between surfaces, the collapse state can
shrink the drawer and hide its close button, and `forced-colors`
is absent panel-wide, while both P0 gates and screenshot
evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| DRS1 | Manager verdict adopting this drawer and sheet process | Manager, UI/UX |
| DRS2 | One drawer shell with named kinds; retire drill-in detail per DD1 | Frontend #1, UI/UX |
| DRS3 | Modal semantics, inert page, closed drawer removed from tab order | Frontend #1, QA |
| DRS4 | Trigger `aria-expanded`/`aria-controls` honest on every opener | Frontend #2, QA |
| DRS5 | Focus entry, trap, one-layer Escape, return on every close path | Frontend #1, QA |
| DRS6 | Unsaved-input guard, deleted-entity state, refresh never closes | Frontend #2, QA |
| DRS7 | Scroll containment, page lock, list position preserved | Frontend #2, QA |
| DRS8 | Named layer scale for drawer, dialog, menu, toast, palette | Frontend #1, UI/UX |
| DRS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DRS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the DD1 drawer shell is built or the next
slide-in surface ships, so modality, focus, and dismissal apply
from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
