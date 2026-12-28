# Chart axis process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (axis anatomy, unit and scale
presentation, tick labelling, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a chart axis — the value scale, its gridlines and unit, and the
time or category ticks under it — is chosen, labelled, kept
stable while data refreshes, and read in FA/RTL and EN/LTR,
both themes, forced-colors, narrow width, and zoom. It changes
no chart behaviour, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[chart and graph](chart-graph-standard.md),
[dashboard spec](dashboard-spec.md),
[tunnels spec](tunnels-design-spec.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[status and badge](status-badge-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Axis anatomy, unit/scale presentation, tick labels, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Chart component, pilot, scale engine, inspection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Measured quantity, unit truth, range and bucket meaning | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what a
series measures, in which unit, over which bucket and range,
and whether a missing bucket is unknown or a measured zero;
UI/UX states how the axis presents that truth. Neither may
invent the other's half: no axis is drawn for a quantity
Backend does not publish, no threshold, limit, or stale age is
drawn on an axis without Backend/QA evidence, and a published
value is never rescaled into a different unit meaning to make
the picture tidy. A design token is never a credential token;
server and credential-token matters stay with DevOps.

## 2. Chart axes on merged `dev` today

At least five axis dialects ship, each with its own ceiling
rule, gridline count, and label formatter, and no shared axis
component joins them.

The dashboard traffic chart is the strongest. Axis labels
share the unit of the top gridline — `0.5 MB/s`, not
`512 KB/s` — with at most one decimal (`fmtAxis`,
`app.js:2578-2584`), the ceiling is a nice value from a
declared ladder in the printed 1024-based unit so four
gridlines read `20 / 15 / 10 / 5 MB/s` (`app.js:2709-2720`),
and the ceiling is sticky across polls: it rises at once,
falls one rung per draw, and rescales immediately only when a
spike has left the range (`app.js:2725-2749`). Five gridlines
carry labels (`app.js:2890-2894`) and two to six time ticks
are fitted to the plot width (`app.js:2874-2903`). But the
tick clock is local and unnamed: `fmtTick` prints browser
hours or an English month abbreviation (`Jan`…`Dec`) with no
locale, calendar, or timezone stated, in FA and EN alike, so
the same axis reads a different day boundary on a different
machine and never says which.

The dashboard connection chart beside it is a second dialect:
three gridlines, a ceiling of `ceil(max × 1.25)` with a floor
of 5 and no nice ladder (`app.js:3573`, `3580-3590`), bare
integer labels with no unit word, and its own copy of the
same unnamed-clock `fmtTick` (`app.js:3592-3604`). Two charts
on one screen therefore rescale by different rules, and the
operator cannot tell whether a flatter line means calmer data
or a ceiling that moved.

The mesh traffic chart is a third: four gridlines labelled by
`fmtGB` (`app.js:12487-12493`), a ceiling that is simply the
visible maximum with no headroom or nice step, so the top
gridline is an unround byte count and every poll can redraw
the scale; negative volume is honestly clamped at the axis
(`app.js:12487`), and time ticks use the document language
(`app.js:12500-12505`) — a better clock than the dashboard's,
which only proves the two were never one contract. Its
sibling connection bars are a fourth: three gridlines, raw
maximum with a floor of 2, integer labels (`app.js:12634-12639`),
inside an SVG stretched with `preserveAspectRatio="none"`
(`app.js:12661`), so axis text is drawn at one size and
displayed at another whenever the host is not the drawn size.

The tunnel detail chart has no value axis at all. Three
unlabelled gridlines at the quarter, half, and three-quarter
heights (`meshtabs.js:1557-1560`) divide a plot whose only
scale statement is a caption naming the maximum
(`meshtabs.js:1564`); the operator can see shape but cannot
read any intermediate value, and the SVG is `role="img"` with
no accessible name (`meshtabs.js:1567`), so the scale reaches
assistive technology not at all. Its three time labels do use
the FA/EN locale (`meshtabs.js:1583-1592`), a fifth clock
behaviour. The usage columns are a sixth shape: no axis, no
gridline, columns normalised to the largest bucket with a
minimum 3% height for any non-zero bucket (`app.js:8586-8596`),
so a bucket one thousandth of the maximum still draws a
visible column, and the exact values live only in a `title`
attribute. Axis colour is likewise local: canvas charts mix
their own `rgba` axis and grid colours per theme with a
contrast comment (`app.js:2632-2634`, `3556`), SVG axes take
`--mu` (`enterprise.css:1922`), a third token `--ent-chart-axis`
exists for a chart class (`enterprise.css:195`), and
`forced-colors` appears nowhere in the panel files read, so
every axis colour is unproven in that mode. Inspection that
would recover the exact value behind a tick is pointer-only:
both dashboard tooltips bind `mousemove` and `mouseleave`
(`app.js:3344-3469` region) with no keyboard or touch path,
so the axis is the only scale a keyboard operator gets, and
on the tunnel chart that scale is a single maximum.

## 3. The axis contract

One axis family with named variants — value axis, time axis,
category axis — built once and consumed by every chart in the
six sections. A chart declares its variant, its measured
quantity, and its unit; it does not write its own ceiling
rule, gridline count, or label formatter. A surface that
cannot state its unit does not draw an axis until Backend
publishes the quantity; a decorative sparkline with no axis
is named as such and never sits where a scaled chart is
expected.

The value axis starts at zero for volume, rate, and count
series, and any non-zero baseline is a named variant with the
baseline value printed on the axis itself, never implied.
The ceiling is a nice value from one declared ladder in the
printed unit, with declared headroom, and gridlines divide
the ceiling into equal labelled steps; an unround visible
maximum is never a gridline label. One unit serves the whole
axis — the unit of the top gridline, as the dashboard traffic
chart already does — and the unit word is printed on the axis
or its title, never only in a tooltip. Binary and decimal
units are never mixed on one axis, and the printed label
never claims a decimal unit for a 1024-based scale without
the naming verdict that governs byte units panel-wide; until
that verdict, the axis keeps the existing printed unit and
records the debt rather than silently renaming. Count axes
label integers only; a fractional connection is a formatting
defect. Percent axes state their denominator in the title —
percent of what, published by Backend — and never exceed the
published bound without the overflow being drawn and named.

Scale stability is part of truth. While a chart refreshes,
the ceiling follows one declared rule — rise at once when
data would clip, fall by declared steps, rescale at once
only on a declared condition such as a range change — and
the same rule governs every chart, so two charts on one
screen never disagree about whether the scale moved. A range
change resets the ceiling openly. Animation between ceilings
is presentation only: the printed gridline labels always
match the scale the data is drawn at in that frame, reduced
motion removes the glide without removing the rescale, and no
frame ever draws data against labels from the previous scale.

The time axis names its clock. Ticks state the timezone and
calendar they are drawn in — FA Jalali and EN Gregorian under
the standing dashboard verdict, with the timezone labelled
where the operator reads the axis — and one formatter serves
every chart, so no surface prints an English month in a
Persian panel or a browser-local hour beside a server-local
one. Tick count adapts to plot width by one declared rule
with a minimum label separation; labels are thinned, never
overlapped, rotated into illegibility, or silently dropped
from the middle. The first and last tick state the actual
range drawn, a partial bucket at either end is marked as
partial, and a gap in the series breaks the line and the axis
reading with it: missing is unknown, drawn as a gap with the
state copy naming it, never as a zero the axis then certifies.

Category axes name every category or thin by the same
declared rule with the thinning stated; a column chart states
its normalisation — to the largest bucket, to a published
limit, or to a total — on the chart, and a minimum visible
height for non-zero values is either removed or declared in
the caption, because an undeclared floor is a false value.
Exact values behind any tick, column, or point are reachable
without hover: keyboard inspection moves along the axis with
arrow keys and announces time, series, and value with unit
through a live region, touch inspection pins the same
reading, and an equivalent data table carries the same
buckets, units, and missing states. The axis itself is
programmatically named — chart title, quantity, unit, range,
and ceiling in words — so a canvas or `role="img"` chart
never presents an unnamed scale.

Geometry is honest at the acceptance widths 1440, 1024, 768,
and 375 and at 200% zoom: axis labels keep the 12px floor,
the label gutter is reserved so a wider unit never clips or
shifts the plot, tick thinning responds to real plot width,
and no axis is stretched by a non-uniform scale that redraws
its text at a different size. Time flows in one declared
direction that does not flip with interface direction — the
axis is labelled so the reading direction is unambiguous in
FA/RTL and EN/LTR, value labels sit at the inline-start side
with bidi-isolated numbers and units, and mirroring never
reverses which end of the axis is the past. Axis and gridline
colour comes from the token layer in both themes and every
accent preset, axis text meets 4.5:1 on its surface with a
recorded pair proof, gridlines never carry meaning by colour
alone, and in forced-colors the axis, gridlines, and labels
survive in system colours with the zero line distinguishable
without colour. A threshold or limit line is drawn only from
Backend-published meaning, labelled with its name and value,
and distinguished by dash or label as well as colour; the
interface never invents a warning level to decorate an axis.

## 4. States on the axis

The five states reach the axis honestly. Loading reserves the
final plot geometry and axis gutter with no invented scale.
Empty draws the axis frame with the empty state copy and no
ceiling pretending data exists. Error keeps the last honest
scale only if it is labelled stale with its Backend
timestamp; otherwise the axis clears rather than certifying
old data. Partial data marks the partial range on the time
axis itself. A flat zero series and a missing series look
different and say different things. State text comes from the
single copy system in section 7; an axis label is never a
second wording for a state.

## 5. What this process forbids

- A chart-local ceiling rule, gridline count, or label
  formatter beside the shared axis family.
- An unlabelled gridline set whose only scale statement is a
  maximum in a caption.
- A non-zero baseline, minimum column height, or
  normalisation that is not printed on the chart.
- A time tick with no named timezone and calendar, or an
  English month abbreviation in the Persian interface.
- Missing data drawn as zero, a gap silently bridged, or a
  partial bucket drawn as complete.
- A threshold, limit, or stale age drawn without Backend/QA
  evidence.
- Exact values reachable only by hover or `title`.
- Axis text below the 12px floor, clipped by its gutter, or
  stretched by non-uniform scaling.
- Axis colour mixed locally per chart, or meaning carried by
  gridline colour alone.

## 6. Acceptance evidence

An axis change is accepted on evidence, not on a screenshot
of one calm chart: the same series drawn at two ceilings
proving labels match the drawn scale in every frame; a spike
entering and leaving the range proving the declared rescale
rule; FA and EN axes proving calendar, timezone label, and
reading direction; a missing bucket and a partial bucket
proving gap and partial marking against a measured zero;
keyboard and touch inspection reading the same values the
axis implies, with the data table matching bucket for bucket;
both themes, every accent preset, and forced-colors with the
recorded contrast pairs; and the acceptance widths and 200%
zoom with no clipped label and no stretched text. Green CI
alone is not acceptance, and no tally moves without merged
evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Axis titles, unit words, empty and stale labels, and inspection
  announcements are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A chart inside that drawer keeps this axis
  contract at drawer width; until the drawer lands, the page
  drill-in is recorded debt, and this document claims no drawer
  exists. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A chart whose
  loading state nobody can announce, or whose action confirms
  through the shared confirmation, inherits both wounds and is
  not accepted while they stand.
- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting),
  and D10 (fixed 7d/30d traffic ranges where they apply) stand.
  No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no stale age, warning level, or limit line is
  drawn on any axis from presentation judgement.

## 8. Denominators — kept separate, never summed

| Denominator | Current merged-evidence tally |
| --- | --- |
| Visual criteria, 59 | 7 pass / 41 partial / 11 fail |
| Screenshots, 108 | 0 taken; 94 shootable / 14 blocked |
| Frontend pilot, 48 | 0 pass |
| Keyboard/focus, 48 | 11 pass / 32 partial / 5 fail |
| RTL/theme, 48 | 12 pass / 35 partial / 1 fail |
| Accessibility audit, 48 | 0 pass / 43 partial / 5 fail |
| Fix queue 1, 28 | 2 closed / 14 partial / 12 open |
| SC9 copy keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into
one chart-axis score. An axis change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one axis family with named variants,
C3 unit and ceiling truth, one scale rule,
C4 named clock, calendar, and reading direction,
C5 inspection parity without hover, equivalent table,
C6 geometry at narrow width and zoom, label floor kept,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; the one-family, unit-and-ceiling,
named-clock, inspection-parity, and geometry checks are
partial because at least five axis dialects ship with separate
ceiling rules — a nice ladder with sticky rescale on dashboard
traffic, `ceil(max × 1.25)` on dashboard connections, the raw
visible maximum on mesh traffic and connection bars, no value
axis at all on the tunnel chart beyond a maximum caption, and
undeclared normalisation with a minimum column height on usage
columns — time ticks run on at least three clock behaviours
including an unnamed browser-local clock with English months,
exact values sit behind pointer-only tooltips and `title`,
axis colour is mixed locally per chart beside two token
dialects, and one SVG axis is stretched non-uniformly, while
real strengths exist locally: one unit for the whole dashboard
traffic axis, honest clamping of negative volume, locale-aware
tunnel and mesh time labels, and tick counts fitted to plot
width, and `forced-colors` is absent panel-wide, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CAX1 | Manager verdict adopting this chart axis process | Manager, UI/UX |
| CAX2 | One axis family: variants, ceiling ladder, gridline rule | Frontend #1, QA |
| CAX3 | Unit truth per series; percent denominator published | Backend, Frontend #1 |
| CAX4 | One scale-stability rule across refreshing charts | Frontend #1, QA |
| CAX5 | Named clock: timezone, FA Jalali / EN Gregorian ticks | Frontend #2, UI/UX |
| CAX6 | Tunnel chart gains a labelled value axis and named scale | Frontend #2, QA |
| CAX7 | Keyboard/touch inspection and equivalent data table | Frontend #1, QA |
| CAX8 | Axis colour from tokens; forced-colors survival | Frontend #1, UI/UX |
| CAX9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CAX10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next chart, axis, or scale change so
unit, ceiling, and clock semantics apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
