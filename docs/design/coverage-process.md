# Coverage process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (coverage presentation, naming,
variants, identity/subject/set/signal/scope/denominator/
covered-and-uncovered-counts/exclusions/window/freshness/
evidence-gap/residual/refusal presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs coverage itself: one published,
governed account of which named subjects, records, methods, or
signals are inside a named observation, alerting, sampling, or
checking set, and which are outside it, for a named window — for
example which tunnels alert monitoring watches, which agents a
watchdog checks, which methods a checker knows, which samples a
history holds, or which parameters an engine covers. It carries a
published identity, subject, set, signal, scope, denominator,
covered and uncovered counts, exclusions with their reasons,
window, freshness, evidence gaps, the clock and source, residual
risk, and how coverage changes, expires, or is superseded. It is
distinct from a gap, an absence inside coverage rather than the set
itself; from monitored and not monitored, one subject's observation
switch rather than the whole set account; from a watchdog, a
checker rather than what it checks; from an alert, a finding rather
than the subjects watched for findings; from sampling, the regime
that takes values rather than which subjects it takes them from;
from a sample, one taken value rather than the set sampled; from
evaluation, an assessment rather than the subjects assessed; from
healthy, a summary verdict rather than the set behind it; from
unknown, a question presently unanswerable rather than a subject
outside the set; from stale, an old answer of known age rather than
no observation at all; from empty, a successful read that found
nothing rather than a set that never included the subject; from
loading and failed reads; from down, offline, degraded, disabled,
revoked, and not installed, subject states coverage must never
imitate; from eligibility, whether a subject may enter a set rather
than whether it is in one; from scope alone, a boundary word rather
than the counted set inside it; from a missing record or method,
one absent item rather than the governed set account; and from a
dash, zero, blank, flat line, hidden row, quiet summary, or absent
alert, renderings that state no coverage. Coverage presentation
governs the set itself: identity, subject, set, signal, scope,
denominator, covered and uncovered counts, exclusions, window,
freshness, evidence gaps, residual risk, and change. A parameter
note was not a governed coverage account, a not-monitored label was
not the set behind it, no open alert was not full coverage, a quiet
summary was not every subject watched, a missing count was not its
denominator, a covered comment was not a published set, evidence
present for one subject was not coverage of its neighbours, and
silence, delay, repeated attempts, or an unverified override never
prove coverage is full, partial, excluded, planned, unplanned,
expired, or superseded by themselves; that judgement is published,
never assumed, and coverage is never dressed as healthy alone,
unknown alone, degraded alone, down alone, offline alone, disabled
alone, loading alone, failed alone, empty alone, stale alone, zero
alone, a prediction, recovery, or a cure. It changes no surface,
implements nothing, declares no coverage, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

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
| Coverage presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared coverage treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Coverage identity, subject, set, signal, scope, denominator, covered and uncovered counts, exclusions, window, freshness, evidence gaps, residual risk, change, and coverage eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares coverage on its own say-so, and no owner treats
another owner's silence as proof a subject is covered or uncovered.
QA only verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope. Backend
publishes the identity, subject, set, signal, scope, denominator,
covered and uncovered counts, exclusions, window, freshness,
evidence gaps, residual, and change rules; UI/UX states how
coverage, full, partial, none, excluded, planned, unplanned,
unknown, loading, failed, empty, and stale are presented, named,
and reached. Neither may invent the other's half: coverage
presentation never states a set, denominator, count, exclusion, or
window Backend did not publish, and no surface presents a quiet
summary, a not-monitored label, a missing list, or a parameter note
as a governed coverage account in a way another surface
contradicts. A secret beside a coverage-bearing surface is never
coverage text, and no credential, token, private key, or webhook
secret is ever rendered to prove a subject was watched.

## 2. Coverage on merged `dev` today

