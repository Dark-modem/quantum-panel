# Stability process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (stability presentation, naming,
stability variants,
identity/subject/function/conditions/window/sample/steadiness/departure/
numerator/denominator/exclusions/confidence/evidence/residual/refusal
presentation, keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs stability
itself: the published steadiness of a named subject or signal for a
named function within a declared tolerance, over a named accounting
window and named operating conditions — with a published identity,
subject, function, scope and conditions, accounting window, eligible
samples or exposure, steadiness criterion, departure criterion,
within-tolerance samples or exposure, the denominator they are taken
against, planned or unplanned interruptions, what is excluded and
why, censoring and evidence gaps, confidence or uncertainty where
Backend publishes it, the clock and sample source, and residual harm.
It is distinct from availability, which is readiness to serve at or
over a time and never proves samples stay within tolerance; from uptime, measured
available time; from downtime and outage, measured or published loss
of availability; from reliability, failure-free performance against eligible demands,
which is not a steadiness account; from health, score,
rating, and recommendation, judgements that may consume stability
but are not the account; from an incident, a declared operational
event requiring a coordinated response; from an episode, course,
onset, prodrome, aura, flare, exacerbation, deterioration, decline,
relapse, recurrence, remission, recovery, convalescence,
rehabilitation, and chronicity, the shape of a condition over time;
from prediction and forecast, likelihood without this subject's
observed samples; from degradation, reduced quality rather than
steadiness within a declared tolerance; and from threshold crossing, spike, peak,
trend, progress, alert, offline label, last-seen age, loss, jitter,
and flapping, none of which by itself counts within-tolerance samples
against eligible samples; and from repair, restore, or rollback,
response actions that may change later samples rather than the
account itself. Stability governs steadiness within a declared tolerance itself:
the identity, subject, function, conditions, window, eligible
samples or exposure, steadiness and departure criteria, numerator,
denominator, exclusions, censoring, confidence, clock, evidence,
residual harm, refusal, and closure. One steady probe was not
necessarily stability, one departure was not necessarily its whole
account, silence after an alert was not necessarily steadiness, a
stability meter was not a tolerance account, a stable release channel was
not measured stability, stable collection was not a steady
signal, a dash for no samples was not zero or total stability, an
online label was not a within-tolerance sample, and silence, delay,
repeated attempts, or an unverified override never prove steadiness,
its end, or its closure by themselves; that judgement is published,
never assumed, and stability is never dressed as availability
alone, uptime alone, reliability alone, health alone, a score alone,
an outage alone, an incident alone, a whole course, a prediction,
recovery, or a cure. It changes no surface, implements nothing,
declares no stability, and claims no sign-off. Open pull requests
are pending and receive no credit; only merged `dev` evidence counts.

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
| Stability presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared stability treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Stability identity, subject, function, scope and conditions, accounting window, eligible samples or exposure, steadiness and departure criteria, numerator, denominator, planned-or-unplanned, exclusions, censoring, confidence, clock and sample source, evidence gaps, residual harm, refusal, closure, retention, and stability eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares stability on its own say-so, and no owner treats
another owner's silence as proof of stability or of its absence. QA
only verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope. Backend
publishes the identity, subject, function, conditions, window,
eligible samples or exposure, steadiness and departure criteria,
numerator, denominator, planned-or-unplanned, exclusions,
censoring, confidence, clock, evidence, residual, refusal, and
closure rules; UI/UX states how no-stability, suspected,
steady, still-stable, departed, closed, refused, and
stability-unknown are presented,
named, and reached. Neither may invent the other's half: stability
presentation never states a window, sample, denominator,
exclusion, or stability Backend did not publish, and no surface
presents an online label, a last-seen age, an
expected restart pause, stability meter, or a sample gap as measured stability in a
way another surface contradicts. A secret beside a
stability-bearing surface is never stability text, and no credential,
token, or private key is ever rendered to prove whose stability it
is.

## 2. Stability on merged `dev` today

