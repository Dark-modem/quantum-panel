# Not monitored process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (not-monitored presentation,
naming, variants, identity/subject/observer/scope/reason/
since/last-observation/consequence/resume-path/residual/
refusal presentation, keyboard and touch behaviour, and
visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs the not-monitored state itself: the
published condition in which a named subject is deliberately
or configurationally not being observed by a named observer —
with a published identity, subject, observer, scope, reason
observation is off or absent, since when, last observed value
and its freshness where one exists, what is therefore not
being watched, what alerts or actions will not fire, what is
excluded and why, evidence gaps, the clock and source,
residual risk, and how monitoring resumes. It is distinct
from unknown, a question that observation was expected to
answer but presently cannot; from healthy, degraded, down,
offline, disabled, revoked, and not installed, subject states
that not monitored must never imitate; from loading, a read
still in flight; from failed, a read that ended in error;
from empty, a successful read that found nothing; from stale,
an old answer whose age is known; from no data and no
samples, missing inputs that may or may not mean nobody is
watching; from unreported, a subject that sent nothing to an
observer that is listening; from a dash, zero, blank, or
hidden row, renderings that state no reason; and from
threshold crossing, spike, alert, last-seen age, loss, jitter,
and flapping, none of which by itself proves observation is
off. Not monitored governs the absent observation itself: the
identity, subject, observer, scope, reason, since, last
observation, unwatched scope, consequence, resume path,
exclusions, residual risk, refusal, and closure. A Not
monitored label was not necessarily a governed not-monitored
state, no open alerts was not necessarily monitored, an open
alert was not necessarily proof monitoring is still on, a
dash was not necessarily unmonitored rather than zero, a
disabled subject was not necessarily unobserved, an online
label was not an observed health answer, and silence, delay,
repeated attempts, or an unverified override never prove
observation is off, continuing, or resumed by themselves;
that judgement is published, never assumed, and not monitored
is never dressed as healthy alone, unknown alone, degraded
alone, down alone, offline alone, disabled alone, loading
alone, failed alone, empty alone, stale alone, zero alone, a
prediction, recovery, or a cure. It changes no surface,
implements nothing, declares no not-monitored state, and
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
| Not-monitored presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared not-monitored treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Not-monitored identity, subject, observer, scope, reason, since, last observation, unwatched scope, consequence, resume path, exclusions, evidence gaps, residual risk, refusal, closure, and not-monitored eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a not-monitored state on its own say-so, and
no owner treats another owner's silence as proof observation
is off or resumed. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity,
subject, observer, scope, reason, since, last observation,
unwatched scope, consequence, resume path, exclusions,
residual, refusal, and closure rules; UI/UX states how
monitored, not monitored, unknown, loading, failed, empty,
stale, and resumed are presented, named, and reached. Neither
may invent the other's half: not-monitored presentation never
states an observer, reason, scope, since, consequence, or
resume path Backend did not publish, and no surface presents
a Not monitored label, a dash, an empty result, or a stale
value as a measured not-monitored state in a way another
surface contradicts. A secret beside a not-monitored-bearing
surface is never not-monitored text, and no credential, token,
or private key is ever rendered to prove whose observation is
off.

## 2. Not monitored on merged `dev` today

No not-monitored component ships, and the absent observation
is rebuilt surface by surface from competing dialects. Across
the twenty-one panel script, markup, and style files checked
on merged `dev`, `not monitored` appears twice, `monitoring`
3 times, `monitor` 25, `unknown` 153, `no data` 4, `stale`
36, `loading` 108, `failed` 301, `healthy` 102, `degraded`
63, `offline` 82, and `disabled` 448, while `not-monitored`,
`notmonitored`, `no samples`, `unreported`, and
`forced-colors` appear zero times. Whether an absence means
observation is off, a read failed, a subject is disabled, or
nothing was reported is carried by adjacency and a local
label, and no surface names identity, subject, observer,
scope, reason, since, last observation, unwatched scope,
consequence, resume path, exclusions, evidence gaps, residual
risk, refusal, and closure together beside the subject.

The alert summary is the first dialect, the absent observation
named in full and its account left local. Alerts that cannot
load honestly read Unknown rather than Healthy (`app.js:
12370`, `app.js:12386`), monitoring off with no open alerts
honestly reads Not monitored with "Alert monitoring is off"
beside it (`app.js:12379`, `app.js:12386-12387`), monitoring
on with no open alerts honestly reads Healthy (`app.js:
12380`), and FA copy honestly renders the pair in one
dictionary (`i18n-fa.js:4-5`). Yet the off state is shown only
when no alert is open, so an open Warning or Critical can mask
that observation has since been switched off; and no surface
names who or what turned monitoring off, since when, which
subjects and rules are unwatched, when the last observation
ran, which alerts will not fire, or how monitoring resumes,
so deliberately off, never configured, and excluded are one
label apart. Those local renderings are existing presentation,
never a not-monitored threshold invented here; observer,
reason, and resume rules remain Backend facts.

