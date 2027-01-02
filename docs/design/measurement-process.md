# Measurement process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (measurement presentation,
naming, measurement variants, subject/method/sample/window/
precision/age/state presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every measurement shown to an operator — a value claimed to
have been observed: doctor RTT, loss, jitter, MTU and
throughput results, live traffic and link rates, agent
vitals, link-history aggregates, dashboard hero latency, and
benchmark pair and method-board results. It is distinct from
the probe process, which governs sending traffic to obtain a
result; measurement governs what the resulting number may
claim: its subject, method, sample, window, unit basis,
precision, aggregation, and age. It changes no surface,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Measurement presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared measurement treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Measurement identity, subject, endpoints, method, sample, window, unit basis, aggregation, age, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
was measured, on which subject and endpoints, by what method,
over what sample and window, in what unit basis, aggregated
how, and when; UI/UX states how that measurement is
presented, named, and reached. Neither may invent the other's
half: a measurement never states a method, sample, window,
precision, or age Backend did not publish, and no measured,
stale, or unmeasured state is derived from a browser timer, a
browser default, or a guess that silence probably means zero.

## 2. Measurement on merged `dev` today

No measurement component ships, and measurement meaning is
rebuilt per surface under competing words and precisions.
Across the eleven panel script, markup, and style files
checked, `measure` appears 44 times, `measured` 25,
`measurement` 16, `Not measured` 6, `sample` 33, and
`average` once, while `median`, `percentile`, `precision`,
and `forced-colors` are all zero; whether a number is one
reading, an average, a minimum across peers, a counter
difference, or a cached result is carried by adjacency,
local labels, and styling. Rounding is local too: `toFixed`
appears 133 times and `Math.round` 96, with no declared rule
for which precision a measurement keeps.

The doctor suite is the fullest grammar and still local. It
honestly names inside-the-tunnel versus peer-public-IP
targets, received/sent beside loss, and not-measured versus
no-reply (`app.js:8350-8372`) — the honest exception proving
subject and sample can be stated. Yet the same suite prints
average RTT and min/max to one decimal, jitter to two, loss
to none, and throughput to one (`app.js:8353-8364`,
`8396`), an unreported loss or jitter renders as zero
through `|| 0` (`app.js:8361-8362`), tested throughput with
no reported value renders `0.0 Mbps` (`app.js:8396`), and
the warning points beside those measurements — loss above
15 or 2, jitter above 25, average RTT above 250, throughput
above 50 or 15 Mbps — are decided in the browser
(`app.js:8368-8372`, `8403-8406`), so precision and verdict
are surface habits, not declared measurement semantics.

Live rates are a second grammar of counter arithmetic. The
traffic card honestly keeps unknown rates null and shows a
dash rather than a fabricated zero (`app.js:1465-1476`),
and link rate is honestly derived from the server's
`counters_at` timestamp rather than the browser clock, with
a repeated reading held and forced idle after 30 s
(`app.js:1617-1633`) — the honest exception proving the
window can be stated. But the window itself is never named
beside the rate, the idle rule is invisible, formatters
divide by 1024 while labelling `KB/s` and `MB/s`
(`app.js:2564-2577`), a second `fmtRate` with different
zero behaviour lives in another scope (`app.js:12106-12111`),
and agent vitals pass `wire_rx_bps` through a byte formatter
plus `/s` (`meshtabs.js:1675-1680`), so the unit basis
beside the value is never declared.

Aggregates are a third grammar computed in the browser. The
dashboard hero silently takes the minimum latency across
peers, falling back from ICMP ping to healthy-session
`latency_ms`, then to the carrier, then to the matrix, and
rounds the winner to a whole millisecond (`app.js:3252-3262`),
so the subject whose latency is shown changes without a
word and a minimum wears the label of a measurement. Link
history honestly names its sample count beside average, max,
and up-percent (`app.js:5507-5509`), but the average and max
are computed in the browser over returned points, no point
is `n/a`, and a failed history read is swallowed in an empty
catch (`app.js:5493-5511`), so stale, unmeasured, and
unread share one picture. Agent vitals name the sample time
beside rates (`meshtabs.js:1679-1680`), yet latency and loss
appear only when above zero (`meshtabs.js:1670-1671`), so a
measured zero, an unmeasured value, and an unreported one
are one absence.

