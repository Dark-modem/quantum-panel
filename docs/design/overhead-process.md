# Overhead process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (overhead presentation, naming,
variants, identity/subject/wire/payload/excess/direction/window/
inclusion/source/rounding/freshness/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This document
governs overhead itself: one published, governed account of the
excess a named subject carries — for example a tunnel's
wire-to-payload byte ratio today, an engine's RX and TX overhead
ratios, a billing row's overhead ratio for a month, or a method's
manifest overhead number whose unit upstream does not define. It
carries a published identity, subject, wire bytes, payload bytes,
the excess between them, direction, window, what the wire count
includes and excludes (headers, retransmissions, keepalives,
control traffic), source and clock, rounding, the zero-payload
undefined case, the wire-below-payload anomaly, freshness,
evidence gaps, residual risk, and how the account changes or is
superseded. It is distinct from a ratio, the computed relationship
an overhead account may render but never the whole account; from
a coefficient, a factor applied or suggested for a base quantity
rather than an observed excess; from a percent, fraction, share,
or rate rendering, a presentation form rather than the excess
behind it; from wire and payload themselves, the two counted
quantities rather than their governed difference; from a total or
count, a sum with no excess stated; from an average, a value over
samples rather than an excess; from quota, limit, and capacity,
bounds overhead may be judged against; from a sample or sampling,
one taken value or the regime that takes values; from evaluation,
an assessment rather than the excess assessed; from healthy,
unknown, stale, empty, loading, and failed, states overhead must
never imitate; from eligibility and scope, who may enter or where
a boundary lies rather than what excess was counted; and from a
dash, zero, blank, bold number, quiet summary, or absent value,
renderings that state no overhead. Overhead presentation governs
the excess itself: identity, subject, wire, payload, excess,
direction, window, inclusions, source, rounding, freshness,
evidence gaps, residual risk, and change. A ratio was not
automatically an overhead account, a manifest number was not a
measured excess, a dash was not undefined overhead stated in
words, a low ratio was not efficiency declared, evidence for one
subject was not overhead for its neighbours, and silence, delay,
repeated attempts, or an unverified override never prove overhead
is measured, declared, undefined, missing, anomalous, or absent
by themselves; that judgement is published, never assumed, and
overhead is never dressed as healthy alone, unknown alone, zero
alone, one alone, a prediction, recovery, or a cure. It changes
no surface, implements nothing, declares no overhead, and claims
no sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Overhead presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared overhead treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Overhead identity, subject, wire, payload, excess, direction, window, inclusions, source, clock, rounding, freshness, evidence gaps, residual risk, change, and overhead semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares overhead on its own say-so, and no owner treats
another owner's silence as proof overhead is measured, declared,
undefined, or absent. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity, subject,
wire, payload, excess, direction, window, inclusions, source,
clock, rounding, freshness, evidence gaps, residual, and change
rules; UI/UX states how measured, declared, undefined, anomalous,
missing, unknown, loading, failed, empty, and stale overhead are
presented, named, and reached. Neither may invent the other's
half: overhead presentation never states a wire count, payload
count, window, inclusion rule, or rounding Backend did not
publish, and no surface presents a ratio, a manifest number, or a
qualitative claim as a governed overhead account in a way another
surface contradicts. A secret beside an overhead-bearing surface
is never overhead text, and no credential, token, private key, or
webhook secret is ever rendered to prove overhead was counted.

## 2. Overhead on merged `dev` today

No overhead component ships, and whether a number is a measured
excess, a manifest declaration, a billing ratio, or a qualitative
claim is rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style files
checked on merged `dev`, `overhead` appears 63 times, `wire` 241,
`payload` 116, `coefficient` 20, `coeff` 38, `suggested` 23,
`billing` 40, `traffic` 261, `bytes` 212, `retransmission` zero,
the Persian سربار 9 times, and `forced-colors` and
`aria-keyshortcuts` appear zero times. The near words that do
appear mean something else: wire is a counted quantity, payload
is a counted quantity, a coefficient is a factor, and a ratio is
an observed relationship, never a published excess with its
subject, direction, window, inclusions, source, and rounding.
Whether a quiet number means excess was measured over a named
window, declared by an upstream manifest with no unit, computed
for a billing month, or merely claimed in prose is carried by
adjacency and a local heading, and no surface names identity,
subject, wire, payload, excess, direction, window, inclusions,
source, rounding, freshness, evidence gaps, residual risk, and
change together beside the subject.

