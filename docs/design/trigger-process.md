# Trigger process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (trigger presentation, naming,
variants, identity/subject/source-signal/condition/comparator/
threshold/evaluation-window/cadence/debounce/cooldown/hysteresis/
action/scope/exclusions/last-evaluated/last-fired/evidence-gap/
residual/refusal presentation, keyboard and touch behaviour, and
visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This document
governs the trigger itself: the published, governed condition or
event for a named subject which, when met under a named evaluation,
causes a named action — for example packet loss above a named
threshold over a named window switching a carrier, consecutive
watchdog failures restarting a tunnel, or a named absence activating
a rescue path. It carries a published identity, subject, source
signal, condition, comparator, threshold, evaluation window and
cadence, sample rule, debounce, cooldown, hysteresis or reset rule,
action caused, scope, exclusions, last evaluated and last fired
times with their evidence, what happens when evaluation cannot run
or the action fails, what is excluded and why, evidence gaps, the
clock and source, residual risk, and how the trigger is disabled,
reversed, or superseded. It is distinct from a threshold, the value
a condition compares against rather than the condition and action
together; from a spike, one excursion rather than a governed
evaluation; from an alert, a notification that something happened
rather than the condition that causes an action; from a schedule, a
time at which something runs rather than a condition being met;
from a watchdog or observer, the actor that evaluates rather than
the rule it evaluates; from failover or fallback, the action or
path taken rather than the condition that causes it; from retry,
repeating an operation rather than a condition firing; from
escalation, passing a matter upward rather than a condition causing
its named action; from a backup responder or on-call promise, who
answers rather than what condition pages them; from a manual
control, including a dropdown trigger button, which an operator
presses rather than a condition being met; from event, listener,
handler, hook, and callback plumbing, code wiring rather than a
published rule; from a webhook, a delivery route for a notification
rather than the condition that sends it; from a generic rule or
condition label with no evaluation or action named; from debounce,
cooldown, hysteresis, deadband, and flapping, guards around firing
rather than the trigger itself; from unknown, a question the
evaluation was expected to answer but presently cannot; from
healthy, degraded, down, offline, disabled, revoked, and not
installed, subject states a trigger must never imitate; from
loading, failed, empty, and stale reads; from no data, no samples,
and unreported, missing inputs that may or may not mean the
condition was evaluated; from a dash, zero, blank, or hidden row,
renderings that state no evaluation; and from last-seen age, loss,
jitter, and flapping alone, none of which by itself proves the
condition was evaluated, met, or caused its action.
Trigger presentation governs the rule itself: identity, subject,
source signal, condition, comparator, threshold, evaluation window,
cadence, sample rule, debounce, cooldown, hysteresis, action,
scope, exclusions, evidence gaps, residual risk, and closure. A
threshold field was not a governed trigger, a spike was not an
evaluation, an alert was not the action, a schedule was not a
condition, a watchdog label was not the rule, a failover switch was
not proof the condition fired, a dropdown trigger button was not a
condition being met, a webhook route was not the trigger, an
auto-triggered badge was not the evidence, a name beside a subject
was not necessarily a governed trigger, an Active or Healthy label
was not necessarily an armed trigger, no open alerts was not
necessarily an unmet condition, an open alert was not necessarily
proof the action ran, and silence, delay, repeated attempts, or an
unverified override never prove the trigger is armed, evaluated,
met, fired, or suppressed by themselves; that judgement is
published, never assumed, and a trigger is never dressed as healthy
alone, unknown alone, degraded alone, down alone, offline alone,
disabled alone, loading alone, failed alone, empty alone, stale
alone, zero alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no trigger, and claims no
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
| Trigger presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared trigger treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Trigger identity, subject, source signal, condition, comparator, threshold, evaluation window, cadence, sample rule, debounce, cooldown, hysteresis, action, scope, exclusions, evidence gaps, residual risk, closure, and trigger eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a trigger state on its own say-so, and no owner
treats another owner's silence as proof a condition was evaluated
or met. QA only verifies and does not own a fix. UI/UX does not
implement panel code unless a manager task explicitly expands
scope. Backend publishes the identity, subject, source signal,
condition, comparator, threshold, evaluation window, cadence,
sample rule, debounce, cooldown, hysteresis, action, scope,
exclusions, evidence gaps, residual, and closure rules; UI/UX
states how armed, evaluating, met, fired, suppressed, disarmed,
unknown, loading, failed, empty, stale, and closed are presented,
named, and reached. Neither may invent the other's half: trigger
presentation never states a threshold, window, cadence, cooldown,
or action Backend did not publish, and no surface presents an
Active label, a Healthy label, an empty result, or a stale value
as an armed or fired trigger in a way another surface contradicts.
A secret beside a trigger-bearing surface is never trigger text,
and no credential, token, private key, or webhook secret is ever
rendered to prove a condition fired.

