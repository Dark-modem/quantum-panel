# Resilience process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (resilience presentation, naming,
resilience variants,
identity/subject/function/disruption/baseline/minimum-service/
degradation-envelope/response/adaptation/recovery-objective/
actual-recovery/evidence/residual/refusal presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs resilience
itself: the published capacity of a named subject to absorb,
withstand, adapt to, and recover from a named disruption while
preserving a named function within declared bounds — with a
published identity, subject, preserved function, scope, disruption
and its magnitude and duration, baseline, minimum service,
degradation envelope, response and adaptation, recovery objective,
actual recovery, what is excluded and why, evidence gaps, the clock
and source, and residual harm. It is distinct from reliability,
failure-free performance against eligible demands, which never proves
service survives a disruption; from availability, readiness to serve;
from durability, survival of acknowledged state, which never proves
the function kept serving; from stability, steadiness within a
declared tolerance; from uptime, measured available time, and from
downtime and outage, its loss; from failover, one response mechanism
that may or may not preserve the function; from fallback and
degradation, reduced service whose bounds may or may not be declared;
from redundancy, spare capacity that may share the same failure;
from backup, restore, repair, and rollback, response actions rather
than the resilience account itself; from health, score, rating, and
recommendation, judgements that may consume resilience but are not
the account; from an incident, a declared operational event; from an
episode, course, onset, prodrome, aura, flare, exacerbation,
deterioration, decline, relapse, recurrence, remission, recovery,
convalescence, rehabilitation, and chronicity, the shape of a
condition over time; from prediction and forecast, likelihood without
this subject's observed disruption; and from threshold crossing,
spike, alert, offline label, last-seen age, loss, jitter, and
flapping, none of which by itself proves the function was preserved
or restored. Resilience governs disruption response itself: the
identity, subject, preserved function, disruption, baseline, minimum
service, degradation envelope, response, adaptation, recovery
objective, actual recovery, exclusions, evidence, residual harm,
refusal, and closure. One extra server was not necessarily
resilience, one failover switch was not necessarily preserved
service, silence after an alert was not necessarily recovery, a
degraded badge was not a degradation envelope, a watchdog restart
was not a recovery objective met, a backup list was not a restored
function, a dash for no samples was not zero or total resilience, an
online label was not minimum service, and silence, delay, repeated
attempts, or an unverified override never prove preservation,
recovery, its end, or its closure by themselves; that judgement is
published, never assumed, and resilience is never dressed as
reliability alone, availability alone, durability alone, stability
alone, failover alone, redundancy alone, health alone, a score
alone, an outage alone, an incident alone, a whole course, a
prediction, recovery, or a cure. It changes no surface, implements
nothing, declares no resilience, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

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
| Resilience presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared resilience treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Resilience identity, subject, preserved function, scope, disruption magnitude and duration, baseline, minimum service, degradation envelope, response and adaptation, recovery objective, actual recovery, exclusions, evidence gaps, residual harm, refusal, closure, and resilience eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares resilience on its own say-so, and no owner treats
another owner's silence as proof of resilience or of its absence.
QA only verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope. Backend
publishes the identity, subject, preserved function, disruption,
baseline, minimum service, degradation envelope, response,
adaptation, recovery objective, actual recovery, exclusions,
evidence, residual, refusal, and closure rules; UI/UX states how
no-resilience, stressed, degraded-but-serving, recovering,
recovered, closed, refused, and resilience-unknown are presented,
named, and reached. Neither may invent the other's half: resilience
presentation never states a disruption, magnitude, baseline, minimum
service, degradation envelope, recovery objective, exclusion, or
resilience Backend did not publish, and no surface presents an extra
server, a failover toggle, a watchdog restart, a degraded badge, or
a backup as measured resilience in a way another surface
contradicts. A secret beside a resilience-bearing surface is never
resilience text, and no credential, token, or private key is ever
rendered to prove whose resilience it is.

## 2. Resilience on merged `dev` today