No stability component ships, and steadiness within a declared tolerance is
rebuilt surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on merged
`dev`, `reliability`, `availability`, `incident`, and
`forced-colors` appear zero times, while `reliab` appears 4 (two in
`app.js`, one in `i18n-fa.js`, one in bundled `xterm.js`), `stable`
95, `stability` 13, `health` 318, `score` 58, `uptime` 42,
`downtime` 8, `outage` 2, `duration` 14, `offline` 82, `online`
113, and `last seen` 7. Whether a word means within-tolerance
performance, readiness, measured available time, signal steadiness,
a release channel, collection quality, a health judgement, or a
score is carried by adjacency and a local label, and no surface
names identity, subject, function, conditions, window, eligible
samples or exposure, steadiness and departure criteria, numerator,
denominator, exclusions, censoring, confidence, clock, evidence,
residual harm, refusal, and closure together beside the subject.

Stability naming is the first dialect, steadiness named in full and
the tolerance account left local. A benchmark badge honestly says
"Stability first · Unmeasured methods are not ranked"
(`app.js:1023`), an engine surface honestly calls a tunnel
"High-stability" (`app.js:4072`, repeated in `topology.js:1794`
and `index.html:2321`), and a card honestly renders Speed, Stealth,
and Stability meters (`app.js:7281`, the meter scale noted at
`app.js:6881`). Yet no surface names the eligible samples, the
within-tolerance samples, the departure criterion, the window, or the
conditions behind the meter, so a qualitative steadiness claim, a
measured within-tolerance share, and stability-unknown are one label apart
and a meter reads as the account.

Loss, jitter, and unstable badges are the second dialect, failure
signs named and eligible samples left unstated. A doctor surface
honestly shows packet loss as a percent with received over sent
(`app.js:8361`) and jitter or a dash (`app.js:8362`), honestly
badges high loss above its local rule (`app.js:8368`) and
"Unstable" above its local loss-or-jitter rule (`app.js:8369`),
and honestly distinguishes no reply (`app.js:8364`). Yet no
surface names whether a probe is an eligible sample, how many
samples stayed within or departed from tolerance in the window, what was censored or
excluded, or what confidence the share carries, so one bad probe,
a failing account, and stability-unknown are one badge apart and
a threshold reads as the account. Those local badge rules are
existing presentation, never a stability threshold invented here;
departure criteria remain Backend facts.

Stable channel and stable collection are the third dialect,
channel and collection quality named and service performance left
unstated. Update surfaces honestly name the Stable channel
(`app.js:719`, `app.js:4793`, `index.html:3234`), honestly warn
that switching may replace newer development changes
(`app.js:1247`) and that beta and dev builds may be less stable
(`app.js:5271`), and usage honestly says "Since stable
collection started" (`app.js:817`, rendered at `app.js:8638`, FA
at `i18n-fa.js:3354`). Yet no surface names whether the installed
build, the agent, or the tunnel then performed its function
within tolerance, against which samples, or over which window, so
channel, collection, and stability are one adjective apart and a
release name reads as proof.

Uptime share, alerting, repair, restore, and rollback are the
fourth dialect, availability and response named in full and
steadiness within a declared tolerance before and after left unstated. A fleet
card honestly shows an uptime percent only when samples exist and
a dash otherwise (`app.js:9172`), the agents surface honestly
says revoked agents can never connect again (`app.js:642`), the
mesh surface honestly labels an operator override as unverified
(`meshtabs.js:67`, rendered in `<bdi>` at `meshtabs.js:3056`),
the tunnel notification surface honestly sends only state changes
with a minimum gap per link so a flapping tunnel cannot spam the
operator (`index.html:3328`), the watchdog honestly monitors
every minute, alerts, and optionally auto-restarts after
consecutive failures (`app.js:926`), disabled by default to
prevent CPU spike storms (`app.js:928`), the repair surface
honestly offers Quick Repair (`app.js:1029`) and Apply fix
(`app.js:8495`), network settings honestly offer Restore Previous
Settings (`app.js:6119`, `6123`), the update surface honestly
says the previous binary is kept for rollback and restored if the
new panel does not start (`app.js:5298-5299`), and the mesh
surface honestly arms a 120-second rollback with Confirm keep and
Rollback now (`mesh.js:104-107`). Yet no surface names which
samples, if any, departed from tolerance or a fix later steadied,
what was excluded as planned, or what residual harm remains
afterwards, so available, repaired, restored, rolled back,
stability closed, and stability-unknown are one absence apart
and a fix label reads as proof the account closed. `title=`
appears 117 times across the checked files.

