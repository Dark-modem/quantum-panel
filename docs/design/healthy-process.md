# Healthy process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (healthy presentation, naming,
healthy variants, identity/subject/baseline/criteria/function/
scope/evidence/freshness/duration/exit-path/residual/refusal
presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This document
governs the healthy state itself: the published condition in
which a named subject serves a named function at or above a
named baseline under named criteria — with a published identity,
subject, baseline, criteria, function served, scope, evidence
and sample, freshness, start, duration, exit criteria for
leaving healthy, what is excluded and why, evidence gaps, the
clock and source, and residual risk. It is distinct from
online, up, and running, presence or process facts that do not
prove the named function is served to criteria; from no open
alerts, an absence that may mean unmonitored, unknown, or
suppressed rather than serving; from degraded and down, reduced
or absent function; from failover and fallback, substitutions
that may select a healthy subject but are not its health; from
resilience, preserved function through disruption, which a
healthy reading may evidence but never proves alone; from
reliability, availability, durability, and stability, accounts
a healthy interval may affect but is not; from uptime and
downtime, measured time and its loss; from redundancy, spare
capacity whose presence is not a serving subject; from backup,
restore, repair, and rollback, response actions rather than
the serving state; from health, score, rating, and
recommendation, judgements that may consume the healthy state
but are not its account; from an incident, episode, course,
onset, prodrome, aura, flare, exacerbation, deterioration,
decline, relapse, recurrence, remission, recovery,
convalescence, rehabilitation, and chronicity, the shape of a
condition over time; from prediction and forecast, likelihood
without this subject's observed criteria; and from threshold
crossing, spike, alert, last-seen age, loss, jitter, and
flapping, none of which by itself proves function is served to
criteria or has left it. Healthy governs the serving state
itself: the identity, subject, baseline, criteria, function,
scope, evidence, freshness, duration, exit criteria,
exclusions, residual risk, refusal, and closure. An ok badge
was not necessarily a governed healthy state, every counted
member healthy was not necessarily every subject serving, a
healthy count was not necessarily a named subject, no open
alerts was not necessarily health, a dash for no samples was
not zero or full health, an online label was not function to
criteria, and silence, delay, repeated attempts, or an
unverified override never prove health, its continuation, or
its closure by themselves; that judgement is published, never
assumed, and healthy is never dressed as online alone, up
alone, no-alerts alone, failover alone, fallback alone,
resilience alone, reliability alone, availability alone,
durability alone, stability alone, redundancy alone, health
alone, a score alone, an incident alone, a whole course, a
prediction, recovery, or a cure. It changes no surface,
implements nothing, declares no healthy state, and claims no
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
| Healthy presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared healthy treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Healthy identity, subject, baseline, criteria, function served, scope, evidence, freshness, duration, exit criteria, exclusions, evidence gaps, residual risk, refusal, closure, and healthy eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a healthy state on its own say-so, and no
owner treats another owner's silence as proof of health or of
its absence. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task explicitly
expands scope. Backend publishes the identity, subject,
baseline, criteria, function served, scope, evidence,
freshness, duration, exit criteria, exclusions, residual,
refusal, and closure rules; UI/UX states how not-healthy,
healthy, degraded, down, recovering, closed, refused,
not-monitored, and healthy-unknown are presented, named, and
reached. Neither may invent the other's half: healthy
presentation never states a baseline, criterion, function,
evidence rule, freshness limit, duration, exit criterion,
exclusion, or healthy state Backend did not publish, and no
surface presents an ok badge, an all-healthy aggregate, a
no-alerts reading, or a score as a measured healthy state in a
way another surface contradicts. A secret beside a
healthy-bearing surface is never healthy text, and no
credential, token, or private key is ever rendered to prove
whose healthy state it is.

## 2. Healthy on merged `dev` today

