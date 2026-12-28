# Degraded process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (degraded presentation, naming,
degraded variants, identity/subject/baseline/entry-condition/
reduced-mode/preserved-function/lost-function/scope/duration/
exit-path/evidence/residual/refusal presentation, keyboard and
touch behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs the degraded state itself: the
published condition in which a named subject still serves a named
function, but at a named reduction from a named baseline — with a
published identity, subject, baseline, entry condition, reduced
mode, preserved function, lost or reduced function, scope, start,
duration or expiry, exit or recovery criteria, what is excluded
and why, evidence gaps, the clock and source, and residual harm.
It is distinct from down, offline, and outage, where the named
function is not serving at all; from failover and fallback, a
substitution that may cause, mask, or end a degraded state but is
not the reduction itself; from resilience, preserved function
through disruption, which a degraded state may evidence but never
proves alone; from reliability, availability, durability, and
stability, accounts a degraded interval may affect but is not;
from uptime and downtime, measured time and its loss; from
redundancy, spare capacity whose loss may or may not reduce
function; from backup, restore, repair, and rollback, response
actions rather than the reduced state; from health, score,
rating, and recommendation, judgements that may consume the
degraded state but are not its account; from an incident,
episode, course, onset, prodrome, aura, flare, exacerbation,
deterioration, decline, relapse, recurrence, remission,
recovery, convalescence, rehabilitation, and chronicity, the
shape of a condition over time; from prediction and forecast,
likelihood without this subject's observed entry condition; and
from threshold crossing, spike, alert, offline label, last-seen
age, loss, jitter, and flapping, none of which by itself proves
function was reduced, preserved, or recovered. Degraded governs
the reduction itself: the identity, subject, baseline, entry
condition, reduced mode, preserved function, lost function,
scope, duration, exit criteria, exclusions, evidence, residual
harm, refusal, and closure. A warn badge was not necessarily a
governed degraded state, a remainder after healthy and down were
counted was not necessarily a measured reduction, a degraded
count was not necessarily a named subject, an alert toggle was
not necessarily an entry rule, a dash for no samples was not
zero or total degradation, an online label was not full
function, and silence, delay, repeated attempts, or an
unverified override never prove reduction, preservation,
recovery, its end, or its closure by themselves; that judgement
is published, never assumed, and degraded is never dressed as
down alone, failover alone, fallback alone, resilience alone,
reliability alone, availability alone, durability alone,
stability alone, redundancy alone, health alone, a score alone,
an outage alone, an incident alone, a whole course, a
prediction, recovery, or a cure. It changes no surface,
implements nothing, declares no degraded state, and claims no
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
| Degraded presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared degraded treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Degraded identity, subject, baseline, entry condition, reduced mode, preserved function, lost function, scope, duration, exit criteria, exclusions, evidence gaps, residual harm, refusal, closure, and degraded eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a degraded state on its own say-so, and no
owner treats another owner's silence as proof of degradation or
of its absence. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task explicitly
expands scope. Backend publishes the identity, subject, baseline,
entry condition, reduced mode, preserved function, lost
function, scope, duration, exit criteria, exclusions, evidence,
residual, refusal, and closure rules; UI/UX states how
not-degraded, normal, degraded, recovering, recovered, closed,
refused, and degraded-unknown are presented, named, and reached.
Neither may invent the other's half: degraded presentation never
states a baseline, entry condition, reduced mode, preserved
function, lost function, duration, exit criterion, exclusion, or
degraded state Backend did not publish, and no surface presents
a warn badge, a remainder count, an alert toggle, or a score as
a measured degraded state in a way another surface contradicts.
A secret beside a degraded-bearing surface is never degraded
text, and no credential, token, or private key is ever rendered
to prove whose degraded state it is.

## 2. Degraded on merged `dev` today

