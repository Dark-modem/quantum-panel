# Evaluation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (evaluation presentation, naming,
variants, identity/rule-or-criteria/subject/scope/evaluator/
evaluated-at/evidence-window/sample-rule/cadence/outcome/
evidence/guards/next-evaluation/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This document
governs evaluation itself: one published, governed act in which a
named subject is assessed against a named rule or criteria at a
named time, producing a named outcome from named evidence — for
example a watchdog assessing consecutive tunnel failures against
its alert threshold, a failover rule assessing packet loss
against its trigger threshold, or a gate assessing whether a
core may be enabled. It carries a published identity, the rule
or criteria identity, subject, scope, evaluator and authority,
evaluated-at time, evidence window, sample rule, cadence,
outcome, evidence, guards such as debounce, cooldown,
hysteresis, and suppression, exclusions, the next evaluation,
evidence gaps, the clock and source, residual risk, and how the
evaluation is superseded, expires, or closes. It is distinct
from a trigger, the standing rule rather than one assessment
under it; from arming, readiness to fire rather than an
assessment made; from a firing, an action dispatched rather
than the outcome that may precede it; from a verdict, a
decision taken on an outcome rather than the outcome itself;
from a threshold field, a value rather than an assessment
against it; from a counter, a tally rather than an outcome;
from a last-check time, a timestamp rather than what was found;
from a health label, score, or rating, a summary rather than
the criteria, window, and evidence behind it; from monitoring,
observation rather than assessment; from a test, benchmark, or
diagnostic run, a measurement exercise rather than a governed
outcome for a subject; from an alert or notification, a message
rather than an assessment; from permission or consent, who may
act rather than what was found; from unknown, a question the
evaluation was expected to answer but presently cannot; from
healthy, degraded, down, offline, disabled, revoked, and not
installed, subject states evaluation must never imitate; from
loading, failed, empty, and stale reads; from no data, no
samples, and unreported, missing inputs that may or may not
mean anything was evaluated; and from a dash, zero, blank, or
hidden row, renderings that state no outcome. Evaluation
presentation governs assessment itself: identity, rule or
criteria, subject, scope, evaluator, evaluated-at time, evidence
window, sample rule, cadence, outcome, evidence, guards, next
evaluation, exclusions, evidence gaps, residual risk, and
closure. A threshold field was not a governed evaluation, a
counter was not an outcome, a last-check time was not proof of
what was found, a health label was not the criteria behind it,
a score was not an evaluation record, a gate verdict was not
the assessment that produced it, a name beside a subject was
not necessarily an evaluation, no open alerts was not
necessarily a met outcome, an open alert was not necessarily
proof a criterion was breached, and silence, delay, repeated
attempts, or an unverified override never prove an outcome is
met, not-met, indeterminate, suppressed, or superseded by
themselves; that judgement is published, never assumed, and
evaluation is never dressed as healthy alone, unknown alone,
degraded alone, down alone, offline alone, disabled alone,
loading alone, failed alone, empty alone, stale alone, zero
alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no evaluation, and claims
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
| Evaluation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared evaluation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Evaluation identity, rule or criteria identity, subject, scope, evaluator, evaluated-at time, evidence window, sample rule, cadence, outcome, evidence, guards, next evaluation, exclusions, evidence gaps, residual risk, closure, and evaluation eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares an evaluation on its own say-so, and no owner
treats another owner's silence as proof an outcome is met or
not-met. QA only verifies and does not own a fix. UI/UX does
not implement panel code unless a manager task explicitly
expands scope. Backend publishes the identity, rule or criteria,
subject, scope, evaluator, evaluated-at, evidence window,
sample rule, cadence, outcome, evidence, guards, next
evaluation, exclusions, evidence gaps, residual, and closure
rules; UI/UX states how met, not-met, indeterminate,
suppressed, not-evaluated, evaluation-failed, expired,
superseded, unknown, loading, failed, empty, and stale are
presented, named, and reached. Neither may invent the other's
half: evaluation presentation never states an evaluated-at
time, evidence window, guard, or outcome Backend did not
publish, and no surface presents a threshold, a counter, a
score, or a health label as a governed evaluation in a way
another surface contradicts. A secret beside an
evaluation-bearing surface is never evaluation text, and no
credential, token, private key, or webhook secret is ever
rendered to prove an outcome.

