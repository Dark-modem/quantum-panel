# Firing process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (firing presentation, naming,
variants, identity/trigger/subject/evaluation-evidence/fired-at/
action-dispatched/dispatch-outcome/dedupe/suppression/
acknowledgement/evidence-gap/residual/refusal presentation,
keyboard and touch behaviour, and visual acceptance). Scope: the
six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs the firing itself:
one published, governed occurrence in which a named trigger was
met under a named evaluation for a named subject at a named time
and a named action was dispatched — for example packet loss
crossing its threshold and a carrier switch being dispatched,
consecutive watchdog failures reaching their count and a restart
being dispatched, or a named absence activating a rescue path. It
carries a published identity, the trigger identity, subject,
evaluation evidence snapshot, fired-at time, action dispatched,
dispatch outcome, dedupe or idempotency key, suppression and
cooldown decision, acknowledgement and escalation state,
exclusions, evidence gaps, the clock and source, residual risk,
and how the firing is acknowledged, closed, or superseded. It is
distinct from a trigger, the standing rule rather than one
occurrence of it; from an evaluation, one check of a condition
rather than the occurrence that dispatched an action; from a
condition merely met, which may still be suppressed and dispatch
nothing; from suppression, a met condition deliberately not fired,
named apart and never counted as a firing; from an alert or
notification delivery, a message arriving rather than the
occurrence that caused it; from a test alert, a manual delivery
check rather than a condition firing; from the action outcome,
whether the switch, restart, or rescue succeeded rather than the
dispatch itself; from a manual fire-now or Trigger Failover
press, an operator action rather than a condition occurrence;
from retry, a further attempt rather than the first dispatch;
from a schedule run, a time arriving rather than a condition
being met; from an incident or episode, a stretch of trouble
rather than one dispatch; from a log line, toast, or badge, a
rendering of an occurrence rather than its governed record; from
event, listener, handler, and callback plumbing, including a
debounce callback named `fire`, code wiring rather than a
published occurrence; from unknown, a question the evaluation was
expected to answer but presently cannot; from healthy, degraded,
down, offline, disabled, revoked, and not installed, subject
states a firing must never imitate; from loading, failed, empty,
and stale reads; from no data, no samples, and unreported,
missing inputs that may or may not mean anything fired; and from
a dash, zero, blank, or hidden row, renderings that state no
occurrence. Firing presentation governs the occurrence itself:
identity, trigger, subject, evaluation evidence, fired-at time,
action dispatched, dispatch outcome, dedupe, suppression,
acknowledgement, exclusions, evidence gaps, residual risk, and
closure. An auto-triggered badge was not a governed firing, a
counter was not a firing record, a switched toast was not proof
of which condition fired, a test-alert receipt was not a firing,
a delivered webhook was not the occurrence that sent it, a name
beside a subject was not necessarily a firing, an Active or
Healthy label was not necessarily a firing, no open alerts was
not necessarily nothing fired, an open alert was not necessarily
proof an action was dispatched, and silence, delay, repeated
attempts, or an unverified override never prove a firing
occurred, was suppressed, was acknowledged, or closed by
themselves; that judgement is published, never assumed, and a
firing is never dressed as healthy alone, unknown alone,
degraded alone, down alone, offline alone, disabled alone,
loading alone, failed alone, empty alone, stale alone, zero
alone, a prediction, recovery, or a cure. It changes no surface,
implements nothing, declares no firing, and claims no sign-off.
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
| Firing presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared firing treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Firing identity, trigger identity, subject, evaluation evidence, fired-at time, action dispatched, dispatch outcome, dedupe, suppression, acknowledgement, exclusions, evidence gaps, residual risk, closure, and firing eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a firing on its own say-so, and no owner treats
another owner's silence as proof an occurrence happened or was
suppressed. QA only verifies and does not own a fix. UI/UX does
not implement panel code unless a manager task explicitly expands
scope. Backend publishes the identity, trigger, subject, evidence,
fired-at, action, outcome, dedupe, suppression, acknowledgement,
exclusions, evidence gaps, residual, and closure rules; UI/UX
states how dispatched, dispatch-failed, suppressed, acknowledged,
escalated, unknown, loading, failed, empty, stale, and closed are
presented, named, and reached. Neither may invent the other's
half: firing presentation never states a fired-at time, evidence
snapshot, dedupe rule, or outcome Backend did not publish, and no
surface presents an auto badge, a counter, a toast, or a delivery
receipt as a governed firing in a way another surface
contradicts. A secret beside a firing-bearing surface is never
firing text, and no credential, token, private key, or webhook
secret is ever rendered to prove a firing occurred.

