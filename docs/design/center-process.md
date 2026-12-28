# Center process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (centered-layout presentation,
naming, axis, measure, text alignment, overflow, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that centers real content — page measure,
dialog and overlay centering, empty and error blocks,
centered text and numbers, icon-in-box centering, and
absolutely positioned center marks — and how the axis being
centered is declared. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged
`dev` evidence counts.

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
| Center presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared center treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
content exists and what priority means; UI/UX states how that
content is centered. Neither may invent the other's half:
centering never promotes, groups, or demotes content Backend
did not publish, and no priority or eligibility rule is
derived from a centered position or a local guess.

## 2. Centering on merged `dev` today

No center component ships, and centering is rebuilt per
surface in at least six dialects. Across the ten panel files
`align-items: center` appears 455 times, `justify-content:
center` 85 times, `place-items: center` 52 times,
`text-align: center` 30 times, auto margins 48 times, and
`left: 50%` with a negative translate or margin 12 more,
while the word `center` itself appears 677 times. The
utility layer names fragments, not a contract:
`.u-flex-center-gap8/10` and `.u-flex-center-wrap8/10/12`
(`base.css:137-141`) center only the cross axis and bake a
literal gap into the name, `.u-text-center` (`base.css:166`)
centers text alone, and `.u-jc-c` (`index.html:1255`) centers
the main axis with `!important` — so "centered" can mean any
one axis, both axes, or only the glyphs, and no call site
says which.

Page and overlay centering each invented their own geometry.
The page column centers by measure: `max-width` plus
`margin-inline: auto` (`index.html:155`), one of only three
`margin-inline: auto` rules in the panel, while the topology
graph centers the same way but also forces `min-width:
640px` (`enterprise.css:1386`), so on a phone the centered
graph is wider than its container. Overlays center by grid:
the login screen (`index.html:664`), the modal scrim
(`enterprise.css:59`), and the terminal overlay
(`enterprise.css:221`) each declare `place-items: center`
locally, and the donut center label centers absolutely with
`inset: 0` and `place-content: center`
(`enterprise.css:3313`). Absolute center marks use physical
coordinates: a break badge at `left: 50%; top: 50%` with a
negative margin (`enterprise.css:715`), a CDN mark with
`translate(-50%, -50%)` (`enterprise.css:1147`), and a
tunnel connector that flips to `left: 50%` under 760px
(`meshtabs.js:761`) — physical left inside an FA/RTL panel,
declared nowhere as a direction decision.

Centered text and numbers disagree the same way. Empty and
error blocks center everything — text, icon, and actions —
in several local recipes (`enterprise.css:147`, `245`,
`392`, `2040`, `2048`; `index.html:671`), hero and node
labels center in others (`index.html:277`, `292`, `894`;
`enterprise.css:682`, `822`, `1041`, `3011`), and table
numbers center in topology and tunnel tables
(`enterprise.css:1718-1725`; `meshtabs.js:588`, `605`)
while other numeric columns align to the edge with tabular
figures, so the same kind of value scans differently per
section and centered digits lose their column alignment.
Icon-in-box centering is the most repeated dialect of all:
dozens of fixed-size boxes declare `display: grid;
place-items: center` or the flex equivalent at sizes from
20px to 88px (`index.html:186`, `241`, `265`, `338`, `834`;
`enterprise.css:87`, `152`, `284`, `303`, `386`, `521`),
some below the 32px fine-pointer floor when the box is also
the control. `forced-colors` appears nowhere in the ten
panel files, so a centered mark whose meaning is carried by
its disc, ring, or background has no system-colour survival
story.

## 3. The center contract

- **Centering must earn its place.** Content is centered
  only when it is real, Backend-published content and a
  manager verdict records why start-aligned layout would
  show it worse: a bounded measure, a modal decision, an
  empty or error state, a single focal value. Centering
  never creates priority, grouping, or importance Backend
  did not publish, never centers running text, forms, or
  data tables to look calm, and never substitutes for a
  heading, label, or empty state. Inventing a centering
  dialect per section is forbidden.
- **One family, named variants, named axis.** A centered
  surface is exactly one of: measure center (a bounded
  column centered in its container); overlay center (a
  dialog or card centered in the viewport or its region);
  state center (empty, error, or loading block centered as
  one unit); text center (short label or value centered in
  its box); or mark center (an icon or glyph centered in a
  fixed box). Each variant has one class or utility,
  defined once, and states which axis it centers — inline,
  block, or both — in the same rule. A utility that centers
  one axis while its name implies both is retired.
- **Measure is declared and never overflows.** Every
  measure-centered column states its maximum width from a
  token, its inline padding, and what happens below that
  width: the column fills the container, content wraps or
  truncates with the full value reachable, and no centered
  child forces a minimum width wider than the container.
  There is no page horizontal scroll at 1440/1024/768/375
  or 200% zoom, and a centered graph, table, or diagram
  scrolls inside its own labelled region or restacks —
  never silently clips its edges to stay centered.
