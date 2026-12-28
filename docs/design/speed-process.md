# Speed process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (speed presentation, naming,
variants, identity/subject/value/counted-quantity/direction/
side/interval/sample-points/inclusions/derivation/source/
unit/rounding/smoothing/quality/freshness/evidence-gap/
residual/refusal presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs speed itself: one published, governed
account of how fast a named subject moves, can move, is
allowed to move, or is scored — for example a link's live
speed, a configured speed cap, a diagnostics speed test, an
engine preset's speed score, or a qualitative speed-first
or full-speed claim. A speed value may be a measured
quantity per unit time, but speed is the claim about the
subject, not the arithmetic alone. It carries a published
identity, subject, speed value, the counted quantity it is
derived from (wire bytes, payload bytes, physical interface
counter, tunnel counter, packets, or probe bytes), direction,
side, interval and its two sample points, what the counted
quantity includes and excludes, how the speed is derived
(counter delta, server report, probe, aggregate, peak, or
average), source and clock, unit (bytes or bits, binary or
decimal scaling), rounding, smoothing or holding behaviour,
the zero-speed and unrecorded-speed cases, counter-reset and
glitch handling, data quality and gaps, freshness and
sampled-at time, evidence gaps, residual risk, and how the
account changes or is superseded. It is distinct from
rate, the governed quantity-per-unit-time account a measured
speed may cite but a cap, score, or qualitative claim does
not become; from throughput, the governed moved-quantity
account a probe may cite but a preset score does not become;
from traffic, the flow that moved rather than its speed; from
usage and billable, consumed and charged quantities; from
wire and payload, counted quantities rather than a speed;
from overhead, coefficient, ratio, percent, fraction, and
share, relationships rather than a quantity per unit time;
from a total, count, or average with no interval stated;
from quota and capacity, bounds beside a speed (a configured
speed cap is a declared speed variant, never a measured
speed, and unlimited is not a measured speed); from price, invoice, and charge; from a
sample or sampling, the evidence a speed is derived from;
from evaluation; from healthy, unknown, stale, empty,
loading, and failed, states speed must never imitate; from
eligibility and scope; from weight, the configured
distribution rule; from latency and jitter, durations rather
than quantities per unit time; from packet-loss percent, a
share of packets rather than a speed; and from a dash, zero,
blank, meter, bold number, sparkline, animated packet, or
absent value, renderings that state no speed account. Speed
presentation governs how fast the subject moves, can move,
is allowed to move, or is scored: identity, subject,
value, counted quantity, direction, side, interval, sample
points, inclusions, derivation, source, unit, rounding,
smoothing, quality, freshness, evidence gaps, residual
risk, and change. A per-second unit was not automatically a
governed account stated, a zero was not unrecorded, a held
last speed was not current, a flat chart was not proof
nothing moved, a cap was not a measured speed, unlimited was
not fast, a speed score out of five was not a quantity per
unit time, speed-first was not a measurement, full speed was
not a named ceiling, a benchmark throughput was not live
movement, evidence for one subject
was not a speed for its neighbours, and silence, delay,
repeated attempts, or an unverified override never prove
speed is measured, declared, unrecorded, complete, or absent
by themselves; that judgement is published, never assumed,
and speed is never dressed as healthy alone, unknown alone,
zero alone, a prediction, recovery, or a cure. It changes
no surface, implements nothing, declares no speed account,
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
| Speed presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared speed treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Speed identity, subject, value, counted quantity, direction, side, interval, sample points, inclusions, derivation, source, clock, unit, rounding, smoothing, quality, freshness, evidence gaps, residual risk, change, and speed semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a speed account on its own say-so, and no
owner treats another owner's silence as proof speed is
measured, declared, unrecorded, complete, or absent. QA only
verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope.
Backend publishes the identity, subject, value, counted
quantity, direction, side, interval, sample points,
inclusions, derivation, source, clock, unit, rounding,
smoothing, quality, freshness, evidence gaps, residual, and
change rules; UI/UX states how measured, declared,
capped, scored, qualitative, unrecorded, anomalous, missing,
unknown, loading, failed, empty, and stale speeds are
presented, named, and reached. Neither may invent the
other's half: speed presentation never states a value,
counted quantity, interval, side, inclusion rule,
derivation, unit, or rounding Backend did not publish, and
no surface presents a per-second number, a meter, a cap, or
an animated packet as a governed speed account in a way
another surface contradicts. A secret beside a speed-bearing
surface is never speed text, and no credential, token,
private key, or webhook secret is ever rendered to prove a
speed.