## 3. The stability contract

- **Stability must earn its authority.** A subject is presented
  with stability only at a strength that names a real,
  Backend-published identity, subject, function, conditions,
  accounting window, eligible samples or exposure, steadiness and
  departure criteria, numerator, denominator,
  planned-or-unplanned, exclusions, clock and sample source,
  evidence gaps, residual harm, and closure rules, and a manager
  verdict records why that variant, rather than an online label,
  an offline label, a last-seen age, an expected pause, or direct
  labelling, carries the meaning. Stability presentation never
  creates a window, a sample, a steadiness or departure criterion, a
  denominator, an exclusion,
  or a stability eligibility Backend did not publish, never
  declares stability from one sample, silence, delay, or repeated
  attempts, never extends one account to a neighbouring
  connection, session, cache entry, engine, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or refresh
  alone. Presenting a stability meter as measured stability, a stable
  channel as its proven account, silence as proven steadiness, a
  still-stable account as already closed, no
  samples as zero or total stability, and an unknown subject as
  nobody are forbidden.
- **One family, named variants, declared semantics.** Stability is
  exactly one of: agent stability (published steadiness within a declared tolerance of a
  named agent inside a named window, against its steadiness and departure
  criteria, numerator, denominator, exclusions, and refusal consequences,
  with revoked permanent refusal declared apart); tunnel stability
  (published within-tolerance carrying by a named tunnel or topology link,
  with flapping summation declared apart); credential stability
  (published within-tolerance use of a named credential through
  narrowing, expiry pressure, or repeated refusal, against its
  window, denominator, and refusal consequences); engine stability
  (published within-tolerance running of a named engine, core, or service,
  against its window, denominator, and refusal consequences);
  panel stability (published steadiness within a declared tolerance of the panel itself,
  expected restart pause declared apart from measured); record
  stability (published steadiness within a declared tolerance of a named record or
  subject, against its window, evidence gaps, and refusal
  consequences); or no stability, declared as such (stability
  unknown, in words). Each variant states its subject, function, conditions, window,
  eligible samples or exposure, steadiness criterion, departure
  criterion, numerator, denominator, censoring, confidence, and
  closure in the same
  declaration and is never a second toast, badge, or refresh
  button in stability clothing.
- **Steady, suspected, proven, still-stable, departed, and
  stability-unknown are six facts.** A subject steady now,
  signs yet to meet the stability criteria, a subject proven
  within-tolerance over its window, an account still accruing, an
  account with a proven departure, and
  a subject whose stability was never published are each named in
  words and never collapsed into one dash, zero, pill, dot, toast,
  or absence. Planned, unplanned, excluded, partial, total,
  open-ended, refused, queued, waiting, remaining, recurred,
  superseded, expired, closed, shared, and unreported are distinct
  further facts, stability is never dressed as safe or as departed
  without the published rule, and stability never masks down, cut,
  expired, revoked, or not-serving — those facts are named beside
  it.
- **One subject, one stability rule.** The same subject keeps one
  declared function, conditions, window, steadiness criterion,
  departure criterion, numerator, denominator,
  and exclusion rule on card, table, chart, meter, tooltip, and
  copied report, or the difference is a declared variant with its
  rule named in words where the values are compared. An uptime
  percent beside a subject judged stable, a denominator beside
  the subject it later bounds never named, a stability meter
  beside its subject, and a subject named on one surface and
  reversed on another are forbidden without that declaration;
  `title` alone is never the stability.
- **Stability is a Backend fact, and says so.** A subject, function, conditions, window, eligible samples,
  steadiness and departure criteria, numerator, denominator, and
  exclusion run on
  the exact Backend-published clock, samples, and criteria, never
  on a browser timer, a string comparison of loaded reports, a
  source enum the browser maps to a friendlier word, or a fallback
  subject, and the surface names that basis — and what repairing,
  restoring, rolling back, reconnecting, starting, cancelling,
  purging, or deleting the subject does to later samples — in words
  where a stability label could appear to contradict the evidence.
  Windows, samples, steadiness and departure criteria, numerators,
  denominators, censoring, confidence, and exclusions
  are Backend facts and are never decided by a browser percent, a
  meter width, a chart rescale, or a refresh habit.
