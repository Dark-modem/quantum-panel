# Donut and gauge process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (donut and gauge anatomy,
denominator and segment presentation, status presentation, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a circular part-to-whole or level graphic — donut, ring gauge,
fleet ring, resource ring, or step ring — states its
denominator, names its segments, and reads in FA/RTL and
EN/LTR, both themes, forced-colors, narrow width, and zoom. It
changes no graphic behaviour, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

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
| Donut/gauge anatomy, denominator and segment presentation, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Donut/gauge component, pilot, refresh wiring | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Numerator, denominator, segment membership, level and status truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what the
whole is, which members belong to each segment, what a level
percent is a percent of, and which status a level carries;
UI/UX states how the circle presents that truth. Neither may
invent the other's half: no donut is drawn over a denominator
Backend does not publish, no segment is coloured by a status
Backend does not assign, and no warning or error level is
printed from presentation judgement. A design token is never a
credential token; server and credential-token matters stay
with DevOps.

## 2. Donuts and gauges on merged `dev` today

At least five circular dialects ship, each with its own
builder, denominator rule, and missing-value behaviour, and no
shared donut or gauge component joins them. No graphic uses
`role="meter"` or `aria-valuenow`; the only progressbar in the
panel files read is core installation, a different quantity.

The dashboard summary donuts are the richest dialect and the
clearest denominator split. Agents pair a 150px donut with
worded legend pills and a centre count of online over total
(`index.html:1626`, `app.js:12440-12447`), and a zero total
honestly prints a dash in the centre. Tunnels beside it print
`up / (total || 0)` (`app.js:12451`), derive the disabled
count by subtraction from that possibly-absent total
(`app.js:12453-12457`), and feed the same fallback into the
donut, so an unknown total reads as a measured zero on one
card and as unknown on its neighbour. The shared builder
itself is careful — segments are count over summed total with
rounded caps and declared gaps (`app.js:12230-12249`) — but it
silently drops zero-count segments, floors every drawn arc at
0.5 units so a tiny share overstates itself, and lifts a
segment on mouse hover only (`app.js:12250-12270`): the lift
has no keyboard or touch equivalent, names no segment, and
the SVG is `aria-hidden`, so the legend pills carry the whole
truth for assistive technology on agents while tunnels rely
on two count rows whose labels say active and disabled where
the donut's second segment is really everything not up,
including states neither word covers.

Resource rings are a second and third dialect for the same
quantity. Dashboard CPU, RAM, and disk rings are drawn by
`drawRing` with a minimum visible arc of 0.6 units and the
percent clamped into 0–100 (`app.js:12124-12136`), coloured by
metric identity — CPU success, RAM series colour, disk
warning at every value (`enterprise.css:3351`) — so a disk at
4% already wears the warning colour and a CPU at 97% still
wears success. The agent-detail rings redraw the same three
resources with a different builder, different tones, and a
missing percent converted to an empty arc beside an honest
dash (`meshtabs.js:3061-3072`), so missing and measured zero
share one graphic and only the centre text differs. A fourth
dialect, the `.gauge` system ring, exists as CSS with level
colours at presentation-chosen thresholds — warning at 75,
error at 90 (`index.html:338-344`, `app.js:3463-3470`) — and
no markup in the files read instantiates it, so the panel
ships two live ring builders, one dead gauge grammar, and
thresholds nobody published as Backend truth.

The fleet ring is a fifth dialect and the strongest on
announcement: a conic-gradient ring with `role="img"` and a
localised aria-label carrying healthy over total, a worded
summary sentence, and a checked-at line (`index.html:1915`,
`app.js:9146-9155`, `enterprise.css:301-308`). Against that,
its initial centre prints `0/0` before data arrives, its
state collapses every mixture into healthy, degraded, or
down by presentation rule (`app.js:9145`), and the percent is
rounded before drawing, so the arc and the fraction can
disagree at small totals. The topology step ring is a sixth,
small dialect: an honest `role="img"` with a Step x of n label
and the same fraction as text (`topology.js:2583-2591`), but
its arc colour and track are local, and it is progress, not
level — a distinction no shared component declares, so a
reader cannot tell from shape alone whether a ring means
share of a whole, level against a bound, or steps completed.
`forced-colors` appears nowhere in the panel files read, so
every segment boundary, track, and level colour is unproven
in that mode, and segment identity everywhere rests on colour
plus a legend that exists on only some surfaces.

