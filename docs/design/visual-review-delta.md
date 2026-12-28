# Quantum Panel — Visual Review Delta (post-merge)

Delta only: what changed against
[dashboard-visual-review.md](dashboard-visual-review.md) (PR #69)
and [sections-visual-review.md](sections-visual-review.md)
(PR #70) after the merges that landed since their base, and the
resulting state of the fix queue in
[frontend-fix-queue.md](frontend-fix-queue.md) (PR #75).
Criteria whose verdict and evidence are unchanged are not
repeated; they are counted by reference. Code-evidence review
only: no screenshots were taken for this document, and no visual
pass is claimed from code alone where the criterion needs
rendered pixels.

## Base and method

- Review base (#69/#70): `Dark-modem/quantum-panel:dev` at
  `d54f819fb97d1851a23b9e9cf727010ebce629b7`.
- Delta base: `dev` at
  `af8d7717c9ed0aa0ea83122c2f5d51482b71938f` (re-verified live).
  Evidence is a local worktree at exactly that SHA; every
  `file:line` below is that tree. Paths are under
  `internal/panel/` unless stated.
- UI-relevant merges between the bases: #35 shared components on
  Frontend #2 skeletons, #48 dashboard error/empty/chart states,
  #49 accessibility baseline hooks, #54 dashboard shell layout +
  KPI breakpoints, #55 shared button/form error states, #57 chart
  series tokens, #62 chart range filter on the shared pattern,
  #53/#61 UI error envelope for detail/dependency/member/agent
  reads (backend). Design docs #32/#42/#50/#60/#63/#66/#69/#70
  also merged; they change no panel code. #67 (dashboard RTL)
  and #72 (dashboard headings) are still open, not merged, and
  are not counted here.
- `meshtabs.js` and `topology.js` are byte-identical between the
  bases, so agents/tunnels rendering evidence from #70 stands.

Verdicts keep the #69/#70 meaning: **pass** = criterion met in
code as written; **partial** = mechanism exists but a named part
is missing or unverifiable from code; **fail** = criterion
contradicted by code.

## Counts per section (pass / partial / fail)

| Section | Criteria | #69/#70 base | Delta base |
|---|---|---|---|
| Dashboard (§3) | 27 | 2 / 21 / 4 | 6 / 20 / 1 |
| Agents (§4.1) | 6 | 0 / 3 / 3 | 0 / 3 / 3 |
| Topologies (§4.2) | 6 | 0 / 5 / 1 | 0 / 5 / 1 |
| Tunnels (§4.3) | 6 | 0 / 3 / 3 | 0 / 3 / 3 |
| Cores (§4.4) | 6 | 0 / 6 / 0 | 0 / 6 / 0 |
| Benchmark (§4.5) | 6 | 0 / 4 / 2 | 0 / 4 / 2 |
| Sign-off (§3.6/§4.6) | 2 | 1 / 0 / 1 | 1 / 0 / 1 |
| **Total** | **59** | **3 / 42 / 14** | **7 / 41 / 11** |

Accounting: 5 criteria changed verdict, 15 improved or
regressed without a verdict change, 39 are unchanged and not
repeated below (5 + 15 + 39 = 59).

## Criteria that changed verdict (all dashboard)

| # | Was → now | Evidence on delta base |
|---|---|---|
| 3.1.4 KPI row 4 / 2×2 / 1 | partial → pass | Explicit container breakpoints: 2×2 at ≤720px and 1 column at ≤420px in the injected dashboard CSS (`app.js:12795` area, `@container dash` rules), `.kpi` span 3 → span 6 at ≤900px (`index.html:236`, `index.html:238`); guarded by `dashboard_layout_ui.test.cjs` |
| 3.1.5 Chart height/axis/series/legend | partial → pass | Height 240px, 180px at ≤640px (`app.js:13158`); axis 12px `--mu` (`enterprise.css:1922`); series colours `var(--sc1)`/`var(--sc2)` (`app.js:13146`); legend with dot+label (`index.html:1666`) |
| 3.2.3 Chart empty range-aware | fail → pass | Empty renders `stateEmpty` with range-aware message, no bare `—`, no fake zeros (`app.js:13157`, range text `app.js:13233`) |
| 3.3.4 Zero vs empty vs pending distinct | fail → pass | Empty (`app.js:13157`) and error with Retry (`app.js:13251`) are now distinct states at final chart height (`enterprise.css:514`); pending remains the skeleton |
| 3.5.6 No hex literals in new CSS/JS | fail → partial | Chart/spark/bar colours tokenised (`app.js:13146`, `app.js:13109`, `app.js:13321`), but hex remains elsewhere in `app.js` (e.g. terminal theme `app.js:5664`, cores mark `app.js:13421`) and inline style-string CSS remains |

## Improved (or regressed) without a verdict change

Dashboard, still partial unless noted:

- 3.1.1 shell: sidebar width and page max-width/padding now use
  tokens (`index.html:72`, `index.html:155`); no-h-scroll still
  needs screenshots.
- 3.1.2 spacing: dashboard gaps/padding swept to `--sp-*` in the
  touched rules (`index.html:155`, `index.html:235`); literal
  gaps remain elsewhere in `enterprise.css`.
- 3.2.1 KPI anatomy: one KPI value size step (`--fs-h2`,
  `app.js:12136`); anatomy still not uniform across card types.
- 3.3.2 empty dashboard: fresh-install empty state with Setup
  CTA in the new banner slot (`index.html:1590`, `app.js:3182`);
  per-widget empty+CTA coverage is still incomplete.
- 3.3.3 API error: dashboard catch now renders error + Retry in
  `#dashError` instead of failing silently (`app.js:3539`), and
  the chart has its own error + Retry (`app.js:13251`); KPI
  widgets still keep stale values under the banner, so this is
  not yet per-widget.
- 3.3.5 loading buttons: disabled state and `aria-busy` spinner
  CSS landed (`enterprise.css:2713`), but the new
  `setBtnLoading` helper (`app.js:117`) is shadowed by the older
  same-name function (`app.js:1542`), so the `aria-busy` path
  never runs; the older `is-loading` spinner is what ships.
- 3.4.4 range control: shared segmented pattern with
  `--ac-fill`/`--ac-on` pressed state and token radius/spacing
  (`index.html:408`, `index.html:433`); the panel-wide
  button→dialog→toast name chain is still unaudited.
- 3.5.1 breakpoints: KPI contract landed (3.1.4); the rest of
  the breakpoint/stacked-table contract is unchanged.
- 3.5.2 touch targets — regression note: range segments are now
  `min-height:30px` (`index.html:431`), below the 32px fine
  target; coarse-pointer 44px coverage is still not explicit
  per component. Accessibility baseline tests landed
  (`ui_a11y_baseline_test.go:47`) but do not cover this control.
- 3.5.3 keyboard: focus-visible ring is now test-guarded
  (`ui_a11y_baseline_test.go:11`); modal trap/Esc/listbox still
  unverified.
- 3.5.5 reduced motion: guard is test-covered
  (`ui_a11y_baseline_test.go:29`) and the new button spinner
  respects it (`enterprise.css:2716`); transparency/contrast
  fallbacks still unverified.

Five sections, verdicts unchanged:

- 4.1.4 agents states: backend reads now return a UI error
  envelope (#53/#61), so failures are honest data; the rendered
  empty/filtered-empty/skeleton distinction in `meshtabs.js` is
  unchanged.
- 4.2.1 topologies list: list is now `.ent-tbl` inside a named,
  focusable region (`index.html:1722`) and detail actions use
  `.quantum-btn` (`index.html:1744`); hero stats are still the
  `.topo-stat` section component, not §2.3.
- 4.4.1 cores cards: card titles use the shared `card-title`
  class (`index.html:2087`) and search uses `.quantum-input`
  (`index.html:2092`); the `.eng-*` shell/badge dialect remains.
- 4.4.2 cores actions: artifact/checker actions use
  `.quantum-btn` (`index.html:2109`); `.eng-act` rendering
  remains in `app.js` (19 references) and the install loading
  guard is still unverified.

## Gap delta (G1–G18, A1–B4)

- Closed since #69: G4 chart empty = error (`app.js:13157`,
  `app.js:13251`), G6 KPI breakpoints (3.1.4), G7 chart series
  hex (`app.js:13146`). G1/G2 were already closed.
- Improved, still partial: G3 silent API error (banner + Retry,
  not per-widget, `app.js:3539`); G5 shell widths/padding
  (tokens landed, literals remain); G8 dashboard CSS in JS
  strings (values tokenised, injection remains); G9 button
  disabled/loading (CSS landed, helper shadowed, `app.js:117`
  vs `app.js:1542`); G11 form error ARIA (`setFieldError`
  helper and `.qs-error` landed, `app.js:122`,
  `enterprise.css:2718`, but no call sites yet); G12 range
  filter pattern (shared pattern landed, name chain open);
  G18 legend/filter touch (range segment regressed to 30px,
  `index.html:431`).
- Unchanged: G10, G13, G14 (two `<h1>`, `index.html:1475`,
  `index.html:1542`; fix is open PR #72), G15, G16, G17 (axis
  labels still time-only, `app.js:13182`).
- A1–B4: no gap closed. T2 and C1 improved as above; the rest
  stand as in #70, e.g. A1/A4 (`.mtb-modal` still ships,
  `meshtabs.js:529`; no `aria-invalid` call sites), T1
  (`.topo-map-scroll` overflow-x:auto, `enterprise.css:1381`),
  U1 (`#tunnelsListCard` still ships, `index.html:1776`), B1
  (no `unmeasured` state in code; `.ent-tbl.bench-results`
  min-width 620px, `enterprise.css:480`).

## Fix-queue delta (PR #75, F01–F28)

| Item | State on delta base |
|---|---|
| F01 single modal + inline validation | still open — `.mtb-modal` ships (`meshtabs.js:529`); `setFieldError` has no call sites (`app.js:122`) |
| F02 tunnels single surface | still open — `#tunnelsListCard` ships (`index.html:1776`) |
| F03 topology graph contract | still open — overflow-x:auto, no height contract (`enterprise.css:1381`) |
| F04 benchmark four-state + stacked | still open — no `unmeasured` state; min-width 620px (`enterprise.css:480`) |
| F05 chart empty vs error | **closed** — distinct states with Retry (`app.js:13157`, `app.js:13251`); retake shots remain under F28 |
| F06 KPI/chart per-widget error + Retry | partial — dashboard banner + chart Retry landed (`app.js:3539`); KPI widgets not per-widget |
| F07 agents shared table/filter/pager | still open — `.mtb-*` dialect unchanged in `meshtabs.js` |
| F08 tunnels shared table/actions | still open — `.mtb-tun-tbl`/`.mtb-act` unchanged |
| F09 stacked tables `data-label` | still open — 0 `data-label` in `meshtabs.js` |
| F10 button disabled/loading §2.1 | partial — CSS landed (`enterprise.css:2713`); `aria-busy` helper shadowed (`app.js:117` vs `app.js:1542`) |
| F11 chart colours from tokens | partial — series/spark/bar tokenised; JS style-string injection (G8) remains |
| F12 KPI breakpoints + anatomy | partial — breakpoints closed; anatomy not uniform |
| F13 state honesty everywhere | partial — dashboard empty/error improved; five sections unchanged |
| F14 topologies hero/wizard/error | partial — `.ent-tbl` list + `.quantum-btn` actions; hero/wizard/banner remain |
| F15 cores shared shell/badge/rows | partial — `card-title`/some `.quantum-btn`; `.eng-*` dialect remains |
| F16 benchmark wizard pattern | still open — `.pbw-*` duplicate unchanged |
| F17 chart axis labels per range | still open — time-only labels (`app.js:13182`) |
| F18 range filter pattern + name chain | partial — shared pattern landed; name chain unaudited; 30px segment height |
| F19 shared table alignment | partial — topologies list on `.ent-tbl`; alignment unverified in shots |
| F20 shell literals + headings | partial — shell tokens landed; literals and two `<h1>` remain (#72 open) |
| F21 RTL/bidi/ellipsis audit | still open — #67 not merged; only incidental logical properties landed |
| F22 cores grid + install guard | still open — grid breakpoints and guard unchanged |
| F23 tunnels disabled with reason | still open |
| F24 modal/KPI/touch polish | still open — range segment 30px is a step back (`index.html:431`) |
| F25 badge colour discipline | still open — needs populated shots |
| F26 keyboard pass | partial — focus-ring test landed (`ui_a11y_baseline_test.go:11`); trap/Esc/listbox unverified |
| F27 reduced motion/transparency/contrast | partial — reduced-motion guard test-covered; transparency/contrast open |
| F28 screenshot sign-off set | still open — no screenshots exist yet; pack/script PRs #71/#74 open |

Queue accounting: 1 closed (F05), 12 partial (F06, F10–F15,
F18–F20, F26, F27), 15 still open (F01–F04, F07–F09, F16, F17,
F21–F25, F28); 1 + 12 + 15 = 28.

## Summary

The dashboard moved (2/21/4 → 6/20/1; its only remaining fail
is the missing screenshot set), the five sections did not change
verdict (1/21/10 including sign-off), and the panel total is
7 pass / 41 partial / 11 fail of 59. One fix-queue item closed
(F05), twelve are partial, fifteen are still open. Next
evidence that can move verdicts: #67/#72 merging, F01–F04
landing, and the F28 screenshot set. Final verdict/order is the
senior manager's; merging is the employer's Muse.
