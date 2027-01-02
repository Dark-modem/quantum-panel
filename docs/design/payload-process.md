# Payload process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (payload presentation, naming,
variants, identity/subject/payload/wire-counterpart/direction/
window/inclusions/source/rounding/freshness/evidence-gap/
residual/refusal presentation, keyboard and touch behaviour, and
visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs payload itself: one published, governed
account of the useful bytes a named subject moved — for example
a tunnel's payload download and upload today, a topology's
payload rates, a billing row's payload download for a month, or
a tunnel whose payload channel is unavailable because no payload
bytes were recorded. It carries a published identity, subject,
payload bytes, the wire counterpart they are read against,
direction, window, what the payload count includes and excludes
(user data against headers, retransmissions, keepalives, and
control traffic), source and clock, unit and rounding, the
zero-payload and unrecorded-payload cases, the
payload-above-wire anomaly, freshness, evidence gaps, residual
risk, and how the account changes or is superseded. It is
distinct from wire, the carrier's real bytes rather than the
useful bytes inside them; from overhead, the excess account
payload feeds but never the payload itself; from a ratio,
coefficient, percent, fraction, share, or rate rendering, a
relationship or presentation form rather than the counted
useful bytes; from a total, count, or average with no useful-byte
boundary stated; from quota, limit, and capacity, bounds payload
may be judged against; from billable and usage counts, charged
or consumed quantities that may differ from useful bytes; from
a sample or sampling; from evaluation; from healthy, unknown,
stale, empty, loading, and failed, states payload must never
imitate; from eligibility and scope; from an API request or
response object that code also calls a payload, a data structure
rather than counted useful bytes; and from a dash, zero, blank,
disabled toggle, quiet summary, or absent value, renderings that
state no payload. Payload presentation governs the useful bytes
themselves: identity, subject, payload, wire counterpart,
direction, window, inclusions, source, rounding, freshness,
evidence gaps, residual risk, and change. A disabled Payload
button was not automatically unrecorded payload stated, a zero
was not unrecorded, an API object was not counted useful bytes,
a payload column was not a governed account, evidence for one
subject was not payload for its neighbours, and silence, delay,
repeated attempts, or an unverified override never prove payload
is measured, declared, unrecorded, anomalous, or absent by
themselves; that judgement is published, never assumed, and
payload is never dressed as healthy alone, unknown alone, zero
alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no payload, and claims no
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
| Payload presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared payload treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Payload identity, subject, payload bytes, wire counterpart, direction, window, inclusions, source, clock, rounding, freshness, evidence gaps, residual risk, change, and payload semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares payload on its own say-so, and no owner treats
another owner's silence as proof payload is measured, declared,
unrecorded, or absent. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity,
subject, payload bytes, wire counterpart, direction, window,
inclusions, source, clock, rounding, freshness, evidence gaps,
residual, and change rules; UI/UX states how measured, declared,
unrecorded, anomalous, missing, unknown, loading, failed,
empty, and stale payload are presented, named, and reached.
Neither may invent the other's half: payload presentation never
states a payload count, wire count, window, inclusion rule, or
rounding Backend did not publish, and no surface presents a
channel toggle, a column, or an API object as a governed payload
account in a way another surface contradicts. A secret beside a
payload-bearing surface is never payload text, and no
credential, token, private key, or webhook secret is ever
rendered to prove payload was counted.

## 2. Payload on merged `dev` today

No payload component ships, and whether a number is counted
useful bytes, a billing-period download, a rate, or an API
object is rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style files
checked on merged `dev`, `payload` appears 116 times, `wire`
241, `overhead` 63, `traffic` 261, `bytes` 212, `download` 110,
`upload` 93, `usage` 69, `billable` 44, `quota` 33,
`retransmission` zero, and `forced-colors` and
`aria-keyshortcuts` appear zero times. The near words that do
appear mean something else: wire is the carrier count, overhead
is the excess account, billable is the charged count, and an
API object is a data structure, never a published useful-byte
account with its subject, direction, window, inclusions,
source, and rounding. Whether a quiet number means useful bytes
were counted over a named window, charged for a billing month,
sampled as a rate, or merely named in code is carried by
adjacency and a local heading, and no surface names identity,
subject, payload, wire counterpart, direction, window,
inclusions, source, rounding, freshness, evidence gaps,
residual risk, and change together beside the subject.

