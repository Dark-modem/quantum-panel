# Sparkline process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (sparkline anatomy, scale and
missing-value presentation, summary text, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a sparkline — a word-sized trend line beside a current value —
states its window, scale, and missing samples, and how it is
read in FA/RTL and EN/LTR, both themes, forced-colors, narrow
width, and zoom. It changes no chart behaviour, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[chart and graph](chart-graph-standard.md),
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
| Sparkline anatomy, scale/missing presentation, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Sparkline component, pilot, sampling display | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Measured quantity, window, bucket and missing meaning | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what a
series measures, over which window and bucket, and whether an
absent sample is unknown, not yet collected, or a measured
zero; UI/UX states how the line presents that truth. Neither
may invent the other's half: no sparkline is drawn for a
quantity Backend does not publish, no window is implied that
the data does not cover, and a missing sample is never
presented as a value to make the line continuous. A design
token is never a credential token; server and credential-token
matters stay with DevOps.

## 2. Sparklines on merged `dev` today

Three sparkline dialects ship, each with its own scale rule,
missing-value behaviour, and summary, and no shared component
joins them.

The dashboard host sparklines are the most honest about their
window. CPU, RAM, and disk record live from dashboard open —
the panel keeps no host-metric history, and the code says so
(`app.js:12121-12124`, `12183`) — keep at most 90 samples,
persist them in `localStorage`, and draw against a fixed
maximum of 100 (`app.js:12184-12192`, `12433-12437`), so the
three lines share one comparable scale. A `null` sample breaks
the line into runs instead of bridging it (`app.js:12201-12206`),
and the monotone interpolation can never overshoot into a fake
dip (`app.js:12141-12144`). But the window statement lives only
in a hover `title` (`app.js:12672-12674`, hosts
`index.html:1589-1599`), the drawn SVG carries no
`aria-hidden` and no name, one sample is stretched into a flat
line across the full width as if it covered the whole window
(`app.js:12209-12212`), an all-missing series leaves a blank
host with no state text (`app.js:12194-12195`), the SVG is
stretched with `preserveAspectRatio="none"` so stroke weight
varies with card width, and colour is assigned per metric —
CPU `--ok`, RAM `--sc1`, disk `--wr` — so disk always wears
the warning colour whatever its value.

The fleet latency sparkline is the strongest on missing data.
It downsamples server-persisted ping history to at most 60
buckets, averages answered pings, lifts the pen over a bucket
with no answer, and marks any bucket containing loss with a
tick (`app.js:9103-9122`); fewer than two samples shows a
labelled collecting state instead of a line (`app.js:9105`),
the SVG is `aria-hidden` beside current, average, loss, and
uptime figures in text (`app.js:9163-9173`), and the line
keeps its weight under stretch with
`vector-effect="non-scaling-stroke"`. But its scale is the
visible minimum-to-maximum span with a 5 ms floor
(`app.js:9113-9115`), so a calm server and a wild one fill the
same height and two cards cannot be compared; the area fill is
closed across the gaps the line honestly breaks, painting
continuity under a loss; loss is a colour-only tick with no
word beside it; and neither window nor bucket size is stated
on the card.

The topology node sparkline is decoration by its own comment —
"the mockup's bottom-right flourish" (`topology.js:835-837`,
`enterprise.css:2426`). It draws the server's last 24h hourly
traffic at 106×30 inside the node card (`topology.js:838-849`),
autoscaled to its own maximum, always in the success colour
with a dim flat variant (`enterprise.css:2427-2430`), and
`aria-hidden` inside a node whose accessible name is only
title and IP (`topology.js:860`). Its missing behaviour is
the panel's worst: no series at all becomes twelve zeros
(`topology.js:841`), so unknown, not-yet-collected, and a
measured day of no traffic draw the identical flat line, and
nothing on the card states the 24h window, the hourly bucket,
or any value the line could be checked against. No sparkline
anywhere marks its last point, labels a minimum or maximum,
or states its scale; `forced-colors` appears nowhere in the
ten panel files read, so every line colour is unproven in
that mode, and exact values behind any point are unreachable
by keyboard or touch.

## 3. The sparkline contract

One sparkline family with named variants — fixed-scale,
published-range, and declared-autoscale — built once and
consumed by every card in the six sections. A sparkline
declares its measured quantity, unit, window, and bucket; it
does not write its own scale rule, gap behaviour, or summary.
A line that cannot state its window and scale is decoration,
is named as such, and never sits where a trend is read as
evidence.

Scale is stated, never implied. Percent and bounded series
use their published bound, as the dashboard host lines
already use 100. Latency and traffic use a published range or
a declared autoscale whose minimum and maximum are printed
beside the line; two sparklines a reader is invited to compare
share one scale, and an autoscaled line never borrows the
authority of a fixed one. The baseline is zero for volume and
rate unless a non-zero baseline is printed with the line.
Downsampling declares its bucket rule — average, maximum, or
last — and a bucket that mixes answered and lost samples keeps
its loss mark and its word in the summary; smoothing never
overshoots a measured point, and no interpolation invents a
value between buckets Backend did not publish.

Missing is a state, not a value. An absent series, a
not-yet-collected window, and a measured zero look different
and say different things: unknown draws no line and carries
the state copy, collecting states that collection has begun
and since when, and zero draws the flat line at the baseline
with its value in text. A gap breaks the line and the area
fill with it; neither is bridged, closed across, or flattened
into the neighbouring level. One sample is a point with its
value and time, never a full-width line claiming a window it
does not cover. The last measured point is marked, its age is
stated when it is not current, and a stale line is labelled
stale with its Backend timestamp under the standing verdicts;
no stale age is invented from presentation judgement.

