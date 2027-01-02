# Card layout process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (card anatomy, layout, state
presentation, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
card, card grid, or card state enters, changes, or leaves the
panel. It changes no card, implements nothing, waives no gate, and
claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[component inventory](component-inventory.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Card anatomy, layout, state presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Card implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Entity semantics, state meaning, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend states what an entity and its
state mean; UI/UX states how that truth is grouped and read on a
card. Neither may invent the other's half: a card never displays a
state, age, or threshold Backend has not published, and a layout
never hides a state Backend requires the operator to see.

## 2. Card behaviour on merged `dev` today

Cards are everywhere and governed locally. The word `card` appears
in every panel file, and at least a dozen card dialects ship side
by side: `.card` in `quantum-mesh.css:87-94`, `.tunnel-card`
(149 references across the panel files, redefined in
`index.html:156`, `505`, `523`, and again with `!important`
gradient, shadow, and hover lift at `index.html:898-909`),
`.det-card` (`index.html:553-561`), `.doc-card`
(`index.html:847-849`), `.chart-card` (`index.html:418-457`,
`518-520`), `.fl-card` (`enterprise.css:313-348`), `.eng-card`
(`enterprise.css:1995-2028`), `.mtb-agent-card`
(`enterprise.css:2775-2779`, plus an injected variant at
`meshtabs.js:647-648`), `.mtb-eng-card`
(`enterprise.css:2982-2985`), `.pbw-card`
(`enterprise.css:2494-2541`), `.bench-stat-card`
(`index.html:1138-1148`), and `.errcard`
(`quantum-mesh.css:358-372`). The class `.ent-card` is used in
markup and script (`index.html:2078`, `app.js:13070`) but has no
rule of its own in any stylesheet, so its surfaces are styled
entirely by whichever companion class rides along. Padding runs
10px to 18px, radius 8px to 16px, and borders draw on `--ln`,
`--ln2`, `--s3`, and accent tints, with no shared anatomy of
header, body, and footer: some cards name a head and foot
(`.ag-card-head`/`.ag-card-foot`, `.eng-card-top`/`.eng-card-foot`,
`.doc-card-head`), others are a single undifferentiated block.
Grids are equally local — `repeat(auto-fill, minmax(250px, 1fr))`
for the fleet (`enterprise.css:312`), `minmax(150px, 1fr)` for
agent picks (`enterprise.css:2775`), `minmax(190px, 1fr)` for
tunnel picks (`meshtabs.js:647`), fixed four-then-two columns for
KPIs (`quantum-mesh.css:98-99`) — while container queries exist
only in pockets (5 in `enterprise.css`, 7 in `index.html`, none
elsewhere), so most cards respond to the viewport, not to the
space they actually occupy. State is carried by colour and
opacity: a 3px top bar tinted by status (`.fl-card::before`,
`enterprise.css:318-319`), a revoked card at 65% opacity
(`.ag-card-revoked`, `enterprise.css:1579`), a running card by
border and tint (`enterprise.css:2983`), and hover lift on cards
that are not interactive at all (`.tunnel-card:hover` translate,
`index.html:904-909`, removed only by a later `!important` at
`index.html:1419`). Interactive cards mix grammars: real
`<button>` picks with `aria-pressed` (`app.js:10311`), radio
labels with a visually hidden input (`meshtabs.js:2446-2449`,
`enterprise.css:2777`), a whole-card click target declared only
by `cursor: pointer` and hover (`.eng-card[data-cores-open]`,
`enterprise.css:2551-2552`), and `.mtb-card-click` with a
focus ring but no stated role (`meshtabs.js:522`, `539`).
`forced-colors` appears nowhere in the eight panel files, so
boundaries and state carried by tint, shadow, and opacity have no
system-colour survival story.

## 3. The card layout contract

- **One anatomy, named variants.** Every card is one component
  with header (identity and status), body (the facts), and footer
  (actions) regions, in exactly one named variant: summary,
  entity, picker, chart, or error. Local card classes are
  migration debt, not alternatives; a new card class is forbidden,
  and `.ent-card` either becomes the component or is removed.
- **Tokens carry the surface.** Padding, gap, radius, border, and
  elevation come from the spacing, radius, and elevation tokens in
  both themes; literal padding and radius values and `!important`
  redefinitions are debt. A card boundary is visible at rest
  without hover, shadow, or tint.
- **The grid answers to its container.** Card grids declare a
  minimum card width and gap once, use `minmax(0, 1fr)` tracks so
  long names shrink instead of pushing neighbours, and respond by
  container query before viewport query. At the acceptance widths
  1440/1024/768/375 and at 200% zoom there is no page horizontal
  scroll, no hidden data, and no card narrower than its content
  contract; equal-height rows align footers, never stretch facts.
- **State is text, not tint.** Status, staleness, selection, and
  revocation read as a named badge or label beside the identity,
  with colour as reinforcement only. Opacity never carries state
  alone, a top bar never carries status alone, and no card shows
  a stale or pending meaning Backend has not defined.
- **Five states, one copy system.** Loading reserves the card's
  final geometry with a skeleton of the same shape; empty,
  filtered-empty, partial, and error states keep the card frame
  and name what happened and the next action, in the single copy
  system. A failed card never collapses to zero, blank, or a
  silently missing grid cell.
- **Interactive means operable.** A card that acts is a real
  button or link, or contains one named primary action; whole-card
  click without role, name, keyboard path, and visible focus is
  forbidden. Nested actions stay separately reachable, selection
  is announced (`aria-pressed`, radio, or `aria-selected` as the
  pattern requires), and hover lift appears only where activation
  exists. Touch targets meet the 44px floor, fine-pointer targets
  the 32px floor.
- **Overflow never eats identity.** Names and identifiers wrap or
  truncate with the full value reachable by keyboard, touch, and
  assistive technology; status and actions never truncate.
  Technical values sit in `<bdi dir="ltr">`, layout uses logical
  properties, and the card reads correctly in FA/RTL and EN/LTR.
- **Motion and forced-colors keep meaning.** Entrance and hover
  motion use the motion tokens and still under reduced-motion
  without removing state; the forced-colors layer draws the
  boundary and selection in system colours (`CanvasText`,
  `Highlight`, `HighlightText`) so cards remain separable without
  tint or shadow.

## 4. Proposal gate

Every card change is one record naming: the change class (add,
re-variant, restyle, re-grid, state change, remove); the entity
and its Backend-stated semantics, including every state the card
must show; the variant and anatomy regions affected; the surfaces
and sections affected; the call-site denominator counted on merged
`dev` before the change, script-built cards included; grid
minimum, gap, and container behaviour at the acceptance widths;
the five-state presentation and its copy keys; interactive
semantics and accessible name in FA and EN; the executing and
accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a variant
or state colour to a new meaning is forbidden. No state, age, or
threshold is invented here; an unproven card stays unbuilt. A
proposal without a manager verdict changes nothing and receives
no credit; a pending pull request never moves a tally.

## 5. Layout and state proof, every change

Proof is per surface, never per card value in isolation, in FA
and EN, light and dark.

- At 1440/1024/768/375 and 200% zoom, the grid reflows without
  page horizontal scroll, hidden data, clipped identity, or
  footer misalignment, in RTL and LTR alike.
- Every state — loading, empty, filtered-empty, partial, error,
  and each Backend entity state — is reachable and readable as
  text, with the next action named, and no state depends on
  colour, opacity, or hover alone.
- With no pointer at all, every interactive card is reachable in
  logical order, named, and activatable, selection is announced,
  and focus is visible and unclipped by the card boundary.
- Long names, identifiers, and FA/EN mixed values overflow
  gracefully: the full value is reachable, status and actions
  survive, and neighbours do not move.
- In forced-colors, boundary, selection, and focus survive in
  system colours; under reduced-motion, entrance and hover motion
  still without removing meaning.
- Loading geometry matches loaded geometry, so the grid does not
  jump when data arrives.

A surface that cannot be proven at an acceptance width is recorded
as unproven with its owner and next step, never rounded up to a
pass. Green CI alone is never card acceptance, and code reading
alone never passes a layout or state item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals included.
2. **Verdict** — the senior manager decides; UI/UX states the
   anatomy, grid, and state effect before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared card treatment
   and the pilot surface in one pull request per task branch,
   titled with name and role; Frontend #2 adopts in its own
   sections. Anatomy, grid, and state presentation change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface at the acceptance
   widths, by keyboard, in forced-colors, and across all five
   states; the denominator never silently shrinks, and a removed
   card class needs scripted proof of no consumption on the merged
   tree, including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and layout result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Card titles, state labels, and empty/error text are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. An agent card opens that drawer, and closing
  it returns focus to the invoking card action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No card change waives
  either gate; a destructive card action still confirms with focus
  on Cancel, and a busy card action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no card state is defined from an invented
  age, and no bulk-selection card pattern is introduced under D1.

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
card score. A card change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one anatomy and named variants only, C3 container-led grid at
acceptance widths, C4 state as text with five-state presentation,
C5 interactive card operable by keyboard and touch, C6 overflow
keeps identity and actions, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; anatomy, grid, state presentation, interactive
semantics, and overflow are partial because a dozen card dialects
ship together with local grids, state carried by tint and opacity,
whole-card click without role beside real button picks, and
truncation without a full-value path, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CRD1 | Manager verdict adopting this card layout process | Manager, UI/UX |
| CRD2 | One card component; retire local card dialects and `.ent-card` | Frontend #1, UI/UX |
| CRD3 | Container-led grids proven at acceptance widths | Frontend #2, QA |
| CRD4 | State as text; five-state card presentation under SC9 | Frontend #1, Backend |
| CRD5 | Interactive cards operable; no role-less whole-card click | Frontend #1, QA |
| CRD6 | Overflow keeps identity; full value reachable | Frontend #2, QA |
| CRD7 | Forced-colors system-colour layer with surviving boundary | Frontend #1, QA |
| CRD8 | Card copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| CRD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CRD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next card, grid, or card-state change so anatomy
and state meaning apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update remains
last, after a recount.