No healthy component ships, and the serving state is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on
merged `dev`, `healthy` appears 102 times, `degrad` 63,
`health` 318, `online` 113, `offline` 82, `uptime` 42,
`downtime` 8, `outage` twice, `fallback` 34, `failover` 77,
`resilien` once, `recover` 21, `watchdog` 63, `rollback` 45,
`repair` 29, `restore` 107, and `backup` 139, while
`unhealthy`, `redundan`, `reliability`, `availability`,
`incident`, and `forced-colors` appear zero times. Whether a
word means a health enum, a fleet aggregate, a tunnel count, a
cluster eligibility, or an absence of alerts is carried by
adjacency and a local label, and no surface names identity,
subject, baseline, criteria, function served, scope, evidence,
freshness, duration, exit criteria, exclusions, evidence gaps,
residual risk, refusal, and closure together beside the
subject.

Health-enum mapping is the first dialect, the state named in
full and the criteria left local. A `HEALTHY` health value
honestly maps to ok (`app.js:1527`), the KPI honestly reads
Not set up, Healthy, Degraded, or Down (`app.js:3191`), a
diagnostic verdict honestly badges HEALTHY apart from other
verdicts (`app.js:8478`), and a running subject honestly reads
well when its health is healthy, ok, or up (`app.js:12901`).
Yet no surface names the baseline or criteria the subject met,
which function is served, how fresh the sample is, or what
evidence ends the state, so serving, merely running, stale,
and healthy-unknown are one badge apart and an enum reads as
the account. Those local mappings are existing presentation,
never a healthy threshold invented here; criteria and exit
rules remain Backend facts.

Fleet aggregation is the second dialect, every member counted
and the serving subject left aggregate. Fleet colours honestly
distinguish healthy, degraded, and down (`app.js:9101`), a node
honestly reads ok, warn, or down from its health
(`app.js:9133`, `app.js:9164`), the fleet honestly reads
healthy only when every counted member is healthy
(`app.js:9144-9145`), the summary honestly reads All servers
healthy in that case (`app.js:9152`), and the ring honestly
announces how many of how many servers are healthy
(`app.js:1113`). Yet no surface names which subjects were
excluded from the count, which function each serves, how fresh
each sample is, or what one member leaving healthy does to the
aggregate, so all-counted, all-serving, and healthy-unknown are
one summary apart and an aggregate reads as proof.

Tunnel and agent counts are the third dialect, healthy counted
in full and the serving subject left aggregate. A healthy
tunnel honestly increments the up count (`mesh.js:1048`), the
current tunnel state honestly reads healthy, degraded, or down
beside uptime (`mesh.js:1281`), agent summaries honestly count
healthy, degraded, and down and offer the healthy count as a
filterable state (`meshtabs.js:1242-1253`, `meshtabs.js:1341`),
and a healthy tunnel honestly marks its engine active
(`meshtabs.js:3124`). Yet no surface names which function each
counted subject serves to criteria, how fresh the sample is,
how long the state has held, or what leaving healthy requires,
so counted, serving, stale, and healthy-unknown are one number
apart; one healthy colour even falls back to a literal hex
beside the token (`meshtabs.js:1489`).

Cluster eligibility, alerting, and naming are the fourth
dialect, the healthy target announced and the account left
unstated. Failover, balance, and latency modes honestly route
to the first, weighted, or lowest-ping healthy server
(`app.js:10978-10981`), cluster states honestly distinguish
Healthy, Degraded, and No Healthy Server (`app.js:10986`),
healthy pools are honestly counted beside all pools
(`app.js:11033`), alerting honestly offers a degraded-to-
healthy transition toggle (`index.html:3332`), a diagnostics
summary honestly reads that everything checks out and the
tunnel is healthy when there are no findings (`app.js:8293`),
and the alert summary honestly distinguishes Unknown when
alerts cannot load and Not monitored when monitoring is off
from Healthy with no open alerts (`app.js:12380-12387`). Yet no
surface names the criteria a routing target met, the function
still served, the permitted staleness, or the evidence that
closes the interval, so eligible, serving, unalerted, and
healthy-unknown are one transition apart and an absence reads
as proof. FA copy honestly renders the state with one word in
several dictionaries (`i18n-fa.js:30`, `i18n-fa.js:957`,
`i18n-fa.js:1901`, `i18n-fa.js:1927`, `i18n-fa.js:3616`,
`mesh.js:192`, `meshtabs.js:210`). `title=` appears 117 times
across the checked files.