## 2. Speed on merged `dev` today

No speed component ships, and whether speed means a live
link speed, a configured cap, a diagnostics probe result, a
preset score, or a qualitative claim is rebuilt surface by
surface from competing dialects. Across the twenty-one
panel script, markup, and style files checked on merged
`dev`, `speed` appears 135 times, `speeds` 4, and سرعت 39,
and the near words `rate` 307, `throughput` 38, `latency`
163, `jitter` 21, `benchmark` 111, `preset` 41, `limit` 174,
`quota` 33, `traffic` 261, `wire` 241, and `payload` 116,
while `forced-colors`, `aria-keyshortcuts`, and
`retransmission` appear zero times. The near words that do
appear mean something else: rate and throughput are governed
accounts a measured speed may cite, latency and jitter are
durations, a preset is a configuration bundle, and traffic,
wire, and payload are flow and counted quantities. Whether
a quiet speed word was measured live, configured as a cap,
probed once, scored out of five, or merely claimed is
carried by adjacency and a local heading, and no surface
names identity, subject, value, counted quantity, direction,
side, interval, sample points, inclusions, derivation,
source, unit, rounding, smoothing, quality, freshness,
evidence gaps, residual risk, and change together beside
the subject.

The live-speed surfaces are the first dialect, a measured
claim in speed clothing. The dashboard honestly titles its
card Traffic & Speed and its chart real-time download and
upload speeds in FA and EN (`app.js:739`, `749`;
`i18n-fa.js:247`, `954`), the browser honestly derives one
link's live speed from byte counters between two server
readings, refuses a first reading, a gap over 120 seconds,
and a counter drop, holds the last speed on a repeated
reading, and declares idle zero only after 30 seconds
(`app.js:1617-1634`), and a server-reported fallback honestly
exists when counters are absent (`app.js:2289`, `3703`), but
the interval, sample points, hold and idle rules, counted
quantity, and side live in code comments, a held speed is
indistinguishable from a freshly measured one, the fallback
silently replaces the browser derivation, and the animated
packet's stepped duration (`app.js:1635-1639`) states no
speed in words by itself.

The speed-cap surfaces are the second dialect, an allowed
speed beside a live one. The limits card honestly names one
speed for both directions per foreign server or unlimited
in FA and EN (`index.html:1964-1965`; `i18n-fa.js:3016-3018`),
shows the cap in Mbit/s beside live RX/TX with a 95 percent
warning and not measured when no limit is set
(`app.js:8697-8703`), keeps Unlimited and Limit as pressed
states with a labelled Mbit/s input (`index.html:3573-3578`),
validates at least 0.1 Mbit/s (`app.js:8778`), and honestly
confirms removal as unlimited speed and volume
(`app.js:8804`), while the per-port cap honestly states
megabytes per second for all users together with zero
meaning no limit (`i18n-fa.js:2515`), but unlimited beside a
live number invites reading no cap as fast, one cap for both
directions hides which direction binds, Mbit/s beside
megabytes-per-second shares one speed name with no unit
declaration beside the subject, and no surface names when
the cap took effect, who set it, or what speed was measured
before it.

The diagnostics speed test is the third dialect, a probe
result with a qualitative badge. It honestly says not
measured before a probe, names Mbps after it, keeps the
iPerf3-through-GRE detail beside the value, and names
Listening or Stopped for the server (`app.js:8393-8407`;
`index.html:3068-3071`), but Fast above 50 and Moderate
above 15 are thresholds stated only in code
(`app.js:8404-8405`), the probe interval, counted quantity,
direction, side, and age are never named beside the badge,
a tested zero renders as a measured 0.0 Mbps, and the same
speed word beside live speeds states no difference between
a one-off probe and current movement.

