# Unknown state process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (unknown-state presentation,
naming, variants, identity/subject/question/reason/evidence/
freshness/scope/residual/refusal presentation, keyboard and
touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs the unknown
state itself: the published condition in which a named question
about a named subject cannot presently be answered from named
evidence — with a published identity, subject, question,
reason it is unanswered, scope, evidence sought, last known
value and its freshness where one exists, start, duration,
what would resolve it, what is excluded and why, evidence
gaps, the clock and source, and residual risk. It is distinct
from healthy, degraded, down, offline, disabled, revoked, and
not installed, answered states that unknown must never imitate;
from loading, a read still in flight that may yet answer; from
failed, a read that ended in error; from empty, a successful
read that found nothing; from not monitored, a deliberate
absence of observation; from stale, an old answer whose age is
known; from no data and no samples, missing inputs that are
only some reasons a question is unanswered; from unreported,
a subject that sent nothing; from a dash, zero, blank, or
hidden row, renderings that state no reason; from prediction
and forecast, likelihood without this subject's observed
answer; and from threshold crossing, spike, alert, last-seen
age, loss, jitter, and flapping, none of which by itself
answers or unanswers the named question. Unknown governs the
unanswered question itself: the identity, subject, question,
reason, scope, evidence, freshness, duration, resolution
path, exclusions, residual risk, refusal, and closure. An
Unknown badge was not necessarily a governed unknown state, a
dash was not necessarily unknown rather than zero, an empty
result was not necessarily unanswered, no open alerts was not
necessarily known, a stale value was not a current answer, an
online label was not an answered health question, and silence,
delay, repeated attempts, or an unverified override never
prove the answer, its continuation, or its closure by
themselves; that judgement is published, never assumed, and
unknown is never dressed as healthy alone, degraded alone,
down alone, offline alone, disabled alone, loading alone,
failed alone, empty alone, not-monitored alone, stale alone,
zero alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no unknown state, and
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
| Unknown-state presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared unknown-state treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Unknown identity, subject, question, reason, scope, evidence, freshness, duration, resolution path, exclusions, evidence gaps, residual risk, refusal, closure, and unknown eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares an unknown state on its own say-so, and no
owner treats another owner's silence as proof of an answer or
of its absence. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity,
subject, question, reason, scope, evidence, freshness,
duration, resolution path, exclusions, residual, refusal, and
closure rules; UI/UX states how known, unknown, loading,
failed, empty, not-monitored, stale, and resolved are
presented, named, and reached. Neither may invent the other's
half: unknown-state presentation never states a question,
reason, evidence rule, freshness limit, duration, resolution
path, exclusion, or unknown state Backend did not publish,
and no surface presents an Unknown badge, a dash, an empty
result, or a stale value as a measured unknown state in a way
another surface contradicts. A secret beside an
unknown-bearing surface is never unknown text, and no
credential, token, or private key is ever rendered to prove
whose unknown state it is.

## 2. Unknown state on merged `dev` today

No unknown-state component ships, and the unanswered question
is rebuilt surface by surface from competing dialects. Across
the twenty-one panel script, markup, and style files checked
on merged `dev`, `unknown` appears 153 times, `not monitored`
twice, `no data` 4 times, `stale` 36, `loading` 108,
`failed` 301, `healthy` 102, and `degraded` 63, while
`no samples`, `unreported`, and `forced-colors` appear zero
times. Whether a word means an unanswered metric, an unread
page, an unloaded alert list, a missing certificate, or an
unrecognised enum is carried by adjacency and a local label,
and no surface names identity, subject, question, reason,
scope, evidence, freshness, duration, resolution path,
exclusions, evidence gaps, residual risk, refusal, and
closure together beside the subject.

Dashboard absence is the first dialect, the unanswered value
named in full and the reason left local. A null rate honestly
reads Unknown rather than zero (`app.js:3277`), a missing
connection count honestly reads Unknown (`app.js:3285`,
`app.js:3288`), an unknown byte value honestly reads Unknown
(`app.js:8611`), and unknown topology traffic honestly stays
unknown rather than an empty placeholder row (`app.js:8615-
8616`, `app.js:8631`). Yet no surface names which question is
unanswered, why the evidence is missing, how old the last
answer is, or what would resolve it, so unreported, unread,
stale-only, and never-measured are one word apart and a label
reads as the account. Those local renderings are existing
presentation, never an unknown threshold invented here;
reasons and resolution rules remain Backend facts.