The tunnel tile is the first dialect, a measured ratio stated in
full and its account left to a tooltip. The tile honestly defines
overhead as the wire-to-payload byte ratio today and honestly
separates a computed ratio from a coefficient applied to bytes in
FA and EN (`meshtabs.js:89`), honestly declares overhead
undefined with zero payload or missing data (`meshtabs.js:90`),
and honestly renders the ratio with a multiplication sign to two
decimals or a dash (`meshtabs.js:1654-1655`, `1773`). Yet the
definition and the undefined reason live only in the tile's
`title`, no surface names the wire and payload byte counts behind
the ratio, the exact boundary of today, which directions and
retransmissions are included, or why this surface rounds to two
decimals while its neighbours use three, so a governed excess and
a bare quotient read alike.

The topology KPI is the second dialect, the same excess beside a
share and its basis left behind it. The topology view honestly
labels overhead as wire divided by payload in FA and EN
(`mesh.js:84`, `219`), honestly renders it to three decimals or
as not-available beside the topology traffic share
(`mesh.js:1288-1289`), and honestly shows wire and payload rates
per direction in the neighbouring KPI (`mesh.js:1285-1287`). Yet
no surface names the counted bytes, the window the ratio covers,
whether the rates beside it are the same evidence or a different
instant, or what not-available means here against the tunnel
tile's dash, so two absences and two precisions carry one word.

The per-engine view is the third dialect, direction-split ratios
stated in full and their derivation left to adjacency. The mesh
view honestly fetches engine overhead beside coefficient
suggestions (`mesh.js:1616-1617`), honestly renders overhead RX
and TX to three decimals beside a bold suggested coefficient
(`mesh.js:111`, `1623-1629`), and honestly dashes a missing
ratio. Yet a ratio of exactly zero is dashed by the same falsy
test as a missing one, no surface names which traffic, window, or
datacenter produced either direction, and the suggestion the
overhead feeds is bold while the evidence is not, so a proposal
reads as the account and its basis is word-free.

The billing tables are the fourth dialect, a monthly ratio stated
in adjacent columns and its inclusions left to a heading. Both
billing views honestly render overhead ratio per datacenter,
server, and tunnel to three decimals with a dash for a missing
value and a quality pill beside it (`mesh.js:137`, `1745`,
`1756`, `1767`, `1785-1795`; `meshtabs.js:3841`, `3850`, `3860`,
`3878-3889`), and honestly bound the report by a Jalali month
range. Yet the wire columns mix billable and usage counts by
direction, no surface names which count the ratio divides, what
the wire count includes, or what a dash means for each row kind,
and hint and suggested coefficients sit beside the ratio with no
words separating observed excess from proposed factor, so three
different kinds of number read as one kind.

The manifest method table is the fifth dialect, a declared number
stated in full and its unit honestly disclaimed. The cores view
honestly renders each method's overhead exactly as the
quantum-cores manifest publishes it, honestly warns that upstream
defines no unit for the number yet in the column tooltip and the
detail note (`app.js:13417`, `13436`, `13446`, `13466`,
`13544-13545`), and honestly dashes an absent value, with سربار
as the Persian label (`i18n-fa.js:3719`). Yet the number is a
string rendered as-is with no subject window, direction, or
inclusion rule, the disclaimer lives in a `title` and a detail
note rather than beside every value, and qualitative claims
elsewhere — overhead behaviour less battle-tested
(`mesh.js:93`, `227`), double-crypto overhead on low-power VPS
(`i18n-fa.js:502`), ultra-low overhead (`i18n-fa.js:1289`) —
share the word with no measured account behind them, so a
declaration, a measurement, and a marketing claim read alike.

## 3. The overhead contract

