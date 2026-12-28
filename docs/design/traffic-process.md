# Traffic process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (traffic presentation, naming,
variants, identity/subject/flow-quantity/counted-basis/
direction/side/path/window/inclusions/attribution/source/
rounding/quality/freshness/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs traffic itself: one published, governed
account of flow that moved for a named subject over a named
path and window — for example a server's live received and
sent rates beside its lifetime total, a throughput chart
derived from cumulative counters, server traffic history
retained for seven days, a datacenter's today/7d/30d traffic,
a tunnel's wire or payload channel, or a topology's share of
wire traffic today. It carries a published identity, subject,
flow quantity, the counted basis it is read against (wire,
payload, physical interface counter, tunnel counter, or
derived interval), direction, side, path, window, what the
flow count includes and excludes, how flow is attributed to
the subject (physical total, current tunnel assignment,
datacenter rollup, or external report), source and clock,
unit and rounding, the zero-flow and unrecorded-flow cases,
counter-reset and glitch handling, data quality and gaps,
freshness, evidence gaps, residual risk, and how the account
changes or is superseded. It is distinct from usage, the
quantity a subject consumed rather than the flow that moved;
from billable, the quantity charged for; from wire, the
carrier's real bytes; from payload, the useful bytes inside
the carrier; from overhead, the excess account; from a
coefficient, ratio, percent, fraction, share, or rate
rendering, a factor, relationship, or speed rather than a
flow account (a rate may present traffic only with its
interval and counter basis named); from a total, count, or
average with no flow boundary stated; from quota, limit, and
capacity, bounds traffic may be judged against; from price,
invoice, and charge amounts; from a sample or sampling; from
evaluation; from healthy, unknown, stale, empty, loading, and
failed, states traffic must never imitate; from eligibility
and scope; from weight, the configured distribution rule
rather than flow that moved; from rerouting and failover, a
path decision rather than a flow account; and from a dash,
zero, blank, meter, bold number, sparkline, quiet summary, or
absent value, renderings that state no traffic account.
Traffic presentation governs the flow itself: identity,
subject, flow quantity, counted basis, direction, side, path,
window, inclusions, attribution basis, source, rounding,
quality, freshness, evidence gaps, residual risk, and change.
A traffic heading was not automatically a governed account
stated, a zero was not unrecorded, a flat sparkline was not
proof nothing moved, a cached total was not live flow, a
weight was not a share of flow that moved, evidence for one
subject was not traffic for its neighbours, and silence,
delay, repeated attempts, or an unverified override never
prove traffic is measured, declared, unrecorded, complete, or
absent by themselves; that judgement is published, never
assumed, and traffic is never dressed as healthy alone,
unknown alone, zero alone, a prediction, recovery, or a cure.
It changes no surface, implements nothing, declares no
traffic account, and claims no sign-off. Open pull requests
are pending and receive no credit; only merged `dev` evidence
counts.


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
| Traffic presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared traffic treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Traffic identity, subject, flow quantity, counted basis, direction, side, window, inclusions, attribution basis, source, clock, rounding, quality, freshness, evidence gaps, residual risk, change, and traffic semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a traffic account on its own say-so, and no
owner treats another owner's silence as proof traffic is
measured, declared, unrecorded, complete, or absent. QA only
verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope.
Backend publishes the identity, subject, flow quantity,
counted basis, direction, side, window, inclusions,
attribution basis, source, clock, rounding, quality,
freshness, evidence gaps, residual, and change rules; UI/UX
states how measured, declared, window-bound, aggregate,
unrecorded, anomalous, missing, unknown, loading, failed,
empty, and stale traffic are presented, named, and reached.
Neither may invent the other's half: traffic presentation
never states a flow quantity, counted basis, window,
side, inclusion rule, attribution basis, or rounding
Backend did not publish, and no surface presents a column, a
meter, a reset button, or an unavailable word as a governed
traffic account in a way another surface contradicts. A secret
beside a traffic-bearing surface is never traffic text, and no
credential, token, private key, or webhook secret is ever
rendered to prove a quantity moved.