Diagnostic verdicts are the second dialect, unknown judged in
full and the missing evidence left aggregate. An unset rating
honestly reads Unknown (`app.js:8289`), a missing MTU result
honestly badges Unknown (`app.js:8388`), an UNKNOWN verdict
honestly badges UNKNOWN apart from HEALTHY (`app.js:8479`),
and a fix is honestly offered only for a verdict that is
neither HEALTHY nor UNKNOWN (`app.js:8492`). Yet no surface
names which criterion could not be judged, which evidence was
sought, how fresh the attempt is, or what re-check resolves
it, so untested, untestable, and failed-to-read are one badge
apart and a verdict reads as proof.

Unread pages and absent fields are the third dialect, unknown
counted in full and the unanswered subject left aggregate. A
core state honestly stays unknown when its page was not read,
explicitly not "not installed" (`app.js:12736-12737`,
`app.js:12791`), unknown cores are honestly counted and named
beside installed ones (`app.js:12872-12893`, `app.js:12921`,
`app.js:12933-12935`), filters honestly exclude unknown from
both updated and not-installed (`app.js:13011`,
`app.js:13013`), and a three-state field honestly keeps null
as unknown because the field has not landed yet
(`app.js:13161`). Yet no surface names why each page was
unread, which question each absent field leaves open, how
long it has been open, or what read resolves it, so unread,
unlanded, and unreported are one count apart.

Agent, tunnel, certificate, and alert absence are the fourth
dialect, the unknown target announced and the account left
unstated. A missing agent state honestly falls back to
unknown (`meshtabs.js:412`, `meshtabs.js:957`,
`meshtabs.js:1620`), unknown is honestly a filterable tunnel
state beside healthy, degraded, down, and disabled
(`meshtabs.js:1341`, `meshtabs.js:3162`), a tunnel badge
honestly always reads a word, never a bare dash
(`meshtabs.js:3224-3225`), an unknown certificate honestly
reads as no certificate (`mesh.js:33`, `mesh.js:641`), an
unknown mesh state honestly reads not-applicable (`mesh.js:
446`), unknown counters honestly add a dash (`meshtabs.js:
420`), and the alert summary honestly distinguishes Unknown
when alerts cannot load and Not monitored when monitoring is
off from Healthy with no open alerts (`app.js:12386`). Yet no
surface names the reason each question is unanswered, the
last known answer and its age, the permitted staleness, or
the evidence that closes the interval, so absent, unread,
unmonitored, and unrecognised are one transition apart and an
absence reads as proof. FA copy honestly renders the state
with more than one word in separate dictionaries
(`i18n-fa.js:859`, `i18n-fa.js:1907`, `i18n-fa.js:2079`,
`i18n-fa.js:3176`, `meshtabs.js:67`, `meshtabs.js:212`).
`title=` appears 117 times across the checked files.

## 3. The unknown-state contract

- **Unknown must earn its authority.** A subject is presented
  as unknown only at a strength that names a real,
  Backend-published identity, subject, question, reason,
  scope, evidence sought, freshness, duration, resolution
  path, exclusions, evidence gaps, residual risk, and closure
  rules, and a manager verdict records why that variant,
  rather than an Unknown badge, a dash, an empty state, or
  direct labelling, carries the meaning. Unknown-state
  presentation never creates a question, reason, evidence
  rule, freshness limit, duration, resolution path,
  exclusion, or unknown eligibility Backend did not publish,
  never declares unknown from one badge, silence, delay, or
  repeated attempts, never extends one account to a
  neighbouring connection, session, cache entry, engine, or
  record, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a silent
  push or refresh alone. Presenting an aggregate as measured
  unknown, no open alerts as its answered account, silence as
  an answer, a loading account as already unknown, no record
  as zero or full knowledge, and an unknown subject as nobody
  are forbidden.
- **One family, named variants, declared semantics.** Unknown
  state is exactly one of: agent unknown (published
  unanswered question for a named agent, with reason,
  evidence sought, and refusal consequences, revoked permanent
  refusal declared apart); tunnel unknown (published
  unanswered question for a named tunnel or topology link,
  with forwarding, degraded, down, and disabled declared
  apart); credential unknown (published unanswered question
  for a named credential path, with reason, resolution path,
  and refusal consequences); engine unknown (published
  unanswered question for a named engine, core, or service,
  with unread-page and not-installed declared apart); panel
  unknown (published unanswered question about the panel's
  own function, expected restart pause declared apart from an
  unanswered read); record unknown (published unanswered
  question for a named record or subject, with evidence gaps
  and refusal consequences); or not unknown, declared as such
  (known, in words). Each variant states its subject,
  question, reason, scope, evidence, freshness, duration,
  resolution path, and closure in the same declaration and is
  never a second badge, count, or refresh button in unknown
  clothing.
