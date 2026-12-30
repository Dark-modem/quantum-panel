# Quantum Panel — Data Visualization Accessibility Specification (Phase 2)

Author: Quantum UI Lead — UI/UX. Evidence base: live `dev`
`4c782e9` (2026-12-28), merged code only; open PRs were given no
credit. This specification extends
[`chart-graph-standard.md`](./chart-graph-standard.md),
[`accessibility-standard.md`](./accessibility-standard.md),
[`table-standard.md`](./table-standard.md), and
[`motion-standard.md`](./motion-standard.md); where they conflict,
the topic standard named in each section governs presentation and
this document governs the data-visualization alternative.
Real screenshots: **0/109** (94 shootable / 15 blocked / 0 taken;
the defined agent detail drawer shot
`agents-agent-detail-drawer-1440-dark-fa.png` is blocked until
Frontend #1 implements that surface and is counted once inside
the 109). Naming (manager verdict 2026-12-29): the mobile
navigation surface is always the **nav drawer** and the DD1
surface is always the **agent detail drawer**; bare "drawer" is
not used where the two could be confused. No screen-reader, device, forced-colors,
or compliance claim is made here; every status below is
source-measured until QA evidence exists.

## 1. Current matrix (denominator 48)

Six surfaces × eight checks: V1 accessible name and summary,
V2 data-table alternative, V3 non-colour encoding, V4 keyboard
inspection, V5 touch inspection, V6 forced-colors, V7 reduced
motion, V8 states and RTL. Pass = contract met in merged code;
partial = present but incomplete; fail = absent or
contract-breaking.

| Surface | V1 | V2 | V3 | V4 | V5 | V6 | V7 | V8 |
|---|---|---|---|---|---|---|---|---|
| Dashboard traffic chart | fail | fail | pass | fail | fail | fail | partial | partial |
| Tunnels traffic chart | partial | fail | partial | fail | fail | fail | partial | partial |
| Mini connection chart | partial | partial | partial | partial | fail | fail | partial | fail |
| Sparklines, donuts, gauges | partial | partial | partial | partial | partial | fail | partial | partial |
| Topology graph | pass | partial | pass | pass | partial | fail | partial | partial |
| Data tables as alternative | fail | pass | partial | partial | partial | fail | pass | partial |

**Tally: 6 pass / 26 partial / 16 fail of 48.**

Evidence, live `dev` `4c782e9`:

- Dashboard inspection is `host.onmousemove` only
  (`app.js:12520`); the generated chart carries no summary or
  data-table toggle. The unmounted canvas pair remains
  (`app.js:2622`, `app.js:3542`) with mouse-only listeners
  (`app.js:3353`, `app.js:3415`); the only canvas element is the
  decorative, correctly hidden `#kineticGrid`
  (`index.html:1450`).
- The tunnels chart SVG has `role="img"` but no accessible name
  (`meshtabs.js:1567`) and a `mousemove`-only tooltip
  (`meshtabs.js:1802`). Its caption and legend are real text, so
  V1/V3 are partial, not fail.
- Topology is the strongest surface: labelled `role="img"` graph
  (`topology.js:908`), focusable nodes/cables, colour plus dash
  plus text legend; but no summary links the graph to the
  members/tunnels lists, and `min-width:640px`
  (`enterprise.css:1386`) still breaks the stacked contract.
- Scripted scan of the eight panel files: `forced-colors`
  occurs **0** times; `prefers-reduced-motion` occurs in
  `enterprise.css` (15), `index.html` (6), `app.js` (2),
  `base.css` (1), and `meshtabs.js` (1), including stopping the
  topology dash animation (`enterprise.css:185`) — hence V6
  fail everywhere and V7 partial, never pass, for charts whose
  own transitions are not yet audited under the preference.
- Tables: 20 `<table` occurrences across `index.html`,
  `meshtabs.js`, and `app.js`; `<caption` occurs **0** times and
  `scope="col"` appears on one header row only
  (`index.html:1717`). A table cannot serve as the accessible
  alternative while it has no caption and unscoped headers.

### 1.1 Agent detail drawer text-equivalent submatrix (manager verdict 2026-12-29)

The chart/sparkline text equivalent inside the agent detail
drawer is scored separately from the main matrix, with only the
truly applicable checks. Denominator **6**, tally **0 pass /
3 partial / 3 fail of 6**; it is **never summed** with the main
**48** or the DV1–DV10 queue, and no combined total is announced.

