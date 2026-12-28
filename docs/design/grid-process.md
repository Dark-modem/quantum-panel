# Grid process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (grid presentation, cell and
selection naming, keyboard behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
two-dimensional cell surfaces: when a surface is a data table,
when it is an interactive grid, how cells, rows, columns, focus,
active cell, and selection are declared, and how those states
survive refresh, filtering, sorting, paging, and re-render. It
changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts. CSS layout grids
are not grid widgets and are governed by layout standards, not
by this process.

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
| Grid presentation, naming, selection text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared grid treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Cell meaning, identity, eligibility, order, thresholds, edit semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each row, column, and cell means, the stable identity of every
row, which cells may be selected or edited, the authoritative
order, and what an edit or selection causes. UI/UX states how
focus, active cell, selection, and eligibility are presented.
Neither may invent the other's half: presentation never creates
a selection or edit meaning Backend has not published, and no
cell state is derived from an invented age, severity, or
freshness limit.

## 2. Grid surfaces on merged `dev` today

No grid component ships, and no surface is an interactive grid
widget. Across the ten panel files there is no `role="grid"`,
no `role="gridcell"`, no `aria-rowcount`, `aria-colcount`,
`aria-rowindex`, or `aria-colindex`, and no
`aria-multiselectable`. What ships instead is three neighbouring
grammars. First, native tables: 47 `<table` openings across
`index.html` (3), `app.js` (10), `mesh.js` (20), `meshtabs.js`
(7), `topology.js` (1), and `wizard.js` (6), carrying most
two-dimensional data as read-only rows with actions inside
cells. Second, script-built table lookalikes: the tunnels list
is a `role="table"` div whose header cells are bare spans with
no `columnheader` role (`index.html:1777-1785`), the dashboard
peer list is a `role="table"` with real `columnheader` spans
(`index.html:1903-1904`), and the topology list is a native
table with explicit redundant roles (`index.html:1716-1717`).
Third, CSS layout: 228 `display:grid` declarations across the
style-bearing files arrange cards, KPI tiles, and form fields
(`index.html:235-239`, `enterprise.css` throughout); these are
layout, carry no cell semantics, and must never be announced
as grids.

Interactivity is row-shaped, never cell-shaped. Dashboard peer
rows are each a tab stop with Enter and Space activation
(`app.js:3674-3685`), topology rows are each a tab stop while
also containing nested action buttons (`topology.js:1475-1482`),
and sortable error headers are each a tab stop with
`aria-sort` (`app.js:4686`). There is no roving tabindex across
cells, no arrow-key travel between cells, no Home or End
contract for a cell surface, and no declared behaviour when a
refresh re-renders the row that holds focus. A keyboard operator
pays one tab stop per row or header, and nothing states whether
that cost is intended.

Selection does not exist at cell level. `aria-selected` appears
only on navigation tabs and on listbox options, never on a row
or cell; no surface declares single versus multiple selection,
an active cell distinct from a selected cell, a selection
count, or what selecting would cause. Eligibility is likewise
undeclared per cell: disabled actions inside cells explain
themselves, where at all, through hover-only `title` text, and
an unavailable or unknown cell value renders as a dash or a
stale value with no named state. `forced-colors` appears
nowhere in the ten panel files, so cell boundaries, focus, and
any future selection have no system-colour survival story. The
result is honest read-only data with row actions, but no
contract an interactive or editable grid could be built or
accepted against.

## 3. The grid contract

- **One family, named variants.** A two-dimensional surface is
  exactly one of: a native data table for read-only data with
  actions in cells, which is the default; an interactive grid
  (`role="grid"` with `gridcell`, `rowheader`, and
  `columnheader`) only where cell-level focus or selection is
  a published operator task; or an editable grid only after a
  manager verdict naming the edit semantics Backend owns. CSS
  layout grids, card walls, KPI tiles, charts, and heatmaps
  keep their own patterns and never borrow grid roles.
  Script-built `role="table"` lookalikes converge on native
  tables; inventing a fourth grammar is forbidden.