No coverage component ships, and whether a subject is watched,
checked, sampled, known to a checker, or merely quiet is rebuilt
surface by surface from competing dialects. Across the twenty-one
panel script, markup, and style files checked on merged `dev`,
`coverage` appears once and `covered` once, `uncovered` zero times,
`cover` 36, `monitored` 2, `not monitored` 2, `watchdog` 63,
`alert` 212, `sample` 36, `gap` 963, `missing` 71, `unknown` 153,
`healthy` 102, `scope` 24, `excluded` 6, `exclusion` 0, `eligible`
2, `eligibility` 1, `denominator` 0, and `forced-colors` and
`aria-keyshortcuts` appear zero times. The near words that do
appear mean something else: `coverage` is an engine parameter note,
`covered` is a topology code comment, `not monitored` is one
summary state, and a quiet summary is a verdict, never a published
set with its denominator, covered and uncovered counts, exclusions,
window, and freshness. Whether a quiet chart means every subject is
watched and well, some subjects were never in the set, monitoring
is off, a checker does not know a method, or a history only holds
browser-open samples is carried by adjacency and a local caption,
and no surface names identity, subject, set, signal, scope,
denominator, covered and uncovered counts, exclusions, window,
freshness, evidence gaps, residual risk, and change together beside
the subject.

The engine parameter note is the first dialect, coverage named in
full as a caveat and the set left unstated. The matrix note honestly
says other engines are experimental because their parameter
coverage, overhead behaviour, and failure modes are less
battle-tested (`mesh.js:93`). Yet no surface names which parameters
each engine covers, out of what denominator, which are uncovered,
or what an uncovered parameter does to a tunnel that selects it, so
one caveat word reads as the whole coverage vocabulary and a
governed set has no word of its own. Those local renderings are
existing presentation, never a coverage record invented here; sets,
denominators, and exclusions remain Backend facts.

The health summary is the second dialect, monitoring state stated
in full and the watched set left implied. The summary honestly
separates unknown when alerts could not load, not monitored when
alert monitoring is off, and healthy when there are no open alerts
(`app.js:12379-12389`), FA honestly renders not monitored and alert
monitoring is off (`i18n-fa.js:4-5`), the alert list honestly reads
no open alerts, all quiet (`app.js:12288`), and a tunnel with no
findings honestly reads everything checks out (`app.js:8293`). Yet
no surface names which subjects the alert set covers, which are
excluded or never enrolled, or whether healthy means watched-and-
well or merely unwatched-and-quiet, so a quiet summary reads as
full coverage and an uncovered subject hides behind it.

The watchdog hint is the third dialect, a checker described in full
and its checked set left to a sentence. The hint honestly says it
monitors GRE ping and the FRP service every minute and sends
Telegram alerts with optional auto-restart after consecutive
failures (`app.js:926`), and FA honestly renders the same cadence
and consequence (`i18n-fa.js:553`). Yet no surface names which
agents, tunnels, or services are inside that minute check, which
are outside it, or what happens to a subject added while the
watchdog runs, so a cadence sentence reads as a coverage account
and enrolment is invisible.

The missing-methods cell and the topology comment are the fourth
dialect, an uncovered set and an uncovered tunnel each delivered in
full and the denominator behind them left invisible. The checker
honestly renders a dash when the missing list is not an array, zero
when it is empty, and a counted disclosure naming each missing
method when it is not (`app.js:14305-14309`), the column honestly
names missing methods (`app.js:14405`, `14414`), and topology code
honestly comments on inventory tunnels not covered, resolved by
endpoint IP (`topology.js:674`). Yet no surface names the full set
the missing methods are missing from, whether the dash means
unread, unreported, excluded, or not applicable, or which tunnels
the inventory set covers beside the ones it does not, so one dash
and one comment carry several sets and neither reads as coverage
stated.

## 3. The coverage contract

- **Coverage must earn its authority.** Coverage is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, set, signal, scope, denominator, covered and
  uncovered counts, exclusions, window, freshness, evidence gaps,
  residual risk, and change rules, and a manager verdict records
  why that variant, rather than a quiet summary, a not-monitored
  label, a missing list, a parameter note, an empty state, or
  direct labelling, carries the meaning. Coverage presentation
  never creates a set, denominator, count, exclusion, or window
  Backend did not publish, never declares coverage from one summary,
  count, label, silence, delay, or repeated attempts, never extends
  one coverage account to a neighbouring connection, session, cache
  entry, engine, or record, never substitutes for a heading,
  caption, or empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting no open alert as
  full coverage, a covered count as its denominator, silence as
  coverage acknowledgement, a loading account as already covered,
  no record as zero or full coverage, a watched neighbour as this
  subject watched, and a subject outside the set as healthy are
  forbidden.