## 2. Trigger on merged `dev` today

No trigger component ships, and what condition causes what action
is rebuilt surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on merged
`dev`, `trigger` appears 50 times but almost all of those are the
vendored terminal bundle or a dropdown trigger button, while
`threshold` appears 17 times, `spike` 6, `alert` 212, `watchdog`
63, `schedule` 39, `failover` 77, `fallback` 34, `retry` 112,
`webhook` 39, `event` 695, `listener` 358, `handler` 357,
`debounce` 19, `hysteresis` 1, `flapping` 2, `condition` 3, and
`rule` 153, and `escalat`, `on-call`, `oncall`, `responder`,
`cooldown`, `last-seen`, `forced-colors`, and `aria-keyshortcuts`
appear zero times. The near words that do appear mean something
else: `trigger` is a packet-loss field label, an auto-triggered
badge, a dropdown control, or vendored code, and `event`,
`listener`, and `handler` are overwhelmingly code plumbing, never
a published condition with its evaluation and action. Whether a
quiet surface means the condition was evaluated and not met, was
never evaluated, fired and was suppressed, the action failed, or
nothing was reported is carried by adjacency and a local label,
and no surface names identity, subject, source signal, condition,
comparator, threshold, evaluation window, cadence, sample rule,
debounce, cooldown, hysteresis, action, scope, exclusions,
evidence gaps, residual risk, and closure together beside the
subject.

The packet-loss failover threshold is the first dialect, a
condition value named in full and its evaluation left unstated.
Copy honestly names Automatic Failover, strictly OFF by default so
the tunnel never switches automatically, its enable toggle, the
Packet Loss Trigger Threshold (%), and Save Failover Policy
(`app.js:957-961`), FA honestly renders the threshold as the
packet-loss threshold for switching and states that if current
carrier packet loss exceeds it the tunnel switches to the best
candidate (`i18n-fa.js:698-701`), and a manual Trigger Failover
label exists in FA (`i18n-fa.js:1851`). Yet no surface names the
evaluation window, sample count, cadence, debounce, cooldown,
hysteresis or reset rule, last evaluated or last fired time, or
proof the switch that happened was caused by this condition rather
than manually, so one spike reads as a governed firing and a
manual switch reads as the condition having been met. Those local
renderings are existing presentation, never a trigger rule
invented here; window, samples, guards, and action proof remain
Backend facts.

Watchdog consecutive failures are the second dialect, a counter
named in full and which action it triggers left merged. A hint
honestly says GRE ping and the FRP service are monitored every
minute, with Telegram alerts and optional auto-restart after
consecutive failures (`app.js:926`, FA at `i18n-fa.js:553`), the
card honestly shows Consecutive Fails against its fail threshold
and the last check or Never (`app.js:7667-7669`), markup honestly
labels Alert threshold: 2 beside the counter (`index.html:2796-2798`),
and auto-restart is honestly off by default with its own toggle
(`app.js:927-928`, `7671-7680`). Yet no surface separates the
condition that sends an alert from the condition that restarts,
names whether both share one threshold and window, states a
cooldown after a restart, or records when the condition last
fired and what it caused, so an alert reads as a restart trigger
and a restart reads as proof the alert condition was met.

The auto-triggered rescue badge is the third dialect, a fired
state named in full and the condition that fired it left implied.
The rescue card honestly chooses an auto badge and auto wording
for origin and entry when `auto_triggered` is set, beside connected
or waiting and a separate block-lifted warning
(`app.js:9242-9250`). Yet no surface names which condition was
met, on which signal, over what window, when it fired, what would
suppress or reverse it, or how an operator distinguishes an
automatic firing from a manual enable that later reads auto, so a
badge reads as the whole trigger account and an unmet condition is
invisible behind a state that is already on.

Dropdown trigger buttons, event plumbing, and webhook routes are
the fourth dialect, controls and delivery named in full and no
condition stated at all. The topology country control honestly
calls itself a trigger button with `aria-haspopup="listbox"`, an
accessible label, and activedescendant upkeep
(`topology.js:464-509`), alerts honestly offer a Webhook URL for
Slack, Discord, ntfy, or any JSON endpoint beside Telegram
(`index.html:3330`, saved at `app.js:5516-5523`), and DNS failover
honestly offers a webhook provider whose answer is reported in
words (`app.js:11447-11481`). Yet none of these names a condition,
evaluation, or action caused: a pressed control reads as a fired
trigger, a delivered webhook reads as the condition that sent it,
and a configured route reads as an armed rule, while the actual
condition that would page, switch, restart, or rescue stays
unnamed beside its subject.