## 2. Traffic on merged `dev` today

No traffic component ships, and whether a number is a live
rate, a lifetime physical total, an interval derived from
cumulative counters, a seven-day retained history, a
datacenter rollup, a tunnel's wire or payload channel, or a
configured weight is rebuilt surface by surface from
competing dialects. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `traffic`
appears 261 times, `wire` 241, `payload` 116, `overhead` 63,
`traffic`'s near words `usage` 69 and `billable` 44, `quota`
33, `rate` 307, `bytes` 212, `download` 110, `upload` 93,
`received` 13, `sent` 72, and `forced-colors`,
`aria-keyshortcuts`, and `retransmission` appear zero times.
The near words that do appear mean something else: usage is
the consumed quantity, billable is the charged quantity, wire
is the carrier-byte count, payload is the useful-byte count,
and a quota is a bound, never a published flow account with
its subject, direction, side, path, window, inclusions,
attribution basis, source, and rounding. Whether a quiet
number means bytes moved in the last interval, since reliable
collection started, today, over seven or thirty days, or by
a configured distribution rule is carried by adjacency and a
local heading, and no surface names identity, subject, flow
quantity, counted basis, direction, side, path, window,
inclusions, attribution basis, source, rounding, quality,
freshness, evidence gaps, residual risk, and change together
beside the subject.

The dashboard live-traffic card is the first dialect, a rate
and a lifetime total under one traffic name. The card
honestly makes current rates the numbers and the lifetime
total a footnote, shows unknown rates as a dash in the
renderer (`app.js:1466-1476`), reads server traffic only when
its known flag is true and its RX/TX and rate values are
finite and non-negative, derives total as RX plus TX, and
replaces a missing rate or total with the word Unknown
(`app.js:3264-3278`), but which interfaces the physical total
counts, since when the lifetime total accumulated, over what
interval each live rate was measured, and whether RX/TX mean
the same direction on every server role are never named
beside the number, and a browser-cached server total and
history are hydrated on page load with rates nulled
(`app.js:2602-2619`) while the cached account's age is not
stated beside the total it paints.

The throughput chart is the second dialect, traffic derived
in the browser from cumulative counters. It honestly filters
unknown points, names collecting and no-history states in
words (`app.js:2651-2667`), treats a counter drop as a reset
counting nothing and measures climbing back from the prior
high-water mark, and discards intervals above a named
100 Gbit/s glitch bound rather than drawing them as traffic
(`app.js:2669-2707`), but the reset, dip, and glitch rules
live in code comments, the exact interval and sampling
cadence behind each point are not declared beside the chart,
a discarded glitch interval is indistinguishable from a
quiet interval, and the same history feeds a retained
seven-day server-traffic usage card (`app.js:788-789`,
`818-820`) whose topology rows are attributed by current
tunnel assignment and may differ from physical server
traffic, with no mid-window assignment rule declared.

The datacenter and topology surfaces are the third dialect,
traffic as a rollup whose basis changes by row. The mesh
dashboard honestly names traffic for Iran datacenters with
today/7d/30d ranges in FA and EN and an empty state when no
traffic is recorded (`mesh.js:29`, `65`, `135`, `168`, `202`,
`264`, `612-628`), and topology rows honestly name traffic
today beside billable download and upload (`mesh.js:973-977`,
`989`) and a tunnel's wire RX bytes in the weight table
(`mesh.js:1170`), but why one direction is billable and the
other is upload, which side counted each, what today and the
7d/30d windows exactly bound, and how a datacenter rollup
relates to the physical server total are never declared, and
the chart's per-datacenter values carry no counted basis
beside the bars (`mesh.js:670-705`).

