# Wire process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (wire presentation, naming,
variants, identity/subject/wire/payload-counterpart/direction/
side/window/inclusions/source/rounding/freshness/evidence-gap/
residual/refusal presentation, keyboard and touch behaviour, and
visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs wire itself: one published, governed
account of the carrier's real bytes a named subject moved — for
example a tunnel's wire download and upload today, a topology's
wire rates, a billing row's wire download for a month, a
dashboard aggregate split between the Iran and foreign sides, or
a tunnel whose wire channel is the default because no payload
bytes were recorded. It carries a published identity, subject,
wire bytes, the payload counterpart they are read against,
direction, side, window, what the wire count includes and
excludes (payload, headers, retransmissions, keepalives, and
control traffic), source and clock, unit and rounding, the
zero-wire and unrecorded-wire cases, the wire-below-payload
anomaly, freshness, evidence gaps, residual risk, and how the
account changes or is superseded. It is distinct from payload,
the useful bytes inside the carrier rather than the carrier's
real bytes; from overhead, the excess account wire feeds but
never the wire itself; from a ratio, coefficient, percent,
fraction, share, or rate rendering, a relationship or
presentation form rather than the counted carrier bytes; from a
total, count, or average with no carrier-byte boundary stated;
from quota, limit, and capacity, bounds wire may be judged
against; from billable and usage counts, charged or consumed
quantities that may differ from carrier bytes; from a sample or
sampling; from evaluation; from healthy, unknown, stale, empty,
loading, and failed, states wire must never imitate; from
eligibility and scope; from the transport appearance a censor
sees on the wire, a protocol description rather than counted
carrier bytes; from WireGuard, an engine name rather than a byte
account; from wiring code up, an implementation verb rather than
a published account; and from a dash, zero, blank, selected
toggle, quiet summary, or absent value, renderings that state no
wire. Wire presentation governs the carrier bytes themselves:
identity, subject, wire, payload counterpart, direction, side,
window, inclusions, source, rounding, freshness, evidence gaps,
residual risk, and change. A selected Wire button was not
automatically a governed account stated, a zero was not
unrecorded, a transport tag was not counted carrier bytes, a
wire column was not a governed account, evidence for one subject
was not wire for its neighbours, and silence, delay, repeated
attempts, or an unverified override never prove wire is
measured, declared, unrecorded, anomalous, or absent by
themselves; that judgement is published, never assumed, and
wire is never dressed as healthy alone, unknown alone, zero
alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no wire, and claims no
sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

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
| Wire presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared wire treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Wire identity, subject, wire bytes, payload counterpart, direction, side, window, inclusions, source, clock, rounding, freshness, evidence gaps, residual risk, change, and wire semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares wire on its own say-so, and no owner treats
another owner's silence as proof wire is measured, declared,
unrecorded, or absent. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity,
subject, wire bytes, payload counterpart, direction, side,
window, inclusions, source, clock, rounding, freshness,
evidence gaps, residual, and change rules; UI/UX states how
measured, declared, unrecorded, anomalous, missing, unknown,
loading, failed, empty, and stale wire are presented, named,
and reached. Neither may invent the other's half: wire
presentation never states a wire count, payload count, window,
side, inclusion rule, or rounding Backend did not publish, and
no surface presents a channel toggle, a column, a transport
tag, or an engine name as a governed wire account in a way
another surface contradicts. A secret beside a wire-bearing
surface is never wire text, and no credential, token, private
key, or webhook secret is ever rendered to prove wire was
counted.

## 2. Wire on merged `dev` today

No wire component ships, and whether a number is counted
carrier bytes, a billing-period download, a rate, a transport
appearance, or an engine name is rebuilt surface by surface
from competing dialects. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `wire`
appears 241 times, `payload` 116, `overhead` 63, `traffic`
261, `bytes` 212, `download` 110, `upload` 93, `usage` 69,
`billable` 44, `quota` 33, `retransmission` zero, and
`forced-colors` and `aria-keyshortcuts` appear zero times. The
near words that do appear mean something else: payload is the
useful-byte count, overhead is the excess account, billable is
the charged count, and a transport tag is a protocol
description, never a published carrier-byte account with its
subject, direction, side, window, inclusions, source, and
rounding. Whether a quiet number means carrier bytes were
counted over a named window, charged for a billing month,
sampled as a rate, derived as a remainder, or merely named in
code is carried by adjacency and a local heading, and no
surface names identity, subject, wire, payload counterpart,
direction, side, window, inclusions, source, rounding,
freshness, evidence gaps, residual risk, and change together
beside the subject.