No resilience component ships, and preservation of function through
disruption is rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style files checked
on merged `dev`, `resilien` appears once, `recover` 21, `failover`
77, `fallback` 34, `degrad` 63, `auto-restart` 15, `watchdog` 63,
`rollback` 45, `repair` 29, `restore` 107, and `backup` 139, while
`redundan`, `adapt`, `absorb`, `withstand`, `shock`, `stress`,
`self-heal`, `reliability`, `availability`, `incident`, and
`forced-colors` appear zero times and `disrupt` once. Whether a word
means spare capacity, a switch to another server, a restart after
failure, reduced service, a restored copy, or the preserved function
itself is carried by adjacency and a local label, and no surface
names identity, subject, preserved function, disruption, baseline,
minimum service, degradation envelope, response, adaptation,
recovery objective, actual recovery, exclusions, evidence, residual
harm, refusal, and closure together beside the subject.

Resilient mesh and failover policy are the first dialect, spare paths
named and preserved service left local. An empty state honestly asks
the operator to connect another Iran server "to establish a resilient
intra-Iran failover mesh" (`i18n-fa.js:1833`), benchmark copy honestly
names Automatic Failover, says it is strictly off by default, and
offers a packet-loss trigger and Save Failover Policy
(`app.js:957-961`), and cluster copy honestly says failover keeps all
traffic on the first healthy server and the next takes over within
seconds (`app.js:10978`). Yet no surface names which disruption
magnitude or duration the mesh withstands, what minimum service is
preserved during the switch, what traffic or sessions are lost, or
what evidence proves recovery, so spare capacity, a switch, and
resilience-unknown are one label apart and a toggle reads as the
account. Those local trigger rules are existing presentation, never
a resilience threshold invented here; disruption bounds and minimum
service remain Backend facts.

Watchdog, auto-restart, and alerting are the second dialect, response
named and recovery left unstated. Watchdog copy honestly monitors GRE
ping and FRP service every minute, sends Telegram alerts, and offers
optional auto-restart after consecutive failures, disabled by default
to prevent CPU spike storms (`app.js:925-928`); a scheduler honestly
refreshes tunnel interfaces and restarts relay services gracefully
without interrupting the panel or losing configuration
(`index.html:2854-2878`); and external alerts honestly send only state
changes with a minimum gap per link so a flapping tunnel cannot spam
the operator (`index.html:3328`). Yet no surface names the baseline
before disruption, the minimum service during restart, the recovery
objective, whether adaptation changed capacity or routing, or what
residual harm remains, so detected, restarted, recovered, and
resilience-unknown are one absence apart and a restart reads as the
account.

Degraded, fallback, and no-healthy-server states are the third
dialect, reduced service named case by case. Cluster states honestly
distinguish Healthy, Degraded, No Healthy Server, Forwarded to
Another Hub, Down, Disabled, and Starting (`app.js:10985-10988`),
alerts honestly offer degraded-to-healthy transitions beside the
minimum gap (`index.html:3332-3333`), and doctor badges honestly
distinguish No reply, High loss, Unstable, High latency, and Good
under existing local rules (`app.js:8364-8371`). Yet no surface names
the degradation envelope the subject may enter, how long degraded
service may last, which function is still preserved, when forwarding
is adaptation rather than failure, or what recovery proof closes the
account, so degraded-but-serving, failed, forwarded, and
resilience-unknown are one badge apart and a colour reads as proof.
Those local badge rules are existing presentation, never a resilience
threshold invented here; envelopes remain Backend facts.

Repair, restore, rollback, and backup are the fourth dialect,
response copies named in full and preserved function left unstated.
Diagnostics honestly offer Quick Repair and Auto-Fix Detected Issues
(`app.js:1029-1030`) and Apply fix beside a suggested fix
(`app.js:8491-8495`), network settings honestly offer Restore
Previous Settings (`app.js:6119`, `app.js:6123`), update review
honestly keeps the previous binary for rollback, restores it if the
new panel does not start, and names a few seconds of expected
downtime (`app.js:5298-5300`), mesh safe-apply honestly arms a
120-second rollback with Confirm keep and Rollback now
(`mesh.js:104-107`), and encrypted backups honestly list schedule
modes and an honest "No backups yet" empty state
(`index.html:2881-2925`). Yet no surface names whether repair,
restore, rollback, or backup preserved the named function during the
disruption, met a recovery objective, or left residual harm, so
responded, restored, rolled back, resilience closed, and
resilience-unknown are one confirmation apart and a response label
reads as proof. `title=` appears 117 times across the checked files.

## 3. The resilience contract

