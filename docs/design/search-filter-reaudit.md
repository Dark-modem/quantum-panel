# Search, Filter & Toolbar Re-audit (Phase 2)

Owner: Quantum UI Lead — UI/UX. Scope: re-measurement of the six sections
(dashboard, agents, topologies, tunnels, cores, benchmark) against the merged
search/filter/toolbar standard (#148,
[search-filter-toolbar-standard.md](search-filter-toolbar-standard.md)).
This document changes no code. Frontend #1 owns the shared shell, Frontend #2
owns section adoption; QA verifies only.

Evidence base: live `dev` at `6bb227d`, read through the API on 2026-12-28.
All `file:line` citations are against `internal/panel/` at that commit.
Open pull requests were checked and treated as pending with no credit; only
merged `dev` code is scored. Real screenshots are still **0/109**; no visual
sign-off, device, browser, or assistive-technology test is claimed.

## 1. Headline result

Matrix: 6 sections × 8 checks = **48: 9 pass / 30 partial / 9 fail**.
Checks: (1) single shell, (2) search-input contract, (3) filter controls,
(4) clear-filters, (5) result count, (6) no-result state, (7) keyboard /
Escape / dropdown contract, (8) mobile / touch / RTL. Dashboard and
benchmark have no list toolbar by decision (#148 §4); checks that are
not applicable there score pass only where §4 explicitly decides "none",
and are marked `n/a` in the notes.

| Section | 1 shell | 2 search | 3 filters | 4 clear | 5 count | 6 no-result | 7 keyboard | 8 mobile | Row |
|---|---|---|---|---|---|---|---|---|---|
| dashboard | partial | pass (n/a) | partial | pass (n/a) | pass (n/a) | partial | partial | partial | 3/5/0 |
| agents | partial | partial | fail | fail | fail | partial | fail | partial | 0/4/4 |
| topologies | partial | partial | partial | fail | fail | partial | partial | partial | 0/6/2 |
| tunnels | partial | partial | fail | fail | partial | partial | fail | partial | 0/5/3 |
| cores (+ctunnel) | partial | partial | partial | partial | partial | partial | partial | partial | 0/8/0 |
| benchmark | pass (n/a) | pass (n/a) | pass (n/a) | pass (n/a) | pass | partial | pass | partial | 6/2/0 |
| **Total** | | | | | | | | | **9/30/9** |

Migration stages from #148 §7, denominator 6: **0 closed / 4 partial /
2 open**. No stage is complete; the shell stage and the dashboard stage
moved, agents and tunnels adoption have not started in merged code.

Agent detail drawer disposition (manager verdict 2026-12-29): the drawer
does contain truly filterable sets, so it is scored in the separate
submatrix in §3.1, denominator **7**, tally **0 pass / 5 partial / 2 fail
of 7**, never summed with the main **48** or the migration denominator
**6**. No combined total is announced.

## 2. What improved since #148 (evidence `e98ca31` → `6bb227d`)

- **Mesh toolbar CSS left the JS string literals.** `.mtb-tcbar`,
  `.mtb-search`, and `.mtb-filters` are now tokenised stylesheet rules
  (`enterprise.css:2842`–`2847`, gap `--sp-3`, logical
  `inset-inline-start`, 16px icon at stroke 1.9). This is the first half
  of stage 1; the shell class itself did not converge (below).
- **Dashboard legend reached the touch floor.** Legend toggles are
  `min-height:32px`, 44px on coarse pointers (`enterprise.css:3407`–`3408`),
  with `aria-pressed` kept (`index.html:1661`–`1664` in #148 numbering;
  legend markup now follows the chart card in `index.html`). The range
  segment did not move: still `min-height:30px` (`index.html:431`,
  `index.html:538`), below the 32px floor.
- **Topologies gained a search-miss state.** "No topology matches your
  search." plus guidance (`topology.js:1486`) instead of falling through
  to the empty hero — for search misses only (see §3).

Everything else scored in #148 §1.2 is unchanged in merged code, detailed
per section below. Client-side filtering over loaded data, live `input`
narrowing with page reset, data-derived option pools, and focus/caret
restoration in agents/tunnels (`meshtabs.js:2889`–`2897` and `meshtabs.js:1433`–`1441`) remain as
#148 §1.1 recorded; they are the behaviour the contract keeps.

## 3. Section findings

### Dashboard — 3/5/0

Chart controls only, per #148 §4. Range segment and legend carry
`aria-pressed`; the range group is `role="group"` but its `aria-label`
"Range" is hard-coded English, not i18n. Range buttons remain 30px
(`index.html:431`); legend is fixed (above). No list search, clear, or
count is required, and none was invented. Mobile legend is a single
sideways-scrolling row (`enterprise.css:1843`, ≤1020px), which the
contract tolerates for chip rows but which still needs the 375px
screenshot check.

### Agents — 0/4/4

- Shell is `.mtb-tcbar` (`meshtabs.js:2822`), not the single
  `.ent-filter-bar`; that class now has **zero** occurrences in the panel
  code, so the #148 §3.1 shell target does not exist to migrate onto.
- Search input has no `type="search"` and none of
  `autocomplete/autocapitalize/spellcheck` (`meshtabs.js:2825`); name is
  `aria-label` + placeholder only.
- Four custom dropdowns (`meshtabs.js:2744`–`2778`) still have no
  `aria-haspopup="listbox"`, `aria-expanded`, `role="listbox"`, or
  `aria-selected`; open/close is click + outside-click only
  (`meshtabs.js:4103`–`4125`). No arrow-key, Escape, or focus-return
  contract. This fails #148 §6 outright; the standard's default
  recommendation (native `<select>`) stands.
- Clear is still the icon-only `×` whose only name is a `title`
  (`meshtabs.js:2829`), 28×28px (`enterprise.css:2852`), 28px wide on
  mobile (`enterprise.css:1835`). After clearing, focus is dropped with
  the unmounted button (`meshtabs.js:4095`–`4102` re-renders with no
  focus restore to search).
- No filtered count: header stats are unfiltered fleet totals
  (`meshtabs.js:2293`–`2303`); nothing is `aria-live`.
- No-result copy `agNoMatch` is distinct from true empty
  (`meshtabs.js:2855`) but has no clear action and no `role="status"`
  (`entEmpty`, `meshtabs.js:432`–`434`, renders a plain div).
- Mobile 2×2 filter grid at ≤700px with `--ctl-touch` buttons
  (`enterprise.css:1827`–`1835`) is deliberate, but the switch is 700px,
  not the contract's 640px, and clear stays 28px.

### 3.1 Agent detail drawer filter submatrix — 0/5/2 of 7

Applicability is real, not invented: agent detail already filters two
loaded sets by state — engine cards (`engFilter`, `meshtabs.js:2713`,
`:3164`, chips `:3150`–`:3156`, `:3212`–`:3214`) and the tunnels
relations table (`tunFilter`, `meshtabs.js:2714`, `:3222`, chips
`:3157`–`:3163`, `:3215`–`:3217`). Under DD1 both sets move into the
agent detail drawer unchanged in kind. There is **no text-searchable
set and no search box inside the drawer**, so main check 2
(search-input contract) is excluded with this reason and is not scored
to fill the matrix; no search capability is invented. The other seven
checks truly apply:

| Check | Result | Evidence on merged `dev` |
|---|---|---|
| 1 shell / grouping | partial | Two `.mtb-eng-filters` chip rows share one class, but neither group has `role="group"` or a group label naming the facet |
| 3 filter controls | partial | Single-select state chips filter locally and compose with the fixed order; selected state is `.on` class/colour only, no `aria-pressed`, no per-option counts |
| 4 clear / reset | partial | The explicit All chip resets each facet, but there is no labelled clear action using `state.shared.clear_filters` and reset is per-facet, never one action for both |
| 5 result count | fail | No filtered-of-total count and no `aria-live` announcement for either set |
| 6 no-result state | fail | Filtered-empty engines reuse the true-empty `agNoEng` text; filtered-empty tunnels render a stopped/unknown label, not the approved shared no-result copy; neither has `role="status"` or a clear action |
| 7 keyboard / focus | partial | Chips are native buttons, but re-render keeps scroll only (`agtRerenderKeepScroll`, `meshtabs.js:3270`–`3275`) and does not restore focus to the activated chip; pressed state is not programmatic |
| 8 mobile / touch / RTL | partial | Chip rows scroll within their own row at narrow width (`enterprise.css:1821`–`1823`), but chip padding gives targets below the 32px / 44px-touch floor and no 375px drawer evidence exists |

**Tally: 0 pass / 5 partial / 2 fail of 7.** This denominator is never
summed with the main 48 or the migration 6, and no combined total is
announced. Text comes only from the SC9 single copy registry: the
approved `state.shared.no_results.*` and `state.shared.clear_filters`
keys are the no-result/clear source, existing `L()` chip labels are
interim and retire onto that registry, and no parallel or synonym text
is created; implementation remains **0/69** wired. Sorting is not added
in this phase: both sets keep their fixed order, no sort control and no
`aria-sort` ride along with the filter fix. The Agents row may not be
reported pass until all seven checks pass with merged Frontend #1
implementation, QA verification and the real defined agent detail
drawer screenshot (screenshots 0/109, no sign-off). Fixes ride the
existing SQ1/SQ3/SQ5/SQ6/SQ9/SQ10 items; no new queue denominator is
created.

### Topologies — 0/6/2

- Shell is `.topo-list-tools` (`index.html:1690`), its own dialect;
  search box `.topo-searchbox`, filters `.topo-status-filter`.
- Search is `type="search"` with the full attribute set, but the stray
  `readonly` is still in the markup (`index.html:1693`) with a
  focus/blur unlock workaround (`topology.js:2991`–`2996`). The comment
  explains the password-manager reason; the contract still requires the
  attribute gone or a recorded exception — neither exists.
- Three native selects with facet `aria-label`s (`index.html:1697`,
  `index.html:1705`, `index.html:1711`) and data-derived
  country/datacenter pools (`topology.js:1363`–`1385`); the datacenter
  filter hides itself when it has no options (`topology.js:1386`).
  No per-option counts.
- **No clear-all and no filtered count.** Hero stats are unfiltered
  (`topology.js:1360`–`1362`); three selects + search reset one by one.
- No-result: search miss now has copy (`topology.js:1486`), but a
  filter-only miss (query empty, selects active) falls through to the
  "Build your first topology" hero with a create action — exactly the
  confusion #148 §3.5 forbids, because the branch tests `searching`
  only. No clear button in either miss state.
- Keyboard: native selects are fine; no Escape-to-clear on search
  (`topology.js:2997` wires `input` only).
- Controls are 36px (`enterprise.css:1352`, `enterprise.css:1703`);
  layout wraps, but there is no 640px toolbar form and no 44px touch
  step for the selects.

### Tunnels — 0/5/3

Same dialect and same failures as agents: `.mtb-tcbar`
(`meshtabs.js:1326`), search without `type="search"`
(`meshtabs.js:1329`), four custom dropdowns without listbox semantics
(`meshtabs.js:1220`–`1237`), click-only wiring, icon-only `×` clear
titled "All" (`meshtabs.js:1346`, handler `meshtabs.js:4232`),
28px target, focus dropped on clear. Count is the best of the mesh
lists — header stats follow the filtered set (`meshtabs.js:1241`–`1257`,
called with `filtered`) — but the unfiltered total appears only during
partial load, and nothing is announced live, so it stays partial against
#148 §3.4. No-result `tuNoMatch` is distinct from `tunnelsEmpty`
(`meshtabs.js:1424`) with no clear action or `role="status"`. Unlike
agents there is no phone grid for `#tab-mtun` filters; the row wraps
with 32px dropdown buttons (`enterprise.css:2849`) and a 28px clear.

### Cores, including the ctunnel catalog — 0/8/0

Every check is half-done, split between the two toolbars:

- Shells: `.eng-tools` (`index.html:2083`) for cores and
  `.ctun-toolbar` (`app.js:13399`, `enterprise.css:2577`) for the
  catalog; neither is the single shell.
- Search: both `type="search"` (`index.html:2086`, `app.js:13401`),
  neither carries the autocomplete attribute set.
- Filters: ctunnel is the reference — layer chips in a labelled
  `role="group"` with `aria-pressed` and per-layer counts
  (`app.js:13390`–`13393`), five native selects with facet labels
  (`app.js:13395`–`13406`), data-derived pools. Cores status chips
  still have no `aria-pressed` (`app.js:12998`): selected state is the
  `.on` class only, and the chip row has no group label.
- Clear: ctunnel has the labelled "Clear filters" button
  (`app.js:13407`) repeated in the no-result row (`app.js:13431`), but
  it is **always visible**, violating the visible-iff-active rule
  (#148 §3.2), and its handler (`app.js:13580`–`13586`) resets search +
  five selects but **not the layer chip** (`ctunLayer`), so "clear"
  can leave a filter active. Cores has no clear-all at all.
- Count: ctunnel pager shows filtered range (`app.js:13474`,
  "Showing {a}–{b} of {n} methods"); cores shows no count; neither is
  `aria-live`.
- No-result: ctunnel has `role="status"` + clear (`app.js:13430`–`13431`);
  cores renders `.eng-empty` with "No engines match your search."
  (`app.js:13022`) even when a status chip, not search, caused the
  miss, with no clear action and no status role. The four-state split
  (loading / failed / empty / miss) itself is intact.
- Keyboard: native selects and buttons throughout; no Escape-to-clear
  in either search box.
- Mobile: ctunnel controls reach 44px at ≤700px
  (`enterprise.css:2626`–`2628`); cores chips are 34px
  (`enterprise.css:1983`) with no touch step.

### Benchmark — 6/2/0

No toolbar, by decision: wizard + history capped at the last ten runs
with a count badge (`index.html:3121`). Nothing to clear, count, or
filter was invented. Partial only for the unmeasured empty-history
presentation and mobile wizard layout, both screenshot-dependent.

## 4. D1 / D4 re-check (binding non-goals, #148 §3.7)

- **D1 — no bulk actions: holds.** No row selection, select-all, or bulk
  bar exists in any of the six sections' toolbars or lists. The cores
  picker checkboxes (`app.js:13038`) remain an install flow (#93),
  not list bulk actions.
- **D4 — fixed order, no sorting: holds in the six sections.** No sort
  control or sortable header exists in dashboard, agents, topologies,
  tunnels, cores, or benchmark lists; option-pool `.sort()` calls
  (e.g. `meshtabs.js:1317`) order filter options, not rows. The one
  sortable table in the panel is the errors table (`app.js:4686`,
  `data-sort` + `aria-sort`), outside the six sections and outside this
  contract; it must not be copied into a section list.

## 5. Cross-cutting counts (merged `dev`, scripted)

- Toolbar dialects still shipping: `.mtb-tcbar` (agents/tunnels),
  `.topo-list-tools`, `.eng-tools`, `.ctun-toolbar`, `.ent-tools`
  (errors, outside the six), `.chart-filters` (dashboard). The contract
  shell `.ent-filter-bar`: **0 occurrences**.
- `type="search"`: 5 inputs panel-wide; agents and tunnels search boxes
  are not among them. Escape-to-clear in a section search box: **0**.
- Filtered-count `aria-live` in the six sections: **0** (the only live
  count remains the errors table, `index.html:2575`).
- Clear/no-result copy follows SC9: the approved
  `state.shared.clear_filters` and `state.shared.no_results.*` keys in
  the single registry (69 `state.*` keys) are the sole source, with
  **0/69** wired in code; existing keys (`agNoMatch`, `tuNoMatch`) are
  interim only, and no parallel or synonym key is created.
- Custom dropdown listbox semantics (`aria-haspopup="listbox"`,
  `role="listbox"` on `.mtb-cdd-pop`): **0** in agents/tunnels.

## 6. Fix queue (owners per #148 §7)

| ID | Item | Owner | Gate |
|---|---|---|---|
| SQ1 | Create the single shell (`.ent-filter-bar` or a renamed successor) in a stylesheet; retire `.mtb-tcbar`/`.topo-list-tools`/`.eng-tools`/`.ctun-toolbar` onto it | Frontend #1 | grep: one shell class in the six sections |
| SQ2 | Agents/tunnels dropdowns → native selects, or full §6 listbox contract | Frontend #2 | keyboard-only pass, RTL arrows |
| SQ3 | Labelled clear (text or `aria-label` "Clear filters" / «پاک‌کردن فیلترها»), ≥32px / 44px touch, focus returns to search | Frontend #1 shell, #2 adoption | focus never lands on `<body>` |
| SQ4 | Add clear-all to topologies and cores; ctunnel clear visible-iff-active and resets layer chip too | Frontend #2 | clear leaves zero active filters |
| SQ5 | Filtered-of-total count, `aria-live="polite"`, in agents/topologies/tunnels/cores | Frontend #1 component, #2 adoption | AT announcement check (§7) |
| SQ6 | No-result: clear action + `role="status"` everywhere; topologies filter-only miss must not show the create hero | Frontend #2 | miss vs empty vs error distinct |
| SQ7 | Search contract: `type="search"` + autocomplete set in agents/tunnels/cores/ctunnel; remove topologies `readonly` or record the exception | Frontend #2 | attribute grep |
| SQ8 | Escape clears query only, focus kept, in every section search box | Frontend #1 | keyboard pass |
| SQ9 | Cores chips `aria-pressed` + group label; dashboard range 30px → 32px and i18n group label | Frontend #2 / #1 | pressed state not colour-only |
| SQ10 | Mobile form at 640px (not 700px): search row, 2-column filter grid, 44px targets incl. clear, tunnels included | Frontend #2 | 375px FA/EN screenshots |

D1/D4 guard for every item: no selection, bulk bar, or sort control may
ride along with the shell.

## 7. Needs real testing — not claimed

- Screen-reader cadence of the live count while typing (FA + EN) once
  SQ5 lands; no-result `role="status"` announcements.
- Keyboard-only operation of any retained custom dropdown, including
  RTL arrow behaviour and focus return.
- Focus/caret retention while typing after shell migration.
- 375px layouts in FA RTL and EN LTR for all five toolbars (screenshot
  pack, currently 0/109).
- Escape-to-clear vs browser-native `type="search"` clear affordance.
- Per-option count correctness when search + filters compose (ctunnel
  layer counts today; selects after SQ1).

## 8. Dependency and order

No hard dependency on other open design PRs. Recommended order: merge
before Frontend toolbar migration starts, so SQ1–SQ4 are in scope from
the first shell PR; re-measure after each adoption stage against the
48-check matrix above. Screenshots remain 0/109 and no visual sign-off
is given by this document.
