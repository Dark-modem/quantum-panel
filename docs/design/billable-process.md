# Billable process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (billable presentation, naming,
variants, identity/subject/charged-quantity/counted-counterpart/
direction/side/period/inclusions/coefficient-treatment/source/
rounding/quality/freshness/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs billable itself: one published, governed
account of the quantity a named subject is charged for — for
example a datacenter's billable download today, a topology's
billable download beside its upload, a tunnel's billable
download for a Jalali month, a billing row whose download is
read from a billable object while its upload is read from a
usage object, or a dashboard aggregate that treats billable
bytes as the Iran side and derives the foreign side as a
remainder. It carries a published identity, subject, charged
quantity, the counted counterpart it is read against (wire,
payload, or usage), direction, side, period or window, what
the charged count includes and excludes, how any coefficient
is treated (applied, suggested, hinted, or none), source and
clock, unit and rounding, the zero-billable and
unrecorded-billable cases, data quality and gaps, freshness,
evidence gaps, residual risk, and how the account changes or
is superseded. It is distinct from wire, the carrier's real
bytes rather than the charged quantity; from payload, the
useful bytes inside the carrier; from overhead, the excess
account; from usage, a consumed quantity that may differ from
the charged one; from a coefficient, ratio, percent, fraction,
share, or rate rendering, a factor or relationship rather
than the charged quantity; from a total, count, or average
with no charging boundary stated; from quota, limit, and
capacity, bounds billable may be judged against; from price,
invoice, and charge amounts, money rather than a charged byte
quantity; from a sample or sampling; from evaluation; from
healthy, unknown, stale, empty, loading, and failed, states
billable must never imitate; from eligibility and scope; and
from a dash, zero, blank, bold number, quality pill, quiet
summary, or absent value, renderings that state no billable
account. Billable presentation governs the charged quantity
itself: identity, subject, charged quantity, counted
counterpart, direction, side, period, inclusions, coefficient
treatment, source, rounding, quality, freshness, evidence
gaps, residual risk, and change. A billable column was not
automatically a governed account stated, a zero was not
unrecorded, a complete quality pill was not proof nothing was
missing, a suggested coefficient beside the number was not a
coefficient applied, evidence for one subject was not
billable for its neighbours, and silence, delay, repeated
attempts, or an unverified override never prove billable is
measured, declared, unrecorded, complete, or absent by
themselves; that judgement is published, never assumed, and
billable is never dressed as healthy alone, unknown alone,
zero alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no billable account, and
claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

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
| Billable presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared billable treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Billable identity, subject, charged quantity, counted counterpart, direction, side, period, inclusions, coefficient treatment, source, clock, rounding, quality, freshness, evidence gaps, residual risk, change, and billable semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a billable account on its own say-so, and no
owner treats another owner's silence as proof billable is
measured, declared, unrecorded, complete, or absent. QA only
verifies and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope. Backend
publishes the identity, subject, charged quantity, counted
counterpart, direction, side, period, inclusions, coefficient
treatment, source, clock, rounding, quality, freshness,
evidence gaps, residual, and change rules; UI/UX states how
measured, declared, period-bound, aggregate, unrecorded,
anomalous, missing, unknown, loading, failed, empty, and stale
billable are presented, named, and reached. Neither may invent
the other's half: billable presentation never states a charged
quantity, counted counterpart, period, side, inclusion rule,
coefficient treatment, or rounding Backend did not publish,
and no surface presents a column, a quality pill, a suggested
coefficient, or a remainder as a governed billable account in a
way another surface contradicts. A secret beside a
billable-bearing surface is never billable text, and no
credential, token, private key, or webhook secret is ever
rendered to prove a quantity was charged.

## 2. Billable on merged `dev` today

No billable component ships, and whether a number is a charged
quantity for today, a charged quantity for a Jalali month, a
usage quantity wearing a billable heading, or a remainder
derived from a charged quantity is rebuilt surface by surface
from competing dialects. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `billable`
appears 44 times, `billing` 40, `wire` 241, `payload` 116,
`overhead` 63, `usage` 69, `quota` 33, `coefficient` 20,
`traffic` 261, `bytes` 212, `download` 110, `upload` 93,
`price` 10, `invoice` zero, `retransmission` zero, and
`forced-colors` and `aria-keyshortcuts` appear zero times. The
near words that do appear mean something else: wire is the
carrier-byte count, payload is the useful-byte count, usage is
the consumed count, and a suggested coefficient is a factor,
never a published charged account with its subject, direction,
side, period, inclusions, coefficient treatment, source, and
rounding. Whether a quiet number means bytes were charged over
a named period, counted today, read from a usage object, or
derived as a remainder is carried by adjacency and a local
heading, and no surface names identity, subject, charged
quantity, counted counterpart, direction, side, period,
inclusions, coefficient treatment, source, rounding, quality,
freshness, evidence gaps, residual risk, and change together
beside the subject.