## 2. Firing on merged `dev` today

No firing component ships, and whether an occurrence happened,
was suppressed, or merely delivered a message is rebuilt surface
by surface from competing dialects. Across the twenty-one panel
script, markup, and style files checked on merged `dev`, `firing`
and `fired` appear zero times, `fire` appears 150 times but
almost all of those are firewall wording, the vendored terminal
bundle, or a debounce callback, while `trigger` appears 50,
`auto_triggered` 3, `threshold` 17, `alert` 212, `watchdog` 63,
`failover` 77, `fallback` 34, `retry` 112, `webhook` 39,
`debounce` 19, `hysteresis` 1, `flapping` 2, `suppress` 7,
`dedupe` 3, `idempot` 2, and `acknowledg` 3, and `cooldown`,
`suppressed`, `last fired`, `fired at`, `escalat`, `on-call`,
`responder`, `forced-colors`, and `aria-keyshortcuts` appear zero
times. The near words that do appear mean something else: `fire`
is a firewall, vendored code, or a callback name, and
`auto_triggered` is a badge flag, never a published occurrence
with its evidence and dispatch. Whether a quiet surface means
nothing fired, a condition was met and suppressed, a firing
dispatched and failed, an alert was delivered without any
action, or nothing was reported is carried by adjacency and a
local label, and no surface names identity, trigger, subject,
evaluation evidence, fired-at time, action dispatched, dispatch
outcome, dedupe, suppression, acknowledgement, exclusions,
evidence gaps, residual risk, and closure together beside the
subject.

The auto-triggered rescue badge is the first dialect, an
occurrence claimed in full and its record left unstated. The
rescue card honestly chooses an auto badge and auto wording for
origin and entry when `auto_triggered` is set, beside connected
or waiting and a separate block-lifted warning
(`app.js:9242-9250`). Yet no surface names when it fired, which
evaluation met which condition on which signal, what action was
dispatched and with what outcome, whether a second firing was
deduped or suppressed, or who acknowledged it, so a badge reads
as the whole firing account and a suppressed or failed dispatch
is invisible behind a state that is already on. Those local
renderings are existing presentation, never a firing record
invented here; evidence, time, dedupe, and outcome remain
Backend facts.

Watchdog consecutive failures are the second dialect, a counter
named in full and which firings it caused left merged. A hint
honestly says GRE ping and the FRP service are monitored every
minute, with Telegram alerts and optional auto-restart after
consecutive failures (`app.js:926`, FA at `i18n-fa.js:553`), the
card honestly shows Consecutive Fails against its fail threshold
and the last check or Never (`app.js:7667-7669`), markup honestly
labels Alert threshold: 2 beside the counter
(`index.html:2796-2798`), and auto-restart is honestly off by
default with its own toggle (`app.js:927-928`, `7671-7680`). Yet
no surface records when the alert firing and the restart firing
each occurred, whether they were one occurrence or two, what
evidence snapshot crossed the count, whether a repeat was
suppressed by cooldown, or what the dispatched restart's outcome
was, so a counter reads as a firing history and a last check
reads as a last firing.