The tunnel traffic channel is the fourth dialect, one
traffic title over two counted bases. It honestly defines
wire as the carrier's real bytes and payload as the useful
bytes in FA and EN, distinguishes a tunnel's wire traffic
today over the whole topology's from its configured weight
(`meshtabs.js:85`, `88`), keeps 7d/30d traffic across
re-renders (`meshtabs.js:774`, `1350`, `1449-1453`), and
honestly notes an absent window is unknown, not zero traffic
(`meshtabs.js:1594`), but the share definition lives in a
`title` (`meshtabs.js:1772`), the channel toggle's pressed
state and the exact window boundaries are not declared
beside the tiles, and a dash for a missing share
(`meshtabs.js:1656`) does not say whether the topology total,
the tunnel count, or the window itself was unrecorded.

The topology sparkline, weight, and reroute surfaces are the
fifth dialect, traffic as shape, rule, and path decision.
The sparkline honestly names a server's last-24h hourly
traffic from the agent-layer rollup and stays flat and dim
when the window carries no traffic (`topology.js:835-840`),
the table honestly heads a today-traffic column beside
weight (`topology.js:1582`), and FA/EN copy honestly names
traffic weight as a round-robin ratio and rerouting client
traffic on tunnel drop (`i18n-fa.js:931-932`, `941`), but a
flat sparkline does not distinguish zero flow from an
unrecorded window, weight beside today traffic invites
reading the configured rule as flow that moved, and a
reroute announcement states where traffic will go without
the flow account of what moved before, during, and after the
path change.

## 3. The traffic contract

- **Traffic must earn its authority.** Traffic is presented
  as effective only at a strength that names a real,
  Backend-published identity, subject, flow quantity and
  the counted basis, direction, side, window,
  inclusions, attribution basis, source, clock, rounding,
  quality, freshness, evidence gaps, residual risk, and change
  rules, and a manager verdict records why that variant,
  rather than a billable quantity alone, a meter alone, a
  qualitative claim, an empty state, or direct labelling,
  carries the meaning. Traffic presentation never creates a
  flow quantity, counted basis, window, side,
  inclusion rule, attribution basis, or rounding Backend
  did not publish, never declares a flow from one number,
  heading, label, silence, delay, or repeated attempts, never
  extends one traffic account to a neighbouring tunnel,
  engine, datacenter, session, cache entry, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or
  refresh alone. Presenting billable as flow, an unavailable word
  as verified empty, a reset volume as a lifetime total, a
  dash as unrecorded stated, a zero flow as unrecorded,
  over-quota traffic as exactly full, silence as traffic
  acknowledgement, a loading account as already moved, no
  record as one or as missing, a neighbour's flow as this
  subject's flow, and a subject outside the window as
  healthy are forbidden.
- **One family, named variants, declared semantics.** Traffic
  is exactly one of: measured traffic (flow quantity and
  counted basis both counted for a named subject,
  direction, side, and window, inclusions and coefficient
  treatment named); declared traffic (a value published by a
  named upstream channel or authority, unit or its absence
  named, never measured by its presence); window-bound
  traffic (a measured account bound to a named
  window and row kind, counted quantities and the
  usage-versus-billable split named); aggregate traffic (a
  measured account summed or derived across named subjects or
  attribution rules named); unrecorded traffic (no
  flow quantity recorded, declared in words, never a dash
  or a zero); or no traffic, declared as such (not
  applicable, or nothing moved, in words). Each variant
  states its subject, flow quantity, counted basis,
  direction, side, window, inclusions, attribution basis,
  source, and rounding in the same declaration and is never a
  second badge, dash, or bold number in traffic clothing.