- **Overhead must earn its authority.** Overhead is presented as
  effective only at a strength that names a real,
  Backend-published identity, subject, wire bytes, payload bytes,
  excess, direction, window, inclusions, source, clock, rounding,
  freshness, evidence gaps, residual risk, and change rules, and a
  manager verdict records why that variant, rather than a ratio
  alone, a manifest number alone, a qualitative claim, an empty
  state, or direct labelling, carries the meaning. Overhead
  presentation never creates a wire count, payload count, window,
  inclusion rule, or rounding Backend did not publish, never
  declares overhead from one number, heading, label, silence,
  delay, or repeated attempts, never extends one overhead account
  to a neighbouring tunnel, engine, datacenter, session, cache
  entry, or record, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by a
  silent push or refresh alone. Presenting a ratio as the whole
  account, a manifest number as measured, a dash as undefined
  stated, a zero ratio as missing, wire below payload as
  efficiency, silence as overhead acknowledgement, a loading
  account as already counted, no record as one or as missing, a
  counted neighbour as this subject measured, and a subject
  outside the window as healthy are forbidden.
- **One family, named variants, declared semantics.** Overhead is
  exactly one of: measured overhead (wire and payload both
  counted for a named subject, direction, and window, inclusions
  named); declared overhead (a value published by a named
  upstream manifest or authority, unit or its absence named,
  never measured by its presence); billing overhead (a measured
  account bound to a named billing period and row kind, counted
  quantities named); engine overhead (a measured account split by
  direction for a named engine, window named); undefined overhead
  (zero payload or missing data declared in words, never a dash);
  or no overhead, declared as such (not applicable, or no excess
  exists, in words). Each variant states its subject, wire,
  payload, excess, direction, window, inclusions, source, and
  rounding in the same declaration and is never a second badge,
  dash, or bold number in overhead clothing.
- **Measured, declared, billing, engine, undefined, anomalous,
  missing, unknown, loading, failed, empty, and stale are twelve
  facts.** A counted excess, a published declaration, a
  period-bound account, a direction-split account, an
  unanswerable quotient, wire below payload, no value recorded, a
  question presently unanswerable, a read still in flight, a read
  that ended in error, a successful read that found nothing, and
  an old answer of known age are each named in words and never
  collapsed into one dash, one, bold number, pill, dot, toast, or
  absence. Collecting, insufficient, paused, stopped,
  enrolment-pending, expired, superseded, queued, waiting,
  remaining, recurred, shared, unreported, and unread are distinct
  further facts, overhead is never dressed as safe or as healthy
  without the published record, and overhead never masks
  degraded, down, cut, expired, revoked, or not-serving — those
  facts are named beside it, including an alert that was already
  open for a measured subject.
- **One overhead, one overhead record.** The same overhead keeps
  one declared subject, wire, payload, excess, direction, window,
  inclusions, source, and rounding on card, table, chart, list,
  tooltip, and copied report, or the difference is a declared
  variant with its rule named in words where the values are
  compared. A two-decimal tile beside a three-decimal KPI, a dash
  beside its subject, a manifest number beside a measured ratio,
  and a subject measured on one surface and excluded on another
  are forbidden without that declaration; `title` alone is never
  the overhead account. A repeated overhead states whether it is
  one account continued, several accounts, or a re-measurement
  after new evidence, never a number whose rule is unstated.
- **Overhead is a Backend fact, and says so.** A subject, wire
  count, payload count, excess, direction, window, inclusion
  rule, source, and rounding run on the exact Backend-published
  clock, records, and rules, never on a browser timer, a toast
  arrival time, a string comparison of loaded reports, a source
  enum the browser maps to a friendlier word, or an unaccepted
  offer, and the surface names that basis — and what backing up,
  restoring, rolling back, reconnecting, starting, cancelling,
  purging, or deleting the subject does to the overhead record —
  in words where an overhead label could appear to contradict the
  evidence. Counts, windows, inclusions, sources, and rounding
  are Backend facts and are never decided by a browser default, a
  list length, a chart rescale, or a refresh habit. A browser
  fallback value is named as a browser fallback, with its storage
  and restart behaviour, and is never dressed as subject overhead.
