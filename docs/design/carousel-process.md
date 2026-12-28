# Carousel process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (carousel and slide
presentation, rotation and control wording, keyboard and
touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that shows one item or group from an ordered
set while the rest wait off-view — slides, rotating panels,
paged cards, and swipeable strips — and how slide identity,
position, controls, and rotation are declared. It changes no
surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Carousel/slide presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared carousel treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Slide meaning, eligibility, order, rotation semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each slide means, which slides exist, their authoritative
order, and whether timed rotation has any product meaning;
UI/UX states how position, controls, and motion are
presented. Neither may invent the other's half: presentation
never reorders, drops, merges, or relabels slides Backend
published, and no rotation interval, slide count, or
eligibility rule is derived from an invented cadence.

## 2. Carousels on merged `dev` today

No carousel component ships. In the ten panel files,
`carousel`, `slideshow`, `autoplay`,
`aria-roledescription`, and `scroll-snap` appear nowhere,
and no slide region, slide picker, or rotation control
exists. The word "slide" is local motion vocabulary, not a
component: the topbar language pill thumb slides to the
active segment (`app.js:1443`), dashboard chart samples
glide into place over 900ms (`app.js:2753`, `3065-3082`),
"sliders" is an actions icon and a wizard weight range
(`meshtabs.js:1422`, `2931`; `wizard.js:483`), a topology
page "slides in" between steps (`topology.js:1002`), and
modals use an `entSlideIn` entrance (`enterprise.css:120-122`).
None of these presents an ordered set one slide at a time,
and none may be renamed a carousel to borrow this contract.

Sequential movement instead lives in neighbouring dialects.
Wizards move step to step with Back and Next buttons
(`app.js:7240`, `7325-7326`, `7548`), where position is a
task step, not a browsable slide. Horizontal overflow is a
layout escape, not a carousel: maps and tables scroll inside
their regions (`enterprise.css:606`, `1381`, `2586`), while
agent filters, the MTR legend, and wizard steps scroll
sideways with the scrollbar hidden on the first two
(`enterprise.css:1821`, `1842`, `2443`), so off-view items
exist with no position statement, no previous/next control,
and, where the scrollbar is hidden, no visible sign that
more items wait. Pagination has a dots style
(`enterprise.css:3179`) but no slide identity or denominator
grammar. There is no swipe handling: the only touch listener
records operator activity (`app.js:204`), so any future
swipeable strip would invent its gesture, keyboard, and
announcement behaviour locally unless this process governs
it first.

Timers rotate data, not slides, and their silhouettes are
easy to confuse with rotation. Polls refresh the bell,
panels, connections, and MTR on fixed intervals
(`app.js:12702-12709`), and a legacy confirmation banner
counts down once a second (`mesh.js:2042`). Neither moves
an operator through an ordered set, neither pauses for
reading as a carousel must, and neither states a slide
position. `forced-colors` appears nowhere in the ten panel
files, so a future current-slide dot, progress bar, or
selected picker would have no system-colour survival story;
reduced-motion rules exist locally (`enterprise.css` carries
fifteen) but no rotation contract tells them what to still.

## 3. The carousel contract

- **A carousel must earn its place.** A carousel is allowed
  only where Backend publishes a genuinely ordered set, one
  slide is the honest unit of attention, and a manager
  verdict records why a list, grid, tabs, or disclosure —
  where every item stays reachable and comparable — would
  misrepresent the content. Operational state, alerts,
  errors, and anything an operator must not miss are never
  carousel-only: the same items stay reachable in a
  non-rotating list, and hiding required state off-view is
  forbidden. Inventing a carousel dialect per section is
  forbidden.
- **One family, named variants.** A carousel is exactly one
  of: manual (operator moves only); auto-rotating (timed
  advance under the rotation rules below); or paged strip
  (a scrollable row with stated position). Each variant is
  a labelled region whose name states its content, slides
  are grouped and labelled as slides only where the full
  keyboard contract below ships, and tab, menu, listbox, or
  feed naming is never borrowed for slides. A wizard step
  sequence and a scrolling table are not variants.
- **Slide identity and position are stated.** Every slide
  states what it is in words, and the carousel states
  position with its denominator — "slide 2 of 5" in the
  single copy system — in visible text or an accessible
  name, never as dots alone. The denominator is the
  Backend-published set; a filtered or eligible subset
  states its filter and both counts. Unknown, loading, and
  failed slide sets are named states, never zero slides,
  an empty carousel, or the previous set presented as
  current.