- **Measured, declared, window-bound, aggregate, unrecorded,
  anomalous, missing, unknown, loading, failed, empty, and
  stale are twelve facts.** A counted flow quantity, a
  published declaration, a window-bound account, a summed or
  derived account, no value recorded, a flow quantity
  above its counted basis or a over-quota excess, no
  value present, a question presently unanswerable, a read
  still in flight, a read that ended in error, a successful
  read that found nothing, and an old answer of known age are
  each named in words and never collapsed into one dash, one,
  bold number, pill, dot, toast, or absence. Collecting,
  insufficient, paused, stopped, enrolment-pending, expired,
  superseded, queued, waiting, remaining, recurred, shared,
  unreported, and unread are distinct further facts, traffic
  is never dressed as safe or as healthy without the
  published record, and traffic never masks degraded, down,
  cut, expired, revoked, or not-serving — those facts are
  named beside it, including an alert that was already open
  for a measured subject.
- **One traffic, one traffic record.** The same traffic
  keeps one declared subject, flow quantity, counted
  counterpart, direction, side, window, inclusions,
  attribution basis, source, and rounding on card, table,
  chart, list, tooltip, and copied report, or the difference
  is a declared variant with its rule named in words where the
  values are compared. A today KPI beside a monthly column
  under one label, a dash beside its subject, an unavailable
  word beside a missing window, a physical server total
  beside topology-attributed traffic, and a subject with flow on one
  surface and excluded on another are forbidden without that
  declaration; `title` alone is never the traffic account. A
  repeated traffic states whether it is one account
  continued, several accounts, or a re-measurement after new
  evidence, never a number whose rule is unstated.
- **Traffic is a Backend fact, and says so.** A subject,
  flow quantity, counted basis, direction, side,
  window, inclusion rule, attribution basis, source, and
  rounding run on the exact Backend-published clock, records,
  and rules, never on a browser timer, a toast arrival time, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or an unaccepted offer,
  and the surface names that basis — and what backing up,
  restoring, rolling back, reconnecting, starting, cancelling,
  purging, or deleting the subject does to the traffic
  record — in words where a traffic label could appear to
  contradict the evidence. Quantities, windows, sides,
  inclusions, attribution basiss, sources, and rounding
  are Backend facts and are never decided by a browser
  default, a list length, a chart rescale, or a refresh habit.
  A browser fallback value is named as a browser fallback,
  with its storage and restart behaviour, and is never dressed
  as subject traffic.
- **Traffic, loading, and failed are three states.** An
  unreported subject, flow quantity, counted basis,
  direction, side, window, inclusion rule, coefficient
  treatment, source, rounding, quality, or evidence gap is
  named in words and never a bare dash, a hidden ratio, an
  empty plan, a value the browser supplies, or a silently
  swallowed fetch; a failed traffic read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale number dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — dashboard surface with subject,
  window, and flow quantity reachable, topology surface
  with subject and attribution declared apart, tunnel
  surface with subject and resource declared apart, billing
  surface with subject, window, and usage-versus-billable
  declared apart, quota surface with subject, bound, and
  reset declared apart, or cross-check surface with subject,
  both sources, and difference declared apart — with its keyboard
  model stated once; the same traffic never has a current
  record on one surface, merely stale on another, and absent
  on a third without a verdict recording why. Acting on a
  traffic state states whether it re-measures, widens,
  narrows, resets, or deletes, what evidence it re-reads, and
  what stop and rollback do to the account, before the
  operator commits; a destructive removal confirms with focus
  on Cancel and names the account it withdraws. A manual entry
  control, where one exists, is named as manual and its value
  is never dressed as automatically measured.
