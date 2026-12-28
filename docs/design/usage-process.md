# Usage process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (usage presentation, naming,
variants, identity/subject/consumed-quantity/counted-basis/
direction/side/period/inclusions/attribution/source/
rounding/quality/freshness/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs usage itself: one published, governed
account of what a named subject consumed — for example a
server's traffic usage retained for seven days, a topology's
attributed share of that traffic, a billing row whose upload
is read from a usage object while its download is read from
a billable object, a foreign server's used volume against
its quota with a reset that returns it to zero, an engine's
CPU and memory usage beside a tunnel, or a cross-check of
PasarGuard used bytes against panel used bytes. It carries a
published identity, subject, consumed quantity, the counted
basis it is read against (wire, payload, interface counter,
or resource sample), direction, side, period or window, what
the consumed count includes and excludes, how the quantity
is attributed to the subject (physical total, current tunnel
assignment, rule counter, or external report), source and
clock, unit and rounding, the zero-usage and
unrecorded-usage cases, data quality and gaps, freshness,
evidence gaps, residual risk, and how the account changes,
resets, or is superseded. It is distinct from billable, the
quantity a subject is charged for rather than the quantity
it consumed; from wire, the carrier's real bytes; from
payload, the useful bytes inside the carrier; from
overhead, the excess account; from a coefficient, ratio,
percent, fraction, share, or rate rendering, a factor,
relationship, or speed rather than a consumed quantity;
from a total, count, or average with no consumption
boundary stated; from quota, limit, and capacity, bounds
usage may be judged against; from price, invoice, and
charge amounts, money rather than a consumed quantity; from
a sample or sampling; from evaluation; from healthy,
unknown, stale, empty, loading, and failed, states usage
must never imitate; from eligibility and scope; and from a
dash, zero, blank, meter, bold number, quiet summary, or
absent value, renderings that state no usage account. Usage
presentation governs the consumed quantity itself: identity,
subject, consumed quantity, counted basis, direction, side,
period, inclusions, attribution basis, source, rounding,
quality, freshness, evidence gaps, residual risk, and
change. A usage column was not automatically a governed
account stated, a zero was not unrecorded, an unavailable
word was not proof nothing was consumed, a reset volume was
not a lifetime total, evidence for one subject was not
usage for its neighbours, and silence, delay, repeated
attempts, or an unverified override never prove usage is
measured, declared, unrecorded, complete, or absent by
themselves; that judgement is published, never assumed, and
usage is never dressed as healthy alone, unknown alone,
zero alone, a prediction, recovery, or a cure. It changes
no surface, implements nothing, declares no usage account,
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
| Usage presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared usage treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Usage identity, subject, consumed quantity, counted basis, direction, side, period, inclusions, attribution basis, source, clock, rounding, quality, freshness, evidence gaps, residual risk, change, and usage semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a usage account on its own say-so, and no
owner treats another owner's silence as proof usage is
measured, declared, unrecorded, complete, or absent. QA only
verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope.
Backend publishes the identity, subject, consumed quantity,
counted basis, direction, side, period, inclusions,
attribution basis, source, clock, rounding, quality,
freshness, evidence gaps, residual, and change rules; UI/UX
states how measured, declared, period-bound, aggregate,
unrecorded, anomalous, missing, unknown, loading, failed,
empty, and stale usage are presented, named, and reached.
Neither may invent the other's half: usage presentation
never states a consumed quantity, counted basis, period,
side, inclusion rule, attribution basis, or rounding
Backend did not publish, and no surface presents a column, a
meter, a reset button, or an unavailable word as a governed
usage account in a way another surface contradicts. A secret
beside a usage-bearing surface is never usage text, and no
credential, token, private key, or webhook secret is ever
rendered to prove a quantity was consumed.

## 2. Usage on merged `dev` today

No usage component ships, and whether a number is physical
server traffic, traffic attributed to a topology by current
tunnel assignment, an upload consumed but not charged, a
volume counted since a limit rule started, or an engine's
instantaneous CPU and memory is rebuilt surface by surface
from competing dialects. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `usage`
appears 69 times, `billable` 44, `billing` 40, `wire` 241,
`payload` 116, `overhead` 63, `quota` 33, `coefficient`
20, `traffic` 261, `bytes` 212, `download` 110, `upload`
93, `price` 10, `invoice` zero, `retransmission` zero, and
`forced-colors` and `aria-keyshortcuts` appear zero times.
The near words that do appear mean something else: billable
is the charged quantity, wire is the carrier-byte count,
payload is the useful-byte count, and a quota is a bound,
never a published consumed account with its subject,
direction, side, period, inclusions, attribution basis,
source, and rounding. Whether a quiet number means bytes
were consumed over a named window, attributed by a current
assignment, counted since a rule started, or sampled at an
instant is carried by adjacency and a local heading, and no
surface names identity, subject, consumed quantity, counted
basis, direction, side, period, inclusions, attribution
basis, source, rounding, quality, freshness, evidence gaps,
residual risk, and change together beside the subject.

