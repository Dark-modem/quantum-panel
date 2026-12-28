# Backup responder process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (backup-responder presentation,
naming, variants, identity/subject/primary-responder/
backup-responder/activation-trigger/scope/contact-route/
response-window/acknowledgement-deadline/escalation-chain/
unreachable-consequence/exclusions/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs the
backup responder itself: the published, governed second named
responder for a named subject, distinct from the primary responder
and activated only under a named trigger — for example the primary
responder not acknowledging within a named deadline, refusing, or
being declared unreachable under a named rule — who can then be
reached by a named contact route and must acknowledge within a
named response window, with the next named escalation step if they
do not. It carries a published identity, subject, primary
responder, backup responder, activation trigger, scope, contact
route, response window, acknowledgement deadline, escalation chain
and its deadlines, unreachable consequence, quiet-period or
exclusion rules, pending items and open alerts covered, state
snapshot and its freshness, what happens on refusal or no answer
from either responder, what is excluded and why, evidence gaps, the
clock and source, residual risk, and how the backup coverage
closes, is reversed, or is superseded. It is distinct from the
primary on-call responder, the first named holder rather than the
second; from a data backup, a stored copy of configuration or state
rather than a person or service that answers; from a standby
server, a traffic member that takes load only when no other server
can rather than a responder who acknowledges; from fallback or
failover, a system switching path or provider without a named
responder accepting; from a secondary button or secondary value,
presentation rank rather than a second responder; from escalation,
passing a matter upward once it exists rather than the named second
responder promised before it does; from a shift, a duty period
between a named start and end; from handover, the transfer at a
boundary rather than the second responder's standing promise; from
a watcher, the actor assigned to keep watch; from an observer, an
actor that merely observes without a duty to act; from monitored
and not monitored, the subject's condition of being watched or the
published absence of that watch; from a successor or predecessor, a
party named before or after rather than the current backup; from
delegation, granting authority while the grantor remains
accountable; from assignment, naming a holder without reachability
or an activation trigger; from acknowledgement, one party
confirming receipt of one item rather than promising to answer when
activated; from consent, permission given by a party to an act;
from unknown, a question the backup coverage was expected to answer
but presently cannot; from healthy, degraded, down, offline,
disabled, revoked, and not installed, subject states a backup
responder must never imitate; from loading, failed, empty, and
stale reads; from no data, no samples, and unreported, missing
inputs that may or may not mean either responder is listening; from
a dash, zero, blank, or hidden row, renderings that state no
responder; and from threshold crossing, spike, alert, last-seen
age, loss, jitter, and flapping, none of which by itself proves the
primary responder failed to acknowledge, the backup responder was
activated, or either responder can be reached in time.
Backup-responder coverage governs the second promise itself:
identity, subject, primary responder, backup responder, activation
trigger, scope, contact route, response window, acknowledgement
deadline, escalation chain, unreachable consequence, exclusions,
evidence gaps, residual risk, and closure. An encrypted data backup
was not a backup responder, a Standby traffic badge was not a
second answering responder, an automatic failover policy was not a
named backup accepting, a Telegram alert route was not activation,
a name beside a subject was not necessarily a governed backup, an
Active or Healthy label was not necessarily a reachable backup, no
open alerts was not necessarily coverage, an open alert was not
necessarily proof the backup was paged, a described rota was not a
promise that took effect, a delegated handler was not a delegated
duty, an acknowledged cleanup was not an accepted backup promise,
and silence, delay, repeated attempts, or an unverified override
never prove the backup responder is current, activated, reachable,
or accepted by themselves; that judgement is published, never
assumed, and a backup responder is never dressed as healthy alone,
unknown alone, degraded alone, down alone, offline alone, disabled
alone, loading alone, failed alone, empty alone, stale alone, zero
alone, a prediction, recovery, or a cure. It changes no surface,
implements nothing, declares no backup responder, and claims no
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
| Backup-responder presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared backup-responder treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backup-responder identity, subject, primary responder, backup responder, activation trigger, scope, contact route, response window, acknowledgement deadline, escalation chain, unreachable consequence, exclusions, evidence gaps, residual risk, closure, and backup-responder eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a backup-responder state on its own say-so, and no owner
treats another owner's silence as proof a primary responder is reachable
or unreachable. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task explicitly
expands scope. Backend publishes the identity, subject, primary responder, backup responder, activation trigger,
backup, scope, contact route, response window, acknowledgement
deadline, escalation chain, unreachable consequence, exclusions,
evidence gaps, residual, and closure rules; UI/UX states how
standing by, activated, pending acknowledgement, unreachable, unknown, loading,
failed, empty, stale, and closed are presented, named, and
reached. Neither may invent the other's half: backup-responder presentation
never states a primary responder, contact route, response window, or
escalation deadline Backend did not publish, and no surface
presents an Active label, a Healthy label, an empty result, or a
stale value as a reachable responder in a way another surface
contradicts. A secret beside a backup-responder-bearing surface is never
backup-responder text, and no credential, token, private key, or private
contact detail is ever rendered to prove who answers.