The tunnel channel toggle is the first dialect, an honest
definition and an availability rule left to a disabled button.
The surface honestly defines payload as the useful bytes moved
by the users in FA and EN (`meshtabs.js:92`), honestly names
no payload data recorded (`meshtabs.js:93`), honestly enables
the payload channel only when the backend actually recorded
payload bytes for this tunnel across today, 7d, 30d, or the
points (`meshtabs.js:1641-1647`), and honestly shows the
definition beside the toggle (`meshtabs.js:1775`), but the
unrecorded reason rides only in the disabled button's `title`
(`meshtabs.js:1764`), a recorded zero and an unrecorded tunnel
both fail the same greater-than-zero test, and which bytes count
as useful — headers, retransmissions, keepalives, control
traffic — and the exact window boundaries are never named.

The topology and engine tables are the second dialect, payload
columns beside wire columns with no account between them. A
per-tunnel row renders payload RX and TX beside today wire
(`mesh.js:1021`, `1027`), a per-engine table renders payload
download and upload columns (`mesh.js:1296`, `1301`), and a
datacenter row renders payload download beside a coefficient
(`mesh.js:682`, `690`), in FA and EN (`mesh.js:31`, `71`, `88`,
`170`, `208`, `223`), but no row names the window each column
covers, whether RX is download for every subject, what the
payload count includes, or how a missing payload differs from a
zero one.

The KPI and chart surfaces are the third dialect, payload as a
rate and a bar. A topology KPI renders payload download rate
beside wire rates (`mesh.js:1287`), and a grouped bar chart
plots wire and payload download per bucket with the payload
value in a `title` (`mesh.js:1329`, `1341`, `1353`, `1357`,
`1369`), but the bucket boundaries, the sampling behind the
rate, and whether an absent bar is zero, unrecorded, or outside
the window are never stated in words beside the chart.

The billing tables are the fourth dialect, payload download
beside billable and overhead. Datacenter, server, and tunnel
rows render payload download beside wire, billable, and
overhead columns (`mesh.js:136`, `1744`, `1755`, `1766`,
`1784`, `1790`, `1795`; `meshtabs.js:297`, `3840`, `3849`,
`3859`, `3877`, `3883`, `3888`), but which count the billable
column charges, whether payload download is the useful subset
of the wire download in the same row, and what a zero or absent
payload cell means for the charge are never declared.

The code sense is the fifth dialect, payload as an API object.
Request and response objects are named payload across peer
editing (`app.js:9690-9700`), board and checker reads
(`app.js:10352`, `10512`, `13618-13619`, `14264`), matrix
editing (`matrix_edit.js:73-85`), clipboard copy (`mesh.js:358`,
`361`), and cores reads (`meshtabs.js:999-1016`), honestly as
code, but the same word then carries counted useful bytes on
the next surface with no declaration separating the senses for
the operator reading FA بار or EN Payload.

## 3. The payload contract

- **Payload must earn its authority.** Payload is presented as
  effective only at a strength that names a real,
  Backend-published identity, subject, payload bytes and the wire
  counterpart, direction, window, inclusions, source, clock, rounding,
  freshness, evidence gaps, residual risk, and change rules, and a
  manager verdict records why that variant, rather than a ratio
  alone, an API-object sense alone, a qualitative claim, an empty
  state, or direct labelling, carries the meaning. Payload
  presentation never creates a payload count, wire count, window,
  inclusion rule, or rounding Backend did not publish, never
  declares payload from one number, heading, label, silence,
  delay, or repeated attempts, never extends one payload account
  to a neighbouring tunnel, engine, datacenter, session, cache
  entry, or record, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by a
  silent push or refresh alone. Presenting a ratio as the whole
  account, an API-object sense as measured, a dash as unrecorded
  stated, a zero payload as unrecorded, payload above wire as
  efficiency declared, silence as payload acknowledgement, a loading
  account as already counted, no record as one or as missing, a
  counted neighbour as this subject measured, and a subject
  outside the window as healthy are forbidden.