The dashboard server-traffic card is the first dialect, the
richest account and still split between a total and a
window. The labels honestly name server traffic usage saved
every minute and retained for seven days (`app.js:788-789`),
the renderer honestly keeps physical server totals
independent of topology and tunnel interface sums, reads a
value only when its row is known and finite, and renders an
unknown value as the word Unknown rather than a zero
(`app.js:8599-8615`), and the card honestly names the
server total since reliable collection started, received
and sent beside it, the selected range, and unavailable
words for a missing window or topology read
(`app.js:8638-8648`), but when reliable collection started,
which interfaces the physical total counts, what the
selected range's exact boundaries are, and how a recorded
zero differs from a known-but-empty window are never named
beside the number, and the chart folds minute points into
at most 36 columns with each column's received and sent
values only in a `title` (`app.js:8556-8598`).

The topology attribution rows are the second dialect,
consumed traffic assigned by a rule the heading only hints
at. Each row honestly names its topology, tunnel count,
received, sent, and total, marks a zero row as zero, and
names Unknown beside a missing total (`app.js:8626-8637`),
and the hint honestly warns that topology traffic uses
current tunnel assignments and may differ from physical
server traffic (`app.js:818`, `8645`), but which tunnels
were assigned for which part of the window, whether a
tunnel that moved mid-window carries its earlier bytes with
it, why the topology rows need not sum to the server total,
and what the unassigned bucket excludes are never declared;
the unassigned row itself appears only for a live tunnel
with measured nonzero traffic, so an unassigned subject
with unrecorded usage is indistinguishable from no
unassigned subject at all (`app.js:8616-8625`).

The billing tables are the third dialect, usage as the
uncharged half of a charged row. In both billing surfaces,
datacenter and server rows for a Jalali month read upload
from the usage object's wire-sent count beside download
from the billable object's wire-received count and payload
download (`mesh.js:1740-1748`, `1751-1757`;
`meshtabs.js:3838-3844`, `3847-3851`), honestly under an
upload heading rather than a billable one, but why one
direction is consumed from the usage object and the other
charged from the billable object, whether the usage upload
is the same counted basis as the billable download, what a
zero or absent usage cell means for consumption, and which
subjects a partial period moved are never declared, and the
tunnel rows drop the usage object entirely, so tunnel usage
is absent where datacenter and server usage are present
(`mesh.js:1760-1768`).

The volume-limit rows are the fourth dialect, usage as a
counter that a button can return to zero. A row honestly
sums used received and sent, caps the meter at 100 percent,
warns at 90 percent of the volume used, names counted-since
and the next reset or reset-by-hand beside the volume, and
offers Reset usage only when usage is above zero or the
server is blocked (`app.js:8689-8715`), and the confirmation
honestly names that the used volume goes back to zero and
cut links come back (`app.js:8803-8808`), but what the used
counter includes, whether it counts wire or payload, which
side counted it, what happens to the pre-reset account, and
how usage above quota differs from usage exactly at quota
behind the capped meter are never declared, and a server
with no rule reads Unlimited with no usage account at all,
so unmeasured and unlimited share one word.

The engine, resource, and cross-check surfaces are the
fifth dialect, one word for bytes, CPU, memory, and another
system's count. A tunnel detail honestly groups engine
usage as CPU percent and resident memory beside connection
quality and live rate, showing each only when present
(`meshtabs.js:99-100`, `1671-1673`, `1749-1757`), resource
cards honestly name total, average, and busiest for CPU,
memory, and disk (`mesh.js:663-667`) and memory used of
total in FA and EN (`mesh.js:48`, `186`, `845`), and the
PasarGuard cross-check honestly places PasarGuard used
bytes beside panel used bytes per node and server
(`mesh.js:110`, `241`, `1649-1660`), but over what window
CPU percent was sampled, whether resident memory is usage
or occupancy, which subjects the resource total sums, what
period either cross-check column covers, and what a
difference between the two used counts means are never
declared, and an absent engine group is indistinguishable
from an engine that consumed nothing.

## 3. The usage contract