## 2. Evaluation on merged `dev` today

No evaluation component ships, and whether a subject was
assessed, merely counted, summarised by a label, or gated by a
verdict is rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style files
checked on merged `dev`, `evaluation`, `evaluated`,
`evaluating`, `assessment`, `assess`, `criteria`, and
`criterion` appear zero times and `evaluate` 3 (vendored and
plumbing uses, never a governed outcome), while `verdict`
appears 24, `threshold` 17, `condition` 3, `rule` 153,
`trigger` 50, `watchdog` 63, `consecutive` 7, `sample` 36,
`cadence` 1, `debounce` 19, `hysteresis` 1, `suppress` 7,
`flapping` 2, `spike` 6, `packet loss` 17, `health` 318,
`healthy` 102, `monitor` 25, `alert` 212, `failover` 77,
`auto_triggered` 3, `can_enable` 10, and `block_reason` 6, and
`cooldown`, `forced-colors`, `aria-keyshortcuts`, `escalat`,
`on-call`, and `responder` appear zero times. The near words
that do appear mean something else: `threshold` is a field or a
caption, `verdict` is a gate or health decision, and `healthy`
is a label, never a published assessment with its criteria,
window, and evidence. Whether a quiet surface means the
criteria were met, nothing was evaluated, an outcome was
suppressed, a summary hid a breach, or nothing was reported is
carried by adjacency and a local label, and no surface names
identity, rule or criteria, subject, scope, evaluator,
evaluated-at time, evidence window, sample rule, cadence,
outcome, evidence, guards, next evaluation, exclusions,
evidence gaps, residual risk, and closure together beside the
subject.

The watchdog counter is the first dialect, an assessment
claimed in full by a tally and no outcome stated at all. Copy
honestly says GRE ping and the FRP service are monitored every
minute, with Telegram alerts and optional auto-restart after
consecutive failures (`app.js:926`), markup honestly labels
Consecutive Fails beside Alert threshold: 2 and Last Check
beside Runs every 1 min (`index.html:2796-2803`), and the
surface honestly renders the consecutive-fail count over its
fail threshold and the last-check time (`app.js:7667-7669`).
Yet no surface names the evaluation identity, which criteria
the alert outcome and the restart outcome each use, the
evidence window or sample rule behind a fail, whether a
suppressed or indeterminate outcome occurred, or when the next
evaluation runs, so a counter reads as the whole evaluation
vocabulary and a governed outcome has no word of its own. Those
local renderings are existing presentation, never an evaluation
record invented here; criteria, window, and outcome remain
Backend facts.

The packet-loss threshold is the second dialect, a criterion
stated in full and the assessment against it left implied. Copy
honestly names Automatic Failover, strictly OFF by default, its
enable toggle, the Packet Loss Trigger Threshold, and Save
Failover Policy (`app.js:957-961`), and FA honestly renders
the threshold label (`i18n-fa.js:700`). Yet no surface names
the evaluated-at time, the evidence window or sample rule for
packet loss, the cadence, debounce, cooldown, or hysteresis
guards, the last outcome and its evidence, or whether saving a
policy evaluates anything, so a threshold field reads as proof
an assessment happened and a stored policy reads as a met or
not-met outcome.