## 2. Backup responder on merged `dev` today

No backup-responder component ships, and who answers second for a
subject is rebuilt surface by surface from competing dialects.
Across the panel script, markup, and style files checked on merged
`dev`, `backup responder`, `responder`, `on-call`, `oncall`,
`escalat`, and `forced-colors` appear zero times, while `backup`
appears 139 times, `secondary` 195, `standby` 19, `fallback` 34,
`failover` 77, `acknowledg` 3, `watchdog` 63, `observer` 10,
`monitor` 25, and `owner` 38. The near words that do appear mean
something else: `backup` is encrypted data or a standby traffic
member, `secondary` is overwhelmingly button rank, and `fallback`
and `failover` are system path switching, never a second named
responder accepting under a trigger. Whether a quiet surface means
the primary responder acknowledged, the backup responder was never
activated, both are unreachable, a read failed, or nothing was
reported is carried by adjacency and a local label, and no surface
names identity, subject, primary responder, backup responder,
activation trigger, scope, contact route, response window,
acknowledgement deadline, escalation chain, unreachable
consequence, exclusions, evidence gaps, residual risk, and closure
together beside the subject.

Encrypted data backup is the first dialect, a stored copy named in
full and the second answering responder left unstated. Copy
honestly names Encrypted Backups, a full backup of FRP tomls, panel
settings, peers registry, and systemd units encrypted with OpenSSL
AES-256-CBC keyed from the panel password, Create Backup Now, and a
Backup Schedule (`app.js:944-948`), and the surface honestly offers
Create Backup Now and a Backup Schedule with Disabled and interval
modes (`index.html:2889-2900`). Yet no surface names a primary
responder, a backup responder, an activation trigger, a contact
route a human answers on, a response window, or what happens when
the primary responder does not acknowledge, so a scheduled data
copy reads as second-person coverage and the word backup carries a
promise it never made. Those local renderings are existing
presentation, never a backup-responder rule invented here; primary
responder, backup responder, trigger, route, and deadline remain
Backend facts.

Standby cluster members are the second dialect, a second traffic
holder named in full and its acknowledgement duty left unstated. A
member honestly carries a Standby badge (`app.js:11102`), the pool
editor honestly offers a Standby checkbox (`app.js:11251`), the
graph honestly classes a backup member standby and labels it
Standby beside Down, Draining, share, and idle (`app.js:11689-11692`),
member rows honestly repeat the Standby badge (`app.js:11792`), and
the member form honestly states "Standby: traffic only when no
other server can take it" beside Drain (`app.js:11901-11902`). Yet
no surface names who is paged when the primary responder is silent,
on which route, within what window, who is next if the backup
responder also does not acknowledge, or which open alerts the
second promise covers, so a standby server reads as a backup
responder and an uncovered subject is invisible inside a pool that
still has traffic capacity.