- **Unknown, loading, and failed are three states.** An unreported
  subject, function, conditions, window, sample, steadiness or
  departure criterion, numerator, denominator, exclusion, censoring,
  confidence, or evidence is named in words and never
  a bare dash, a hidden hint, an empty plan, a subject the browser
  supplies, or a silently swallowed fetch; a failed stability read
  names the failure, which part of the account still stands, and
  the retry, and never leaves a stale verdict dressed as current.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, window, samples, and
  refusal consequences reachable, tunnel surface with subject,
  window, and flapping summation declared apart, engine surface
  with subject, samples, and denominator declared, panel
  surface with expected and measured declared apart, or record
  surface with subject, evidence gap, and refusal reachable — with
  its keyboard model stated once; the same subject is never down
  on one surface, merely offline on another, and absent on a third
  without a verdict recording why. Acting on stability states
  whether it declares, refuses, queues, preserves, bounds, closes,
  or deletes, what evidence it re-reads, and what stop and
  rollback do to the account, before the operator commits; a
  destructive refusal or closure confirms with focus on Cancel and
  names the subject it keeps out.
- **Stability is a promise kept in words.** A subject, function, conditions, window, steadiness criterion,
  departure criterion, denominator, or
  exclusion rule is never changed without the old and new rules
  both named in words before the change; a partial stability names
  which subjects stayed within tolerance and which did not, an empty or
  invalid stability field is refused in words, never parsed as no
  subject, unlimited stability, off, or a default, and a refused,
  failed, or closed stability is a named state, never a silent
  absence. A declared stability is part of the value: card, table,
  chart, meter, and copied report carry one subject under one
  declared stability rule, and stability presentation never turns a
  stability-unknown account into a verdict or a pending
  confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, function, conditions, window,
  samples, numerator, denominator, and state; agent stability names its
  subject and window, tunnel stability its subject and flapping
  summation apart, credential stability its subject and former
  scope apart, engine stability its subject and denominator, panel
  stability its expected and measured apart, record stability its
  subject and evidence gap, and a secret beside a
  stability-bearing surface is never stability text. Stability is
  never auto-corrected by a decision; forcing a stability
  declaration, refusal, or closure is a separate, confirmed
  operator action on the exact subject and account.
- **Type and colour come from tokens only.** Stability text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes are
  closed. Steady, suspected, proven, still-stable, departed,
  stability-unknown, warning, and critical states are never carried
  by accent colour, badge, dot, ring, glyph, or disabled styling
  alone; the state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical stability values stay one token isolated in
  `<bdi>` under Q4, subject and window words stay with them, and
  no mirroring reverses subject and scope, giver and receiver,
  before and after, start and end, numerator and denominator,
  Iran and foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never re-sorted by a
  stability state.
- **Stability keeps its identity and actions.** Each
  stability-bearing subject or verdict names its subject in words,
  its function, conditions, window, samples, numerator, and
  denominator are stated
  beside it and never by colour or glyph alone, and any action
  inside or beside a stability-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No stability
  option, subject, scope, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A stability-bearing subject
  wraps with its surface without clipping subject, function, conditions, window,
  samples, numerator, denominator, closure, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating stability surface
  is a named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  stability identity and state survive in system colours and words;
  under reduced-motion, a stability-bearing word still updates in
  words without moving content or implying an account that has not
  been accepted.

## 4. Proposal gate

