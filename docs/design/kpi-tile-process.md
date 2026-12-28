# KPI tile process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (tile anatomy, value and delta
presentation, stale and missing presentation, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a KPI tile — one named quantity, its current value, and any
delta, sparkline, ring, or status word beside it — is chosen,
labelled, refreshed, and read in FA/RTL and EN/LTR, both
themes, forced-colors, narrow width, and zoom. It changes no
tile behaviour, implements nothing, waives no gate, and claims
no sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[chart and graph](chart-graph-standard.md),
[dashboard spec](dashboard-spec.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[status and badge](status-badge-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Tile anatomy, value/delta presentation, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Tile component, pilot, refresh wiring | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Measured quantity, unit, window, delta and stale truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what a
tile measures, over which window, against which comparison
period a delta is computed, and when a value becomes stale;
UI/UX states how the tile presents that truth. Neither may
invent the other's half: no tile is drawn for a quantity
Backend does not publish, no delta is shown against a period
Backend does not define, and no stale age or warning level is
printed from presentation judgement. A design token is never a
credential token; server and credential-token matters stay
with DevOps.

## 2. KPI tiles on merged `dev` today

At least six tile dialects ship, each with its own anatomy,
value size, and missing-value behaviour, and no shared tile
component joins them.

The dashboard resource tiles are the richest dialect. CPU,
RAM, and Disk each carry a heading, an icon chip, a ring with
a percent, secondary facts, and a 44px sparkline
(`index.html:1586-1600`, `enterprise.css:2726`, `3303-3306`).
Missing values are honestly a dash, not zero (`app.js:12421-12429`),
and the ring and sparkline are decorative beside real text.
But the sparkline history is browser-local: samples are kept
in `localStorage` with no timestamp, window, or sample count
stated anywhere (`app.js:12184-12192`, `12430-12437`), the
sparkline host carries an empty `title=""` (`index.html:1589`),
and nothing on the tile says over what period the line was
drawn, so two operators on two machines read two different
"trends" for the same server and neither can tell.

The dashboard summary tiles are a second dialect: agents,
tunnels, and connections pair a donut with counts
(`index.html:1618-1648`). The agents tile is honest about its
denominator — online over total, with worded legend pills
(`app.js:12439-12446`) — but the tunnels tile prints
`up / (total || 0)` (`app.js:12451`), so a missing total reads
as a measured zero, and the disabled count is derived by
subtraction from the same possibly-absent total
(`app.js:12453`). One screen therefore teaches two rules for
the same situation: unknown is a dash on one tile and zero on
the next.

The traffic tile is a third dialect and the clearest delta
hazard. Its heading still reads "Total agent traffic"
(`index.html:1607`) while the values are per-second rates
computed in the browser from the counter difference between
two polls (`app.js:12390-12408`); the first poll honestly
shows the not-available mark because no previous counter
exists, and a counter reset also yields not-available rather
than a negative rate. That computation is careful, but it is
a client-side delta with no declared window: the rate depends
on the poll interval the browser happened to keep, the tile
never states the interval, and the heading names a total the
tile no longer shows. The standing dashboard verdict already
requires the traffic-rate title with a per-second unit; until
it lands, the tile's own label misstates its quantity.

The health tile and the hero are a fourth dialect, and the
strongest on status: health is a word — Unknown, Not
monitored, Healthy, Critical, Warning — with a reason line
and uptime, never colour alone (`app.js:12380-12390`), and the
tunnel hero pairs a state word with latency and a sub-line
(`index.html:1815-1840`). Against that, the cluster KPI strip
is a fifth dialect where meaning is colour only: label plus
value, with `warn` and `ok` kinds that recolour the number
and say nothing in words (`app.js:11024-11039`,
`enterprise.css:575-580`), so "3 / 5" healthy pools and a
warning about them are the same text. The agent resource
tiles are a sixth: ring, percent, and sub-line per resource
(`meshtabs.js:3061-3083`), where a missing percent honestly
prints a dash in the ring centre while the ring itself draws
an empty track — the one dialect where missing and zero are
visually identical in the graphic and only the text differs.
A seventh shape, `.bench-stat-card`, exists as CSS with a
hover lift and no markup or builder anywhere in the panel
files read (`index.html:1132-1151`), a tile dialect that
ships as style alone.

Delta, as a presented quantity, does not exist. The
stylesheet defines positive and negative sub-line colours
(`index.html:254`) and no builder in the panel files read
ever emits them; there is no comparison period, no arrow, no
"versus" wording, and no delta in any section. What looks
like change is only the sparkline, whose window is unstated,
and the peak sub-line on connections, which names its range
only by the chart range abbreviation (`app.js:3283-3286`).
Stale presentation is likewise absent from tiles: when a
dashboard poll fails, the code deliberately keeps the last
good values and says nothing on the tile (`app.js:12463`,
"keep last good values; the poll continues"), so a
frozen tile and a live tile are pixel-identical, with no
last-success timestamp, no stale word, and no age. The one
honest freshness line in the panel — last updated with a
clock icon on tunnel detail (`meshtabs.js:1680`) — never
reaches a tile. Tiles also lift and glow on hover whether or
not they are links (`index.html:160`, `515-517`;
`enterprise.css:3281-3299`): only the agents summary heading
is a real link (`index.html:1619`), so hover promises
navigation the other tiles do not perform. `forced-colors`
appears nowhere in the panel files read, so ring, donut,
sparkline, and status colour are all unproven in that mode,
and no tile value is announced on change — correctly, since
polling values in a live region would flood assistive
technology, but no tile offers the value, its window, and its
freshness as one programmatically readable statement either.

## 3. The tile contract

One tile family with named variants — value tile, status
tile, ratio tile (numerator over a published denominator),
and rate tile — built once and consumed by every section. A
tile declares its variant, its measured quantity, its unit,
and its window in its own label or sub-line; it does not
write its own anatomy, value size, or missing-value rule. A
quantity Backend does not publish does not get a tile, and a
tile whose window cannot be stated does not draw a sparkline
or a delta until Backend publishes the window.

The label names the quantity actually shown. A rate tile is
titled as a rate with its per-second unit, a total as a total
with its accumulation window, and a ratio with both counts
visible; renaming the quantity without renaming the tile, or
the reverse, is a defect in the same change. The value keeps
tabular figures, a bidi-isolated number and unit, and one
declared rounding rule per quantity, so a poll never makes
the same value alternate between two printed forms. Percent
values state their denominator — percent of what, published
by Backend — in the label or sub-line, and a percent above
the published bound is shown and named as overflow, never
clamped silently into the ring.

Delta is a Backend-defined comparison, never a presentation
invention. A delta is shown only when Backend publishes the
comparison period, the two window values or their difference,
and which direction is good for this quantity; the tile then
prints the signed change with its unit, the comparison period
in words, and a direction word or arrow that does not rely
on colour, because up is good for uptime and bad for latency
and the tile may not guess. A client-side difference between
two polls is not a delta: where a rate must be derived from
counters, Backend publishes the rate or the exact sampling
contract, the tile states the sampling window, the first
sample and a counter reset read as not-available, and a
suspended tab never silently widens the window. The unused
positive/negative colour classes are either wired to this
contract or removed; colour classes waiting for a meaning
are how a delta gets invented later. A sparkline is a delta's
evidence, not its substitute: it states its window and
sample source, a browser-local history is labelled as this
browser's samples since a stated time or is replaced by
Backend history, missing samples break the line instead of
bridging it, and the exact values behind the line are
reachable without hover.

Missing, zero, and stale are three different tiles. Missing
prints the dash and the state word from the single copy
system; a measured zero prints zero; the two never share a
graphic, so an empty ring beside a dash is replaced by a
named no-data presentation. No denominator falls back to
zero: a ratio with an unknown total shows the numerator with
an unknown-total statement, never `n / 0`. When refresh
fails, the tile keeps its last value only under a stale
presentation — the stale word and the Backend last-success
timestamp on the tile, per the standing stale verdicts — and
recovers openly on the next success; a tile that cannot state
its freshness clears to the error state instead of certifying
old data. No stale threshold is invented here: the age at
which stale styling begins comes from Backend/QA evidence,
and until it exists the tile shows the timestamp and lets the
operator judge. Status on a tile is a word first, a shape or
icon second, and colour third, as the health tile already
does; a recoloured number with no status word, as in the
cluster strip, does not ship.

A tile is either a link or it is not. A linked tile is one
real link or button naming its destination, keyboard
reachable with a visible focus ring, and its whole hover
treatment belongs to that control; a static tile has no hover
lift, glow, or pointer cursor. Tile values are not live
regions: polling updates never announce, but the tile as a
whole is programmatically readable as one statement — label,
value with unit, window, delta with period, and freshness —
so assistive technology reads the same claim the eye does,
and a status change that matters is announced through the
section's declared announcement path, not by the tile
shouting every poll. Geometry is honest at the acceptance
widths 1440, 1024, 768, and 375 and at 200% zoom: tiles wrap
by container, the value never truncates its unit, the
sub-line wraps instead of clipping the reason, and no tile
hides its delta or freshness line at narrow width — it stacks
them. Colour comes from the token layer in both themes and
every accent preset with recorded contrast pairs for value,
label, and status word; in forced-colors the tile boundary,
status word, and value survive in system colours and no
meaning rides on ring, donut, or sparkline colour alone.
Reduced motion removes hover and ring animation without
removing any value, delta, or stale statement.

## 4. States on the tile

The five states reach the tile honestly. Loading reserves the
final tile geometry with no invented value, as the dashboard
loading treatment already reserves value height
(`enterprise.css:494-508`). Empty — the quantity exists but
has no members yet — prints the empty state copy with its
next action, not a zero ratio. Error keeps the last value
only under the stale presentation above, otherwise the error
state with retry of the failed loader. Partial — some members
reporting, some not — states the reporting count over the
total on the tile itself, so a fleet average never silently
covers only the agents that answered. A flat zero, a missing
value, and a stale value look different and say different
things. State text comes from the single copy system in
section 7; a tile label is never a second wording for a
state.

## 5. What this process forbids

- A tile-local anatomy, value size, or missing-value rule
  beside the shared tile family.
- A heading that names a different quantity than the value
  shows, including a total title over a rate.
- A delta, arrow, or positive/negative colour without a
  Backend-published comparison period and good direction.
- A client-side poll difference presented as a rate or delta
  with no stated sampling window.
- A sparkline with no stated window or sample source, or a
  browser-local history presented as server history.
- Missing printed as zero, a denominator falling back to
  zero, or an empty graphic certifying no data as zero.
- Last good values kept silently after a failed refresh,
  with no stale word or last-success timestamp.
- Status carried by number colour alone, with no status
  word.
- Hover lift, glow, or pointer cursor on a tile that is not
  a control.
- Tile values announced on every poll, or a tile that
  assistive technology cannot read as one statement.

## 6. Acceptance evidence

A tile change is accepted on evidence, not on a screenshot of
one calm dashboard: the same tile with a missing value, a
measured zero, and a stale value proving the three read
differently; a failed refresh proving the stale word and
timestamp appear and clear on recovery; a delta proving its
comparison period, signed unit, and direction word in FA and
EN; a rate tile proving its stated sampling window across a
suspended tab and a counter reset; a ratio with an unknown
total proving no zero denominator is printed; keyboard
reading of a linked tile and its focus ring beside a static
tile with no hover promise; both themes, every accent
preset, and forced-colors with the recorded contrast pairs;
and the acceptance widths and 200% zoom with no clipped unit,
delta, or freshness line. Green CI alone is not acceptance,
and no tally moves without merged evidence re-measured on
its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Tile labels, delta wording, empty and stale statements are
  copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A resource tile inside that drawer keeps
  this tile contract at drawer width; until the drawer lands,
  the page drill-in is recorded debt, and this document claims
  no drawer exists. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A tile whose
  loading state nobody can announce, or whose action confirms
  through the shared confirmation, inherits both wounds and is
  not accepted while they stand.
- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting),
  and D10 (fixed 7d/30d traffic ranges where they apply) stand.
  No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no stale age, delta period, or warning level is
  printed on any tile from presentation judgement. The
  dashboard verdicts on the traffic-rate title and per-second
  unit stand and this process does not reopen them.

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
one KPI-tile score. A tile change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one tile family with named variants,
C3 label, unit, and window truth,
C4 delta only on a published comparison,
C5 missing, zero, and stale told apart,
C6 geometry at narrow width and zoom, no hover promise,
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
the only pass; the one-family, label-and-window, delta,
missing-zero-stale, and geometry checks are partial because
at least six tile dialects ship with separate anatomies —
dashboard resource tiles with ring and sparkline, donut
summary tiles, the traffic rate tile under a total heading,
the health and hero status tiles, the colour-only cluster
KPI strip, and agent resource tiles, beside benchmark stat
CSS with no builder — no presented delta exists anywhere
while positive/negative colour classes wait unused, the one
rate is a client-side poll difference with no stated sampling
window, sparkline history is browser-local with no window
stated, a missing tunnels total prints as zero beside an
honest dash on the agents tile, and a failed refresh keeps
last good values silently with no stale word or timestamp,
while real strengths exist locally: missing resource values
print a dash not zero, the health tile states status as a
word with its reason, the agents ratio keeps its denominator,
the first rate sample and a counter reset read as
not-available, and loading reserves final tile geometry, and
`forced-colors` is absent panel-wide, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| KPT1 | Manager verdict adopting this KPI tile process | Manager, UI/UX |
| KPT2 | One tile family: variants, anatomy, missing rule | Frontend #1, QA |
| KPT3 | Quantity, unit, window, denominator per tile published | Backend, Frontend #1 |
| KPT4 | Traffic tile retitled as rate with per-second unit | Frontend #1, UI/UX |
| KPT5 | Delta contract: comparison period and good direction | Backend, UI/UX |
| KPT6 | Sparkline window and sample source stated or replaced | Backend, Frontend #2 |
| KPT7 | Stale presentation with last-success timestamp on tiles | Backend, Frontend #1 |
| KPT8 | Status word on cluster KPI strip; no colour-only tiles | Frontend #2, UI/UX |
| KPT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| KPT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next tile, delta, or dashboard summary
change so label, window, and stale semantics apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