- **One family, named variants, declared semantics.** Coverage is
  exactly one of: monitoring coverage (named subjects inside a
  named alerting or watchdog set for a named window); sampling
  coverage (named subjects and signals a named history or series
  actually holds, browser absence declared apart); checker coverage
  (named methods, parameters, or records a named checker knows,
  with the unknown remainder named); inventory coverage (named
  subjects a named inventory, topology, or registry resolves, with
  the unresolved remainder named); evidence coverage (a named
  question the available evidence can answer for named subjects,
  with the unanswerable remainder named); record coverage (named
  records present, readable, and reachable, the secret itself never
  rendered); or no coverage, declared as such (no subject inside
  the named set, in words). Each variant states its subject, set,
  signal, scope, denominator, covered and uncovered counts,
  exclusions, window, freshness, and change in the same declaration
  and is never a second badge, dash, or refresh button in coverage
  clothing.
- **Coverage, full, partial, none, excluded, planned, unplanned,
  unknown, loading, failed, empty, and stale are twelve facts.** A
  named set account, every expected subject inside it, some inside
  and some outside, none inside, a subject removed by a named rule,
  a set declared in advance, a set not declared, a question
  presently unanswerable, a read still in flight, a read that ended
  in error, a successful read that found nothing, and an old answer
  of known age are each named in words and never collapsed into one
  dash, zero, pill, dot, quiet summary, toast, or absence.
  Collecting, insufficient, paused, stopped, enrolment-pending,
  expired, superseded, queued, waiting, remaining, recurred,
  shared, unreported, and unread are distinct further facts,
  coverage is never dressed as safe or as healthy without the
  published record, and coverage never masks degraded, down, cut,
  expired, revoked, or not-serving — those facts are named beside
  it, including an alert that was already open for a covered
  subject.
- **One coverage, one coverage record.** The same coverage keeps
  one declared subject, set, signal, scope, denominator, covered
  and uncovered counts, exclusions, window, freshness, and change
  on card, table, chart, list, tooltip, and copied report, or the
  difference is a declared variant with its rule named in words
  where the values are compared. A healthy summary beside a subject
  judged uncovered, a covered count beside the denominator it
  reduces never named, a dash beside its subject, and a subject
  named covered on one surface and uncovered on another are
  forbidden without that declaration; `title` alone is never the
  coverage account. Repeated coverage states whether it is one set
  continued, several sets, or a re-enrolment after removal, never a
  count whose rule is unstated.
- **Coverage is a Backend fact, and says so.** A subject, set,
  signal, scope, denominator, counts, exclusions, window, and
  freshness run on the exact Backend-published clock, records, and
  rules, never on a browser timer, a toast arrival time, a string
  comparison of loaded reports, a source enum the browser maps to a
  friendlier word, or an unaccepted offer, and the surface names
  that basis — and what backing up, restoring, rolling back,
  reconnecting, starting, cancelling, purging, or deleting the
  subject does to the coverage record — in words where a coverage
  label could appear to contradict the evidence. Sets,
  denominators, counts, exclusions, windows, and freshness are
  Backend facts and are never decided by a browser percent, a list
  length, a chart rescale, or a refresh habit. Browser-open
  sampling coverage is named as browser coverage, with its storage
  and restart behaviour, and is never dressed as subject coverage.
- **Coverage, loading, and failed are three states.** An unreported
  subject, set, signal, scope, denominator, count, exclusion,
  window, freshness, or evidence gap is named in words and never a
  bare dash, a hidden hint, an empty plan, a time the browser
  supplies, or a silently swallowed fetch; a failed coverage read
  names the failure, which part of the account still stands, and
  the retry, and never leaves a stale count dressed as current.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, set, signal, and counts
  reachable, tunnel surface with subject, forwarding, degraded,
  down, and disabled declared apart, engine surface with subject
  and unread-versus-not-installed declared, panel surface with
  monitoring and browser coverage declared apart, or record surface
  with subject, missing set, and unreachable reachable — with its
  keyboard model stated once; the same coverage never has a current
  record on one surface, merely stale on another, and absent on a
  third without a verdict recording why. Acting on a coverage state
  states whether it enrols, excludes, widens, narrows, or deletes,
  what evidence it re-reads, and what stop and rollback do to the
  account, before the operator commits; a destructive removal
  confirms with focus on Cancel and names the account it withdraws.
  A manual enrolment control, where one exists, is named as manual
  and its subject is never dressed as automatically covered.