No degraded component ships, and the reduced state is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on
merged `dev`, `degrad` appears 63 times, `healthy` 102,
`fallback` 34, `failover` 77, `resilien` once, `recover` 21,
`watchdog` 63, `rollback` 45, `repair` 29, `restore` 107, and
`backup` 139, while `unhealthy`, `redundan`, `reliability`,
`availability`, `incident`, and `forced-colors` appear zero
times. Whether a word means a health enum, a fleet remainder, a
tunnel count, a cluster state, or an alert preference is carried
by adjacency and a local label, and no surface names identity,
subject, baseline, entry condition, reduced mode, preserved
function, lost function, scope, duration, exit criteria,
exclusions, evidence, residual harm, refusal, and closure
together beside the subject.

Health-enum mapping is the first dialect, the state named in
full and the reduction left local. A `DEGRADED` health value
honestly maps to warn (`app.js:1528`), a degraded health state
honestly maps to warn in the visualisation state (`app.js:1677`),
badges and rows honestly read active, degraded, or down
(`app.js:1820`, `app.js:2146`, `app.js:2376`), and the KPI
honestly reads Not set up, Healthy, Degraded, or Down
(`app.js:3191`). Yet no surface names the baseline the subject
fell from, which function is preserved or lost, when the
reduction began, or what evidence ends it, so reduced,
warn-worthy, stale, and degraded-unknown are one badge apart and
an enum reads as the account. Those local mappings are existing
presentation, never a degraded threshold invented here; entry
and exit criteria remain Backend facts.

Fleet aggregation is the second dialect, the remainder named
degraded and the subject left unstated. Fleet colours honestly
distinguish healthy, degraded, and down (`app.js:9101`), a node
honestly reads ok, warn, or down from its health
(`app.js:9133`, `app.js:9164`), and the fleet honestly reads
healthy when every member is healthy and down when every member
is down (`app.js:9145`). Yet that same rule names every other
mixture degraded (`app.js:9145`), so one reduced member, one
down member among healthy members, and a fleet-wide reduction
share one word with no preserved function, lost function, scope,
or exit criterion beside it, and a remainder reads as proof.

Tunnel and mesh counts are the third dialect, degraded counted
in full and the reduced subject left aggregate. Tunnel summaries
honestly count down, degraded, and disabled beside up
(`mesh.js:605-606`, `mesh.js:975-976`, `mesh.js:993`), a tunnel
in the degraded state honestly increments the degraded count
(`mesh.js:1049`), the current tunnel state honestly reads
healthy, degraded, or down beside uptime (`mesh.js:1281`),
agent summaries honestly count healthy, degraded, and down and
offer the degraded count as a filterable state
(`meshtabs.js:1242-1254`, `meshtabs.js:1341`), and topology
honestly labels healthy, degraded, down, and disabled apart
(`topology.js:1547-1548`). Yet no surface names which function
each counted subject lost, how far below baseline it serves,
how long the reduction has lasted, or what recovery requires,
so counted, reduced, recovering, and degraded-unknown are one
number apart; one degraded colour even falls back to a literal
hex beside the token (`meshtabs.js:1491`).

Cluster, alerting, and naming are the fourth dialect, the
transition announced and the account left unstated. Cluster
states honestly distinguish Healthy, Degraded, and No Healthy
Server (`app.js:10986`) and pool kinds honestly map degraded
and forward to warn (`app.js:11550`), alerting honestly offers
a degraded-to-healthy transition toggle (`index.html:3332`,
`app.js:5517`, `app.js:5524`), and FA copy honestly names the
state both weak and reduced-quality in different dictionaries
(`i18n-fa.js:1093`, `i18n-fa.js:1899`, `i18n-fa.js:1928`,
`i18n-fa.js:3632`, `mesh.js:165`, `mesh.js:192`). Yet no
surface names the entry condition the toggle watches, the
minimum function still served, the permitted duration, or the
evidence that closes the interval, so alerted, reduced,
recovered, and degraded-unknown are one transition apart and a
preference reads as proof. `title=` appears 117 times across
the checked files.

## 3. The degraded contract