The preset and engine surfaces are the fourth dialect, a
score and a claim in speed clothing. The preset meter
honestly scores speed, stealth, and stability out of five
beside each other (`app.js:6881`, `7281`), the performance
card honestly names Speed-first or Custom from the
encryption, compression, and multiplexing switches
(`app.js:5898-5907`), the mux hint honestly cites a measured
460 against 1010 Mbit example and names default off as max
speed (`app.js:701`; `i18n-fa.js:506`), and kernel forward,
wire-speed, high-speed, and full-speed claims are rendered
in FA and EN (`app.js:1073`; `i18n-fa.js:270`, `494`, `510`,
`1060`), but what one point of the speed score means, which
subject and interval it was scored over, and whether
speed-first, max speed, or full speed names a ceiling, a
comparison, or merely switches left off is declared nowhere,
and a score beside a measured speed invites reading five
points as a quantity per unit time.

The formatter and label surfaces are the fifth dialect, one
speed name over several units and meanings. A dedicated
speed formatter honestly exists for the method board
(`app.js:10611-10619`), Speed, Live Speed, Throughput Speed,
and Speed: labels are rendered in FA and EN
(`app.js:995`; `i18n-fa.js:242`, `324`, `637`, `1234`,
`1950`), and the tunnel tab honestly names live rate as
سرعت لحظه‌ای (`meshtabs.js:101`), but bytes-per-second,
bits-per-second, Mbit/s, Mbps, and megabytes-per-second
dialects and a score out of five share the one speed name
with no unit or variant declaration beside the subject, and
a qualitative claim beside a measured value states no
difference between how fast the subject moves, can move, is
allowed to move, or is scored.

## 3. The speed contract

- **Speed must earn its authority.** Speed is presented
  as effective only at a strength that names a real,
  Backend-published identity, subject, speed value and
  the counted quantity, direction, side, interval, sample points,
  inclusions, derivation basis, source, clock, unit, rounding,
  quality, freshness, evidence gaps, residual risk, and change
  rules, and a manager verdict records why that variant,
  rather than a billable quantity alone, a meter alone, a
  qualitative claim, an empty state, or direct labelling,
  carries the meaning. Speed presentation never creates a
  speed value, counted quantity, interval, side,
  inclusion rule, derivation basis, or rounding Backend
  did not publish, never declares a movement from one number,
  heading, label, silence, delay, or repeated attempts, never
  extends one speed account to a neighbouring tunnel,
  engine, datacenter, session, cache entry, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or
  refresh alone. Presenting a cumulative total as a speed, a configured cap
  as a measured speed, a probe result as live movement, an
  unavailable word as verified zero, a dash as unrecorded
  stated, a zero speed as unrecorded, a held last speed as
  current, silence as speed acknowledgement, a loading read
  as already current, no record as one or as missing, a
  neighbour's speed as this subject's speed, and a stale
  sample as fresh are forbidden.
- **One family, named variants, declared semantics.** Speed
  is exactly one of: measured speed (a counted quantity divided by a named
  interval for a named subject, direction, and side,
  sample points, inclusions, and reset/glitch treatment
  named); declared speed (a value published by a named
  server, probe, or upstream authority, unit and interval
  or their absence named, never measured by its presence);
  capped speed (a configured bound for a named subject and
  direction, unit and effect time named, never measured by
  its presence); scored speed (a published score for a named
  subject, scale and scoring rule named, never a quantity
  per unit time); qualitative speed (a published claim such
  as speed-first or full speed, comparison and switches
  named, never a measurement);
  unrecorded speed (no speed value recorded, declared in
  words, never a dash or a zero); or no speed, declared as
  such (not applicable, or nothing moved, in words). A
  benchmark throughput, a peak, and an average are declared
  variants of their own, never live measured speed by
  adjacency, and unlimited is a capped variant with no bound,
  never a measured speed. Each variant
  states its subject, speed value, counted quantity,
  direction, side, interval, sample points, inclusions, derivation basis,
  source, unit, and rounding in the same declaration and is never a
  second badge, dash, or bold number in speed clothing.