The datacenter traffic table and chart are the first dialect,
a billable column and a bar with no period between them. A
per-datacenter row renders billable download beside upload and
payload download (`mesh.js:680-690`), a horizontal bar chart
plots billable download and upload per datacenter with each
value only in a `title` (`mesh.js:692-705`), and the FA and EN
labels honestly name the column billable download
(`mesh.js:30`, `169`), but which window the column covers,
which side counted it, what the charged count includes, and
how a missing billable value differs from a zero one are never
named; the byte formatter renders a missing value as a bare
dash (`mesh.js:412-417`).

The topology and tunnel surfaces are the second dialect,
billable download today beside an upload that is not declared
billable. A topology summary renders traffic today as billable
download and upload with arrows (`mesh.js:977`), a topology
detail KPI renders billable download today beside upload today
(`mesh.js:994-995`), and a tunnel detail footnote renders
billable download today under a wire and payload totals table
(`mesh.js:1294-1303`), honestly naming today in each case, but
whether upload is charged, merely consumed, or not charged at
all, which side the download was received on, and whether the
tunnel footnote and the topology KPI charge the same quantity
over the same window are never declared.

The billing tables are the third dialect, the richest account
and still split across two objects and a quality pill. In both
billing surfaces, datacenter, server, and tunnel rows for a
Jalali month render billable download from the billable
object's wire-received count beside upload from the usage
object's wire-sent count, payload download, and overhead, with
a price-coefficient hint and a suggested coefficient on the
datacenter row only (`mesh.js:1740-1748`, `1751-1757`,
`1760-1768`, `1778-1796`; `meshtabs.js:3838-3844`,
`3847-3851`, `3854-3861`, `3871-3889`), honestly naming
billable download as wire bytes received on the Iran side in
FA and EN (`mesh.js:134`, `263`; `meshtabs.js:326`) and
honestly showing the Jalali period beside the note, but why
one direction is charged from the billable object and the
other consumed from the usage object, whether the hint or the
suggested coefficient has been applied to any number on the
row, what a zero or absent billable cell means for the charge,
and which subjects a partial period moved are never declared.
The quality pill honestly names gaps and offline agents, yet
a missing quality object renders the same complete pill as a
verified-clean row (`mesh.js:1720-1729`;
`meshtabs.js:415-424`), unknown counters collapse into a dash
or not-available word inside a `title` behind the first
quality bit, and no row names its evidence gap beside the
charged quantity itself.

The dashboard aggregate is the fourth dialect, billable as one
side of a derived remainder. The dashboard honestly derives
the foreign remainder as wire minus billable Iran-side bytes
before turning counter deltas into rates
(`app.js:12390-12404`), but a missing billable value is read
as exactly zero before the subtraction (`app.js:12392`), so an
unrecorded charge and a recorded zero charge produce the same
remainder, and what happens when the remainder goes negative,
which subjects the aggregate charges, and over what window
the counter delta was taken are never declared beside the
rate.

The label senses are the fifth dialect, one FA and EN phrase
carrying every account. Billable download and its FA rendering
name the datacenter column, the topology KPI, the tunnel
footnote, and the monthly billing column alike
(`mesh.js:30`, `83`, `136`, `169`, `218`, `265`;
`meshtabs.js:296`, `326`), honestly as labels, but the same
words then carry a today quantity, a monthly quantity, and a
remainder input with no declaration separating the periods,
sides, and coefficient treatments for the operator reading
either language, and no invoice, price amount, or charge
amount anywhere states what the charged quantity costs.

## 3. The billable contract