| Check | Criterion | Status | Evidence / gate |
|---|---|---|---|
| V1 | Accessible name and series summary (§2.1–§2.2), incl. live announcement of value change | fail | No agent detail drawer on merged `dev`; no name, summary or live region exists for its series |
| V2 | Data-table alternative if a full chart enters the drawer (§3) | fail | No drawer table alternative; a decorative sparkline beside its real textual value needs no table (§2.3), but that value must stay real text |
| V3 | Non-colour encoding (§4) | partial | Dash/shape plus text patterns exist on other surfaces; nothing is measured inside the drawer |
| V6 | Forced-colors (§6) | fail | `forced-colors` occurs 0 times in the panel files |
| V7 | Reduced motion (§7) | partial | `prefers-reduced-motion` coverage exists elsewhere; drawer transitions are unmeasured |
| V8 | States and RTL (§8), text only from the SC9 single registry | partial | Approved copy exists but is unwired (0/69); stale word is «کهنه» only |

Excluded with reason, no filler score: V4 keyboard inspection
and V5 touch inspection. A sparkline beside its textual value
is decorative (§2.3); an inspection tooltip would create a
duplicate mouse/touch-only path to a value already in text,
which is why the chart/graph drawer submatrix (#256 §2.7) also
excluded tooltip/inspection. If a full axis chart enters the
agent detail drawer, V4/V5 become applicable and the
denominator is explicitly reviewed before any pass.

Overlap is explicit and nothing is recounted: #256 §2.7
(denominator 7) scores chart/sparkline presentation in the
agent detail drawer, and the accessibility drawer submatrix
(#270 §4.1) excluded its X7 chart/graph text-equivalent check
referring to that surface; the text equivalent itself is scored
here, once, in this submatrix — not in #256 and not in #270.
The three denominators (48, 7, 6) measure overlapping evidence
on the same surface and are never summed. No data, series,
range, cap or Backend behaviour is invented; a summary is
computed only from the same Backend-published payload that drew
the chart, and the submatrix applies only to such a series.
The sparklines/donuts/gauges row and the Agents surface may not
pass until all six checks pass with merged Frontend #1
implementation, QA verification with real AT evidence (NVDA/
JAWS and VoiceOver, FA and EN), and the real defined agent
detail drawer screenshot (0/109, no sign-off). Fixes ride
DV1–DV10; no new queue denominator is created. Both P0s
(`entConfirm` danger focus, shadowed `setBtnLoading`) stay open
until merged execution plus QA evidence; text, an open PR or
green CI closes nothing here.

## 2. Accessible name, summary, and alternative text

1. Every informative chart or graph is one `role="img"` (SVG) or
   labelled figure (canvas) whose accessible name states, in the
   active language: what is plotted, the series, the time range,
   and the unit — for example the traffic-rate title plus
   per-second unit decided for the dashboard. A name that only
   repeats the card title is a fail.
2. A one-sentence summary follows the name via
   `aria-describedby`: direction of change, minimum, maximum,
   latest value, and any gap or stale period, computed from the
   same payload that drew the chart. No summary value may be
   invented, rounded differently from the tooltip, or carried
   over from a previous payload.
3. Decorative visualisation (sparklines beside their KPI number,
   the login grid) is `aria-hidden="true"` with no empty
   `title=""`; the adjacent number or text is the alternative
   and must remain real text, never painted into canvas/SVG.
4. State copy inside a visualisation follows the SC9 single
   copy registry (manager verdict 2026-12-29): the approved
   **69 `state.*` keys** (62 + 7 shared; implementation 0/69
   wired) and exact FA/EN text are the only source; `badge.*`
   (15 keys) and `form.*` (16 keys) are separate namespaces in
   that same registry, outside the 69 count. No parallel key,
   synonym, or new hardcoded string, and no English state text
   painted on canvas.
5. Latin technical values inside Persian summaries sit in
   `<bdi dir="ltr">`; numbers use tabular figures and the
   locale rules already decided (FA Jalali, EN Gregorian,
   explicit locale). The graph itself stays `dir="ltr"`; its
   name, summary, legend, and table follow page direction.

## 3. Data-table alternative

1. Every informative chart ships a toggle, a real button with
   `aria-expanded`, switching between chart and a data table of
   the same buckets; the choice persists per surface, not
   globally. The table is not a screenshot, canvas, or
   `role="grid"` imitation.
2. The table has a `<caption>` naming series, range, and unit;
   every header cell carries `scope="col"` (and `scope="row"`
   for bucket timestamps); values are text with units in the
   header, never colour-only cells.
3. Bucket count matches the chart exactly, including empty
   buckets shown as the approved no-data state text — never
   zero, never omitted, never interpolated. Single-point and
   all-series-hidden states render the same states in both
   views.
4. The topology alternative is the members/tunnels list pair,
   linked from the graph by a summary sentence naming node,
   cable, up/down, and disabled counts from the same payload;
   activating a node or cable by keyboard moves focus to the
   matching list row and back.
5. Benchmark and other result tables are themselves the
   alternative: caption, scoped headers, status as text plus
   shape, and the stacked layout at or below 640px; hiding a
   data column at small widths is forbidden.

## 4. Non-colour encoding and contrast

Series differ by dash pattern and marker shape as well as token
colour (upload already dashes `7 5`); status differs by text and
shape as well as colour; legend swatches reproduce the dash or
shape, not a plain colour chip. Series, axis, and grid colours
come only from tokens (`--sc1`/`--sc2`, `--ent-chart-grid`,
`--ent-chart-axis`); literal hex/`rgba(` in chart code is a
defect. Text pairs meet 4.5:1 and graphical objects 3:1 against
adjacent colours in both themes, measured on rendered output by
QA, not asserted from token values alone.

## 5. Keyboard and touch inspection

1. The chart inspection point is reachable by keyboard: one tab
   stop per chart, arrow keys move bucket by bucket (mirrored in
   RTL), Home/End jump to first/last, Escape clears. Focus is
   visible on the inspection marker, not only on the container.
2. The inspected bucket is announced through a polite live
   region with the same text as the tooltip — timestamp, each
   visible series value with unit — throttled so arrowing does
   not queue stale announcements. Range and legend controls stay
   real `aria-pressed` buttons.
3. Touch inspection is scrub with the same nearest-bucket rule
   as mouse, without trapping page scroll: horizontal scrub on
   the chart, vertical scroll passes through. Tap targets for
   legend/range meet the 32px minimum already decided.
4. Tooltip position uses logical properties and flips at the
   inline-end edge in FA; physical `left` positioning is a
   defect. The tooltip never contains the only copy of a value:
   everything in it is in the summary, live region, or table.

## 6. Forced colors

`forced-colors` support is currently absent (0 occurrences) and
is required, not optional: under
`@media (forced-colors: active)`, series use
`CanvasText`/`Highlight`/`LinkText` system colours with dash and
shape differences preserved, `forced-color-adjust: none` is
forbidden on data marks, focus indicators use `Highlight`, and
donut/gauge segments gain borders so adjacent segments remain
separable. Canvas rendering reads the same system colours via
`getComputedStyle` instead of literal fills. QA verifies in
Windows High Contrast themes; until then V6 stays fail.

## 7. Reduced motion

Under `prefers-reduced-motion: reduce`: no animated line drawing,
dash marching, pulse, or donut lift; value changes update
instantly; the inspection marker does not transition between
buckets. Existing partial coverage (topology dash stops at
`enterprise.css:185`) is the floor, not the contract. Motion
tokens from the motion standard govern any remaining transition;
no chart invents its own duration.

## 8. States

Loading, empty, error, pending, and stale follow the five-state
taxonomy and approved copy in both chart and table views: a
failed fetch is never silent and never drawn as zero; stale data
keeps its last-success timestamp and stale styling, with the
limit set only from Backend/QA evidence, never invented here;
pending shows the skeleton shell at chart height so layout does
not shift. Hiding every series converts to the empty state.

## 9. Fix queue and owners

| ID | Fix | Owner |
|---|---|---|
| DV1 | Dashboard chart name, summary, data-table toggle (§2–§3) | Frontend #1 |
| DV2 | Keyboard/touch inspection + live region, dashboard and tunnels (§5) | Frontend #1 |
| DV3 | Tunnels chart accessible name and table alternative (§2–§3) | Frontend #2 |
| DV4 | Mini chart: adopt §2–§3 or declare decorative (§2.3) | Frontend #2 |
| DV5 | Decorative SVG `aria-hidden`, remove empty `title=""` (§2.3) | Frontend #2 |
| DV6 | Topology summary link to lists, stacked contract (§3.4) | Frontend #2 |
| DV7 | Captions and scoped headers on all data tables (§3.5) | Frontend #1 |
| DV8 | Forced-colors layer for charts, graph, donuts (§6) | Frontend #1 |
| DV9 | Reduced-motion completion for chart transitions (§7) | Frontend #1 |
| DV10 | Canvas pair delete-or-revive decision executed (§1) | Frontend #1 |

UI/UX owns this specification, summary wording, and visual
acceptance; Backend owns payload timestamps and any stale-limit
evidence; QA owns execution evidence. No item closes on code
reading alone.

## 10. QA acceptance (not run here)

Per surface, in FA and EN, both themes: keyboard-only inspection
with live-region transcript (NVDA and VoiceOver), touch scrub at
375px, forced-colors rendering, reduced-motion rendering, 200%
zoom axis reflow, chart/table value parity on a seeded payload
including empty buckets, and the screenshot subset for each
state. Denominators stay explicit and are never summed: this matrix
48, the agent detail drawer text-equivalent submatrix 6
(§1.1), the DV1–DV10 queue, and screenshots **109** (94
shootable / 15 blocked / **0 taken**, the defined agent detail
drawer shot counted once inside the 109). No sign-off or
compliance statement until QA evidence, real AT runs and
screenshots exist.