- **One family, named variants, declared semantics.** Payload is
  exactly one of: measured payload (payload and wire both
  counted for a named subject, direction, and window, inclusions
  named); declared payload (a value published by a named
  upstream channel or authority, unit or its absence named,
  never measured by its presence); billing payload (a measured
  account bound to a named billing period and row kind, counted
  quantities named); engine payload (a measured account split by
  direction for a named engine, window named); unrecorded payload
  (no payload bytes recorded, declared in words, never a dash
  or a zero);
  or no payload, declared as such (not applicable, or no useful bytes
  exist, in words). Each variant states its subject, payload,
  wire counterpart, direction, window, inclusions, source, and
  rounding in the same declaration and is never a second badge,
  dash, or bold number in payload clothing.
- **Measured, declared, billing, engine, unrecorded, anomalous,
  missing, unknown, loading, failed, empty, and stale are twelve
  facts.** A counted useful-byte count, a published declaration, a
  period-bound account, a direction-split account, an
  unanswerable quotient, payload above wire, no value recorded, a
  question presently unanswerable, a read still in flight, a read
  that ended in error, a successful read that found nothing, and
  an old answer of known age are each named in words and never
  collapsed into one dash, one, bold number, pill, dot, toast, or
  absence. Collecting, insufficient, paused, stopped,
  enrolment-pending, expired, superseded, queued, waiting,
  remaining, recurred, shared, unreported, and unread are distinct
  further facts, payload is never dressed as safe or as healthy
  without the published record, and payload never masks
  degraded, down, cut, expired, revoked, or not-serving — those
  facts are named beside it, including an alert that was already
  open for a measured subject.
- **One payload, one payload record.** The same payload keeps
  one declared subject, payload, wire counterpart, direction, window,
  inclusions, source, and rounding on card, table, chart, list,
  tooltip, and copied report, or the difference is a declared
  variant with its rule named in words where the values are
  compared. A two-decimal tile beside a three-decimal KPI, a dash
  beside its subject, an API-object sense beside a measured ratio,
  and a subject measured on one surface and excluded on another
  are forbidden without that declaration; `title` alone is never
  the payload account. A repeated payload states whether it is
  one account continued, several accounts, or a re-measurement
  after new evidence, never a number whose rule is unstated.
- **Payload is a Backend fact, and says so.** A subject, wire
  count, payload count, direction, window, inclusion
  rule, source, and rounding run on the exact Backend-published
  clock, records, and rules, never on a browser timer, a toast
  arrival time, a string comparison of loaded reports, a source
  enum the browser maps to a friendlier word, or an unaccepted
  offer, and the surface names that basis — and what backing up,
  restoring, rolling back, reconnecting, starting, cancelling,
  purging, or deleting the subject does to the payload record —
  in words where an payload label could appear to contradict the
  evidence. Counts, windows, inclusions, sources, and rounding
  are Backend facts and are never decided by a browser default, a
  list length, a chart rescale, or a refresh habit. A browser
  fallback value is named as a browser fallback, with its storage
  and restart behaviour, and is never dressed as subject payload.
- **Payload, loading, and failed are three states.** An
  unreported subject, payload count, wire count, direction,
  window, inclusion rule, source, rounding, or evidence gap is
  named in words and never a bare dash, a hidden ratio, an empty
  plan, a value the browser supplies, or a silently swallowed
  fetch; a failed payload read names the failure, which part of
  the account still stands, and the retry, and never leaves a
  stale number dressed as current. State text follows the single
  copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — tunnel surface with subject, window, and counted
  bytes reachable, topology surface with subject and share
  declared apart, engine surface with subject and RX/TX declared
  apart, billing surface with subject, period, and
  ratio-versus-coefficient declared apart, channel surface with
  subject and unit absence declared, or record surface with
  subject, missing set, and unreachable reachable — with its
  keyboard model stated once; the same payload never has a
  current record on one surface, merely stale on another, and
  absent on a third without a verdict recording why. Acting on an
  payload state states whether it re-measures, widens, narrows,
  resets, or deletes, what evidence it re-reads, and what stop
  and rollback do to the account, before the operator commits; a
  destructive removal confirms with focus on Cancel and names the
  account it withdraws. A manual entry control, where one exists,
  is named as manual and its value is never dressed as
  automatically measured.
