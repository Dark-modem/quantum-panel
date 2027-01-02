# Fallback process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (fallback presentation, naming,
fallback variants,
identity/subject/primary/trigger/fallback-target/preserved-function/
lost-function/scope/duration/return-path/evidence/residual/refusal
presentation, keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs fallback
itself: the published substitution of a named fallback target,
value, path, surface, or mode for a named primary when a named
trigger condition holds — with a published identity, subject,
primary, trigger, fallback target, preserved function, lost or
reduced function, scope, start, duration or expiry, return path to
the primary, what is excluded and why, evidence gaps, the clock and
source, and residual harm. It is distinct from failover, switching
service to another provider or server, which may use a fallback but
is not every fallback; from resilience, preserved function through
disruption, which a fallback may support but never proves alone;
from reliability, availability, durability, and stability, accounts
a fallback may affect but is not; from uptime, downtime, and
outage, measured time and its loss; from degradation, reduced
service whose substitution may or may not be declared; from
redundancy, spare capacity that may never be substituted; from
backup, restore, repair, and rollback, response actions rather
than the substitution itself; from a default, a preselected value
with no primary failure; from a recommendation or suggestion, an
option offered rather than substituted; from health, score,
rating, and recommendation, judgements that may consume fallback
but are not the account; from an incident, episode, course, onset,
prodrome, aura, flare, exacerbation, deterioration, decline,
relapse, recurrence, remission, recovery, convalescence,
rehabilitation, and chronicity, the shape of a condition over
time; from prediction and forecast, likelihood without this
subject's observed trigger; and from threshold crossing, spike,
alert, offline label, last-seen age, loss, jitter, and flapping,
none of which by itself proves a substitution happened, preserved
function, or returned. Fallback governs substitution itself: the
identity, subject, primary, trigger, fallback target, preserved
function, lost function, scope, duration, return path, exclusions,
evidence, residual harm, refusal, and closure. A legacy toast was
not necessarily a governed fallback, a dashboard shown after a
refresh was not necessarily the primary restored, a clipboard
prompt was not necessarily equivalent copy, an unassigned bucket
was not necessarily a measured subject, a fallback template was
not necessarily the agent's live schema, a degraded badge was not
a declared substitution, a dash for no samples was not zero or
total fallback, an online label was not the primary serving, and
silence, delay, repeated attempts, or an unverified override never
prove substitution, preservation, return, its end, or its closure
by themselves; that judgement is published, never assumed, and
fallback is never dressed as failover alone, resilience alone,
reliability alone, availability alone, durability alone,
stability alone, redundancy alone, health alone, a score alone,
an outage alone, an incident alone, a whole course, a prediction,
recovery, or a cure. It changes no surface, implements nothing,
declares no fallback, and claims no sign-off. Open pull requests
are pending and receive no credit; only merged `dev` evidence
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
| Fallback presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared fallback treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Fallback identity, subject, primary, trigger, fallback target, preserved function, lost function, scope, duration, return path, exclusions, evidence gaps, residual harm, refusal, closure, and fallback eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares fallback on its own say-so, and no owner treats
another owner's silence as proof of fallback or of its absence.
QA only verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope. Backend
publishes the identity, subject, primary, trigger, fallback
target, preserved function, lost function, scope, duration,
return path, exclusions, evidence, residual, refusal, and closure
rules; UI/UX states how no-fallback, primary-serving,
fallback-armed, fallback-active, returning, returned, closed,
refused, and fallback-unknown are presented, named, and reached.
Neither may invent the other's half: fallback presentation never
states a primary, trigger, fallback target, preserved function,
lost function, duration, return path, exclusion, or fallback
Backend did not publish, and no surface presents a legacy surface,
a cached value, a template, a degraded badge, or a backup as a
measured fallback in a way another surface contradicts. A secret
beside a fallback-bearing surface is never fallback text, and no
credential, token, or private key is ever rendered to prove whose
fallback it is.

## 2. Fallback on merged `dev` today