- **Billable must earn its authority.** Billable is presented
  as effective only at a strength that names a real,
  Backend-published identity, subject, charged quantity and
  the counted counterpart, direction, side, period,
  inclusions, coefficient treatment, source, clock, rounding,
  quality, freshness, evidence gaps, residual risk, and change
  rules, and a manager verdict records why that variant,
  rather than a usage count alone, a quality pill alone, a
  qualitative claim, an empty state, or direct labelling,
  carries the meaning. Billable presentation never creates a
  charged quantity, counted counterpart, period, side,
  inclusion rule, coefficient treatment, or rounding Backend
  did not publish, never declares a charge from one number,
  heading, label, silence, delay, or repeated attempts, never
  extends one billable account to a neighbouring tunnel,
  engine, datacenter, session, cache entry, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or
  refresh alone. Presenting usage as charged, a complete pill
  as verified complete, a suggested coefficient as applied, a
  dash as unrecorded stated, a zero charge as unrecorded, a
  negative remainder as zero, silence as billable
  acknowledgement, a loading account as already charged, no
  record as one or as missing, a charged neighbour as this
  subject charged, and a subject outside the period as
  healthy are forbidden.
- **One family, named variants, declared semantics.** Billable
  is exactly one of: measured billable (charged quantity and
  counted counterpart both counted for a named subject,
  direction, side, and period, inclusions and coefficient
  treatment named); declared billable (a value published by a
  named upstream channel or authority, unit or its absence
  named, never measured by its presence); period-bound
  billable (a measured account bound to a named billing
  period and row kind, counted quantities and the
  billable-versus-usage split named); aggregate billable (a
  measured account summed or derived across named subjects or
  sides, remainder rules named); unrecorded billable (no
  charged quantity recorded, declared in words, never a dash
  or a zero); or no billable, declared as such (not
  applicable, or nothing is charged, in words). Each variant
  states its subject, charged quantity, counted counterpart,
  direction, side, period, inclusions, coefficient treatment,
  source, and rounding in the same declaration and is never a
  second badge, dash, or bold number in billable clothing.
- **Measured, declared, period-bound, aggregate, unrecorded,
  anomalous, missing, unknown, loading, failed, empty, and
  stale are twelve facts.** A counted charged quantity, a
  published declaration, a period-bound account, a summed or
  derived account, no value recorded, a charged quantity
  above its counted counterpart or a negative remainder, no
  value present, a question presently unanswerable, a read
  still in flight, a read that ended in error, a successful
  read that found nothing, and an old answer of known age are
  each named in words and never collapsed into one dash, one,
  bold number, pill, dot, toast, or absence. Collecting,
  insufficient, paused, stopped, enrolment-pending, expired,
  superseded, queued, waiting, remaining, recurred, shared,
  unreported, and unread are distinct further facts, billable
  is never dressed as safe or as healthy without the
  published record, and billable never masks degraded, down,
  cut, expired, revoked, or not-serving — those facts are
  named beside it, including an alert that was already open
  for a measured subject.
- **One billable, one billable record.** The same billable
  keeps one declared subject, charged quantity, counted
  counterpart, direction, side, period, inclusions,
  coefficient treatment, source, and rounding on card, table,
  chart, list, tooltip, and copied report, or the difference
  is a declared variant with its rule named in words where the
  values are compared. A today KPI beside a monthly column
  under one label, a dash beside its subject, a complete pill
  beside a missing quality object, a billable-object download
  beside a usage-object upload, and a subject charged on one
  surface and excluded on another are forbidden without that
  declaration; `title` alone is never the billable account. A
  repeated billable states whether it is one account
  continued, several accounts, or a re-measurement after new
  evidence, never a number whose rule is unstated.
- **Billable is a Backend fact, and says so.** A subject,
  charged quantity, counted counterpart, direction, side,
  period, inclusion rule, coefficient treatment, source, and
  rounding run on the exact Backend-published clock, records,
  and rules, never on a browser timer, a toast arrival time, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or an unaccepted offer,
  and the surface names that basis — and what backing up,
  restoring, rolling back, reconnecting, starting, cancelling,
  purging, or deleting the subject does to the billable
  record — in words where a billable label could appear to
  contradict the evidence. Quantities, periods, sides,
  inclusions, coefficient treatments, sources, and rounding
  are Backend facts and are never decided by a browser
  default, a list length, a chart rescale, or a refresh habit.
  A browser fallback value is named as a browser fallback,
  with its storage and restart behaviour, and is never dressed
  as subject billable.