- **Resilience must earn its authority.** A subject is presented
  with resilience only at a strength that names a real,
  Backend-published identity, subject, preserved function, disruptions,
  recovery window, disruption onset, response and adaptation,
  degradation envelope, recovery objective, recovery proof, exclusions, evidence gaps,
  residual harm, and closure rules, and a manager verdict records
  why that variant, rather than an extra server, a failover toggle, a
  watchdog restart, or direct labelling, carries the meaning.
  Resilience presentation never creates a disruption, recovery window, response,
  recovery objective, exclusion, or a resilience eligibility Backend did
  not publish, never declares resilience from one switch, silence,
  delay, or repeated attempts, never extends one account to a
  neighbouring connection, session, cache entry, engine, or record,
  never substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or refresh
  alone. Presenting a failover toggle as measured resilience, a
  degraded badge as its recovered account, silence as recovered preservation,
  a recovering account as already closed, no record as zero or
  total resilience, and an unknown subject as nobody are forbidden.
- **One family, named variants, declared semantics.** Resilience is
  exactly one of: agent resilience (published preservation of a named
  agent's preserved function through named disruptions, against its
  disruption onset, response, recovery objective, and refusal consequences, with
  revoked permanent refusal declared apart); tunnel resilience
  (published preservation of a named tunnel's or topology link's
  carrying function through named disruptions, with
  failover and forwarding declared apart); credential resilience (published preservation
  of a named credential through narrowing, expiry pressure, or
  repeated refusal, against its recovery window, response, and refusal
  consequences); engine resilience (published preservation of a named
  engine's, core's, or service's preserved function, against its
  recovery window, recovery objective, and refusal consequences); panel resilience
  (published preservation of the panel's own preserved function,
  expected restart pause declared apart from measured loss); record
  resilience (published preservation of a named record or subject,
  against its recovery window, evidence gaps, and refusal consequences); or
  no resilience, declared as such (resilience unknown, in words).
  Each variant states its subject, preserved function, disruptions, recovery window,
  disruption onset, response, adaptation, degradation envelope, recovery objective,
  recovery proof, and closure in the same declaration and is never a
  second toast, badge, or refresh button in resilience clothing.
- **Stressed, degraded-but-serving, recovering, recovered, failed, and
  resilience-unknown are six facts.** A subject under disruption now,
  a subject preserving minimum service inside its degradation
  envelope, a subject returning toward baseline, a subject proven
  recovered within its recovery objective, an account with a proven
  failure to preserve function, and a subject whose resilience was
  never published are each named in words and never collapsed into
  one dash, zero, pill, dot, toast, or absence. Planned,
  unplanned, excluded, partial, total, open-ended, refused, queued,
  waiting, remaining, recurred, superseded, expired, closed,
  shared, and unreported are distinct further facts, resilience is
  never dressed as safe or as failed without the published rule, and
  resilience never masks down, cut, expired, revoked, or
  not-serving — those facts are named beside it.
- **One subject, one resilience rule.** The same subject keeps one
  declared preserved function, disruptions, recovery window, disruption onset, response,
  recovery objective, and exclusion rule on card, table, chart, list,
  tooltip, and copied report, or the difference is a declared
  variant with its rule named in words where the values are
  compared. A failover toggle beside a subject judged resilient, a
  recovery objective beside the subject it later bounds never named, a
  degraded badge beside its subject, and a subject named on
  one surface and reversed on another are forbidden without that
  declaration; `title` alone is never the resilience.
- **Resilience is a Backend fact, and says so.** A subject, preserved
  function, disruptions, recovery window, disruption onset, response, and recovery objective run
  on the exact Backend-published clock, samples, and criteria,
  never on a browser timer, a string comparison of loaded reports,
  a source enum the browser maps to a friendlier word, or a
  fallback subject, and the surface names that basis — and what
  backing up, restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to later
  preservation — in words where a resilience label could appear to
  contradict the evidence. Disruptions, baselines, minimum service, responses,
  adaptation, degradation envelope, recovery objectives, recovery proof, and
  exclusions are Backend facts and are never decided by a browser
  percent, a list length, a chart rescale, or a refresh habit.