- **Degraded must earn its authority.** A subject is presented
  as degraded only at a strength that names a real,
  Backend-published identity, subject, baseline, entry
  condition, reduced mode, preserved function, lost function,
  scope, duration, exit criteria, exclusions, evidence gaps,
  residual harm, and closure rules, and a manager verdict
  records why that variant, rather than a warn badge, a
  remainder count, a health score, or direct labelling, carries
  the meaning. Degraded presentation never creates a baseline,
  entry condition, reduced mode, duration, exit criterion,
  exclusion, or degraded eligibility Backend did not publish,
  never declares degradation from one warn badge, silence,
  delay, or repeated attempts, never extends one account to a
  neighbouring connection, session, cache entry, engine, or
  record, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a silent
  push or refresh alone. Presenting a remainder as measured
  degradation, a warn badge as its recovered account, silence
  as recovered function, a recovering account as already
  closed, no record as zero or total degradation, and an
  unknown subject as nobody are forbidden.
- **One family, named variants, declared semantics.** Degraded
  is exactly one of: agent degraded (published reduction for a
  named agent against its baseline, preserved and lost
  function, and refusal consequences, with revoked permanent
  refusal declared apart); tunnel degraded (published
  reduction for a named tunnel or topology link, with failover,
  forwarding, and down declared apart); credential degraded
  (published reduction for a named credential path through
  narrowing, expiry pressure, or repeated refusal, against its
  baseline, exit criteria, and refusal consequences); engine
  degraded (published reduction for a named engine, core, or
  service, against its baseline, duration, and refusal
  consequences); panel degraded (published reduction of the
  panel's own function, expected restart pause declared apart
  from measured reduction); record degraded (published
  reduction for a named record or subject, against its
  baseline, evidence gaps, and refusal consequences); or not
  degraded, declared as such (degraded unknown, in words). Each
  variant states its subject, baseline, entry condition,
  reduced mode, preserved function, lost function, scope,
  duration, exit criteria, and closure in the same declaration
  and is never a second badge, count, or refresh button in
  degraded clothing.
- **Normal, degraded, recovering, recovered, down, and
  degraded-unknown are six facts.** A subject serving at its
  baseline now, a subject presently reduced, a subject
  recovering toward the baseline, a subject proven recovered
  within its exit rule, a subject not serving at all, and a
  subject whose degraded state was never published are each
  named in words and never collapsed into one dash, zero, pill,
  dot, toast, or absence. Planned, unplanned, excluded,
  partial, total, open-ended, refused, queued, waiting,
  remaining, recurred, superseded, expired, closed, shared,
  and unreported are distinct further facts, degraded is never
  dressed as safe or as failed without the published rule, and
  degraded never masks down, cut, expired, revoked, or
  not-serving — those facts are named beside it.
- **One subject, one degraded rule.** The same subject keeps one
  declared baseline, entry condition, reduced mode, preserved
  function, lost function, duration, exit criteria, and
  exclusion rule on card, table, chart, list, tooltip, and
  copied report, or the difference is a declared variant with
  its rule named in words where the values are compared. A
  fleet remainder beside a subject judged normal, an exit
  criterion beside the subject it later bounds never named, a
  warn badge beside its subject, and a subject named on one
  surface and reversed on another are forbidden without that
  declaration; `title` alone is never the degraded account.
- **Degraded is a Backend fact, and says so.** A subject,
  baseline, entry condition, reduced mode, preserved function,
  lost function, duration, and exit criterion run on the exact
  Backend-published clock, samples, and criteria, never on a
  browser timer, a string comparison of loaded reports, a
  source enum the browser maps to a friendlier word, or a
  degraded subject, and the surface names that basis — and what
  backing up, restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to later
  reduction — in words where a degraded label could appear to
  contradict the evidence. Baselines, entry conditions, reduced
  modes, preserved and lost function, durations, exit
  criteria, and exclusions are Backend facts and are never
  decided by a browser percent, a list length, a chart rescale,
  or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported subject, baseline, entry condition, reduced mode,
  preserved function, lost function, duration, exit criterion,
  exclusion, or evidence is named in words and never a bare
  dash, a hidden hint, an empty plan, a subject the browser
  supplies, or a silently swallowed fetch; a failed degraded
  read names the failure, which part of the account still
  stands, and the retry, and never leaves a stale verdict
  dressed as current. State text follows the single copy
  system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — agent surface with subject, baseline,
  and refusal consequences reachable, tunnel surface with
  subject, failover, forwarding, and down declared apart,
  engine surface with subject, template-versus-live declared,
  panel surface with expected and measured declared apart, or
  record surface with subject, evidence gap, and refusal
  reachable — with its keyboard model stated once; the same
  subject is never down on one surface, merely degraded on
  another, and absent on a third without a verdict recording
  why. Acting on a degraded state states whether it declares,
  refuses, queues, reduces, bounds, recovers, closes, or
  deletes, what evidence it re-reads, and what stop and
  rollback do to the account, before the operator commits; a
  destructive refusal or closure confirms with focus on Cancel
  and names the subject it keeps out.
