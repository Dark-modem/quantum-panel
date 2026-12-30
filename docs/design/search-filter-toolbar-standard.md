# Search, Filter & Toolbar Standard (Phase 2)

Owner: Quantum UI Lead — UI/UX. Scope: the list toolbar — search, filters,
clear-filters, result count, primary action, and refresh — for the six
sections: dashboard, agents, topologies, tunnels, cores, benchmark. This
document is the final design contract; it changes no code. Frontend #1 owns
the shared toolbar shell, Frontend #2 owns section adoption. It builds on the
merged phase-2 standards (iconography, typography/spacing, accessibility,
component contract, responsive layout, motion, table, modal/dialog,
navigation shell), the section specs (#83 agents, #84 topologies, #89
tunnels, #93 cores/benchmark), the state copy (#77), and the decided open
items (#95): **D1 — no bulk actions in phase 2** and **D4 — fixed order, no
sorting** are binding here and are restated explicitly in §3.7.

Evidence base: `dev` at `e98ca31`. All `file:line` citations are against
`internal/panel/` at that commit. No device, browser, or assistive-technology
test was run for this document; §8 lists what still needs real testing. No
compliance claim is made.

## 1. Audit summary

### 1.1 What already works (keep)

- **Filtering is client-side over already-loaded data everywhere it exists.**
  Agents filter the cached list (`meshtabs.js:2815` `agtFilter(ags)`, defined `meshtabs.js:2731`),
  tunnels filter flattened rows built from loaded topology packs
  (`meshtabs.js:1300` `tuFiltered(rows)`, defined `meshtabs.js:967`), topologies filter the loaded list
  (`topology.js:1388`–`1390`), cores filter the cached catalog
  (`app.js:13563`–`13578`), and the ctunnel method catalog composes layer +
  search + five selects over the manifest already in memory
  (`app.js:13787`–`13807`). No search box issues a request per keystroke.
  This is the behaviour the contract keeps; §3.3 forbids inventing a
  server-side search capability that does not exist.
- **Search narrows live on `input`, resets to page 1, and keeps focus.**
  Agents (`meshtabs.js:2886`–`2897`) and tunnels (`meshtabs.js:1430`–`1442`)
  re-render and restore focus + caret position; the ctunnel catalog
  re-renders only the table region so the search box never loses focus
  (`app.js:14046`–`14048`, wired at `app.js:14052`). Topologies
  (`topology.js:2997`) and cores (`app.js:14151`) update on `input` in place
  because their toolbar is static markup, not re-rendered.
- **Filter option pools are derived from the data, never guessed.** Tunnel
  topology/agent/engine options come from the rows themselves
  (`meshtabs.js:1308`–`1317`); topology country/datacenter selects are
  populated from loaded topologies (`topology.js:1363`–`1385`); ctunnel
  layer chips derive from the live catalog so a layer with no rows never
  renders a dead-end chip (`app.js:13943`–`13953`), and transport/IP-version
  options come from the manifest values (`app.js:13956`–`13957`).
- **A clear-all exists where filters combine.** Agents and tunnels show a
  `×` clear button only when some query/filter is active
  (`meshtabs.js:2829`, `meshtabs.js:1346`; handlers `meshtabs.js:4095`–`4102`
  and `meshtabs.js:4232`–`4237` reset query, all filters, and page). The
  ctunnel toolbar has a labelled "Clear filters" button (`app.js:13966`,
  handler `app.js:14142`–`14148`) and repeats it inside the no-result row
  (`app.js:13990`).
- **No-result is already distinguished from empty in the two mesh lists.**
  Tunnels show `tuNoMatch` ("No tunnels match the search/filters",
  `meshtabs.js:280`) when rows exist but none match, and `tunnelsEmpty`
  only when there are no rows at all (`meshtabs.js:1424`). Agents show
  `agNoMatch` (`meshtabs.js:134`) in the filtered-empty row
  (`meshtabs.js:2855`) and the hero + `agNone` only for a genuinely empty
  deployment (`meshtabs.js:2805`–`2817`). Cores separate loading, failed
  read, empty catalog, and search miss into four states
  (`app.js:13580`–`13587`).
- **Result counts exist in two places, one of them live-announced.** The
  errors table shows "shown of total" in an `aria-live="polite"` span
  (`index.html:2575`, updated `app.js:9421`). The ctunnel pager shows
  "Showing {a}–{b} of {n} methods" (`app.js:14033`). Tunnel header stats
  count the *filtered* set (`meshtabs.js:1241`–`1257`, called with
  `filtered` at `meshtabs.js:1323`), so the headline number follows the
  filter.
- **Primary action sits in the section header, not inside the filter row.**
  Add topology (`index.html:1682`), New tunnel (`meshtabs.js:1324`), New
  agent (`meshtabs.js:2307`). The filter row itself carries only search +
  filters + clear.
- **Mobile agents layout is already deliberate:** at ≤700px search takes its
  own row and the four filters become a 2×2 equal-width grid with
  `--ctl-touch` height (`enterprise.css:1831`–`1839`). The ctunnel toolbar
  raises controls to 44px at ≤700px (`enterprise.css:2629`–`2632`).
- **Labels are present as `aria-label` on every search/filter control** in
  the six sections (e.g. `index.html:1693`, `index.html:1697`,
  `index.html:2086`, `meshtabs.js:1329`, `meshtabs.js:2825`,
  `app.js:13961`, `app.js:13958` selects via `sel()` at `app.js:13954`),
  and placeholders are i18n-bound (`data-i18n-ph`, `L('agSearchPh')`,
  `L('tuSearchPh')`).

### 1.2 Gaps (fix in migration, §7)

- **Four toolbar dialects, no shared shell.** (a) `.mtb-tcbar` + `.mtb-search`
  + `.mtb-filters` for agents/tunnels, with its CSS injected from JS string
  literals (`app.js:12125`–`12130`), not a stylesheet. (b) `.ent-filter-bar`
  (`enterprise.css:475`) wrapping `.topo-list-tools` (topologies,
  `index.html:1690`) and `.eng-tools` (cores, `index.html:2083`), each with
  its own search-box class (`.topo-searchbox`, `.eng-search`). (c)
  `.ctun-toolbar` + `.ctun-search` + `.ctun-sel` for the method catalog
  (`enterprise.css:2581`–`2591`). (d) `.ent-tools` (`enterprise.css:471`)
  for the errors table (`index.html:2575`). Dashboard range and legend
  toggles are a fifth, chart-local pattern (`.chart-filters`,
  `index.html:1652`–`1656`; legend `index.html:1660`–`1665`).
- **Filter control type is inconsistent for the same job.** Agents/tunnels
  use custom dropdown buttons (`.mtb-fcdd`, popover `.mtb-cdd-pop`);
  topologies and ctunnel use native `<select>` (`index.html:1697`,
  `app.js:13954`); cores use toggle chips with an `.on` class and no
  `aria-pressed` (`app.js:13558`), while ctunnel layer chips and dashboard
  range/legend buttons do carry `aria-pressed` (`app.js:13951`,
  `index.html:1653`–`1655`, `index.html:1661`–`1664`). Cores chips are the
  odd one out: selected state is colour/class only for assistive tech.
- **Clear-filters is icon-only and under-labelled in the mesh lists.** The
  `×` button's only name is a `title` ("All", `meshtabs.js:1346`,
  `meshtabs.js:2829`) — no `aria-label`, and the title text does not say
  "clear filters". It is 28×28px (`app.js:12135`), below the 32px touch
  floor from the accessibility standard, and stays 28px wide on mobile
  (`enterprise.css:1839`). Topologies and cores have **no clear-all at
  all**: three selects + search (`index.html:1690`–`1715`) and search +
  chips (`index.html:2083`–`2089`) must be reset one by one.
- **Result count is missing or implicit in most sections.** Agents show
  totals for the *unfiltered* fleet (`meshtabs.js:2298`–`2303`) and nothing
  for the filtered set; topologies show unfiltered hero stats
  (`index.html:1686`–`1688`) and no filtered count; cores show no count.
  None of the six sections announces a filtered count via `aria-live`
  (the only live count is the errors table, outside the six).
- **Search input type and attributes drift.** `type="search"` on topologies
  (`index.html:1693`), cores (`index.html:2086`), ctunnel (`app.js:13961`);
  plain text input (no `type`) on agents/tunnels (`meshtabs.js:2825`,
  `meshtabs.js:1329`). Only topologies sets `autocomplete="off"`,
  `autocapitalize="none"`, `spellcheck="false"` — and it also carries a
  stray `readonly` attribute (`index.html:1693`) whose removal depends on
  JS, an accident waiting to read as "search is disabled". No section has a
  visible `<label>`; name comes from `aria-label` + placeholder only.
- **No Escape-to-clear, no keyboard contract for the custom dropdowns.**
  Nothing in the six sections clears search on Escape. The `.mtb-cdd`
  popovers open/close on click and outside-click (`meshtabs.js:4103`–`4125`)
  with no documented arrow-key, Escape, or focus-return behaviour in the
  toolbar code.
- **Refresh placement is inconsistent and partly hidden.** The topbar
  Refresh button is deliberately `display:none` (`index.html:1351`–`1356`,
  button at `index.html:1571`). Cores artifact/checker cards have their own
  Refresh (`index.html:2103`, `index.html:2121`); the cores list itself and
  agents/tunnels/topologies lists have no explicit refresh control in the
  toolbar — reload happens by re-entering the tab (`app.js:14152`–`14155`
  for cores). `.eng-refresh` icon-button CSS exists
  (`enterprise.css:1996`–`1999`) with no matching list-toolbar control.
- **Benchmark has no toolbar at all** — wizard card + history card with a
  count badge (`index.html:3101`–`3124`), no search/filter. That is correct
  for its shape (§4) but must be a decision, not an omission: history is
  capped at "the last ten runs, newest first" (`index.html:3121`), so no
  filter is needed in phase 2.
- **Dashboard "filters" are chart controls, not list filters.** Range
  segment (24H/7D/30D, `index.html:1652`–`1656`, 30px height at
  `index.html:431` and `index.html:538`) and series legend toggles (`index.html:1660`–`1665`)
  must not be forced into the list-toolbar shell; they follow the
  chart/graph standard. Their touch height is below the 32px floor.
- **Counts inside filter chips exist only in ctunnel** (`app.js:13952`
  renders per-layer counts). Agents/tunnels dropdowns and cores chips show
  no per-option counts, so users cannot predict a filter's effect.

## 2. Principles

1. **One toolbar shell, section-owned contents.** Every list section uses
   the same shell anatomy (§3.1); which filters exist is per-section (§4).
2. **Client-side only, over loaded data.** Search/filter never invents a
   backend capability: no server search, no query parameters, no debounce
   timers pretending to be a network contract (§3.3).
3. **Filtered-empty is not empty.** No-result copy (#77 pattern) + clear
   action; the section's true empty state keeps its own copy and primary
   action (§3.5).
4. **The count follows the filter and is announced.** One result-count
   element per list, `aria-live="polite"`, showing filtered-of-total
   whenever a query/filter is active (§3.4).
5. **Clear is always one labelled action away** when anything is active
   (§3.2).
6. **No bulk, no sorting.** D1/D4 (§3.7): the toolbar never grows selection
   or sort controls in phase 2.
7. **RTL is structural, not mirrored by hand:** logical properties only;
   search icon at inline-start, clear at inline-end, filters flow with
   direction (§5).

## 3. Contract

### 3.1 Toolbar anatomy

One row (wrapping to the §3.6 mobile form), in DOM order:

```
[search................] [filter] [filter] [filter] [filter] [clear] [count]
```

- Shell: `.ent-filter-bar` is the single shell class (already shared by
  topologies/cores, `enterprise.css:475`); `.mtb-tcbar`, `.ctun-toolbar`,
  and `.ent-tools` migrate onto it (§7). Shell is a flex row, `flex-wrap:
  wrap`, gap `--sp-3`, `align-items: center`. The shell is **not**
  `role="toolbar"` — it contains form controls with their own tab stops;
  the terminal's `role="toolbar"` (`index.html:3455`) stays terminal-only.
  Group the filters in a `role="group"` with an i18n `aria-label`
  ("Filters" / «فیلترها») when there are two or more.
- Search box: flex `1 1 240px`, max-width 360px on desktop (today's
  `.mtb-search` 180–340px and `.ent-tools` input 220–360px converge here);
  icon 16px at inline-start, `aria-hidden`, stroke 1.9 (iconography
  standard); input padding-inline-start clears the icon; height
  `--ctl-h`, ≥44px touch on ≤640px.
- Filters: native `<select>` is the default control (topologies/ctunnel
  pattern). Custom dropdowns (agents/tunnels) may remain only if they meet
  §6 keyboard/ARIA; new filters are native selects or chips, never a new
  custom dropdown. Chip groups (cores status, ctunnel layer) are
  `role="group"` + `aria-pressed` on every chip — cores gains
  `aria-pressed` to match ctunnel/dashboard.
- Clear: §3.2. Count: §3.4, at inline-end, never pushing filters to a
  second row before the mobile breakpoint.
- Primary action stays in the section header (Add topology / New tunnel /
  New agent pattern), never inside the filter row, so filtering can never
  hide or move the create action. Sections without a create action
  (cores, benchmark, dashboard) have no primary button in or near the
  toolbar; cores install actions stay on cards (ctunnel pinned first,
  incremental install — #93).
- Refresh: where a section offers manual reload, it is a labelled
  secondary button at the header inline-end (artifact/checker pattern,
  `index.html:2103`), not an icon-only toolbar item, and never the hidden
  topbar button. Sections that reload on tab entry keep that behaviour;
  adding a refresh control is a section decision, not a shell requirement.
  A refresh in flight uses the pending state (#77) and `aria-busy` on the
  list region; a failed refresh over existing data keeps the data and
  shows the error state above it (cores pattern, `app.js:13588`–`13590`).

### 3.2 Clear filters

- Visible **iff** query non-empty or any filter non-default (today's
  `anyF` rule, kept).
- One action clears query + all filters + returns to page 1 (today's
  handlers, kept). It does not clear per-page size or chart range.
- Labelled, not icon-only: visible text "Clear filters" / «پاک‌کردن
  فیلترها» (ctunnel pattern) **or** `×` with `aria-label` carrying that
  exact string. `title` alone is forbidden as the name. Minimum target
  32×32px desktop, 44px touch ≤640px (fixes the 28px `×`).
- After clearing, focus returns to the search input (the control the user
  most likely wants next) and the count announcement (§3.4) confirms the
  full list is back. Focus is never dropped to `<body>` because the clear
  button unmounted itself.
- The no-result state repeats the same clear action (§3.5); both instances
  are the same component.

### 3.3 Search & filter behaviour

- **Scope:** search matches only fields already loaded and shown or named
  in the placeholder (topology name/server/IP; agent name; tunnel key/
  topology/agent/engine; core name; method name/family/transport). The
  placeholder states the scope in both languages; it never promises
  fields the client does not hold. No server-side search, no new endpoint,
  no query-string state is introduced by this standard — if Backend later
  ships one, that is a new decision, not an implication of this document.
- **Matching:** case-insensitive substring on the trimmed query (today's
  `toLowerCase().includes()` pattern). Persian/Arabic-script queries match
  the same way; no transliteration, no fuzzy matching, no tokenisation is
  promised. Machine identifiers (keys, IPs, versions) match verbatim and
  render `dir="ltr"` inside RTL (table standard).
- **Timing:** live on `input`, no submit button, no artificial debounce —
  the data is local. Filtering resets pagination to page 1 (today's rule
  everywhere). Focus and caret survive re-render (agents/tunnels pattern)
  or the toolbar is outside the re-rendered region (ctunnel pattern);
  either is acceptable, losing focus mid-typing is not.
- **Composition:** search AND all filters (today's composition in every
  section). Each filter is single-select with an explicit "All …" default
  option; multi-select filters are out of scope for phase 2.
- **Option pools** derive from loaded data (keep §1.1); an option with
  zero possible rows is not rendered (ctunnel layer rule generalised),
  except fixed status vocabularies (tunnel state, core status) which stay
  complete so the vocabulary is learnable. Where the pool is data-derived,
  per-option counts are shown when the control can carry them (chips:
  ctunnel pattern; selects: `label (n)`), using filtered-by-search counts
  so the number predicts the click.
- **Persistence:** query/filters are page-local state. They survive
  re-renders and tab-internal navigation (detail → back) within the
  session (today's module-level state), reset on full reload, and are
  never written to URL, storage, or backend in phase 2.

### 3.4 Result count

- One count element per list, at the toolbar inline-end (or pager
  inline-start where a pager exists — ctunnel pattern), text:
  - No query/filter active: total only, e.g. "24 tunnels" / «۲۴ تانل»
    (numerals per typography standard; FA digits in FA UI).
  - Query/filter active: "Showing {shown} of {total}" / «نمایش {shown} از
    {total}», where *shown* is the filtered count (not the page slice);
    with pagination the pager keeps its own range text (ctunnel
    "Showing {a}–{b} of {n}") and the toolbar count still reports
    filtered-of-total. The two numbers must never contradict.
- `aria-live="polite"`, updates debounced by the render itself (one
  announcement per settled filter change, not per keystroke character
  beyond the natural render cadence — if typing produces announcement
  spam in real AT testing, §8, throttle to 500ms idle).
- Header hero stats (agents fleet totals, topology totals) remain
  unfiltered section facts and are visually distinct from the toolbar
  count; tunnel header stats already follow the filter and may serve as
  the count **only if** the total is also present when filtered (today's
  partial-load `tuLoaded` item shows the pattern).

### 3.5 No-result state

- Trigger: filtered set empty **and** unfiltered set non-empty. Distinct
  from true empty, loading, and error (#77 states; cores four-state split
  is the model).
- Copy follows SC9 (manager verdicts 2026-12-28 and 2026-12-29;
  recorded in #272): one copy system only, **69 `state.*` keys**
  (62 #77 + 7 approved shared) are the sole source, and no parallel
  or synonym key is created. The no-result state uses the approved
  `state.shared.no_results.title` («نتیجه‌ای پیدا نشد» /
  "No results found"), `state.shared.no_results.description`
  («جستجو یا فیلترها را تغییر دهید تا موارد بیشتری ببینید.» /
  "Try a different search or clear the filters to see more.") and
  the clear action `state.shared.clear_filters`
  («پاک‌کردن فیلترها» / "Clear filters"). Existing dictionary
  strings (`agNoMatch`, `tuNoMatch`, cores/ctunnel no-match strings)
  are interim only and retire onto these keys during migration.
  Implementation is 0/69 wired; no hardcoded substitute ships and
  no pass until real wiring + QA verification.
- Anatomy: `role="status"` region in place of the rows (ctunnel pattern,
  `app.js:13989`), title + clear button (§3.2). The table header may stay
  (agents/tunnels pattern) or the region replaces the grid (cores
  pattern); the toolbar itself always stays mounted and usable.
- The primary create action is **not** the no-result action: a miss means
  "adjust the filter", not "create another". True-empty keeps its #77
  copy + create action.

### 3.6 Mobile layout

- Breakpoints per responsive standard: shell wraps freely 641–1024px;
  ≤640px search takes a full row, filters form a 2-column equal grid
  (agents ≤700px pattern generalised to the 640 switch), clear spans or
  sits at inline-end of the filter grid with a 44px target, count moves
  below the filters at inline-start. No horizontal page scroll; no filter
  is hidden behind a "more filters" disclosure in phase 2 — four filters
  maximum per section (§4) fit the grid.
- Touch floor 44px for search, selects, chips, and clear at ≤640px
  (ctunnel pattern); 32px minimum above.
- Chip groups may scroll horizontally within their own row only if they
  exceed the width (agents engine-chip pattern, `enterprise.css:1827`);
  the page never scrolls sideways.

### 3.7 Explicit non-goals (D1, D4)

- **D1 — no bulk actions in phase 2.** No row selection, no select-all, no
  bulk bar appears in or above the toolbar. The ctunnel method catalog and
  cores picker checkboxes are install flows (#93), not list bulk actions,
  and are unaffected.
- **D4 — fixed order, no sorting.** No sort control, no clickable column
  headers for sorting, in any of the six sections. List order is the
  section spec's fixed order (e.g. ctunnel always first in cores;
  benchmark rank measured-only). Filter option pools may be alphabetical
  (today's `.sort()` on option names) — that is option ordering, not list
  sorting.
- Also out of scope: saved views, filter presets, advanced/query syntax,
  server-side search (§3.3), multi-select filters.

### 3.8 Agent detail drawer filters (DD1 disposition)

Manager verdict 2026-12-29: a separate submatrix is recorded only
because the agent detail drawer truly contains filterable sets — the
engine cards and tunnels relations table, each filtered by state chips
in merged code (`meshtabs.js:2713`–`2714`, `:3150`–`3164`,
`:3212`–`3222`). It contains no text-searchable set, so no search box
is invented for the drawer and the search-input check is excluded with
that reason in the re-audit. The separate submatrix (#266 §3.1) has
denominator **7**, tally **0 pass / 5 partial / 2 fail of 7**, and is
never summed with the main six-section **48** or the migration
denominator **6**; no combined total is announced.

Contract for both chip groups: labelled `role="group"` per facet,
`aria-pressed` on every chip (selected state never colour/class only),
one labelled clear action from `state.shared.clear_filters`, a
filtered-of-total `aria-live="polite"` count per set, the approved
`state.shared.no_results.*` copy with `role="status"` and the same clear
action when a filter empties a non-empty set, focus restored to the
activated chip after re-render, and 32px / 44px-touch targets with the
chip row scrolling only within itself at ≤640px. All text comes only
from the SC9 single copy registry (69 `state.*` keys, implementation
0/69 wired); existing `L()` labels are interim and no parallel or
synonym text is created. Sorting is not added in this phase: both sets
keep fixed order with no sort control and no `aria-sort`. Agents may
not pass until all seven checks pass with merged Frontend #1
implementation, QA verification and the real defined agent detail
drawer screenshot (screenshots 0/109, no sign-off).

## 4. Six-section mapping

| Section | Search scope | Filters | Clear | Count | Primary / refresh |
|---|---|---|---|---|---|
| dashboard | — none (chart controls only) | range segment 24H/7D/30D + series legend toggles, chart-standard, `aria-pressed` kept, height raised to 32px floor | n/a | n/a (KPI values are the facts) | none; live badge, no toolbar |
| agents | agent name | role, status, arch, topology (4 custom dropdowns → §6 or native) | `×` → labelled (§3.2) | add filtered-of-total (§3.4); fleet stats stay unfiltered | New agent in header |
| topologies | name, server, IP | status (with/without tunnels), country, datacenter (native selects) | **add** clear-all | add filtered-of-total; hero stats stay unfiltered | Add topology in header |
| tunnels | key, topology, agent, engine | topology, agent, engine, state (4 custom dropdowns → §6 or native) | `×` → labelled (§3.2) | header stats follow filter + total when filtered (§3.4) | New tunnel in header |
| cores | core/engine name | status chips: all, installed, up to date, outdated, not installed (+ `aria-pressed`) | **add** clear-all (search + chip reset) | add filtered-of-total | none in toolbar; artifact/checker Refresh stays on those cards |
| cores → ctunnel catalog | method name/family/transport | layer chips (with counts) + transport, IP version, port, userspace, MikroTik selects | labelled "Clear filters" (keep) | pager range (keep) | none |
| benchmark | — none | — none (history capped at last 10, newest first) | n/a | history count badge (keep) | wizard is the primary flow; no toolbar |

Benchmark and dashboard having no list toolbar is a decided mapping, not a
gap: if benchmark history ever exceeds the cap or gains a list, it adopts
this shell then.

## 5. RTL / language

- Logical properties throughout the shell (`margin-inline-start`,
  `padding-inline-start`, `inset-inline-start`): search icon at
  inline-start, filters flow start→end, clear and count at inline-end.
  In FA RTL the row mirrors automatically; no `[dir=rtl]` overrides for
  the shell.
- Placeholder, `aria-label`, filter labels, "All …" options, clear, and
  count are i18n strings in both languages (existing `data-i18n-ph` /
  `L()` / `tr()` mechanisms); the count sentence is a single i18n string
  with `{shown}`/`{total}` placeholders, never concatenated fragments.
- Query text direction: the input follows UI direction; machine values in
  options/results (keys, IPs, versions, engine names) are `<bdi dir="ltr">`
  (existing pattern). The clear `×` glyph is direction-neutral; its label
  carries the meaning.
- Numerals in counts/chips follow the typography standard (FA digits in
  FA UI via existing `num0()`-style formatting).

## 6. Accessibility & focus

- Every search/filter control has a programmatic name: visible `<label>`
  preferred; `aria-label` (today's pattern) acceptable where the shell
  design has no label row, provided placeholder ≠ only name — placeholder
  is a hint, `aria-label` is the name, both i18n. Selects name the facet
  ("Filter by status"), not just the current value.
- Search input: `type="search"`, `autocomplete="off"`,
  `autocapitalize="none"`, `spellcheck="false"` in all sections (topologies
  pattern, minus its stray `readonly`, which is removed). Agents/tunnels
  inputs gain `type="search"`.
- **Escape** in the search input clears the query (and only the query),
  keeps focus in the input, and the count announcement confirms. Escape
  in an open custom dropdown closes it and returns focus to its button.
- Custom dropdowns (agents/tunnels, if retained): button `aria-haspopup=
  "listbox"` + `aria-expanded`; popover `role="listbox"`, options
  `role="option"` + `aria-selected`; ArrowUp/Down move, Home/End jump,
  Enter/Space select, type-ahead optional; focus returns to the button on
  select/Escape; outside click closes (today's behaviour kept). If this
  cannot be met in migration, the control becomes a native `<select>` —
  that is the default recommendation.
- Chips: `aria-pressed` reflects selection (cores fix); chip groups have
  `role="group"` + label. Selected state is never colour-only (`.on`
  fill + pressed state + count where present).
- Focus visible per accessibility standard (`:focus-visible` ring) on
  search, selects, chips, clear, dropdown buttons; focus order = DOM
  order = visual order in both directions.
- Count `aria-live="polite"` (§3.4); no-result `role="status"` (§3.5);
  list region `aria-busy` while a refresh is in flight. Filtering itself
  (local, instant) sets no busy state.
- Touch targets §3.6; text contrast per accessibility standard (muted
  count/hint text ≥4.5:1).

## 7. Migration order & ownership

Frontend #1 owns the shell; Frontend #2 owns section adoption (per
#75/#107). One stage per PR, docs standards unchanged.

1. **Frontend #1 — shell:** `.ent-filter-bar` becomes the single shell in a
   stylesheet (retire JS-injected `.mtb-tcbar`/`.mtb-search`/`.mtb-filters`
   strings, `app.js:12125`–`12130`); shared search-box, clear-button, and
   count components with §3.2/§3.4/§6 behaviour; Escape-to-clear.
2. **Frontend #2 — agents pilot:** adopt shell, labelled clear, filtered
   count, `type="search"`; dropdowns either meet §6 or become native
   selects (decision recorded in the PR).
3. **Frontend #2 — tunnels:** same adoption; header-stats count completed
   with total-when-filtered.
4. **Frontend #2 — topologies:** clear-all + count + no-match copy added;
   stray `readonly` removed from search input.
5. **Frontend #2 — cores:** chips gain `aria-pressed`; clear-all + count
   added; ctunnel catalog toolbar reclassed onto the shell (behaviour
   unchanged, it is the reference implementation).
6. **Frontend #1 — dashboard touch floor:** range segment/legend heights
   to 32px (chart standard owns the rest); benchmark verified no-toolbar
   per §4.

Each stage keeps D1/D4 (no bulk/sort sneaks in with the shell) and ships
with the §8 checks relevant to it.

## 8. Needs real testing — not claimed

- Screen-reader announcement behaviour of the live count while typing
  (polite cadence, FA + EN), and of the no-result `role="status"`.
- Keyboard-only operation of retained custom dropdowns (if any survive
  stage 2) including RTL arrow behaviour.
- Focus/caret retention while typing in agents/tunnels after shell
  migration, on real browsers (the re-render-restore pattern).
- Mobile layout at 375px in FA RTL and EN LTR: 2-column filter grid,
  clear target, count placement, no page h-scroll (screenshot pack).
- Escape-to-clear interaction with browser-native `type="search"` clear
  affordances.
- Per-option counts correctness when search + filters compose.

## 9. Gaps & open items

- Custom dropdown vs native select for agents/tunnels is decided in
  migration stage 2 against §6; this standard's default is native.
- Whether agents/tunnels header stats should also follow the filter (as
  tunnels' do) is left to the agents spec owner; §3.4 only requires the
  toolbar count to be truthful.
- Server-side search, saved filters, and multi-select remain unbuilt and
  unpromised; any of them needs a Backend capability decision first
  (D2/D3 pattern), then a revision of §3.3.
- Benchmark history beyond ten runs would need a list + toolbar decision;
  none is made here.