The health summary is the third dialect, an outcome summarised
in full and the evaluation behind it left unstated. A comment
honestly calls overall health the panel's own alert engine
verdict (`app.js:12372-12375`), the card honestly derives
Healthy from no open alerts, Unknown from an unloadable alert
list, and Not monitored from monitoring being off
(`app.js:12379-12389`), and diagnostics honestly summarise no
findings as Everything checks out (`app.js:8293`). Yet no
surface names which criteria were evaluated, over what window,
from what evidence, or whether an unevaluated or suppressed
subject hides behind the summary, so a label reads as an
assessment and no open alerts reads as a met outcome for every
subject.

The core gate is the fourth dialect, a verdict delivered in
full and the evaluation that produced it left invisible. The
surface honestly carries the server's `can_enable` and
`block_reason` through so the Cores grid can show them
(`app.js:12808-12811`), honestly disables the checkbox on that
verdict (`app.js:13057-13060`), and honestly puts the block
reason in a disabled control's `title` elsewhere (`mesh.js:908`,
`meshtabs.js:3179`, `3190-3191`). Yet no surface names the
criteria evaluated, the evidence, the evaluated-at time, the
evaluator, or the next evaluation, so a gate verdict reads as
the assessment itself and a `title` reads as its evidence.

## 3. The evaluation contract

- **Evaluation must earn its authority.** An evaluation is
  presented as effective only at a strength that names a real,
  Backend-published identity, rule or criteria identity,
  subject, scope, evaluator, evaluated-at time, evidence
  window, sample rule, cadence, outcome, evidence, guards, next
  evaluation, exclusions, evidence gaps, residual risk, and
  closure rules, and a manager verdict records why that
  variant, rather than a threshold field, a counter, a score, a
  health label, an empty state, or direct labelling, carries
  the meaning. Evaluation presentation never creates an
  evaluated-at time, evidence window, guard, or outcome Backend
  did not publish, never declares an outcome from one counter,
  label, score, silence, delay, or repeated attempts, never
  extends one evaluation account to a neighbouring connection,
  session, cache entry, engine, or record, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by a silent push or refresh alone.
  Presenting an aggregate as a current evaluation, no open
  alerts as its outcome account, silence as met acknowledgement,
  a loading account as already evaluated, no record as zero or
  full coverage, and a subject under an evaluation as healthy
  are forbidden.
- **One family, named variants, declared semantics.** An
  evaluation is exactly one of: agent evaluation (published
  assessment over a named agent, with rule or criteria, scope,
  outcome, and unreachable consequences, revoked permanent
  refusal declared apart); tunnel evaluation (published
  assessment over a named tunnel or topology link, with
  forwarding, degraded, down, and disabled declared apart);
  credential evaluation (published assessment over a named
  credential path, with scope, outcome, and unreachable
  consequences, the secret itself never rendered); engine
  evaluation (published assessment over a named engine, core,
  or service, with unread-page and not-installed declared
  apart); panel evaluation (published assessment over the
  panel's own function, expected restart pause declared apart
  from an evaluation gap); record evaluation (published
  assessment over a named record or subject, with evidence gaps
  and unreachable consequences); not-evaluated, declared as such
  (subject present, no assessment made, reason and next
  evaluation named); or no evaluation, declared as such (no
  assessment for the subject, in words). Each variant states
  its rule or criteria, subject, scope, evaluated-at time,
  evidence window, outcome, evidence, guards, and closure in
  the same declaration and is never a second badge, count, or
  refresh button in evaluation clothing.
- **Met, not-met, indeterminate, suppressed, not-evaluated,
  evaluation-failed, expired, superseded, unknown, loading,
  failed, empty, and stale are thirteen facts.** Criteria met,
  criteria not met, evidence insufficient to decide, an outcome
  withheld by a named guard, no assessment made, an assessment
  attempt that failed, a window that ended by its clock, an
  outcome replaced by a newer one, a question presently
  unanswerable, a read still in flight, a read that ended in
  error, a successful read that found nothing, and an old
  answer of known age are each named in words and never
  collapsed into one dash, zero, pill, dot, toast, or absence.
  Planned, unplanned, excluded, partial, total, open-ended,
  queued, waiting, remaining, recurred, shared, unreported, and
  unread are distinct further facts, an evaluation is never
  dressed as safe or as healthy without the published record,
  and an evaluation never masks degraded, down, cut, expired,
  revoked, or not-serving — those facts are named beside it,
  including an alert that was already open when the evaluation
  ran.