## 3. The trigger contract

- **Trigger must earn its authority.** A trigger is presented as
  effective only at a strength that names a real,
  Backend-published identity, subject, source signal, condition,
  comparator, threshold, evaluation window, cadence, sample rule,
  debounce, cooldown, hysteresis, action, scope, exclusions,
  evidence gaps, residual risk, and closure rules, and a manager
  verdict records why that variant, rather than an Active label, a
  Healthy label, an empty state, or direct labelling, carries the
  meaning. Trigger presentation never creates a threshold, window,
  cadence, cooldown, action, exclusion, or eligibility Backend did
  not publish, never declares a condition met from one label,
  spike, silence, delay, or repeated attempts, never extends one
  account to a neighbouring connection, session, cache entry,
  engine, or record, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by a silent
  push or refresh alone. Presenting an aggregate as a current
  rule, no open alerts as its evaluation account, silence as
  acceptance, a loading account as already armed, no record as
  zero or full coverage, and a subject under a trigger as healthy
  are forbidden.
- **One family, named variants, declared semantics.** A trigger is
  exactly one of: agent trigger (published condition over a named
  agent, with signal, evaluation, action, and unreachable
  consequences, revoked permanent refusal declared apart); tunnel
  trigger (published condition over a named tunnel or topology
  link, with forwarding, degraded, down, and disabled declared
  apart); credential trigger (published condition over a named
  credential path, with evaluation, action, and unreachable
  consequences, the secret itself never rendered); engine trigger
  (published condition over a named engine, core, or service, with
  unread-page and not-installed declared apart); panel trigger
  (published condition over the panel's own function, expected
  restart pause declared apart from a firing gap); record trigger
  (published condition over a named record or subject, with
  evidence gaps and unreachable consequences); or no trigger,
  declared as such (no condition causes an action for the subject,
  in words). Each variant states its subject, source signal,
  condition, evaluation, guards, action, scope, and closure in
  the same declaration and is never a second badge, count, or
  refresh button in trigger clothing.
- **Armed, evaluating, met, fired, suppressed, disarmed, unknown,
  loading, failed, empty, and stale are eleven facts.** A trigger
  armed but not yet evaluated, an evaluation in flight, a
  condition met, an action caused, a met condition suppressed by
  debounce, cooldown, hysteresis, or exclusion, a trigger
  disarmed, a question presently unanswerable, a read still in
  flight, a read that ended in error, a successful read that found
  nothing, and an old answer of known age are each named in words
  and never collapsed into one dash, zero, pill, dot, toast, or
  absence. Planned, unplanned, excluded, partial, total,
  open-ended, queued, waiting, remaining, recurred, superseded,
  expired, closed, shared, unreported, and unread are distinct
  further facts, a trigger is never dressed as safe or as healthy
  without the published rule, and a trigger never masks degraded,
  down, cut, expired, revoked, or not-serving — those facts are
  named beside it, including an alert that was already open when
  the trigger fired.
- **One subject, one trigger rule.** The same subject keeps one
  declared source signal, condition, comparator, threshold,
  evaluation window, cadence, guards, action, scope, and exclusion
  rule on card, table, chart, list, tooltip, and copied report, or
  the difference is a declared variant with its rule named in
  words where the values are compared. A trigger aggregate beside
  a subject judged not covered, an action beside the condition it
  later bounds never named, an Active label beside its subject,
  and a subject named on one surface and reversed on another are
  forbidden without that declaration; `title` alone is never the
  trigger account.
- **Trigger is a Backend fact, and says so.** A subject, source
  signal, condition, threshold, evaluation window, cadence, and
  action run on the exact Backend-published clock, samples, and
  criteria, never on a browser timer, a string comparison of
  loaded reports, a source enum the browser maps to a friendlier
  word, or an unaccepted offer, and the surface names that basis —
  and what backing up, restoring, rolling back, reconnecting,
  starting, cancelling, purging, or deleting the subject does to
  later evaluation — in words where a trigger label could appear
  to contradict the evidence. Signals, thresholds, windows,
  cadences, guards, actions, scopes, and exclusions are Backend
  facts and are never decided by a browser percent, a list length,
  a chart rescale, or a refresh habit.
