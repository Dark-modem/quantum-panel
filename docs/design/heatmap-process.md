# Heatmap process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (heatmap anatomy, colour-scale
and cell presentation, equivalent-table text, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a heatmap — a grid of cells whose fill intensity encodes a
measured value across two named dimensions — states its scale,
bins, and missing cells, and how it is read in FA/RTL and
EN/LTR, both themes, forced-colors, narrow width, and zoom. It
changes no chart behaviour, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[chart and graph](chart-graph-standard.md),
[table standard](table-standard.md),
[dashboard spec](dashboard-spec.md),
[topologies spec](topologies-design-spec.md),
[tunnels spec](tunnels-design-spec.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[status and badge](status-badge-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Heatmap anatomy, scale/cell presentation, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Heatmap component, pilot, scale rendering | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Measured quantity, dimensions, bin and missing meaning | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what each
cell measures, what the two dimensions are, how values bin, and
whether an absent cell is unknown, not yet collected, or a
measured zero; UI/UX states how fill presents that truth.
Neither may invent the other's half: no heatmap is drawn for a
quantity Backend does not publish, no bin edge or warning level
is implied that the data does not carry, and a missing cell is
never filled as a value to make the grid look complete. A
design token is never a credential token; server and
credential-token matters stay with DevOps.

## 2. Heatmaps on merged `dev` today

No heatmap ships. The word `heatmap` appears nowhere in the ten
panel files read, and no cell grid encodes value by fill
intensity. What ships instead is intensity and level colour
scattered across unrelated surfaces, each with its own scale
rule, threshold set, and missing behaviour, and no shared
component joins them — so the first real heatmap would inherit
whichever local dialect its author copied unless this contract
is decided first.

The nearest relative is the usage column chart. Columns are
normalised to the largest bucket in view with a 3% minimum
height for any non-zero bucket (`app.js:8586-8596`), so the
same traffic draws tall in a quiet window and short in a busy
one, a tiny bucket and a merely small one share a floor, and
the exact received and sent values live only in a hover `title`
while the whole chart is one `role="img"` named only "Traffic
over time". Nothing on the surface states the normalisation,
the floor, or the bucket rule, and no equivalent table carries
the same numbers for keyboard, touch, or assistive technology.

Level colour is thresholded locally everywhere it appears, and
the thresholds disagree. Dashboard ring gauges turn warn at
75% and err at 90% in presentation code (`app.js:3463-3476`);
the fleet resource meter turns warn at 70% and err at 90% with
a 2% fill floor that paints a missing or zero value as a small
bar (`mesh.js:647-667`); the tunnel limit meter is the honest
exception in structure — `aria-hidden` beside complete text —
but warns at 95% of rate and 90% of volume and errs at 100%
(`app.js:8700-8706`). The same 72% is therefore calm on one
surface and warning on another, no surface prints its levels
beside the fill, and none of these numbers is published by
Backend as the meaning of the quantity; they are presentation
judgement wearing signal colour.

Missing, zero, and unknown are not kept apart by fill. The
ring gauge honestly prints a dash for a missing value but
draws the ring at zero; the fleet meter's floor makes zero and
missing indistinguishable from a small measured value; the
usage chart draws a zero bucket at zero height beside floored
neighbours with no mark saying which emptiness is measured.
Colour is also assigned by identity in places — a metric or
series keeps its hue whatever its level — so hue alone cannot
be read as intensity anywhere in the panel today.
`forced-colors` appears nowhere in the ten panel files read, so
every fill, tint, and level colour is unproven in that mode,
and exact values behind any coloured cell, column, or meter
are unreachable by keyboard or touch.

## 3. The heatmap contract

One heatmap family with named variants — sequential intensity
for one quantity, and diverging only where Backend publishes a
meaningful midpoint — built once and consumed by every section.
A heatmap declares its measured quantity, unit, row dimension,
column dimension, window, and bucket; it does not write its own
scale rule, bin edges, or legend. A grid that cannot state its
scale is decoration, is named as such, and never sits where
intensity is read as evidence.

The scale is stated, never implied. Fill maps to value through
one declared rule: a published fixed range where the quantity
is bounded, or a declared data range whose minimum and maximum
are printed in the legend beside the grid. Two heatmaps a
reader is invited to compare share one scale, and an autoscaled
grid never borrows the authority of a fixed one. Bins, when
used, have printed edges in the quantity's unit, equal meaning
per step, and a stated rule for a value on an edge; continuous
fill states its endpoints the same way. Normalisation to the
largest cell in view, a minimum-fill floor, or any rescaling on
refresh is declared on the surface or does not happen, and a
scale change between refreshes is announced, never silent.

Colour is the third cue, never the only one. Intensity steps
are distinguishable without hue — by lightness order that
survives both themes and every accent preset, and by the
printed value or bin label in or beside the cell wherever the
cell is large enough to carry it. Signal colours keep their
status meaning: a cell is ok, warn, or err only where Backend
publishes that level for the quantity, with the level word in
the legend and the equivalent table; presentation code invents
no threshold, and identity colour for a series or metric never
doubles as intensity. The legend is a labelled list tied to its
grid, swatches drawn from the same tokens as the cells, with
range, unit, and missing entry stated in words.

Missing is a state, not a value. An unknown cell, a
not-yet-collected cell, and a measured zero look different and
say different things: unknown carries the state copy pattern
and no intensity, collecting states that collection has begun
and since when, and zero takes the scale's zero step with its
value in the table. No floor fill paints missing or zero as a
small measured value, no neighbour's intensity bleeds into an
empty cell, and a partial grid marks its covered share in text.
A stale grid is labelled stale with its Backend timestamp
under the standing verdicts; no stale age is invented from
presentation judgement.

The equivalent table is part of the component, not an extra.
Every heatmap ships with a table of the same cells — same
rows, same columns, same buckets, same values with unit, same
missing marks — reachable without hover, so keyboard, touch,
and assistive technology read the identical truth the fill
shows. Cell inspection by pointer, keyboard, and touch states
row, column, value, and unit in words; a `title` attribute is
never the only carrier of a cell value, and the grid itself is
named with quantity, dimensions, window, and scale or is
honestly decorative beside the table. Row and column order is
Backend truth, stated in the headers; reordering cells by
intensity to make a prettier gradient is forbidden.

Geometry is honest at the acceptance widths 1440, 1024, 768,
and 375 and at 200% zoom: the host reserves its final geometry
so arrival of data never shifts the page, cells keep a declared
minimum size and the grid scrolls inside its own labelled
region rather than shrinking cells into illegibility or
dropping rows and columns, headers stay visible while the grid
scrolls, and legend and scale text keep the 12px floor and are
never truncated into a bare swatch. Dimension direction is
declared and does not flip silently with interface direction:
which end is earliest, largest, or first is unambiguous in
FA/RTL and EN/LTR, values are bidi-isolated, and mirroring
never reverses what a position means. Refresh updates cells
without redrawing history at a new silent scale, and reduced
motion removes any fill transition without removing the data.
In forced-colors the grid survives in system colours with
intensity steps, missing marks, and the table still
distinguishable; a heatmap that reads only as coloured squares
there has failed, not degraded.

## 4. States on the heatmap

The five states reach the heatmap honestly. Loading reserves
the final grid geometry with no invented intensity. Empty and
not-yet-collected draw no filled cells and carry the empty or
collecting copy with the window and dimensions named. Error
keeps the last honest grid only if it is labelled stale with
its Backend timestamp; otherwise the host clears rather than
certifying old cells. Partial coverage fills only measured
cells, marks the rest missing, and states the covered share in
text. State text comes from the single copy system in section
7; a heatmap legend is never a second wording for a state.

## 5. What this process forbids

- A section-local scale rule, bin set, or legend beside the
  shared heatmap family.
- Missing, unknown, or not-yet-collected cells filled as zero,
  as a floor step, or with a neighbour's intensity.
- Normalisation to the largest cell, a minimum-fill floor, or
  rescaling on refresh without the rule printed on the surface.
- Warn or err levels, bin edges, or a diverging midpoint
  invented in presentation code without Backend meaning.
- Cell value, scale, or dimension carried only by `title`,
  hover, or colour.
- Identity colour for a metric or series doubling as intensity,
  or signal colour used as a decorative gradient.
- Cells reordered by intensity, or rows and columns dropped at
  narrow width instead of scrolling in a labelled region.
- A stale grid presented as current, or a stale age invented
  without Backend/QA evidence.

## 6. Acceptance evidence

A heatmap change is accepted on evidence, not on one calm grid:
the same data at fixed and declared data range proving the
printed scale matches the drawn fill; a missing cell, a
collecting window, a measured zero, and a partial grid proving
four different drawings and four different texts; bin-edge
values proving the stated edge rule; the equivalent table
proving cell-for-cell parity with the fill, including missing
marks; keyboard and touch inspection proving row, column,
value, and unit without hover; FA and EN grids proving
dimension direction and legend wording; both themes, every
accent preset, and forced-colors with intensity steps and
missing marks distinguishable; and the acceptance widths and
200% zoom with reserved geometry, internal scroll, and no
dropped dimension. Green CI alone is not acceptance, and no
tally moves without merged evidence re-measured on its own
denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Legend, collecting, empty, stale, and missing summaries are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A heatmap inside that drawer keeps this
  contract at drawer width; until the drawer lands, the page
  drill-in is recorded debt, and this document claims no drawer
  exists. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A grid whose
  loading state nobody can announce, or whose action confirms
  through the shared confirmation, inherits both wounds and is
  not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so heatmap rows and columns keep Backend
  order and no bulk cell action is introduced. No stale
  threshold is invented; D3/D12/Q1 require Backend/QA evidence,
  so no stale age or warning level is drawn on any heatmap from
  presentation judgement.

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
one heatmap score. A heatmap change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one heatmap family with named variants,
C3 scale, bins, and dimensions stated in text,
C4 missing, collecting, and zero kept distinct,
C5 equivalent-table parity without hover,
C6 geometry at narrow width and zoom, reserved host kept,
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
the only pass; the one-family, stated-scale, missing-distinct,
table-parity, and geometry checks are partial because no
heatmap ships at all and intensity today is scattered local
dialects — usage columns normalised to the largest bucket with
a 3% floor and values only in hover `title`, ring gauges
warning at 75/90, the fleet meter at 70/90 with a 2% floor
painting missing as a small bar, the tunnel limit meter at
95/90/100 beside honest text — thresholds disagree between
surfaces, none is published by Backend or printed beside the
fill, missing and zero share drawings, identity colour doubles
as level, no equivalent table exists for any coloured surface,
and `forced-colors` is absent panel-wide, while real strengths
exist locally: a dash for missing ring values, an `aria-hidden`
meter beside complete tunnel text, and reserved chart hosts,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| HMP1 | Manager verdict adopting this heatmap process | Manager, UI/UX |
| HMP2 | One heatmap family: variants, scale and bin rules | Frontend #1, QA |
| HMP3 | Quantity, dimensions, and missing meaning per grid | Backend, Frontend #1 |
| HMP4 | Equivalent table with cell-for-cell parity | Frontend #1, QA |
| HMP5 | Legend with printed range, unit, and missing entry | Frontend #2, UI/UX |
| HMP6 | Local level thresholds published or removed | Backend, Frontend #2 |
| HMP7 | Missing, collecting, and zero kept distinct in fill | Frontend #1, QA |
| HMP8 | Token intensity steps; forced-colors survival | Frontend #1, UI/UX |
| HMP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| HMP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next heatmap, intensity grid, or
level-colour change so scale, bin, and missing semantics apply
from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