- **Cells are named by their headers.** Every column and row
  header is real header markup or the matching header role,
  associated so assistive technology announces the header with
  the cell. The surface has an accessible name stating what
  the rows are, its row and column counts are declared in
  words where they matter, and a virtualised or paged surface
  declares `aria-rowcount` and per-row `aria-rowindex` (and
  column equivalents) from Backend-published totals, never
  from the rendered window alone. Unknown totals are stated
  as unknown, never as the visible count.
- **Focus is one tab stop with complete travel.** An
  interactive grid is entered once; arrow keys move the active
  cell in the declared direction in FA/RTL and EN/LTR, Home
  and End reach the row ends, Ctrl+Home and Ctrl+End reach the
  grid ends, and PageUp and PageDown move by a declared page.
  Focus is visible and distinct from selection in both
  themes, the active cell is scrolled into view without page
  horizontal scroll, and leaving and re-entering the grid
  returns to the last active cell. Read-only tables keep
  ordinary tab order through their actions and never trap
  arrow keys.
- **Active and selected are two states.** The active cell is
  where keyboard focus rests; selection is a separate,
  Backend-meaningful state announced with `aria-selected` and
  shown in words or shape, never colour alone. The selection
  model — none, single row, single cell, or multiple — is
  declared before first use, with its consequence in words;
  browsing never selects, and selection never commits an
  action by itself. Multiple selection declares
  `aria-multiselectable`, a live count with its denominator
  named, and how range selection works; it introduces no
  bulk action under D1. Clearing selection is one named
  action, and a selection that becomes ineligible is named,
  not silently dropped.
- **Eligibility and cell state are spoken.** A cell that
  cannot be selected, edited, or acted on stays present,
  disabled, with its reason in words beside it, discoverable
  without hover. Loading, refreshing, stale, partial, empty,
  filtered-empty, failed, and unavailable are named states
  distinct from zero, blank, and each other; an unknown value
  is never rendered as zero or as the previous value presented
  as current. Freshness and any stale limit come only from
  Backend and QA evidence under D3/D12/Q1.
- **Editing is explicit or absent.** In an editable grid,
  entering edit mode, committing, and cancelling are declared
  gestures; Escape cancels without writing, commit validates
  inline beside the cell naming the failed rule, raw Backend
  text is never shown, and a failed commit keeps the
  operator's input and focus. A destructive edit confirms
  with focus on Cancel. Read-only and interactive grids never
  accept typed input into a cell by accident.
- **Refresh preserves the operator's place.** Re-render,
  polling, sorting, filtering, and paging preserve focus,
  active cell, and selection by stable Backend identity,
  never by row position alone. If the focused or selected row
  disappears, focus moves to a declared neighbour and the
  change is announced once; it never falls to the document
  body. Sort state is declared with `aria-sort` on the real
  header, the authoritative order is Backend's, and D4 fixed
  agent order is never re-sorted by presentation.
- **Geometry, language, and motion hold.** Interactive cells
  and in-cell actions meet the 32px fine-pointer and 44px
  touch floors (`tokens.css:77-78`, `base.css:191-194`).
  Technical values stay Latin, mono, and bidi-isolated inside
  FA text. At 1440/1024/768/375 and 200% zoom the surface
  scrolls inside its own region with headers reachable,
  never causes page horizontal scroll, and never hides a
  column of data without a declared alternative. In
  forced-colors, boundaries, focus, active cell, and
  selection survive in system colours and words; motion uses
  the motion tokens and stills under reduced-motion without
  removing state.

## 4. Proposal gate