- **Trigger, loading, and failed are three states.** An unreported
  subject, source signal, condition, threshold, window, effective
  time, covered item, action, consequence, exclusion, or evidence
  is named in words and never a bare dash, a hidden hint, an empty
  plan, a threshold the browser supplies, or a silently swallowed
  fetch; a failed trigger read names the failure, which part of
  the account still stands, and the retry, and never leaves a
  stale verdict dressed as current. State text follows the single
  copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, signal, condition, and
  action reachable, tunnel surface with subject, forwarding,
  degraded, down, and disabled declared apart, engine surface with
  subject, unread-versus-not-installed declared, panel surface
  with expected and measured declared apart, or record surface
  with subject, evidence gap, and unreachable reachable — with its
  keyboard model stated once; the same subject never has a current
  rule on one surface, merely stale on another, and absent on a
  third without a verdict recording why. Acting on a trigger state
  states whether it arms, disarms, evaluates, fires, suppresses,
  bounds, closes, or deletes, what evidence it re-reads, and what
  stop and rollback do to the account, before the operator
  commits; a destructive disarm or closure confirms with focus on
  Cancel and names the subject it leaves uncovered. A manual
  fire-now control, where one exists, is named as manual and never
  dressed as the condition having been met.
- **Trigger is a promise kept in words.** A subject, source
  signal, condition, comparator, threshold, evaluation window,
  cadence, guards, action, scope, or exclusion rule is never
  changed without the old and new rules both named in words before
  the change; a partial rule names which subjects moved and which
  did not, an empty or invalid trigger field is uncovered in
  words, never parsed as no subject, full coverage, accepted, or a
  default, and a suppressed, failed, or closed trigger account is
  a named state, never a silent absence. A declared trigger state
  is part of the value: card, table, chart, list, and copied
  report carry one subject under one declared trigger rule, and
  trigger presentation never turns a met-condition account into a
  verdict or a pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, source signal, condition,
  comparator, threshold, evaluation window, cadence, guards,
  action, scope, and state; agent trigger names its subject,
  signal, and action, tunnel trigger its subject and
  forwarding-versus-degraded-versus-down-versus-disabled apart,
  credential trigger its subject and former scope apart, engine
  trigger its subject and unread-versus-not-installed apart, panel
  trigger its expected and measured apart, record trigger its
  subject and evidence gap, and a secret beside a trigger-bearing
  surface is never trigger text. A trigger is never auto-corrected
  by a decision; forcing a trigger declaration, firing, or closure
  is a separate, confirmed operator action on the exact subject
  and account.
- **Type and colour come from tokens only.** Trigger text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and
  literal state colours are closed. Armed, evaluating, met,
  fired, suppressed, disarmed, unknown, loading, failed, empty,
  stale, warning, and critical states are never carried by accent
  colour, badge, dot, ring, glyph, or disabled styling alone; the
  state reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical trigger values stay one token isolated in
  `<bdi>` under Q4, subject and condition words stay with them,
  and no mirroring reverses subject and scope, signal and action,
  before and after, met and suppressed, Iran and foreign, inside
  and outside the tunnel, or download and upload. Fixed agent
  order under D4 is never re-sorted by a trigger state.
- **Trigger keeps its identity and actions.** Each
  trigger-bearing subject or verdict names its subject in words,
  its signal, condition, evaluation, guards, action, scope, and
  consequence are stated beside it and never by colour or glyph
  alone, and any action inside or beside a trigger-bearing surface
  is a real control keeping the 32px fine-pointer and 44px touch
  floors. No trigger option, subject, scope, or rollback path is
  reachable only by hover or `title`.
- **Size and survival are declared.** A trigger-bearing subject
  wraps with its surface without clipping subject, source signal,
  condition, comparator, threshold, evaluation window, cadence,
  guards, action, scope, consequence, closure, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating trigger surface is a named
  variant with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, trigger identity
  and state survive in system colours and words; under
  reduced-motion, a trigger-bearing word still updates in words
  without moving content or implying an account that has not been
  accepted.

## 4. Proposal gate

