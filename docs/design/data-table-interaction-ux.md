# Data table interaction UX

**Owner:** Quantum UI Lead — UI/UX
**Status:** design specification; no implementation, device, assistive-technology
or visual sign-off is claimed. Screenshots remain **0/108**.
**Evidence baseline:** merged `dev` `4c782e9`. Open pull requests receive no
credit.
**Related standards:** [table standard](table-standard.md),
[search/filter toolbar](search-filter-toolbar-standard.md),
[responsive layout](responsive-layout-standard.md),
[accessibility](accessibility-standard.md),
[keyboard/focus](keyboard-focus-audit.md), and
[state copy](state-copy-fa-en.md).

## 1. Decision summary

The six sections already made the two decisions that shape every table
interaction, and this specification does not reopen them:

- **D1 — no bulk actions in phase 2.** No selection column, select-all,
  selection count or bulk bar in any six-section list. The cores install
  picker checkboxes and the benchmark core picker are install/run flows with
  their own explicit scope, not list bulk actions, and they stay labelled as
  such.
- **D4 — fixed order, no sorting.** No sortable header, sort menu or
  click-to-sort in dashboard, agents, topologies, tunnels, cores or
  benchmark. Each list keeps its declared fixed order (backend order for
  agents, topology+key for tunnels, catalog order with ctunnel pinned first
  for cores, run/rank order for benchmark). Sorting exists today only in the
  diagnostics errors table, outside the six sections; it is the sole named
  exception and its contract is fixed in §4.1 so it cannot leak into the six.

What remains inconsistent is everything around that fixed order. Four pager
dialects ship (agents/topologies 5/10/20/50, tunnels/cores 10/25/50, cores
with a range line, the rest without; current page is class-only everywhere,
never `aria-current`). Search scope differs silently per section and no
section announces its result count. Density changes one padding token and
nothing else, while 28 px targets survive in topologies and in the
filter-clear buttons. The sticky header works only where the wrapper is a
real scroll region; topologies (`overflow:hidden`) and the cores catalog
(`overflow-x:auto` with no height) break it. The topologies row is a second
tab stop whose Enter/Space handler also fires for its nested buttons.

This specification therefore locks one interaction model: fixed order with no
sort affordance, declared search scope with a visible and announced count,
one pager, density that never shrinks a target below its floor, a sticky
header inside a labelled scroll region, one keyboard model with no row-level
tab stop, stacked cards that hide no data, and states on the single copy
system.

Copy-system rule SC9 applies unchanged: the 62 approved `state.*` keys in
[state copy](state-copy-fa-en.md) are the single source for state text, with
no parallel system, synonymous key or new hardcoded state text. `tuNoVitals`
takes its approved text from the dashboard copy pack, and the 29 dead keys
are removed only after proof of no consumption plus tests. Table chrome that
is not state text (per-page, previous/next, range line, clear filters) still
needs exact FA/EN pairs owned by UI/UX; several current strings are
English-fallback literals (see §2).

## 2. Evidence on merged dev

### 2.1 What already works

- **D1/D4 hold in the six sections.** No selection column and no sortable
  header exists in any six-section table. The only `data-sort`/`aria-sort`
  in the panel is the diagnostics errors table (`internal/panel/app.js:4686`,
  handler `app.js:9424-9434`).
- **The shared shell is real.** `.ent-tbl-wrap` is a bordered scroll region
  capped at `min(60dvh, 520px)` with a sticky header, hover/focus-within row
  highlight and a focus ring (`enterprise.css:20-44`,
  `enterprise.css:478`). Agents, tunnels and benchmark label it
  `role="region"` with `tabindex="0"` (`meshtabs.js:2860`,
  `meshtabs.js:1413`, `app.js:10220`).
- **Search keeps focus and caret** across re-renders in agents and tunnels
  (`meshtabs.js:2904-2916`, `meshtabs.js:1430-1442`), and the cores catalog
  re-renders only the table region so its search box never loses focus
  (`app.js:13414-13416`, `app.js:13485-13489`).
