# Quantum Panel — Visual Review Delta 2 (phase 2)

Second delta against [visual-review-delta.md](visual-review-delta.md)
(PR #82) and the fix queue in
[frontend-fix-queue.md](frontend-fix-queue.md) (PR #75): the same
59 criteria and the same 28 queue items, re-evaluated against
fresh panel code. Code-evidence review only. **Screenshots taken
for this document: 0. No visual sign-off is claimed.** Criteria
that need rendered pixels keep their previous verdict until the
F28 screenshot set exists.

## Base and method

- Delta-1 base (#82): `dev` at `af8d771`.
- Delta-2 base: `dev` at
  `e98ca31a07a92dec574061beadbc45f324107a41` (re-verified live
  before this review; exact match with the expected head).
  Panel files were fetched at that SHA through the GitHub API;
  every `file:line` below is that tree. Paths are under
  `internal/panel/` unless stated.
- UI-relevant merges between the bases: dashboard headings
  (#72), dashboard logical RTL + bidi values (#67 line), shared
  filter bar + tunnels table wrap (#86), dashboard CSS slices
  1–7 moved from JS strings into `enterprise.css` (#92/#100/
  #104/#110/#114/#117/#121), screenshot script (#74, merged;
  still never really run), plus backend honesty work (benchmark
  side-effect-free GET + run validation, cores `data_state` /
  staleness / version matrix, dashboard honest nulls) and the
  phase-2 design docs. Backend changes move a visual verdict
  only where the UI renders them.
- Verdicts keep the #69/#70/#82 meaning: **pass** = criterion
  met in code as written; **partial** = mechanism exists but a
  named part is missing or unverifiable from code; **fail** =
  criterion contradicted by code.

## Counts per section (pass / partial / fail)

| Section | Criteria | #82 delta 1 | Delta 2 |
|---|---|---|---|
| Dashboard (§3) | 27 | 6 / 20 / 1 | 6 / 20 / 1 |
| Agents (§4.1) | 6 | 0 / 3 / 3 | 0 / 3 / 3 |
| Topologies (§4.2) | 6 | 0 / 5 / 1 | 0 / 5 / 1 |
| Tunnels (§4.3) | 6 | 0 / 3 / 3 | 0 / 3 / 3 |
| Cores (§4.4) | 6 | 0 / 6 / 0 | 0 / 6 / 0 |
| Benchmark (§4.5) | 6 | 0 / 4 / 2 | 0 / 4 / 2 |
| Sign-off (§3.6/§4.6) | 2 | 1 / 0 / 1 | 1 / 0 / 1 |
| **Total** | **59** | **7 / 41 / 11** | **7 / 41 / 11** |

Accounting: **0 criteria changed verdict** since #82. The
merges above improved evidence inside existing partials (listed
below) but closed no criterion: every improved item still has
a named missing part, and the five sections' blocking dialects
(`.mtb-*`, `.eng-*`, `.pbw-*`, legacy tunnels surface, benchmark
620px) all still ship. This is an honest no-movement result,
not a re-count error: 7 + 41 + 11 = 59, identical to #82.

## Improved without a verdict change

Dashboard, still partial unless noted:

- 3.1.3 headings (G14): dashboard card titles are now semantic
  `<h4 class="dash-card-title">` at `--fs-h4` (`index.html:1428`,
  first card `index.html:1587`, 9 in the dashboard tab, guarded
  by `dashboard_headings_ui.test.cjs`), and the shell title is
  `<h1 class="tb-title">` (`index.html:1536`). Still partial:
  two `<h1>` remain in the document (login `index.html:1469`
  and topbar `index.html:1536`), so "one H1 per screen" holds
  only if login and shell are never co-visible — unverifiable
  from code alone, and section screens have no H1 of their own.
- 3.4.x RTL/bidi (G13): dashboard values are bidi-isolated
  (`<bdi>` in KPI values, e.g. `index.html:1610`–`1615`,
  `index.html:1642`–`1643`; `unicode-bidi:isolate` + tabular
  numerals, guarded by `dashboard_rtl_ui.test.cjs`), alignment
  and the sidebar border are logical, and logical properties
  now dominate (96 in `enterprise.css`, 34 in `index.html`
  vs 2 and 4 physical left/right declarations). Still partial:
  this is dashboard-scoped; agents/topologies/tunnels/cores/
  benchmark RTL, directional-icon mirroring and 375px ellipsis
  are unaudited in code and unshot.
- 3.5.6 no hex / G8 CSS-in-JS: seven dashboard CSS slices moved
  from JS strings into `enterprise.css:2723`–`2843`, tokenised
  (slice comments name G8). Still partial: an injected
  `dashCss` style element remains (`app.js:12123`), `.mtb-modal`
  CSS is still a JS string (`meshtabs.js:525`–`529`), and 11
  hex literals remain in `app.js`.
- 3.2.3 / 3.3.4 chart states (already pass in #82, re-verified):
  empty is range-aware `stateEmpty` (`app.js:13040`), error is
  `stateError` with Retry in `#dashError` (`app.js:3539`,
  `index.html:1584`), axis labels are still time-only
  `HH:MM` (`app.js:13214`), so G17/F17 stands.
- 3.3.5 loading buttons: unchanged — the new `setBtnLoading`
  (`app.js:117`) is still shadowed by the older same-name
  function (`app.js:1542`); the `aria-busy` path still never
  runs. F10 stays partial for exactly this reason.
- 3.5.2 touch targets: unchanged regression — range segments
  are still `min-height:30px` (`index.html:410`,
  `index.html:431`, `index.html:538`), below the 32px fine
  target. F24 stays open.

Five sections, verdicts unchanged:

- 4.2.1 / 4.4.1 filter bars: topologies and cores toolbars now
  share `.ent-filter-bar` (`enterprise.css:475`;
  `index.html:1690`, `index.html:2083`), and the tunnels legacy
  table sits in a named, focusable `.ent-tbl-wrap` region
  (`index.html:1777`) like topologies (`index.html:1716`).
  Still partial/open respectively: hero stats, `.eng-*` shell
  and `.mtb-eng-filters` (`index.html:2088`) remain; agents and
  tunnels filters are not on the shared bar.
- 4.4.x / 4.5.x backend honesty not yet rendered: cores
  `data_state`/staleness and benchmark honest `data_state`
  landed in the API, but `data_state` has **zero references**
  in `app.js`, `meshtabs.js` and `index.html`, and cores reads
  only `checked_at` (`app.js:14349`) with no stale rendering.
  No visual verdict can move until the UI consumes these
  fields; this is now the cheapest available verdict movement
  (Frontend rendering only, backend already done).
- Blockers re-verified verbatim: `.mtb-modal` ships
  (`meshtabs.js:529`, 21 references in `meshtabs.js`),
  `#tunnelsListCard` ships (`index.html:1770`),
  `.topo-map-scroll { overflow-x:auto }`
  (`enterprise.css:1385`, used `topology.js:905`), benchmark
  `.ent-tbl.bench-results { min-width:620px }`
  (`enterprise.css:484`) with no `unmeasured` state anywhere
  in panel code, `.mtb-tun-tbl` (23 refs) and `.mtb-cdd`
  (44 refs) in `meshtabs.js`, 0 `data-label` in `meshtabs.js`,
  `setFieldError` defined once with no call sites (`app.js:122`
  area; 1 reference total), `.pbw-*` (40 refs in `app.js`),
  `.eng-act` (19 refs in `app.js`).

## Fix-queue delta 2 (PR #75, F01–F28)

| Item | #82 | Delta 2 |
|---|---|---|
| F01 single modal + inline validation | open | still open — `.mtb-modal` ships (`meshtabs.js:529`); `setFieldError` no call sites |
| F02 tunnels single surface | open | still open — `#tunnelsListCard` ships (`index.html:1770`) |
| F03 topology graph contract | open | still open — overflow-x:auto, no height contract (`enterprise.css:1385`) |
| F04 benchmark four-state + stacked | open | still open — no `unmeasured` in UI; min-width 620px (`enterprise.css:484`); backend `data_state` unrendered |
| F05 chart empty vs error | closed | **closed** — re-verified (`app.js:13040`, `app.js:3539`) |
| F06 KPI/chart per-widget error + Retry | partial | partial — banner + chart Retry; KPI widgets still keep stale values (`app.js:3539`) |
| F07 agents shared table/filter/pager | open | still open — `.mtb-*` dialect unchanged in `meshtabs.js`; shared filter bar reached topologies/cores, not agents |
| F08 tunnels shared table/actions | open | still open — `.mtb-tun-tbl`/`.mtb-act` unchanged; legacy table only gained `.ent-tbl-wrap` region (`index.html:1777`) |
| F09 stacked tables `data-label` | open | still open — 0 `data-label` in `meshtabs.js` |
| F10 button disabled/loading §2.1 | partial | partial — CSS landed; `aria-busy` helper still shadowed (`app.js:117` vs `app.js:1542`) |
| F11 chart colours from tokens | partial | partial, improved — CSS slices 1–7 in `enterprise.css:2723`–`2843`; injected `dashCss` remains (`app.js:12123`) |
| F12 KPI breakpoints + anatomy | partial | partial — breakpoints closed (`app.js:12678`–`12679`); anatomy not uniform |
| F13 state honesty everywhere | partial | partial — dashboard improved; five sections unchanged; backend honest states unrendered in UI |
| F14 topologies hero/wizard/error | partial | partial, improved — `.ent-tbl` list + shared `.ent-filter-bar` (`index.html:1690`); hero/wizard/banner remain |
| F15 cores shared shell/badge/rows | partial | partial, improved — `card-title`, shared filter bar (`index.html:2083`); `.eng-*` dialect remains |
| F16 benchmark wizard pattern | open | still open — `.pbw-*` duplicate unchanged |
| F17 chart axis labels per range | open | still open — time-only labels (`app.js:13214`) |
| F18 range filter pattern + name chain | partial | partial — shared pattern landed; name chain unaudited; 30px segment height (`index.html:431`) |
| F19 shared table alignment | partial | partial, improved — topologies/tunnels in named `.ent-tbl-wrap` regions; alignment unverified in shots |
| F20 shell literals + headings | partial | partial, improved — semantic h4 card titles + h1 token size; two `<h1>` in document (`index.html:1469`, `index.html:1536`) |
| F21 RTL/bidi/ellipsis audit | open | **partial** — dashboard logical RTL + bidi values merged and test-guarded; five sections, icon mirroring, 375px ellipsis still open |
| F22 cores grid + install guard | open | still open — grid breakpoints and guard unchanged |
| F23 tunnels disabled with reason | open | still open |
| F24 modal/KPI/touch polish | open | still open — range segment 30px (`index.html:431`) |
| F25 badge colour discipline | open | still open — needs populated shots |
| F26 keyboard pass | partial | partial — focus-ring test landed earlier; trap/Esc/listbox unverified |
| F27 reduced motion/transparency/contrast | partial | partial — reduced-motion guard test-covered; transparency/contrast open |
| F28 screenshot sign-off set | open | still open — script merged (#74) but **0 screenshots exist**; first real run needs a Docker host (pinned Playwright container), never executed |

Queue accounting: 1 closed (F05), 13 partial (F06, F10–F15,
F18–F21, F26, F27), 14 still open (F01–F04, F07–F09, F16,
F17, F22–F25, F28); 1 + 13 + 14 = 28. Against #82
(1 / 12 / 15) exactly one item moved: F21 open → partial.

## Real-test needs (explicit)

- Screenshots: 0 taken, 0 exist. F28 needs the first real run
  of `tests/ui_screenshots.py` (#74) on a Docker host with the
  pinned Playwright container from the execution pack (#71);
  this environment has no Docker/Go/Playwright, so no shot,
  device, or rendered-pixel claim is made here.
- No visual sign-off for any section. Sign-off (§3.6/§4.6)
  stays 1 pass (non-passing listing) / 1 fail (screenshot set).
- Keyboard/AT behaviour (F26), RTL rendering at 375px (F21),
  touch targets (F24) and badge discipline (F25) need real
  browser/device evidence, QA-owned; code evidence above is
  necessary, not sufficient.

## Summary

Criteria: **7 pass / 41 partial / 11 fail of 59 — unchanged
from #82**, because the merged work (headings, dashboard RTL,
shared filter bar, CSS slices) improved partials without
closing their named missing parts, and backend honesty fields
are not yet rendered by the UI. Queue: **1 closed / 13 partial
/ 14 open of 28** (F21 moved open → partial). Cheapest next
verdict movement, in order: render cores/benchmark
`data_state` + staleness in the UI (backend done), un-shadow
`setBtnLoading` (F10), F01–F04 dialect removal, and the F28
screenshot run on a Docker host. Final verdict/order is the
senior manager's; merging is the employer's Muse.