The packet-loss threshold and switched toast are the third
dialect, an outcome announced in full and the firing that caused
it left implied. Copy honestly names Automatic Failover,
strictly OFF by default, its enable toggle, the Packet Loss
Trigger Threshold (%), and Save Failover Policy
(`app.js:957-961`), FA honestly renders the threshold and states
that if current carrier packet loss exceeds it the tunnel
switches to the best candidate (`i18n-fa.js:698-701`), a manual
Trigger Failover label exists in FA (`i18n-fa.js:1851`), and FA
honestly announces a successful switch and an active-carrier
switch (`i18n-fa.js:1496`, `1711`). Yet no surface names the
firing identity, fired-at time, loss evidence over its window,
whether the switch was this condition firing or a manual press,
whether an earlier met condition was suppressed, or the dedupe
rule across repeated crossings, so an outcome toast reads as
proof of a governed firing and a manual switch reads as the
condition having fired.

Test-alert receipts and callback plumbing are the fourth
dialect, delivery and code named in full and no occurrence
stated at all. Alerts honestly report a test alert sent and a
test alert delivered (`app.js:5529`, `7899`, FA at
`i18n-fa.js:1389`, `1525`), and a wizard honestly names its
debounce callback `fire` and invokes it on input and change
(`app.js:7475-7477`). Yet neither names a condition, evaluation,
or action dispatched: a delivery receipt reads as a firing, a
manual test reads as the condition having occurred, and a
callback name reads as an occurrence, while the actual firing
that would page, switch, restart, or rescue stays unrecorded
beside its subject.

## 3. The firing contract

- **Firing must earn its authority.** A firing is presented as
  effective only at a strength that names a real,
  Backend-published identity, trigger identity, subject,
  evaluation evidence, fired-at time, action dispatched, dispatch
  outcome, dedupe, suppression, acknowledgement, exclusions,
  evidence gaps, residual risk, and closure rules, and a manager
  verdict records why that variant, rather than an auto badge, a
  counter, a toast, a delivery receipt, an empty state, or direct
  labelling, carries the meaning. Firing presentation never
  creates a fired-at time, evidence snapshot, dedupe rule,
  suppression decision, or outcome Backend did not publish, never
  declares an occurrence from one badge, counter, toast, silence,
  delay, or repeated attempts, never extends one firing account
  to a neighbouring connection, session, cache entry, engine, or
  record, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a silent push
  or refresh alone. Presenting an aggregate as a current firing,
  no open alerts as its occurrence account, silence as
  acknowledgement, a loading account as already fired, no record
  as zero or full coverage, and a subject under a firing as
  healthy are forbidden.
- **One family, named variants, declared semantics.** A firing is
  exactly one of: agent firing (published occurrence over a named
  agent, with trigger, evidence, dispatched action, and
  unreachable consequences, revoked permanent refusal declared
  apart); tunnel firing (published occurrence over a named tunnel
  or topology link, with forwarding, degraded, down, and disabled
  declared apart); credential firing (published occurrence over a
  named credential path, with evidence, dispatched action, and
  unreachable consequences, the secret itself never rendered);
  engine firing (published occurrence over a named engine, core,
  or service, with unread-page and not-installed declared apart);
  panel firing (published occurrence over the panel's own
  function, expected restart pause declared apart from a firing
  gap); record firing (published occurrence over a named record
  or subject, with evidence gaps and unreachable consequences);
  suppressed non-firing, declared as such (condition met, nothing
  dispatched, suppression reason named); or no firing, declared
  as such (no occurrence for the subject, in words). Each variant
  states its trigger, subject, evidence, fired-at time, action,
  outcome, and closure in the same declaration and is never a
  second badge, count, or refresh button in firing clothing.