- **Overlay centering keeps the decision reachable.** A
  centered dialog stays fully inside the viewport at every
  width and zoom, its actions keep the 32px fine-pointer
  and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`), and content taller than the viewport
  scrolls inside the dialog with the title and actions
  reachable — never centered off-screen. Centering is
  geometry only: focus order, initial focus, and dismissal
  follow the modal standard, and the P0 danger-focus gate
  is not waived by a centered layout.
- **Centered text stays short and honest.** Only short
  labels, single values, and state blocks center their
  text; paragraphs, hints, errors beside fields, and log
  or code content align to the inline start so FA and EN
  reading edges stay stable. Centered numbers keep tabular
  figures and a declared rule: a numeric column is either
  edge-aligned for scanning or centered as a named variant,
  never both across sections for the same kind of value.
  Latin identifiers and numbers stay isolated in `<bdi>`
  under Q4 so centering never reorders them in FA/RTL.
- **Direction is logical, never physical.** Centering uses
  logical properties — `margin-inline: auto`, inline-axis
  alignment, `inset-inline` — and physical `left: 50%`
  recipes are retired or recorded as a verdict-backed
  exception with their RTL behaviour proven. FA/RTL and
  EN/LTR center identically; a mark that must sit at the
  physical center of a diagram says so, and its label is
  stated in words, not implied by position.
- **Grouping and state are stated in words.** Centering is
  layout, not meaning: headings, labels, or landmarks say
  what the centered block is and why it matters, and
  removing the centering loses no information, only
  arrangement. Position, disc, ring, and background alone
  never encode status, freshness, or severity; unknown or
  stale content is named in words under D3/D12/Q1, never
  centered apart to imply it.
- **Keyboard, touch, and motion agree.** With no pointer
  at all, every centered action is reachable in logical
  order with visible focus the centering never clips, and
  the centered container adds no tab stop or announcement
  of its own. A centered box that is also a control keeps
  the 32/44 floors; a decorative mark takes no tab stop.
  In forced-colors, centered marks survive in system
  colours and words; under reduced-motion, any centering
  transition stills without moving content.

## 4. Proposal gate

Every centering change is one record naming: the change
class (add, re-variant, re-axis, re-measure, re-align-text,
restyle, remove); why start-aligned layout cannot show the
content as well; the content and priority as published by
Backend, including what centered position means; the
variant and axis; the surfaces and sections affected; the
centering and call-site denominator counted on merged `dev`
before the change, script-injected styles included; measure
token and overflow behaviour; dialog geometry at collapse
widths where relevant; text and number alignment rule;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert.
A record missing any field is returned, not queued.
Repurposing centering to fake priority, hide required
content at the edges, or carry state is forbidden. No
priority, grouping, or eligibility is invented here; an
unproven centering stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Center proof, every change

Proof is per surface, never per centered block in isolation,
in FA and EN, light and dark.

- Every centered surface actually takes effect on its
  declared axis: the variant rule applies at that call
  site, verified in the rendered layout, not assumed from
  the class name.
- At 1440/1024/768/375 and 200% zoom, the measure fits,
  no child forces overflow, no data is hidden at the
  edges, and no page horizontal scroll appears.
- A centered dialog is fully reachable at every width,
  actions keep the 32/44 floors, and focus order and
  initial focus follow the modal standard.
- Centered text is short; running text, hints, and field
  errors align to the inline start; numeric columns follow
  one declared rule with tabular figures.
- FA/RTL and EN/LTR center identically by logical
  properties; no physical-left recipe remains unrecorded.
- Removing the centering loses no information; grouping,
  priority, and state still read from words.
- With no pointer at all, every centered action is
  reachable in logical order with visible, unclipped focus.
- In forced-colors, no state signal was secretly carried
  by a centered disc, ring, or background; under
  reduced-motion, centering stills without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never center acceptance, and code reading alone
never passes an overflow or dialog-geometry item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected styles included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, axis, measure, and text rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared center
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, axis, measure, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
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
  of 62 keys are wired today. Centered state blocks follow
  the same rule; no label is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Centered content
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No centering change waives either gate; a
  centered destructive action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no content is centered or
  labelled fresh, stale, online, or offline from an invented
  age, and no bulk-selection centering pattern is introduced
  under D1.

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
one center score. A centering change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and axis only, C3 measure
and overflow declared, C4 centered text and numbers declared,
C5 direction logical in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and axis, measure and overflow, text
and numbers, logical direction, and keyboard/touch/RTL/
forced-colors are partial because centering is rebuilt per
surface in flex, grid, utility, auto-margin, and physical
absolute dialects, a centered graph forces a minimum width
wider than a phone, centered and edge-aligned numeric columns
disagree across sections, physical `left: 50%` recipes sit
unrecorded inside an FA/RTL panel, and no forced-colors layer
exists, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CTR1 | Manager verdict adopting this center process | Manager, UI/UX |
| CTR2 | One center family, named variants and axis; retire dialects | Frontend #1, UI/UX |
| CTR3 | Measure tokens and overflow behaviour declared | Frontend #1, Backend |
| CTR4 | Centered dialog geometry reachable at every width | Frontend #1, QA |
| CTR5 | Centered text short; numeric column rule declared | Frontend #2, Backend |
| CTR6 | Logical direction only; retire physical-left recipes | Frontend #2, UI/UX |
| CTR7 | Icon-mark boxes keep 32/44 floors when controls | Frontend #1, QA |
| CTR8 | Centered state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CTR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CTR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next centered column, overlay, state
block, or center mark change so variant, axis, measure, and
direction apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