Every trigger change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why an Active label, a
Healthy label, a trigger account, an empty state, or direct
labelling cannot carry the meaning as well; the trigger identity,
subject, source signal, condition, comparator, threshold,
evaluation window, cadence, sample rule, debounce, cooldown,
hysteresis, action, scope, exclusions, evidence gaps, residual
risk, closure, and trigger semantics as published by Backend,
including what happens on loss, pending, partial rule, refusal,
open-ended exposure, rollback, and re-verification and when the
trigger state takes effect; the variant and its presentation
pattern and armed/evaluating/met/fired/suppressed/disarmed/
unknown/loading/failed/empty/stale/closed rule; the surfaces and
sections affected; the trigger and call-site denominator counted
on merged `dev` before the change, script-injected markup included;
trigger wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing a trigger
to fake a declared account, hide an outcome, overwrite an account
silently, spend a confirmation window silently, declare a value
without its action path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned trigger
account stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Trigger proof, every change

Proof is per surface, never per trigger state in isolation, in FA
and EN, light and dark.

- Every trigger state actually takes effect with its declared
  variant and semantics: the declared subject, source signal,
  condition, comparator, threshold, evaluation window, cadence,
  guards, action, and scope are present at that call site,
  verified in the rendered layout, not assumed from the control
  name.
- The trigger state is announced with its subject and state;
  subject, signal, condition, armed, evaluating, met, fired,
  suppressed, disarmed, unknown, loading, failed, empty, stale,
  and current read in words, and empty, loading, and failed states
  are named, never an exact value, a bare dash, a bare question
  mark, a supplied zero, a hidden hint, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: subjects inside the
  rule, at the scope edge, at the threshold edge, at the window
  edge, at the debounce and cooldown edges, planned, unplanned,
  excluded, unread, no samples, a signal unreachable, evaluation
  never arriving, a condition met during cooldown, an alert
  already open when a trigger arms or fires, and across a
  recurrence render the declared state, verdict, and label, a
  trigger claim follows exactly the declared rule, a partial rule
  names every subject's outcome, confirmation expiry rolls back in
  words, a failed read names which part of the account still
  stands, and one subject keeps one trigger rule wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no signal/action,
  met/suppressed, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, source signal,
  condition, comparator, threshold, evaluation window, cadence,
  guards, action, scope, consequence, closure, or action control
  is hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the trigger
  state; removing colour and badge styling loses no information.
- Focus preserves update and re-render; trigger controls are
  reachable by keyboard with effect announced, a destructive
  trigger action or closure confirms with focus on Cancel, and a
  trigger change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  trigger-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never trigger acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared trigger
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
  wired today. Trigger state and empty text follow the same rule;
  no trigger or state word is baked into markup in one language
  only, and the existing FA rendering of the packet-loss trigger
  threshold is reconciled through that one system, never by a new
  synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A trigger for a subject inside that drawer
  follows this process, and closing the drawer returns focus to
  the invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No trigger change
  waives either gate; a destructive action beside a
  trigger-bearing surface still confirms with focus on Cancel, and
  a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no trigger label calls a surface
  fresh, stale, online, or offline from an invented comparison,
  and no bulk-selection trigger pattern is introduced under D1.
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
trigger score. A trigger change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, source signal, condition, comparator, threshold,
evaluation window, cadence, sample rule, debounce, cooldown,
hysteresis, action, scope, exclusions, evidence gaps, residual
risk, closure, and identity in words, C4 trigger state, outcome,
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
trigger state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries packet-loss-threshold, watchdog-consecutive-fails,
auto-triggered-badge, and dropdown-trigger/event-plumbing/
webhook-route dialects with no declared identity, subject, source
signal, condition, comparator, threshold, evaluation window,
cadence, sample rule, debounce, cooldown, hysteresis, action,
scope, exclusions, evidence gaps, or residual risk, a trigger word
that mostly means a control or vendored code, a threshold with no
window or guards, an alert counter merged with a restart counter,
an auto badge with no condition or firing evidence, and a webhook
route that reads as an armed rule, with armed, evaluating, met,
fired, suppressed, loading, and failed collapsed into dashes,
absence, unknown conditions, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| TRG1 | Manager verdict adopting this trigger process | Manager, UI/UX |
| TRG2 | One trigger family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| TRG3 | Identity, subject, source signal, condition, comparator, threshold, evaluation window, cadence, sample rule, debounce, cooldown, hysteresis, action, scope, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| TRG4 | Subject identity, scope, signal, and condition in words beside the trigger-bearing form, never a bare number or badge | Frontend #1, QA |
| TRG5 | Armed, evaluating, met, fired, suppressed, disarmed, loading, and failed trigger states named | Frontend #2, Backend |
| TRG6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| TRG7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| TRG8 | Trigger labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| TRG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TRG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next trigger, threshold, spike, alert, watchdog,
schedule, failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, source signal, condition, comparator, threshold,
evaluation window, cadence, guards, action, scope, and exclusions
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after
a recount.