## 3. The healthy contract

- **Healthy must earn its authority.** A subject is presented
  as healthy only at a strength that names a real,
  Backend-published identity, subject, baseline, criteria,
  function served, scope, evidence, freshness, duration, exit
  criteria, exclusions, evidence gaps, residual risk, and
  closure rules, and a manager verdict records why that
  variant, rather than an ok badge, an all-healthy aggregate, a
  health score, or direct labelling, carries the meaning.
  Healthy presentation never creates a baseline, criterion,
  function, evidence rule, freshness limit, duration, exit
  criterion, exclusion, or healthy eligibility Backend did not
  publish, never declares health from one ok badge, silence,
  delay, or repeated attempts, never extends one account to a
  neighbouring connection, session, cache entry, engine, or
  record, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a silent
  push or refresh alone. Presenting an aggregate as measured
  health, no open alerts as its serving account, silence as
  served function, a recovering account as already healthy, no
  record as zero or full health, and an unknown subject as
  nobody are forbidden.
- **One family, named variants, declared semantics.** Healthy
  is exactly one of: agent healthy (published serving state for
  a named agent against its baseline and criteria, function
  served, and refusal consequences, with revoked permanent
  refusal declared apart); tunnel healthy (published serving
  state for a named tunnel or topology link, with failover
  eligibility, forwarding, degraded, and down declared apart);
  credential healthy (published serving state for a named
  credential path against its baseline, criteria, exit
  criteria, and refusal consequences); engine healthy
  (published serving state for a named engine, core, or
  service, against its baseline, duration, and refusal
  consequences); panel healthy (published serving state of the
  panel's own function, expected restart pause declared apart
  from measured health); record healthy (published serving
  state for a named record or subject, against its baseline,
  evidence gaps, and refusal consequences); or not healthy,
  declared as such (healthy unknown, in words). Each variant
  states its subject, baseline, criteria, function served,
  scope, evidence, freshness, duration, exit criteria, and
  closure in the same declaration and is never a second badge,
  count, or refresh button in healthy clothing.
- **Healthy, degraded, down, recovering, not-monitored, and
  healthy-unknown are six facts.** A subject serving to its
  criteria now, a subject presently reduced, a subject not
  serving at all, a subject recovering toward the baseline, a
  subject whose monitoring is off, and a subject whose healthy
  state was never published are each named in words and never
  collapsed into one dash, zero, pill, dot, toast, or absence.
  Planned, unplanned, excluded, partial, total, open-ended,
  refused, queued, waiting, remaining, recurred, superseded,
  expired, closed, shared, stale, and unreported are distinct
  further facts, healthy is never dressed as safe or as failed
  without the published rule, and healthy never masks degraded,
  down, cut, expired, revoked, or not-serving — those facts are
  named beside it.
- **One subject, one healthy rule.** The same subject keeps one
  declared baseline, criteria, function served, evidence rule,
  freshness limit, duration, exit criteria, and exclusion rule
  on card, table, chart, list, tooltip, and copied report, or
  the difference is a declared variant with its rule named in
  words where the values are compared. An all-healthy aggregate
  beside a subject judged degraded, an exit criterion beside
  the subject it later bounds never named, an ok badge beside
  its subject, and a subject named on one surface and reversed
  on another are forbidden without that declaration; `title`
  alone is never the healthy account.
- **Healthy is a Backend fact, and says so.** A subject,
  baseline, criteria, function served, evidence, freshness,
  duration, and exit criterion run on the exact
  Backend-published clock, samples, and criteria, never on a
  browser timer, a string comparison of loaded reports, a
  source enum the browser maps to a friendlier word, or a
  healthy subject, and the surface names that basis — and what
  backing up, restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to later
  health — in words where a healthy label could appear to
  contradict the evidence. Baselines, criteria, functions,
  evidence rules, freshness limits, durations, exit criteria,
  and exclusions are Backend facts and are never decided by a
  browser percent, a list length, a chart rescale, or a refresh
  habit.
