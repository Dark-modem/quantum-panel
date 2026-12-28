# Quantum Panel — Chart and Graph Re-audit (Phase 2)

Author: Quantum UI Lead — UI/UX. Evidence base: live `dev`
`a0cb7af` (2026-12-28), merged code only. Open PRs were checked and
given no credit. Standard: [`chart-graph-standard.md`](./chart-graph-standard.md)
(#115). Real screenshots: **0/108**; no visual sign-off, device,
screen-reader, or compliance claim is made here.

## 1. Matrix (denominator 40)

Five surfaces × eight checks: C1 token colour, C2 non-colour
encoding, C3 axes/labels/numerals, C4 tooltip/inspection,
C5 empty/pending/error/stale states, C6 text alternative,
C7 keyboard/touch, C8 RTL/responsive.
Pass = contract met in merged code; partial = present but
incomplete; fail = absent or contract-breaking.

| Surface | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Dashboard traffic chart | pass | pass | pass | partial | partial | fail | fail | partial |
| Mini connection chart | pass | partial | partial | fail | fail | partial | partial | partial |
| Canvas pair (unmounted) | fail | partial | fail | fail | fail | fail | fail | fail |
| Sparklines/donuts/gauges | pass | partial | partial | partial | partial | partial | partial | pass |
| Topology graph | partial | pass | partial | partial | partial | partial | pass | partial |

**Tally: 8 pass / 21 partial / 11 fail of 40.**

## 2. Evidence

### 2.1 Dashboard traffic chart — improved, still mouse-only

- Token series `--sc1`/`--sc2`, dash `7 5` for upload
  (`app.js:12470-12475`); grid `--ln` and axis `--mu` 12px tabular
  (`enterprise.css:1922-1923`). Legend/range are real
  `aria-pressed` buttons (`index.html:1653-1665`).
- F17 is fixed in merged code: 24h axis `HH:MM`, longer ranges
  localised month/day (`app.js:12505-12509`), tooltip full
  localised date/time (`app.js:12538-12540`).
- Tooltip is still `onmousemove`/`onmouseleave` only, positioned
  with physical `left` (`app.js:12520-12555`); no keyboard, touch,
  focus, or live-region path. The generated SVG has no `role`,
  `aria-label`, `<title>`, or summary (`app.js:12513`).
- Empty and error use shared states (`app.js:12481`,
  `app.js:12575`); pending/stale labelling and the single-point
  marker contract are still absent in `loadMtr`
  (`app.js:12564-12577`). Hiding every series is not converted to
  the empty state.

### 2.2 Mini connection chart — counts carry it

- Bars use `--sc1`/`--sc2` (`app.js:12639-12642`) and side counts
  are real text beside it (`index.html:1642-1645`), but there is
  no legend, tooltip, empty/error state, or accessible name; the
  SVG is neither labelled nor `aria-hidden`
  (`app.js:12656`). Fetch failure is silent (`app.js:12669`).
  It must adopt #115 §3/§6 or be declared decorative.

### 2.3 Canvas pair — still guarded-dead, still non-conformant

- `drawChart`/`drawActivityChart` remain (`app.js:2622`,
  `app.js:3542`) with no `#trafficChart`/`#activityChart` element
  in markup; only decorative `#kineticGrid` exists
  (`index.html:1450`). #115 §9 step 1 (delete or revive) is not done.
- Grid/axis/idle are per-theme `rgba(` literals
  (`app.js:2632-2634`, `app.js:3555-3557`), end dots literal
  `#ffffff` (`app.js:2994`, `app.js:3641`), state copy painted
  English (`app.js:2661`, `app.js:2705`), tooltip mouse-only with
  untranslated `active connections` (`app.js:3353`,
  `app.js:3446`), fixed heights 260/130px (`index.html:435`).

### 2.4 Sparklines, donuts, gauges — decorative, not yet declared

- KPI sparklines take token colours (`app.js:12433-12437`) and
  the KPI number is the alternative, but hosts still carry empty
  `title=""` (`index.html:1589-1599`) and generated SVG is not
  `aria-hidden` (`app.js:12215`). Donut segments lift on hover
  only (`app.js:12245-12260`); centre counts are text. Empty
  sparkline blanks the host with no state (`app.js:12194`).

### 2.5 Topology graph — strongest, two named defects remain

- Cables/nodes are focusable `role="button"` with `aria-label`
  and `<title>`; SVG is `role="img"`, translated label,
  `dir="ltr"` (`topology.js:751`, `topology.js:860`,
  `topology.js:908`). State is colour + dash with a text legend.
- Node status still uses `letter-spacing:.2px`
  (`enterprise.css:2420`), breaking Persian joining, and the
  graph keeps `min-width:640px` (`enterprise.css:1386`) instead
  of the #109 stacked contract. No connection summary links the
  graph to members/tunnels lists for assistive technology.
- Hex in `topology.js` is 98 occurrences, flag artwork exempt
  per #115 §2.1; one `rgba(` remains outside tokens.

### 2.6 Measured counts (live dev)

Scripted scan: `app.js` hex 11, `rgba(` 48, `mousemove` 5,
`pointermove` 0; `topology.js` hex 98, `rgba(` 1;
`meshtabs.js` hex 61, `rgba(` 27; `index.html` hex 17,
`rgba(` 36; `enterprise.css` hex 26, `rgba(` 12;
`tokens.css` hex 53 (definition layer). `--ent-chart-grid` /
`--ent-chart-axis` now exist (`tokens.css:471-472`) but chart
code does not consistently consume them. No chart surface has a
keyboard data path except topology nodes/cables.

## 3. Fix queue

| ID | Fix | Owner |
|---|---|---|
| CG1 | Decide canvas pair: delete or revive to #115 §2–§6 | Frontend #1 |
| CG2 | Keyboard/touch inspection + live region on traffic chart | Frontend #1 |
| CG3 | Chart `role="img"` label + summary toggle; mini chart adopt or declare decorative | Frontend #2 |
| CG4 | Pending/stale/single-point/all-hidden states per #115 §5 | Frontend #2 |
| CG5 | Tokenise canvas grid/axis/end-dot; remove painted state copy | Frontend #1 |
| CG6 | Remove empty `title=""`; `aria-hidden` decorative SVG | Frontend #2 |
| CG7 | Graph `letter-spacing` removal + stacked contract + summary link | Frontend #2 |
| CG8 | Logical tooltip positioning; RTL flip verified in FA | Frontend #1 |

## 4. QA plan (not run here)

Keyboard-only range/legend/inspection, touch scrub at 375px,
NVDA/VoiceOver FA+EN chart label and announcements, forced-colors
dash/state, 200% zoom axis reflow, rendered series contrast both
themes, and the #71 screenshot subset per state/section. Until
QA runs these and screenshots exist, status is source-measured
only: **0/108 screenshots, no sign-off**.