- **Degraded is a promise kept in words.** A subject, baseline,
  entry condition, reduced mode, preserved function, lost
  function, duration, exit criterion, or exclusion rule is
  never changed without the old and new rules both named in
  words before the change; a partial degradation names which
  subjects reduced and which did not, an empty or invalid
  degraded field is refused in words, never parsed as no
  subject, unlimited degradation, off, or a default, and a
  refused, failed, or closed degraded account is a named state,
  never a silent absence. A declared degraded state is part of
  the value: card, table, chart, list, and copied report carry
  one subject under one declared degraded rule, and degraded
  presentation never turns a degraded-unknown account into a
  verdict or a pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, baseline, entry condition,
  reduced mode, preserved function, lost function, duration,
  exit criteria, and state; agent degraded names its subject
  and baseline, tunnel degraded its subject and
  failover-versus-forwarding-versus-down apart, credential
  degraded its subject and former scope apart, engine degraded
  its subject and template-versus-live apart, panel degraded
  its expected and measured apart, record degraded its subject
  and evidence gap, and a secret beside a degraded-bearing
  surface is never degraded text. Degraded is never
  auto-corrected by a decision; forcing a degraded declaration,
  refusal, recovery, or closure is a separate, confirmed
  operator action on the exact subject and account.
- **Type and colour come from tokens only.** Degraded text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Normal, degraded,
  recovering, recovered, down, degraded-unknown, warning, and
  critical states are never carried by accent colour, badge,
  dot, ring, glyph, or disabled styling alone; the state reads
  in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical degraded values stay one token
  isolated in `<bdi>` under Q4, subject and baseline words stay
  with them, and no mirroring reverses subject and scope, giver
  and receiver, before and after, start and end, baseline and
  reduced mode, Iran and foreign, inside and outside the
  tunnel, or download and upload. Fixed agent order under D4 is
  never re-sorted by a degraded state.
- **Degraded keeps its identity and actions.** Each
  degraded-bearing subject or verdict names its subject in
  words, its baseline, entry condition, reduced mode, preserved
  function, lost function, duration, and exit criteria are
  stated beside it and never by colour or glyph alone, and any
  action inside or beside a degraded-bearing surface is a real
  control keeping the 32px fine-pointer and 44px touch floors.
  No degraded option, subject, scope, or rollback path is
  reachable only by hover or `title`.
- **Size and survival are declared.** A degraded-bearing
  subject wraps with its surface without clipping subject,
  baseline, entry condition, reduced mode, preserved function,
  lost function, duration, exit criteria, closure, consequence,
  or actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating degraded
  surface is a named variant with a keyboard-reachable path to
  the full declaration, never an omitted row alone. In
  forced-colors, degraded identity and state survive in system
  colours and words; under reduced-motion, a degraded-bearing
  word still updates in words without moving content or
  implying an account that has not been accepted.

## 4. Proposal gate