The watchdog promise is the second dialect, observation
described in full and its present state left unstated. A hint
honestly says GRE ping and the FRP service are monitored every
minute, with Telegram alerts and optional auto-restart after
consecutive failures (`app.js:926`, FA at `i18n-fa.js:553`).
Yet no surface beside that promise names whether that watcher
is currently on for this subject, since when it last ran,
which failures it would miss while off, or what resumes it,
so a described cadence reads as a running observer and a
capability reads as coverage.

Monitor labels are the third dialect, the observer named in
full and the watched scope left aggregate. FA copy honestly
names a Node Health Monitor (`i18n-fa.js:746`), a Config
Monitor (`i18n-fa.js:901`), and a monitoring-and-traffic
section (`i18n-fa.js:3509`), and server copy honestly says
foreign servers are added to monitor latency and auto-failover
(`i18n-fa.js:1824`). Yet no surface names which subjects each
named monitor currently watches, which are excluded, since
when any of them stopped being watched, or what consequence
follows, so a named monitor reads as universal coverage and an
unwatched subject is invisible inside a watched section.

Disabled, unknown, and absent subjects are the fourth dialect,
the unwatched target announced and the account left unstated.
Unknown is honestly a filterable tunnel state beside healthy,
degraded, down, and disabled (`meshtabs.js:1341`,
`meshtabs.js:3162`), unknown counters honestly add a dash
(`meshtabs.js:420`), an unknown certificate honestly reads as
no certificate (`mesh.js:33`, `mesh.js:641`), and a tunnel
badge honestly always reads a word, never a bare dash
(`meshtabs.js:3224-3225`). Yet no surface names whether a
disabled or unknown subject is still observed, deliberately
excluded from observation, or simply unreported, nor the last
observation and its age, the permitted blind interval, or the
evidence that closes it, so disabled, excluded, unmonitored,
and unrecognised are one transition apart and an absence reads
as proof. `title=` appears 117 times across the checked files.

## 3. The not-monitored contract

- **Not monitored must earn its authority.** A subject is
  presented as not monitored only at a strength that names a
  real, Backend-published identity, subject, observer, scope,
  reason, since, last observation, unwatched scope,
  consequence, resume path, exclusions, evidence gaps,
  residual risk, and closure rules, and a manager verdict
  records why that variant, rather than a Not monitored label,
  a dash, an empty state, or direct labelling, carries the
  meaning. Not-monitored presentation never creates an
  observer, reason, scope, since, consequence, resume path,
  exclusion, or eligibility Backend did not publish, never
  declares observation off from one label, silence, delay, or
  repeated attempts, never extends one account to a
  neighbouring connection, session, cache entry, engine, or
  record, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a silent
  push or refresh alone. Presenting an aggregate as measured
  not monitored, no open alerts as its monitored account,
  silence as resumed observation, a loading account as already
  unmonitored, no record as zero or full coverage, and an
  unmonitored subject as nobody are forbidden.
- **One family, named variants, declared semantics.** Not
  monitored is exactly one of: agent not monitored (published
  absent observation for a named agent, with observer, reason,
  unwatched scope, and refusal consequences, revoked permanent
  refusal declared apart); tunnel not monitored (published
  absent observation for a named tunnel or topology link, with
  forwarding, degraded, down, and disabled declared apart);
  credential not monitored (published absent observation for a
  named credential path, with reason, resume path, and refusal
  consequences); engine not monitored (published absent
  observation for a named engine, core, or service, with
  unread-page and not-installed declared apart); panel not
  monitored (published absent observation of the panel's own
  function, expected restart pause declared apart from
  observation switched off); record not monitored (published
  absent observation for a named record or subject, with
  evidence gaps and refusal consequences); or monitored,
  declared as such (observed, in words). Each variant states
  its subject, observer, scope, reason, since, last
  observation, consequence, resume path, and closure in the
  same declaration and is never a second badge, count, or
  refresh button in not-monitored clothing.
- **Monitored, not monitored, unknown, loading, failed,
  empty, and stale are seven facts.** A subject being observed
  now, a subject nobody is observing, a question presently
  unanswerable, a read still in flight, a read that ended in
  error, a successful read that found nothing, and an old
  answer of known age are each named in words and never
  collapsed into one dash, zero, pill, dot, toast, or absence.
  Planned, unplanned, excluded, partial, total, open-ended,
  refused, queued, waiting, remaining, recurred, superseded,
  expired, closed, shared, unreported, and unread are distinct
  further facts, not monitored is never dressed as safe or as
  failed without the published rule, and not monitored never
  masks degraded, down, cut, expired, revoked, or not-serving
  — those facts are named beside it, including an alert that
  was already open when observation stopped.