No fallback component ships, and substitution is rebuilt surface
by surface from competing dialects. Across the twenty-one panel
script, markup, and style files checked on merged `dev`,
`fallback` appears 34 times, `failover` 77, `degrad` 63,
`resilien` once, `recover` 21, `auto-restart` 15, `watchdog` 63,
`rollback` 45, `repair` 29, `restore` 107, and `backup` 139,
while `redundan`, `adapt`, `absorb`, `withstand`, `shock`,
`stress`, `self-heal`, `reliability`, `availability`, `incident`,
and `forced-colors` appear zero times and `disrupt` once. Whether
a word means a legacy surface, a cached or legacy value, a typed
template, a reduced service, a restored copy, or the substitution
itself is carried by adjacency and a local label, and no surface
names identity, subject, primary, trigger, fallback target,
preserved function, lost function, scope, duration, return path,
exclusions, evidence, residual harm, refusal, and closure
together beside the subject.

Legacy surface and clipboard fallbacks are the first dialect,
substitution named in code and equivalence left local. A missing
toast container honestly falls back to a legacy toast
(`app.js:28`), tab survival through the URL hash is honestly
best-effort with the dashboard as the fallback (`app.js:446`),
preferences written before the rebrand honestly live under the
old key as a legacy fallback (`index.html:20`), and universal
clipboard copy honestly offers legacy `execCommand` and prompt
fallbacks when the clipboard API fails (`app.js:10637-10675`).
Yet no surface names which primary failed, what function the
legacy surface preserves or loses, how long the substitution
lasts, or what evidence proves return to the primary, so
substituted, equivalent, degraded, and fallback-unknown are one
label apart and a legacy path reads as the account.

Data-source and bucket fallbacks are the second dialect, source
substitution named case by case. An endpoint honestly remains a
compatibility fallback, never a reason to invent GRE/FRP
(`app.js:1494`), legacy traffic, history, and connections are
honestly never a fallback for server readings (`app.js:3265`),
the unassigned bucket is honestly only a fallback for a live
tunnel outside every named group (`app.js:8614`), and a fallback
version comparison honestly cannot decide alone (`app.js:13162`).
Yet no surface names the trigger that admits the substitute
source, the freshness or scope it preserves, what it must never
replace, or when the primary source resumes, so measured,
substituted, stale, and fallback-unknown are one absence apart
and a bucket reads as proof. Those local source rules are
existing presentation, never a fallback threshold invented here;
trigger and source eligibility remain Backend facts.

Template and identity fallbacks are the third dialect, typed
substitutes named and live truth left unstated. The wizard
honestly unions schema-derived fields with the panel's typed
fallback fields (`meshtabs.js:1030-1062`), the version-and-URL
form honestly stays as the advanced/fallback path
(`meshtabs.js:3309`), an empty or unknown country honestly gets
a generic fallback globe (`topology.js:438`), and a name match
is honestly only the last fallback for node identity
(`topology.js:774`). Yet no surface names whether the template
is the agent's live schema or a substitute, which fields are
preserved or lost, when the primary schema returns, or what
evidence closes the account, so live, substituted, generic, and
fallback-unknown are one form apart and a template reads as
proof.

Cluster, degraded, and response states are the fourth dialect,
reduced service named in full and substitution left unstated.
Cluster copy honestly says failover keeps all traffic on the
first healthy server and the next takes over within seconds
(`app.js:10978`), cluster states honestly distinguish Healthy,
Degraded, No Healthy Server, Forwarded to Another Hub, Down,
Disabled, and Starting (`app.js:10985-10988`), diagnostics
honestly offer Quick Repair and Apply fix (`app.js:1029-1030`,
`app.js:8491-8495`), and update review honestly keeps the
previous binary for rollback and names a few seconds of expected
downtime (`app.js:5298-5300`). Yet no surface names the primary,
trigger, fallback target, preserved and lost function, duration,
or return path together, so forwarded, degraded-but-serving,
failed, returned, and fallback-unknown are one badge apart and a
response label reads as proof. `title=` appears 117 times across
the checked files.

## 3. The fallback contract

