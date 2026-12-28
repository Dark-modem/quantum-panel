# Observer process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (observer presentation,
naming, variants, identity/kind/subject/scope/method/cadence/
since/last-observation/next-observation/watched-scope/
consequence/stop-path/residual/refusal presentation, keyboard
and touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs the observer
itself: the published named actor or system that observes a
named subject — with a published identity, kind, subject,
scope, method, cadence, since when, last observation and its
freshness, next expected observation, what is therefore being
watched, what alerts or actions it can fire and on what rule,
what is excluded and why, evidence gaps, the clock and source,
residual risk, and how it stops, lapses, or is replaced. It is
distinct from monitored, the subject's condition of being
observed; from not monitored, the published absence of that
observation; from observation, one act or sample an observer
produces; from a witness, a party that attests after the fact;
from a watchdog or monitor label, a product name that may or
may not name a running observer; from unknown, a question
observation was expected to answer but presently cannot; from
healthy, degraded, down, offline, disabled, revoked, and not
installed, subject states an observer must never imitate; from
loading, failed, empty, and stale reads; from no data, no
samples, and unreported, missing inputs that may or may not
mean an observer is listening; from a dash, zero, blank, or
hidden row, renderings that state no coverage; and from
threshold crossing, spike, alert, last-seen age, loss, jitter,
and flapping, none of which by itself proves a named observer
is running. Observer governs the actor itself: identity, kind,
subject, scope, method, cadence, since, last and next
observation, watched scope, consequence, stop path, exclusions,
evidence gaps, residual risk, refusal, and closure. An Active
or Healthy label was not necessarily a governed observer, no
open alerts was not necessarily an observer running, an open
alert was not necessarily proof the observer is still on, a
described cadence was not a running observer, a named monitor
was not universal coverage, a DOM MutationObserver was not an
operational observer, an observed value was not the observer
that produced it, and silence, delay, repeated attempts, or an
unverified override never prove an observer is running,
continuing, or resumed by themselves; that judgement is
published, never assumed, and an observer is never dressed as
healthy alone, unknown alone, degraded alone, down alone,
offline alone, disabled alone, loading alone, failed alone,
empty alone, stale alone, zero alone, a prediction, recovery,
or a cure. It changes no surface, implements nothing, declares
no observer, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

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
| Observer presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared observer treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Observer identity, identity, kind, subject, scope, method, cadence, since, last and next observation, watched scope, consequence, stop path, exclusions, evidence gaps, residual risk, refusal, closure, and observer eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares an observer state on its own say-so, and no
owner treats another owner's silence as proof observation is
running or has lapsed. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity,
subject, observer, scope, cadence, since, last and next
observation, watched scope, consequence, stop path,
exclusions, residual, refusal, and closure rules; UI/UX states
how observer, not monitored, unknown, loading, failed, empty,
stale, and resumed are presented, named, and reached. Neither
may invent the other's half: observer presentation never
states an observer, cadence, scope, since, consequence, or
stop path Backend did not publish, and no surface presents an
Active label, a Healthy label, an empty result, or a stale
value as a measured observer state in a way another surface
contradicts. A secret beside an observer-bearing surface is
never observer text, and no credential, token, or private
key is ever rendered to prove whose observation is running.

## 2. Observer on merged `dev` today

No observer component ships, and who is observing is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on
merged `dev`, `observer` appears 10 times, `observe` 30,
`observed` 11, `observation` 3, `monitor` 25, `monitored`
twice and both inside `not monitored`, `monitoring` 3,
`watchdog` 63, `unknown` 153, `healthy` 102, `degraded` 63,
`offline` 82, `disabled` 448, `stale` 36, `loading` 108,
`failed` 301, and `no data` 4, while `observing`, `watcher`,
`watching`, `no samples`, `unreported`, and `forced-colors`
appear zero times. Whether a quiet surface means a named
observer is running, a read failed, a subject is disabled, or
nothing was reported is carried by adjacency and a local
label, and no surface names identity, kind, subject, scope,
method, cadence, since, last and next observation, watched
scope, consequence, stop path, exclusions, evidence gaps,
residual risk, refusal, and closure together beside the
subject.

