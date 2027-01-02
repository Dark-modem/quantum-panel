# Rate process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (rate presentation, naming,
variants, identity/subject/value/counted-quantity/direction/
side/interval/sample-points/inclusions/derivation/source/
unit/rounding/smoothing/quality/freshness/evidence-gap/
residual/refusal presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs rate itself: one published, governed
account of a quantity per unit time for a named subject —
for example a server's live received and sent rates, a link
rate derived in the browser from cumulative counters, a
throughput chart's per-interval bytes per second, a tunnel's
current wire or payload rate, a configured speed cap, or a
benchmark's measured throughput. It carries a published
identity, subject, rate value, the counted quantity it is
derived from (wire bytes, payload bytes, physical interface
counter, tunnel counter, packets, or probe bytes), direction,
side, interval and its two sample points, what the counted
quantity includes and excludes, how the rate is derived
(counter delta, server report, probe, aggregate, peak, or
average), source and clock, unit (bytes or bits, binary or
decimal scaling), rounding, smoothing or holding behaviour,
the zero-rate and unrecorded-rate cases, counter-reset and
glitch handling, data quality and gaps, freshness and
sampled-at time, evidence gaps, residual risk, and how the
account changes or is superseded. It is distinct from
traffic, the flow that moved rather than its speed; from
usage and billable, consumed and charged quantities; from
wire and payload, counted quantities rather than a rate;
from overhead, coefficient, ratio, percent, fraction, and
share, relationships rather than a quantity per unit time;
from a total, count, or average with no interval stated;
from quota, limit, and capacity, bounds a rate may be judged
against (a configured cap is a declared variant, never a
measured rate); from price, invoice, and charge; from a
sample or sampling, the evidence a rate is derived from;
from evaluation; from healthy, unknown, stale, empty,
loading, and failed, states rate must never imitate; from
eligibility and scope; from weight, the configured
distribution rule; from latency and jitter, durations rather
than quantities per unit time; from packet-loss percent, a
share of packets rather than a speed; and from a dash, zero,
blank, meter, bold number, sparkline, animated packet, or
absent value, renderings that state no rate account. Rate
presentation governs the speed itself: identity, subject,
value, counted quantity, direction, side, interval, sample
points, inclusions, derivation, source, unit, rounding,
smoothing, quality, freshness, evidence gaps, residual
risk, and change. A per-second unit was not automatically a
governed account stated, a zero was not unrecorded, a held
last rate was not current, a flat chart was not proof
nothing moved, a cap was not a measured speed, a benchmark
throughput was not live movement, evidence for one subject
was not a rate for its neighbours, and silence, delay,
repeated attempts, or an unverified override never prove
rate is measured, declared, unrecorded, complete, or absent
by themselves; that judgement is published, never assumed,
and rate is never dressed as healthy alone, unknown alone,
zero alone, a prediction, recovery, or a cure. It changes
no surface, implements nothing, declares no rate account,
and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation
shell](navigation-shell-standard.md), [keyboard and focus
audit](keyboard-focus-audit.md), [component
inventory](component-inventory.md), [modal and
dialog](modal-dialog-standard.md), [open design
decisions](open-design-decisions.md), and [state copy
FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Rate presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared rate treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Rate identity, subject, value, counted quantity, direction, side, interval, sample points, inclusions, derivation, source, clock, unit, rounding, smoothing, quality, freshness, evidence gaps, residual risk, change, and rate semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a rate account on its own say-so, and no
owner treats another owner's silence as proof rate is
measured, declared, unrecorded, complete, or absent. QA only
verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope.
Backend publishes the identity, subject, value, counted
quantity, direction, side, interval, sample points,
inclusions, derivation, source, clock, unit, rounding,
smoothing, quality, freshness, evidence gaps, residual, and
change rules; UI/UX states how measured, declared,
interval-bound, aggregate, unrecorded, anomalous, missing,
unknown, loading, failed, empty, and stale rates are
presented, named, and reached. Neither may invent the
other's half: rate presentation never states a value,
counted quantity, interval, side, inclusion rule,
derivation, unit, or rounding Backend did not publish, and
no surface presents a per-second number, a meter, a cap, or
an animated packet as a governed rate account in a way
another surface contradicts. A secret beside a rate-bearing
surface is never rate text, and no credential, token,
private key, or webhook secret is ever rendered to prove a
speed.

## 2. Rate on merged `dev` today

No rate component ships, and whether a number is a
server-reported live rate, a browser-derived counter delta,
a chart interval, a tunnel's current wire rate, a
configured cap, or a benchmark throughput is rebuilt surface
by surface from competing dialects. Across the twenty-one
panel script, markup, and style files checked on merged
`dev`, `rate` appears 307 times, `rates` 8, `throughput` 38,
`speed` 135, `bps` 45, `bit/s` 7, `per second` 2, and the
near words `traffic` 261, `wire` 241, `payload` 116, `quota`
33, `limit` 174, `capacity` 16, `sample` 36, `average` 1,
and `avg` 49, while `forced-colors`, `aria-keyshortcuts`,
and `retransmission` appear zero times. The near words that
do appear mean something else: traffic is flow that moved,
wire and payload are counted quantities, a quota and a cap
are bounds, and an average without its interval is not a
rate account with its subject, direction, side, interval,
sample points, inclusions, derivation, source, and unit.
Whether a quiet per-second number was measured over the
last poll, five seconds, a chart bucket, a probe run, or
not measured at all is carried by adjacency and a local
heading, and no surface names identity, subject, value,
counted quantity, direction, side, interval, sample points,
inclusions, derivation, source, unit, rounding, smoothing,
quality, freshness, evidence gaps, residual risk, and
change together beside the subject.

The dashboard live-rate card is the first dialect, a
server-reported rate beside a lifetime total. It honestly
makes current rates the numbers and the lifetime total a
footnote, shows unknown rates as a dash in the renderer
(`app.js:1465-1476`), reads server rates only when the
known flag is true and the values are finite and
non-negative, and replaces a missing rate with the word
Unknown (`app.js:3264-3278`), and the value keeps its order
inside a Persian line in its own `<bdi>` (`app.js:1465`),
but which interfaces the counted quantity covers, over what
interval each live rate was measured, when it was sampled,
and whether RX/TX mean the same direction on every server
role are never named beside the number, and a second
dashboard derivation recomputes per-second rates in the
browser from cumulative today totals between two polls
(`app.js:12390-12409`) with its own formatter that coerces
a missing or negative value to exactly zero (`app.js:12106-12111`),
while the first formatter returns not-available for the
same case (`app.js:2571-2577`).

The browser link rate is the second dialect, a counter
delta with holding rules in code. It honestly derives
download and upload from cumulative RX/TX counters over the
elapsed interval, refuses a first reading, a gap over
120 seconds, and a counter drop, and holds the last speed
on a repeated reading, declaring idle zero only after
30 seconds (`app.js:1623-1634`), and the tunnel card
honestly swaps download and upload by server role in words
(`app.js:7040-7045`), but the interval, sample points, hold
and idle rules, and counted quantity live in code comments,
a held rate is indistinguishable from a freshly measured
one, a fallback server-reported speed silently replaces a
missing counter rate (`app.js:2287-2289`, `3701-3703`), and
the animated packet duration is a stepped rendering of the
same number with an idle lane below 1024 bytes per second
(`app.js:1635-1639`, `1647-1657`) that states no rate in
words by itself.

The throughput chart is the third dialect, per-interval
rates derived from cumulative history. It honestly filters
unknown points, names collecting and no-history states in
words (`app.js:2651-2667`), treats a counter drop as a
reset counting nothing, measures climbing back from the
prior high-water mark, and discards intervals above a named
100 Gbit/s glitch bound rather than drawing them as rate
(`app.js:2669-2694`), and names a peak with the same
formatter (`app.js:2945-2947`), but the reset, dip, glitch,
and peak rules live in code comments, the exact bucket
interval and sampling cadence behind each point are not
declared beside the chart, a discarded glitch interval is
indistinguishable from a quiet interval, and the axis
formatter silently rescales to the top gridline's unit
(`app.js:2578-2584`).

The tunnel current-rate surfaces are the fourth dialect,
one current-rate name over wire and payload. The mesh
tunnel detail honestly names current rate as wire download
with wire upload and payload download beside it in
`<bdi dir="ltr">` (`mesh.js:81`, `1286-1287`), and the
tunnel tab honestly names live, download, and upload rates
in FA and EN and shows the sampled-at clock beside them
(`meshtabs.js:101-103`, `229`, `1675-1680`), but the
interval and sample points behind `wire_rx_bps` are never
named, a missing upload is coerced to zero while a missing
download hides the whole group (`meshtabs.js:1675-1677`),
and whether the counted quantity includes retransmission,
keepalive, or control traffic is declared nowhere.

The cap, benchmark, and loss surfaces are the fifth
dialect, bounds and probe results in rate clothing. The
limits row honestly names a configured speed cap in
Mbit/s beside live RX/TX converted from bytes, warns at
95 percent of the cap, and says not measured when no limit
is set (`app.js:8697-8703`), the per-port bandwidth cap
honestly states megabytes per second for all users together
with zero meaning no limit in FA and EN (`index.html:2653-2655`,
`i18n-fa.js:2514-2515`), the diagnostics throughput honestly
says not measured before a probe and names Mbps after it
(`app.js:8392-8405`), the carrier board honestly formats
wire bits per second and returns blank for a non-positive
value (`app.js:10381-10442`), and packet-loss and drop-rate
wording honestly carries its received/sent denominator
(`app.js:6856`, `8361`, `9170-9172`; `i18n-fa.js:677`,
`1141`), but a cap beside a live rate invites reading the
bound as the speed, zero means no limit on one surface and
idle on another, bytes-per-second and bits-per-second and
megabytes-per-second dialects share one rate name with no
unit declaration beside the subject, and a benchmark
throughput beside live rates states no probe interval,
counted quantity, or age.

## 3. The rate contract

- **Rate must earn its authority.** Rate is presented
  as effective only at a strength that names a real,
  Backend-published identity, subject, rate value and
  the counted quantity, direction, side, interval, sample points,
  inclusions, derivation basis, source, clock, unit, rounding,
  quality, freshness, evidence gaps, residual risk, and change
  rules, and a manager verdict records why that variant,
  rather than a billable quantity alone, a meter alone, a
  qualitative claim, an empty state, or direct labelling,
  carries the meaning. Rate presentation never creates a
  rate value, counted quantity, interval, side,
  inclusion rule, derivation basis, or rounding Backend
  did not publish, never declares a movement from one number,
  heading, label, silence, delay, or repeated attempts, never
  extends one rate account to a neighbouring tunnel,
  engine, datacenter, session, cache entry, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or
  refresh alone. Presenting a cumulative total as a rate, a configured cap
  as a measured rate, a probe result as live movement, an
  unavailable word as verified zero, a dash as unrecorded
  stated, a zero rate as unrecorded, a held last rate as
  current, silence as rate acknowledgement, a loading read
  as already current, no record as one or as missing, a
  neighbour's rate as this subject's rate, and a stale
  sample as fresh are forbidden.
- **One family, named variants, declared semantics.** Rate
  is exactly one of: measured rate (a counted quantity divided by a named
  interval for a named subject, direction, and side,
  sample points, inclusions, and reset/glitch treatment
  named); declared rate (a value published by a named
  server, probe, or upstream authority, unit and interval
  or their absence named, never measured by its presence);
  interval-bound rate (a measured account bound to a named
  interval and row kind, counted quantity and derivation
  named); aggregate rate (a measured account summed or
  derived across named subjects or derivation rules named);
  unrecorded rate (no rate value recorded, declared in
  words, never a dash or a zero); or no rate, declared as
  such (not applicable, or nothing moved, in words). A
  configured cap, a benchmark throughput, a peak, and an
  average are declared variants of their own, never live
  measured rate by adjacency. Each variant
  states its subject, rate value, counted quantity,
  direction, side, interval, sample points, inclusions, derivation basis,
  source, unit, and rounding in the same declaration and is never a
  second badge, dash, or bold number in rate clothing.
- **Measured, declared, interval-bound, aggregate, unrecorded,
  anomalous, missing, unknown, loading, failed, empty, and
  stale are twelve facts.** A counted rate value, a
  published declaration, an interval-bound account, a summed or
  derived account, no value recorded, a rate above its declared cap or glitch bound, no
  value present, a question presently unanswerable, a read
  still in flight, a read that ended in error, a successful
  read that found nothing, and an old answer of known age are
  each named in words and never collapsed into one dash, one,
  bold number, pill, dot, toast, or absence. Collecting,
  insufficient, paused, stopped, enrolment-pending, expired,
  superseded, queued, waiting, remaining, recurred, shared,
  unreported, and unread are distinct further facts, rate
  is never dressed as safe or as healthy without the
  published record, and rate never masks degraded, down,
  cut, expired, revoked, or not-serving — those facts are
  named beside it, including an alert that was already open
  for a measured subject.
- **One rate, one rate record.** The same rate
  keeps one declared subject, rate value, counted
  quantity, direction, side, interval, sample points, inclusions,
  derivation basis, source, unit, and rounding on card, table,
  chart, list, tooltip, and copied report, or the difference
  is a declared variant with its rule named in words where the
  values are compared. A live rate beside a benchmark throughput
  under one label, a dash beside its subject, an unavailable
  word beside a missing interval, a server-reported rate
  beside a browser-derived rate, and a subject measured on one
  surface and excluded on another are forbidden without that
  declaration; `title` alone is never the rate account. A
  repeated rate states whether it is one account
  continued, several accounts, or a re-measurement after new
  evidence, never a number whose rule is unstated.
- **Rate is a Backend fact, and says so.** A subject,
  rate value, counted quantity, direction, side,
  interval, inclusion rule, derivation basis, source, and
  rounding run on the exact Backend-published clock, records,
  and rules, never on an undeclared browser timer, a toast arrival time, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or an unaccepted offer,
  and the surface names that basis — and what backing up,
  restoring, rolling back, reconnecting, starting, cancelling,
  purging, or deleting the subject does to the rate
  record — in words where a rate label could appear to
  contradict the evidence. Quantities, intervals, sides,
  inclusions, derivation bases, sources, and rounding
  are Backend facts and are never decided by a browser
  default, a list length, a chart rescale, or a refresh habit.
  A browser fallback value is named as a browser fallback,
  with its storage and restart behaviour, and is never dressed
  as subject rate.
- **Rate, loading, and failed are three states.** An
  unreported subject, rate value, counted quantity,
  direction, side, interval, sample points, inclusion rule, reset/glitch
  treatment, source, unit, rounding, quality, or evidence gap is
  named in words and never a bare dash, a hidden ratio, an
  empty plan, a value the browser supplies, or a silently
  swallowed fetch; a failed rate read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale number dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — dashboard surface with subject,
  interval, and rate value reachable, topology surface
  with subject and derivation declared apart, tunnel
  surface with subject and counted quantity declared apart, cap
  surface with subject, bound, and live rate declared apart,
  benchmark surface with subject, probe interval, and age
  declared apart, or cross-check surface with subject,
  both sources, and difference declared apart — with its keyboard
  model stated once; the same rate never has a current
  record on one surface, merely stale on another, and absent
  on a third without a verdict recording why. Acting on a
  rate state states whether it re-measures, widens,
  narrows, resets, or deletes, what evidence it re-reads, and
  what stop and rollback do to the account, before the
  operator commits; a destructive removal confirms with focus
  on Cancel and names the account it withdraws. A manual entry
  control, where one exists, is named as manual and its value
  is never dressed as automatically measured.
- **Rate is a promise kept in words.** A subject, rate
  value, counted quantity, direction, side, interval, sample points,
  inclusion rule, derivation basis, source, unit, rounding, or
  change rule is never changed without the old and new rules
  both named in words before the change, and a past
  row keeps the rate state it was measured under; a
  partial rule names which subjects changed and which did not,
  an empty or invalid rate field is unset in words, never
  parsed as one, zero, unrecorded, missing, or a default, and
  an open, failed, expired, or closed rate account is a
  named state, never a silent absence. A declared rate
  state is part of the value: card, table, chart, list, and
  copied report carry one rate under one declared rate
  record, and rate presentation never turns a ratio into
  an evaluation or a pending confirmation into a declared
  account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, rate value,
  counted quantity, direction, side, interval, sample points, inclusions,
  derivation basis, source, unit, rounding, quality, and state;
  a dashboard rate names its subject, interval, and rate
  value, a topology rate its subject and derivation apart,
  a tunnel rate its subject and resource apart, a cap
  rate its subject, bound, and live counterpart apart, a
  benchmark rate its subject, probe interval, and age apart, an engine
  rate its subject and counted quantity apart, a panel rate its
  browser derivation apart, a cross-check rate its subject and
  both sources, and a secret beside a
  rate-bearing surface is never rate text. A rate
  account is never auto-corrected by a decision; forcing a
  rate declaration, re-measurement, reset, or removal is a
  separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Rate text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Measured,
  declared, interval-bound, aggregate, unrecorded, anomalous,
  missing, unknown, loading, failed, empty, stale, warning,
  and critical states are never carried by accent colour,
  badge, dot, ring, glyph, bold weight, or disabled styling
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical rate values stay one token
  isolated in `<bdi>` under Q4, subject and quantity words
  stay with them, and no mirroring reverses rate and
  counted quantity, RX and TX, download and upload, before and after,
  start and end, Iran and foreign, or inside and outside the
  tunnel. Fixed agent order under D4 is never re-sorted by a
  rate state.
- **Rate keeps its identity and actions.** Each
  rate-bearing subject or chart names its subject in
  words, its rate value, counted quantity, direction,
  side, interval, inclusions, derivation basis, source, and
  rounding are stated beside it and never by colour, glyph, or
  bold weight alone, and any action inside or beside a
  rate-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No rate option,
  subject, quantity, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A rate-bearing
  subject wraps with its surface without clipping subject,
  rate value, counted quantity, direction, side,
  interval, inclusions, derivation basis, source, unit, rounding,
  quality, freshness, change, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating rate surface is a named variant
  with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, rate
  identity and state survive in system colours and words;
  under reduced-motion, a rate-bearing word still updates
  in words without moving content or implying an account that
  has not been accepted.

## 4. Proposal gate

Every rate change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a rate count
alone, a quality pill alone, a qualitative claim, an empty
state, or direct labelling cannot carry the meaning as well;
the rate identity, subject, rate value, counted
quantity, direction, side, interval, sample points, inclusions, reset/glitch
treatment, source, clock, unit, rounding, smoothing, quality, freshness,
evidence gaps, residual risk, change, and rate semantics
as published by Backend, including what happens on loss,
pending, partial rule, refusal, open-ended exposure, rollback,
and re-verification and when the rate state takes effect;
the variant and its presentation pattern and measured/
declared/interval-bound/aggregate/unrecorded/anomalous/missing/
unknown/loading/failed/empty/stale rule; the surfaces and
sections affected; the rate and call-site count counted on
merged `dev` before the change, script-injected markup
included; rate wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing rate to fake a declared account,
hide an uncounted subject or quantity, overwrite an account
silently, spend a confirmation window silently, declare a
value without its evidence path, or carry state is forbidden.
No data, state, rule, or effect is invented here; an
unreturned rate account stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Rate proof, every change

Proof is per surface, never per rate state in isolation,
in FA and EN, light and dark.

- Every rate state actually takes effect with its declared
  variant and semantics: the declared subject, rate
  value, counted quantity, direction, side, interval, sample points,
  inclusions, derivation basis, source, unit, and rounding are
  present at that call site, verified in the rendered layout,
  not assumed from the control name.
- The rate state is announced with its subject and state;
  subject, value, counted quantity, measured, declared, interval-bound,
  aggregate, unrecorded, anomalous, missing, unknown, loading,
  failed, empty, stale, and current read in words, and empty,
  loading, and failed states are named, never an exact value,
  a bare dash, a bare question mark, a supplied one, a
  supplied zero, a hidden ratio, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: rate exactly at its cap, zero rate with
  counted bytes present, rate recorded as exactly zero,
  zero counted quantity and zero rate, rate above its cap, a
  glitch-bound excess, a held last rate beside a fresh rate,
  rate of exactly zero beside unrecorded rate, one subject
  measured, one subject excluded, an unavailable word beside
  a missing interval, a counter reset beside a climbing
  counter, a benchmark throughput beside a live rate, evidence
  expected but none taken, a subject added while the checker
  runs, monitoring off beside a measured subject, a manual
  entry beside automatic measurement, a browser fallback
  beside a server value, an alert already open for a measured
  subject, and across a re-measurement render the declared
  state, verdict, and label, a rate claim follows exactly
  the declared rule, a partial rule names every subject's
  state, confirmation expiry rolls back in words, a failed
  read names which part of the account still stands, and one
  rate keeps one rate record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  value/counted-quantity, RX/TX, start/end, giver/receiver,
  sent/received, preserved/deleted, Iran/foreign, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, rate
  value, counted quantity, direction, side, interval, sample points,
  inclusions, derivation basis, source, unit, rounding,
  quality, freshness, change, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  rate state; removing colour, badge, and bold styling
  loses no information.
- Focus preserves update and re-render; rate controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and a rate change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  rate-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never rate acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the rate
   call sites counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared rate
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both plans;
   the rate never silently shrinks, and a removed dialect
   needs scripted proof of no remaining references on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same rate accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single baseline for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of no
  remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Rate state and empty text follow the same rule; no
  rate or state word is baked into markup in one language
  only, and the existing FA rendering of rate, wire,
  payload, usage, and billing wording is reconciled through
  that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Rate for a subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No rate change waives either gate; a
  destructive action beside a rate-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no rate label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection rate pattern
  is introduced under D1. `aria-keyshortcuts` is not invented
  for a manual entry control; any shortcut follows its own
  governed process.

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
| SC9 side keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into
one rate score. A rate change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, rate value, counted quantity,
direction, side, interval, sample points, inclusions, derivation basis,
source, unit, rounding, quality, freshness, evidence gaps, residual
risk, change, and identity in words, C4 rate state,
consequence, and named states stated, C5 direction and values
honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, subject and quantities
and identity, rate state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries server-reported, browser-derived,
chart-interval, tunnel-current, configured-cap, and
benchmark-probe dialects with no declared identity, subject,
rate value, counted quantity, direction, side, interval,
sample points, inclusions, derivation, source, unit,
rounding, smoothing, quality, freshness, evidence gaps, or
residual risk, two formatters that disagree on a missing
value, hold and idle rules living in code comments, a
missing upload coerced to zero, bytes-per-second beside
bits-per-second beside megabytes-per-second under one rate
name, and a cap beside a live rate, with measured, declared,
unrecorded, anomalous, missing, unknown, loading, and
failed collapsed into numbers, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RTE1 | Manager verdict adopting this rate process | Manager, UI/UX |
| RTE2 | One rate family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RTE3 | Identity, subject, rate value, counted quantity, direction, side, interval, sample points, inclusions, derivation basis, source, unit, rounding, quality, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| RTE4 | Subject identity and rate in words beside the rate-bearing form, never a bare column, meter, or shared label | Frontend #1, QA |
| RTE5 | Measured, declared, unrecorded, anomalous, missing, unknown, loading, and failed rate states named | Frontend #2, Backend |
| RTE6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RTE7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| RTE8 | Rate labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RTE9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RTE10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next rate, traffic, usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap,
sampling, evaluation, trigger, arming, disarming, firing,
threshold, spike, alert, watchdog, schedule, failover,
fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair,
restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime,
downtime, agent-status, or tunnel-alerting change so variant,
subject, rate value, counted quantity, direction,
side, interval, sample points, inclusions, derivation, source,
unit, rounding, smoothing, quality, freshness, evidence gaps, and change apply
from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
