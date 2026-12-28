# Rearming process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (rearming presentation, naming,
variants, identity/trigger-or-rule/subject/scope/authority/
rearmed-at/effective-window/action-that-will-dispatch/guards/
disarm-path/rearm-rule/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This document
governs rearming itself: one published, governed act and resulting
state in which a named trigger or rule is made ready to fire again for
a named subject under named conditions — for example a packet-
loss failover rule made ready again to switch carriers, a watchdog
auto-restart rule made ready again to restart a tunnel, or a rescue
rule made ready again to activate a named path. It carries a published
identity, the trigger or rule identity, subject, scope, the prior
state it returns from (a named firing, disarming, expiry, or
suppression, with that event's identity and time), the
condition-clear or cooldown evidence that permits return,
rearming authority and actor, rearmed-at time, earliest-rearm
time, effective window and expiry,
evaluation cadence, the action that will dispatch, guards such
as debounce, cooldown, hysteresis, and suppression, exclusions,
the disarm path, the further-rearm rule after a next firing, evidence gaps,
the clock and source, residual risk, and how the rearming is
disarmed, expires, is superseded, or closes. It is distinct from
initial arming, first readiness rather than a return to readiness
after a named prior state; from disarming, readiness withdrawn
rather than restored; from a cooldown or suppression window
ending by its clock, a guard expiring rather than a governed
return; from a trigger, the standing rule rather than its readiness; from a
firing, one occurrence in which the condition was met and an
action dispatched rather than the readiness restored after it;
from enabling a feature, a capability switched on rather than a
named rule made ready again for a named subject; from active, running,
online, or connected, a subject state rather than a rule's
readiness; from standby, a member waiting to take traffic rather
than a rule waiting to fire; from monitored, observation rather
than readiness to act; from a schedule, a time arriving rather
than a condition being watched; from permission or consent, who
may act rather than whether a rule is ready; from a confirmation
button rearmed for a second click, a destructive-action guard
rather than a governed rule; from safe-apply or pre-armed
rollback, a recovery path prepared rather than a trigger made
ready; from a threshold field, a value rather than readiness;
from an alert or notification, a message rather than readiness;
from unknown, a question the rearming state was expected to answer
but presently cannot; from healthy, degraded, down, offline,
disabled, revoked, and not installed, subject states rearming must
never imitate; from loading, failed, empty, and stale reads; from
no data, no samples, and unreported, missing inputs that may or
may not mean anything is rearmed; and from a dash, zero, blank, or
hidden row, renderings that state no readiness. Rearming
presentation governs readiness itself: identity, trigger or
rule, subject, scope, authority, rearmed-at time, effective
window, action that will dispatch, guards, disarm path, rearm
rule, exclusions, evidence gaps, residual risk, and closure. An
enable toggle was not a governed rearming, a checked checkbox was
not proof a rule was ready, a confirmation banner was not an
rearming record, a watchdog toast was not proof a restart rule was
rearmed, a rearmed confirm button was not a trigger made ready again, a
pre-armed rollback was not readiness to fire, a name beside a
subject was not necessarily a rearming, an Active or Healthy label
was not necessarily a rearming, no open alerts was not necessarily
nothing rearmed, an open alert was not necessarily proof a rule
was rearmed, and silence, delay, repeated attempts, or an
unverified override never prove a rule is rearmed, disarmed,
expired, or superseded by themselves; that judgement is
published, never assumed, and rearming is never dressed as healthy
alone, unknown alone, degraded alone, down alone, offline alone,
disabled alone, loading alone, failed alone, empty alone, stale
alone, zero alone, a prediction, recovery, or a cure. It changes
no surface, implements nothing, declares no rearming, and claims no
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
| Rearming presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared rearming treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Rearming identity, trigger or rule identity, subject, scope, authority, rearmed-at time, effective window, action that will dispatch, guards, disarm path, further-rearm rule, exclusions, evidence gaps, residual risk, closure, and rearming eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a rearming on its own say-so, and no owner
treats another owner's silence as proof a rule is rearmed or
disarmed. QA only verifies and does not own a fix. UI/UX does
not implement panel code unless a manager task explicitly expands
scope. Backend publishes the identity, trigger or rule, subject,
scope, authority, rearmed-at, effective window, action, guards,
disarm, rearm, exclusions, evidence gaps, residual, and closure
rules; UI/UX states how rearmed, disarmed, rearm-failed, expired,
superseded, unknown, loading, failed, empty, and stale are
presented, named, and reached. Neither may invent the other's
half: rearming presentation never states a rearmed-at time,
effective window, guard, or disarm rule Backend did not publish,
and no surface presents an enable toggle, a checkbox, a toast, or
a confirmation banner as a governed rearming in a way another
surface contradicts. A secret beside a rearming-bearing surface is
never rearming text, and no credential, token, private key, or
webhook secret is ever rendered to prove a rule is rearmed.

## 2. Rearming on merged `dev` today

No rearming component ships, and whether a rule was returned to
readiness after a firing, merely stayed enabled, waited out a
guard, or was only re-guarded by a confirm step is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on
merged `dev`, `rearming`, `rearm`, and `re-arming` appear zero
times, `re-arm` appears once and only inside `pre-armed`
rollback copy, `armed` appears 9 times and `disarm` 4, but those
are a peer-remove confirm step, a safe-apply rollback banner,
and a pre-armed rollback message, while `debounce` appears 19,
`hysteresis` 1, `suppress` 7, `auto-restart` 15, `failover` 77,
`watchdog` 63, `trigger` 50, and `firing`, `fired`, `cooldown`,
`forced-colors`, `aria-keyshortcuts`, `escalat`, `responder`,
and `on-call` appear zero times. The near words that do appear
mean something else: `armed` is a confirm guard or a rollback
preparation, and a guard value is never a published return to
readiness with its prior state and authority. Whether a quiet
surface means a rule rearmed and its condition is unmet, a rule
fired and never rearmed, a cooldown is still running, an alert
was delivered without any rule, or nothing was reported is
carried by adjacency and a local label, and no surface names
identity, trigger or rule, subject, scope, prior state and its
event, condition-clear or cooldown evidence, authority,
rearmed-at time, earliest-rearm time, effective window, action
that will dispatch, guards, disarm path, further-rearm rule,
exclusions, evidence gaps, residual risk, and closure together
beside the subject.

The peer-remove armed confirm is the first dialect, rearming
claimed in full for a button and no rule stated at all. A remove
control honestly gains an `armed` class and a Confirm 5s label
with a countdown (`app.js:1581`), an Undo control honestly
disarms it (`app.js:1583`, `1592-1596`), a five-second timer
honestly disarms it on expiry (`app.js:1590`), and a comment
honestly states the first click arms and the second click while
armed deletes (`app.js:2244-2249`). Yet no surface names a
trigger or rule, subject scope beyond the peer, rearming authority,
effective window as a published fact, or further-rearm rule, so a
destructive-action guard reads as the whole rearming vocabulary and
a governed rule made ready again has no word of its own. Those local
renderings are existing presentation, never a rearming record
invented here; authority, window, and rearm remain Backend
facts.

Safe-apply and pre-armed rollback are the second dialect,
readiness claimed for recovery and readiness to fire left
unstated. Copy honestly says applying arms the agent's automatic
120 s rollback and the operator confirms in the banner to keep it
(`mesh.js:104`), the banner honestly reads Safe-apply armed on
the agent, confirm within the named seconds or the agent rolls
back (`mesh.js:106`), and FA honestly requires an update
transaction with pre-armed rollback and a verified health check
(`i18n-fa.js:2333`). Yet no surface names which trigger or rule
is ready to fire again, after which prior state, for which subject, under whose authority, from
when, until when, with what guards, or how it is disarmed, so a
recovery preparation reads as rearming in general and a rule ready
to dispatch an action is invisible behind a banner about undoing
one.

The automatic-failover enable toggle is the third dialect, a
capability switched in full and the rearming that would make its
rule ready left implied. Copy honestly names Automatic Failover,
strictly OFF by default, the tunnel never switching automatically
when OFF, its enable toggle, the Packet Loss Trigger Threshold,
and Save Failover Policy (`app.js:957-961`), and FA honestly
renders the enable label and states that when enabled the
watchdog promotes the healthiest backup carrier upon a packet-
loss spike (`i18n-fa.js:698`, `1011`). Yet no surface names the
rearming identity, rearmed-at time, rearming authority, effective
window or expiry, evaluation cadence, debounce, cooldown, or
hysteresis guards, whether saving a policy rearms the rule after a firing or
merely stores it, or the disarm and further-rearm rules, so an enable
toggle reads as proof a governed rule is ready and a stored
policy reads as a rearmed one.

Watchdog and auto-restart enablement are the fourth dialect,
monitoring and readiness merged and which rule is rearmed left
unstated. A hint honestly says GRE ping and the FRP service are
monitored every minute, with Telegram alerts and optional
auto-restart after consecutive failures (`app.js:926`), markup
honestly labels Auto-Restart on Failure, disabled by default to
prevent CPU spike storms, alerts only (`index.html:2786`), the
checkbox honestly posts the auto-restart setting and toasts
enabled or disabled (`app.js:7671-7676`), and the watchdog toggle
honestly toasts Watchdog enabled or disabled (`app.js:7830-
7834`). Yet no surface separates the alert rule being rearmed from
the restart rule being rearmed, names the prior firing, rearmed-at time, or authority
for either, states an effective window, or says whether a firing
disarms, rearms again, or leaves each rule ready, so monitoring reads
as readiness to act and one toast reads as two rearming accounts.

## 3. The rearming contract

- **Rearming must earn its authority.** A rearming is presented as
  effective only at a strength that names a real,
  Backend-published identity, trigger or rule identity, subject,
  scope, authority, rearmed-at time, effective window, action that
  will dispatch, guards, disarm path, further-rearm rule, exclusions,
  evidence gaps, residual risk, and closure rules, and a manager
  verdict records why that variant, rather than an enable toggle,
  a checkbox, a toast, a confirmation banner, an empty state, or
  direct labelling, carries the meaning. Rearming presentation never
  creates a rearmed-at time, effective window, guard, disarm rule,
  or further-rearm rule Backend did not publish, never declares readiness
  from one toggle, checkbox, toast, silence, delay, or repeated
  attempts, never extends one rearming account to a neighbouring
  connection, session, cache entry, engine, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or refresh
  alone. Presenting an aggregate as a current rearming, no open
  alerts as its readiness account, silence as disarm
  acknowledgement, a loading account as already rearmed, no record
  as zero or full coverage, and a subject under a rearming as
  healthy are forbidden.
- **One family, named variants, declared semantics.** An rearming
  is exactly one of: agent rearming (published readiness over a
  named agent, with trigger or rule, scope, action that will
  dispatch, and unreachable consequences, revoked permanent
  refusal declared apart); tunnel rearming (published readiness
  over a named tunnel or topology link, with forwarding,
  degraded, down, and disabled declared apart); credential
  rearming (published readiness over a named credential path, with
  scope, action that will dispatch, and unreachable consequences,
  the secret itself never rendered); engine rearming (published
  readiness over a named engine, core, or service, with
  unread-page and not-installed declared apart); panel rearming
  (published readiness over the panel's own function, expected
  restart pause declared apart from a rearming gap); record rearming
  (published readiness over a named record or subject, with
  evidence gaps and unreachable consequences); disarmed, declared
  as such (rule present, readiness withdrawn, disarm reason and
  authority named); or no rearming, declared as such (no readiness
  for the subject, in words). Each variant states its trigger or
  rule, subject, scope, rearmed-at time, effective window, action,
  guards, and closure in the same declaration and is never a
  second badge, count, or refresh button in rearming clothing.
- **Rearmed, disarmed, rearm-failed, expired, superseded, unknown,
  loading, failed, empty, and stale are ten facts.** A rule made
  ready, readiness withdrawn, a rearming attempt that failed, a
  window that ended by its clock, a readiness replaced by a newer
  one, a question presently unanswerable, a read still in flight,
  a read that ended in error, a successful read that found
  nothing, and an old answer of known age are each named in words
  and never collapsed into one dash, zero, pill, dot, toast, or
  absence. Planned, unplanned, excluded, partial, total,
  open-ended, queued, waiting, remaining, recurred, suppressed,
  shared, unreported, and unread are distinct further facts, an
  rearming is never dressed as safe or as healthy without the
  published record, and a rearming never masks degraded, down,
  cut, expired, revoked, or not-serving — those facts are named
  beside it, including an alert that was already open when the
  rule was rearmed.
- **One readiness, one rearming record.** The same readiness keeps
  one declared trigger or rule, subject, scope, authority,
  rearmed-at time, effective window, action, guards, disarm path,
  and further-rearm rule on card, table, chart, list, tooltip, and
  copied report, or the difference is a declared variant with its
  rule named in words where the values are compared. An rearming
  aggregate beside a subject judged not covered, an outcome beside
  the rearming it later bounds never named, an enable toggle beside
  its subject, and a subject named on one surface and reversed on
  another are forbidden without that declaration; `title` alone
  is never the rearming account. Repeated rearming states whether it
  is one readiness continued, several rearmings, or a further rearm after a
  firing, never a count whose rule is unstated.
- **Rearming is a Backend fact, and says so.** A trigger or rule,
  subject, scope, authority, rearmed-at time, effective window,
  action that will dispatch, and guards run on the exact
  Backend-published clock, samples, and criteria, never on a
  browser timer, a toast arrival time, a string comparison of
  loaded reports, a source enum the browser maps to a friendlier
  word, or an unaccepted offer, and the surface names that basis
  — and what backing up, restoring, rolling back, reconnecting,
  starting, cancelling, purging, or deleting the subject does to
  the rearming record — in words where a rearming label could appear
  to contradict the evidence. Times, windows, guards, actions,
  disarm paths, and further-rearm rules are Backend facts and are never
  decided by a browser percent, a list length, a chart rescale,
  or a refresh habit.
- **Rearming, loading, and failed are three states.** An unreported
  trigger or rule, subject, scope, authority, rearmed-at time,
  effective window, action, guard, disarm path, further-rearm rule,
  exclusion, or evidence gap is named in words and never a bare
  dash, a hidden hint, an empty plan, a time the browser supplies,
  or a silently swallowed fetch; a failed rearming read names the
  failure, which part of the account still stands, and the retry,
  and never leaves a stale readiness dressed as current. State
  text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with trigger or rule, subject,
  scope, and action reachable, tunnel surface with subject,
  forwarding, degraded, down, and disabled declared apart, engine
  surface with subject, unread-versus-not-installed declared,
  panel surface with expected and measured declared apart, or
  record surface with subject, evidence gap, and unreachable
  reachable — with its keyboard model stated once; the same
  readiness never has a current record on one surface, merely
  stale on another, and absent on a third without a verdict
  recording why. Acting on a rearming state states whether it
  rearms, disarms, rearms again, bounds, closes, or deletes, what
  evidence it re-reads, and what stop and rollback do to the
  account, before the operator commits; a destructive disarm or
  closure confirms with focus on Cancel and names the readiness
  it withdraws. A manual rearm-now control, where one exists, is
  named as manual and its readiness is never dressed as a
  condition already met.
- **Rearming is a promise kept in words.** A trigger or rule,
  subject, scope, authority, guard, disarm, rearm, or closure
  rule is never changed without the old and new rules both named
  in words before the change, and past rearmings keep the rule they
  were rearmed under; a partial rule names which subjects moved and
  which did not, an empty or invalid rearming field is uncovered in
  words, never parsed as no subject, full coverage, accepted, or
  a default, and a disarmed, failed, expired, or closed rearming
  account is a named state, never a silent absence. A declared
  rearming state is part of the value: card, table, chart, list,
  and copied report carry one readiness under one declared rearming
  record, and rearming presentation never turns a readiness account
  into a verdict or a pending confirmation into a declared
  account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published trigger or rule, subject, scope,
  authority, rearmed-at time, effective window, action, guards, and
  state; agent rearming names its subject, trigger or rule, and
  action, tunnel rearming its subject and forwarding-versus-
  degraded-versus-down-versus-disabled apart, credential rearming
  its subject and former scope apart, engine rearming its subject
  and unread-versus-not-installed apart, panel rearming its
  expected and measured apart, record rearming its subject and
  evidence gap, and a secret beside a rearming-bearing surface is
  never rearming text. A rearming is never auto-corrected by a
  decision; forcing a rearming declaration, rearm, or closure is
  a separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Rearming text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and
  literal state colours are closed. Rearmed, disarmed, rearm-failed,
  expired, superseded, unknown, loading, failed, empty, stale,
  warning, and critical states are never carried by accent
  colour, badge, dot, ring, glyph, or disabled styling alone; the
  state reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical rearming values stay one token isolated in
  `<bdi>` under Q4, subject and trigger-or-rule words stay with
  them, and no mirroring reverses subject and scope, rearmed and
  disarmed, before and after, rule and action, Iran and foreign,
  inside and outside the tunnel, or download and upload. Fixed
  agent order under D4 is never re-sorted by a rearming state.
- **Rearming keeps its identity and actions.** Each rearming-bearing
  subject or verdict names its subject in words, its trigger or
  rule, scope, rearmed-at time, effective window, action, guards,
  and consequence are stated beside it and never by colour or
  glyph alone, and any action inside or beside a rearming-bearing
  surface is a real control keeping the 32px fine-pointer and
  44px touch floors. No rearming option, subject, scope, or
  rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** An rearming-bearing subject
  wraps with its surface without clipping trigger or rule,
  subject, scope, authority, rearmed-at time, effective window,
  action, guards, disarm path, consequence, closure, or actions
  at 1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating rearming surface is a named
  variant with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, rearming identity
  and state survive in system colours and words; under
  reduced-motion, a rearming-bearing word still updates in words
  without moving content or implying an account that has not been
  accepted.

## 4. Proposal gate

Every rearming change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why an enable toggle, a
checkbox, a toast, a confirmation banner, a rearming account, an empty
state, or direct labelling cannot carry the meaning as well; the
rearming identity, trigger or rule identity, subject, scope, authority,
rearmed-at time, effective window, action that will dispatch,
guards, disarm path, further-rearm rule, exclusions, evidence gaps,
residual risk, closure, and rearming semantics as published by
Backend, including what happens on loss, pending, partial rule,
refusal, open-ended exposure, rollback, and re-verification and
when the rearming state takes effect; the variant and its
presentation pattern and rearmed/disarmed/rearm-failed/expired/
superseded/unknown/loading/failed/empty/stale/closed
rule; the surfaces and sections affected; the rearming and
call-site denominator counted on merged `dev` before the change,
script-injected markup included; rearming wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned,
not accepted. Repurposing a rearming to fake a declared account,
hide an outcome, overwrite an account silently, spend a
confirmation window silently, declare a value without its action
path, or carry state is forbidden. No data, state, rule, or
effect is invented here; an unreturned rearming account stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Rearming proof, every change

Proof is per surface, never per rearming state in isolation, in FA
and EN, light and dark.

- Every rearming state actually takes effect with its declared
  variant and semantics: the declared trigger or rule, subject, scope, authority,
  rearmed-at time, effective window, action, guards, disarm path,
  and further-rearm rule are present at
  that call site, verified in the rendered layout, not assumed
  from the control name.
- The rearming state is announced with its subject and state;
  subject, trigger or rule, scope, rearmed, disarmed, rearm-failed,
  expired, superseded, unknown, loading, failed,
  empty, stale, and current read in words, and empty, loading,
  and failed states are named, never an exact value, a bare dash,
  a bare question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects inside the
  rule, at the scope edge, at the threshold edge, at the window
  edge, at the debounce, cooldown, and rearm edges, planned,
  unplanned, excluded, unread, no samples, a signal unreachable,
  a condition met during cooldown, a repeat crossing inside and
  outside the rearm window, a manual arm beside a governed
  rearming, a confirmation banner beside a real rearming, an alert already
  open when a rearming occurs, and across a recurrence render the
  declared state, verdict, and label, a rearming claim follows
  exactly the declared rule, a partial rule names every subject's
  outcome, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one
  readiness keeps one rearming record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no rule/action,
  rearmed/disarmed, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no trigger or rule, subject,
  scope, authority, rearmed-at time, effective window, action,
  guards, disarm path, further-rearm rule, consequence, closure, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the rearming
  state; removing colour and badge styling loses no information.
- Focus preserves update and re-render; rearming controls are
  reachable by keyboard with effect announced, a destructive
  disarm or closure confirms with focus on Cancel, and an
  rearming change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, rearming-bearing
  updates still read in words without moving content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never rearming acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared rearming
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
  wired today. Rearming state and empty text follow the same rule;
  no rearming or state word is baked into markup in one language
  only, and the existing FA rendering of watchdog and failover
  enablement is reconciled through that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. An rearming for a subject inside that drawer
  follows this process, and closing the drawer returns focus to
  the invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No rearming change
  waives either gate; a destructive action beside a rearming-bearing
  surface still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no rearming label calls a surface
  fresh, stale, online, or offline from an invented comparison,
  and no bulk-selection rearming pattern is introduced under D1.
  `aria-keyshortcuts` is not invented for a manual rearm-now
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
rearming score. An rearming change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
trigger or rule identity, subject, scope, authority,
rearmed-at time, effective window, action that will dispatch,
guards, disarm path, further-rearm rule, exclusions, evidence gaps,
residual risk, closure, and identity in words, C4 rearming state,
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
rearming state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries peer-remove-confirm, safe-apply-rollback,
failover-enable-toggle, and watchdog/auto-restart-enable
dialects
with no declared identity, trigger or rule, subject, scope,
authority, rearmed-at time, effective window, action that will
dispatch, guards, disarm path, further-rearm rule, exclusions,
evidence gaps, or residual risk, a rearming word that appears
only for confirm and rollback, a rearmed confirm with no governed
rule, a rollback banner merged with readiness to fire, an enable
toggle with no rearmed-at or authority, and a watchdog toast that
reads as proof a restart rule is rearmed, with rearmed,
disarmed, rearm-failed, expired, superseded, loading, and failed
collapsed into dashes, absence, unknown conditions, or swallowed
reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RAR1 | Manager verdict adopting this rearming process | Manager, UI/UX |
| RAR2 | One rearming family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RAR3 | Identity, trigger or rule identity, subject, scope, authority, rearmed-at time, effective window, action that will dispatch, guards, disarm path, further-rearm rule, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| RAR4 | Subject identity, scope, trigger or rule, and authority in words beside the rearming-bearing form, never a bare number or badge | Frontend #1, QA |
| RAR5 | Rearmed, disarmed, rearm-failed, expired, superseded, loading, and failed rearming states named | Frontend #2, Backend |
| RAR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RAR7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| RAR8 | Rearming labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RAR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RAR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next rearming, trigger, firing, threshold, spike, alert,
watchdog, schedule, failover, fallback, retry, escalation,
on-call, backup-responder, agent-state, tunnel-state,
certificate, alerting, repair, restore, rollback, backup, update,
credential, engine-purge, resilience, reliability, availability,
stability, uptime, downtime, agent-status, or tunnel-alerting
change so variant, trigger or rule, subject, scope, authority,
rearmed-at time, effective window, action that will dispatch,
guards, disarm path, further-rearm rule, and exclusions apply from the
start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