The tunnel channel toggle is the first dialect, an honest
definition and a default left to a selected button. The surface
honestly defines wire as the real bytes moved over the tunnel
carrier in FA and EN (`meshtabs.js:91`), honestly switches the
tiles and the chart between the wire and payload channels
(`meshtabs.js:1484-1486`, `1536`, `1648`), honestly falls back
to wire when no payload bytes were recorded
(`meshtabs.js:1641-1647`), honestly shows the definition beside
the toggle (`meshtabs.js:1775`), and honestly names the
last-updated clock beside the wire rates
(`meshtabs.js:1675-1680`), but the Wire button itself is a bare
English label with no pressed state declared
(`meshtabs.js:1763`), a recorded zero wire and an unrecorded
tunnel are never separated in words, and which bytes count as
carrier bytes — headers, retransmissions, keepalives, control
traffic — which side counted them, and the exact window
boundaries are never named.

The topology, engine, and tunnel tables are the second
dialect, wire columns beside payload columns with no account
between them. A per-tunnel row renders today wire RX and TX
beside payload RX and TX (`mesh.js:71`, `1020-1021`,
`1027`), a weights row renders one wire download number with
no direction word beside it (`mesh.js:1170`), and a tunnel
totals table renders wire and payload by direction across
today, 7d, and 30d (`mesh.js:1295-1301`), but no row names the
window each column covers beyond a heading, whether RX is
download for every subject and side, what the wire count
includes, or how a missing wire value differs from a zero one.

The KPI and chart surfaces are the third dialect, wire as a
rate and a bar. A tunnel KPI renders wire download and upload
rates beside payload download (`mesh.js:1286-1287`), a grouped
bar chart plots wire download, wire upload, and payload
download per bucket with each value only in a `title`
(`mesh.js:1329`, `1341`, `1355-1357`, `1367-1369`), and a
board formatter honestly calls its unit wire bits per second
(`app.js:10381-10388`) while returning an empty string for a
zero or non-finite rate, but the bucket boundaries, the
sampling behind the rate, and whether an absent bar or an empty
rate is zero, unrecorded, or outside the window are never
stated in words beside the chart.

The billing and dashboard surfaces are the fourth dialect,
wire download beside billable, usage, and a derived remainder.
Datacenter, server, and tunnel billing rows render wire
download from the billable object beside wire upload from the
usage object, payload download, and overhead
(`mesh.js:1742-1747`, `1753-1756`, `1765-1767`;
`meshtabs.js:3840-3844`, `3849-3851`, `3859-3861`), honestly
naming billable download as wire bytes received on the Iran
side in FA and EN (`meshtabs.js:326`; `mesh.js:134`, `263`),
and the dashboard honestly derives the foreign remainder as
wire minus billable Iran-side bytes before turning counter
deltas into rates (`app.js:12390-12404`), but which count each
wire column charges, why one direction reads from billable and
the other from usage, what a zero or absent wire cell means
for the charge, and what happens when the remainder goes
negative are never declared.

The code senses are the fifth dialect, wire as transport
appearance, engine name, and implementation verb. A link's
transport is named what a censor sees on the wire and rendered
as a Wire row (`app.js:7022-7032`, `7538`), WireGuard names an
engine across the panel, and wiring functions attach behaviour
throughout the scripts, honestly as code, but the same word
then carries counted carrier bytes on the next surface with no
declaration separating the senses for the operator reading FA
سیم or روی شبکه or EN Wire.

## 3. The wire contract

- **Wire must earn its authority.** Wire is presented as
  effective only at a strength that names a real,
  Backend-published identity, subject, wire bytes and the
  payload counterpart, direction, side, window, inclusions,
  source, clock, rounding, freshness, evidence gaps, residual
  risk, and change rules, and a manager verdict records why
  that variant, rather than a ratio alone, a transport tag
  alone, a qualitative claim, an empty state, or direct
  labelling, carries the meaning. Wire presentation never
  creates a wire count, payload count, window, side, inclusion
  rule, or rounding Backend did not publish, never declares
  wire from one number, heading, label, silence, delay, or
  repeated attempts, never extends one wire account to a
  neighbouring tunnel, engine, datacenter, session, cache
  entry, or record, never substitutes for a heading, caption,
  or empty state, and operational status is never carried by a
  silent push or refresh alone. Presenting a ratio as the whole
  account, a transport tag as measured, a dash as unrecorded
  stated, a zero wire as unrecorded, wire below payload as
  efficiency declared, a negative remainder as zero, silence as
  wire acknowledgement, a loading account as already counted,
  no record as one or as missing, a counted neighbour as this
  subject measured, and a subject outside the window as
  healthy are forbidden.
