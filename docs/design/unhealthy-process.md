# Unhealthy process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (unhealthy presentation, naming,
unhealthy variants, identity/subject/baseline/criteria/function/
scope/evidence/freshness/duration/exit-path/residual/refusal
presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This document
governs the unhealthy state itself: the published condition in
which a named subject fails named criteria for a named
function, below a named baseline — with a published identity,
subject, baseline, criteria, function at issue, scope, evidence
and sample, freshness, start, duration, exit criteria for
leaving unhealthy, what is excluded and why, evidence gaps, the
clock and source, and residual risk. It is distinct from
degraded, a reduced-but-still-serving mode that may be one way
to be unhealthy but is never the whole judgement; from down,
offline, and outage, absent function that may likewise be one
mode; from online, up, and running, presence facts that do not
prove criteria are met; from an open alert, a notification
that may accompany failure without proving its criteria,
scope, or duration; from failover and fallback, substitutions
that may mask or end an unhealthy interval but are not the
failure itself; from resilience, preserved function through
disruption, which an unhealthy reading may bound but never
proves alone; from reliability, availability, durability, and
stability, accounts an unhealthy interval may affect but is
not; from uptime and downtime, measured time and its loss;
from redundancy, spare capacity whose loss may or may not fail
criteria; from backup, restore, repair, and rollback, response
actions rather than the failing state; from health, score,
rating, and recommendation, judgements that may consume the
unhealthy state but are not its account; from an incident,
episode, course, onset, prodrome, aura, flare, exacerbation,
deterioration, decline, relapse, recurrence, remission,
recovery, convalescence, rehabilitation, and chronicity, the
shape of a condition over time; from prediction and forecast,
likelihood without this subject's observed criteria; and from
threshold crossing, spike, last-seen age, loss, jitter, and
flapping, none of which by itself proves criteria failed or
recovered. Unhealthy governs the failing state
itself: the identity, subject, baseline, criteria, function,
scope, evidence, freshness, duration, exit criteria,
exclusions, residual risk, refusal, and closure. A warn or err badge
was not necessarily a governed unhealthy state, every counted
member unhealthy was not necessarily every subject judged, an
unhealthy count was not necessarily a named subject, no open
alerts was not necessarily failure, a dash for no samples was
not zero or full failure, an online label was not function to
criteria, and silence, delay, repeated attempts, or an
unverified override never prove failure, its continuation, or
its closure by themselves; that judgement is published, never
assumed, and unhealthy is never dressed as degraded alone, down
alone, online alone, an alert alone, failover alone, fallback alone,
resilience alone, reliability alone, availability alone,
durability alone, stability alone, redundancy alone, health
alone, a score alone, an incident alone, a whole course, a
prediction, recovery, or a cure. It changes no surface,
implements nothing, declares no unhealthy state, and claims no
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
| Unhealthy presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared unhealthy treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Unhealthy identity, subject, baseline, criteria, function at issue, scope, evidence, freshness, duration, exit criteria, exclusions, evidence gaps, residual risk, refusal, closure, and unhealthy eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares an unhealthy state on its own say-so, and no
owner treats another owner's silence as proof of failure or of
its absence. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task explicitly
expands scope. Backend publishes the identity, subject,
baseline, criteria, function at issue, scope, evidence,
freshness, duration, exit criteria, exclusions, residual,
refusal, and closure rules; UI/UX states how not-unhealthy,
unhealthy, degraded, down, recovering, closed, refused,
not-monitored, and unhealthy-unknown are presented, named, and
reached. Neither may invent the other's half: unhealthy
presentation never states a baseline, criterion, function,
evidence rule, freshness limit, duration, exit criterion,
exclusion, or unhealthy state Backend did not publish, and no
surface presents a warn or err badge, a not-unhealthy aggregate, a
no-alerts reading, or a score as a measured unhealthy state in a
way another surface contradicts. A secret beside a
unhealthy-bearing surface is never unhealthy text, and no
credential, token, or private key is ever rendered to prove
whose unhealthy state it is.