- **Billable, loading, and failed are three states.** An
  unreported subject, charged quantity, counted counterpart,
  direction, side, period, inclusion rule, coefficient
  treatment, source, rounding, quality, or evidence gap is
  named in words and never a bare dash, a hidden ratio, an
  empty plan, a value the browser supplies, or a silently
  swallowed fetch; a failed billable read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale number dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — datacenter surface with subject,
  period, and charged quantity reachable, topology surface
  with subject and upload treatment declared apart, tunnel
  surface with subject and period declared apart, billing
  surface with subject, period, and billable-versus-usage
  declared apart, aggregate surface with subject, sides, and
  remainder declared apart, or record surface with subject,
  missing set, and unreachable reachable — with its keyboard
  model stated once; the same billable never has a current
  record on one surface, merely stale on another, and absent
  on a third without a verdict recording why. Acting on a
  billable state states whether it re-measures, widens,
  narrows, resets, or deletes, what evidence it re-reads, and
  what stop and rollback do to the account, before the
  operator commits; a destructive removal confirms with focus
  on Cancel and names the account it withdraws. A manual entry
  control, where one exists, is named as manual and its value
  is never dressed as automatically measured.
- **Billable is a promise kept in words.** A subject, charged
  quantity, counted counterpart, direction, side, period,
  inclusion rule, coefficient treatment, source, rounding, or
  change rule is never changed without the old and new rules
  both named in words before the change, and a past billing
  row keeps the billable state it was measured under; a
  partial rule names which subjects moved and which did not,
  an empty or invalid billable field is unset in words, never
  parsed as one, zero, unrecorded, missing, or a default, and
  an open, failed, expired, or closed billable account is a
  named state, never a silent absence. A declared billable
  state is part of the value: card, table, chart, list, and
  copied report carry one billable under one declared billable
  record, and billable presentation never turns a ratio into
  an evaluation or a pending confirmation into a declared
  account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, charged quantity,
  counted counterpart, direction, side, period, inclusions,
  coefficient treatment, source, rounding, quality, and state;
  a datacenter billable names its subject, period, and charged
  quantity, a topology billable its subject and upload apart,
  a tunnel billable its subject and period apart, a billing
  billable its subject, period, and coefficient apart, an
  aggregate billable its subject, sides, and remainder apart,
  a credential billable its subject and former scope apart, a
  panel billable its browser fallback apart, a record billable
  its subject and missing set, and a secret beside a
  billable-bearing surface is never billable text. A billable
  account is never auto-corrected by a decision; forcing a
  billable declaration, re-measurement, reset, or removal is a
  separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Billable text is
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
  FA/RTL and EN/LTR; technical billable values stay one token
  isolated in `<bdi>` under Q4, subject and quantity words
  stay with them, and no mirroring reverses charged and
  counted, RX and TX, download and upload, before and after,
  start and end, Iran and foreign, or inside and outside the
  tunnel. Fixed agent order under D4 is never re-sorted by a
  billable state.
- **Billable keeps its identity and actions.** Each
  billable-bearing subject or chart names its subject in
  words, its charged quantity, counted counterpart, direction,
  side, period, inclusions, coefficient treatment, source, and
  rounding are stated beside it and never by colour, glyph, or
  bold weight alone, and any action inside or beside a
  billable-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No billable option,
  subject, quantity, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A billable-bearing
  subject wraps with its surface without clipping subject,
  charged quantity, counted counterpart, direction, side,
  period, inclusions, coefficient treatment, source, rounding,
  quality, freshness, change, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating billable surface is a named variant
  with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, billable
  identity and state survive in system colours and words;
  under reduced-motion, a billable-bearing word still updates
  in words without moving content or implying an account that
  has not been accepted.

## 4. Proposal gate

Every billable change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a usage count
alone, a quality pill alone, a qualitative claim, an empty
state, or direct labelling cannot carry the meaning as well;
the billable identity, subject, charged quantity, counted
counterpart, direction, side, period, inclusions, coefficient
treatment, source, clock, rounding, quality, freshness,
evidence gaps, residual risk, change, and billable semantics
as published by Backend, including what happens on loss,
pending, partial rule, refusal, open-ended exposure, rollback,
and re-verification and when the billable state takes effect;
the variant and its presentation pattern and measured/
declared/period-bound/aggregate/unrecorded/anomalous/missing/
unknown/loading/failed/empty/stale rule; the surfaces and
sections affected; the billable and call-site count counted on
merged `dev` before the change, script-injected markup
included; billable wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing billable to fake a declared account,
hide an uncounted subject or quantity, overwrite an account
silently, spend a confirmation window silently, declare a
value without its evidence path, or carry state is forbidden.
No data, state, rule, or effect is invented here; an
unreturned billable account stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Billable proof, every change

Proof is per surface, never per billable state in isolation,
in FA and EN, light and dark.