Automatic failover and fallback are the third dialect, a system
switch described in full and the accepting responder left implied.
Copy honestly names Automatic Failover, strictly OFF by default so
the tunnel never switches automatically, its enable toggle, packet
loss trigger threshold, and Save Failover Policy
(`app.js:957-961`), while `fallback` in code is a compatibility or
legacy path, never a named party accepting. Yet no surface
separates a tunnel switching provider from a backup responder
acknowledging a subject, names the trigger that pages the backup
rather than switching traffic, or states what happens when the
switch succeeds and nobody has accepted the incident, so an
automatic path change reads as human coverage and a manual policy
reads as nobody answering even when a backup responder exists.

Watchdog alerts, monitor labels, owner naming, and acknowledgement
are the fourth dialect, attention demanded and receipt confirmed
for one act while the second promise is never stated. A hint
honestly says GRE ping and the FRP service are monitored every
minute, with Telegram alerts and optional auto-restart after
consecutive failures (`app.js:926`, FA at `i18n-fa.js:553`);
alerts that cannot load honestly read Unknown rather than Healthy,
monitoring off with no open alerts honestly reads Not monitored,
and monitoring on with no open alerts honestly reads Healthy
(`app.js:12379-12387`, FA pair at `i18n-fa.js:4-5`); a port
conflict honestly names its owner (`app.js:7458`, `7491`); and
active benchmark measurement honestly requires consent from both
endpoints with cleanup acknowledged separately by each
(`app.js:1022`, `index.html:3109`, FA at `i18n-fa.js:3811`). Yet no
surface names the backup responder behind the primary, the trigger
that activates them, the route and window for their
acknowledgement, or the consequence when neither answers, and the
off state is shown only when no alert is open, so an open Warning
or Critical can mask that second coverage has since lapsed; a
Telegram route reads as activation, a named owner reads as the
backup, and a confirmed cleanup reads as an accepted second
promise.

## 3. The backup responder contract

- **Backup responder must earn its authority.** A backup-responder promise is
  presented as effective only at a strength that names a real,
  Backend-published identity, subject, primary responder, backup responder, activation trigger, scope,
  contact route, response window, acknowledgement deadline,
  escalation chain, unreachable consequence, exclusions, evidence
  gaps, residual risk, and closure rules, and a manager verdict
  records why that variant, rather than an Active label, a Healthy
  label, an empty state, or direct labelling, carries the meaning.
  Backup-responder presentation never creates a primary responder, contact route,
  response window, escalation deadline, consequence, exclusion, or
  eligibility Backend did not publish, never declares a primary responder
  reachable from one label, silence, delay, or repeated attempts,
  never extends one account to a neighbouring connection, session,
  cache entry, engine, or record, never substitutes for a heading,
  caption, or empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting an aggregate as a
  current promise, no open alerts as its acknowledgement account,
  silence as acceptance, a loading account as already reachable,
  no record as zero or full coverage, and a subject under a promise
  as healthy are forbidden.
- **One family, named variants, declared semantics.** Backup-responder coverage is
  exactly one of: agent backup responder (published promise over a named
  agent, with primary responder, backup responder, covered items, and unreachable
  consequences, revoked permanent refusal declared apart); tunnel
  backup responder (published promise over a named tunnel or topology link,
  with forwarding, degraded, down, and disabled declared apart);
  credential backup responder (published promise over a named credential
  path, with contact route, response window, escalation, and
  unreachable consequences, the secret itself never rendered);
  engine backup responder (published promise over a named engine, core, or
  service, with unread-page and not-installed declared apart);
  panel backup responder (published promise over the panel's own function,
  expected restart pause declared apart from an unreachable gap);
  record backup responder (published promise over a named record or subject,
  with evidence gaps and unreachable consequences); or no backup responder,
  declared as such (nobody promises to answer for the subject, in
  words). Each variant states its subject, primary responder, backup responder,
  scope, contact route, response window, escalation chain,
  consequence, and closure in the same declaration and is never a
  second badge, count, or refresh button in backup-responder clothing.