- **Known, unknown, loading, failed, empty, not-monitored,
  and stale are seven facts.** A question answered now, a
  question presently unanswerable, a read still in flight, a
  read that ended in error, a successful read that found
  nothing, a subject whose monitoring is off, and an old
  answer of known age are each named in words and never
  collapsed into one dash, zero, pill, dot, toast, or absence.
  Planned, unplanned, excluded, partial, total, open-ended,
  refused, queued, waiting, remaining, recurred, superseded,
  expired, closed, shared, unreported, and unread are distinct
  further facts, unknown is never dressed as safe or as failed
  without the published rule, and unknown never masks
  degraded, down, cut, expired, revoked, or not-serving —
  those facts are named beside it.
- **One subject, one unknown rule.** The same subject keeps
  one declared question, reason, evidence rule, freshness
  limit, duration, resolution path, and exclusion rule on
  card, table, chart, list, tooltip, and copied report, or the
  difference is a declared variant with its rule named in
  words where the values are compared. An unknown aggregate
  beside a subject judged known, a resolution path beside the
  subject it later bounds never named, an Unknown badge beside
  its subject, and a subject named on one surface and reversed
  on another are forbidden without that declaration; `title`
  alone is never the unknown account.
- **Unknown is a Backend fact, and says so.** A subject,
  question, reason, evidence, freshness, duration, and
  resolution path run on the exact Backend-published clock,
  samples, and criteria, never on a browser timer, a string
  comparison of loaded reports, a source enum the browser maps
  to a friendlier word, or a known subject, and the surface
  names that basis — and what backing up, restoring, rolling
  back, reconnecting, starting, cancelling, purging, or
  deleting the subject does to later knowledge — in words
  where an unknown label could appear to contradict the
  evidence. Questions, reasons, evidence rules, freshness
  limits, durations, resolution paths, and exclusions are
  Backend facts and are never decided by a browser percent, a
  list length, a chart rescale, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported subject, question, reason, evidence sample,
  freshness, duration, resolution path, exclusion, or evidence
  is named in words and never a bare dash, a hidden hint, an
  empty plan, a subject the browser supplies, or a silently
  swallowed fetch; a failed unknown read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale verdict dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — agent surface with subject, question,
  and refusal consequences reachable, tunnel surface with
  subject, forwarding, degraded, down, and disabled declared
  apart, engine surface with subject, unread-versus-not-
  installed declared, panel surface with expected and measured
  declared apart, or record surface with subject, evidence
  gap, and refusal reachable — with its keyboard model stated
  once; the same subject is never unknown on one surface,
  merely stale on another, and absent on a third without a
  verdict recording why. Acting on an unknown state states
  whether it declares, refuses, queues, bounds, closes, or
  deletes, what evidence it re-reads, and what stop and
  rollback do to the account, before the operator commits; a
  destructive refusal or closure confirms with focus on Cancel
  and names the subject it keeps out.
- **Unknown is a promise kept in words.** A subject, question,
  reason, evidence rule, freshness limit, duration, resolution
  path, or exclusion rule is never changed without the old and
  new rules both named in words before the change; a partial
  unknown names which subjects are answered and which are not,
  an empty or invalid unknown field is refused in words, never
  parsed as no subject, unlimited knowledge, off, or a
  default, and a refused, failed, or closed unknown account is
  a named state, never a silent absence. A declared unknown
  state is part of the value: card, table, chart, list, and
  copied report carry one subject under one declared unknown
  rule, and unknown-state presentation never turns a known
  account into a verdict or a pending confirmation into a
  declared account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, question, reason,
  evidence, freshness, duration, resolution path, and state;
  agent unknown names its subject and question, tunnel unknown
  its subject and forwarding-versus-degraded-versus-down-
  versus-disabled apart, credential unknown its subject and
  former scope apart, engine unknown its subject and unread-
  versus-not-installed apart, panel unknown its expected and
  measured apart, record unknown its subject and evidence gap,
  and a secret beside an unknown-bearing surface is never
  unknown text. Unknown is never auto-corrected by a decision;
  forcing an unknown declaration, refusal, or closure is a
  separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Unknown text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Known, unknown,
  loading, failed, empty, not-monitored, stale, warning, and
  critical states are never carried by accent colour, badge,
  dot, ring, glyph, or disabled styling alone; the state reads
  in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical unknown values stay one token
  isolated in `<bdi>` under Q4, subject and question words
  stay with them, and no mirroring reverses subject and scope,
  giver and receiver, before and after, start and end,
  question and reason, Iran and foreign, inside and outside
  the tunnel, or download and upload. Fixed agent order under
  D4 is never re-sorted by an unknown state.
- **Unknown keeps its identity and actions.** Each
  unknown-bearing subject or verdict names its subject in
  words, its question, reason, evidence, freshness, duration,
  and resolution path are stated beside it and never by colour
  or glyph alone, and any action inside or beside an
  unknown-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No unknown option,
  subject, scope, or rollback path is reachable only by hover
  or `title`.