- **Payload is a promise kept in words.** A subject, wire count,
  payload count, direction, window, inclusion rule,
  source, rounding, or change rule is never changed without the
  old and new rules both named in words before the change, and a
  past billing row keeps the payload state it was measured
  under; a partial rule names which subjects moved and which did
  not, an empty or invalid payload field is unset in words,
  never parsed as one, zero, unrecorded, missing, or a default,
  and an open, failed, expired, or closed payload account is a
  named state, never a silent absence. A declared payload state
  is part of the value: card, table, chart, list, and copied
  report carry one payload under one declared payload record,
  and payload presentation never turns a ratio into an evaluation
  or a pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, payload, wire counterpart, direction,
  window, inclusions, source, rounding, and state; a tunnel
  payload names its subject, window, and counted bytes, a
  topology payload its subject and share apart, an engine
  payload its subject and directions apart, a billing payload
  its subject, period, and coefficient apart, a channel payload
  its subject and unit absence, a credential payload its subject
  and former scope apart, a panel payload its browser fallback
  apart, a record payload its subject and missing set, and a
  secret beside an payload-bearing surface is never payload
  text. A payload account is never auto-corrected by a
  decision; forcing an payload declaration, re-measurement,
  reset, or removal is a separate, confirmed operator action on
  the exact subject and account.
- **Type and colour come from tokens only.** Payload text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and
  literal state colours are closed. Measured, declared, billing,
  engine, unrecorded, anomalous, missing, unknown, loading,
  failed, empty, stale, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, bold weight,
  or disabled styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical payload values stay one token isolated in
  `<bdi>` under Q4, subject and quantity words stay with them, and
  no mirroring reverses payload and wire, RX and TX, download and
  upload, before and after, start and end, Iran and foreign, or
  inside and outside the tunnel. Fixed agent order under D4 is
  never re-sorted by an payload state.
- **Payload keeps its identity and actions.** Each
  payload-bearing subject or chart names its subject in words,
  its payload, wire counterpart, direction, window, inclusions,
  source, and rounding are stated beside it and never by colour,
  glyph, or bold weight alone, and any action inside or beside an
  payload-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No payload option, subject,
  quantity, or rollback path is reachable only by hover or
  `title`.
- **Size and survival are declared.** A payload-bearing subject
  wraps with its surface without clipping subject, payload, wire counterpart, direction, window, inclusions, source, rounding,
  freshness, change, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating payload surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, payload identity and
  state survive in system colours and words; under reduced-motion,
  an payload-bearing word still updates in words without moving
  content or implying an account that has not been accepted.

## 4. Proposal gate

Every payload change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a ratio alone, a
API-object sense alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the payload
identity, subject, payload, wire counterpart, direction, window,
inclusions, source, clock, rounding, freshness, evidence gaps,
residual risk, change, and payload semantics as published by
Backend, including what happens on loss, pending, partial rule,
refusal, open-ended exposure, rollback, and re-verification and
when the payload state takes effect; the variant and its
presentation pattern and measured/declared/billing/engine/
unrecorded/anomalous/missing/unknown/loading/failed/empty/stale
rule; the surfaces and sections affected; the payload and
call-site count counted on merged `dev` before the change,
script-injected markup included; payload wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned,
not accepted. Repurposing payload to fake a declared account,
hide an uncounted subject or quantity, overwrite an account
silently, spend a confirmation window silently, declare a value
without its evidence path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned payload
account stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Payload proof, every change

Proof is per surface, never per payload state in isolation, in
FA and EN, light and dark.