DOM plumbing is the first dialect, the word observer present
in full and no operational observer named. A MutationObserver
honestly retranslates added and changed nodes
(`app.js:1421-1425`), a dir-attribute observer honestly keeps
the language pill in sync (`app.js:1445`, `1461`), a theme
observer honestly mirrors live state (`index.html:4044`,
`4072-4075`), and a ResizeObserver honestly redraws the
metrics chart (`app.js:12583-12585`). Yet none of these is an
actor observing a panel subject, and no surface separates
browser plumbing from an operational observer, so the only
literal observers in the panel watch the document, never an
agent, tunnel, core, or credential.

The watchdog is the second dialect, an observer described and
switched in full and its identity and per-subject coverage
left unstated. A hint honestly says GRE ping and the FRP
service are monitored every minute, with Telegram alerts and
optional auto-restart after consecutive failures
(`app.js:926`, FA at `i18n-fa.js:553`); the status card
honestly reads Active or Disabled with an Enable or Disable
toggle (`app.js:7646-7652`), Online or Offline beside it
(`app.js:7658-7661`), consecutive fails against a threshold
(`app.js:7667`), a last check or Never (`app.js:7669`), an
auto-restart switch (`app.js:7671-7676`), an event log
(`app.js:7807-7822`), and a toggle that honestly toasts
enabled or disabled (`app.js:7830-7835`). Yet no surface names
this observer's identity or kind, whether this subject is
inside its watched scope, when its next check is due or how
old the last one may be before it has lapsed, which of GRE
ping and the FRP service each result belongs to, or what its
stopping would miss, so an enabled watcher reads as a covered
subject and a capability reads as coverage. Those local
renderings are existing presentation, never an observer rule
invented here; identity, method, cadence, and coverage remain
Backend facts.

Monitor labels and the alert summary are the third dialect,
observers named in aggregate and their running state left
implied. FA copy honestly names a Node Health Monitor
(`i18n-fa.js:746`), a Config Monitor (`i18n-fa.js:901`), and a
monitoring-and-traffic section (`i18n-fa.js:3509`), and server
copy honestly says foreign servers are added to monitor
latency and auto-failover (`i18n-fa.js:1824`). Alerts that
cannot load honestly read Unknown rather than Healthy
(`app.js:12370`, `app.js:12386`), monitoring off with no open
alerts honestly reads Not monitored with "Alert monitoring is
off" beside it (`app.js:12379`, `app.js:12386-12387`),
monitoring on with no open alerts honestly reads Healthy with
"No open alerts" (`app.js:12380`, `app.js:12387`), and FA copy
honestly renders the pair in one dictionary
(`i18n-fa.js:4-5`). Yet no surface names which observer is
running, at what cadence, since when, which subjects and
rules it watches, when its last observation ran or the next
is due, or which alerts it will fire, and the off state is
shown only when no alert is open, so an open Warning or
Critical can mask that the observer has since been switched
off; a named monitor reads as universal coverage and an
unwatched subject is invisible inside a watched section.

Observed values and badge counting are the fourth dialect,
the product of observation announced and the observer left
unstated. Observed host ports honestly render beside reserved
ports with the observing process only in a tooltip
(`mesh.js:1947-1956`), last observed IPv4 and IPv6 honestly
render in `<bdi>` or as unknown (`meshtabs.js:66`,
`3051-3055`), `uiObserve` honestly counts unhealthy peers into
a nav badge (`app.js:9357-9364`, called at `2458`), and
unknown is honestly a filterable tunnel state beside healthy,
degraded, down, and disabled (`meshtabs.js:1341`, `3162`).
Yet no surface names who observed the value, by what method,
when, or how fresh it is, whether a healthy, disabled, or
unknown subject is currently observed or simply unreported,
nor the permitted blind interval or the evidence that closes
a lapse, so observer, excluded, unmonitored, and unrecognised
are one transition apart and quiet reads as proof. `title=`
appears 117 times across the checked files.