- **Unknown, loading, and failed are three states.** An unreported
  subject, preserved function, disruption, recovery window, disruption onset, response,
  adaptation, degradation envelope, recovery objective, recovery proof, exclusion, or
  evidence is named in words and never a bare dash, a hidden hint,
  an empty plan, a subject the browser supplies, or a silently
  swallowed fetch; a failed resilience read names the failure,
  which part of the account still stands, and the retry, and never
  leaves a stale verdict dressed as current. State text follows
  the single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, disruptions, and refusal
  consequences reachable, tunnel surface with subject, failover
  and forwarding declared apart, engine surface with subject,
  minimum service, and recovery objective declared, panel surface with expected
  and measured declared apart, or record surface with subject,
  evidence gap, and refusal reachable — with its keyboard model
  stated once; the same subject is never failed on one surface,
  merely offline on another, and absent on a third without a
  verdict recording why. Acting on resilience states whether it
  declares, refuses, queues, preserves, bounds, closes, or deletes,
  what evidence it re-reads, and what stop and rollback do to the
  account, before the operator commits; a destructive refusal or
  closure confirms with focus on Cancel and names the subject it
  keeps out.
- **Resilience is a promise kept in words.** A subject, preserved
  function, disruption, recovery window, disruption onset, response, recovery objective, or
  exclusion rule is never changed without the old and new rules
  both named in words before the change; a partial resilience
  names which subjects preserved function and which did not, an empty or
  invalid resilience field is refused in words, never parsed as no
  subject, unlimited resilience, off, or a default, and a refused,
  failed, or closed resilience is a named state, never a silent
  absence. A declared resilience is part of the value: card, table,
  chart, list, and copied report carry one subject under one
  declared resilience rule, and resilience presentation never turns
  a resilience-unknown account into a verdict or a pending
  confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, preserved function, disruptions, recovery window,
  disruption onset, response, recovery objective, and state; agent resilience
  names its subject and disruptions, tunnel resilience its subject and
  failover-versus-forwarding apart, credential resilience its
  subject and former scope apart, engine resilience its subject
  and recovery objective, panel resilience its expected and measured
  apart, record resilience its subject and evidence gap, and a
  secret beside a resilience-bearing surface is never resilience
  text. Resilience is never auto-corrected by a decision; forcing
  a resilience declaration, refusal, or closure is a separate,
  confirmed operator action on the exact subject and account.
- **Type and colour come from tokens only.** Resilience text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes are
  closed. Stressed, degraded-but-serving, recovering, recovered, failed,
  resilience-unknown, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or disabled
  styling alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical resilience values stay one token isolated in
  `<bdi>` under Q4, subject and disruption words stay with them, and
  no mirroring reverses subject and scope, giver and receiver,
  before and after, start and end, degraded and recovered, Iran and
  foreign, inside and outside the tunnel, or download and upload.
  Fixed agent order under D4 is never re-sorted by a resilience
  state.
- **Resilience keeps its identity and actions.** Each
  resilience-bearing subject or verdict names its subject in words,
  its preserved function, disruptions, recovery window, disruption onset, response, and
  recovery objective are stated beside it and never by colour or glyph
  alone, and any action inside or beside a resilience-bearing
  surface is a real control keeping the 32px fine-pointer and 44px
  touch floors. No resilience option, subject, scope, or rollback
  path is reachable only by hover or `title`.
- **Size and survival are declared.** A resilience-bearing subject
  wraps with its surface without clipping subject, preserved function,
  disruptions, recovery window, disruption onset, response, recovery objective, closure,
  consequence, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a truncating
  resilience surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row alone. In
  forced-colors, resilience identity and state survive in system
  colours and words; under reduced-motion, a resilience-bearing
  word still updates in words without moving content or implying
  an account that has not been accepted.

## 4. Proposal gate

Every resilience change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why an extra server, a
failover toggle, a watchdog restart, a resilience account, a
degraded badge, a health score, or direct labelling cannot carry the
meaning as well; the resilience identity, subject, preserved function,
scope, disruptions, recovery window, disruption onset, response
and adaptation, degradation envelope, recovery objective, recovery proof, exclusions,
evidence gaps, residual harm, refusal, closure, and coverage
semantics as published by Backend, including what happens on loss,
pending, partial resilience, refusal, open-ended exposure,
rollback, and re-verification and when the resilience takes
effect; the variant and its presentation pattern and
no-resilience/stressed/degraded-but-serving/recovering/recovered/closed/refused/
resilience-unknown rule; the surfaces and sections affected; the
resilience and call-site denominator counted on merged `dev`
before the change, script-injected markup included; resilience
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing resilience
to fake a declared account, hide an outcome, overwrite an account
silently, spend a confirmation window silently, declare a value
without its recovery objective, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unrecovered resilience
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never moves
a tally.