- **Traffic is a promise kept in words.** A subject, flow
  quantity, counted basis, direction, side, window,
  inclusion rule, attribution basis, source, rounding, or
  change rule is never changed without the old and new rules
  both named in words before the change, and a past
  row keeps the traffic state it was measured under; a
  partial rule names which subjects moved and which did not,
  an empty or invalid traffic field is unset in words, never
  parsed as one, zero, unrecorded, missing, or a default, and
  an open, failed, expired, or closed traffic account is a
  named state, never a silent absence. A declared traffic
  state is part of the value: card, table, chart, list, and
  copied report carry one traffic under one declared traffic
  record, and traffic presentation never turns a ratio into
  an evaluation or a pending confirmation into a declared
  account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, flow quantity,
  counted basis, direction, side, window, inclusions,
  attribution basis, source, rounding, quality, and state;
  a dashboard traffic names its subject, window, and flowed
  quantity, a topology traffic its subject and attribution apart,
  a tunnel traffic its subject and resource apart, a billing
  traffic its subject, window, and billable counterpart apart, a
  quota traffic its subject, bound, and reset apart, an engine
  traffic its subject and resource apart, a panel traffic its
  browser fallback apart, a cross-check traffic its subject and
  both sources, and a secret beside a
  traffic-bearing surface is never traffic text. A traffic
  account is never auto-corrected by a decision; forcing a
  traffic declaration, re-measurement, reset, or removal is a
  separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Traffic text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Measured,
  declared, window-bound, aggregate, unrecorded, anomalous,
  missing, unknown, loading, failed, empty, stale, warning,
  and critical states are never carried by accent colour,
  badge, dot, ring, glyph, bold weight, or disabled styling
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical traffic values stay one token
  isolated in `<bdi>` under Q4, subject and quantity words
  stay with them, and no mirroring reverses flow and
  counted, RX and TX, download and upload, before and after,
  start and end, Iran and foreign, or inside and outside the
  tunnel. Fixed agent order under D4 is never re-sorted by a
  traffic state.
- **Traffic keeps its identity and actions.** Each
  traffic-bearing subject or chart names its subject in
  words, its flow quantity, counted basis, direction,
  side, window, inclusions, attribution basis, source, and
  rounding are stated beside it and never by colour, glyph, or
  bold weight alone, and any action inside or beside a
  traffic-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No traffic option,
  subject, quantity, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A traffic-bearing
  subject wraps with its surface without clipping subject,
  flow quantity, counted basis, direction, side,
  window, inclusions, attribution basis, source, rounding,
  quality, freshness, change, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating traffic surface is a named variant
  with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, traffic
  identity and state survive in system colours and words;
  under reduced-motion, a traffic-bearing word still updates
  in words without moving content or implying an account that
  has not been accepted.

## 4. Proposal gate

Every traffic change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a traffic count
alone, a quality pill alone, a qualitative claim, an empty
state, or direct labelling cannot carry the meaning as well;
the traffic identity, subject, flow quantity, counted
counterpart, direction, side, window, inclusions, coefficient
treatment, source, clock, rounding, quality, freshness,
evidence gaps, residual risk, change, and traffic semantics
as published by Backend, including what happens on loss,
pending, partial rule, refusal, open-ended exposure, rollback,
and re-verification and when the traffic state takes effect;
the variant and its presentation pattern and measured/
declared/window-bound/aggregate/unrecorded/anomalous/missing/
unknown/loading/failed/empty/stale rule; the surfaces and
sections affected; the traffic and call-site count counted on
merged `dev` before the change, script-injected markup
included; traffic wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing traffic to fake a declared account,
hide an uncounted subject or quantity, overwrite an account
silently, spend a confirmation window silently, declare a
value without its evidence path, or carry state is forbidden.
No data, state, rule, or effect is invented here; an
unreturned traffic account stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Traffic proof, every change

Proof is per surface, never per traffic state in isolation,
in FA and EN, light and dark.

- Every traffic state actually takes effect with its declared
  variant and semantics: the declared subject, flow
  quantity, counted basis, direction, side, window,
  inclusions, attribution basis, source, and rounding are
  present at that call site, verified in the rendered layout,
  not assumed from the control name.