## 2. Unhealthy on merged `dev` today

No unhealthy component ships, and the failing state is rebuilt
surface by surface from competing dialects; the word itself is
absent. Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `unhealthy` appears zero times,
while `healthy` appears 102 times, `degrad` 63, `health` 318,
`online` 113, `offline` 82, `uptime` 42, `downtime` 8,
`outage` twice, `fallback` 34, `failover` 77, `resilien`
once, `recover` 21, `watchdog` 63, `rollback` 45, `repair`
29, `restore` 107, and `backup` 139, and `redundan`,
`reliability`, `availability`, `incident`, and
`forced-colors` appear zero times. Whether a subject failed
its criteria, merely reduced function, stopped serving, was
never monitored, or was never judged is carried by adjacency
and a local label, and no surface names identity, subject,
baseline, criteria, function at issue, scope, evidence,
freshness, duration, exit criteria, exclusions, evidence
gaps, residual risk, refusal, and closure together beside the
subject.

Health-enum mapping is the first dialect, failure split into
neighbouring words and the criteria left local. A `DEGRADED`
health value honestly maps to warn (`app.js:1528`), badges and
rows honestly read active, degraded, or down (`app.js:1820`,
`app.js:2146`, `app.js:2376`), and the KPI honestly reads Not
set up, Healthy, Degraded, or Down (`app.js:3191`). Yet no
surface names which criteria the subject failed, whether
degraded and down are both unhealthy or only one is, how fresh
the sample is, or what evidence ends the state, so reduced,
absent, stale, and unhealthy-unknown are one badge apart and
an enum reads as the account. Those local mappings are
existing presentation, never an unhealthy threshold invented
here; criteria and exit rules remain Backend facts.

Fleet aggregation is the second dialect, the remainder named
degraded and the failing subject left unstated. Fleet colours
honestly distinguish healthy, degraded, and down
(`app.js:9101`), a node honestly reads ok, warn, or down from
its health (`app.js:9133`, `app.js:9164`), and the fleet
honestly reads healthy only when every counted member is
healthy and down only when every member is down
(`app.js:9144-9145`). Yet that same rule names every other
mixture degraded, so one reduced member, one down member among
healthy members, and a fleet-wide failure share one word with
no failed criterion, scope, or exit criterion beside it, and a
remainder reads as proof.

Tunnel and agent counts are the third dialect, failure counted
in pieces and the subject left aggregate. Tunnel summaries
honestly count down, degraded, and disabled beside up
(`mesh.js:605-606`, `mesh.js:975-976`, `mesh.js:993`), the
current tunnel state honestly reads healthy, degraded, or down
beside uptime (`mesh.js:1281`), and agent summaries honestly
count healthy, degraded, and down and offer each count as a
filterable state (`meshtabs.js:1242-1254`, `meshtabs.js:1341`).
Yet no surface names which counted subjects failed which
criteria, whether disabled is unhealthy or excluded, how long
the failure has held, or what recovery requires, so counted,
failing, excluded, and unhealthy-unknown are one number apart;
one degraded colour even falls back to a literal hex beside
the token (`meshtabs.js:1491`).

Cluster eligibility, alerting, and absence are the fourth
dialect, no-healthy announced and the account left unstated.
Cluster states honestly distinguish Healthy, Degraded, and No
Healthy Server (`app.js:10986`), alerting honestly offers a
degraded-to-healthy transition toggle (`index.html:3332`,
`app.js:5517`, `app.js:5524`), a diagnostics summary honestly
reads that everything checks out and the tunnel is healthy
when there are no findings (`app.js:8293`), and the alert
summary honestly distinguishes Unknown when alerts cannot load
and Not monitored when monitoring is off from Healthy with no
open alerts (`app.js:12380-12387`). Yet no surface names the
criteria a subject failed, whether No Healthy Server means
every subject unhealthy or merely none eligible, the permitted
staleness, or the evidence that closes the interval, so
ineligible, failing, unalerted, unmonitored, and
unhealthy-unknown are one transition apart and an absence
reads as proof. `title=` appears 117 times across the checked
files.