- **Size and survival are declared.** An unknown-bearing
  subject wraps with its surface without clipping subject,
  question, reason, evidence, freshness, duration, resolution
  path, closure, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal scroll,
  and a truncating unknown surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, unknown identity and
  state survive in system colours and words; under
  reduced-motion, an unknown-bearing word still updates in
  words without moving content or implying an account that has
  not been accepted.

## 4. Proposal gate

Every unknown-state change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why an
Unknown badge, a dash, an unknown account, an empty state, or
direct labelling cannot carry the meaning as well; the unknown
identity, subject, question, scope, reason, evidence,
freshness, duration, resolution path, exclusions, evidence
gaps, residual risk, refusal, closure, and coverage semantics
as published by Backend, including what happens on loss,
pending, partial unknown, refusal, open-ended exposure,
rollback, and re-verification and when the unknown state takes
effect; the variant and its presentation pattern and known/
unknown/loading/failed/empty/not-monitored/stale/closed/
refused rule; the surfaces and sections affected; the unknown
and call-site denominator counted on merged `dev` before the
change, script-injected markup included; unknown wording in
FA and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
unknown to fake a declared account, hide an outcome, overwrite
an account silently, spend a confirmation window silently,
declare a value without its resolution path, or carry state
is forbidden. No data, state, rule, or effect is invented
here; an unreturned unknown account stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Unknown-state proof, every change

Proof is per surface, never per unknown state in isolation, in
FA and EN, light and dark.

- Every unknown state actually takes effect with its declared
  variant and semantics: the declared subject, question,
  reason, evidence, freshness, duration, and resolution path
  are present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The unknown state is announced with its subject and state;
  subject, question, known, unknown, loading, failed, empty,
  not-monitored, stale, and resolved read in words, and empty,
  loading, and failed states are named, never an exact value,
  a bare dash, a bare question mark, a supplied zero, a hidden
  hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects known,
  at the evidence edge, at the freshness edge, at the duration
  edge, planned, unplanned, excluded, unread, no samples,
  monitoring off, and across a recurrence render the declared
  state, verdict, and label, an unknown claim follows exactly
  the declared rule, a partial unknown names every subject's
  outcome, confirmation expiry rolls back in words, a failed
  read names which part of the account still stands, and one
  subject keeps one unknown rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no question/
  reason, start/end, giver/receiver, sent/received, preserved/
  deleted, or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, question,
  reason, evidence, freshness, duration, resolution path,
  closure, consequence, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  unknown state; removing colour and badge styling loses no
  information.
- Focus preserves update and re-render; unknown controls are
  reachable by keyboard with effect announced, a destructive
  unknown action or closure confirms with focus on Cancel, and
  an unknown change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  unknown-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never unknown-state acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared unknown-state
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
  of 62 keys are wired today. Unknown state and empty text
  follow the same rule; no unknown or state word is baked into
  markup in one language only, and the repeated FA renderings
  of the unknown label are reconciled through that one system,
  never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A subject unknown
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:259`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No unknown-state change waives either gate; a
  destructive action beside an unknown-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no unknown label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection unknown pattern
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
one unknown score. An unknown-state change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, question, scope, reason, evidence,
freshness, duration, resolution path, exclusions, evidence
gaps, residual risk, refusal, closure, and identity in words,
C4 unknown state, outcome, consequence, and named states
stated, C5 direction and values honest in FA/RTL and EN/LTR,
C6 keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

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
identity, unknown state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries dashboard-absence, diagnostic-verdict,
unread-page, and agent-tunnel-certificate-alert dialects with
no declared identity, subject, question, reason, scope,
evidence, freshness, duration, resolution path, exclusions,
evidence gaps, or residual risk, an unknown count with no
unanswered question beside it, a dash for unknown counters
beside a word-only tunnel badge, repeated FA renderings of
one label, and unreported counterparts rendered as the same
absence as no subject unknown, with unknown, loading, and
failed collapsed into dashes, absence, unknown parties, or
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| UKN1 | Manager verdict adopting this unknown-state process | Manager, UI/UX |
| UKN2 | One unknown-state family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| UKN3 | Identity, subject, question, scope, reason, evidence, freshness, duration, resolution path, exclusions, evidence gaps, residual risk, refusal, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| UKN4 | Subject identity, scope, and question in words beside the unknown-bearing form, never a bare number or badge | Frontend #1, QA |
| UKN5 | Unknown, loading, and failed unknown states named | Frontend #2, Backend |
| UKN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| UKN7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| UKN8 | Unknown-state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| UKN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| UKN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next dashboard-absence, diagnostic-
verdict, unread-page, agent-state, tunnel-state, certificate,
alerting, fallback, failover, repair, restore, rollback,
backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject,
question, reason, evidence, freshness, duration, resolution
path, and exclusions apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