- **Usage must earn its authority.** Usage is presented
  as effective only at a strength that names a real,
  Backend-published identity, subject, consumed quantity and
  the counted basis, direction, side, period,
  inclusions, attribution basis, source, clock, rounding,
  quality, freshness, evidence gaps, residual risk, and change
  rules, and a manager verdict records why that variant,
  rather than a billable quantity alone, a meter alone, a
  qualitative claim, an empty state, or direct labelling,
  carries the meaning. Usage presentation never creates a
  consumed quantity, counted basis, period, side,
  inclusion rule, attribution basis, or rounding Backend
  did not publish, never declares a consumption from one number,
  heading, label, silence, delay, or repeated attempts, never
  extends one usage account to a neighbouring tunnel,
  engine, datacenter, session, cache entry, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or
  refresh alone. Presenting billable as consumed, an unavailable word
  as verified empty, a reset volume as a lifetime total, a
  dash as unrecorded stated, a zero consumption as unrecorded,
  over-quota usage as exactly full, silence as usage
  acknowledgement, a loading account as already consumed, no
  record as one or as missing, a consumed neighbour as this
  subject consumed, and a subject outside the period as
  healthy are forbidden.
- **One family, named variants, declared semantics.** Usage
  is exactly one of: measured usage (consumed quantity and
  counted basis both counted for a named subject,
  direction, side, and period, inclusions and coefficient
  treatment named); declared usage (a value published by a
  named upstream channel or authority, unit or its absence
  named, never measured by its presence); period-bound
  usage (a measured account bound to a named billing
  period and row kind, counted quantities and the
  usage-versus-billable split named); aggregate usage (a
  measured account summed or derived across named subjects or
  attribution rules named); unrecorded usage (no
  consumed quantity recorded, declared in words, never a dash
  or a zero); or no usage, declared as such (not
  applicable, or nothing was consumed, in words). Each variant
  states its subject, consumed quantity, counted basis,
  direction, side, period, inclusions, attribution basis,
  source, and rounding in the same declaration and is never a
  second badge, dash, or bold number in usage clothing.
- **Measured, declared, period-bound, aggregate, unrecorded,
  anomalous, missing, unknown, loading, failed, empty, and
  stale are twelve facts.** A counted consumed quantity, a
  published declaration, a period-bound account, a summed or
  derived account, no value recorded, a consumed quantity
  above its counted basis or a over-quota excess, no
  value present, a question presently unanswerable, a read
  still in flight, a read that ended in error, a successful
  read that found nothing, and an old answer of known age are
  each named in words and never collapsed into one dash, one,
  bold number, pill, dot, toast, or absence. Collecting,
  insufficient, paused, stopped, enrolment-pending, expired,
  superseded, queued, waiting, remaining, recurred, shared,
  unreported, and unread are distinct further facts, usage
  is never dressed as safe or as healthy without the
  published record, and usage never masks degraded, down,
  cut, expired, revoked, or not-serving — those facts are
  named beside it, including an alert that was already open
  for a measured subject.
- **One usage, one usage record.** The same usage
  keeps one declared subject, consumed quantity, counted
  counterpart, direction, side, period, inclusions,
  attribution basis, source, and rounding on card, table,
  chart, list, tooltip, and copied report, or the difference
  is a declared variant with its rule named in words where the
  values are compared. A today KPI beside a monthly column
  under one label, a dash beside its subject, an unavailable
  word beside a missing window, a physical server total
  beside topology-attributed usage, and a subject consumed on one
  surface and excluded on another are forbidden without that
  declaration; `title` alone is never the usage account. A
  repeated usage states whether it is one account
  continued, several accounts, or a re-measurement after new
  evidence, never a number whose rule is unstated.
- **Usage is a Backend fact, and says so.** A subject,
  consumed quantity, counted basis, direction, side,
  period, inclusion rule, attribution basis, source, and
  rounding run on the exact Backend-published clock, records,
  and rules, never on a browser timer, a toast arrival time, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or an unaccepted offer,
  and the surface names that basis — and what backing up,
  restoring, rolling back, reconnecting, starting, cancelling,
  purging, or deleting the subject does to the usage
  record — in words where a usage label could appear to
  contradict the evidence. Quantities, periods, sides,
  inclusions, attribution basiss, sources, and rounding
  are Backend facts and are never decided by a browser
  default, a list length, a chart rescale, or a refresh habit.
  A browser fallback value is named as a browser fallback,
  with its storage and restart behaviour, and is never dressed
  as subject usage.