- **Fallback must earn its authority.** A subject is presented
  with fallback only at a strength that names a real,
  Backend-published identity, subject, primary, trigger, fallback
  target, preserved function, lost function, scope, duration,
  return path, exclusions, evidence gaps, residual harm, and
  closure rules, and a manager verdict records why that variant,
  rather than a legacy surface, a cached value, a template, a
  degraded badge, or direct labelling, carries the meaning.
  Fallback presentation never creates a primary, trigger,
  fallback target, duration, return path, exclusion, or a
  fallback eligibility Backend did not publish, never declares
  fallback from one substitution, silence, delay, or repeated
  attempts, never extends one account to a neighbouring
  connection, session, cache entry, engine, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or refresh
  alone. Presenting a legacy surface as measured fallback, a
  degraded badge as its returned account, silence as returned
  primary, a returning account as already closed, no record as
  zero or total fallback, and an unknown subject as nobody are
  forbidden.
- **One family, named variants, declared semantics.** Fallback is
  exactly one of: agent fallback (published substitution for a
  named agent's primary path, surface, or value, against its
  trigger, preserved and lost function, and refusal consequences,
  with revoked permanent refusal declared apart); tunnel fallback
  (published substitution for a named tunnel's or topology link's
  primary carrying path, with failover and forwarding declared
  apart); credential fallback (published substitution for a named
  credential path through narrowing, expiry pressure, or repeated
  refusal, against its trigger, return path, and refusal
  consequences); engine fallback (published substitution for a
  named engine's, core's, or service's primary template, path, or
  mode, against its trigger, duration, and refusal consequences);
  panel fallback (published substitution for the panel's own
  primary surface or value, expected restart pause declared apart
  from measured loss); record fallback (published substitution
  for a named record or subject, against its trigger, evidence
  gaps, and refusal consequences); or no fallback, declared as
  such (fallback unknown, in words). Each variant states its
  subject, primary, trigger, fallback target, preserved function,
  lost function, scope, duration, return path, and closure in the
  same declaration and is never a second toast, badge, or refresh
  button in fallback clothing.
- **Primary-serving, fallback-armed, fallback-active, returning,
  returned, and fallback-unknown are six facts.** A subject on its
  primary now, a subject with a declared substitute ready, a
  subject presently substituted, a subject returning toward the
  primary, a subject proven returned within its return rule, and
  a subject whose fallback was never published are each named in
  words and never collapsed into one dash, zero, pill, dot,
  toast, or absence. Planned, unplanned, excluded, partial,
  total, open-ended, refused, queued, waiting, remaining,
  recurred, superseded, expired, closed, shared, and unreported
  are distinct further facts, fallback is never dressed as safe
  or as failed without the published rule, and fallback never
  masks down, cut, expired, revoked, or not-serving — those facts
  are named beside it.
- **One subject, one fallback rule.** The same subject keeps one
  declared primary, trigger, fallback target, preserved function,
  lost function, duration, return path, and exclusion rule on
  card, table, chart, list, tooltip, and copied report, or the
  difference is a declared variant with its rule named in words
  where the values are compared. A legacy surface beside a
  subject judged primary-serving, a return path beside the
  subject it later bounds never named, a degraded badge beside
  its subject, and a subject named on one surface and reversed on
  another are forbidden without that declaration; `title` alone
  is never the fallback.
- **Fallback is a Backend fact, and says so.** A subject, primary,
  trigger, fallback target, preserved function, lost function,
  duration, and return path run on the exact Backend-published
  clock, samples, and criteria, never on a browser timer, a
  string comparison of loaded reports, a source enum the browser
  maps to a friendlier word, or a fallback subject, and the
  surface names that basis — and what backing up, restoring,
  rolling back, reconnecting, starting, cancelling, purging, or
  deleting the subject does to later substitution — in words
  where a fallback label could appear to contradict the evidence.
  Primaries, triggers, fallback targets, preserved and lost
  function, durations, return paths, and exclusions are Backend
  facts and are never decided by a browser percent, a list
  length, a chart rescale, or a refresh habit.