- The traffic state is announced with its subject and state;
  subject, flow, counted, measured, declared, window-bound,
  aggregate, unrecorded, anomalous, missing, unknown, loading,
  failed, empty, stale, and current read in words, and empty,
  loading, and failed states are named, never an exact value,
  a bare dash, a bare question mark, a supplied one, a
  supplied zero, a hidden ratio, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: flow quantity
  exactly equal to its counted basis, zero flow with
  counted bytes present, flow recorded as exactly zero,
  zero counted and zero flow, flow above its counted basis, a
  over-quota excess, flow of exactly zero beside
  unrecorded traffic, one subject measured, one subject
  excluded, an unavailable word beside a missing window,
  a reset volume beside an unreset total, evidence
  expected but none taken, a subject added while the checker
  runs, monitoring off beside a measured subject, a manual
  entry beside automatic measurement, a browser fallback
  beside a server value, an alert already open for a measured
  subject, and across a re-measurement render the declared
  state, verdict, and label, a traffic claim follows exactly
  the declared rule, a partial rule names every subject's
  state, confirmation expiry rolls back in words, a failed
  read names which part of the account still stands, and one
  traffic keeps one traffic record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  flow/counted, RX/TX, start/end, giver/receiver,
  sent/received, preserved/deleted, Iran/foreign, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, flow
  quantity, counted basis, direction, side, window,
  inclusions, attribution basis, source, rounding,
  quality, freshness, change, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  traffic state; removing colour, badge, and bold styling
  loses no information.
- Focus preserves update and re-render; traffic controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and a traffic change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  traffic-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never traffic acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the traffic
   call sites counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared traffic
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both plans;
   the traffic never silently shrinks, and a removed dialect
   needs scripted proof of no flow on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same traffic accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single baseline for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of no
  flow, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Traffic state and empty text follow the same rule; no
  traffic or state word is baked into markup in one language
  only, and the existing FA rendering of traffic, wire,
  payload, usage, and billing wording is reconciled through
  that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Traffic for a subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No traffic change waives either gate; a
  destructive action beside a traffic-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no traffic label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection traffic pattern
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
one traffic score. A traffic change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, flow quantity, counted basis,
direction, side, window, inclusions, attribution basis,
source, rounding, quality, freshness, evidence gaps, residual
risk, change, and identity in words, C4 traffic state,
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
and identity, traffic state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries live-rate, lifetime-total, derived-chart,
retained-history, datacenter-rollup, tunnel-channel,
sparkline, weight, and reroute dialects with no declared
identity, subject, flow quantity, counted basis, direction,
side, path, window, inclusions, attribution basis, source,
rounding, quality, freshness, evidence gaps, or residual
risk, a cached total painted without its age, reset and
glitch rules living in code comments, topology attribution
by current assignment with no mid-window rule, a share
definition only in a `title`, and a flat sparkline that does
not distinguish zero flow from an unrecorded window, with
measured, declared, unrecorded, anomalous, missing, unknown,
loading, and failed collapsed into numbers, dashes, absence,
or swallowed reads and no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| TFC1 | Manager verdict adopting this traffic process | Manager, UI/UX |
| TFC2 | One traffic family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| TFC3 | Identity, subject, flow quantity, counted basis, direction, side, window, inclusions, attribution basis, source, rounding, quality, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| TFC4 | Subject identity and traffic in words beside the traffic-bearing form, never a bare column, meter, or shared label | Frontend #1, QA |
| TFC5 | Measured, declared, unrecorded, anomalous, missing, unknown, loading, and failed traffic states named | Frontend #2, Backend |
| TFC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| TFC7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| TFC8 | Traffic labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| TFC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TFC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next traffic, usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap,
sampling, evaluation, trigger, arming, disarming, firing,
threshold, spike, alert, watchdog, schedule, failover,
fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair,
restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime,
downtime, agent-status, or tunnel-alerting change so variant,
subject, flow quantity, counted basis, direction,
side, window, inclusions, attribution basis, source,
rounding, quality, freshness, evidence gaps, and change apply
from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
