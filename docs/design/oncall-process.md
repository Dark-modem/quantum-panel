# On-call process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (on-call presentation, naming,
variants, identity/subject/responder/backup/scope/contact-route/
response-window/acknowledgement-deadline/escalation-chain/
unreachable-consequence/exclusions/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs on-call
itself: the published, governed availability promise for a named
subject, held by a named responder who can be reached by a named
contact route and must acknowledge within a named response window,
with a named backup and escalation chain if they do not — with a
published identity, subject, responder, backup, scope, contact
route, response window, acknowledgement deadline, escalation chain
and its deadlines, unreachable consequence, quiet-period or
exclusion rules, pending items and open alerts covered, state
snapshot and its freshness, what happens on refusal or no answer,
what is excluded and why, evidence gaps, the clock and source,
residual risk, and how the promise closes, is reversed, or is
superseded. It is distinct from a shift, a duty period between a
named start and end rather than a reachability promise; from a
rota or roster, the repeating pattern that generates periods and
may name nobody reachable now; from a schedule, a timed job such
as a restart or backup that runs whether or not anyone answers;
from handover, the transfer at a boundary rather than the promise
itself; from a watcher, the actor assigned to keep watch; from an
observer, an actor that merely observes without a duty to act;
from monitored, the subject's condition of being watched; from not
monitored, the published absence of that watch; from a successor
or predecessor, a party named before or after rather than the
current responder; from delegation, granting authority while the
grantor remains accountable; from assignment, naming a holder
without reachability; from acknowledgement, one party confirming
receipt of one item rather than promising to answer the next; from
consent, permission given by a party to an act; from escalation,
passing a matter upward once it exists rather than the chain
promised before it does; from failover or fallback, a system
switching path or provider; from unknown, a question the promise
was expected to answer but presently cannot; from healthy,
degraded, down, offline, disabled, revoked, and not installed,
subject states on-call must never imitate; from loading, failed,
empty, and stale reads; from no data, no samples, and unreported,
missing inputs that may or may not mean a responder is listening;
from a dash, zero, blank, or hidden row, renderings that state no
responder; and from threshold crossing, spike, alert, last-seen
age, loss, jitter, and flapping, none of which by itself proves a
named responder can be reached or will acknowledge in time.
On-call governs the promise itself: identity, subject, responder,
backup, scope, contact route, response window, acknowledgement
deadline, escalation chain, unreachable consequence, exclusions,
evidence gaps, residual risk, and closure. A Telegram alert route
was not an on-call promise, a name beside a subject was not
necessarily a governed responder, an Active or Healthy label was
not necessarily a reachable responder, no open alerts was not
necessarily coverage, an open alert was not necessarily proof the
responder was reached, a described rota was not a promise that
took effect, a delegated handler was not a delegated duty, an
acknowledged cleanup was not an accepted promise, and silence,
delay, repeated attempts, or an unverified override never prove
on-call is current, reachable, or accepted by themselves; that
judgement is published, never assumed, and on-call is never
dressed as healthy alone, unknown alone, degraded alone, down
alone, offline alone, disabled alone, loading alone, failed alone,
empty alone, stale alone, zero alone, a prediction, recovery, or
a cure. It changes no surface, implements nothing, declares no
on-call promise, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence counts.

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
| On-call presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared on-call treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| On-call identity, subject, responder, backup, scope, contact route, response window, acknowledgement deadline, escalation chain, unreachable consequence, exclusions, evidence gaps, residual risk, closure, and on-call eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares an on-call state on its own say-so, and no owner
treats another owner's silence as proof a responder is reachable
or unreachable. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task explicitly
expands scope. Backend publishes the identity, subject, responder,
backup, scope, contact route, response window, acknowledgement
deadline, escalation chain, unreachable consequence, exclusions,
evidence gaps, residual, and closure rules; UI/UX states how
reachable, pending acknowledgement, unreachable, unknown, loading,
failed, empty, stale, and closed are presented, named, and
reached. Neither may invent the other's half: on-call presentation
never states a responder, contact route, response window, or
escalation deadline Backend did not publish, and no surface
presents an Active label, a Healthy label, an empty result, or a
stale value as a reachable responder in a way another surface
contradicts. A secret beside an on-call-bearing surface is never
on-call text, and no credential, token, private key, or private
contact detail is ever rendered to prove who answers.