- Every payload state actually takes effect with its declared
  variant and semantics: the declared subject, payload, wire counterpart, direction, window, inclusions, source, and rounding are
  present at that call site, verified in the rendered layout, not
  assumed from the control name.
- The payload state is announced with its subject and state;
  subject, wire, payload, measured, declared, billing, engine,
  unrecorded, anomalous, missing, unknown, loading, failed, empty,
  stale, and current read in words, and empty, loading, and
  failed states are named, never an exact value, a bare dash, a
  bare question mark, a supplied one, a supplied zero, a hidden
  ratio, or a silently swallowed read.
- Boundary cases are proven at the boundary: payload exactly equal
  to wire, zero payload with wire present, payload recorded as exactly zero, zero wire and zero
  payload, payload above wire, payload of exactly zero beside unrecorded payload, one
  subject measured, one subject excluded, an API-object sense
  beside a measured ratio, a disabled channel toggle beside a zero-payload tile, evidence expected but none taken, a subject
  added while the checker runs, monitoring off beside a measured
  subject, a manual entry beside automatic measurement, a browser
  fallback beside a server value, an alert already open for a
  measured subject, and across a re-measurement render the
  declared state, verdict, and label, an payload claim follows
  exactly the declared rule, a partial rule names every subject's
  state, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one payload
  keeps one payload record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no payload/wire, RX/TX,
  start/end, giver/receiver, sent/received, preserved/deleted, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, payload, wire counterpart, direction, window, inclusions, source, rounding,
  freshness, change, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the payload
  state; removing colour, badge, and bold styling loses no
  information.
- Focus preserves update and re-render; payload controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and an payload change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  payload-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never payload acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the payload
   call sites counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared payload
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; the
   payload never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same payloads; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state text.
  No parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29
  dead keys only after proof of no consumption, with tests.
  Frontend #1 and Frontend #2 execute in their own sections;
  UI/UX owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Payload state and empty text follow the same
  rule; no payload or state word is baked into markup in one
  language only, and the existing FA rendering of payload, wire,
  payload, ratio, and billing wording is reconciled through that
  one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection
  only in its own sections. Payload for a subject inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No payload change
  waives either gate; a destructive action beside an
  payload-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no payload label calls a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection payload pattern is introduced
  under D1. `aria-keyshortcuts` is not invented for a manual entry
  control; any shortcut follows its own governed process.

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
one payload score. A payload change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, payload, wire counterpart, direction, window, inclusions,
source, rounding, freshness, evidence gaps, residual risk,
change, and identity in words, C4 payload state, consequence,
and named states stated, C5 direction and values honest in FA/RTL
and EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and quantities and
identity, payload state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries channel-toggle, topology-table, per-engine-direction,
KPI-chart, billing-row, and API-object dialects with no declared
identity, subject, payload, wire counterpart, direction, window,
inclusions, source, rounding, freshness, evidence gaps, or
residual risk, a tunnel toggle whose unrecorded reason lives
only in a disabled button's title and whose recorded zero fails
the same test as unrecorded, table columns with no window or
inclusion rule, a chart whose absent bar is never named, billing
rows mixing billable and payload download beside overhead, and
an API-object sense sharing the word with counted useful bytes,
with measured,
declared, unrecorded, anomalous, missing, unknown, loading, and
failed collapsed into numbers, dashes, absence, or swallowed
reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PLD1 | Manager verdict adopting this payload process | Manager, UI/UX |
| PLD2 | One payload family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PLD3 | Identity, subject, payload, wire counterpart, direction, window, inclusions, source, rounding, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| PLD4 | Subject identity and payload in words beside the payload-bearing form, never a bare column, disabled toggle, or API-object sense | Frontend #1, QA |
| PLD5 | Measured, declared, unrecorded, anomalous, missing, unknown, loading, and failed payload states named | Frontend #2, Backend |
| PLD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PLD7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| PLD8 | Payload labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PLD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PLD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger,
arming, disarming, firing, threshold, spike, alert, watchdog,
schedule, failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, payload, wire counterpart, direction, window,
inclusions, source, rounding, freshness, evidence gaps, and
change apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains last,
after a recount.