Benchmark results are a fourth grammar of bare precision.
Pair rows honestly gate every cell on a measured, non-legacy
ok row (`app.js:10221-10222`), but loss, jitter, and RTT
print to two decimals with no sample, window, or age beside
them, and every non-ok row collapses to the same bare dash.
The method board rounds latency to two decimals inside
`<bdi>` (`app.js:10442`) — the honest direction exception —
while its throughput hides a measured zero behind the same
dash as unmeasured, and its reachability word can still be a
raw token explained only in `title` (`app.js:10439`).
`title=` appears 114 times across the checked files, with no
declared rule for which signal a measurement uses.

## 3. The measurement contract

- **A measurement must earn its number.** Measurement is
  presented only when it names a real, Backend-published
  subject and endpoints actually observed and a manager
  verdict records why that variant, rather than a state word,
  a count, or direct labelling, carries the meaning. A
  measurement never creates a subject, method, sample,
  window, unit basis, aggregation, precision, or age Backend
  did not publish, never substitutes for a heading, caption,
  or empty state, and operational status is never carried by
  measurement alone. Inventing a measurement dialect per
  section, and calling a configured limit, a claimed effect,
  or a cached result the same measurement without a
  published observation rule, are forbidden.
- **One family, named variants, declared semantics.**
  Measurement is exactly one of: point measurement (one
  reading of a named subject, method and age named); windowed
  measurement (a value over a named sample or time window,
  aggregation named); counter-derived measurement (a rate or
  total from named counters, reading timestamps named);
  aggregate measurement (a value over named subjects,
  denominator and aggregation named); or benchmark
  measurement (a result from a named pair and method, run
  age named). Each variant states its subject, endpoints,
  method, sample or window, unit basis, precision, and age
  in the same declaration and is never a second toast, badge,
  or bare number in measurement clothing.
- **Measured, stale, and unmeasured are three facts.**
  Measured is a completed observation with its sample, stale
  is an older observation shown with its age, and unmeasured
  is a subject with no observation; each is named in words
  and never collapsed into one dash, badge, or absence. A
  measured zero is never unmeasured, an unreported value is
  never zero, a minimum across subjects is never one
  subject's measurement, and a measurement never masks down,
  check failure, or not-serving — those facts are named
  beside it.