Every grid change is one record naming: the change class
(add, re-variant, re-select, re-edit, re-order, restyle,
remove); the surface and sections affected; the variant and
why a native table is or is not enough; row, column, and cell
semantics and stable identity as published by Backend; the
call-site denominator counted on merged `dev` before the
change, script-built rows included; header association and
declared counts, including virtualised totals; the focus model
and complete keyboard travel in FA/RTL and EN/LTR; the
selection model, its consequence, count denominator, and
clearing action; eligibility and named cell states; edit
gestures, validation, and failure behaviour where editing
exists; refresh, sort, filter, and paging preservation;
geometry at the acceptance widths and forced-colors
behaviour; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. No selection meaning, order, age, or
threshold is invented here; an unproven grid stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Grid proof, every change

Proof is per surface, never per cell in isolation, in FA and
EN, light and dark.

- With no pointer at all, the surface is entered in logical
  order, its name, dimensions, and selection model are
  announced, arrow travel reaches every cell including header
  cells, Home/End and paging behave as declared, and focus
  is visible and distinct from selection throughout.
- Headers are announced with their cells; declared counts
  match Backend totals under paging or virtualisation;
  unknown totals and unknown cell values read as unknown,
  never as zero, blank, or current.
- Selection follows the declared model exactly: browsing
  selects nothing, the count and denominator stay truthful,
  ineligible cells refuse with a spoken reason, clearing
  works, and no selection commits an action or a bulk
  operation by itself.
- Refresh, polling, sorting, filtering, and paging preserve
  focus, active cell, and selection by identity; a vanished
  row moves focus to the declared neighbour with one
  announcement; sort state and D4 order hold.
- Where editing exists, commit, cancel, inline validation,
  failed-commit recovery, and destructive confirmation with
  focus on Cancel are proven by keyboard alone; where it does
  not, typing into a cell changes nothing.
- At 1440/1024/768/375 and 200% zoom, floors hold, scrolling
  stays inside the region, no data column vanishes without
  its declared alternative, and RTL travel direction is
  correct. In forced-colors, boundaries, focus, active cell,
  and selection survive in system colours and words; under
  reduced-motion, movement stills without removing meaning.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never grid acceptance, and code reading alone never
passes a keyboard, selection, or cell-state item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected rows included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, selection model, and focus effect before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared grid
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, headers, focus, and selection
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across refresh and re-render, and with
   ineligible and vanished rows; the denominator never
   silently shrinks, and a removed dialect needs scripted
   proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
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
  of 62 keys are wired today. Grid names, header text,
  selection counts, eligibility reasons, and cell-state text
  are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Opening that drawer
  from a grid cell returns focus to the invoking cell on
  close. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No grid change waives either gate; a destructive
  cell action still confirms with focus on Cancel, and a busy
  grid still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no cell is marked stale,
  selected, or ordered from an invented age or rank, and no
  bulk-selection grid pattern is introduced under D1.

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
one grid score. A grid change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 headers, counts,
and cell naming declared, C4 focus model and keyboard travel
complete, C5 active/selection model declared and truthful,
C6 eligibility and named cell states spoken, C7 P0 gate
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
the only pass; family, headers/counts, focus travel, selection
model, and eligibility/cell states are partial because native
tables, script-built table lookalikes, and CSS layout grids
ship together with no grid widget, no cell-level focus or
selection contract, per-row tab stops, hover-only eligibility
reasons, unnamed unknown states, and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| GRD1 | Manager verdict adopting this grid process | Manager, UI/UX |
| GRD2 | One grid family; converge table lookalikes on native tables | Frontend #1, UI/UX |
| GRD3 | Header association and declared counts per surface | Frontend #1, Backend |
| GRD4 | One-tab-stop focus model with complete cell travel | Frontend #1, QA |
| GRD5 | Active/selection model declared; count denominator truthful | Frontend #2, Backend |
| GRD6 | Eligibility reasons and named cell states in words | Frontend #2, QA |
| GRD7 | Refresh/sort/filter preservation by stable identity | Frontend #1, QA |
| GRD8 | Grid copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| GRD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| GRD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next table, cell-selection, or
two-dimensional surface change so variant, focus, and
selection meaning apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