- **Standing by, activated, pending acknowledgement, unreachable,
  unknown, loading, failed, empty, and stale are nine facts.** A
  backup responder promised but not yet activated, a backup
  responder activated under the named trigger, a page sent and not
  yet acknowledged, either responder unreachable past the deadline, a question presently
  unanswerable, a read still in flight, a read that ended in error,
  a successful read that found nothing, and an old answer of known
  age are each named in words and never collapsed into one dash,
  zero, pill, dot, toast, or absence. Planned, unplanned, excluded,
  partial, total, open-ended, queued, waiting, remaining, recurred,
  superseded, expired, closed, shared, unreported, and unread are
  distinct further facts, backup-responder coverage is never dressed as safe or as
  healthy without the published rule, and backup responder never masks
  degraded, down, cut, expired, revoked, or not-serving — those
  facts are named beside it, including an alert that was already
  open when the promise moved.
- **One subject, one backup-responder rule.** The same subject keeps one
  declared primary responder, backup responder, activation trigger, scope, contact route, response
  window, escalation chain, consequence, and exclusion rule on
  card, table, chart, list, tooltip, and copied report, or the
  difference is a declared variant with its rule named in words
  where the values are compared. A backup-responder aggregate beside a
  subject judged not covered, an escalation path beside the subject
  it later bounds never named, an Active label beside its subject,
  and a subject named on one surface and reversed on another are
  forbidden without that declaration; `title` alone is never the
  backup-responder account.
- **Backup-responder coverage is a Backend fact, and says so.** A subject, primary responder, backup responder, activation trigger,
  scope, contact route, response window, and escalation run
  on the exact Backend-published clock, samples, and criteria, never
  on a browser timer, a string comparison of loaded reports, a
  source enum the browser maps to a friendlier word, or an
  unaccepted offer, and the surface names that basis — and what
  backing up, restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to later
  coverage — in words where a backup-responder label could appear to
  contradict the evidence. Responders, contact routes, response
  windows, scopes, escalation deadlines, consequences, and
  exclusions are Backend facts and are never decided by a browser
  percent, a list length, a chart rescale, or a refresh habit.
- **Backup responder, loading, and failed are three states.** An unreported
  subject, primary responder, backup responder, activation trigger, scope, effective time, covered item,
  escalation, consequence, exclusion, or evidence is named in words
  and never a bare dash, a hidden hint, an empty plan, a primary responder
  the browser supplies, or a silently swallowed fetch; a failed
  backup-responder read names the failure, which part of the account still
  stands, and the retry, and never leaves a stale verdict dressed
  as current. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, primary responder, backup responder, and activation trigger,
  and unreachable consequences reachable, tunnel surface with
  subject, forwarding, degraded, down, and disabled declared apart,
  engine surface with subject, unread-versus-not-installed declared,
  panel surface with expected and measured declared apart, or record
  surface with subject, evidence gap, and unreachable reachable —
  with its keyboard model stated once; the same subject never has a
  current promise on one surface, merely stale on another, and
  absent on a third without a verdict recording why. Acting on an
  backup-responder state states whether it offers, accepts, refuses, pages,
  escalates, bounds, closes, or deletes, what evidence it re-reads,
  and what stop and rollback do to the account, before the operator
  commits; a destructive refusal or closure confirms with focus on
  Cancel and names the subject it leaves uncovered.