- **Unknown, loading, and failed are three states.** An
  unreported subject, baseline, criterion, function, evidence
  sample, freshness, duration, exit criterion, exclusion, or
  evidence is named in words and never a bare dash, a hidden
  hint, an empty plan, a subject the browser supplies, or a
  silently swallowed fetch; a failed healthy read names the
  failure, which part of the account still stands, and the
  retry, and never leaves a stale verdict dressed as current.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — agent surface with subject, baseline,
  and refusal consequences reachable, tunnel surface with
  subject, failover eligibility, forwarding, degraded, and down
  declared apart, engine surface with subject,
  template-versus-live declared, panel surface with expected
  and measured declared apart, or record surface with subject,
  evidence gap, and refusal reachable — with its keyboard model
  stated once; the same subject is never healthy on one
  surface, merely degraded on another, and absent on a third
  without a verdict recording why. Acting on a healthy state
  states whether it declares, refuses, queues, bounds, closes,
  or deletes, what evidence it re-reads, and what stop and
  rollback do to the account, before the operator commits; a
  destructive refusal or closure confirms with focus on Cancel
  and names the subject it keeps out.
- **Healthy is a promise kept in words.** A subject, baseline,
  criterion, function served, evidence rule, freshness limit,
  duration, exit criterion, or exclusion rule is never changed
  without the old and new rules both named in words before the
  change; a partial health names which subjects serve to
  criteria and which do not, an empty or invalid healthy field
  is refused in words, never parsed as no subject, unlimited
  health, off, or a default, and a refused, failed, or closed
  healthy account is a named state, never a silent absence. A
  declared healthy state is part of the value: card, table,
  chart, list, and copied report carry one subject under one
  declared healthy rule, and healthy presentation never turns a
  healthy-unknown account into a verdict or a pending
  confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, baseline, criteria, function
  served, evidence, freshness, duration, exit criteria, and
  state; agent healthy names its subject and baseline, tunnel
  healthy its subject and eligibility-versus-forwarding-versus-
  degraded-versus-down apart, credential healthy its subject
  and former scope apart, engine healthy its subject and
  template-versus-live apart, panel healthy its expected and
  measured apart, record healthy its subject and evidence gap,
  and a secret beside a healthy-bearing surface is never
  healthy text. Healthy is never auto-corrected by a decision;
  forcing a healthy declaration, refusal, or closure is a
  separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Healthy text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Healthy,
  degraded, down, recovering, not-monitored, healthy-unknown,
  warning, and critical states are never carried by accent
  colour, badge, dot, ring, glyph, or disabled styling alone;
  the state reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical healthy values stay one token
  isolated in `<bdi>` under Q4, subject and baseline words stay
  with them, and no mirroring reverses subject and scope, giver
  and receiver, before and after, start and end, baseline and
  criteria, Iran and foreign, inside and outside the tunnel, or
  download and upload. Fixed agent order under D4 is never
  re-sorted by a healthy state.
- **Healthy keeps its identity and actions.** Each
  healthy-bearing subject or verdict names its subject in
  words, its baseline, criteria, function served, evidence,
  freshness, duration, and exit criteria are stated beside it
  and never by colour or glyph alone, and any action inside or
  beside a healthy-bearing surface is a real control keeping
  the 32px fine-pointer and 44px touch floors. No healthy
  option, subject, scope, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A healthy-bearing subject
  wraps with its surface without clipping subject, baseline,
  criteria, function served, evidence, freshness, duration,
  exit criteria, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating healthy surface is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  healthy identity and state survive in system colours and
  words; under reduced-motion, a healthy-bearing word still
  updates in words without moving content or implying an
  account that has not been accepted.

## 4. Proposal gate

