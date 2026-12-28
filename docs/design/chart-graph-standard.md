# Quantum Panel — Chart and Graph Visual Standard (Phase 2)

Status: standard only, docs-only. Authored by Quantum UI Lead, UI/UX.
Evidence base: upstream `dev` `f44a535`, measured by scripted scan of
the eight panel files (`index.html`, `app.js`, `enterprise.css`,
`base.css`, `tokens.css`, `quantum-mesh.css`, `meshtabs.js`,
`topology.js`) read through the official GitHub connector, with
`file:line` evidence below. This document fixes the visual contract
for every chart and graph surface in the six sections (dashboard,
agents, topologies, tunnels, cores, benchmark). It references the
topologies spec (#84) §3/§9, the accessibility standard (#106) §8,
the motion standard (#113) §5.5, the iconography (#97), typography
(#102) and responsive (#109) standards, and fix-queue items F03,
F05, F06, F11 and F17 (#75) instead of repeating them; those PRs
were open and unmerged when this was authored, so the relative
links resolve once they merge, in whatever order the senior manager
sets. Nothing here claims a device, screen-reader or screenshot
test that was not run.

## 1. Audit — what draws today

Three chart systems and one graph system coexist. They do not share
a series palette contract, an axis contract, a tooltip contract or
a state contract.

### 1.1 Dashboard traffic chart (SVG, four series) — the live one

- Markup: `#mtrChart` host, range filter with `aria-pressed`, legend
  as toggle buttons with `aria-pressed`, hidden `#mtrTip`
  (`index.html:1650-1668`). Legend swatches are line samples, solid
  for download and dashed for upload.
- Series: Iran download/upload and Foreign download/upload, colour
  by side (`--sc1`/`--sc2`), dash by direction (`7 5`)
  (`app.js:13142-13151`). Colour is never the only encoding: dash
  and legend text carry direction and side.
- Axes: four gridlines with volume labels (`fmtGB`), time ticks
  thinned by step, axis text 12px `--mu`, tabular numerals
  (`app.js:13166-13184`, `enterprise.css:1922-1923`,
  `index.html:324`). X labels are always `HH:MM`, even for the 7d
  and 30d ranges (`app.js:13179-13183`) — the F17 gap.
- Tooltip: crosshair line, per-series dots and a value list, wired
  to `mousemove`/`mouseleave` only (`app.js:13191-13232`). No
  keyboard, touch or focus path reaches the same values.
- States: empty renders the shared empty state with range-aware
  copy (`app.js:13157`); error renders the shared error state with
  retry (`app.js:13249-13251`); loading has no pending treatment in
  `loadMtr` itself (`app.js:13240-13252`) beyond the dashboard
  skeleton (`.dash-loading .mtr-chart`, `enterprise.css:503`).
  A single point renders a degenerate path with no marker contract.
- The SVG itself carries no `role`, `aria-label` or `<title>`
  (`app.js:13188`); the data has no text alternative. The legend
  buttons are the only named controls.

### 1.2 Canvas charts (traffic rate, activity) — guarded, unmounted

- `drawChart` (`app.js:2622`) and `drawActivityChart`
  (`app.js:3543`) draw on `#trafficChart` / `#activityChart`
  canvas elements, but no element with either id exists in the
  eight scanned files (the only canvas in markup is the decorative
  `#kineticGrid`, `index.html:1450`). Both functions guard on a
  missing element, so today they are dead weight, not a surface.
- Where they do draw, series colours already read tokens through
  `tokenRGB` (`--info` download, `--sc` upload, `--ok` activity,
  `app.js:2860`, `app.js:3630`), but grid/axis/idle colours are
  hard-coded `rgba(...)` literals per theme (`app.js:2632-2634`,
  `app.js:3555-3557`), the end-dot centre is literal `#ffffff`
  (`app.js:2994`, `app.js:3641`), axis labels are English month
  abbreviations (`app.js:2882-2888`), and empty/pending copy is
  painted English text on canvas (`No history yet`,
  `app.js:2661-2666`; `Waiting for traffic…`, `app.js:2723`) with
  no i18n and no text alternative. Tooltips are `mousemove`-only
  (`app.js:3353`, `app.js:3415`) and one tooltip string is
  untranslated (`active connections`, `app.js:3445`).
- Heights are fixed in code (260px, 130px) with a 200px small
  override in CSS (`index.html:435`, `index.html:521`), outside
  the responsive contract (#109).

### 1.3 Sparklines, donuts, gauges — decorative by default

- KPI sparklines (`drawSpark`, `app.js:12868`) take token colours
  from callers (`--ok`, `--sc1`, `--wr`, `app.js:13109-13113`),
  render gaps as broken runs, and sit in hosts with empty `title`
  attributes (`index.html:1589-1599`). The numeric KPI beside each
  sparkline is the text alternative; the sparkline itself is
  unlabelled and must stay decorative.
- Fleet sparklines are `aria-hidden` SVG with loss marks
  (`app.js:9103-9122`, `enterprise.css:326-351`); topology node
  sparklines are `aria-hidden` with a flat state in `--mu`
  (`topology.js:846-850`, `enterprise.css:2427-2430`).
- Donuts are `aria-hidden` with centre counts as real text
  (`index.html:1626`, `index.html:1636`); segment colours are
  tokens (`--ok`/`--er`, `app.js:12947-12949`) and a hover
  tooltip exists on segments (`app.js:12931-12938`) with no
  keyboard equivalent. Ring gauges colour by level token
  (`--ok`/`--wr`/`--er`, `index.html:338-343`) with the percentage
  as text beside them.

### 1.4 Topology graph (SVG) — strongest surface, still uneven

- `topologyGraph` (`topology.js:591`) renders two server columns
  (Iran / Foreign), one cable per tunnel, state by colour **and**
  dash, width by real weight share (`topology.js:614-636`).
  Cable states map to tokens in CSS: ok `--ok`, warn `--wr`,
  err `--er` dashed, off/idle `--mu` dashed
  (`enterprise.css:627-632`, `enterprise.css:2342-2346`), with a
  legend naming all four states in text (`topology.js:895-904`).
- Nodes and cables are focusable `role="button"` with `aria-label`
  and `<title>` (`topology.js:751-753`, `topology.js:860`), the
  SVG is `role="img"` with a translated label and `dir="ltr"`
  (`topology.js:908`), Enter/Space opens the agent
  (`topology.js:2935-2976`), and column order mirrors in RTL
  (`topology.js:656-657`). This is the model the other surfaces
  follow, per #84 §3/§9 and F03.
- Gaps: focus on a cable is styled, but node focus outline is
  removed in places (#106 §2.2); the graph has a fixed 640px
  minimum width inside a scroll wrapper (`enterprise.css:1386`,
  relaxed ≤799px at `enterprise.css:2174`) instead of the #109
  stacked contract; node status text uses `letter-spacing:.2px`
  (`enterprise.css:2420`), which breaks Persian letter joining
  (#102); there is no text summary of the connections — the
  members/tunnels lists (#84 §4) are the alternative, but nothing
  links the graph to them for assistive technology.
- Hex in `topology.js` is 98 occurrences, of which all but three
  lines are the country-flag artwork (`topology.js:343-430`);
  flags are content, not series colour, and are exempt (§2.1).

### 1.5 Measured counts

Scripted scan of the eight files on `f44a535`: 314 `<svg` tags,
7 canvas references, 10 tooltip references, 110 `title=`
attributes, 224 `aria-label`, 12 `role="img"`, 43 `tabindex`.
Hex occurrences: `tokens.css` 53 (the definition layer, correct),
`topology.js` 98 (flags, §1.4), `meshtabs.js` 61, `enterprise.css`
25, `index.html` 17, `app.js` 12. In the canvas chart range
(`app.js:2622-3680`) there are 38 `rgba(` literals against 3
`tokenRGB` calls. `mousemove` handlers: `app.js` 5, `meshtabs.js`
1, `topology.js` 1; `pointermove` and chart `touchstart`: none.
No chart surface has a keyboard data path today except the
topology graph nodes/cables.

## 2. Colour contract

### 2.1 Tokens only, with two named exemptions

- Series, axis, grid, tooltip and state colours come from tokens:
  `--sc1`/`--sc2` for the two chart sides, `--info`/`--sc` where a
  single download/upload pair is drawn, status tokens
  `--ok`/`--wr`/`--er`/`--mu` for state, `--ln` grid, `--mu` axis
  text, `--tx`/`--tx2` tooltip text. Canvas reads tokens through
  `tokenRGB`; SVG uses `var(--…)` in CSS or presentation
  attributes. No hex or `rgba(` literal in chart/graph code
  (F11). Grid and axis alpha, if needed, is `color-mix` on the
  token, defined once in `tokens.css`, not per chart.
- Exemptions: country-flag artwork (content colours,
  `topology.js:343-430`) and the token definitions themselves.
  The end-dot centre becomes `--s1` (card surface), not `#ffffff`.
- One meaning per colour across sections: side colours never mean
  status; status colours never mean series identity. Download is
  solid, upload is dashed, everywhere, so direction survives
  greyscale, colour-vision deficiency and forced-colors (#106).

### 2.2 Contrast and non-colour encoding

- Axis and legend text ≥4.5:1 in both themes (the measured
  `--mu` floor, #106 §2.1); series strokes ≥3:1 against the card
  in both themes, verified by computation from token values, not
  by eye. Glow/shadow (`enterprise.css:2399-2403`) is decoration
  and never the only state signal.
- Every state or series distinction has a second channel: dash,
  label text, legend entry, or position. A chart that only
  changes colour between empty, pending and error fails F05.

## 3. Axes, labels, numerals, units

- Axis text is 12px minimum, weight 600, tabular numerals,
  `letter-spacing:0` in both languages (`index.html:324`,
  `enterprise.css:1922` are the model). No `letter-spacing` on
  Persian text anywhere in chart/graph SVG (#102).
- Y axis: at most 5 gridlines, nice-ceiling values in the unit the
  axis prints (the canvas ladder, `app.js:2728-2736`, is the
  model), unit shown once in the axis title or first label, never
  repeated per tick. Volume uses `fmtGB`, rate uses `fmtRate`,
  counts are integers; one formatter per quantity across sections.
- X axis by range (F17): 1h/24h `HH:MM`, 7d weekday + day, 30d
  day + month, localised FA/EN including month names; tooltip
  always shows full date + time. Ticks thin out at 375px; they
  never shrink below 12px, rotate, or overlap (#109).
- Numerals are tabular and direction-locked: values, units, IPs
  and timestamps render LTR inside `<bdi>` or `dir="ltr"` spans in
  FA, with the unit after the number in both languages. Percent
  and weight share show one decimal only where the source has it;
  no fake precision, no fake zero (benchmark rule, #93).
- Series names come from i18n keys, never hard-coded English in
  canvas or SVG text. Painted canvas text is forbidden for state
  copy (§5); if a canvas surface is revived, its labels are DOM.

## 4. Tooltip and inspection contract

- One tooltip pattern: the `.mtr-tip` / `.ent-chart-tip` glass
  card, token colours, series dot + name + tabular value, time
  first. Positioning uses logical properties and flips at the
  inline-end edge in RTL; it never clips outside the card.
- Every hover value is reachable without a mouse: the chart host
  is focusable, arrow keys move the inspection point one sample
  (Shift = ten), Home/End jump to first/last, Esc dismisses, and
  the tooltip content is announced through a polite live region
  (#106 §7) without moving focus. Touch: tap sets the point, drag
  scrubs, tap elsewhere dismisses. `pointermove` replaces
  `mousemove`-only wiring.
- Tooltip is inspection, not the only copy of the data: current,
  peak and total values exist as text in the card (legend, KPI or
  summary line) so nothing essential requires hovering.
- Graph cables/nodes keep `<title>` + `aria-label` (§1.4); the
  cable tooltip, where added, follows this same pattern and
  keyboard model, per #84 §9.

## 5. States — empty, pending, error, stale

Referenced to #77 copy keys and F05/F06; not repeated here.

- Empty (no data in range): shared empty state, range-aware copy,
  axes and legend hidden, chart height reserved so the card does
  not jump. Distinct from zero: a flat zero series draws the
  baseline and says so in the summary text.
- Pending (first load, range change): skeleton in the chart box
  (`.dash-loading` model, `enterprise.css:503`), `aria-busy` on
  the card, previous data stays visible and labelled stale on
  range change instead of blanking.
- Error: shared error state with message + Retry inside the chart
  box (the `loadMtr` model, `app.js:13249-13251`), per-widget,
  never a bare `—` and never painted canvas text.
- Stale/down: series desaturate to `--mu`/`--dim` with the live
  badge paused (the canvas `isDown` model, `app.js:2860`;
  `index.html:393-407`), last-update time as text. Stale is a
  labelled state, not an alarm colour.
- Single point and all-null series are named cases in tests: one
  marker with value label; all-null is empty, not a flat line.

## 6. Text alternative and keyboard access

Per #106 §8; this section is the chart/graph application of it.

- Every informative chart is `role="img"` with a translated
  `aria-label` naming quantity, range and headline result (for
  example current download/upload and peak), plus a visually
  hidden data summary or table toggle giving per-series min, max,
  average and last value. The topology graph label extends to a
  connection summary (counts by state) linked to the members and
  tunnels lists (#84 §4).
- Decorative visuals (sparklines beside their KPI number, donuts
  beside centre counts, gauges beside percentages, kinetic grid)
  are `aria-hidden="true"` and carry no `title`. Empty `title=""`
  hosts (`index.html:1589-1599`) are removed.
- Focus order: range filter, legend toggles, chart inspection
  (§4), summary toggle. Focus ring is the global `:focus-visible`
  ring (#106 §4), including on graph nodes and cables; no
  `outline:none` on any chart/graph focusable.
- Legend toggles are real buttons with `aria-pressed` (already
  true, `index.html:1661-1664`); hiding all series shows the
  empty state, not a blank plot.

## 7. RTL and direction

- Plot direction is locked LTR (time flows left to right) in both
  languages; the card, legend, filters and tooltip mirror
  logically around it. The graph columns mirror by side (Iran at
  inline-start) as today (`topology.js:656-657`); cable geometry
  itself is not mirrored data.
- Axis labels sit at the plot's left in both languages; tick
  labels are direction-locked numerals (§3). Directional icons in
  legends/tooltips follow #97 mirroring rules; download/upload
  arrows do not flip.
- No physical `left`/`right` positioning for tooltip or legend;
  logical properties only (F17/#109), verified in FA screenshots.

## 8. Section mapping

| Section | Surfaces | Contract notes |
|---|---|---|
| Dashboard | traffic volume chart, KPI sparklines, donuts, gauges, mini connection chart | §1.1 is the reference implementation; canvas pair (§1.2) is removed or revived to this standard, not left guarded-dead |
| Agents | status donut, fleet sparklines | decorative beside counts (§6); loss marks keep text equivalent in the row |
| Topologies | connection graph, node sparklines | §1.4 + #84 §3/§9; summary link to members/tunnels (§6) |
| Tunnels | fleet sparklines, traffic values | same sparkline contract as agents; no second palette |
| Cores | health/status visuals only | status tokens only; no series colour meaning health |
| Benchmark | measured/unmeasured/pending/error visuals | four-state model (#93); unmeasured is shown, never a zero bar or rank |

## 9. Ownership and migration order

Owners follow the fix queue (#75): Frontend #1 owns shared chart
shells and tokens, Frontend #2 owns section adoption; UI/UX owns
this contract and visual acceptance; QA verifies only.

1. Decide the canvas pair: delete `drawChart`/`drawActivityChart`
   and their CSS, or mount them to §2–§6. No third state.
   (Frontend #1; unblocks F11.)
2. Tokenise grid/axis/idle colours and the end-dot; remove chart
   hex/`rgba(` literals (F11). (Frontend #1.)
3. Axis labels per range + localised months + tooltip date (F17).
   (Frontend #1.)
4. Keyboard/touch inspection + live-region announcement (§4) on
   the traffic chart, then graph cables. (Frontend #1, #2.)
5. Text alternatives: chart `role="img"` labels, summary toggle,
   graph connection summary; remove empty `title` hosts (§6).
   (Frontend #2.)
6. States: pending/stale/single-point per §5; graph min-width to
   the #109 stacked contract; node `letter-spacing` removal.
   (Frontend #2.)
7. Screenshot acceptance per state and section (empty, pending,
   error, stale, populated; 1440/375; dark/light; FA/EN) against
   the screenshot pack (#71), then UI/UX sign-off.

Each step is its own branch and PR (team rule 9), title carries
name and role (team rule 8), and no step claims CI or screenshot
evidence it did not produce.

## 10. Needs real testing — not claimed here

- Screen-reader behaviour (NVDA/JAWS/VoiceOver, FA and EN) for the
  chart label, summary toggle and inspection announcements.
- Keyboard-only completion of range change, legend toggle and
  point inspection; focus visibility on nodes/cables in both
  themes.
- Touch scrubbing and tooltip flip at 375px; graph pan/zoom and
  cable tap targets on a real device.
- Series-stroke contrast measured on rendered pixels (glow and
  gradients included), forced-colors rendering of dash/state
  encoding, and 200% zoom reflow of axis labels.
- Persian axis/tooltip rendering with real data (joining, bidi
  order of value + unit) in FA screenshots.

Until QA runs these, the honest status is: source-measured
contract, rendered behaviour unverified.

## 11. Gaps

- No `--chart-grid` / `--chart-axis` tokens yet; §2.1 requires
  defining them in `tokens.css` (Frontend #1) rather than
  per-chart alpha literals.
- No data-summary component exists; §6 specifies it, #107's
  inventory has no such component to reuse.
- The mini connection chart (`#agtConnChart`, `index.html:1648`)
  shares the mtr renderer family but has no legend, axis or
  label contract of its own; it adopts §3/§6 or is declared
  decorative beside its counts.
- Benchmark has no chart surface today; §8 fixes the contract
  before one is built, it does not describe existing code.

## 12. Acceptance

- Acceptance: grep of chart/graph code finds no hex or `rgba(`
  literal outside flag artwork and token definitions.
- Acceptance: every informative chart/graph has `role="img"`, a
  translated label with headline result, and a reachable text
  summary; decorative visuals are `aria-hidden` with no `title`.
- Acceptance: tooltip values are reachable by keyboard and touch
  with live-region announcement, in FA and EN, at 1440 and 375.
- Acceptance: empty, pending, error, stale and single-point
  states are visually distinct with #77 copy and reserved height.
- Acceptance: axis labels follow §3 per range, 12px tabular,
  localised, no overlap or rotation at 375px.
- Acceptance: state and series are never colour-only (dash, label
  or position second channel) in dark, light and forced-colors.
- Acceptance: screenshot set (§9 step 7) passes UI/UX review
  before any surface is called conformant.