- **One assessment, one evaluation record.** The same
  assessment keeps one declared rule or criteria, subject,
  scope, evaluator, evaluated-at time, evidence window, sample
  rule, outcome, evidence, guards, and next evaluation on card,
  table, chart, list, tooltip, and copied report, or the
  difference is a declared variant with its rule named in words
  where the values are compared. An evaluation aggregate beside
  a subject judged not covered, an outcome beside the firing it
  later bounds never named, a threshold beside its subject, and
  a subject named on one surface and reversed on another are
  forbidden without that declaration; `title` alone is never
  the evaluation account. Repeated evaluation states whether it
  is one assessment continued, several evaluations, or a
  re-evaluation after a firing, never a count whose rule is
  unstated.
- **Evaluation is a Backend fact, and says so.** A rule or
  criteria, subject, scope, evaluator, evaluated-at time,
  evidence window, sample rule, cadence, outcome, evidence, and
  guards run on the exact Backend-published clock, samples, and
  criteria, never on a browser timer, a toast arrival time, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or an unaccepted offer,
  and the surface names that basis — and what backing up,
  restoring, rolling back, reconnecting, starting, cancelling,
  purging, or deleting the subject does to the evaluation
  record — in words where an evaluation label could appear to
  contradict the evidence. Times, windows, guards, outcomes,
  evidence, and next evaluations are Backend facts and are
  never decided by a browser percent, a list length, a chart
  rescale, or a refresh habit.
- **Evaluation, loading, and failed are three states.** An
  unreported rule or criteria, subject, scope, evaluator,
  evaluated-at time, evidence window, sample rule, outcome,
  evidence, guard, next evaluation, exclusion, or evidence gap
  is named in words and never a bare dash, a hidden hint, an
  empty plan, a time the browser supplies, or a silently
  swallowed fetch; a failed evaluation read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale outcome dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — agent surface with rule or criteria,
  subject, scope, and outcome reachable, tunnel surface with
  subject, forwarding, degraded, down, and disabled declared
  apart, engine surface with subject, unread-versus-not-
  installed declared, panel surface with expected and measured
  declared apart, or record surface with subject, evidence gap,
  and unreachable reachable — with its keyboard model stated
  once; the same assessment never has a current record on one
  surface, merely stale on another, and absent on a third
  without a verdict recording why. Acting on an evaluation
  state states whether it evaluates, re-evaluates, bounds,
  closes, or deletes, what evidence it re-reads, and what stop
  and rollback do to the account, before the operator commits;
  a destructive closure confirms with focus on Cancel and names
  the outcome it withdraws. A manual evaluate-now control,
  where one exists, is named as manual and its outcome is never
  dressed as a scheduled evaluation.
- **Evaluation is a promise kept in words.** A rule or
  criteria, subject, scope, evaluator, guard, next evaluation,
  or closure rule is never changed without the old and new
  rules both named in words before the change, and past
  evaluations keep the rule they were evaluated under; a
  partial rule names which subjects moved and which did not, an
  empty or invalid evaluation field is uncovered in words,
  never parsed as no subject, full coverage, accepted, or a
  default, and a not-evaluated, failed, expired, or closed
  evaluation account is a named state, never a silent absence.
  A declared evaluation state is part of the value: card,
  table, chart, list, and copied report carry one assessment
  under one declared evaluation record, and evaluation
  presentation never turns an outcome account into a verdict or
  a pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published rule or criteria, subject, scope,
  evaluator, evaluated-at time, evidence window, sample rule,
  outcome, evidence, guards, and state; agent evaluation names
  its subject, rule or criteria, and outcome, tunnel evaluation
  its subject and forwarding-versus-degraded-versus-down-versus-
  disabled apart, credential evaluation its subject and former
  scope apart, engine evaluation its subject and unread-versus-
  not-installed apart, panel evaluation its expected and
  measured apart, record evaluation its subject and evidence
  gap, and a secret beside an evaluation-bearing surface is
  never evaluation text. An evaluation is never auto-corrected
  by a decision; forcing an evaluation declaration,
  re-evaluation, or closure is a separate, confirmed operator
  action on the exact subject and account.