Every degraded change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a warn badge, a
remainder count, a degraded account, a health score, or direct
labelling cannot carry the meaning as well; the degraded
identity, subject, baseline, scope, entry condition, reduced
mode, preserved function, lost function, duration, exit
criteria, exclusions, evidence gaps, residual harm, refusal,
closure, and coverage semantics as published by Backend,
including what happens on loss, pending, partial degradation,
refusal, open-ended exposure, rollback, and re-verification and
when the degraded state takes effect; the variant and its
presentation pattern and
not-degraded/normal/degraded/recovering/recovered/closed/
refused/degraded-unknown rule; the surfaces and sections
affected; the degraded and call-site denominator counted on
merged `dev` before the change, script-injected markup included;
degraded wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that
will move; and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not accepted.
Repurposing degraded to fake a declared account, hide an
outcome, overwrite an account silently, spend a confirmation
window silently, declare a value without its exit criteria, or
carry state is forbidden. No data, state, rule, or effect is
invented here; an unreturned degraded account stays unbuilt. A
proposal without a manager verdict changes nothing and receives
no credit; a pending pull request never moves a tally.

## 5. Degraded proof, every change

Proof is per surface, never per degraded state in isolation, in
FA and EN, light and dark.

- Every degraded state actually takes effect with its declared
  variant and semantics: the declared subject, baseline, entry
  condition, reduced mode, preserved function, lost function,
  duration, and exit criteria are present at that call site,
  verified in the rendered layout, not assumed from the control
  name.
- The degraded state is announced with its subject and state;
  subject, baseline, degraded, recovering, recovered, down,
  failed, and degraded-unknown read in words, and empty,
  loading, and failed states are named, never an exact value, a
  bare dash, a bare question mark, a supplied zero, a hidden
  hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects normal,
  at the entry edge, at the duration edge, planned, unplanned,
  excluded, recovering, no samples, and across a recurrence
  render the declared state, verdict, and label, a degraded
  claim follows exactly the declared rule, a partial
  degradation names every subject's outcome, confirmation
  expiry rolls back in words, a failed read names which part of
  the account still stands, and one subject keeps one degraded
  rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  baseline/reduced, start/end, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, baseline,
  entry condition, reduced mode, preserved function, lost
  function, duration, exit criterion, closure, consequence, or
  action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  degraded state; removing colour and badge styling loses no
  information.
- Focus preserves update and re-render; degraded controls are
  reachable by keyboard with effect announced, a destructive
  degraded action or closure confirms with focus on Cancel, and
  a degraded change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  degraded-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass. Green
CI alone is never degraded acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared degraded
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
  of 62 keys are wired today. Degraded state and empty text
  follow the same rule; no degraded or state word is baked into
  markup in one language only, and the two FA renderings of the
  degraded label are reconciled through that one system, never
  by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A subject degraded
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:259`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No degraded change
  waives either gate; a destructive action beside a
  degraded-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no degraded label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection degraded pattern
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
one degraded score. A degraded change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, baseline, scope, entry condition, reduced
mode, preserved function, lost function, duration, exit
criteria, exclusions, evidence, residual harm, refusal,
closure, and identity in words, C4 degraded state, outcome,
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
identity, degraded state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries health-enum, fleet-remainder, tunnel-count, and
cluster-alert-naming dialects with no declared identity,
subject, baseline, entry condition, reduced mode, preserved
function, lost function, duration, exit criteria, exclusions,
evidence, or residual harm, a fleet remainder named degraded
with no reduced subject beside it, a degraded count with no
lost function beside it, two FA renderings of one label, and
unreported counterparts rendered as the same absence as no
subject reduced, with unknown, loading, and failed collapsed
into dashes, absence, degraded parties, or swallowed reads and
no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DGD1 | Manager verdict adopting this degraded process | Manager, UI/UX |
| DGD2 | One degraded family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DGD3 | Identity, subject, baseline, scope, entry condition, reduced mode, preserved function, lost function, duration, exit criteria, exclusions, evidence, residual harm, refusal, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| DGD4 | Subject identity, scope, and baseline in words beside the degraded-bearing form, never a bare number or badge | Frontend #1, QA |
| DGD5 | Unknown, loading, and failed degraded states named | Frontend #2, Backend |
| DGD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DGD7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| DGD8 | Degraded state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DGD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DGD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next health-enum, fleet-aggregate,
tunnel-count, cluster-state, alerting, fallback, failover,
repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, baseline, entry condition, reduced mode,
preserved function, lost function, duration, exit criteria, and
exclusions apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains
last, after a recount.