- **Subject, method, sample, window, and age are stated in
  words, never a bare number.** Every measurement names its
  subject, endpoints, method, sample or window, unit with
  its bit/byte and decimal/binary basis, aggregation, and
  age in FA and EN beside the value, not only in a toast or
  report after it ("measurement: inside the tunnel to the
  peer; 10 sent, 10 received; sampled 2 min ago"), and any
  badge only reinforces the word. Subject, method, sample,
  window, unit basis, aggregation, age, and warning points
  are Backend facts and are never decided by a browser
  timer, a browser average, or a hardcoded threshold;
  `title` alone is never the measurement.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable measurement, method, sample, or
  age is named in words and never a bare dash, a hidden
  hint, an empty status, or a silently swallowed fetch; a
  failed read names the failure and the retry and never
  leaves a stale measurement dressed as current, and a
  cached value shown before fresh data is never shown as
  fresh. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — inline value with its declaration,
  table cell with its column declaration, or read-only
  summary — with its keyboard model stated once; the same
  measurement is never a two-decimal cell on one surface and
  a rounded hero number on another without a verdict
  recording why. Re-measuring states whether it replaces the
  shown value immediately, on completion, or on expiry, what
  sample it takes, and what stop does, before the operator
  commits; a destructive action beside a measurement
  confirms with focus on Cancel.
- **Precision and absence keep their meaning.** Measured,
  stale, unmeasured, no-reply, stopped, serving, down, not
  applicable, and unreported are different facts, each named
  in words; none is encoded only as 0, an empty field, a
  missing row, a bare dash, or a default the browser
  supplies. Declared precision is part of the measurement:
  card, table, chart, and copied report carry one value at
  one declared precision, rounding never silently promotes
  an unreported value to zero or a small value to a verdict,
  and a value below display precision is named as such, not
  printed as exact zero.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, method, sample,
  window, unit basis, and state; a percent is named with its
  denominator and never silently replaces sent/received, an
  aggregate names the subjects it sums, a rate names the
  counter readings it divides, and a secret beside a
  measurement is never measurement text.
- **Type and colour come from tokens only.** Measurement
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Measured, stale, unmeasured,
  no-reply, and warning states are never carried by accent
  colour, badge, dot, or glyph alone; the state reads in
  words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical measurement values stay one
  token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses measured
  and stale, sent and received, numerator and denominator,
  Iran and foreign, inside and outside the tunnel, or
  download and upload. Fixed agent order under D4 is never
  re-sorted by a measurement.
- **A measurement keeps its identity and actions.** Each
  measurement names its subject in words, its method, sample,
  window, and age are stated beside it and never by colour
  or glyph alone, and any action inside or beside a
  measurement is a real control keeping the 32px
  fine-pointer and 44px touch floors. No measurement option,
  subject, or exact value is reachable only by hover or
  `title`.
- **Size and survival are declared.** A measurement wraps
  with its surface without clipping subject, method, sample,
  window, age, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating measurement is a named variant
  with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, measurement
  identity and state survive in system colours and words;
  under reduced-motion, measurement changes still without
  moving content or implying a fresh observation that did
  not happen.

## 4. Proposal gate

Every measurement change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a count, or direct labelling cannot carry the
meaning as well; the measurement identity, subject,
endpoints, method, sample, window, unit basis, aggregation,
precision, and age semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the measurement takes effect; the
variant and its presentation pattern and
measured/stale/unmeasured rule; the surfaces and sections
affected; the measurement and call-site denominator counted
on merged `dev` before the change, script-injected markup
included; measurement wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not measured. Repurposing a measurement to fake
evidence, hide a pending change, widen method silently, or
carry state is forbidden. No data, threshold, or effect is
invented here; an unproven measurement stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Measurement proof, every change

Proof is per surface, never per measurement in isolation, in
FA and EN, light and dark.

- Every measurement actually takes effect with its declared
  variant and semantics: the declared subject, endpoints,
  method, sample, window, unit basis, precision, and age are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The measurement is announced with its subject and scope;
  measured, stale, and unmeasured read in words, and empty,
  loading, and failed states are named, never a stale value,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  measured/stale, sent/received, numerator/denominator, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, method,
  value, sample, age, consequence, or action control is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  measurement; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; measurement controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  measurement change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  measurement transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never measurement acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared measurement
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Measurement state and empty text
  follow the same rule; no measurement or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A measurement inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No measurement change waives either gate; a
  destructive action beside a measurement still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no measurement labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection measurement pattern is
  introduced under D1.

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
one measurement score. A measurement change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, method, and identity in words, C4 measurement,
transitions, and named states stated, C5 direction and values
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
the only pass; family and semantics, method and identity,
measurement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries a doctor suite whose unreported values render
as zero beside browser-decided warning points, live rates
whose window and unit basis are never named, a hero minimum
across peers wearing one subject's label, history aggregates
computed in the browser with swallowed read failures, vitals
that hide a measured zero, and benchmark cells at bare
two-decimal precision, with unknown, loading, and failed
collapsed into dashes or absence and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| MEA1 | Manager verdict adopting this measurement process | Manager, UI/UX |
| MEA2 | One measurement family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| MEA3 | Subject, endpoints, method, sample, window, unit basis, aggregation, precision, age, and warning-point declared for every variant, FA and EN | Frontend #1, Backend |
| MEA4 | Subject identity, method, sample, window, and age in words beside the value, never a bare number | Frontend #1, QA |
| MEA5 | Unknown, loading, and failed measurement states named | Frontend #2, Backend |
| MEA6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| MEA7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| MEA8 | Measurement state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| MEA9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| MEA10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next point, windowed, counter-derived,
aggregate, or benchmark measurement change so variant,
subject, method, sample, window, and age apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