- **Type and colour come from tokens only.** Evaluation text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Met, not-met,
  indeterminate, suppressed, not-evaluated, evaluation-failed,
  expired, superseded, unknown, loading, failed, empty, stale,
  warning, and critical states are never carried by accent
  colour, badge, dot, ring, glyph, or disabled styling alone;
  the state reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical evaluation values stay one token
  isolated in `<bdi>` under Q4, subject and rule-or-criteria
  words stay with them, and no mirroring reverses subject and
  scope, met and not-met, before and after, criteria and
  outcome, Iran and foreign, inside and outside the tunnel, or
  download and upload. Fixed agent order under D4 is never
  re-sorted by an evaluation state.
- **Evaluation keeps its identity and actions.** Each
  evaluation-bearing subject or verdict names its subject in
  words, its rule or criteria, scope, evaluated-at time,
  evidence window, outcome, evidence, guards, and consequence
  are stated beside it and never by colour or glyph alone, and
  any action inside or beside an evaluation-bearing surface is
  a real control keeping the 32px fine-pointer and 44px touch
  floors. No evaluation option, subject, scope, or rollback
  path is reachable only by hover or `title`.
- **Size and survival are declared.** An evaluation-bearing
  subject wraps with its surface without clipping rule or
  criteria, subject, scope, evaluator, evaluated-at time,
  evidence window, outcome, evidence, guards, next evaluation,
  consequence, closure, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll, and
  a truncating evaluation surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, evaluation identity and
  state survive in system colours and words; under
  reduced-motion, an evaluation-bearing word still updates in
  words without moving content or implying an account that has
  not been accepted.

## 4. Proposal gate

Every evaluation change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a threshold
field, a counter, a score, a health label, an evaluation
account, an empty state, or direct labelling cannot carry the
meaning as well; the evaluation identity, rule or criteria
identity, subject, scope, evaluator, evaluated-at time,
evidence window, sample rule, cadence, outcome, evidence,
guards, next evaluation, exclusions, evidence gaps, residual
risk, closure, and evaluation semantics as published by
Backend, including what happens on loss, pending, partial rule,
refusal, open-ended exposure, rollback, and re-verification and
when the evaluation state takes effect; the variant and its
presentation pattern and met/not-met/indeterminate/suppressed/
not-evaluated/evaluation-failed/expired/superseded/unknown/
loading/failed/empty/stale/closed rule; the surfaces and
sections affected; the evaluation and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; evaluation wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing an evaluation to fake a
declared account, hide an outcome, overwrite an account
silently, spend a confirmation window silently, declare a value
without its evidence path, or carry state is forbidden. No
data, state, rule, or effect is invented here; an unreturned
evaluation account stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Evaluation proof, every change

Proof is per surface, never per evaluation state in isolation,
in FA and EN, light and dark.

- Every evaluation state actually takes effect with its
  declared variant and semantics: the declared rule or
  criteria, subject, scope, evaluator, evaluated-at time,
  evidence window, sample rule, outcome, evidence, guards, and
  next evaluation are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The evaluation state is announced with its subject and state;
  subject, rule or criteria, scope, met, not-met,
  indeterminate, suppressed, not-evaluated, evaluation-failed,
  expired, superseded, unknown, loading, failed, empty, stale,
  and current read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a silently
  swallowed read.