The summary is text first. Every sparkline sits beside its
current value with unit, and its window and scale are readable
without hover: window and bucket in words, minimum and
maximum or the fixed bound, and the count or share of missing
and lost buckets when any exist. The SVG itself is decorative
for assistive technology only when that text carries the same
truth; otherwise it is named with quantity, window, current,
minimum, maximum, and missing count. A `title` attribute is
never the only carrier of window, scale, or value. Colour is
never the only meaning: status colour follows the published
state, not the metric's identity, loss and gap carry a shape
and a word, and the line survives forced-colors in system
colours with the gap and last point still distinguishable.

Geometry is honest at the acceptance widths 1440, 1024, 768,
and 375 and at 200% zoom: the host reserves its final height
so arrival of data never shifts the card, stroke weight does
not vary with card width, the line is never stretched into a
different slope story by non-uniform scaling without the
scale text saying so, and summary text keeps the 12px floor
and is never truncated into a bare number. Time flows in one
declared direction that does not flip with interface
direction; the oldest-to-newest reading is unambiguous in
FA/RTL and EN/LTR, values beside the line are bidi-isolated,
and mirroring never reverses which end is now. Refresh
appends without redrawing history at a new silent scale: a
scale change is declared, the window slides openly, and
reduced motion removes any draw-in animation without removing
the data.

## 4. States on the sparkline

The five states reach the sparkline honestly. Loading
reserves the final host geometry with no invented line.
Empty and not-yet-collected draw no line and carry the empty
or collecting copy with the window named. Error keeps the
last honest line only if it is labelled stale with its
Backend timestamp; otherwise the host clears rather than
certifying old samples. Partial coverage marks the covered
share of the window in text and leaves the rest gap. State
text comes from the single copy system in section 7; a
sparkline summary is never a second wording for a state.

## 5. What this process forbids

- A card-local scale rule, gap behaviour, or summary beside
  the shared sparkline family.
- Missing, unknown, or not-yet-collected data drawn as zero,
  a flat line, or a bridged gap, in line or area fill.
- One sample stretched across the window, or a window implied
  that the samples do not cover.
- Autoscale without printed minimum and maximum, or compared
  lines on silently different scales.
- Window, scale, or value carried only by `title`, hover, or
  colour.
- Status colour assigned by metric identity instead of
  published state.
- A stale line presented as current, or a stale age invented
  without Backend/QA evidence.
- Stroke weight or slope distorted by non-uniform stretch
  without declared scale text.

## 6. Acceptance evidence

A sparkline change is accepted on evidence, not on one calm
card: the same series at fixed and autoscale proving the
printed scale matches the drawn line; a missing series, a
collecting window, a measured zero, and a mid-window gap
proving four different drawings and four different texts; a
single sample proving a point, not a line; loss buckets
proving mark, word, and unbridged fill; FA and EN cards
proving window wording and reading direction; both themes,
every accent preset, and forced-colors with the line, gap,
and last point distinguishable; and the acceptance widths
and 200% zoom with reserved geometry and no truncated
summary. Green CI alone is not acceptance, and no tally moves
without merged evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Window, collecting, empty, stale, and loss summaries are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A sparkline inside that drawer keeps this
  contract at drawer width; until the drawer lands, the page
  drill-in is recorded debt, and this document claims no drawer
  exists. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A card whose
  loading state nobody can announce, or whose action confirms
  through the shared confirmation, inherits both wounds and is
  not accepted while they stand.
- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting),
  and D6 (force-directed topology, capped through a large
  fixture) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no stale age or warning
  level is drawn on any sparkline from presentation judgement.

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
one sparkline score. A sparkline change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one sparkline family with named variants,
C3 window, bucket, and scale stated in text,
C4 missing, collecting, and zero kept distinct,
C5 summary parity without hover, named or honestly decorative,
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
the only pass; the one-family, stated-window-and-scale,
missing-distinct, summary-parity, and geometry checks are
partial because three sparkline dialects ship with separate
scale rules — fixed 100 on dashboard host lines, visible
minimum-to-maximum autoscale on fleet latency, own-maximum
autoscale on the topology node — missing behaviour ranges
from honest gap-breaking and a labelled collecting state to
twelve invented zeros for an absent topology series and a
blank host for an all-missing dashboard series, one sample is
stretched into a full-width line, the fleet area fill closes
across the gaps its line breaks, window and scale live in
hover `title` or nowhere, colour is assigned by metric
identity on the dashboard and always success on the topology
node, and `forced-colors` is absent panel-wide, while real
strengths exist locally: a fixed comparable scale and
non-overshooting interpolation on the dashboard, loss marks
and text figures beside the fleet line, and a reserved
44px host, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SPK1 | Manager verdict adopting this sparkline process | Manager, UI/UX |
| SPK2 | One sparkline family: variants, scale and gap rules | Frontend #1, QA |
| SPK3 | Window, bucket, and missing meaning per series | Backend, Frontend #1 |
| SPK4 | Topology absent series stops drawing twelve zeros | Frontend #1, QA |
| SPK5 | Window/scale summary in text, never `title` only | Frontend #2, UI/UX |
| SPK6 | Fleet area fill stops bridging loss gaps; loss word | Frontend #2, QA |
| SPK7 | Single sample as point; last point and age marked | Frontend #1, QA |
| SPK8 | Token colour by state; forced-colors survival | Frontend #1, UI/UX |
| SPK9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SPK10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next sparkline, card trend, or node
flourish change so window, scale, and missing semantics apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