## 3. The donut and gauge contract

One circular family with named variants — share donut
(segments of a published whole), level ring (value against a
published bound), health ring (healthy members over total),
and step ring (completed steps over declared steps) — built
once and consumed by every section. A graphic declares its
variant, its whole, and its segment or level meaning in its
own label, centre, or legend; it does not write its own
builder, gap, minimum arc, or missing-value rule. A whole
Backend does not publish does not get a donut, and a level
whose bound Backend does not state does not get a ring.

The denominator is printed, never implied. A share donut
states numerator and total as counts beside the graphic, in
the centre or the legend, with every segment named in words
and counted, including zero-count segments, which stay in
the legend with their zero instead of vanishing. Segment
membership is Backend truth: a remainder segment is named
for what it contains, and a segment labelled disabled
contains only disabled members, never everything not up
under a narrower word. Arc length is honest: gaps and round
caps are declared geometry, a minimum visible arc is either
removed or declared beside the graphic, and a share too
small to draw truthfully is carried by its legend count, not
by an inflated arc. A level ring states percent of what —
capacity, bound, or total — in its label or sub-line, shows
overflow above the bound as a named overflow instead of
clamping silently into a full ring, and rounds the printed
percent and the drawn arc by one declared rule so they never
disagree.

Status is a word first, a shape or pattern second, and colour
third. A level colour changes only at thresholds Backend
publishes for that quantity, the threshold and the resulting
status word are stated beside the ring, and metric identity
never borrows a status colour: disk is not warning-coloured
at 4% and CPU is not success-coloured at 97%. Segment colours
come from the token layer with a recorded non-colour cue per
segment — legend word and count at minimum — so two segments
are never separated by hue alone. The dead gauge grammar and
its unpublished thresholds are either wired to this contract
with Backend-published levels or removed; a level system
waiting in CSS is how a threshold gets invented later.

Missing, zero, and stale are three different circles. Missing
prints the dash and the state word from the single copy
system with a named no-data presentation, never an empty
track that a measured zero also wears. A measured zero prints
zero with its denominator. No denominator falls back to
zero: a donut with an unknown total shows the known counts
with an unknown-total statement, never `n / 0`, and no
segment count is derived by subtraction from an absent total.
When refresh fails, the graphic keeps its last value only
under a stale presentation — the stale word and the Backend
last-success timestamp beside it, per the standing stale
verdicts — and recovers openly on the next success. No stale
threshold is invented here: the age at which stale styling
begins comes from Backend/QA evidence, and until it exists
the graphic shows the timestamp and lets the operator judge.

Inspection has parity. A segment that lifts, highlights, or
names itself on hover does the same on keyboard focus and
touch tap, with the segment name and count reachable without
a pointer; a purely decorative graphic beside complete text
is `aria-hidden`, and a graphic that carries truth the text
does not is one labelled statement — whole, each segment
with its count, or level with its bound and status word — so
assistive technology reads the same claim the eye does.
Polling updates never announce through the graphic; a status
change that matters uses the section's declared announcement
path. Geometry is honest at the acceptance widths 1440,
1024, 768, and 375 and at 200% zoom: the circle keeps its
declared size or stacks its legend below it, centre text
never truncates its denominator, and no segment legend is
hidden at narrow width. Colour comes from the token layer in
both themes and every accent preset with recorded contrast
pairs for segment, track, centre text, and legend; in
forced-colors segment boundaries and the centre statement
survive in system colours and no meaning rides on hue alone.
Reduced motion removes arc and lift animation without
removing any count, denominator, or status word. Direction
is declared: the arc start and sweep are the same in FA/RTL
and EN/LTR unless a mirrored sweep is a recorded verdict,
and centre fractions are bidi-isolated so `3 / 5` never
reorders.

## 4. States on the graphic

The five states reach the graphic honestly. Loading reserves
the final circle and legend geometry with no invented count,
as the dashboard loading treatment already reserves centre
height (`enterprise.css:494-508`), and never prints `0/0` as
a placeholder whole. Empty — the whole exists but has no
members yet — prints the empty state copy with its next
action, not a zero donut. Error keeps the last value only
under the stale presentation above, otherwise the error state
with retry of the failed loader. Partial — some members
reporting, some not — states the reporting count over the
total beside the graphic, and unreported members are their
own named segment or an explicit exclusion, never silently
counted as offline, disabled, or down. A flat zero, a missing
value, and a stale value look different and say different
things. State text comes from the single copy system in
section 7; a segment label is never a second wording for a
state.