## 3. The observer contract

- **Observer must earn its authority.** An observer is
  presented as observing only at a strength that names a real,
  Backend-published identity, subject, observer, scope,
  cadence, since, last and next observation, watched scope,
  consequence, stop path, exclusions, evidence gaps, residual
  risk, and closure rules, and a manager verdict records why
  that variant, rather than an Active label, a Healthy label,
  an empty state, or direct labelling, carries the meaning.
  Observer presentation never creates an observer, cadence,
  scope, since, consequence, stop path, exclusion, or
  eligibility Backend did not publish, never declares
  observation running from one label, silence, delay, or
  repeated attempts, never extends one account to a
  neighbouring connection, session, cache entry, engine, or
  record, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a silent
  push or refresh alone. Presenting an aggregate as measured
  observer, no open alerts as its observer account, silence
  as continuing observation, a loading account as already
  observer, no record as zero or full coverage, and a
  an observer's subject as healthy are forbidden.
- **One family, named variants, declared semantics.** Observer
  is exactly one of: agent observer (published named
  actor observing a named agent, with observer, cadence,
  watched scope, and refusal consequences, revoked permanent
  refusal declared apart); tunnel observer (published named
  actor observing a named tunnel or topology link, with
  forwarding, degraded, down, and disabled declared apart);
  credential observer (published named actor
  observing a named credential path, with cadence, stop path, and refusal
  consequences); engine observer (published named
  actor observing a named engine, core, or service, with
  unread-page and not-installed declared apart); panel
  observer (published named actor observing the panel's own
  function, expected restart pause declared apart from
  observation switched off); record observer (published
  named actor observing a named record or subject, with
  evidence gaps and refusal consequences); or no observer,
  declared as such (unobserved, in words). Each variant states
  its subject, observer, scope, cadence, since, last and next
  observation, consequence, stop path, and closure in the same
  declaration and is never a second badge, count, or refresh
  button in observer clothing.
- **Observer, not monitored, unknown, loading, failed, empty,
  and stale are seven facts.** A subject being observed now, a
  subject nobody is observing, a question presently
  unanswerable, a read still in flight, a read that ended in
  error, a successful read that found nothing, and an old
  answer of known age are each named in words and never
  collapsed into one dash, zero, pill, dot, toast, or absence.
  Planned, unplanned, excluded, partial, total, open-ended,
  refused, queued, waiting, remaining, recurred, superseded,
  expired, closed, shared, unreported, and unread are distinct
  further facts, observer is never dressed as safe or as
  healthy without the published rule, and observer never
  masks degraded, down, cut, expired, revoked, or not-serving
  — those facts are named beside it, including an alert that
  was already open when observation started or stopped.
- **One subject, one observer rule.** The same subject keeps
  one declared observer, scope, cadence, since, last and next
  observation, consequence, stop path, and exclusion rule on
  card, table, chart, list, tooltip, and copied report, or the
  difference is a declared variant with its rule named in words
  where the values are compared. An observer aggregate beside a
  subject judged not monitored, a stop path beside the subject
  it later bounds never named, an Active label beside its
  subject, and a subject named on one surface and reversed on
  another are forbidden without that declaration; `title` alone
  is never the observer account.
- **Observer is a Backend fact, and says so.** A subject,
  observer, scope, cadence, since, last and next observation,
  and stop path run on the exact Backend-published clock,
  samples, and criteria, never on a browser timer, a string
  comparison of loaded reports, a source enum the browser maps
  to a friendlier word, or a not-monitored subject, and the
  surface names that basis — and what backing up, restoring,
  rolling back, reconnecting, starting, cancelling, purging, or
  deleting the subject does to later observation — in words
  where an observer label could appear to contradict the
  evidence. Observers, cadences, scopes, blind intervals,
  consequences, stop paths, and exclusions are Backend facts
  and are never decided by a browser percent, a list length, a
  chart rescale, or a refresh habit.