- **Unknown, loading, and failed are three states.** An unreported
  subject, primary, trigger, fallback target, preserved function,
  lost function, duration, return path, exclusion, or evidence is
  named in words and never a bare dash, a hidden hint, an empty
  plan, a subject the browser supplies, or a silently swallowed
  fetch; a failed fallback read names the failure, which part of
  the account still stands, and the retry, and never leaves a
  stale verdict dressed as current. State text follows the single
  copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, primary, and refusal
  consequences reachable, tunnel surface with subject, failover
  and forwarding declared apart, engine surface with subject,
  template-versus-live declared, panel surface with expected and
  measured declared apart, or record surface with subject,
  evidence gap, and refusal reachable — with its keyboard model
  stated once; the same subject is never failed on one surface,
  merely offline on another, and absent on a third without a
  verdict recording why. Acting on fallback states whether it
  declares, refuses, queues, substitutes, bounds, returns,
  closes, or deletes, what evidence it re-reads, and what stop
  and rollback do to the account, before the operator commits; a
  destructive refusal or closure confirms with focus on Cancel
  and names the subject it keeps out.
- **Fallback is a promise kept in words.** A subject, primary,
  trigger, fallback target, preserved function, lost function,
  duration, return path, or exclusion rule is never changed
  without the old and new rules both named in words before the
  change; a partial fallback names which subjects substituted and
  which did not, an empty or invalid fallback field is refused in
  words, never parsed as no subject, unlimited fallback, off, or
  a default, and a refused, failed, or closed fallback is a named
  state, never a silent absence. A declared fallback is part of
  the value: card, table, chart, list, and copied report carry
  one subject under one declared fallback rule, and fallback
  presentation never turns a fallback-unknown account into a
  verdict or a pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, primary, trigger, fallback
  target, preserved function, lost function, duration, return
  path, and state; agent fallback names its subject and primary,
  tunnel fallback its subject and failover-versus-forwarding
  apart, credential fallback its subject and former scope apart,
  engine fallback its subject and template-versus-live apart,
  panel fallback its expected and measured apart, record fallback
  its subject and evidence gap, and a secret beside a
  fallback-bearing surface is never fallback text. Fallback is
  never auto-corrected by a decision; forcing a fallback
  declaration, refusal, return, or closure is a separate,
  confirmed operator action on the exact subject and account.
- **Type and colour come from tokens only.** Fallback text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes are
  closed. Primary-serving, fallback-armed, fallback-active,
  returning, returned, fallback-unknown, warning, and critical
  states are never carried by accent colour, badge, dot, ring,
  glyph, or disabled styling alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical fallback values stay one token isolated in
  `<bdi>` under Q4, subject and primary words stay with them, and
  no mirroring reverses subject and scope, giver and receiver,
  before and after, start and end, primary and fallback, Iran
  and foreign, inside and outside the tunnel, or download and
  upload. Fixed agent order under D4 is never re-sorted by a
  fallback state.
- **Fallback keeps its identity and actions.** Each
  fallback-bearing subject or verdict names its subject in words,
  its primary, trigger, fallback target, preserved function, lost
  function, duration, and return path are stated beside it and
  never by colour or glyph alone, and any action inside or beside
  a fallback-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No fallback option, subject,
  scope, or rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A fallback-bearing subject
  wraps with its surface without clipping subject, primary,
  trigger, fallback target, preserved function, lost function,
  duration, return path, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating fallback surface is a named
  variant with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, fallback identity
  and state survive in system colours and words; under
  reduced-motion, a fallback-bearing word still updates in words
  without moving content or implying an account that has not been
  accepted.

## 4. Proposal gate