- **Usage, loading, and failed are three states.** An
  unreported subject, consumed quantity, counted basis,
  direction, side, period, inclusion rule, coefficient
  treatment, source, rounding, quality, or evidence gap is
  named in words and never a bare dash, a hidden ratio, an
  empty plan, a value the browser supplies, or a silently
  swallowed fetch; a failed usage read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale number dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — dashboard surface with subject,
  period, and consumed quantity reachable, topology surface
  with subject and attribution declared apart, tunnel
  surface with subject and resource declared apart, billing
  surface with subject, period, and usage-versus-billable
  declared apart, quota surface with subject, bound, and
  reset declared apart, or cross-check surface with subject,
  both sources, and difference declared apart — with its keyboard
  model stated once; the same usage never has a current
  record on one surface, merely stale on another, and absent
  on a third without a verdict recording why. Acting on a
  usage state states whether it re-measures, widens,
  narrows, resets, or deletes, what evidence it re-reads, and
  what stop and rollback do to the account, before the
  operator commits; a destructive removal confirms with focus
  on Cancel and names the account it withdraws. A manual entry
  control, where one exists, is named as manual and its value
  is never dressed as automatically measured.
- **Usage is a promise kept in words.** A subject, consumed
  quantity, counted basis, direction, side, period,
  inclusion rule, attribution basis, source, rounding, or
  change rule is never changed without the old and new rules
  both named in words before the change, and a past billing
  row keeps the usage state it was measured under; a
  partial rule names which subjects moved and which did not,
  an empty or invalid usage field is unset in words, never
  parsed as one, zero, unrecorded, missing, or a default, and
  an open, failed, expired, or closed usage account is a
  named state, never a silent absence. A declared usage
  state is part of the value: card, table, chart, list, and
  copied report carry one usage under one declared usage
  record, and usage presentation never turns a ratio into
  an evaluation or a pending confirmation into a declared
  account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, consumed quantity,
  counted basis, direction, side, period, inclusions,
  attribution basis, source, rounding, quality, and state;
  a dashboard usage names its subject, period, and consumed
  quantity, a topology usage its subject and attribution apart,
  a tunnel usage its subject and resource apart, a billing
  usage its subject, period, and billable counterpart apart, a
  quota usage its subject, bound, and reset apart, an engine
  usage its subject and resource apart, a panel usage its
  browser fallback apart, a cross-check usage its subject and
  both sources, and a secret beside a
  usage-bearing surface is never usage text. A usage
  account is never auto-corrected by a decision; forcing a
  usage declaration, re-measurement, reset, or removal is a
  separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Usage text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Measured,
  declared, period-bound, aggregate, unrecorded, anomalous,
  missing, unknown, loading, failed, empty, stale, warning,
  and critical states are never carried by accent colour,
  badge, dot, ring, glyph, bold weight, or disabled styling
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical usage values stay one token
  isolated in `<bdi>` under Q4, subject and quantity words
  stay with them, and no mirroring reverses consumed and
  counted, RX and TX, download and upload, before and after,
  start and end, Iran and foreign, or inside and outside the
  tunnel. Fixed agent order under D4 is never re-sorted by a
  usage state.
- **Usage keeps its identity and actions.** Each
  usage-bearing subject or chart names its subject in
  words, its consumed quantity, counted basis, direction,
  side, period, inclusions, attribution basis, source, and
  rounding are stated beside it and never by colour, glyph, or
  bold weight alone, and any action inside or beside a
  usage-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No usage option,
  subject, quantity, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A usage-bearing
  subject wraps with its surface without clipping subject,
  consumed quantity, counted basis, direction, side,
  period, inclusions, attribution basis, source, rounding,
  quality, freshness, change, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating usage surface is a named variant
  with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, usage
  identity and state survive in system colours and words;
  under reduced-motion, a usage-bearing word still updates
  in words without moving content or implying an account that
  has not been accepted.

## 4. Proposal gate

Every usage change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a usage count
alone, a quality pill alone, a qualitative claim, an empty
state, or direct labelling cannot carry the meaning as well;
the usage identity, subject, consumed quantity, counted
counterpart, direction, side, period, inclusions, coefficient
treatment, source, clock, rounding, quality, freshness,
evidence gaps, residual risk, change, and usage semantics
as published by Backend, including what happens on loss,
pending, partial rule, refusal, open-ended exposure, rollback,
and re-verification and when the usage state takes effect;
the variant and its presentation pattern and measured/
declared/period-bound/aggregate/unrecorded/anomalous/missing/
unknown/loading/failed/empty/stale rule; the surfaces and
sections affected; the usage and call-site count counted on
merged `dev` before the change, script-injected markup
included; usage wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing usage to fake a declared account,
hide an uncounted subject or quantity, overwrite an account
silently, spend a confirmation window silently, declare a
value without its evidence path, or carry state is forbidden.
No data, state, rule, or effect is invented here; an
unreturned usage account stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Usage proof, every change