- **One family, named variants, declared semantics.** Wire is
  exactly one of: measured wire (wire and payload both counted
  for a named subject, direction, side, and window, inclusions
  named); declared wire (a value published by a named upstream
  channel or authority, unit or its absence named, never
  measured by its presence); billing wire (a measured account
  bound to a named billing period and row kind, counted
  quantities and the billable-versus-usage split named);
  aggregate wire (a measured account summed or derived across
  named subjects or sides, remainder rules named); unrecorded
  wire (no wire bytes recorded, declared in words, never a
  dash or a zero);
  or no wire, declared as such (not applicable, or no carrier
  bytes exist, in words). Each variant states its subject,
  wire, payload counterpart, direction, side, window,
  inclusions, source, and rounding in the same declaration and
  is never a second badge, dash, or bold number in wire
  clothing.
- **Measured, declared, billing, aggregate, unrecorded,
  anomalous, missing, unknown, loading, failed, empty, and
  stale are twelve facts.** A counted carrier-byte count, a
  published declaration, a period-bound account, a summed or
  derived account, no value recorded, wire below payload or a
  negative remainder, no value present, a question presently
  unanswerable, a read still in flight, a read that ended in
  error, a successful read that found nothing, and an old
  answer of known age are each named in words and never
  collapsed into one dash, one, bold number, pill, dot, toast,
  or absence. Collecting, insufficient, paused, stopped,
  enrolment-pending, expired, superseded, queued, waiting,
  remaining, recurred, shared, unreported, and unread are
  distinct further facts, wire is never dressed as safe or as
  healthy without the published record, and wire never masks
  degraded, down, cut, expired, revoked, or not-serving —
  those facts are named beside it, including an alert that was
  already open for a measured subject.
- **One wire, one wire record.** The same wire keeps one
  declared subject, wire, payload counterpart, direction, side,
  window, inclusions, source, and rounding on card, table,
  chart, list, tooltip, and copied report, or the difference is
  a declared variant with its rule named in words where the
  values are compared. A two-decimal tile beside a
  three-decimal KPI, a dash beside its subject, a transport
  tag beside a measured ratio, a billable-object download
  beside a usage-object upload, and a subject measured on one
  surface and excluded on another are forbidden without that
  declaration; `title` alone is never the wire account. A
  repeated wire states whether it is one account continued,
  several accounts, or a re-measurement after new evidence,
  never a number whose rule is unstated.
- **Wire is a Backend fact, and says so.** A subject, wire
  count, payload count, direction, side, window, inclusion
  rule, source, and rounding run on the exact Backend-published
  clock, records, and rules, never on a browser timer, a toast
  arrival time, a string comparison of loaded reports, a source
  enum the browser maps to a friendlier word, or an unaccepted
  offer, and the surface names that basis — and what backing
  up, restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to the
  wire record — in words where a wire label could appear to
  contradict the evidence. Counts, windows, sides, inclusions,
  sources, and rounding are Backend facts and are never decided
  by a browser default, a list length, a chart rescale, or a
  refresh habit. A browser fallback value is named as a browser
  fallback, with its storage and restart behaviour, and is
  never dressed as subject wire.
- **Wire, loading, and failed are three states.** An unreported
  subject, wire count, payload count, direction, side, window,
  inclusion rule, source, rounding, or evidence gap is named in
  words and never a bare dash, a hidden ratio, an empty plan, a
  value the browser supplies, or a silently swallowed fetch; a
  failed wire read names the failure, which part of the account
  still stands, and the retry, and never leaves a stale number
  dressed as current. State text follows the single copy
  system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — tunnel surface with subject, window,
  and counted bytes reachable, topology surface with subject
  and share declared apart, engine surface with subject and
  RX/TX declared apart, billing surface with subject, period,
  and billable-versus-usage declared apart, aggregate surface
  with subject, sides, and remainder declared apart, or record
  surface with subject, missing set, and unreachable reachable
  — with its keyboard model stated once; the same wire never
  has a current record on one surface, merely stale on
  another, and absent on a third without a verdict recording
  why. Acting on a wire state states whether it re-measures,
  widens, narrows, resets, or deletes, what evidence it
  re-reads, and what stop and rollback do to the account,
  before the operator commits; a destructive removal confirms
  with focus on Cancel and names the account it withdraws. A
  manual entry control, where one exists, is named as manual
  and its value is never dressed as automatically measured.