- **Observer, loading, and failed are three states.** An
  unreported subject, observer, scope, cadence, last or next
  observation, consequence, stop path, exclusion, or evidence
  is named in words and never a bare dash, a hidden hint, an
  empty plan, a subject the browser supplies, or a silently
  swallowed fetch; a failed observer read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale verdict dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — agent surface with subject, observer,
  and refusal consequences reachable, tunnel surface with
  subject, forwarding, degraded, down, and disabled declared
  apart, engine surface with subject, unread-versus-not-
  installed declared, panel surface with expected and measured
  declared apart, or record surface with subject, evidence
  gap, and refusal reachable — with its keyboard model stated
  once; the same subject never has an observer on one surface,
  merely stale on another, and absent on a third without a
  verdict recording why. Acting on an observer state states
  whether it declares, refuses, queues, bounds, closes, or
  deletes, what evidence it re-reads, and what stop and
  rollback do to the account, before the operator commits; a
  destructive refusal or closure confirms with focus on Cancel
  and names the subject it keeps out.
- **Observer is a promise kept in words.** A subject,
  observer, scope, cadence, since, last and next observation,
  consequence, stop path, or exclusion rule is never changed
  without the old and new rules both named in words before the
  change; a partial observer state names which subjects are
  observed and which are not, an empty or invalid observer
  field is refused in words, never parsed as no subject, full
  coverage, on, or a default, and a refused, failed, or closed
  observer account is a named state, never a silent absence.
  A declared observer state is part of the value: card, table,
  chart, list, and copied report carry one subject under one
  declared observer rule, and observer presentation never
  turns a not-monitored account into a verdict or a pending
  confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, observer, scope,
  cadence, since, last and next observation, consequence, stop
  path, and state; agent observer names its subject and
  observer, tunnel observer its subject and
  forwarding-versus-degraded-versus-down-versus-disabled apart,
  credential observer its subject and former scope apart,
  engine observer its subject and unread-versus-not-installed
  apart, panel observer its expected and measured apart,
  record observer its subject and evidence gap, and a secret
  beside an observer-bearing surface is never observer text.
  Observer is never auto-corrected by a decision; forcing an
  observer declaration, refusal, or closure is a separate,
  confirmed operator action on the exact subject and account.
- **Type and colour come from tokens only.** Observer text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Observer, no
  observer, unknown, loading, failed, empty, stale, warning,
  and critical states are never carried by accent colour,
  badge, dot, ring, glyph, or disabled styling alone; the
  state reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical observer values stay one token
  isolated in `<bdi>` under Q4, subject and observer words stay
  with them, and no mirroring reverses subject and scope, giver
  and receiver, before and after, start and end, observer and
  subject, Iran and foreign, inside and outside the tunnel, or
  download and upload. Fixed agent order under D4 is never
  re-sorted by an observer state.
- **Observer keeps its identity and actions.** Each
  observer-bearing subject or verdict names its subject in
  words, its observer, scope, cadence, since, last and next
  observation, consequence, and stop path are stated beside it
  and never by colour or glyph alone, and any action inside or
  beside an observer-bearing surface is a real control keeping
  the 32px fine-pointer and 44px touch floors. No observer
  option, subject, scope, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** An observer-bearing
  subject wraps with its surface without clipping subject,
  observer, scope, cadence, since, last and next observation,
  consequence, stop path, closure, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating observer surface is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  observer identity and state survive in system colours and
  words; under reduced-motion, an observer-bearing word still
  updates in words without moving content or implying an
  account that has not been accepted.

## 4. Proposal gate