- **Overhead, loading, and failed are three states.** An
  unreported subject, wire count, payload count, direction,
  window, inclusion rule, source, rounding, or evidence gap is
  named in words and never a bare dash, a hidden ratio, an empty
  plan, a value the browser supplies, or a silently swallowed
  fetch; a failed overhead read names the failure, which part of
  the account still stands, and the retry, and never leaves a
  stale number dressed as current. State text follows the single
  copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — tunnel surface with subject, window, and counted
  bytes reachable, topology surface with subject and share
  declared apart, engine surface with subject and RX/TX declared
  apart, billing surface with subject, period, and
  ratio-versus-coefficient declared apart, manifest surface with
  subject and unit absence declared, or record surface with
  subject, missing set, and unreachable reachable — with its
  keyboard model stated once; the same overhead never has a
  current record on one surface, merely stale on another, and
  absent on a third without a verdict recording why. Acting on an
  overhead state states whether it re-measures, widens, narrows,
  resets, or deletes, what evidence it re-reads, and what stop
  and rollback do to the account, before the operator commits; a
  destructive removal confirms with focus on Cancel and names the
  account it withdraws. A manual entry control, where one exists,
  is named as manual and its value is never dressed as
  automatically measured.
- **Overhead is a promise kept in words.** A subject, wire count,
  payload count, excess, direction, window, inclusion rule,
  source, rounding, or change rule is never changed without the
  old and new rules both named in words before the change, and a
  past billing row keeps the overhead state it was measured
  under; a partial rule names which subjects moved and which did
  not, an empty or invalid overhead field is unset in words,
  never parsed as one, zero, undefined, missing, or a default,
  and an open, failed, expired, or closed overhead account is a
  named state, never a silent absence. A declared overhead state
  is part of the value: card, table, chart, list, and copied
  report carry one overhead under one declared overhead record,
  and overhead presentation never turns a ratio into an evaluation
  or a pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, wire, payload, excess, direction,
  window, inclusions, source, rounding, and state; a tunnel
  overhead names its subject, window, and counted bytes, a
  topology overhead its subject and share apart, an engine
  overhead its subject and directions apart, a billing overhead
  its subject, period, and coefficient apart, a manifest overhead
  its subject and unit absence, a credential overhead its subject
  and former scope apart, a panel overhead its browser fallback
  apart, a record overhead its subject and missing set, and a
  secret beside an overhead-bearing surface is never overhead
  text. An overhead account is never auto-corrected by a
  decision; forcing an overhead declaration, re-measurement,
  reset, or removal is a separate, confirmed operator action on
  the exact subject and account.
- **Type and colour come from tokens only.** Overhead text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and
  literal state colours are closed. Measured, declared, billing,
  engine, undefined, anomalous, missing, unknown, loading,
  failed, empty, stale, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, bold weight,
  or disabled styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical overhead values stay one token isolated in
  `<bdi>` under Q4, subject and quantity words stay with them, and
  no mirroring reverses wire and payload, RX and TX, download and
  upload, before and after, start and end, Iran and foreign, or
  inside and outside the tunnel. Fixed agent order under D4 is
  never re-sorted by an overhead state.
- **Overhead keeps its identity and actions.** Each
  overhead-bearing subject or chart names its subject in words,
  its wire, payload, excess, direction, window, inclusions,
  source, and rounding are stated beside it and never by colour,
  glyph, or bold weight alone, and any action inside or beside an
  overhead-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No overhead option, subject,
  quantity, or rollback path is reachable only by hover or
  `title`.
- **Size and survival are declared.** An overhead-bearing subject
  wraps with its surface without clipping subject, wire, payload,
  excess, direction, window, inclusions, source, rounding,
  freshness, change, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating overhead surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, overhead identity and
  state survive in system colours and words; under reduced-motion,
  an overhead-bearing word still updates in words without moving
  content or implying an account that has not been accepted.

## 4. Proposal gate

Every overhead change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a ratio alone, a
manifest number alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the overhead
identity, subject, wire, payload, excess, direction, window,
inclusions, source, clock, rounding, freshness, evidence gaps,
residual risk, change, and overhead semantics as published by
Backend, including what happens on loss, pending, partial rule,
refusal, open-ended exposure, rollback, and re-verification and
when the overhead state takes effect; the variant and its
presentation pattern and measured/declared/billing/engine/
undefined/anomalous/missing/unknown/loading/failed/empty/stale
rule; the surfaces and sections affected; the overhead and
call-site count counted on merged `dev` before the change,
script-injected markup included; overhead wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned,
not accepted. Repurposing overhead to fake a declared account,
hide an uncounted subject or quantity, overwrite an account
silently, spend a confirmation window silently, declare a value
without its evidence path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned overhead
account stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Overhead proof, every change