- **Coverage is a promise kept in words.** A subject, set, signal,
  scope, denominator, exclusion, window, or change rule is never
  changed without the old and new rules both named in words before
  the change, and past coverage keeps the rule it was measured
  under; a partial rule names which subjects moved and which did
  not, an empty or invalid coverage field is uncovered in words,
  never parsed as no subject, full coverage, accepted, or a
  default, and an open, failed, expired, or closed coverage account
  is a named state, never a silent absence. A declared coverage
  state is part of the value: card, table, chart, list, and copied
  report carry one coverage under one declared coverage record, and
  coverage presentation never turns a covered count into an
  evaluation or a pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, set, signal, scope, denominator,
  covered and uncovered counts, exclusions, window, freshness, and
  state; an agent coverage names its subject, set, and counts, a
  tunnel coverage its subject and forwarding-versus-degraded-versus-
  down-versus-disabled apart, a credential coverage its subject and
  former scope apart, an engine coverage its subject and unread-
  versus-not-installed apart, panel coverage its monitoring and
  browser coverage apart, a record coverage its subject and missing
  set, and a secret beside a coverage-bearing surface is never
  coverage text. A coverage account is never auto-corrected by a
  decision; forcing a coverage declaration, enrolment, exclusion,
  or removal is a separate, confirmed operator action on the exact
  subject and account.
- **Type and colour come from tokens only.** Coverage text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and literal
  state colours are closed. Coverage, full, partial, none,
  excluded, planned, unplanned, unknown, loading, failed, empty,
  stale, warning, and critical states are never carried by accent
  colour, badge, dot, ring, glyph, or disabled styling alone; the
  state reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical coverage values stay one token isolated in
  `<bdi>` under Q4, subject and set words stay with them, and no
  mirroring reverses subject and scope, covered and uncovered,
  before and after, start and end, Iran and foreign, inside and
  outside the tunnel, or download and upload. Fixed agent order
  under D4 is never re-sorted by a coverage state.
- **Coverage keeps its identity and actions.** Each coverage-
  bearing subject or chart names its subject in words, its set,
  signal, scope, denominator, counts, exclusions, window, and
  freshness are stated beside it and never by colour or glyph
  alone, and any action inside or beside a coverage-bearing surface
  is a real control keeping the 32px fine-pointer and 44px touch
  floors. No coverage option, subject, scope, or rollback path is
  reachable only by hover or `title`.
- **Size and survival are declared.** A coverage-bearing subject
  wraps with its surface without clipping subject, set, signal,
  scope, denominator, counts, exclusions, window, freshness, change,
  or actions at 1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating coverage surface is
  a named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  coverage identity and state survive in system colours and words;
  under reduced-motion, a coverage-bearing word still updates in
  words without moving content or implying an account that has not
  been accepted.

## 4. Proposal gate

Every coverage change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a quiet summary, a
not-monitored label, a missing list, a parameter note, an empty
state, or direct labelling cannot carry the meaning as well; the
coverage identity, subject, set, signal, scope, denominator,
covered and uncovered counts, exclusions, window, freshness,
evidence gaps, residual risk, change, and coverage semantics as
published by Backend, including what happens on loss, pending,
partial rule, refusal, open-ended exposure, rollback, and
re-verification and when the coverage state takes effect; the
variant and its presentation pattern and coverage/full/partial/
none/excluded/planned/unplanned/unknown/loading/failed/empty/stale
rule; the surfaces and sections affected; the coverage and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; coverage wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned, not
accepted. Repurposing coverage to fake a declared account, hide an
uncovered subject, overwrite an account silently, spend a
confirmation window silently, declare a value without its evidence
path, or carry state is forbidden. No data, state, rule, or effect
is invented here; an unreturned coverage account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Coverage proof, every change