## 2. On-call on merged `dev` today

No on-call component ships, and who can be reached for a subject
is rebuilt surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on merged
`dev`, `on-call`, `oncall`, `roster`, `duty`, `handover`,
`takeover`, `successor`, and `forced-colors` appear zero times,
while `watchdog` appears 63 times, `observer` 10, `monitor` 25,
`schedule` 39, `unknown` 153, `healthy` 102, `degraded` 63,
`offline` 82, `disabled` 448, `stale` 36, `loading` 108, and
`failed` 301. The near words that do appear mean something else:
`shift` 54 times, every one the keyboard modifier
(`app.js:172-173`, `9512`, `meshtabs.js:1846-1847`), the array
operation (`app.js:12191`, `12666`), a shifted timestamp or port,
or vendored terminal code, never a duty period; `rota` 39 times,
every one inside `rotate` or rotation, never a roster; and
`schedule` is a timer callback or a restart and backup job, never
a responder's promise. Whether a quiet surface means a reachable
responder, the promise simply lapsed, a read failed, or nothing
was reported is carried by adjacency and a local label, and no
surface names identity, subject, responder, backup, scope, contact
route, response window, acknowledgement deadline, escalation
chain, unreachable consequence, exclusions, evidence gaps,
residual risk, and closure together beside the subject.

The watchdog and its alert route are the first dialect, a watching
system and its notification channel described and switched in full
and the answering promise left unstated. A hint honestly says GRE
ping and the FRP service are monitored every minute, with Telegram
alerts and optional auto-restart after consecutive failures
(`app.js:926`, FA at `i18n-fa.js:553`); the status card honestly
reads Active or Disabled with an Enable or Disable toggle
(`app.js:7646-7652`), Online or Offline beside it
(`app.js:7658-7661`), consecutive fails against a threshold
(`app.js:7667`), a last check or Never (`app.js:7669`), and an
event log (`app.js:7807-7822`). Yet no surface names a responder,
a backup, a contact route a human answers on, a response window,
an acknowledgement deadline, or what happens when nobody answers,
so a configured Telegram route reads as coverage and a capability
reads as a reachable responder. Those local renderings are
existing presentation, never an on-call rule invented here;
responder, route, and deadline remain Backend facts.

Monitor labels and the alert summary are the second dialect,
coverage named in aggregate and its answerability left implied. FA
copy honestly names a Node Health Monitor (`i18n-fa.js:746`), a
Config Monitor (`i18n-fa.js:901`), and a monitoring-and-traffic
section (`i18n-fa.js:3509`), and server copy honestly says foreign
servers are added to monitor latency and auto-failover
(`i18n-fa.js:1824`). Alerts that cannot load honestly read Unknown
rather than Healthy (`app.js:12370`, `app.js:12386`), monitoring
off with no open alerts honestly reads Not monitored with "Alert
monitoring is off" beside it (`app.js:12379`,
`app.js:12386-12387`), monitoring on with no open alerts honestly
reads Healthy with "No open alerts" (`app.js:12380`,
`app.js:12387`), and FA copy honestly renders the pair in one
dictionary (`i18n-fa.js:4-5`). Yet no surface names who is paged,
on which route, within what window, who is next if they do not
acknowledge, or which open alerts the promise covers, and the off
state is shown only when no alert is open, so an open Warning or
Critical can mask that the promise has since lapsed; a named
monitor reads as a reachable responder and an uncovered subject is
invisible inside a watched section.

Owner naming is the third dialect, a holder named for a resource
and the reachability of that holding never stated. A port conflict
honestly names its owner and suggests a free port (`app.js:6967`,
FA at `i18n-fa.js:2841`), conflict rows honestly render port and
owner together (`app.js:7458`, `7491`, `7495`), a certificate
honestly renews by its owner (`app.js:8066`), ownership errors
honestly render as alerts beside receipts (`app.js:10234`), and
observed ports honestly carry an owner key (`mesh.js:1940`). Yet
no surface names a backup, a contact route, a response window, or
the pending conflicts covered by the promise, so a named owner
reads as an answering responder and a changed responder is
indistinguishable from the original one.