## 3. The unhealthy contract

- **Unhealthy must earn its authority.** A subject is presented
  as unhealthy only at a strength that names a real,
  Backend-published identity, subject, baseline, criteria,
  function at issue, scope, evidence, freshness, duration, exit
  criteria, exclusions, evidence gaps, residual risk, and
  closure rules, and a manager verdict records why that
  variant, rather than a warn or err badge, a not-unhealthy aggregate, a
  health score, or direct labelling, carries the meaning.
  Unhealthy presentation never creates a baseline, criterion,
  function, evidence rule, freshness limit, duration, exit
  criterion, exclusion, or unhealthy eligibility Backend did not
  publish, never declares failure from one warn or err badge, silence,
  delay, or repeated attempts, never extends one account to a
  neighbouring connection, session, cache entry, engine, or
  record, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a silent
  push or refresh alone. Presenting an aggregate as measured
  health, no open alerts as its failing account, silence as
  failed function, a recovering account as already unhealthy, no
  record as zero or full failure, and an unknown subject as
  nobody are forbidden.
- **One family, named variants, declared semantics.** Unhealthy
  is exactly one of: agent unhealthy (published failing state for
  a named agent against its baseline and criteria, function
  served, and refusal consequences, with revoked permanent
  refusal declared apart); tunnel unhealthy (published serving
  state for a named tunnel or topology link, with failover
  eligibility, forwarding, degraded, and down declared apart);
  credential unhealthy (published failing state for a named
  credential path against its baseline, criteria, exit
  criteria, and refusal consequences); engine unhealthy
  (published failing state for a named engine, core, or
  service, against its baseline, duration, and refusal
  consequences); panel unhealthy (published failing state of the
  panel's own function, expected restart pause declared apart
  from measured failure); record unhealthy (published serving
  state for a named record or subject, against its baseline,
  evidence gaps, and refusal consequences); or not unhealthy,
  declared as such (unhealthy unknown, in words). Each variant
  states its subject, baseline, criteria, function at issue,
  scope, evidence, freshness, duration, exit criteria, and
  closure in the same declaration and is never a second badge,
  count, or refresh button in unhealthy clothing.
- **Unhealthy, degraded, down, recovering, not-monitored, and
  unhealthy-unknown are six facts.** A subject failing its
  criteria now, a subject presently reduced, a subject not
  serving at all, a subject recovering toward the baseline, a
  subject whose monitoring is off, and a subject whose unhealthy
  state was never published are each named in words and never
  collapsed into one dash, zero, pill, dot, toast, or absence.
  Planned, unplanned, excluded, partial, total, open-ended,
  refused, queued, waiting, remaining, recurred, superseded,
  expired, closed, shared, stale, and unreported are distinct
  further facts, unhealthy is never dressed as safe or as failed
  without the published rule, and unhealthy never masks its mode — degraded,
  down, cut, expired, revoked, or not-serving — those facts are
  named beside it.
- **One subject, one unhealthy rule.** The same subject keeps one
  declared baseline, criteria, function at issue, evidence rule,
  freshness limit, duration, exit criteria, and exclusion rule
  on card, table, chart, list, tooltip, and copied report, or
  the difference is a declared variant with its rule named in
  words where the values are compared. An not-unhealthy aggregate
  beside a subject judged degraded, an exit criterion beside
  the subject it later bounds never named, a warn or err badge beside
  its subject, and a subject named on one surface and reversed
  on another are forbidden without that declaration; `title`
  alone is never the unhealthy account.