- Every billable state actually takes effect with its declared
  variant and semantics: the declared subject, charged
  quantity, counted counterpart, direction, side, period,
  inclusions, coefficient treatment, source, and rounding are
  present at that call site, verified in the rendered layout,
  not assumed from the control name.
- The billable state is announced with its subject and state;
  subject, charged, counted, measured, declared, period-bound,
  aggregate, unrecorded, anomalous, missing, unknown, loading,
  failed, empty, stale, and current read in words, and empty,
  loading, and failed states are named, never an exact value,
  a bare dash, a bare question mark, a supplied one, a
  supplied zero, a hidden ratio, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: charged quantity
  exactly equal to its counted counterpart, zero charged with
  counted bytes present, charged recorded as exactly zero,
  zero counted and zero charged, charged above counted, a
  negative foreign remainder, charged of exactly zero beside
  unrecorded billable, one subject measured, one subject
  excluded, a complete pill beside a missing quality object,
  a suggested coefficient beside an uncharged upload, evidence
  expected but none taken, a subject added while the checker
  runs, monitoring off beside a measured subject, a manual
  entry beside automatic measurement, a browser fallback
  beside a server value, an alert already open for a measured
  subject, and across a re-measurement render the declared
  state, verdict, and label, a billable claim follows exactly
  the declared rule, a partial rule names every subject's
  state, confirmation expiry rolls back in words, a failed
  read names which part of the account still stands, and one
  billable keeps one billable record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  charged/counted, RX/TX, start/end, giver/receiver,
  sent/received, preserved/deleted, Iran/foreign, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, charged
  quantity, counted counterpart, direction, side, period,
  inclusions, coefficient treatment, source, rounding,
  quality, freshness, change, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  billable state; removing colour, badge, and bold styling
  loses no information.
- Focus preserves update and re-render; billable controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and a billable change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  billable-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never billable acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the billable
   call sites counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared billable
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both plans;
   the billable never silently shrinks, and a removed dialect
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same billables; screenshots are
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
  Billable state and empty text follow the same rule; no
  billable or state word is baked into markup in one language
  only, and the existing FA rendering of billable, wire,
  payload, usage, and billing wording is reconciled through
  that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Billable for a subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No billable change waives either gate; a
  destructive action beside a billable-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no billable label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection billable pattern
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
one billable score. A billable change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, charged quantity, counted counterpart,
direction, side, period, inclusions, coefficient treatment,
source, rounding, quality, freshness, evidence gaps, residual
risk, change, and identity in words, C4 billable state,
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
and identity, billable state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries datacenter-table, bar-chart, topology-KPI,
tunnel-footnote, monthly-billing-row, dashboard-remainder,
and shared-label dialects with no declared identity, subject,
charged quantity, counted counterpart, direction, side,
period, inclusions, coefficient treatment, source, rounding,
quality, freshness, evidence gaps, or residual risk, a
datacenter column with no period and a dash for missing,
topology and tunnel surfaces whose upload treatment is never
declared, billing rows mixing billable-object download with
usage-object upload beside hint and suggested coefficients
whose application is never stated, a quality pill that reads
complete when its quality object is missing, a dashboard
remainder that reads a missing charge as zero and never
declares its negative case, and one label carrying today and
monthly quantities alike, with measured, declared,
unrecorded, anomalous, missing, unknown, loading, and failed
collapsed into numbers, dashes, absence, or swallowed reads
and no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| BIL1 | Manager verdict adopting this billable process | Manager, UI/UX |
| BIL2 | One billable family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| BIL3 | Identity, subject, charged quantity, counted counterpart, direction, side, period, inclusions, coefficient treatment, source, rounding, quality, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| BIL4 | Subject identity and billable in words beside the billable-bearing form, never a bare column, complete pill, or shared label | Frontend #1, QA |
| BIL5 | Measured, declared, unrecorded, anomalous, missing, unknown, loading, and failed billable states named | Frontend #2, Backend |
| BIL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| BIL7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| BIL8 | Billable labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| BIL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| BIL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap,
sampling, evaluation, trigger, arming, disarming, firing,
threshold, spike, alert, watchdog, schedule, failover,
fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair,
restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime,
downtime, agent-status, or tunnel-alerting change so variant,
subject, charged quantity, counted counterpart, direction,
side, period, inclusions, coefficient treatment, source,
rounding, quality, freshness, evidence gaps, and change apply
from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