Proof is per surface, never per usage state in isolation,
in FA and EN, light and dark.

- Every usage state actually takes effect with its declared
  variant and semantics: the declared subject, consumed
  quantity, counted basis, direction, side, period,
  inclusions, attribution basis, source, and rounding are
  present at that call site, verified in the rendered layout,
  not assumed from the control name.
- The usage state is announced with its subject and state;
  subject, consumed, counted, measured, declared, period-bound,
  aggregate, unrecorded, anomalous, missing, unknown, loading,
  failed, empty, stale, and current read in words, and empty,
  loading, and failed states are named, never an exact value,
  a bare dash, a bare question mark, a supplied one, a
  supplied zero, a hidden ratio, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: consumed quantity
  exactly equal to its counted basis, zero consumed with
  counted bytes present, consumed recorded as exactly zero,
  zero counted and zero consumed, consumed above its counted basis, a
  over-quota excess, consumed of exactly zero beside
  unrecorded usage, one subject measured, one subject
  excluded, an unavailable word beside a missing window,
  a reset volume beside an unreset total, evidence
  expected but none taken, a subject added while the checker
  runs, monitoring off beside a measured subject, a manual
  entry beside automatic measurement, a browser fallback
  beside a server value, an alert already open for a measured
  subject, and across a re-measurement render the declared
  state, verdict, and label, a usage claim follows exactly
  the declared rule, a partial rule names every subject's
  state, confirmation expiry rolls back in words, a failed
  read names which part of the account still stands, and one
  usage keeps one usage record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  consumed/counted, RX/TX, start/end, giver/receiver,
  sent/received, preserved/deleted, Iran/foreign, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, consumed
  quantity, counted basis, direction, side, period,
  inclusions, attribution basis, source, rounding,
  quality, freshness, change, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  usage state; removing colour, badge, and bold styling
  loses no information.
- Focus preserves update and re-render; usage controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and a usage change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  usage-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never usage acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the usage
   call sites counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared usage
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both plans;
   the usage never silently shrinks, and a removed dialect
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same usages; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single baseline for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of no
  consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Usage state and empty text follow the same rule; no
  usage or state word is baked into markup in one language
  only, and the existing FA rendering of usage, wire,
  payload, usage, and billing wording is reconciled through
  that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Usage for a subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No usage change waives either gate; a
  destructive action beside a usage-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no usage label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection usage pattern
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
one usage score. A usage change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, consumed quantity, counted basis,
direction, side, period, inclusions, attribution basis,
source, rounding, quality, freshness, evidence gaps, residual
risk, change, and identity in words, C4 usage state,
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
and identity, usage state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries dashboard-total, selected-range,
topology-attribution, billing-upload, volume-limit,
engine-resource, and cross-check dialects with no declared
identity, subject, consumed quantity, counted basis,
direction, side, period, inclusions, attribution basis,
source, rounding, quality, freshness, evidence gaps, or
residual risk, a server total whose collection start and
counted interfaces are unnamed, topology rows attributed by
current assignment with no mid-window rule, billing rows
mixing usage-object upload with billable-object download and
dropping tunnel usage entirely, a volume meter capped at
100 percent beside a reset that erases the prior account,
and engine CPU and memory with no sampling window, with
measured, declared, unrecorded, anomalous, missing,
unknown, loading, and failed collapsed into numbers,
unavailable words, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| USG1 | Manager verdict adopting this usage process | Manager, UI/UX |
| USG2 | One usage family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| USG3 | Identity, subject, consumed quantity, counted basis, direction, side, period, inclusions, attribution basis, source, rounding, quality, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| USG4 | Subject identity and usage in words beside the usage-bearing form, never a bare column, meter, or shared label | Frontend #1, QA |
| USG5 | Measured, declared, unrecorded, anomalous, missing, unknown, loading, and failed usage states named | Frontend #2, Backend |
| USG6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| USG7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| USG8 | Usage labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| USG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| USG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap,
sampling, evaluation, trigger, arming, disarming, firing,
threshold, spike, alert, watchdog, schedule, failover,
fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair,
restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime,
downtime, agent-status, or tunnel-alerting change so variant,
subject, consumed quantity, counted basis, direction,
side, period, inclusions, attribution basis, source,
rounding, quality, freshness, evidence gaps, and change apply
from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