- **Filters compose and reset the page.** Agents combine query + role +
  status + arch + topology (`meshtabs.js:2742-2756`); tunnels combine query
  + topology + agent + engine + state (`meshtabs.js:967-984`); cores combine
  layer chips + five toolbar filters + search (`app.js:13226-13250`).
  Filter option pools are derived from the rows, never guessed
  (`meshtabs.js:1311-1322`).
- **Tunnels and cores use the contract page sizes** 10/25/50
  (`meshtabs.js:1391-1393`, `app.js:13476-13478`), and cores is the only
  pager with a range line ("Showing a–b of n methods", `app.js:13474`).
- **Density is persisted and announced as a pressed state**: comfortable /
  compact in settings with `aria-pressed`, stored as `quantum_dens`, applied
  before first paint (`index.html:44`, `index.html:3378-3382`,
  `app.js:9402-9412`), plus a command-palette toggle (`app.js:9455`).
- **Stacked forms exist** for tunnels (`meshtabs.js:607`), topologies
  (`enterprise.css:1394-1405`) and the cores catalog
  (`enterprise.css:2629-2641`), each labelling cells from `data-l` /
  `data-label` / `data-lbl`.

### 2.2 What is broken or inconsistent

- **Four pager dialects.** Agents and topologies offer 5/10/20/50
  (`meshtabs.js:2882-2884`, `topology.js:1410`); tunnels and cores offer
  10/25/50. Current page is the `.on` class only — `aria-current` appears
  once panel-wide and it is the topology wizard step, never a pager. Only
  cores shows a range line, and it renders one button per page with no
  ellipsis window (`app.js:13466-13470`), so a large catalog grows an
  unbounded button row. Topology pager labels are English-fallback
  (`topology.js:1416-1421`); the cores range line is English-fallback
  (`app.js:13474`).
- **Search scope is silent and uneven.** Agents search name + id only, not
  datacenter, role, status, arch or topology (`meshtabs.js:2750-2753`).
  Topologies search name + endpoint IPs while the placeholder promises
  "server" (`topology.js:1302-1308`, `index.html:1699`). Tunnels search key +
  topology + engine + both agent names (`meshtabs.js:977-981`). No section
  states its scope, and none announces the filtered count to assistive
  technology; the only count text is the diagnostics filter
  (`app.js:9416-9422`).
- **Clear-filters is a 28 px title-only ×** in agents and tunnels
  (`enterprise.css:2852`, `meshtabs.js:2832`, `meshtabs.js:1348`);
  topologies has no clear-all at all; cores has a labelled clear button but
  shows it even when nothing is filtered (`app.js:13424`).
- **Density is one token.** Compact changes only `--ent-tbl-py` from
  `--sp-2` to `--sp-1` (`tokens.css:484`). Row actions carry no minimum
  height (`enterprise.css:39-40`), topology inline actions and kebab are
  28 px (`enterprise.css:1301`, `enterprise.css:1327`), and the filter-clear
  button is 28 px — all below the 32 px fine-pointer floor
  (`tokens.css:77-78`) in both densities. The generic coarse-pointer rule
  (`base.css:189-196`) rescues them to 44 px on touch, so the defect is
  fine-pointer and narrow-window mouse use, not touch.
- **Sticky header depends on the wrapper.** It works inside `.ent-tbl-wrap`,
  but `.topo-list-wrap` sets `overflow:hidden` (`enterprise.css:1258`),
  which makes it the scroll container and defeats the sticky header, and
  `.ctun-tblwrap` is `overflow-x:auto` with no max-height and no label or
  `tabindex` (`enterprise.css:2586`, `app.js:13460`). No table has a sticky
  identity column, so horizontal scrolling loses the row name in the widest
  tables (tunnels 9, cores catalog 11 columns).
- **Topologies keyboard model is doubled and hijacking.** Every row is
  `tabindex="0"` with `role="row"`/`role="cell"` restated on native table
  elements and an `aria-label` on the row (`topology.js:1475`), on top of
  the name button and action buttons inside it. The row keydown handler
  opens the topology for Enter/Space anywhere in the row, including when
  focus is on Edit, Delete or the kebab (`topology.js:3124-3128`).
- **Icon row actions are title-only** in agents and tunnels
  (`meshtabs.js:2845-2850`, `meshtabs.js:1372-1376`): no `aria-label`, so
  the accessible name is empty or browser-dependent, and none names its row.
  The cores detail button is labelled only "Details" for every method
  (`app.js:13458`).