- **Dispatched, dispatch-failed, suppressed, acknowledged,
  escalated, unknown, loading, failed, empty, and stale are ten
  facts.** An action dispatched, a dispatch that failed, a met
  condition suppressed by debounce, cooldown, hysteresis, dedupe,
  or exclusion, an occurrence acknowledged by a named responder,
  an occurrence escalated, a question presently unanswerable, a
  read still in flight, a read that ended in error, a successful
  read that found nothing, and an old answer of known age are
  each named in words and never collapsed into one dash, zero,
  pill, dot, toast, or absence. Planned, unplanned, excluded,
  partial, total, open-ended, queued, waiting, remaining,
  recurred, superseded, expired, closed, shared, unreported, and
  unread are distinct further facts, a firing is never dressed as
  safe or as healthy without the published record, and a firing
  never masks degraded, down, cut, expired, revoked, or
  not-serving — those facts are named beside it, including an
  alert that was already open when the firing occurred.
- **One occurrence, one firing record.** The same occurrence
  keeps one declared trigger, subject, evidence snapshot,
  fired-at time, action, outcome, dedupe key, and acknowledgement
  rule on card, table, chart, list, tooltip, and copied report,
  or the difference is a declared variant with its rule named in
  words where the values are compared. A firing aggregate beside
  a subject judged not covered, an outcome beside the firing it
  later bounds never named, an auto badge beside its subject, and
  a subject named on one surface and reversed on another are
  forbidden without that declaration; `title` alone is never the
  firing account. Repeated crossings state whether they are one
  firing deduped, several firings, or firings suppressed, never
  a count whose rule is unstated.
- **Firing is a Backend fact, and says so.** A trigger, subject,
  evidence snapshot, fired-at time, dispatched action, and
  outcome run on the exact Backend-published clock, samples, and
  criteria, never on a browser timer, a toast arrival time, a
  string comparison of loaded reports, a source enum the browser
  maps to a friendlier word, or an unaccepted offer, and the
  surface names that basis — and what backing up, restoring,
  rolling back, reconnecting, starting, cancelling, purging, or
  deleting the subject does to the firing record — in words where
  a firing label could appear to contradict the evidence.
  Evidence, times, dedupe keys, suppression decisions, actions,
  outcomes, and acknowledgements are Backend facts and are never
  decided by a browser percent, a list length, a chart rescale,
  or a refresh habit.
- **Firing, loading, and failed are three states.** An unreported
  trigger, subject, evidence, fired-at time, action, outcome,
  dedupe key, acknowledgement, exclusion, or evidence gap is
  named in words and never a bare dash, a hidden hint, an empty
  plan, a time the browser supplies, or a silently swallowed
  fetch; a failed firing read names the failure, which part of
  the account still stands, and the retry, and never leaves a
  stale occurrence dressed as current. State text follows the
  single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with trigger, subject, evidence,
  and action reachable, tunnel surface with subject, forwarding,
  degraded, down, and disabled declared apart, engine surface
  with subject, unread-versus-not-installed declared, panel
  surface with expected and measured declared apart, or record
  surface with subject, evidence gap, and unreachable reachable —
  with its keyboard model stated once; the same occurrence never
  has a current record on one surface, merely stale on another,
  and absent on a third without a verdict recording why. Acting
  on a firing state states whether it acknowledges, escalates,
  suppresses, re-fires, bounds, closes, or deletes, what evidence
  it re-reads, and what stop and rollback do to the account,
  before the operator commits; a destructive closure confirms
  with focus on Cancel and names the occurrence it leaves
  unacknowledged. A manual fire-now control, where one exists, is
  named as manual and its dispatch is never dressed as a
  condition firing.