- **One subject, one not-monitored rule.** The same subject
  keeps one declared observer, scope, reason, since, last
  observation, consequence, resume path, and exclusion rule on
  card, table, chart, list, tooltip, and copied report, or the
  difference is a declared variant with its rule named in words
  where the values are compared. A not-monitored aggregate
  beside a subject judged monitored, a resume path beside the
  subject it later bounds never named, a Not monitored label
  beside its subject, and a subject named on one surface and
  reversed on another are forbidden without that declaration;
  `title` alone is never the not-monitored account.
- **Not monitored is a Backend fact, and says so.** A subject,
  observer, scope, reason, since, last observation, and resume
  path run on the exact Backend-published clock, samples, and
  criteria, never on a browser timer, a string comparison of
  loaded reports, a source enum the browser maps to a
  friendlier word, or a monitored subject, and the surface
  names that basis — and what backing up, restoring, rolling
  back, reconnecting, starting, cancelling, purging, or
  deleting the subject does to later observation — in words
  where a not-monitored label could appear to contradict the
  evidence. Observers, reasons, scopes, blind intervals,
  consequences, resume paths, and exclusions are Backend facts
  and are never decided by a browser percent, a list length, a
  chart rescale, or a refresh habit.
- **Not monitored, loading, and failed are three states.** An
  unreported subject, observer, scope, reason, last
  observation, consequence, resume path, exclusion, or
  evidence is named in words and never a bare dash, a hidden
  hint, an empty plan, a subject the browser supplies, or a
  silently swallowed fetch; a failed not-monitored read names
  the failure, which part of the account still stands, and the
  retry, and never leaves a stale verdict dressed as current.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — agent surface with subject, observer,
  and refusal consequences reachable, tunnel surface with
  subject, forwarding, degraded, down, and disabled declared
  apart, engine surface with subject, unread-versus-not-
  installed declared, panel surface with expected and measured
  declared apart, or record surface with subject, evidence
  gap, and refusal reachable — with its keyboard model stated
  once; the same subject is never not monitored on one
  surface, merely stale on another, and absent on a third
  without a verdict recording why. Acting on a not-monitored
  state states whether it declares, refuses, queues, bounds,
  closes, or deletes, what evidence it re-reads, and what stop
  and rollback do to the account, before the operator commits;
  a destructive refusal or closure confirms with focus on
  Cancel and names the subject it keeps out.
- **Not monitored is a promise kept in words.** A subject,
  observer, scope, reason, since, last observation,
  consequence, resume path, or exclusion rule is never changed
  without the old and new rules both named in words before the
  change; a partial not-monitored state names which subjects
  are observed and which are not, an empty or invalid
  not-monitored field is refused in words, never parsed as no
  subject, full coverage, off, or a default, and a refused,
  failed, or closed not-monitored account is a named state,
  never a silent absence. A declared not-monitored state is
  part of the value: card, table, chart, list, and copied
  report carry one subject under one declared not-monitored
  rule, and not-monitored presentation never turns a monitored
  account into a verdict or a pending confirmation into a
  declared account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, observer, scope, reason,
  since, last observation, consequence, resume path, and state;
  agent not monitored names its subject and observer, tunnel
  not monitored its subject and forwarding-versus-degraded-
  versus-down-versus-disabled apart, credential not monitored
  its subject and former scope apart, engine not monitored its
  subject and unread-versus-not-installed apart, panel not
  monitored its expected and measured apart, record not
  monitored its subject and evidence gap, and a secret beside
  a not-monitored-bearing surface is never not-monitored text.
  Not monitored is never auto-corrected by a decision; forcing
  a not-monitored declaration, refusal, or closure is a
  separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Not-monitored
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes and literal state colours are closed.
  Monitored, not monitored, unknown, loading, failed, empty,
  stale, warning, and critical states are never carried by
  accent colour, badge, dot, ring, glyph, or disabled styling
  alone; the state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical not-monitored values stay one
  token isolated in `<bdi>` under Q4, subject and observer
  words stay with them, and no mirroring reverses subject and
  scope, giver and receiver, before and after, start and end,
  observer and subject, Iran and foreign, inside and outside
  the tunnel, or download and upload. Fixed agent order under
  D4 is never re-sorted by a not-monitored state.
- **Not monitored keeps its identity and actions.** Each
  not-monitored-bearing subject or verdict names its subject in
  words, its observer, scope, reason, since, last observation,
  consequence, and resume path are stated beside it and never
  by colour or glyph alone, and any action inside or beside a
  not-monitored-bearing surface is a real control keeping the
  32px fine-pointer and 44px touch floors. No not-monitored
  option, subject, scope, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A not-monitored-bearing
  subject wraps with its surface without clipping subject,
  observer, scope, reason, since, last observation,
  consequence, resume path, closure, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating not-monitored surface is
  a named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  not-monitored identity and state survive in system colours
  and words; under reduced-motion, a not-monitored-bearing word
  still updates in words without moving content or implying an
  account that has not been accepted.