- **Focus is lost on pager/filter re-render** everywhere except search:
  activating a page button, size option or filter dropdown rebuilds the
  list and drops focus to the body. Live re-renders (topologies poll every
  15 s, `topology.js:3129-3132`) can do the same under the user's hands.
- **Stacking hides data in places.** Topologies hide the row index
  ≤799 px (`enterprise.css:1645`) and the cores catalog hides the `#` cell
  ≤700 px (`enterprise.css:2636`); legacy CSS still hides agents columns
  4/7/8 and `.hide-sm` data (`quantum-mesh.css:277-289`), and benchmark
  results keep `min-width:620px` with no stacked form
  (`enterprise.css:480`). Dead `th.sortable` CSS remains
  (`quantum-mesh.css:139-142`).
- **States ride the header.** Empty and filtered-empty render as a
  `colspan` row under a visible header (agents `meshtabs.js:2858`, tunnels
  `meshtabs.js:1424`), no wrapper carries `aria-busy` during load, and
  state text is not yet on the SC9 single copy system.

## 3. Matrix

Six sections × eight checks = **48**. `P` = pass, `~` = partial, `F` = fail,
judged on merged code only. Dashboard has no inventory table; it is judged
on its summary lists, where the correct interaction is often absence.

Checks: **C1** fixed order, no sort (D4) and no bulk (D1) · **C2** search /
filter scope, clear, count · **C3** pagination, range, current page ·
**C4** density and target floors · **C5** sticky header and labelled scroll
region · **C6** keyboard, focus, named row actions · **C7** stacked form,
no hidden data · **C8** states, live announcement, SC9 copy.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dashboard | P | ~ | P | ~ | ~ | ~ | ~ | ~ |
| Agents | P | ~ | ~ | ~ | P | ~ | ~ | ~ |
| Topologies | P | ~ | ~ | ~ | F | F | ~ | ~ |
| Tunnels | P | ~ | ~ | ~ | P | ~ | ~ | ~ |
| Cores | P | ~ | ~ | ~ | ~ | ~ | ~ | ~ |
| Benchmark | P | P | P | ~ | P | ~ | F | ~ |

**Tally: 12 pass / 33 partial / 3 fail of 48.** C1 passes everywhere — D1/D4
are genuinely held. No section passes C4 or C8: density never protects
targets, and no table announces counts or states on the single copy system.

## 4. The interaction contract

### 4.1 Order and sorting (D4)

- Six-section lists keep their declared fixed order and expose **no** sort
  affordance: no clickable header, no `aria-sort`, no sort menu, no
  `th.sortable` styling. Dead sortable CSS is deleted so the affordance
  cannot reappear by accident.
- The fixed order is stated where it is not obvious (ctunnel pinned first in
  cores; topology+key in tunnels) in the section spec, not as a user
  control. Filtering and pagination never reorder rows.
- The diagnostics errors table is the sole exception. Its contract: header
  is a real button inside the `th`, `aria-sort` on the `th` only, one sorted
  column at a time, third activation returns to the default order, sort
  state announced once, and sorting applies to the filtered set with the
  count line updated. It is not a precedent for the six sections; adding
  sorting anywhere else requires a manager verdict reversing D4.
- No bulk selection anywhere in the six (D1). Install/run pickers keep
  checkboxes only inside their flow dialog, with the scope in the dialog
  title and a selected count; they never appear as a list column.

### 4.2 Search and filter

- Every search box declares its scope in its label/placeholder, and the
  scope matches the implementation. Minimum scope: agents name + id +
  datacenter + topology; topologies name + datacenter + both endpoint IPs;
  tunnels key + topology + engine + both agent names; cores method + family
  + transport. Matching is case-insensitive substring on the declared
  fields, FA and EN alike; no fuzzy ranking that reorders rows (D4).
- Filters compose with search (AND), reset to page 1, and derive options
  from the loaded rows. A filter with one possible value is hidden, as the
  topology datacenter filter already is (`topology.js:1385`).
- One labelled **Clear filters** control appears only while a query or
  filter is active, at full target size, in every section including
  topologies. Clearing restores the full list, page 1, and focus to the
  search box.