- **Wire is a promise kept in words.** A subject, wire count,
  payload count, direction, side, window, inclusion rule,
  source, rounding, or change rule is never changed without the
  old and new rules both named in words before the change, and
  a past billing row keeps the wire state it was measured
  under; a partial rule names which subjects moved and which
  did not, an empty or invalid wire field is unset in words,
  never parsed as one, zero, unrecorded, missing, or a default,
  and an open, failed, expired, or closed wire account is a
  named state, never a silent absence. A declared wire state
  is part of the value: card, table, chart, list, and copied
  report carry one wire under one declared wire record, and
  wire presentation never turns a ratio into an evaluation or a
  pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, wire, payload counterpart,
  direction, side, window, inclusions, source, rounding, and
  state; a tunnel wire names its subject, window, and counted
  bytes, a topology wire its subject and share apart, an engine
  wire its subject and directions apart, a billing wire its
  subject, period, and coefficient apart, an aggregate wire its
  subject, sides, and remainder apart, a credential wire its
  subject and former scope apart, a panel wire its browser
  fallback apart, a record wire its subject and missing set,
  and a secret beside a wire-bearing surface is never wire
  text. A wire account is never auto-corrected by a decision;
  forcing a wire declaration, re-measurement, reset, or removal
  is a separate, confirmed operator action on the exact subject
  and account.
- **Type and colour come from tokens only.** Wire text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and
  literal state colours are closed. Measured, declared,
  billing, aggregate, unrecorded, anomalous, missing, unknown,
  loading, failed, empty, stale, warning, and critical states
  are never carried by accent colour, badge, dot, ring, glyph,
  bold weight, or disabled styling alone; the state reads in
  words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical wire values stay one token
  isolated in `<bdi>` under Q4, subject and quantity words stay
  with them, and no mirroring reverses wire and payload, RX and
  TX, download and upload, before and after, start and end,
  Iran and foreign, or inside and outside the tunnel. Fixed
  agent order under D4 is never re-sorted by a wire state.
- **Wire keeps its identity and actions.** Each wire-bearing
  subject or chart names its subject in words, its wire,
  payload counterpart, direction, side, window, inclusions,
  source, and rounding are stated beside it and never by
  colour, glyph, or bold weight alone, and any action inside or
  beside a wire-bearing surface is a real control keeping the
  32px fine-pointer and 44px touch floors. No wire option,
  subject, quantity, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A wire-bearing subject
  wraps with its surface without clipping subject, wire,
  payload counterpart, direction, side, window, inclusions,
  source, rounding, freshness, change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating wire surface is a named
  variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  wire identity and state survive in system colours and words;
  under reduced-motion, a wire-bearing word still updates in
  words without moving content or implying an account that has
  not been accepted.

## 4. Proposal gate

Every wire change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a ratio alone, a
transport tag alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the wire
identity, subject, wire, payload counterpart, direction, side,
window, inclusions, source, clock, rounding, freshness,
evidence gaps, residual risk, change, and wire semantics as
published by Backend, including what happens on loss, pending,
partial rule, refusal, open-ended exposure, rollback, and
re-verification and when the wire state takes effect; the
variant and its presentation pattern and measured/declared/
billing/aggregate/unrecorded/anomalous/missing/unknown/loading/
failed/empty/stale rule; the surfaces and sections affected;
the wire and call-site count counted on merged `dev` before the
change, script-injected markup included; wire wording in FA and
EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the
single denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing wire to fake a declared
account, hide an uncounted subject or quantity, overwrite an
account silently, spend a confirmation window silently, declare
a value without its evidence path, or carry state is forbidden.
No data, state, rule, or effect is invented here; an unreturned
wire account stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Wire proof, every change

Proof is per surface, never per wire state in isolation, in FA
and EN, light and dark.