Proof is per surface, never per coverage state in isolation, in FA
and EN, light and dark.

- Every coverage state actually takes effect with its declared
  variant and semantics: the declared subject, set, signal, scope,
  denominator, covered and uncovered counts, exclusions, window,
  freshness, and change are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The coverage state is announced with its subject and state;
  subject, set, signal, scope, coverage, full, partial, none,
  excluded, planned, unplanned, unknown, loading, failed, empty,
  stale, and current read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a silently
  swallowed read.
- Boundary cases are proven at the boundary: subjects inside the
  set, at the scope edge, at the window start and end edges, at the
  enrolment and retention edges, planned, unplanned, excluded,
  unread, no expected subjects, one uncovered subject, a signal
  unreachable, a subject added while the checker runs, monitoring
  off beside a covered subject, a manual enrolment beside automatic
  coverage, browser coverage beside a server set, an alert already
  open for a covered subject, and across a re-enrolment render the
  declared state, verdict, and label, a coverage claim follows
  exactly the declared rule, a partial rule names every subject's
  counts, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one coverage
  keeps one coverage record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no covered/uncovered,
  start/end, giver/receiver, sent/received, preserved/deleted, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, set, signal,
  scope, denominator, count, exclusion, window, freshness, change,
  or action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the coverage
  state; removing colour and badge styling loses no information.
- Focus preserves update and re-render; coverage controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and a coverage change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, coverage-bearing
  updates still read in words without moving content.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never coverage acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared coverage
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its own
   sections. Variant, semantics, effect, and parity change together,
   never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; the
   denominator never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Coverage
  state and empty text follow the same rule; no coverage or state
  word is baked into markup in one language only, and the existing
  FA rendering of not-monitored, healthy, missing, and quiet-summary
  wording is reconciled through that one system, never by a new
  synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Coverage for a subject inside that drawer
  follows this process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No coverage change
  waives either gate; a destructive action beside a coverage-bearing
  surface still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no coverage label calls a surface fresh,
  stale, online, or offline from an invented comparison, and no
  bulk-selection coverage pattern is introduced under D1.
  `aria-keyshortcuts` is not invented for a manual enrolment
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

Unlike denominators are never added, averaged, or turned into one
coverage score. A coverage change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
set, signal, scope, denominator, covered and uncovered counts,
exclusions, window, freshness, evidence gaps, residual risk,
change, and identity in words, C4 coverage state, consequence, and
named states stated, C5 direction and values honest in FA/RTL and
EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and set and identity,
coverage state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries engine-parameter-note, health-summary, watchdog-hint,
missing-methods, and topology-comment dialects with no declared
identity, subject, set, signal, scope, denominator, covered and
uncovered counts, exclusions, window, freshness, evidence gaps, or
residual risk, a coverage word that appears once as a caveat, a
healthy summary with no watched set behind it, a watchdog cadence
with no enrolment account, a missing list whose unread state is the
same dash as other absences, and an uncovered tunnel named only in
a code comment, with coverage, full, partial, none, excluded,
planned, unplanned, loading, and failed collapsed into quiet
summaries, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| COV1 | Manager verdict adopting this coverage process | Manager, UI/UX |
| COV2 | One coverage family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| COV3 | Identity, subject, set, signal, scope, denominator, covered and uncovered counts, exclusions, window, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| COV4 | Subject identity, set, signal, and scope in words beside the coverage-bearing form, never a bare number or badge | Frontend #1, QA |
| COV5 | Coverage, full, partial, none, excluded, planned, unplanned, loading, and failed coverage states named | Frontend #2, Backend |
| COV6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| COV7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| COV8 | Coverage labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| COV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| COV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next coverage, gap, sampling, evaluation,
trigger, arming, disarming, firing, threshold, spike, alert,
watchdog, schedule, failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate, alerting,
repair, restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject, set,
signal, scope, denominator, covered and uncovered counts,
exclusions, window, freshness, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