Every fallback change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a legacy
surface, a cached value, a template, a fallback account, a
degraded badge, a health score, or direct labelling cannot carry
the meaning as well; the fallback identity, subject, primary,
scope, trigger, fallback target, preserved function, lost
function, duration, return path, exclusions, evidence gaps,
residual harm, refusal, closure, and coverage semantics as
published by Backend, including what happens on loss, pending,
partial fallback, refusal, open-ended exposure, rollback, and
re-verification and when the fallback takes effect; the variant
and its presentation pattern and
no-fallback/primary-serving/fallback-armed/fallback-active/
returning/returned/closed/refused/fallback-unknown rule; the
surfaces and sections affected; the fallback and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; fallback wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned,
not accepted. Repurposing fallback to fake a declared account,
hide an outcome, overwrite an account silently, spend a
confirmation window silently, declare a value without its return
path, or carry state is forbidden. No data, state, rule, or
effect is invented here; an unreturned fallback stays unbuilt. A
proposal without a manager verdict changes nothing and receives
no credit; a pending pull request never moves a tally.

## 5. Fallback proof, every change

Proof is per surface, never per fallback in isolation, in FA and
EN, light and dark.

- Every fallback actually takes effect with its declared variant
  and semantics: the declared subject, primary, trigger, fallback
  target, preserved function, lost function, duration, and return
  path are present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The fallback is announced with its subject and state; subject,
  primary, fallback-active, returning, returned, failed, and
  fallback-unknown read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a silently
  swallowed read.
- Boundary cases are proven at the boundary: subjects
  primary-serving, at the trigger edge, at the duration edge,
  planned, unplanned, excluded, returning, no samples, and across
  a recurrence render the declared state, verdict, and label, a
  fallback claim follows exactly the declared rule, a partial
  fallback names every subject's outcome, confirmation expiry
  rolls back in words, a failed read names which part of the
  account still stands, and one subject keeps one fallback rule
  wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no primary/fallback,
  start/end, giver/receiver, sent/received, preserved/deleted, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, primary,
  trigger, fallback target, preserved function, lost function,
  duration, return path, closure, consequence, or action control
  is hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the fallback;
  removing colour and badge styling loses no information.
- Focus preserves update and re-render; fallback controls are
  reachable by keyboard with effect announced, a destructive
  fallback or closure confirms with focus on Cancel, and a
  fallback change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  fallback-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never fallback acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared fallback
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
  today. Fallback state and empty text follow the same rule; no
  fallback or state word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A subject fallback-active inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:259`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No fallback change
  waives either gate; a destructive action beside a
  fallback-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no fallback labels a surface
  fresh, stale, online, or offline from an invented comparison,
  and no bulk-selection fallback pattern is introduced under D1.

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
fallback score. A fallback change names the single denominator
it moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, primary, scope, trigger, fallback target, preserved
function, lost function, duration, return path, exclusions,
evidence, residual harm, refusal, closure, and identity in
words, C4 fallback, outcome, consequence, and named states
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
fallback and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries legacy-surface-clipboard,
data-source-bucket, template-identity, and
cluster-degraded-response dialects with no declared
identity, subject, primary, trigger, fallback target, preserved
function, lost function, duration, return path, exclusions,
evidence, or residual harm, a legacy toast with no preserved or
lost function beside it, a typed template with no live-versus-
substitute declaration, a degraded badge with no substitution
account, and unreported counterparts rendered as the same
absence as no subject substituted, with unknown, loading, and
failed collapsed into dashes, absence, fallback parties, or
swallowed reads and no forced-colors layer, while both P0 gates
and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| FLB1 | Manager verdict adopting this fallback process | Manager, UI/UX |
| FLB2 | One fallback family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| FLB3 | Identity, subject, primary, scope, trigger, fallback target, preserved function, lost function, duration, return path, exclusions, evidence, residual harm, refusal, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| FLB4 | Subject identity, scope, and primary in words beside the fallback-bearing form, never a bare number or toast | Frontend #1, QA |
| FLB5 | Unknown, loading, and failed fallback states named | Frontend #2, Backend |
| FLB6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| FLB7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| FLB8 | Fallback state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FLB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FLB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next legacy-surface, clipboard, data-source,
template, identity, cluster, degraded-state, failover, repair,
restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime,
downtime, agent-status, or tunnel-alerting change so variant,
subject, primary, trigger, fallback target, preserved function,
lost function, duration, return path, and exclusions apply from
the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