Every observer change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why an Active
label, a Healthy label, an observer account, an empty state, or
direct labelling cannot carry the meaning as well; the
observer identity, subject, observer, scope, cadence, since,
last and next observation, watched scope, consequence, stop
path, exclusions, evidence gaps, residual risk, refusal,
closure, and coverage semantics as published by Backend,
including what happens on loss, pending, partial observer,
refusal, open-ended exposure, rollback, and re-verification and
when the observer state takes effect; the variant and its
presentation pattern and observer/not-monitored/unknown/
loading/failed/empty/stale/closed/refused rule; the surfaces
and sections affected; the observer and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; observer wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing observer to fake a
declared account, hide an outcome, overwrite an account
silently, spend a confirmation window silently, declare a value
without its stop path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned
observer account stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Observer proof, every change

Proof is per surface, never per observer state in isolation,
in FA and EN, light and dark.

- Every observer state actually takes effect with its declared
  variant and semantics: the declared subject, observer, scope,
  cadence, since, last and next observation, consequence, and
  stop path are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The observer state is announced with its subject and state;
  subject, observer, observer, not monitored, unknown,
  loading, failed, empty, stale, and resumed read in words, and
  empty, loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied zero, a
  hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects
  observer, at the scope edge, at the since edge, at the
  cadence edge, at the blind-interval edge, planned, unplanned,
  excluded, unread, no samples, monitoring switched off with an
  alert already open, and across a recurrence render the
  declared state, verdict, and label, an observer claim follows
  exactly the declared rule, a partial observer state names
  every subject's outcome, confirmation expiry rolls back in
  words, a failed read names which part of the account still
  stands, and one subject keeps one observer rule wherever it
  is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  observer/subject, start/end, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, observer,
  scope, cadence, since, last and next observation,
  consequence, stop path, closure, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  observer state; removing colour and badge styling loses no
  information.
- Focus preserves update and re-render; observer controls are
  reachable by keyboard with effect announced, a destructive
  observer action or closure confirms with focus on Cancel,
  and an observer change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  observer-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never observer acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared observer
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

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single baseline for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the same
  62 keys, adds `tuNoVitals` with the approved #200 text, and
  removes the 29 dead keys only after proof of no consumption,
  with tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Observer state and empty text
  follow the same rule; no observer or state word is baked
  into markup in one language only, and the existing FA
  rendering of the not-monitored label is reconciled through
  that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An observer for a subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No observer change waives either gate; a
  destructive action beside an observer-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no observer label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection observer pattern
  is introduced under D1.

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
one observer score. An observer change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, observer, scope, cadence, since, last and
next observation, watched scope, consequence, stop path,
exclusions, evidence gaps, residual risk, refusal, closure,
and identity in words, C4 observer state, outcome,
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
the only pass; family and semantics, subject and scope and
identity, observer state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries DOM-plumbing, watchdog, monitor-label, and
observed-value dialects with no declared identity,
subject, observer, scope, cadence, since, last and next
observation, watched scope, consequence, stop path,
exclusions, evidence gaps, or residual risk, a positive
observer identity that never appears while Healthy implies one, an
off state masked by an already-open alert, a dash for unknown
counters beside a word-only tunnel badge, and unreported
counterparts rendered as the same quiet as a covered subject,
with observer, loading, and failed collapsed into dashes,
absence, unknown parties, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| OBV1 | Manager verdict adopting this observer process | Manager, UI/UX |
| OBV2 | One observer family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| OBV3 | Identity, subject, observer, scope, cadence, since, last and next observation, watched scope, consequence, stop path, exclusions, evidence gaps, residual risk, refusal, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| OBV4 | Subject identity, scope, and observer in words beside the observer-bearing form, never a bare number or badge | Frontend #1, QA |
| OBV5 | Observer, loading, and failed observer states named | Frontend #2, Backend |
| OBV6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| OBV7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| OBV8 | Observer labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| OBV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| OBV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next alert-summary, watchdog,
monitor-label, observer, agent-state, tunnel-state, certificate,
alerting, fallback, failover, repair, restore, rollback,
backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject,
observer, scope, cadence, since, last and next observation,
consequence, stop path, and exclusions apply from the start.
It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