- The result count is visible ("{n} of {t}") whenever a query/filter is
  active and is announced once per change through a polite live region —
  not per keystroke: announce on the settled result, and never move focus.
- Filtered-empty is distinct from empty: it names the active query/filters
  and offers Clear filters; true empty offers the section's create action.
  Both use SC9 state text.

### 4.3 Pagination

- One pager everywhere a list paginates: page sizes **10/25/50**, previous /
  numbered window with ellipsis / next, a localised range line
  ("Showing {a}–{b} of {n}"), and `aria-current="page"` on the current page
  button. Agents/topologies move from 5/10/20/50; cores gains the ellipsis
  window instead of one button per page.
- The pager is a `nav` landmark labelled with the list name. Page buttons
  are named "Page {n}"; previous/next are named, not icon-only.
- Changing page or size keeps focus on the activated control (or its
  replacement) and announces the new range once. It never drops focus to
  the body and never scrolls the page.
- Page state is per-list session state; it is not persisted and not put in
  the URL in phase 2. A list that shrinks below the current page clamps to
  the last page, as today.
- Lists that fit one page at the chosen size show the range line only, no
  dead pager chrome. Dashboard summaries and benchmark run results do not
  paginate.

### 4.4 Density and targets

- Two densities, comfortable (default) and compact, one device-level
  setting, persisted, applied before first paint, `aria-pressed` on the
  segmented control — as today.
- Density changes cell padding and row height only. It never changes font
  size below the 12 px floor, never hides a column, and never shrinks a
  target: row actions, pager buttons, filter controls and clear buttons
  keep ≥32 px on fine pointers and ≥44 px on coarse pointers in **both**
  densities. The 28 px topology actions, kebab and filter-clear buttons
  grow to the floor; compact rows that contain them grow with them.
- Density applies to every table dialect, including topologies grid rows
  and the cores catalog, through the same `--ent-tbl-py` token — no
  per-section padding constants.

### 4.5 Sticky header, scroll region, identity column

- Every table sits in one labelled scroll region: `role="region"`,
  `aria-label` = list name, `tabindex="0"`, visible focus ring, capped
  height so the header can stick. `overflow:hidden` wrappers and
  unlabelled `overflow-x` wrappers are defects.
- The header row sticks to the top of the region in both themes and both
  directions, with an opaque background and a bottom border; it never
  sticks over the toolbar or pager, which live outside the region.
- In tables wider than their region (tunnels, cores catalog), the identity
  column (tunnel key, method name) sticks to the inline-start edge with the
  same opaque treatment, so a row never loses its name while scrolling
  sideways. Actions stay reachable without horizontal scrolling in the
  stacked form (§4.7).
- Horizontal scrolling is contained in the region; the page itself never
  scrolls sideways. Scrollbars are not hidden on the region.

### 4.6 Keyboard and focus

- One tab stop for the scroll region, then the row actions in DOM order.
  Rows are **not** tab stops and carry no redundant `role="row"` /
  `role="cell"` / row `aria-label`; the identity cell contains the row's
  primary button (open/detail), named with the row identity.
- Enter/Space activate only the focused control. No row-level key handler
  may intercept keys meant for nested buttons (the topologies defect).
  Whole-row click remains a pointer convenience only and never the sole
  path.
- Every icon action has an accessible name that includes its row
  ("Delete tunnel {key}", "Details for {method}"); `title` may repeat the
  name as a tooltip but never carries it alone. Disabled actions state why
  in their name or adjacent text, not only in `title`.
- Re-renders preserve focus: search keeps focus/caret (as today); pager,
  filter and clear restore focus to the equivalent control; live poll
  re-renders never move focus and never rebuild the subtree containing the
  focused element. If the focused row disappears, focus moves to the list
  region with the change announced.
- No grid pattern, roving tabindex or arrow-key cell navigation in phase 2:
  these are tables of actions, not editable grids. Arrow keys keep their
  native scroll behaviour inside the region.

### 4.7 Responsive and stacked form