- **Controls are named and complete.** Previous and next
  controls name their direction and destination slide in
  words, meet the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`), and state
  end-of-set behaviour: wrap or stop is declared before
  first use, and a stopped control states why without
  hover. A slide picker, where present, names every slide
  it jumps to, marks the current slide in words as well as
  shape or colour, and never becomes the only way to reach
  a slide. Dots without names are decoration, not controls.
- **Rotation never takes the operator by surprise.**
  Auto-rotation is off by default and ships only with a
  Backend-published reason and interval; it pauses on
  hover, focus within, touch, reduced-motion, hidden
  document, and hidden panel, and a visible pause/stop
  control sits with the carousel, named in words. Rotation
  never moves focus, never advances while the operator is
  reading, selecting, or acting inside a slide, and never
  announces slide by slide; a resumed rotation states that
  it resumed. No interval is invented here.
- **Hidden slides are honestly hidden.** A slide that is
  off-view is absent from the tab order and the
  accessibility tree, or the carousel declares a paged
  strip where off-view items remain reachable by scroll
  and keyboard with position stated. Focus never lands on
  an invisible control; when the current slide is removed
  or refreshed away under focus, focus returns to the
  successor slide heading or the carousel heading, never
  to the body. Slide changes are announced once, politely,
  as identity and position, never assertively.
- **Keyboard, touch, and direction agree.** With no pointer
  at all, the region, controls, picker, and every slide
  action are reachable in logical order; arrow-key travel,
  where offered, follows the declared FA/RTL and EN/LTR
  direction, and Home/End reach the first and last slide.
  Swipe, where offered, is an addition to — never a
  replacement for — named controls and keyboard travel,
  and a swipe that starts on a slide action never fires
  that action. Geometry holds at 1440/1024/768/375 and
  200% zoom with no page horizontal scroll and no
  neighbouring data hidden; current-slide, focus, and
  boundary survive forced-colors in system colours and
  words, and slide motion uses the motion tokens and
  stills under reduced-motion without removing the
  position signal.
- **States and actions are honest.** Loading, empty,
  filtered-empty, unavailable, failed, stale-with-last-good,
  paused, and end-of-set are separate named states; unknown
  is never zero, empty, healthy, or current. Slide actions
  name their slide, state their consequence before acting
  where the effect leaves the carousel, confirm destructive
  actions with focus on Cancel, announce busy and result
  once, and never fire twice. Bulk actions follow D1: none
  are introduced in phase 2.

## 4. Proposal gate

Every carousel change is one record naming: the change class
(add, re-variant, re-order, re-rotate, restyle, remove); why
a list, grid, tabs, or disclosure would misrepresent the
content; the slide semantics, eligibility, and order as
published by Backend, including what rotation, selection, or
a slide action actually changes; the variant; the surfaces
and sections affected; the slide and call-site denominator
counted on merged `dev` before the change, script-built
slides included; position, denominator, picker, and
end-of-set behaviour; rotation interval, pause conditions,
and announcement; keyboard, touch, and direction behaviour;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned,
not queued. Repurposing a carousel to hide required state,
or rotating operational state past an operator, is
forbidden. No interval, order, or eligibility is invented
here; an unproven carousel stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Carousel proof, every change

Proof is per surface, never per slide in isolation, in FA
and EN, light and dark.

- With no pointer at all, the region, previous/next
  controls, picker, and every slide action are reachable
  in logical order and named for their slide; off-view
  slides take no focus.
- Position and denominator read as declared at the first,
  middle, and last slide; wrap or stop behaves as stated;
  loading, empty, filtered-empty, failed, unavailable,
  paused, stale, and end-of-set states each read as their
  named state, and unknown never reads as zero or current.
- Auto-rotation, where approved, pauses on hover, focus,
  touch, reduced-motion, and hidden document or panel,
  resumes only as declared, and its pause/stop control is
  reachable and named; rotation moves no focus and
  announces nothing slide by slide.
- Slide identity, current-slide marking, and picker state
  survive with colour removed; arrow travel follows
  FA/RTL and EN/LTR direction; swipe never replaces named
  controls and never fires a slide action.
- Slide actions name their slide, confirm destructive
  effects with focus on Cancel, announce busy and result,
  and cannot double-fire; removing the current slide under
  focus returns focus as declared.
- At 1440/1024/768/375 and 200% zoom, controls meet the
  32/44 floors, slide motion causes no layout shift under
  the reader or page horizontal scroll, and the same items
  remain reachable without rotation.
- In forced-colors, current slide, boundary, and focus
  survive in system colours and words; under
  reduced-motion, rotation and slide travel still without
  removing the position signal.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never carousel acceptance, and code reading alone
never passes a rotation or focus item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected slides included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, position, and rotation effect before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared carousel
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, position, controls,
   and rotation change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across rotation pause and
   resume, refresh success and failure, and travel to both
   ends of the set; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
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
  of 62 keys are wired today. Carousel position, rotation,
  empty/error text, and slide action labels are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A carousel inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No carousel change waives either gate; a
  destructive slide action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no slide is labelled fresh
  or stale from an invented age, and no bulk-selection
  carousel pattern is introduced under D1.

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
one carousel score. A carousel change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 slide identity,
position, and denominator stated, C4 rotation and pause
stated, C5 controls, picker, and end-of-set in words,
C6 keyboard, touch, RTL, and forced-colors, C7 P0 gate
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
the only pass; family, slide identity/position/denominator,
rotation/pause, controls/picker/end-of-set, and
keyboard/touch/RTL/forced-colors are partial because no
carousel ships while sequential movement lives in wizard
steps, hidden-scrollbar overflow strips, and pagination
dots with no position grammar, timers rotate data rather
than slides with no pause-for-reading contract, and no
forced-colors layer exists, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CAR1 | Manager verdict adopting this carousel process | Manager, UI/UX |
| CAR2 | One carousel family; retire local sequential dialects | Frontend #1, UI/UX |
| CAR3 | Slide identity, position, and denominator stated | Frontend #1, Backend |
| CAR4 | Rotation off by default; pause and stop in words | Frontend #1, QA |
| CAR5 | Named controls, picker, and end-of-set behaviour | Frontend #2, UI/UX |
| CAR6 | Hidden slides out of tab order and accessibility tree | Frontend #1, QA |
| CAR7 | Named states distinct: empty, failed, unknown, stale | Frontend #2, Backend |
| CAR8 | Carousel copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| CAR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CAR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next carousel, rotating panel, paged
card, or swipeable strip change so slide identity, position,
controls, and rotation apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
