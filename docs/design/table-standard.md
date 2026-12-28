# Quantum Panel — Table Standard (Phase 2)

Status: standard only; nothing here is implemented by this
document. It fixes the table contract for the six sections
(dashboard, agents, topologies, tunnels, cores, benchmark)
on upstream `dev` `f44a535`. It builds on, and does not
repeat, the component shell contract in
[`component-inventory.md`](./component-inventory.md) §3/§9
(PR #107), the breakpoint and overflow contract in
[`responsive-layout-standard.md`](./responsive-layout-standard.md)
(PR #109), the accessibility standard (PR #106), typography
and spacing (PR #102), iconography (PR #97), state copy
(PR #77), the section specs (PR #83 agents, #84 topologies,
#89 tunnels, #93 cores/benchmark), and the decided open
items D1 (no bulk actions in phase 2) and D4 (no sortable
columns, fixed default order) in
[`open-design-decisions.md`](./open-design-decisions.md)
(PR #95). Links to unmerged PRs resolve when they merge, in
the senior manager's order. Audit evidence is a scripted
scan of the eight `internal/panel/` files
(`index.html`, `app.js`, `meshtabs.js`, `topology.js`,
`base.css`, `tokens.css`, `enterprise.css`,
`quantum-mesh.css`) read at `f44a535`; counts below are
reproducible from that scan, not from a running panel.

## 1. Audit — inventory

- 21 `<table>` elements: `index.html` 3, `app.js` 10,
  `meshtabs.js` 7, `topology.js` 1. 19 have `<thead>`,
  all 21 have `<tbody>`; 130 `<th>` and 136 `<td>` template
  occurrences. No table has a `<caption>`.
- One shared dialect, several skins. `ent-tbl` is the base
  class on 20 of 21 tables (11 plain, the rest with a
  section modifier: `bench-results` ×2, `mtb-tun-tbl`,
  `topo-list-table`, `ctun-tbl`, `art-tbl`, `chk-tbl`,
  `kt-tbl`, `ent-stack`); the exception is `sp-ttable`
  (`app.js:6858`). Wrappers diverge more: `ent-tbl-wrap`
  (enterprise.css:20-23) beside `ctun-tblwrap`
  (enterprise.css:2586), `art-tblwrap` (:2101),
  `kt-tblwrap` (:2709) and the legacy `tblwrap` family in
  `quantum-mesh.css` (22 references).
- The shell is already tokenised: `--ent-tbl-fs` is
  `--fs-body`, `--ent-tbl-head-fs` is `--fs-caption` (12px),
  cell padding is `--ent-tbl-py`/`--ent-tbl-px` =
  `--sp-2`/`--sp-3` (8/12px), compact density drops
  `--ent-tbl-py` to `--sp-1` (4px) (`tokens.css:466-484`).
  Header is sticky (`enterprise.css:25-31`), rows highlight
  on hover and focus-within (:37-38), there is no zebra.
- Numeric alignment exists and is used: `.num` is
  end-aligned with tabular numerals (enterprise.css:41);
  61 `td.num` and 26 `th.num` occurrences. `.mono` cells
  use `--ent-code-fs` 12px (:42).
- A density control already exists (comfortable/compact,
  `index.html:3378-3382`, wired in `app.js:9402-9412` with
  `aria-pressed`), but it only moves the `ent-tbl` padding
  token; legacy table padding (`quantum-mesh.css:137-138`,
  7px/10px, off the 4/8 grid) does not respond to it.

## 2. Audit — gaps

### 2.1 Columns, headers, scope

- Only 7 of 130 `<th>` carry `scope=`, all `scope="col"`
  in the topologies list header (`index.html:1717`); no
  `scope="row"` anywhere, so row identity (agent name,
  tunnel key, core name) is never programmatically a
  header. This is the #106 gap, measured again here.
- Header language is inconsistent. Agents and tunnels use
  icon + localised label (`meshtabs.js:2783-2793` agents,
  8 columns; `meshtabs.js:1413-1423` tunnels, the decided
  9 columns). Dashboard tables hardcode English headers
  (`index.html:2195`, `:2267`), benchmark and cores headers
  call `tr('', '…')` with an empty key, so the English
  fallback is the only text (`app.js:10488-10492`,
  `app.js:14136-14147`). One dashboard header cell is empty
  (`index.html:2267`, the actions column).
- Header icons appear in agents/tunnels/topologies but not
  in dashboard/cores/benchmark; where present they are
  decorative and must stay `aria-hidden` per #97.
- `white-space: nowrap` on every header and cell
  (enterprise.css:30,33) plus `min-width: 620px` on
  `bench-results` (:480) means wide tables scroll inside
  the wrapper; the wrapper scroll region is labelled and
  focusable on some surfaces (`role="region"` +
  `aria-label` + `tabindex="0"`: agents, tunnels,
  topologies, benchmark) and bare on others (dashboard
  `index.html:2194`, `:2266`; alerts `meshtabs.js:3754`).

### 2.2 Density and row height

- Two densities exist only as a padding token; compact
  (4px vertical padding) puts row action targets below the
  32px floor in #106 unless the action itself carries its
  own minimum height, which `.ent-row-action`
  (enterprise.css:39-40) does not. Density is a user
  preference, never a per-section choice: no section may
  hardcode compact.
- The topologies list is a CSS grid wearing table roles
  (`index.html:1716-1717`, grid columns
  enterprise.css:1265), so its density, header and row
  behaviour are maintained twice.

### 2.3 Row actions and selection

- The actions column is last in agents and tunnels with a
  localised header; the primary row action is the name
  itself as `.ent-row-action` (only 2 uses,
  `meshtabs.js:1363` tunnels, `:2835` agents). Other
  sections use ad-hoc buttons and overflow menus per #107
  §10; disabled reasons follow U4 (visible reason, never
  colour alone).
- No table has a selection checkbox column today (38
  checkboxes in the panel, none inside a `<td>`), which
  already matches D1. The contract keeps it that way.
- Sorting exists exactly once: the diagnostics errors
  table (`app.js:4686`, `data-sort` + `aria-sort` +
  `tabindex="0"` on the `<th>`, handler `app.js:9415-9428`,
  arrows enterprise.css:473-477). The legacy
  `th.sortable` CSS (`quantum-mesh.css:139-142`) has no
  markup user. No six-section table is sortable today,
  which matches D4; the errors table is outside the six
  sections and is the sole exception, not a precedent.

### 2.4 Pager

- Three pagers: `mtb-pager` (agents, tunnels, and a clone
  for topologies, `topology.js:1398-1425`), `ctun-pager`
  (cores catalogue, `app.js:14149-14158`), and none where
  lists are short (dashboard, benchmark history).
- Page-size options differ (10/25/50 in tunnels and cores,
  5/10/20/50 in topologies) and the control differs
  (custom dropdown in meshtabs/topologies, native
  `<select>` with a visible label in cores). Truncation
  logic is duplicated verbatim (`meshtabs.js:1382-1394`,
  `topology.js:1402-1410`): at most 7 slots with `…`.
- The current page is marked only by the `.on` class; no
  pager uses `aria-current` (the single `aria-current` in
  the panel is the topology wizard step,
  `topology.js:1979`). Previous/next are text + chevron
  with native `disabled` at the ends — that part is right
  and is kept. Page numerals are localised in meshtabs
  (`num0`) and raw in topologies/cores.
- Only the cores pager announces its range ("Showing
  {a}–{b} of {n}", `app.js:14150`, English fallback only);
  the others give no result count.

### 2.5 Empty, filtered-empty, error, loading

- Empty rows are `colspan` rows with the shared
  `ent-empty` block (agents `meshtabs.js:2811`, tunnels
  `:1424`, topologies `topology.js:1486`, cores catalogue
  `app.js:14106`); empty and filtered-empty are correctly
  distinguished in agents and tunnels, less so elsewhere.
  The header row stays visible above an empty row in
  agents/tunnels, against the #107 §3 shell contract.
- Error is a card above the table, not a table state
  (tunnels partial-load error `meshtabs.js:1411`); a full
  load failure replaces the surface. Retry wiring exists
  (`wireRetry`) but the table itself never carries
  `aria-busy`: the 10 `aria-busy` uses are the dashboard
  grid and buttons, never a table or its wrapper.
- Loading is skeleton rows in topologies
  (`topology.js:1488`) and hero/blank states elsewhere;
  skeleton row count and column widths do not match the
  loaded table, so layout shifts on arrival.
- Stacked mobile form exists twice, differently:
  `ent-stack` with `data-label` (enterprise.css:482-487,
  used once, the errors table) and the tunnels-only stack
  at ≤760px with `data-l` (`meshtabs.js:607`; 8 of the 9
  tunnel cells carry `data-l`, the actions cell does not).
  Agents, cores and benchmark tables do not stack;
  benchmark scrolls at 620px minimum instead. #109 fixes
  the switch widths; this standard fixes the stacked form.

## 3. Contract

### 3.1 Shell and anatomy

- One table: `ent-tbl` inside `ent-tbl-wrap`, per #107 §3.
  Section modifiers may set column widths only; wrapper
  variants (`ctun-`/`art-`/`kt-tblwrap`, `tblwrap`,
  `sp-ttable`) retire in migration (§6). The topologies
  grid list becomes a real table or keeps table roles with
  identical header/row semantics — one implementation, not
  two.
- Every wrapper that can scroll is a labelled region:
  `role="region"`, FA/EN `aria-label` naming the table,
  `tabindex="0"`, visible focus ring
  (enterprise.css:44). A wrapper that cannot scroll at any
  width omits the region role rather than adding a dead tab
  stop.
- Sticky header inside the wrapper stays; wrapper
  `max-height: min(60dvh, 520px)` (enterprise.css:478)
  applies only where the section spec asks for an internal
  scroll region, never by accident of a later rule.
- No table carries a `min-width`; the 620px benchmark rule
  is removed (already decided in #60/#107). Wide content
  scrolls in the wrapper or stacks (§3.7); the page never
  scrolls horizontally (#109 §5).

### 3.2 Columns and headers

- Column sets are owned by the section specs (#83 agents
  8, #84 topologies, #89 tunnels 9, #93 cores/benchmark);
  this standard does not add or drop columns. Column order
  follows reading order and mirrors in RTL; the actions
  column is always last in reading order.
- Every `<th>` carries `scope="col"`; the identity cell of
  each row is `<th scope="row">` (agent, tunnel, topology,
  core, method). No empty header cells: the actions header
  carries the localised "Actions" label, visually hidden
  only if the section spec says so, never absent.
- Header text is localised FA/EN through the same key
  mechanism as body copy; hardcoded English headers and
  empty-key `tr('', …)` fallbacks are defects. Header
  icons, where a spec uses them, are 14px, `aria-hidden`,
  and never replace the text label (#97).
- Header typography is `--ent-tbl-head-fs` (12px caption)
  weight 500, sentence case, no uppercase transform and no
  letter-spacing on Persian text (#102); the
  `.ent-sec-label` uppercase/letter-spaced style
  (enterprise.css:12-15) is not a table header style.
- Default order is fixed per section spec (D4: agents by
  status, then name). No six-section column is sortable in
  phase 2: no `data-sort`, no `aria-sort`, no pointer
  cursor on headers. The diagnostics errors table keeps
  its existing sort as the single named exception; if it
  is ever restyled, the sort control becomes a `<button>`
  inside the `<th>` with `aria-sort` on the `<th>`.

### 3.3 Density

- Two densities, one token: comfortable
  `--ent-tbl-py: --sp-2` (8px) default, compact `--sp-1`
  (4px), user-selected in settings and applied panel-wide
  (`tokens.css:466-484`). No section overrides density;
  legacy fixed padding migrates to the token.
- Compact never shrinks interactive targets: row actions,
  pager buttons and header controls keep a 32px minimum
  hit height in both densities (#106 §5), by their own
  `min-height`, not by cell padding.
- Cell horizontal padding is `--sp-3` (12px) in both
  densities; first/last cell edge padding aligns with the
  card padding of the containing surface.

### 3.4 Numerals, units, alignment

- Numeric columns are `.num`: end-aligned, tabular
  numerals, header and cells together (enterprise.css:41).
  Counts, latency, weight, traffic, score and overhead are
  numeric; names, status and paths are start-aligned text.
- Units live in the header or as a muted suffix, never
  repeated as prose in every cell; a value and its unit
  never wrap apart. Unknown/unmeasured values render the
  #77 state copy, never a fake `0` (#60 benchmark rule
  applies to every numeric column).
- Numerals follow the active language's digit shaping in
  counts and pager labels (the meshtabs `num0` behaviour
  is the reference); identifiers, IPs, versions and keys
  stay Latin digits in `.mono` with `dir="ltr"` inside
  `<bdi>` where mixed with Persian text (#102).
- Long identifiers truncate with ellipsis only where the
  full value is reachable (title or detail view) and the
  truncated cell keeps a minimum width so truncation is a
  last resort, not the default at 1024px.

### 3.5 Row actions and selection

- No bulk actions, no selection column, no select-all in
  phase 2 (D1). Adding any of these reopens D1 with the
  senior manager; it is not a Frontend choice.
- The identity cell is the primary action where a detail
  or edit surface exists (`.ent-row-action` pattern);
  secondary actions sit in the actions column, at most two
  visible, the rest in the overflow menu (#107 §10).
  Destructive actions keep danger styling and confirmation
  per the section specs; disabled actions show their
  reason visibly (U4), in the row or its menu, in FA/EN.
- Whole-row click is not an action: rows are not buttons,
  and hover/focus-within highlight (enterprise.css:37)
  never implies clickability where no row action exists.
- Pending row actions disable only that row's controls,
  show pending in place, and keep the row's data visible;
  a failed action restores the row and reports inline or
  by toast per #77, never by silently reverting values.

### 3.6 Pager

- One pager pattern for every paged table: page-size
  control, previous, numbered pages with the existing
  7-slot truncation, next. Page sizes are 10/25/50
  everywhere (topologies drops 5/20); the default follows
  the section spec.
- The pager is a `<nav>` with an FA/EN `aria-label`;
  current page carries `aria-current="page"` plus a
  non-colour cue; previous/next keep text labels and
  native `disabled` at the ends; chevrons mirror in RTL
  (#97). Buttons are 32px minimum, 36px default (#107 §9).
- The range line ("Showing {a}–{b} of {n}") is part of the
  pattern, localised FA/EN with shaped numerals, and is
  announced politely on page or filter change without
  moving focus. Changing page size returns to page 1;
  filtering that shrinks the list clamps the page instead
  of showing an empty page.
- Tables that fit one page at the largest size show no
  pager at all; a disabled one-page pager is not rendered.

### 3.7 Stacked card form (mobile)

- At or below 640px (#109 switch) every six-section table
  stacks: one card per row, label:value pairs, identity
  first, status second, actions last and full-width
  reachable. The single mechanism is `ent-stack` with
  `data-label` on every cell (enterprise.css:482-487);
  the tunnels `data-l` variant and its 760px switch retire
  into it. Labels are the localised header texts, so FA
  and EN stacked cards never show the other language.
- Stacked cards keep every column: hiding data by width is
  forbidden (#109 §5). Numeric values stay end-aligned
  within their pair; the actions row keeps 32px targets.
- The header row is hidden only visually in stacked form;
  header semantics remain available to assistive tech, or
  each card is labelled by its identity cell — one of the
  two, verified by the §7 screen-reader pass, not assumed.
- Empty, filtered-empty and error states render as the
  shared state block, not as a stacked pseudo-row.

### 3.8 States

- Populated, empty, filtered-empty, error and loading
  render inside the wrapper with #77 copy; the header row
  is not shown for empty or error (#107 §3), correcting
  the current agents/tunnels empty row. Filtered-empty
  always offers clearing the filter; empty offers the
  section's create action where one exists.
- Loading sets `aria-busy="true"` on the wrapper and shows
  skeleton rows matching the column count and approximate
  row height of the loaded table; first load and refresh
  differ — refresh keeps existing rows visible with a
  pending cue instead of blanking to skeleton.
- Partial failure (some sources loaded) keeps the table,
  marks the affected rows or columns, and puts the error
  summary above the table with retry, as tunnels already
  does (`meshtabs.js:1411`); full failure replaces the
  table with the error state and retry. Raw backend text
  is never rendered as a cell or state message.

### 3.9 RTL and language

- Column order, pager order and chevrons mirror with
  reading direction using logical properties only; numeric
  and mono content keeps its internal LTR order (§3.4).
  Sticky header and wrapper scroll behave identically in
  both directions; no physical `left`/`right` in table CSS.
- FA and EN are equal citizens: header labels, state copy,
  pager range and stacked labels all come from the same
  keys, and a table is not done until both languages pass
  the §6 acceptance at 375px and 1440px.

## 4. Six-section mapping

| Section | Table(s) today | Contract notes | Owner |
|---|---|---|---|
| Dashboard | tunnels-on-server, hubs (`index.html:2194`, `:2266`) | localise headers, label wrappers, actions header text; no pager | Frontend #2 |
| Agents | 8-column list (`meshtabs.js:2860`) | D4 fixed order, D1 no selection, stack at 640, scope on all headers | Frontend #2 |
| Topologies | grid list (`index.html:1716`), members (`topology.js:1581`) | one table implementation, pager sizes 10/25/50, `aria-current` | Frontend #2 |
| Tunnels | 9-column list (`meshtabs.js:1413`) | retire `data-l`/760px stack into `ent-stack`, keep partial-error pattern | Frontend #2 |
| Cores | catalogue, artifacts, checker (`app.js:14136`, `:14403`, `:15085`) | one wrapper, pager range localised, ctunnel-first order kept (#93) | Frontend #2 |
| Benchmark | results, history (`app.js:10220`, `:10488`) | remove 620px min-width, stack, unmeasured never `0` | Frontend #2 |

Shared shell, pager, stack and density work is Frontend
#1; section adoption is Frontend #2, per #75/#107
ownership. UI/UX owns this contract and visual acceptance.

## 5. Acceptance

- Every six-section table is `ent-tbl` in a labelled
  `ent-tbl-wrap`; zero `tblwrap`/`*-tblwrap`/`sp-ttable`
  dialects and zero table `min-width` in the scan.
- 100% of `<th>` carry `scope="col"` and every identity
  cell is `th scope="row"`; zero empty header cells; zero
  hardcoded-English or empty-key headers.
- No selection column and no sortable header in the six
  sections (D1/D4); the errors-table exception is the only
  `aria-sort` in the panel.
- One pager pattern: 10/25/50 sizes, `aria-current="page"`,
  localised range line, native disabled ends, 32px targets
  in both densities and both directions.
- At 375px every table stacks with localised labels and no
  hidden columns; at 1440/1024/768 no page-level
  horizontal scroll in FA or EN (#109 widths).
- Empty, filtered-empty, error, partial-error and loading
  states match §3.8 with #77 copy in FA and EN, header
  hidden for empty/error, `aria-busy` on the wrapper while
  loading.
- Screenshot evidence per section at 1440 and 375, FA and
  EN, populated and empty, before sign-off; no state is
  claimed from source reading alone.

## 6. Migration order

1. Frontend #1: shell convergence — one wrapper, scope and
   header rules, density target floor, pager pattern with
   `aria-current` and range line. Pilot: agents list.
2. Frontend #1: `ent-stack` as the only stacked form;
   Frontend #2 migrates tunnels off `data-l`/760px.
3. Frontend #2: section adoption in spec order — agents,
   tunnels, topologies (grid list to table), cores
   wrappers, benchmark min-width removal, dashboard
   header localisation.
4. Frontend #2: state alignment — header hidden for
   empty/error, `aria-busy`, skeleton geometry, partial
   error pattern generalised from tunnels.
5. QA verification per §5/§7; UI/UX visual acceptance per
   section. Each step is its own branch and PR (rule 9),
   titled with name and role (rule 8).

## 7. Needs real testing — not claimed

- Screen-reader table navigation (NVDA/JAWS/VoiceOver) in
  FA and EN, especially stacked-card header semantics
  (§3.7) and `scope="row"` identity announcement.
- Keyboard-only traversal of wrapper scroll regions,
  pager and row actions at 375px and 1440px, both
  directions; focus visibility inside sticky-header
  wrappers.
- Real-device touch targets in compact density, and
  200% zoom / reflow of the widest tables (tunnels 9
  columns, cores catalogue 11 columns).
- Persian header wrapping and numeral shaping with real
  data at every #109 width; no compliance or usability
  claim is made from this source audit.

## 8. Gaps

- No shared table component exists; markup is copied per
  section and this contract is enforced by review and
  screenshots until Frontend #1 extracts one (#107 §11).
- Density is a padding token only; a true density scale
  (row height, font step) is undecided product scope, as
  noted in #102.
- Column resizing, column visibility toggles and saved
  views do not exist and are out of phase-2 scope; adding
  them needs a manager decision like D1/D4.
- Print rendering of tables is out of scope.