Acknowledgement and consent are the fourth dialect, receipt
confirmed for one act and the promise to answer the next never
stated. Active benchmark measurement honestly requires consent
from both endpoints and cleanup honestly must be acknowledged
separately by each (`app.js:1022`, `index.html:3109`, FA at
`i18n-fa.js:3811`). Yet no surface separates acknowledging one
cleanup from accepting an on-call promise, names what pending
items the acknowledgement covered, or states what happens when one
side never acknowledges, so a confirmed receipt reads as a
reachable responder and silence reads as either refusal or
completion depending on the surface.

## 3. The on-call contract

- **On-call must earn its authority.** An on-call promise is
  presented as effective only at a strength that names a real,
  Backend-published identity, subject, responder, backup, scope,
  contact route, response window, acknowledgement deadline,
  escalation chain, unreachable consequence, exclusions, evidence
  gaps, residual risk, and closure rules, and a manager verdict
  records why that variant, rather than an Active label, a Healthy
  label, an empty state, or direct labelling, carries the meaning.
  On-call presentation never creates a responder, contact route,
  response window, escalation deadline, consequence, exclusion, or
  eligibility Backend did not publish, never declares a responder
  reachable from one label, silence, delay, or repeated attempts,
  never extends one account to a neighbouring connection, session,
  cache entry, engine, or record, never substitutes for a heading,
  caption, or empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting an aggregate as a
  current promise, no open alerts as its acknowledgement account,
  silence as acceptance, a loading account as already reachable,
  no record as zero or full coverage, and a subject under a promise
  as healthy are forbidden.
- **One family, named variants, declared semantics.** On-call is
  exactly one of: agent on-call (published promise over a named
  agent, with responder, backup, covered items, and unreachable
  consequences, revoked permanent refusal declared apart); tunnel
  on-call (published promise over a named tunnel or topology link,
  with forwarding, degraded, down, and disabled declared apart);
  credential on-call (published promise over a named credential
  path, with contact route, response window, escalation, and
  unreachable consequences, the secret itself never rendered);
  engine on-call (published promise over a named engine, core, or
  service, with unread-page and not-installed declared apart);
  panel on-call (published promise over the panel's own function,
  expected restart pause declared apart from an unreachable gap);
  record on-call (published promise over a named record or subject,
  with evidence gaps and unreachable consequences); or no on-call,
  declared as such (nobody promises to answer for the subject, in
  words). Each variant states its subject, responder, backup,
  scope, contact route, response window, escalation chain,
  consequence, and closure in the same declaration and is never a
  second badge, count, or refresh button in on-call clothing.
- **On-call, pending acknowledgement, unreachable, unknown,
  loading, failed, empty, and stale are eight facts.** A promise
  current and reachable, a page sent and not yet acknowledged, a
  responder unreachable past the deadline, a question presently
  unanswerable, a read still in flight, a read that ended in error,
  a successful read that found nothing, and an old answer of known
  age are each named in words and never collapsed into one dash,
  zero, pill, dot, toast, or absence. Planned, unplanned, excluded,
  partial, total, open-ended, queued, waiting, remaining, recurred,
  superseded, expired, closed, shared, unreported, and unread are
  distinct further facts, on-call is never dressed as safe or as
  healthy without the published rule, and on-call never masks
  degraded, down, cut, expired, revoked, or not-serving — those
  facts are named beside it, including an alert that was already
  open when the promise moved.
- **One subject, one on-call rule.** The same subject keeps one
  declared responder, backup, scope, contact route, response
  window, escalation chain, consequence, and exclusion rule on
  card, table, chart, list, tooltip, and copied report, or the
  difference is a declared variant with its rule named in words
  where the values are compared. An on-call aggregate beside a
  subject judged not covered, an escalation path beside the subject
  it later bounds never named, an Active label beside its subject,
  and a subject named on one surface and reversed on another are
  forbidden without that declaration; `title` alone is never the
  on-call account.
- **On-call is a Backend fact, and says so.** A subject, responder,
  backup, scope, contact route, response window, and escalation run
  on the exact Backend-published clock, samples, and criteria, never
  on a browser timer, a string comparison of loaded reports, a
  source enum the browser maps to a friendlier word, or an
  unaccepted offer, and the surface names that basis — and what
  backing up, restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to later
  coverage — in words where an on-call label could appear to
  contradict the evidence. Responders, contact routes, response
  windows, scopes, escalation deadlines, consequences, and
  exclusions are Backend facts and are never decided by a browser
  percent, a list length, a chart rescale, or a refresh habit.