- **Firing is a promise kept in words.** A trigger, subject,
  evidence rule, dedupe rule, suppression rule, acknowledgement
  rule, or closure rule is never changed without the old and new
  rules both named in words before the change, and past firings
  keep the rule they fired under; a partial rule names which
  subjects moved and which did not, an empty or invalid firing
  field is uncovered in words, never parsed as no subject, full
  coverage, accepted, or a default, and a suppressed, failed, or
  closed firing account is a named state, never a silent absence.
  A declared firing state is part of the value: card, table,
  chart, list, and copied report carry one occurrence under one
  declared firing record, and firing presentation never turns a
  dispatch account into a verdict or a pending confirmation into
  a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published trigger, subject, evidence, fired-at
  time, action, outcome, dedupe key, and state; agent firing
  names its subject, trigger, and action, tunnel firing its
  subject and forwarding-versus-degraded-versus-down-versus-
  disabled apart, credential firing its subject and former scope
  apart, engine firing its subject and unread-versus-not-
  installed apart, panel firing its expected and measured apart,
  record firing its subject and evidence gap, and a secret beside
  a firing-bearing surface is never firing text. A firing is
  never auto-corrected by a decision; forcing a firing
  declaration, re-fire, or closure is a separate, confirmed
  operator action on the exact subject and account.
- **Type and colour come from tokens only.** Firing text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and
  literal state colours are closed. Dispatched, dispatch-failed,
  suppressed, acknowledged, escalated, unknown, loading, failed,
  empty, stale, warning, and critical states are never carried by
  accent colour, badge, dot, ring, glyph, or disabled styling
  alone; the state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical firing values stay one token isolated in
  `<bdi>` under Q4, subject and trigger words stay with them, and
  no mirroring reverses subject and scope, evidence and action,
  before and after, dispatched and suppressed, Iran and foreign,
  inside and outside the tunnel, or download and upload. Fixed
  agent order under D4 is never re-sorted by a firing state.
- **Firing keeps its identity and actions.** Each firing-bearing
  subject or verdict names its subject in words, its trigger,
  evidence, fired-at time, action, outcome, and consequence are
  stated beside it and never by colour or glyph alone, and any
  action inside or beside a firing-bearing surface is a real
  control keeping the 32px fine-pointer and 44px touch floors. No
  firing option, subject, scope, or rollback path is reachable
  only by hover or `title`.
- **Size and survival are declared.** A firing-bearing subject
  wraps with its surface without clipping trigger, subject,
  evidence, fired-at time, action, outcome, dedupe,
  acknowledgement, consequence, closure, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating firing surface is a named
  variant with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, firing identity
  and state survive in system colours and words; under
  reduced-motion, a firing-bearing word still updates in words
  without moving content or implying an account that has not been
  accepted.

## 4. Proposal gate

Every firing change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why an auto badge, a
counter, a toast, a delivery receipt, a firing account, an empty
state, or direct labelling cannot carry the meaning as well; the
firing identity, trigger identity, subject, evaluation evidence,
fired-at time, action dispatched, dispatch outcome, dedupe,
suppression, acknowledgement, exclusions, evidence gaps,
residual risk, closure, and firing semantics as published by
Backend, including what happens on loss, pending, partial rule,
refusal, open-ended exposure, rollback, and re-verification and
when the firing state takes effect; the variant and its
presentation pattern and dispatched/dispatch-failed/suppressed/
acknowledged/escalated/unknown/loading/failed/empty/stale/closed
rule; the surfaces and sections affected; the firing and
call-site denominator counted on merged `dev` before the change,
script-injected markup included; firing wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned,
not accepted. Repurposing a firing to fake a declared account,
hide an outcome, overwrite an account silently, spend a
confirmation window silently, declare a value without its action
path, or carry state is forbidden. No data, state, rule, or
effect is invented here; an unreturned firing account stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Firing proof, every change

Proof is per surface, never per firing state in isolation, in FA
and EN, light and dark.

- Every firing state actually takes effect with its declared
  variant and semantics: the declared trigger, subject, evidence,
  fired-at time, action, outcome, and dedupe key are present at
  that call site, verified in the rendered layout, not assumed
  from the control name.