- **Measured, declared, capped, scored, qualitative, unrecorded,
  anomalous, missing, unknown, loading, failed, empty, and
  stale are twelve facts.** A counted speed value, a
  published declaration, an capped account, a scored account, a qualitative claim, no value recorded, a speed above its declared cap or glitch bound, no
  value present, a question presently unanswerable, a read
  still in flight, a read that ended in error, a successful
  read that found nothing, and an old answer of known age are
  each named in words and never collapsed into one dash, one,
  bold number, pill, dot, toast, or absence. Collecting,
  insufficient, paused, stopped, enrolment-pending, expired,
  superseded, queued, waiting, remaining, recurred, shared,
  unreported, and unread are distinct further facts, speed
  is never dressed as safe or as healthy without the
  published record, and speed never masks degraded, down,
  cut, expired, revoked, or not-serving — those facts are
  named beside it, including an alert that was already open
  for a measured subject.
- **One speed, one speed record.** The same speed
  keeps one declared subject, speed value, counted
  quantity, direction, side, interval, sample points, inclusions,
  derivation basis, source, unit, and rounding on card, table,
  chart, list, tooltip, and copied report, or the difference
  is a declared variant with its rule named in words where the
  values are compared. A live speed beside a benchmark throughput
  under one label, a dash beside its subject, an unavailable
  word beside a missing interval, a server-reported speed
  beside a browser-derived speed, and a subject measured on one
  surface and excluded on another are forbidden without that
  declaration; `title` alone is never the speed account. A
  repeated speed states whether it is one account
  continued, several accounts, or a re-measurement after new
  evidence, never a number whose rule is unstated.
- **Speed is a Backend fact, and says so.** A subject,
  speed value, counted quantity, direction, side,
  interval, inclusion rule, derivation basis, source, and
  rounding run on the exact Backend-published clock, records,
  and rules, never on an undeclared browser timer, a toast arrival time, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or an unaccepted offer,
  and the surface names that basis — and what backing up,
  restoring, rolling back, reconnecting, starting, cancelling,
  purging, or deleting the subject does to the speed
  record — in words where a speed label could appear to
  contradict the evidence. Quantities, intervals, sides,
  inclusions, derivation bases, sources, and rounding
  are Backend facts and are never decided by a browser
  default, a list length, a chart rescale, or a refresh habit.
  A browser fallback value is named as a browser fallback,
  with its storage and restart behaviour, and is never dressed
  as subject speed.
- **Speed, loading, and failed are three states.** An
  unreported subject, speed value, counted quantity,
  direction, side, interval, sample points, inclusion rule, reset/glitch
  treatment, source, unit, rounding, quality, or evidence gap is
  named in words and never a bare dash, a hidden ratio, an
  empty plan, a value the browser supplies, or a silently
  swallowed fetch; a failed speed read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale number dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — dashboard surface with subject,
  interval, and speed value reachable, topology surface
  with subject and derivation declared apart, tunnel
  surface with subject and counted quantity declared apart, cap
  surface with subject, bound, and live speed declared apart,
  benchmark surface with subject, probe interval, and age
  declared apart, or cross-check surface with subject,
  both sources, and difference declared apart — with its keyboard
  model stated once; the same speed never has a current
  record on one surface, merely stale on another, and absent
  on a third without a verdict recording why. Acting on a
  speed state states whether it re-measures, widens,
  narrows, resets, or deletes, what evidence it re-reads, and
  what stop and rollback do to the account, before the
  operator commits; a destructive removal confirms with focus
  on Cancel and names the account it withdraws. A manual entry
  control, where one exists, is named as manual and its value
  is never dressed as automatically measured.