Every stability change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why an online label, an
offline label, a last-seen age, a stability account, a stable
channel, a health score, or
direct labelling cannot carry the meaning as well; the stability
identity, subject, function, conditions, accounting window,
eligible samples or exposure, steadiness and departure criteria,
numerator, denominator, planned-or-unplanned, exclusions,
censoring, confidence, clock and sample source, evidence gaps,
residual harm,
refusal, closure, and coverage semantics as published by Backend,
including what happens on departure, pending, partial stability,
refusal, open-ended exposure, rollback, and re-measurement and when
the stability takes effect; the variant and its presentation pattern
and
no-stability/suspected/steady/still-stable/departed/closed/refused/stability-unknown
rule; the surfaces and sections affected; the stability and
call-site denominator counted on merged `dev` before the change,
script-injected markup included; stability wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned, not
accepted. Repurposing stability to fake a declared account, hide an
outcome, overwrite an account silently, spend a confirmation
window silently, declare a value without its denominator, or carry
state is forbidden. No data, state, rule, or effect is invented
here; an unproven stability stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Stability proof, every change

Proof is per surface, never per stability in isolation, in FA and
EN, light and dark.

- Every stability actually takes effect with its declared variant
  and semantics: the declared subject, function, conditions, window,
  samples, numerator, and denominator are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The stability is announced with its subject and state; subject,
  function, steady, still-stable, departed, and stability-unknown read in
  words, and empty, loading, and failed states are named, never an
  exact value, a bare dash, a bare question mark, a supplied zero,
  a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects steady,
  at the steadiness criterion, at the departure criterion, planned,
  unplanned, excluded, still-stable, no samples, and across a
  recurrence render the declared state, verdict, and label, a
  stability claim follows exactly the declared rule, a partial
  stability names every subject's outcome, confirmation expiry
  rolls back in words, a failed read names which part of the
  account still stands, and one subject keeps one stability rule
  wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no steady/departed,
  start/end, giver/receiver, sent/received, numerator/denominator,
  or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, function, conditions, window, samples, numerator,
  denominator, closure, consequence, or
  action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the stability;
  removing colour and badge styling loses no information.
- Focus survives update and re-render; stability controls are
  reachable by keyboard with effect announced, a destructive
  stability or closure confirms with focus on Cancel, and a
  stability change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  stability-bearing updates still read in words without moving
  content.

A surface that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone is
never stability acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared stability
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
  today. Stability state and empty text follow the same rule; no
  stability or state word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A subject steady inside that drawer follows
  this process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:259`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No stability change
  waives either gate; a destructive action beside a
  stability-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no stability labels a surface
  fresh, stale, online, or offline from an invented comparison,
  and no bulk-selection stability pattern is introduced under D1.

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
stability score. A stability change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, function, conditions, window, eligible samples or
exposure, steadiness and departure criteria, numerator, denominator,
planned-or-unplanned, exclusions, censoring, confidence, clock,
evidence,
residual harm, refusal, closure, and identity in words, C4
stability, outcome, consequence, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard,
touch, RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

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
stability and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries stability-meter, loss-jitter-unstable,
stable-channel-stable-collection, and
uptime-alerting-repair-restore-rollback dialects with no declared
identity, subject, function, conditions, window, eligible samples
or exposure, steadiness or departure criterion, numerator, denominator,
planned-or-unplanned, exclusions, censoring, confidence, clock,
evidence, or residual harm, a stability meter with no tolerance or sample count
beside a dash for no samples, a stable channel with no measured
account beside it, a flapping link with no sample rule, and
unreported counterparts rendered as the same absence as no subject
steady, with unknown,
loading, and failed collapsed into dashes, absence, fallback
parties, or swallowed reads and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| STY1 | Manager verdict adopting this stability process | Manager, UI/UX |
| STY2 | One stability family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| STY3 | Identity, subject, function, conditions, window, eligible samples or exposure, steadiness and departure criteria, numerator, denominator, planned-or-unplanned, exclusions, censoring, confidence, clock, evidence, residual harm, refusal, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| STY4 | Subject identity, scope, and window in words beside the stability-bearing form, never a bare number or toast | Frontend #1, QA |
| STY5 | Unknown, loading, and failed stability states named | Frontend #2, Backend |
| STY6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| STY7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| STY8 | Stability state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| STY9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| STY10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next benchmark, reliability, health, score,
uptime, downtime, agent-status, tunnel alerting, threshold,
credential, engine-purge, repair, restore, or rollback change so
variant, subject, function, conditions, window, eligible samples
or exposure, steadiness and departure criteria, numerator,
denominator, censoring, confidence, and exclusions apply from the
start. It takes its
exact place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