- **Backup-responder coverage is a promise kept in words.** A subject, primary responder, backup responder, activation trigger,
  scope, contact route, response window, escalation chain,
  consequence, or exclusion rule is never changed without the old
  and new rules both named in words before the change; a partial
  promise names which subjects moved and which did not, an empty or
  invalid backup-responder field is uncovered in words, never parsed as no
  subject, full coverage, accepted, or a default, and an
  unreachable, failed, or closed backup-responder account is a named state,
  never a silent absence. A declared backup-responder state is part of the
  value: card, table, chart, list, and copied report carry one
  subject under one declared backup-responder rule, and backup-responder presentation
  never turns a pending-acknowledgement account into a verdict or a
  pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, primary responder, backup responder, activation trigger, scope, contact
  route, response window, escalation chain, consequence, and state;
  agent backup responder names its subject, primary responder, and backup responder, tunnel backup responder its
  subject and forwarding-versus-degraded-versus-down-versus-disabled
  apart, credential backup responder its subject and former scope apart,
  engine backup responder its subject and unread-versus-not-installed apart,
  panel backup responder its expected and measured apart, record backup responder its
  subject and evidence gap, and a secret beside a backup-responder-bearing
  surface is never backup-responder text. Backup-responder coverage is never auto-corrected by
  a decision; forcing a backup-responder declaration, refusal, or closure is
  a separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Backup responder text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and literal
  state colours are closed. Standing by, activated, pending acknowledgement, unreachable,
  unknown, loading, failed, empty, stale, warning, and
  critical states are never carried by accent colour, badge, dot,
  ring, glyph, or disabled styling alone; the state reads in words
  and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical backup-responder values stay one token isolated in
  `<bdi>` under Q4, subject and responder words stay with them, and
  no mirroring reverses subject and scope, giver and receiver,
  primary responder and backup responder, before and after, page and acknowledgement,
  Iran and foreign, inside and outside the tunnel, or download and
  upload. Fixed agent order under D4 is never re-sorted by an
  backup-responder state.
- **Backup responder keeps its identity and actions.** Each backup-responder-bearing
  subject or verdict names its subject in words, its responder,
  backup, scope, contact route, response window, escalation chain,
  and consequence are stated beside it and never by colour or glyph
  alone, and any action inside or beside a backup-responder-bearing surface
  is a real control keeping the 32px fine-pointer and 44px touch
  floors. No backup-responder option, subject, scope, or rollback path is
  reachable only by hover or `title`.
- **Size and survival are declared.** A backup-responder-bearing subject
  wraps with its surface without clipping subject, primary responder, backup responder, activation trigger,
  scope, contact route, response window, escalation chain,
  consequence, closure, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating backup responder surface is a named variant with a
  keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, backup-responder identity and state survive
  in system colours and words; under reduced-motion, an
  backup-responder-bearing word still updates in words without moving content
  or implying an account that has not been accepted.

## 4. Proposal gate

Every backup-responder change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why an Active label, a
Healthy label, a backup-responder account, an empty state, or direct
labelling cannot carry the meaning as well; the backup-responder identity,
subject, primary responder, backup responder, activation trigger, scope, contact route, response
window, acknowledgement deadline, escalation chain, unreachable
consequence, exclusions, evidence gaps, residual risk, closure,
and coverage semantics as published by Backend, including what
happens on loss, pending, partial promise, refusal, open-ended
exposure, rollback, and re-verification and when the backup-responder state
takes effect; the variant and its presentation pattern and
standing-by/activated/pending-acknowledgement/unreachable/unknown/loading/
failed/empty/stale/closed rule; the surfaces and sections affected;
the backup-responder and call-site denominator counted on merged `dev`
before the change, script-injected markup included; backup-responder
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing a backup responder to
fake a declared account, hide an outcome, overwrite an account
silently, spend a confirmation window silently, declare a value
without its escalation path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned backup-responder
account stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never moves
a tally.

## 5. Backup-responder proof, every change

Proof is per surface, never per backup-responder state in isolation, in FA
and EN, light and dark.