- **On-call, loading, and failed are three states.** An unreported
  subject, responder, backup, scope, effective time, covered item,
  escalation, consequence, exclusion, or evidence is named in words
  and never a bare dash, a hidden hint, an empty plan, a responder
  the browser supplies, or a silently swallowed fetch; a failed
  on-call read names the failure, which part of the account still
  stands, and the retry, and never leaves a stale verdict dressed
  as current. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, responder and backup,
  and unreachable consequences reachable, tunnel surface with
  subject, forwarding, degraded, down, and disabled declared apart,
  engine surface with subject, unread-versus-not-installed declared,
  panel surface with expected and measured declared apart, or record
  surface with subject, evidence gap, and unreachable reachable —
  with its keyboard model stated once; the same subject never has a
  current promise on one surface, merely stale on another, and
  absent on a third without a verdict recording why. Acting on an
  on-call state states whether it offers, accepts, refuses, pages,
  escalates, bounds, closes, or deletes, what evidence it re-reads,
  and what stop and rollback do to the account, before the operator
  commits; a destructive refusal or closure confirms with focus on
  Cancel and names the subject it leaves uncovered.
- **On-call is a promise kept in words.** A subject, responder,
  backup, scope, contact route, response window, escalation chain,
  consequence, or exclusion rule is never changed without the old
  and new rules both named in words before the change; a partial
  promise names which subjects moved and which did not, an empty or
  invalid on-call field is uncovered in words, never parsed as no
  subject, full coverage, accepted, or a default, and an
  unreachable, failed, or closed on-call account is a named state,
  never a silent absence. A declared on-call state is part of the
  value: card, table, chart, list, and copied report carry one
  subject under one declared on-call rule, and on-call presentation
  never turns a pending-acknowledgement account into a verdict or a
  pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, responder, backup, scope, contact
  route, response window, escalation chain, consequence, and state;
  agent on-call names its subject and responder, tunnel on-call its
  subject and forwarding-versus-degraded-versus-down-versus-disabled
  apart, credential on-call its subject and former scope apart,
  engine on-call its subject and unread-versus-not-installed apart,
  panel on-call its expected and measured apart, record on-call its
  subject and evidence gap, and a secret beside an on-call-bearing
  surface is never on-call text. On-call is never auto-corrected by
  a decision; forcing an on-call declaration, refusal, or closure is
  a separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** On-call text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and literal
  state colours are closed. On-call, pending acknowledgement,
  unreachable, unknown, loading, failed, empty, stale, warning, and
  critical states are never carried by accent colour, badge, dot,
  ring, glyph, or disabled styling alone; the state reads in words
  and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical on-call values stay one token isolated in
  `<bdi>` under Q4, subject and responder words stay with them, and
  no mirroring reverses subject and scope, giver and receiver,
  responder and backup, before and after, page and acknowledgement,
  Iran and foreign, inside and outside the tunnel, or download and
  upload. Fixed agent order under D4 is never re-sorted by an
  on-call state.
- **On-call keeps its identity and actions.** Each on-call-bearing
  subject or verdict names its subject in words, its responder,
  backup, scope, contact route, response window, escalation chain,
  and consequence are stated beside it and never by colour or glyph
  alone, and any action inside or beside an on-call-bearing surface
  is a real control keeping the 32px fine-pointer and 44px touch
  floors. No on-call option, subject, scope, or rollback path is
  reachable only by hover or `title`.
- **Size and survival are declared.** An on-call-bearing subject
  wraps with its surface without clipping subject, responder,
  backup, scope, contact route, response window, escalation chain,
  consequence, closure, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating on-call surface is a named variant with a
  keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, on-call identity and state survive
  in system colours and words; under reduced-motion, an
  on-call-bearing word still updates in words without moving content
  or implying an account that has not been accepted.

## 4. Proposal gate

