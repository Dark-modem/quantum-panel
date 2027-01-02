# List row process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (list-row grammar, density meaning,
keyboard model, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
list or table row, its activation, its density, or its current
state enters, changes, or leaves the panel. It changes no row,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[table standard](table-standard.md),
[responsive layout standard](responsive-layout-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Row grammar, density, keyboard model, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Row implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Row identity, order, state semantics, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend states what a row is, how rows
are ordered, and what its state means; UI/UX states how that truth
reads and is reached. Neither may invent the other's half: density
never hides a field Backend published, and a row never promises an
order or a state Backend has not defined.

## 2. List rows on merged `dev` today

Rows ship in at least four grammars. The named table system is
`.ent-tbl` inside a labelled, focusable `.ent-tbl-wrap`
(`enterprise.css:20-44`): sticky header, cell insets from
`--ent-tbl-py`/`--ent-tbl-px`, hover and `:focus-within` row tint,
and `.ent-row-action`, a real button carrying the row identity,
which agents and tunnels already use (`meshtabs.js:2835`,
`meshtabs.js:1363`). Beside it, tunnels render a second dialect,
`.tnl-row`, a CSS grid with its own header, hover, and name button
(`enterprise.css:1222-1246`), which at 900px hides the engine and
ports columns outright (`enterprise.css:1246-1252`) instead of
stacking them. Topologies render a third: `.topo-list-row` is a
table row rebuilt as a grid, `tabindex="0"` with an `aria-label`
(`topology.js:1475`), whole-row click activation, and an Enter /
Space handler on the list container (`topology.js:3117-3128`) that
does not check whether the key came from a nested action button,
so keyboard activation of a row action can also open the row.
Dashboard peers are a fourth: `.pt-row` is a `div` with
`role="row"` and `tabindex="0"` outside any table or grid context
(`app.js:3674`), activated by click and Enter / Space handlers
bound per row, with its explanation in hover-only `title`. Density
is real but narrow: `--ent-tbl-py` moves from `--sp-2` to `--sp-1`
under `html[data-dens="compact"]` (`tokens.css:468-484`), the
choice persists in `localStorage` as `quantum_dens` and applies
before first paint (`index.html:44`), and the setting is honestly
labelled "Table density" (`index.html:3378-3381`) — but it reaches
only surfaces consuming that token, while the topology row keeps a
76px minimum height (`enterprise.css:1276`) and other lists keep
local padding, so one setting produces several densities. The
token comment already states the right rule — density changes cell
insets, not the size of a button embedded in a row
(`tokens.css:483`) — yet nothing enforces the 32px fine-pointer
and 44px touch floors inside compact rows, and `.ent-row-action`
has no minimum height at all (`enterprise.css:39`). Current-row
meaning is colour and class only: `aria-current` appears once in
the eight panel files and in no list, `aria-selected` belongs to
tabs and options rather than rows, and `forced-colors` appears
nowhere, so hover tint, current tint, and focus-within tint have
no system-colour survival story. Row state text follows the same
split as everywhere else: zero of the 62 approved `state.*` keys
are wired, so a row's status reads through local dialects.

## 3. The list row contract

- **One row grammar.** A data row is a real table row in
  `.ent-tbl`, or a named list item where no columns exist. Grid
  reconstructions of tables, `role="row"` outside a table or grid,
  and per-section row dialects are migration debt, not
  alternatives; a new row class is forbidden.
- **Identity is the activation.** Where a row opens a detail, the
  row identity — name or key — is a real button or link
  (`.ent-row-action`) naming the object in FA and EN. Whole-row
  click may supplement it for pointer users, never replace it, and
  a row is never itself a tab stop beside its own actions.
- **Keyboard never hijacks.** Enter and Space act on the focused
  control only. A container key handler that opens the row must
  ignore events from nested buttons, links, and inputs; focus
  order is identity, then row actions in visual order; arrow-key
  row navigation, if ever added, is one declared model with roving
  tabindex, not a second tab stop per row.
- **Density is insets, not targets.** Comfortable and compact move
  `--ent-tbl-py` only. Density never shrinks a control below 32px
  for fine pointers or 44px for coarse pointers, never reduces
  font size below the 12px floor, and never hides a column, field,
  or action. Extending density beyond table insets needs a manager
  verdict and its own denominator.
- **No data hidden by width or density.** At narrow widths a row
  stacks with labelled fields, as the topology row already does
  with `data-label` (`enterprise.css:1396-1400`); `display: none`
  on a data column, as in `.tnl-row` today, is forbidden. The page
  never scrolls horizontally; the labelled table region may.
- **Hover and current are never colour-only.** Hover, focus-within,
  and current-row states differ by more than tint: current carries
  `aria-current` or an explicit text marker, focus keeps the shared
  ring unclipped, and every row action is reachable and visible
  without hover. Actions revealed only on hover are forbidden.
- **State reads as text.** Row status is token colour plus text
  plus shape under the status standard, with state words from the
  single copy system; a coloured dot alone never carries state,
  and stale or pending rows show their Backend timestamp, never an
  invented age threshold.
- **Order is Backend truth.** Row order follows the published
  rule for the section; D4 fixed agent order with no sorting
  stands, and no density, filter, or refresh silently reorders
  rows under the operator's focus. A refresh that replaces rows
  preserves focus and scroll position or states why it cannot.
- **Forced-colors keeps the row readable.** The forced-colors
  layer uses system colours (`CanvasText`, `Highlight` for focus
  and current, `GrayText` only where truly ineligible) with row
  borders surviving, so identity, state, current, and actions
  remain distinguishable without tint.

## 4. Proposal gate

Every row change is one record naming: the change class (add,
re-grammar, activate, density, current-state, resize, remove); the
row identity and its Backend-stated order and state semantics; the
activation path for pointer, keyboard, touch, and assistive
technology; the surfaces and sections affected; the call-site
denominator counted on merged `dev` before the change, script-built
rows included; density behaviour against the 32px/44px floors;
narrow-width stacking with no hidden field; hover, focus-within,
and current treatment without colour; the accessible name of the
identity and each row action in FA and EN; the executing and
accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a row state
or density value to a new meaning is forbidden. No order, state, or
threshold is invented here; an unproven row stays unshipped. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Keyboard and density proof, every change

Proof is per surface, never per row value in isolation, in FA and
EN, light and dark, comfortable and compact.

- With no pointer at all, every row identity and action is
  reachable in logical order, Enter and Space act only on the
  focused control, and no row adds a tab stop beside its actions.
- In compact density, every row control still meets the 32px
  fine-pointer floor, touch targets meet 44px, and no field,
  column, or action disappears at any density or width.
- At rest with no hover, identity, state, current row, and actions
  are distinguishable, and the same holds in forced-colors with
  system colours and at 200% zoom.
- A live refresh preserves focus, scroll position, and row order,
  or announces the change; focus never falls to the body silently.
- RTL mirrors inline order and alignment only; identity, numbers,
  and technical values stay isolated with `<bdi dir="ltr">` where
  required, and the density setting reads the same in both
  directions.
- Reduced-motion removes row transition without removing hover,
  current, or focus meaning.

A surface that cannot be proven without a pointer is recorded as
unproven with its owner and next step, never rounded up to a pass.
Green CI alone is never row acceptance, and code reading alone
never passes a keyboard or density item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals included.
2. **Verdict** — the senior manager decides; UI/UX states the
   grammar, keyboard, and density effect before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared row treatment
   and the pilot surface in one pull request per task branch,
   titled with name and role; Frontend #2 adopts in its own
   sections. Grammar, activation, and density change together,
   never the tint now and keyboard parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   compact density, narrow stacking, and forced-colors; the
   denominator never silently shrinks, and a removed row dialect
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and meaning result; the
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
  Row state words, identity labels, and density labels are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Opening the drawer from a row returns focus
  to that row's identity on close. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No row change waives
  either gate; a correctly labelled row action is not a fix for a
  destructive confirmation focusing danger, and a busy row is not
  announced while `aria-busy` is dead.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no row state is defined from an invented
  age, and no selection column or bulk bar is introduced under D1.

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
row score. A row change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one row grammar only, C3 keyboard activation without hijack or
extra tab stop, C4 density insets only with size floors kept,
C5 hover/current readable without colour, C6 no field hidden by
width or density, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; grammar, keyboard, density, non-colour state, and
no-hidden-field are partial because four row dialects ship
together, whole-row handlers can hijack nested actions, density
reaches only token consumers without enforced floors, current is
tint-only, and narrow rows still hide columns, while both P0 gates
and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| ROW1 | Manager verdict adopting this list row process | Manager, UI/UX |
| ROW2 | Retire grid/`role="row"` row dialects into one grammar | Frontend #1, UI/UX |
| ROW3 | Identity-button activation; remove row tab stops | Frontend #2, UI/UX |
| ROW4 | Container key handlers ignore nested controls | Frontend #1, QA |
| ROW5 | Density insets only; enforce 32px/44px floors in rows | Frontend #1, QA |
| ROW6 | Stack narrow rows; no column hidden by width | Frontend #2, QA |
| ROW7 | Current row by `aria-current`/text, not tint alone | Frontend #1, UI/UX |
| ROW8 | Forced-colors system-colour layer for rows | Frontend #1, QA |
| ROW9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ROW10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next row, density, or row-activation change so
grammar and keyboard parity apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