- **Unhealthy is a Backend fact, and says so.** A subject,
  baseline, criteria, function at issue, evidence, freshness,
  duration, and exit criterion run on the exact
  Backend-published clock, samples, and criteria, never on a
  browser timer, a string comparison of loaded reports, a
  source enum the browser maps to a friendlier word, or a
  unhealthy subject, and the surface names that basis — and what
  backing up, restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to later
  health — in words where an unhealthy label could appear to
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
  silently swallowed fetch; a failed unhealthy read names the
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
  stated once; the same subject is never unhealthy on one
  surface, merely degraded on another, and absent on a third
  without a verdict recording why. Acting on an unhealthy state
  states whether it declares, refuses, queues, bounds, closes,
  or deletes, what evidence it re-reads, and what stop and
  rollback do to the account, before the operator commits; a
  destructive refusal or closure confirms with focus on Cancel
  and names the subject it keeps out.
- **Unhealthy is a promise kept in words.** A subject, baseline,
  criterion, function at issue, evidence rule, freshness limit,
  duration, exit criterion, or exclusion rule is never changed
  without the old and new rules both named in words before the
  change; a partial failure names which subjects serve to
  criteria and which do not, an empty or invalid unhealthy field
  is refused in words, never parsed as no subject, unlimited
  failure, off, or a default, and a refused, failed, or closed
  unhealthy account is a named state, never a silent absence. A
  declared unhealthy state is part of the value: card, table,
  chart, list, and copied report carry one subject under one
  declared unhealthy rule, and unhealthy presentation never turns a
  unhealthy-unknown account into a verdict or a pending
  confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, baseline, criteria, function
  served, evidence, freshness, duration, exit criteria, and
  state; agent unhealthy names its subject and baseline, tunnel
  unhealthy its subject and eligibility-versus-forwarding-versus-
  degraded-versus-down apart, credential unhealthy its subject
  and former scope apart, engine unhealthy its subject and
  template-versus-live apart, panel unhealthy its expected and
  measured apart, record unhealthy its subject and evidence gap,
  and a secret beside an unhealthy-bearing surface is never
  unhealthy text. Unhealthy is never auto-corrected by a decision;
  forcing an unhealthy declaration, refusal, or closure is a
  separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Unhealthy text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Unhealthy,
  degraded, down, recovering, not-monitored, unhealthy-unknown,
  warning, and critical states are never carried by accent
  colour, badge, dot, ring, glyph, or disabled styling alone;
  the state reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical unhealthy values stay one token
  isolated in `<bdi>` under Q4, subject and baseline words stay
  with them, and no mirroring reverses subject and scope, giver
  and receiver, before and after, start and end, baseline and
  criteria, Iran and foreign, inside and outside the tunnel, or
  download and upload. Fixed agent order under D4 is never
  re-sorted by an unhealthy state.
- **Unhealthy keeps its identity and actions.** Each
  unhealthy-bearing subject or verdict names its subject in
  words, its baseline, criteria, function at issue, evidence,
  freshness, duration, and exit criteria are stated beside it
  and never by colour or glyph alone, and any action inside or
  beside an unhealthy-bearing surface is a real control keeping
  the 32px fine-pointer and 44px touch floors. No unhealthy
  option, subject, scope, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A unhealthy-bearing subject
  wraps with its surface without clipping subject, baseline,
  criteria, function at issue, evidence, freshness, duration,
  exit criteria, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating unhealthy surface is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  unhealthy identity and state survive in system colours and
  words; under reduced-motion, an unhealthy-bearing word still
  updates in words without moving content or implying an
  account that has not been accepted.

## 4. Proposal gate

Every unhealthy change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a warn or err badge,
a not-unhealthy aggregate, an unhealthy account, a health score,
or direct labelling cannot carry the meaning as well; the
unhealthy identity, subject, baseline, scope, criteria, function
served, evidence, freshness, duration, exit criteria,
exclusions, evidence gaps, residual risk, refusal, closure,
and coverage semantics as published by Backend, including what
happens on loss, pending, partial failure, refusal, open-ended
exposure, rollback, and re-verification and when the unhealthy
state takes effect; the variant and its presentation pattern
and not-unhealthy/unhealthy/degraded/down/recovering/closed/
refused/not-monitored/unhealthy-unknown rule; the surfaces and
sections affected; the unhealthy and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; unhealthy wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing unhealthy to fake a declared
account, hide an outcome, overwrite an account silently, spend
a confirmation window silently, declare a value without its
exit criteria, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned unhealthy account
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Unhealthy proof, every change