- Every backup-responder state actually takes effect with its declared
  variant and semantics: the declared subject, primary responder, backup responder, activation trigger,
  scope, contact route, response window, escalation chain, and
  consequence are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The backup-responder state is announced with its subject and state;
  subject, primary responder, backup responder, standing by, activated, pending acknowledgement, unreachable,
  unknown, loading, failed, empty, stale, and current read in words,
  and empty, loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied zero, a
  hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects inside the
  promise, at the scope edge, at the response-window edge, at the
  acknowledgement-deadline edge, at the escalation edge, planned,
  unplanned, excluded, unread, no samples, a primary responder unreachable,
  acknowledgement never arriving, an alert already open when a
  promise starts or ends, and across a recurrence render the
  declared state, verdict, and label, a backup-responder claim follows
  exactly the declared rule, a partial promise names every subject's
  outcome, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one subject
  keeps one backup-responder rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no primary responder/backup responder,
  page/acknowledgement, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, primary responder, backup responder, activation trigger,
  scope, contact route, response window, escalation chain,
  consequence, closure, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the backup-responder
  state; removing colour and badge styling loses no information.
- Focus preserves update and re-render; backup-responder controls are
  reachable by keyboard with effect announced, a destructive backup-responder
  action or closure confirms with focus on Cancel, and a backup-responder
  change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, backup-responder-bearing
  updates still read in words without moving content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never backup-responder acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared backup-responder treatment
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
  acceptance; QA verifies. Zero of 62 keys are wired today. Backup-responder
  state and empty text follow the same rule; no backup-responder or state
  word is baked into markup in one language only, and the existing
  FA rendering of the not-monitored label is reconciled through that
  one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A backup-responder promise for a subject inside that
  drawer follows this process, and closing the drawer returns focus
  to the invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No backup-responder change
  waives either gate; a destructive action beside a backup-responder-bearing
  surface still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no backup-responder label calls a surface fresh,
  stale, online, or offline from an invented comparison, and no
  bulk-selection backup-responder pattern is introduced under D1.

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
backup-responder score. A backup-responder change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, primary responder, backup responder, activation trigger, scope, contact route, response window,
acknowledgement deadline, escalation chain, unreachable
consequence, exclusions, evidence gaps, residual risk, closure,
and identity in words, C4 backup-responder state, outcome, consequence, and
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
backup-responder state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries encrypted-data-backup, standby-traffic-member,
automatic-failover/fallback, and watchdog-alert/monitor-label/
owner-naming/acknowledgement dialects with no declared identity, subject,
primary responder, backup responder, activation trigger, scope, contact route, response window,
acknowledgement deadline, escalation chain, unreachable
consequence, exclusions, evidence gaps, or residual risk, a
backup-responder word that appears zero times while backup means
data or standby traffic, a scheduled copy that reads as second
coverage, a Standby badge with no acknowledgement duty, a failover
switch with no accepting responder, a Telegram route that reads as
activation, an off state masked by an already-open alert, and an
acknowledged cleanup that reads as an accepted second promise, with
standing-by, activated, loading, and failed collapsed into dashes,
absence, unknown parties, or swallowed reads and no forced-colors
layer, while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| BKR1 | Manager verdict adopting this backup-responder process | Manager, UI/UX |
| BKR2 | One backup-responder family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| BKR3 | Identity, subject, primary responder, backup responder, activation trigger, scope, contact route, response window, acknowledgement deadline, escalation chain, unreachable consequence, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| BKR4 | Subject identity, scope, primary responder, and backup responder in words beside the backup-responder-bearing form, never a bare number or badge | Frontend #1, QA |
| BKR5 | Standing-by, activated, pending-acknowledgement, unreachable, loading, and failed backup-responder states named | Frontend #2, Backend |
| BKR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| BKR7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| BKR8 | Backup-responder labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| BKR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| BKR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next on-call, shift, handover, alert-summary, watchdog,
alert-route, monitor-label, watcher, observer, owner-naming,
acknowledgement, standby, data-backup,
agent-state, tunnel-state, certificate, alerting, fallback,
failover, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, primary responder, backup responder, activation trigger, scope, contact route, response
window, escalation chain, consequence, and exclusions apply from
the start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