- The firing state is announced with its subject and state;
  subject, trigger, evidence, dispatched, dispatch-failed,
  suppressed, acknowledged, escalated, unknown, loading, failed,
  empty, stale, and current read in words, and empty, loading,
  and failed states are named, never an exact value, a bare dash,
  a bare question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects inside the
  rule, at the scope edge, at the threshold edge, at the window
  edge, at the debounce, cooldown, and dedupe edges, planned,
  unplanned, excluded, unread, no samples, a signal unreachable,
  a condition met during cooldown, a repeat crossing inside and
  outside the dedupe window, a manual fire beside a condition
  firing, a test alert beside a real firing, an alert already
  open when a firing occurs, and across a recurrence render the
  declared state, verdict, and label, a firing claim follows
  exactly the declared rule, a partial rule names every subject's
  outcome, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one
  occurrence keeps one firing record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no evidence/action,
  dispatched/suppressed, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no trigger, subject,
  evidence, fired-at time, action, outcome, dedupe,
  acknowledgement, consequence, closure, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the firing
  state; removing colour and badge styling loses no information.
- Focus preserves update and re-render; firing controls are
  reachable by keyboard with effect announced, a destructive
  firing action or closure confirms with focus on Cancel, and a
  firing change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, firing-bearing
  updates still read in words without moving content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never firing acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared firing
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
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
  exact FA/EN text of #77 are the single baseline for state text.
  No parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29
  dead keys only after proof of no consumption, with tests.
  Frontend #1 and Frontend #2 execute in their own sections;
  UI/UX owns text and acceptance; QA verifies. Zero of 62 keys are
  wired today. Firing state and empty text follow the same rule;
  no firing or state word is baked into markup in one language
  only, and the existing FA rendering of a successful switch is
  reconciled through that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A firing for a subject inside that drawer
  follows this process, and closing the drawer returns focus to
  the invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No firing change
  waives either gate; a destructive action beside a firing-bearing
  surface still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no firing label calls a surface
  fresh, stale, online, or offline from an invented comparison,
  and no bulk-selection firing pattern is introduced under D1.
  `aria-keyshortcuts` is not invented for a manual fire-now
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
firing score. A firing change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
trigger identity, subject, evaluation evidence, fired-at time,
action dispatched, dispatch outcome, dedupe, suppression,
acknowledgement, exclusions, evidence gaps, residual risk,
closure, and identity in words, C4 firing state, outcome,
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and scope and identity,
firing state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries auto-triggered-badge, watchdog-counter, threshold-and-
switched-toast, and test-alert-receipt/callback-plumbing dialects
with no declared identity, trigger, subject, evaluation
evidence, fired-at time, action dispatched, dispatch outcome,
dedupe, suppression, acknowledgement, exclusions, evidence gaps,
or residual risk, a firing word that never appears, an auto badge
with no occurrence record, a counter merged across alert and
restart firings, an outcome toast with no cause, and a delivery
receipt that reads as an occurrence, with dispatched,
dispatch-failed, suppressed, acknowledged, loading, and failed
collapsed into dashes, absence, unknown conditions, or swallowed
reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| FIR1 | Manager verdict adopting this firing process | Manager, UI/UX |
| FIR2 | One firing family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| FIR3 | Identity, trigger identity, subject, evaluation evidence, fired-at time, action dispatched, dispatch outcome, dedupe, suppression, acknowledgement, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| FIR4 | Subject identity, scope, trigger, and evidence in words beside the firing-bearing form, never a bare number or badge | Frontend #1, QA |
| FIR5 | Dispatched, dispatch-failed, suppressed, acknowledged, escalated, loading, and failed firing states named | Frontend #2, Backend |
| FIR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| FIR7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| FIR8 | Firing labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FIR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FIR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next firing, trigger, threshold, spike, alert,
watchdog, schedule, failover, fallback, retry, escalation,
on-call, backup-responder, agent-state, tunnel-state,
certificate, alerting, repair, restore, rollback, backup, update,
credential, engine-purge, resilience, reliability, availability,
stability, uptime, downtime, agent-status, or tunnel-alerting
change so variant, trigger, subject, evaluation evidence,
fired-at time, action dispatched, dispatch outcome, dedupe,
suppression, acknowledgement, and exclusions apply from the
start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