## 4. Proposal gate

Every not-monitored change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a Not
monitored label, a dash, a not-monitored account, an empty
state, or direct labelling cannot carry the meaning as well;
the not-monitored identity, subject, observer, scope, reason,
since, last observation, unwatched scope, consequence, resume
path, exclusions, evidence gaps, residual risk, refusal,
closure, and coverage semantics as published by Backend,
including what happens on loss, pending, partial
not-monitored, refusal, open-ended exposure, rollback, and
re-verification and when the not-monitored state takes effect;
the variant and its presentation pattern and monitored/
not-monitored/unknown/loading/failed/empty/stale/closed/
refused rule; the surfaces and sections affected; the
not-monitored and call-site denominator counted on merged
`dev` before the change, script-injected markup included;
not-monitored wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing not monitored to fake a declared
account, hide an outcome, overwrite an account silently, spend
a confirmation window silently, declare a value without its
resume path, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned not-monitored
account stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Not-monitored proof, every change

Proof is per surface, never per not-monitored state in
isolation, in FA and EN, light and dark.

- Every not-monitored state actually takes effect with its
  declared variant and semantics: the declared subject,
  observer, scope, reason, since, last observation,
  consequence, and resume path are present at that call site,
  verified in the rendered layout, not assumed from the control
  name.
- The not-monitored state is announced with its subject and
  state; subject, observer, monitored, not monitored, unknown,
  loading, failed, empty, stale, and resumed read in words, and
  empty, loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied zero, a
  hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects
  monitored, at the scope edge, at the since edge, at the
  blind-interval edge, planned, unplanned, excluded, unread, no
  samples, monitoring off with an alert already open, and
  across a recurrence render the declared state, verdict, and
  label, a not-monitored claim follows exactly the declared
  rule, a partial not-monitored state names every subject's
  outcome, confirmation expiry rolls back in words, a failed
  read names which part of the account still stands, and one
  subject keeps one not-monitored rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no observer/
  subject, start/end, giver/receiver, sent/received, preserved/
  deleted, or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, observer,
  scope, reason, since, last observation, consequence, resume
  path, closure, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  not-monitored state; removing colour and badge styling loses
  no information.
- Focus preserves update and re-render; not-monitored controls
  are reachable by keyboard with effect announced, a
  destructive not-monitored action or closure confirms with
  focus on Cancel, and a not-monitored change never strands
  focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  not-monitored-bearing updates still read in words without
  moving content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never not-monitored acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   not-monitored treatment and the pilot surface in one pull
   request per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and parity
   later.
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
  of 62 keys are wired today. Not-monitored state and empty
  text follow the same rule; no not-monitored or state word is
  baked into markup in one language only, and the existing FA
  rendering of the not-monitored label is reconciled through
  that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A subject not monitored
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No not-monitored change waives either gate; a
  destructive action beside a not-monitored-bearing surface
  still confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no not-monitored
  label calls a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection not-monitored
  pattern is introduced under D1.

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
one not-monitored score. A not-monitored change names the
single denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, observer, scope, reason, since, last
observation, unwatched scope, consequence, resume path,
exclusions, evidence gaps, residual risk, refusal, closure,
and identity in words, C4 not-monitored state, outcome,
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
identity, not-monitored state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries alert-summary, watchdog-promise, monitor-label,
and disabled-unknown-absence dialects with no declared
identity, subject, observer, scope, reason, since, last
observation, unwatched scope, consequence, resume path,
exclusions, evidence gaps, or residual risk, an off state
masked by an already-open alert, a dash for unknown counters
beside a word-only tunnel badge, and unreported counterparts
rendered as the same absence as no subject unmonitored, with
not monitored, loading, and failed collapsed into dashes,
absence, unknown parties, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| NTM1 | Manager verdict adopting this not-monitored process | Manager, UI/UX |
| NTM2 | One not-monitored family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| NTM3 | Identity, subject, observer, scope, reason, since, last observation, unwatched scope, consequence, resume path, exclusions, evidence gaps, residual risk, refusal, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| NTM4 | Subject identity, scope, and observer in words beside the not-monitored-bearing form, never a bare number or badge | Frontend #1, QA |
| NTM5 | Not monitored, loading, and failed not-monitored states named | Frontend #2, Backend |
| NTM6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| NTM7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| NTM8 | Not-monitored labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| NTM9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| NTM10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next alert-summary, watchdog,
monitor-label, agent-state, tunnel-state, certificate,
alerting, fallback, failover, repair, restore, rollback,
backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject,
observer, scope, reason, since, last observation, consequence,
resume path, and exclusions apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