- **Speed is a promise kept in words.** A subject, speed
  value, counted quantity, direction, side, interval, sample points,
  inclusion rule, derivation basis, source, unit, rounding, or
  change rule is never changed without the old and new rules
  both named in words before the change, and a past
  row keeps the speed state it was measured under; a
  partial rule names which subjects changed and which did not,
  an empty or invalid speed field is unset in words, never
  parsed as one, zero, unrecorded, missing, or a default, and
  an open, failed, expired, or closed speed account is a
  named state, never a silent absence. A declared speed
  state is part of the value: card, table, chart, list, and
  copied report carry one speed under one declared speed
  record, and speed presentation never turns a ratio into
  an evaluation or a pending confirmation into a declared
  account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, speed value,
  counted quantity, direction, side, interval, sample points, inclusions,
  derivation basis, source, unit, rounding, quality, and state;
  a dashboard speed names its subject, interval, and speed
  value, a topology speed its subject and derivation apart,
  a tunnel speed its subject and resource apart, a cap
  speed its subject, bound, and live counterpart apart, a
  benchmark speed its subject, probe interval, and age apart, an engine
  speed its subject and counted quantity apart, a panel speed its
  browser derivation apart, a cross-check speed its subject and
  both sources, and a secret beside a
  speed-bearing surface is never speed text. A speed
  account is never auto-corrected by a decision; forcing a
  speed declaration, re-measurement, reset, or removal is a
  sepaspeed, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Speed text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Measured,
  declared, capped, scored, qualitative, unrecorded, anomalous,
  missing, unknown, loading, failed, empty, stale, warning,
  and critical states are never carried by accent colour,
  badge, dot, ring, glyph, bold weight, or disabled styling
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical speed values stay one token
  isolated in `<bdi>` under Q4, subject and quantity words
  stay with them, and no mirroring reverses speed and
  counted quantity, RX and TX, download and upload, before and after,
  start and end, Iran and foreign, or inside and outside the
  tunnel. Fixed agent order under D4 is never re-sorted by a
  speed state.
- **Speed keeps its identity and actions.** Each
  speed-bearing subject or chart names its subject in
  words, its speed value, counted quantity, direction,
  side, interval, inclusions, derivation basis, source, and
  rounding are stated beside it and never by colour, glyph, or
  bold weight alone, and any action inside or beside a
  speed-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No speed option,
  subject, quantity, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A speed-bearing
  subject wraps with its surface without clipping subject,
  speed value, counted quantity, direction, side,
  interval, inclusions, derivation basis, source, unit, rounding,
  quality, freshness, change, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating speed surface is a named variant
  with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, speed
  identity and state survive in system colours and words;
  under reduced-motion, a speed-bearing word still updates
  in words without moving content or implying an account that
  has not been accepted.

## 4. Proposal gate

Every speed change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a speed count
alone, a quality pill alone, a qualitative claim, an empty
state, or direct labelling cannot carry the meaning as well;
the speed identity, subject, speed value, counted
quantity, direction, side, interval, sample points, inclusions, reset/glitch
treatment, source, clock, unit, rounding, smoothing, quality, freshness,
evidence gaps, residual risk, change, and speed semantics
as published by Backend, including what happens on loss,
pending, partial rule, refusal, open-ended exposure, rollback,
and re-verification and when the speed state takes effect;
the variant and its presentation pattern and measured/
declared/capped/scored/qualitative/unrecorded/anomalous/missing/
unknown/loading/failed/empty/stale rule; the surfaces and
sections affected; the speed and call-site count counted on
merged `dev` before the change, script-injected markup
included; speed wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing speed to fake a declared account,
hide an uncounted subject or quantity, overwrite an account
silently, spend a confirmation window silently, declare a
value without its evidence path, or carry state is forbidden.
No data, state, rule, or effect is invented here; an
unreturned speed account stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Speed proof, every change

Proof is per surface, never per speed state in isolation,
in FA and EN, light and dark.

- Every speed state actually takes effect with its declared
  variant and semantics: the declared subject, speed
  value, counted quantity, direction, side, interval, sample points,
  inclusions, derivation basis, source, unit, and rounding are
  present at that call site, verified in the rendered layout,
  not assumed from the control name.