Every healthy change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why an ok badge,
an all-healthy aggregate, a healthy account, a health score,
or direct labelling cannot carry the meaning as well; the
healthy identity, subject, baseline, scope, criteria, function
served, evidence, freshness, duration, exit criteria,
exclusions, evidence gaps, residual risk, refusal, closure,
and coverage semantics as published by Backend, including what
happens on loss, pending, partial health, refusal, open-ended
exposure, rollback, and re-verification and when the healthy
state takes effect; the variant and its presentation pattern
and not-healthy/healthy/degraded/down/recovering/closed/
refused/not-monitored/healthy-unknown rule; the surfaces and
sections affected; the healthy and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; healthy wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing healthy to fake a declared
account, hide an outcome, overwrite an account silently, spend
a confirmation window silently, declare a value without its
exit criteria, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned healthy account
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Healthy proof, every change

Proof is per surface, never per healthy state in isolation, in
FA and EN, light and dark.

- Every healthy state actually takes effect with its declared
  variant and semantics: the declared subject, baseline,
  criteria, function served, evidence, freshness, duration, and
  exit criteria are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The healthy state is announced with its subject and state;
  subject, baseline, healthy, degraded, down, recovering,
  not-monitored, failed, and healthy-unknown read in words, and
  empty, loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied zero, a
  hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects healthy,
  at the criteria edge, at the freshness edge, at the duration
  edge, planned, unplanned, excluded, recovering, no samples,
  monitoring off, and across a recurrence render the declared
  state, verdict, and label, a healthy claim follows exactly
  the declared rule, a partial health names every subject's
  outcome, confirmation expiry rolls back in words, a failed
  read names which part of the account still stands, and one
  subject keeps one healthy rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  baseline/criteria, start/end, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, baseline,
  criterion, function served, evidence, freshness, duration,
  exit criterion, closure, consequence, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the healthy
  state; removing colour and badge styling loses no
  information.
- Focus preserves update and re-render; healthy controls are
  reachable by keyboard with effect announced, a destructive
  healthy action or closure confirms with focus on Cancel, and
  a healthy change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  healthy-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass. Green
CI alone is never healthy acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared healthy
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
  of 62 keys are wired today. Healthy state and empty text
  follow the same rule; no healthy or state word is baked into
  markup in one language only, and the repeated FA renderings
  of the healthy label are reconciled through that one system,
  never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A subject healthy inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:259`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No healthy change
  waives either gate; a destructive action beside a
  healthy-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no healthy label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection healthy pattern is
  introduced under D1.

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
one healthy score. A healthy change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, baseline, scope, criteria, function served,
evidence, freshness, duration, exit criteria, exclusions,
evidence gaps, residual risk, refusal, closure, and identity
in words, C4 healthy state, outcome, consequence, and named
states stated, C5 direction and values honest in FA/RTL and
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, subject and scope and
identity, healthy state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries health-enum, fleet-aggregate, tunnel-count,
and cluster-eligibility-alert-naming dialects with no declared
identity, subject, baseline, criteria, function served, scope,
evidence, freshness, duration, exit criteria, exclusions,
evidence gaps, or residual risk, an all-healthy aggregate with
no excluded subject beside it, a healthy count with no served
function beside it, repeated FA renderings of one label, and
unreported counterparts rendered as the same absence as no
subject healthy, with unknown, loading, and failed collapsed
into dashes, absence, healthy parties, or swallowed reads and
no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| HLY1 | Manager verdict adopting this healthy process | Manager, UI/UX |
| HLY2 | One healthy family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| HLY3 | Identity, subject, baseline, scope, criteria, function served, evidence, freshness, duration, exit criteria, exclusions, evidence gaps, residual risk, refusal, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| HLY4 | Subject identity, scope, and baseline in words beside the healthy-bearing form, never a bare number or badge | Frontend #1, QA |
| HLY5 | Unknown, loading, and failed healthy states named | Frontend #2, Backend |
| HLY6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| HLY7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| HLY8 | Healthy state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| HLY9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| HLY10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next health-enum, fleet-aggregate,
tunnel-count, cluster-state, alerting, fallback, failover,
repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, baseline, criteria, function served,
evidence, freshness, duration, exit criteria, and exclusions
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