## 5. Resilience proof, every change

Proof is per surface, never per resilience in isolation, in FA and
EN, light and dark.

- Every resilience actually takes effect with its declared variant
  and semantics: the declared subject, preserved function, disruptions,
  recovery window, disruption onset, response, and recovery objective are present at that
  call site, verified in the rendered layout, not assumed from the
  control name.
- The resilience is announced with its subject and state; subject,
  preserved function, degraded-but-serving, recovering, recovered, failed, and
  resilience-unknown read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a silently
  swallowed read.
- Boundary cases are proven at the boundary: subjects stressed, at
  the disruption onset, at the minimum-service edge, planned, unplanned,
  excluded, recovering, no samples, and across a recurrence
  render the declared state, verdict, and label, a resilience claim
  follows exactly the declared rule, a partial resilience names
  every subject's outcome, confirmation expiry rolls back in words,
  a failed read names which part of the account still stands, and
  one subject keeps one resilience rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no resilient/failed,
  start/end, giver/receiver, sent/received, preserved/deleted, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, preserved function,
  disruption, recovery window, disruption onset, response, recovery objective, closure,
  consequence, or action control is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the resilience;
  removing colour and badge styling loses no information.
- Focus preserves update and re-render; resilience controls are
  reachable by keyboard with effect announced, a destructive
  resilience or closure confirms with focus on Cancel, and a
  resilience change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  resilience-bearing updates still read in words without moving
  content.

A surface that cannot be recovered is recorded as unrecovered with its
owner and next step, never rounded up to a pass. Green CI alone is
never resilience acceptance, and code reading alone never passes
an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared resilience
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
  Frontend #1 and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys are wired
  today. Resilience state and empty text follow the same rule; no
  resilience or state word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A subject degraded-but-serving inside that drawer follows
  this process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:259`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No resilience change
  waives either gate; a destructive action beside a
  resilience-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no resilience labels a surface
  fresh, stale, online, or offline from an invented comparison,
  and no bulk-selection resilience pattern is introduced under D1.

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
resilience score. A resilience change names the single denominator
it moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, preserved function, scope, disruptions, recovery window, disruption onset,
response and adaptation, degradation envelope, recovery objective, recovery proof,
exclusions, evidence, residual harm, refusal, closure, and identity
in words, C4 resilience, outcome, consequence, and named states
stated, C5 direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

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
resilience and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries resilient-mesh-failover-policy,
watchdog-auto-restart-alerting, degraded-fallback-no-healthy-server, and
repair-restore-rollback-backup dialects with no declared
identity, subject, preserved function, disruptions, recovery window, disruption onset,
response, adaptation, degradation envelope, recovery objective, recovery proof,
exclusions, evidence, or residual harm, a failover toggle with no
minimum service or recovery proof beside an honest off-by-default
label, a watchdog restart with no recovery objective beside it, a
degraded badge with no degradation envelope, and unreported counterparts
rendered as the same absence as no subject preserving function, with unknown,
loading, and failed collapsed into dashes, absence, fallback
parties, or swallowed reads and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RSL1 | Manager verdict adopting this resilience process | Manager, UI/UX |
| RSL2 | One resilience family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RSL3 | Identity, subject, preserved function, scope, disruptions, recovery window, disruption onset, response and adaptation, degradation envelope, recovery objective, recovery proof, exclusions, evidence, residual harm, refusal, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| RSL4 | Subject identity, scope, and disruptions in words beside the resilience-bearing form, never a bare number or toast | Frontend #1, QA |
| RSL5 | Unknown, loading, and failed resilience states named | Frontend #2, Backend |
| RSL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RSL7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| RSL8 | Resilience state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RSL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RSL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next failover, cluster, watchdog, auto-restart,
degraded-state, fallback, repair, restore, rollback, backup,
update, credential, engine-purge, reliability, availability,
stability, uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, preserved function, disruptions, recovery window, disruption onset,
response, adaptation, degradation envelope, recovery objective, recovery proof, and
exclusions apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains last,
after a recount.