Proof is per surface, never per unhealthy state in isolation, in
FA and EN, light and dark.

- Every unhealthy state actually takes effect with its declared
  variant and semantics: the declared subject, baseline,
  criteria, function at issue, evidence, freshness, duration, and
  exit criteria are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The unhealthy state is announced with its subject and state;
  subject, baseline, unhealthy, degraded, down, recovering,
  not-monitored, failed, and unhealthy-unknown read in words, and
  empty, loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied zero, a
  hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects unhealthy,
  at the criteria edge, at the freshness edge, at the duration
  edge, planned, unplanned, excluded, recovering, no samples,
  monitoring off, and across a recurrence render the declared
  state, verdict, and label, an unhealthy claim follows exactly
  the declared rule, a partial failure names every subject's
  outcome, confirmation expiry rolls back in words, a failed
  read names which part of the account still stands, and one
  subject keeps one unhealthy rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  baseline/criteria, start/end, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, baseline,
  criterion, function at issue, evidence, freshness, duration,
  exit criterion, closure, consequence, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the unhealthy
  state; removing colour and badge styling loses no
  information.
- Focus preserves update and re-render; unhealthy controls are
  reachable by keyboard with effect announced, a destructive
  unhealthy action or closure confirms with focus on Cancel, and
  an unhealthy change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  unhealthy-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass. Green
CI alone is never unhealthy acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared unhealthy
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
  of 62 keys are wired today. Unhealthy state and empty text
  follow the same rule; no unhealthy or state word is baked into
  markup in one language only, and the FA renderings
  of neighbouring failure labels are reconciled through that one system,
  never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A subject unhealthy inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:259`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No unhealthy change
  waives either gate; a destructive action beside a
  unhealthy-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no unhealthy label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection unhealthy pattern is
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
one unhealthy score. A unhealthy change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, baseline, scope, criteria, function at issue,
evidence, freshness, duration, exit criteria, exclusions,
evidence gaps, residual risk, refusal, closure, and identity
in words, C4 unhealthy state, outcome, consequence, and named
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
identity, unhealthy state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries health-enum, fleet-remainder, tunnel-count,
and cluster-eligibility-alert-absence dialects with no declared
identity, subject, baseline, criteria, function at issue, scope,
evidence, freshness, duration, exit criteria, exclusions,
evidence gaps, or residual risk, a not-unhealthy aggregate with
no excluded subject beside it, an unhealthy count with no served
function beside it, neighbouring failure labels with no unhealthy word, and
unreported counterparts rendered as the same absence as no
subject unhealthy, with unknown, loading, and failed collapsed
into dashes, absence, unhealthy parties, or swallowed reads and
no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| UHL1 | Manager verdict adopting this unhealthy process | Manager, UI/UX |
| UHL2 | One unhealthy family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| UHL3 | Identity, subject, baseline, scope, criteria, function at issue, evidence, freshness, duration, exit criteria, exclusions, evidence gaps, residual risk, refusal, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| UHL4 | Subject identity, scope, and baseline in words beside the unhealthy-bearing form, never a bare number or badge | Frontend #1, QA |
| UHL5 | Unknown, loading, and failed unhealthy states named | Frontend #2, Backend |
| UHL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| UHL7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| UHL8 | Unhealthy state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| UHL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| UHL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next health-enum, fleet-aggregate,
tunnel-count, cluster-state, alerting, degraded-state, fallback, failover,
repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, baseline, criteria, function at issue,
evidence, freshness, duration, exit criteria, and exclusions
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