- Every wire state actually takes effect with its declared
  variant and semantics: the declared subject, wire, payload
  counterpart, direction, side, window, inclusions, source, and
  rounding are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The wire state is announced with its subject and state;
  subject, payload, wire, measured, declared, billing,
  aggregate, unrecorded, anomalous, missing, unknown, loading,
  failed, empty, stale, and current read in words, and empty,
  loading, and failed states are named, never an exact value, a
  bare dash, a bare question mark, a supplied one, a supplied
  zero, a hidden ratio, or a silently swallowed read.
- Boundary cases are proven at the boundary: wire exactly equal
  to payload, zero wire with payload present, wire recorded as
  exactly zero, zero payload and zero wire, wire below payload,
  a negative foreign remainder, wire of exactly zero beside
  unrecorded wire, one subject measured, one subject excluded,
  a transport tag beside a measured ratio, a selected channel
  toggle beside a zero-wire tile, evidence expected but none
  taken, a subject added while the checker runs, monitoring off
  beside a measured subject, a manual entry beside automatic
  measurement, a browser fallback beside a server value, an
  alert already open for a measured subject, and across a
  re-measurement render the declared state, verdict, and label,
  a wire claim follows exactly the declared rule, a partial
  rule names every subject's state, confirmation expiry rolls
  back in words, a failed read names which part of the account
  still stands, and one wire keeps one wire record wherever it
  is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no wire/payload,
  RX/TX, start/end, giver/receiver, sent/received,
  preserved/deleted, Iran/foreign, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, wire,
  payload counterpart, direction, side, window, inclusions,
  source, rounding, freshness, change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the wire
  state; removing colour, badge, and bold styling loses no
  information.
- Focus preserves update and re-render; wire controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and a wire change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, wire-bearing
  updates still read in words without moving content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass. Green
CI alone is never wire acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the wire call
   sites counted on merged `dev`, script literals and injected
   markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared wire
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both plans; the
   wire never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same wires; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Wire state and empty text follow
  the same rule; no wire or state word is baked into markup in
  one language only, and the existing FA rendering of wire,
  payload, ratio, and billing wording is reconciled through
  that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Wire for a subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in
  every section until closed with merged evidence. No wire
  change waives either gate; a destructive action beside a
  wire-bearing surface still confirms with focus on Cancel, and
  a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no wire label calls
  a surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection wire pattern is introduced
  under D1. `aria-keyshortcuts` is not invented for a manual
  entry control; any shortcut follows its own governed process.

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
one wire score. A wire change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, wire, payload counterpart, direction, side,
window, inclusions, source, rounding, freshness, evidence
gaps, residual risk, change, and identity in words, C4 wire
state, consequence, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL,
and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, subject and quantities and
identity, wire state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries channel-toggle, topology-table, weights-row,
KPI-chart, billing-row, dashboard-remainder, transport-tag,
engine-name, and wiring-verb dialects with no declared
identity, subject, wire, payload counterpart, direction, side,
window, inclusions, source, rounding, freshness, evidence
gaps, or residual risk, a tunnel toggle whose selected Wire
button carries no pressed state and whose recorded zero is
never separated from unrecorded, table columns with no window
or inclusion rule, a chart whose absent bar and empty rate are
never named, billing rows mixing billable-object download with
usage-object upload beside overhead, a dashboard remainder
whose negative case is never declared, and transport and
engine senses sharing the word with counted carrier bytes, with
measured, declared, unrecorded, anomalous, missing, unknown,
loading, and failed collapsed into numbers, dashes, absence,
or swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| WIR1 | Manager verdict adopting this wire process | Manager, UI/UX |
| WIR2 | One wire family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| WIR3 | Identity, subject, wire, payload counterpart, direction, side, window, inclusions, source, rounding, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| WIR4 | Subject identity and wire in words beside the wire-bearing form, never a bare column, selected toggle, or transport tag | Frontend #1, QA |
| WIR5 | Measured, declared, unrecorded, anomalous, missing, unknown, loading, and failed wire states named | Frontend #2, Backend |
| WIR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| WIR7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| WIR8 | Wire labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| WIR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| WIR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap,
sampling, evaluation, trigger, arming, disarming, firing,
threshold, spike, alert, watchdog, schedule, failover,
fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair,
restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime,
downtime, agent-status, or tunnel-alerting change so variant,
subject, wire, payload counterpart, direction, side, window,
inclusions, source, rounding, freshness, evidence gaps, and
change apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains
last, after a recount.