- The speed state is announced with its subject and state;
  subject, value, counted quantity, measured, declared, interval-bound,
  aggregate, unrecorded, anomalous, missing, unknown, loading,
  failed, empty, stale, and current read in words, and empty,
  loading, and failed states are named, never an exact value,
  a bare dash, a bare question mark, a supplied one, a
  supplied zero, a hidden ratio, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: speed exactly at its cap, zero speed with
  counted bytes present, speed recorded as exactly zero,
  zero counted quantity and zero speed, speed above its cap, a
  glitch-bound excess, a held last speed beside a fresh speed,
  speed of exactly zero beside unrecorded speed, one subject
  measured, one subject excluded, an unavailable word beside
  a missing interval, a counter reset beside a climbing
  counter, a benchmark throughput beside a live speed, evidence
  expected but none taken, a subject added while the checker
  runs, monitoring off beside a measured subject, a manual
  entry beside automatic measurement, a browser fallback
  beside a server value, an alert already open for a measured
  subject, and across a re-measurement render the declared
  state, verdict, and label, a speed claim follows exactly
  the declared rule, a partial rule names every subject's
  state, confirmation expiry rolls back in words, a failed
  read names which part of the account still stands, and one
  speed keeps one speed record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  value/counted-quantity, RX/TX, start/end, giver/receiver,
  sent/received, preserved/deleted, Iran/foreign, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, speed
  value, counted quantity, direction, side, interval, sample points,
  inclusions, derivation basis, source, unit, rounding,
  quality, freshness, change, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  speed state; removing colour, badge, and bold styling
  loses no information.
- Focus preserves update and re-render; speed controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and a speed change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  speed-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never speed acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the speed
   call sites counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared speed
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both plans;
   the speed never silently shrinks, and a removed dialect
   needs scripted proof of no remaining references on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same speed accounts; screenshots are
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
  Speed state and empty text follow the same rule; no
  speed or state word is baked into markup in one language
  only, and the existing FA rendering of speed, wire,
  payload, usage, and billing wording is reconciled through
  that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the sepaspeed detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Speed for a subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No speed change waives either gate; a
  destructive action beside a speed-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no speed label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection speed pattern
  is introduced under D1. `aria-keyshortcuts` is not invented
  for a manual entry control; any shortcut follows its own
  governed process.

## 8. Denominators — kept sepaspeed, never summed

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
one speed score. A speed change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, speed value, counted quantity,
direction, side, interval, sample points, inclusions, derivation basis,
source, unit, rounding, quality, freshness, evidence gaps, residual
risk, change, and identity in words, C4 speed state,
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
and identity, speed state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries server-reported, browser-derived,
chart-interval, tunnel-current, configured-cap, and
benchmark-probe dialects with no declared identity, subject,
speed value, counted quantity, direction, side, interval,
sample points, inclusions, derivation, source, unit,
rounding, smoothing, quality, freshness, evidence gaps, or
residual risk, hold and idle rules living in
code comments, Fast and Moderate thresholds living in code,
a score out of five beside measured speeds, unlimited beside
a live number, and bytes-per-second beside bits-per-second
beside Mbit/s beside megabytes-per-second under one speed
name, with measured, declared,
unrecorded, anomalous, missing, unknown, loading, and
failed collapsed into numbers, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SPD1 | Manager verdict adopting this speed process | Manager, UI/UX |
| SPD2 | One speed family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SPD3 | Identity, subject, speed value, counted quantity, direction, side, interval, sample points, inclusions, derivation basis, source, unit, rounding, quality, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| SPD4 | Subject identity and speed in words beside the speed-bearing form, never a bare column, meter, or shared label | Frontend #1, QA |
| SPD5 | Measured, declared, unrecorded, anomalous, missing, unknown, loading, and failed speed states named | Frontend #2, Backend |
| SPD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SPD7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| SPD8 | Speed labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SPD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SPD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next speed, traffic, usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap,
sampling, evaluation, trigger, arming, disarming, firing,
threshold, spike, alert, watchdog, schedule, failover,
fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair,
restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime,
downtime, agent-status, or tunnel-alerting change so variant,
subject, speed value, counted quantity, direction,
side, interval, sample points, inclusions, derivation, source,
unit, rounding, smoothing, quality, freshness, evidence gaps, and change apply
from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