## 5. What this process forbids

- A surface-local donut or ring builder beside the shared
  circular family.
- A denominator falling back to zero, or a segment derived
  by subtraction from an absent total.
- A remainder segment wearing a narrower word than its
  membership, or a zero-count segment vanishing from the
  legend.
- A minimum arc, gap, or rounding rule that makes the drawn
  share disagree with the printed count, undeclared.
- Level colour from metric identity, or warning and error
  thresholds chosen in presentation code.
- Missing drawn as an empty track identical to measured
  zero, or `0/0` printed as a loading whole.
- Segment identity by hue alone, with no worded, counted
  legend.
- Hover-only segment inspection with no keyboard or touch
  equivalent.
- Last good values kept silently after a failed refresh,
  with no stale word or last-success timestamp.
- A graphic assistive technology cannot read as one
  statement, or polling values announced through it.

## 6. Acceptance evidence

A donut or gauge change is accepted on evidence, not on a
screenshot of one calm dashboard: the same graphic with a
missing value, a measured zero, and a stale value proving the
three read differently; a donut with an unknown total proving
no zero denominator and no subtracted segment is printed; a
zero-count segment proving it stays in the legend; a tiny
share proving arc and count agree under the declared minimum
rule; a level ring crossing a Backend-published threshold
proving the status word changes with the colour in FA and EN;
keyboard and touch segment inspection beside hover; a failed
refresh proving the stale word and timestamp appear and clear
on recovery; both themes, every accent preset, and
forced-colors with the recorded contrast pairs; and the
acceptance widths and 200% zoom with no truncated denominator
or hidden legend. Green CI alone is not acceptance, and no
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
  Segment labels, status words, empty and stale statements are
  copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A resource ring inside that drawer keeps
  this contract at drawer width; until the drawer lands, the
  page drill-in is recorded debt, and this document claims no
  drawer exists. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A graphic whose
  loading state nobody can announce, or whose action confirms
  through the shared confirmation, inherits both wounds and is
  not accepted while they stand.
- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting),
  and D10 (fixed 7d/30d traffic ranges where they apply) stand.
  No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no stale age, level threshold, or warning level
  is printed on any graphic from presentation judgement.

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
one donut-gauge score. A graphic change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one circular family with named variants,
C3 denominator printed and segment membership true,
C4 status word and published thresholds, never identity colour,
C5 missing, zero, and stale told apart,
C6 inspection parity and geometry at narrow width and zoom,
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
the only pass; the one-family, denominator, status,
missing-zero-stale, and inspection checks are partial because
at least five circular dialects ship with separate builders —
dashboard summary donuts, dashboard resource rings,
agent-detail resource rings, the dead `.gauge` grammar with
presentation thresholds at 75 and 90, the conic fleet ring,
and the topology step ring — a missing tunnels total prints
as zero beside an honest dash on the agents donut, the
disabled segment is derived by subtraction and contains
everything not up, zero-count segments vanish from the
graphic, minimum arcs overstate tiny shares undeclared, disk
wears warning colour at every value while CPU keeps success
at 97%, segment lift is hover-only, and the fleet ring prints
`0/0` before data arrives, while real strengths exist
locally: the agents donut keeps its denominator with worded
counted legend pills, the fleet ring carries a localised
aria-label and a worded summary, the step ring labels Step x
of n, and loading reserves centre geometry, and
`forced-colors` is absent panel-wide, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| DNG1 | Manager verdict adopting this donut and gauge process | Manager, UI/UX |
| DNG2 | One circular family: variants, builder, missing rule | Frontend #1, QA |
| DNG3 | Whole, segment membership, bound per graphic published | Backend, Frontend #1 |
| DNG4 | Tunnels donut: no zero fallback, true remainder word | Frontend #1, UI/UX |
| DNG5 | Level thresholds and status words published per quantity | Backend, UI/UX |
| DNG6 | Identity colour removed from status-bearing rings | Frontend #2, UI/UX |
| DNG7 | Segment inspection parity: keyboard and touch beside hover | Frontend #1, QA |
| DNG8 | Stale presentation with last-success timestamp on graphics | Backend, Frontend #1 |
| DNG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DNG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next donut, ring, or dashboard summary
change so denominator, segment, and status semantics apply
from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