- Boundary cases are proven at the boundary: subjects inside
  the rule, at the scope edge, at the threshold edge, at the
  window edge, at the debounce, cooldown, and re-evaluation
  edges, planned, unplanned, excluded, unread, no samples, a
  signal unreachable, a criterion met during cooldown, a repeat
  crossing inside and outside the re-evaluation window, a
  manual evaluation beside a governed evaluation, a health
  summary beside a real evaluation, an alert already open when
  an evaluation occurs, and across a recurrence render the
  declared state, verdict, and label, an evaluation claim
  follows exactly the declared rule, a partial rule names every
  subject's outcome, confirmation expiry rolls back in words, a
  failed read names which part of the account still stands, and
  one assessment keeps one evaluation record wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  criteria/outcome, met/not-met, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no rule or criteria,
  subject, scope, evaluator, evaluated-at time, evidence
  window, outcome, evidence, guards, next evaluation,
  consequence, closure, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  evaluation state; removing colour and badge styling loses no
  information.
- Focus preserves update and re-render; evaluation controls
  are reachable by keyboard with effect announced, a
  destructive closure confirms with focus on Cancel, and an
  evaluation change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  evaluation-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass. Green
CI alone is never evaluation acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared evaluation
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both plans; the
   denominator never silently shrinks, and a removed dialect
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Evaluation state and empty text
  follow the same rule; no evaluation or state word is baked
  into markup in one language only, and the existing FA
  rendering of watchdog, threshold, and health wording is
  reconciled through that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An evaluation for a
  subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in
  every section until closed with merged evidence. No
  evaluation change waives either gate; a destructive action
  beside an evaluation-bearing surface still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no evaluation label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection evaluation pattern
  is introduced under D1. `aria-keyshortcuts` is not invented
  for a manual evaluate-now control; any shortcut follows its
  own governed process.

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
one evaluation score. An evaluation change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, rule or criteria identity, subject, scope, evaluator,
evaluated-at time, evidence window, sample rule, cadence,
outcome, evidence, guards, next evaluation, exclusions,
evidence gaps, residual risk, closure, and identity in words,
C4 evaluation state, consequence, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard,
touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, subject and scope and
identity, evaluation state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries watchdog-counter, packet-loss-threshold,
health-summary, and core-gate dialects with no declared
identity, rule or criteria, subject, scope, evaluator,
evaluated-at time, evidence window, sample rule, cadence,
outcome, evidence, guards, next evaluation, exclusions,
evidence gaps, or residual risk, an evaluation word that
appears nowhere as a governed outcome, a counter with no
outcome, a threshold with no assessment, a health label merged
with the criteria behind it, and a gate verdict that reads as
the assessment itself, with met, not-met, indeterminate,
suppressed, not-evaluated, evaluation-failed, expired,
superseded, loading, and failed collapsed into dashes, absence,
unknown conditions, or swallowed reads and no forced-colors
layer, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| EVL1 | Manager verdict adopting this evaluation process | Manager, UI/UX |
| EVL2 | One evaluation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| EVL3 | Identity, rule or criteria identity, subject, scope, evaluator, evaluated-at time, evidence window, sample rule, cadence, outcome, evidence, guards, next evaluation, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| EVL4 | Subject identity, scope, rule or criteria, and evaluator in words beside the evaluation-bearing form, never a bare number or badge | Frontend #1, QA |
| EVL5 | Met, not-met, indeterminate, suppressed, not-evaluated, evaluation-failed, expired, superseded, loading, and failed evaluation states named | Frontend #2, Backend |
| EVL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| EVL7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| EVL8 | Evaluation labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| EVL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| EVL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update,
credential, engine-purge, resilience, reliability,
availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, rule or criteria, subject,
scope, evaluator, evaluated-at time, evidence window, sample
rule, cadence, outcome, evidence, guards, next evaluation, and
exclusions apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