Every on-call change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why an Active label, a
Healthy label, an on-call account, an empty state, or direct
labelling cannot carry the meaning as well; the on-call identity,
subject, responder, backup, scope, contact route, response
window, acknowledgement deadline, escalation chain, unreachable
consequence, exclusions, evidence gaps, residual risk, closure,
and coverage semantics as published by Backend, including what
happens on loss, pending, partial promise, refusal, open-ended
exposure, rollback, and re-verification and when the on-call state
takes effect; the variant and its presentation pattern and
on-call/pending-acknowledgement/unreachable/unknown/loading/
failed/empty/stale/closed rule; the surfaces and sections affected;
the on-call and call-site denominator counted on merged `dev`
before the change, script-injected markup included; on-call
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing on-call to
fake a declared account, hide an outcome, overwrite an account
silently, spend a confirmation window silently, declare a value
without its escalation path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned on-call
account stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never moves
a tally.

## 5. On-call proof, every change

Proof is per surface, never per on-call state in isolation, in FA
and EN, light and dark.

- Every on-call state actually takes effect with its declared
  variant and semantics: the declared subject, responder, backup,
  scope, contact route, response window, escalation chain, and
  consequence are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The on-call state is announced with its subject and state;
  subject, responder, backup, pending acknowledgement, unreachable,
  unknown, loading, failed, empty, stale, and current read in words,
  and empty, loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied zero, a
  hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects inside the
  promise, at the scope edge, at the response-window edge, at the
  acknowledgement-deadline edge, at the escalation edge, planned,
  unplanned, excluded, unread, no samples, a responder unreachable,
  acknowledgement never arriving, an alert already open when a
  promise starts or ends, and across a recurrence render the
  declared state, verdict, and label, an on-call claim follows
  exactly the declared rule, a partial promise names every subject's
  outcome, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one subject
  keeps one on-call rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no responder/backup,
  page/acknowledgement, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, responder,
  backup, scope, contact route, response window, escalation chain,
  consequence, closure, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the on-call
  state; removing colour and badge styling loses no information.
- Focus preserves update and re-render; on-call controls are
  reachable by keyboard with effect announced, a destructive on-call
  action or closure confirms with focus on Cancel, and an on-call
  change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, on-call-bearing
  updates still read in words without moving content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never on-call acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared on-call treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections.
   Variant, semantics, effect, and parity change together, never the
   surface now and parity later.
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
  created. Implementation wires the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. On-call
  state and empty text follow the same rule; no on-call or state
  word is baked into markup in one language only, and the existing
  FA rendering of the not-monitored label is reconciled through that
  one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. An on-call promise for a subject inside that
  drawer follows this process, and closing the drawer returns focus
  to the invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No on-call change
  waives either gate; a destructive action beside an on-call-bearing
  surface still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no on-call label calls a surface fresh,
  stale, online, or offline from an invented comparison, and no
  bulk-selection on-call pattern is introduced under D1.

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
on-call score. An on-call change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, responder, backup, scope, contact route, response window,
acknowledgement deadline, escalation chain, unreachable
consequence, exclusions, evidence gaps, residual risk, closure,
and identity in words, C4 on-call state, outcome, consequence, and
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
only pass; family and semantics, subject and scope and identity,
on-call state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries watchdog-alert-route, monitor-label, owner-naming, and
acknowledgement dialects with no declared identity, subject,
responder, backup, scope, contact route, response window,
acknowledgement deadline, escalation chain, unreachable
consequence, exclusions, evidence gaps, or residual risk, an
on-call word that appears zero times while Healthy implies someone
answers, a Telegram route that reads as coverage, an off state
masked by an already-open alert, a named owner with no backup or
route, and an acknowledged cleanup that reads as an accepted
promise, with on-call, loading, and failed collapsed into dashes,
absence, unknown parties, or swallowed reads and no forced-colors
layer, while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ONC1 | Manager verdict adopting this on-call process | Manager, UI/UX |
| ONC2 | One on-call family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ONC3 | Identity, subject, responder, backup, scope, contact route, response window, acknowledgement deadline, escalation chain, unreachable consequence, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| ONC4 | Subject identity, scope, and responder in words beside the on-call-bearing form, never a bare number or badge | Frontend #1, QA |
| ONC5 | On-call, pending-acknowledgement, unreachable, loading, and failed on-call states named | Frontend #2, Backend |
| ONC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ONC7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| ONC8 | On-call labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ONC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ONC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next alert-summary, watchdog, alert-route,
monitor-label, watcher, observer, owner-naming, acknowledgement,
agent-state, tunnel-state, certificate, alerting, fallback,
failover, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, responder, backup, scope, contact route, response
window, escalation chain, consequence, and exclusions apply from
the start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
