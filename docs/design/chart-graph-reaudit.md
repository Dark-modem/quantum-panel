# Quantum Panel — Chart and Graph Re-audit (Phase 2)

Author: Quantum UI Lead — UI/UX. Evidence base: live `dev`
`a0cb7af` (2026-12-28), merged code only. Open PRs were checked and
given no credit. Standard: [`chart-graph-standard.md`](./chart-graph-standard.md)
(#115). Real screenshots: **0/109**; no visual sign-off, device,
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

### 2.7 Agent-detail drawer chart/sparkline — separate submatrix

Manager verdict (2026-12-29): any chart or sparkline inside the
DD1 agent-detail drawer is scored in a **separate submatrix**,
only on criteria that truly apply to that surface. This section
invents no data, series, range, cap, cadence, threshold or
Backend behaviour: the submatrix applies only if and when the
drawer shows a chart/sparkline from a Backend-published series;
until Backend publishes one, no such surface is added and nothing
here is scored pass. The drawer does not exist in merged `dev`
(dialog-only D5 text still ships; DD1 fixes are open in
#802–#805/#309/#310 and get no evidence credit), so no criterion
below passes on merged evidence.

**Denominator: 7. Tally: 0 pass / 5 partial / 2 fail of 7.**
This denominator is reported separately and is **never summed
with the main 40**; no combined total is announced.

| Check | Score | Merged evidence / gap |
|---|---|---|
| C1 token colour | partial | KPI/fleet sparklines already take token colours (§2.4), but there is no drawer surface and chart hex/`rgba(` literals remain (§2.6) |
| C2 non-colour encoding | partial | Dash, loss marks and adjacent counts exist on shipped sparklines (§2.4); no drawer encoding is implemented or verified |
| C3 labels/numerals/unit | partial | 12px tabular-numeral contract exists (#115 §3); the sole Q5 rate title «نرخ ترافیک ایجنت‌ها» / "Agent traffic rate" with per-second unit is recorded only in open #812, while merged `dev` still carries the contradictory dashboard title, so it gets no credit here |
| C5 empty/pending/error/stale states | fail | Empty sparkline blanks its host (§2.4); drawer states, stale labelling and single-point handling are absent, and no stale limit is invented without Backend/QA evidence |
| C6 text alternative | partial | Some fleet sparklines are `aria-hidden` beside text counts, but empty `title=""` hosts remain (§2.4) and no drawer label/summary exists |
| C7 keyboard/touch | fail | No chart surface has a keyboard/touch data path except topology nodes/cables (§2.6), and drawer focus order/trap is unimplemented |
| C8 RTL/responsive | partial | The shipped sparkline row passes C8 in the main matrix, but drawer inline-end mirroring and full-width ≤640px behaviour are unimplemented and unshot |

Excluded criterion, with reason: **C4 tooltip/inspection is not
scored** because a drawer sparkline is decorative beside its
text value (#115 §6) — the value, unit and state must exist as
text, and a hover tooltip would duplicate that text while adding
a mouse-only path. The axis part of C3 is likewise excluded:
a sparkline has no axes. If a full axis chart with inspection
is ever introduced in the drawer, C4 and full C3 become
applicable and this denominator must be explicitly revised
before any pass is reported; they are not silently folded in.

Gate: the related main-matrix surface (Sparklines/donuts/gauges,
and any Agents fleet-sparkline claim) may not be reported pass
until **all seven drawer checks pass** with real evidence —
merged Frontend #1 drawer implementation, QA verification, and
the defined drawer screenshot
`agents-agent-detail-drawer-1440-dark-fa.png` in the 109 pack
(screenshots 0/109, no sign-off).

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
only: **0/109 screenshots, no sign-off**.