Proof is per surface, never per overhead state in isolation, in
FA and EN, light and dark.

- Every overhead state actually takes effect with its declared
  variant and semantics: the declared subject, wire, payload,
  excess, direction, window, inclusions, source, and rounding are
  present at that call site, verified in the rendered layout, not
  assumed from the control name.
- The overhead state is announced with its subject and state;
  subject, wire, payload, measured, declared, billing, engine,
  undefined, anomalous, missing, unknown, loading, failed, empty,
  stale, and current read in words, and empty, loading, and
  failed states are named, never an exact value, a bare dash, a
  bare question mark, a supplied one, a supplied zero, a hidden
  ratio, or a silently swallowed read.
- Boundary cases are proven at the boundary: wire exactly equal
  to payload, zero payload with wire present, zero wire and zero
  payload, wire below payload, a ratio of exactly zero, one
  subject measured, one subject excluded, a manifest number
  beside a measured ratio, a two-decimal tile beside a
  three-decimal KPI, evidence expected but none taken, a subject
  added while the checker runs, monitoring off beside a measured
  subject, a manual entry beside automatic measurement, a browser
  fallback beside a server value, an alert already open for a
  measured subject, and across a re-measurement render the
  declared state, verdict, and label, an overhead claim follows
  exactly the declared rule, a partial rule names every subject's
  state, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one overhead
  keeps one overhead record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no wire/payload, RX/TX,
  start/end, giver/receiver, sent/received, preserved/deleted, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, wire, payload,
  excess, direction, window, inclusions, source, rounding,
  freshness, change, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the overhead
  state; removing colour, badge, and bold styling loses no
  information.
- Focus preserves update and re-render; overhead controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and an overhead change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  overhead-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never overhead acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the overhead
   call sites counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared overhead
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; the
   overhead never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same overheads; screenshots are re-taken,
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
  are wired today. Overhead state and empty text follow the same
  rule; no overhead or state word is baked into markup in one
  language only, and the existing FA rendering of overhead, wire,
  payload, ratio, and billing wording is reconciled through that
  one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection
  only in its own sections. Overhead for a subject inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No overhead change
  waives either gate; a destructive action beside an
  overhead-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no overhead label calls a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection overhead pattern is introduced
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
one overhead score. An overhead change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, wire, payload, excess, direction, window, inclusions,
source, rounding, freshness, evidence gaps, residual risk,
change, and identity in words, C4 overhead state, consequence,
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
identity, overhead state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries tunnel-tile, topology-KPI, per-engine-direction,
billing-row, and manifest-number dialects with no declared
identity, subject, wire, payload, excess, direction, window,
inclusions, source, rounding, freshness, evidence gaps, or
residual risk, a tunnel ratio whose definition and undefined
reason live only in a tooltip and whose counted bytes are never
named, a topology ratio at three decimals beside not-available
against the tile's two decimals and dash, an engine view that
dashes a zero ratio as missing beside a bold suggestion, billing
rows mixing billable and usage wire counts beside hint and
suggested coefficients, and a manifest number with no unit
sharing the word with qualitative claims, with measured,
declared, undefined, anomalous, missing, unknown, loading, and
failed collapsed into numbers, dashes, absence, or swallowed
reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| OVH1 | Manager verdict adopting this overhead process | Manager, UI/UX |
| OVH2 | One overhead family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| OVH3 | Identity, subject, wire, payload, excess, direction, window, inclusions, source, rounding, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| OVH4 | Subject identity, wire, and payload in words beside the overhead-bearing form, never a bare ratio or manifest number | Frontend #1, QA |
| OVH5 | Measured, declared, undefined, anomalous, missing, unknown, loading, and failed overhead states named | Frontend #2, Backend |
| OVH6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| OVH7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| OVH8 | Overhead labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| OVH9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| OVH10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger,
arming, disarming, firing, threshold, spike, alert, watchdog,
schedule, failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, wire, payload, excess, direction, window,
inclusions, source, rounding, freshness, evidence gaps, and
change apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains last,
after a recount.