- ≤640 px every table stacks into labelled cards (`ent-stack` or the
  section's equivalent on the same contract): header hidden, each cell
  labelled, identity first, actions last at full target size. Benchmark
  results stack too; the 620 px minimum width is deleted.
- Stacking hides **no data**: row index, `#`, and every column remain
  visible or move into the card. Column-hiding CSS (legacy agents columns,
  `.hide-sm`) is deleted, not worked around.
- Toolbar, search and pager wrap without overlap at 375 px in FA and EN;
  the pager window shrinks before targets do.

### 4.8 States and announcement

- Loading: skeleton rows at final geometry inside the region,
  `aria-busy="true"` on the region, header visible. Refresh over existing
  rows keeps the rows and marks them stale per D3/D12 — no invented
  threshold, timestamp from Backend evidence.
- Empty, filtered-empty, partial and error are four distinct states on SC9
  text; error offers retry of the exact failed load; partial keeps loaded
  rows and says the list is incomplete (tunnels already model this).
- Count, page-range and state changes announce once through one polite
  live region per list. Row-level live updates (benchmark streaming,
  tunnel traffic fill) do not announce per row.
- Chrome text (per-page, previous/next, range, clear, page names) is exact
  FA/EN owned by UI/UX; English-fallback literals in pager/range code are
  removed. Numerals in pager and range follow the panel locale with
  `<bdi>` isolation for Latin technical values.

## 5. Fix queue

| ID | Item | Owner |
| --- | --- | --- |
| TI1 | Delete dead `th.sortable` CSS and legacy column-hiding CSS; keep diagnostics sort as sole exception on the §4.1 contract | Frontend #1 |
| TI2 | One pager: 10/25/50, ellipsis window, range line, `aria-current="page"`, named buttons, `nav` landmark; agents/topologies off 5/10/20/50, cores off unbounded buttons | Frontend #1 |
| TI3 | Declared search scope per §4.2 in label and implementation; visible + announced result count; one labelled Clear filters at target size in all sections | Frontend #1 shell, #2 sections |
| TI4 | Target floors in both densities: topology actions/kebab and filter-clear 28 px → 32 px fine / 44 px coarse without relying on the generic rescue rule; row-action `min-height` | Frontend #1 |
| TI5 | Scroll-region convergence: labelled `role="region"` + `tabindex` + capped height everywhere; fix topologies `overflow:hidden` and cores unlabelled wrapper; sticky identity column in tunnels/cores | Frontend #1 |
| TI6 | Keyboard model: remove row tab stop, redundant roles and row key handler in topologies; identity button per row | Frontend #2 |
| TI7 | Named icon actions including row identity in agents/tunnels/cores; `title` never sole name | Frontend #2 |
| TI8 | Focus preservation on pager/filter/clear/live re-render; focus fallback to region with announcement | Frontend #1/#2 |
| TI9 | Stacked form everywhere ≤640 px incl. benchmark; delete 620 px minima; no hidden index/`#`/columns | Frontend #1 stack, #2 sections |
| TI10 | States on SC9 text with `aria-busy`, distinct filtered-empty, one live region per list; FA/EN chrome pairs; QA evidence FA/EN, RTL, both themes, keyboard-only, AT count/page announcements, 375/1440, screenshots join the 108 pack | UI/UX text, Frontend #1/#2 wiring, QA |

Both standing P0s gate acceptance of any dialog this specification touches:
`entConfirm` initial focus on the danger button (`app.js:260`) and the
shadowed `setBtnLoading` with dead `aria-busy`. No table flow may claim
sign-off while they stand.

## 6. Acceptance

- Grep evidence: zero `aria-sort`/`data-sort` outside diagnostics, zero
  selection column in the six sections, zero `aria-current` missing on
  pagers, zero 28 px table targets, zero column-hiding rules.
- Behaviour evidence per section: search scope matches its label, count
  announced once, clear restores list + focus, pager range/current correct
  at 10/25/50, density toggle changes padding only, sticky header and
  identity column hold while scrolling, keyboard-only traversal reaches
  every action with a named control and never loses focus on re-render.
- Copy evidence: state text only from the 62 approved `state.*` keys;
  `tuNoVitals` approved text; chrome exact FA/EN; no new hardcoded state
  text.
- Visual evidence joins the screenshot pack; until then screenshots are
  **0/108** and there is no visual sign-off.
