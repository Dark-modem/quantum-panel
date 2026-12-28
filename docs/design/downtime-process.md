# Downtime process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (downtime presentation, naming,
downtime variants,
identity/subject/scope/window/start/end/duration/denominator/
exclusions/clock/evidence/residual/refusal presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs downtime
itself: the measured time a named subject or service was
unavailable inside a named accounting window — with a published
identity, subject, scope, accounting window, start criterion and
start, end criterion and end or an explicitly still-down open end,
measured duration, the denominator the duration is taken against,
planned or unplanned, what is excluded and why, the clock and
sample source, evidence gaps, and residual harm. It is distinct
from an outage, which is a published loss of availability and may
exist before its duration is measured, while downtime is the
measured duration itself and is never declared from the loss alone;
from uptime, which is the complementary measured time available
and never proves downtime was zero; from an incident, which is a
declared operational event requiring a coordinated response; from
an episode, one bounded occurrence of a condition; from a course,
the whole path of a condition over a window; from onset, which
governs the beginning only; from prodrome and aura, signs before
onset; from flare and exacerbation, sudden worsening; from
deterioration and decline, a downward path; from relapse and
recurrence, a condition returning after proven recovery or
remission; from remission, sustained absence of signs; from
recovery, convalescence, and rehabilitation, return toward a
healthy baseline; from chronicity, persistence; from prediction
and forecast, likelihood without an observed occurrence in this
subject; from degradation, reduced availability or quality rather
than unavailable; and from threshold crossing, spike, peak, trend,
progress, alert, offline label, last-seen age, and flapping, none
of which by itself measures unavailable time; and from repair,
restore, or rollback, which are response actions that may end a
downtime interval rather than the measured interval itself.
Downtime governs the measured unavailable time itself: the
identity, subject, scope, window, start, end or still-down,
duration, denominator, planned-or-unplanned, exclusions, clock,
evidence, residual harm, refusal, and closure. One odd reading was
not necessarily downtime, one alert was not necessarily its start,
silence after an alert was not necessarily its end, an uptime
percent was not necessarily its complement over the same window, an
expected few seconds was not measured downtime, a dash for no
samples was not zero downtime, and silence, delay, repeated
attempts, or an unverified override never prove unavailable time,
its end, or its closure by themselves; that judgement is
published, never assumed, and downtime is never dressed as an
outage alone, uptime alone, an incident alone, an episode alone, a
whole course, onset alone, a prediction, recovery, or a cure. It
changes no surface, implements nothing, declares no downtime, and
claims no sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Downtime presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared downtime treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Downtime identity, subject, scope, accounting window, start and end criteria, duration, denominator, planned-or-unplanned, exclusions, clock and sample source, evidence gaps, residual harm, refusal, closure, retention, and downtime eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares downtime on its own say-so, and no owner treats
another owner's silence as proof of downtime or of its absence. QA
only verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope. Backend
publishes the identity, subject, scope, window, start, end or
still-down, duration, denominator, planned-or-unplanned,
exclusions, clock, evidence, residual, refusal, and closure rules;
UI/UX states how no-downtime, suspected, down, still-down,
restored, closed, refused, and downtime-unknown are presented,
named, and reached. Neither may invent the other's half: downtime
presentation never states a window, duration, denominator,
exclusion, or downtime Backend did not publish, and no surface
presents an uptime percent, an offline label, a last-seen age, an
expected restart pause, or a sample gap as measured downtime in a
way another surface contradicts. A secret beside a
downtime-bearing surface is never downtime text, and no credential,
token, or private key is ever rendered to prove whose downtime it
is.

## 2. Downtime on merged `dev` today

No downtime component ships, and measured unavailable time is
rebuilt surface by surface from competing dialects. Across the
panel script, markup, and style files checked on merged `dev`,
`availability`, `incident`, and `forced-colors` appear zero times,
while `downtime` appears 8 (the expected-restart rows at
`app.js:5268` and `app.js:5300`, their FA text at
`i18n-fa.js:2435`, an update-confirmation string, a
zero-downtime failover claim in FA text, and a minified-library
substring), `uptime` 42, `outage` 2, `duration` 14, `offline` 82,
`online` 113, and `last seen` 7. Whether a word means measured
unavailable time, expected pause, host age, sample share, an
offline label, or a resolved state is carried by adjacency and a
local label, and no surface names identity, subject, scope,
window, start, end or still-down, duration, denominator,
planned-or-unplanned, exclusions, clock, evidence, residual harm,
refusal, and closure together beside the subject.

Expected pause is the first dialect, a forecast named in full and
the measured interval left unstated. The update surface honestly
names "Expected downtime" as a few seconds while the panel
restarts (`app.js:5268`, repeated at `app.js:5300`) and its FA
text honestly calls it predicted cut (`i18n-fa.js:2435`), and an
update confirmation honestly warns of a few seconds downtime while
tunnel services keep running. Yet no surface names the measured
start, the measured end, whether the pause overran, or what
denominator the seconds are taken against, so expected, measured,
still-down, and downtime-unknown are one label apart and a
forecast reads as the account.

Uptime share is the second dialect, the complement drawn in full
and the unavailable remainder left local. A fleet card honestly
shows an uptime percent only when samples exist and a dash
otherwise (`app.js:9172`), the dashboard honestly labels uptime
and active-since (`app.js:793`, `app.js:837`), a detail row
honestly names the since value (`app.js:3515`), and a health
surface honestly formats a maximum uptime in seconds or a dash
(`app.js:12458-12459`). Yet no surface names the accounting
window, the sample count behind the percent, the excluded time,
or the measured downtime the percent complements, so a sample
share, host age, zero downtime, and downtime-unknown are one dash
apart and a complement reads as the account.

Agent and tunnel alerting is the third dialect, state change named
and any unavailable-time rule left unstated. The agents surface
honestly says revoked agents can never connect again
(`app.js:642`), the mesh surface honestly labels an operator
override as unverified (`meshtabs.js:67`, rendered in `<bdi>` at
`meshtabs.js:3056`), the tunnel notification surface honestly
sends only state changes with a minimum gap per link so a flapping
tunnel cannot spam the operator (`index.html:3328`), and the
watchdog honestly monitors every minute, alerts, and optionally
auto-restarts after consecutive failures (`app.js:926`), disabled
by default to prevent CPU spike storms (`app.js:928`). Yet no
surface names when unavailable time started, whether it is still
accruing, or how flapping intervals are summed or excluded, so
down, still-down, restored, and downtime-unknown are one label
apart and an alert reads as a duration.

Credential, engine, repair, restore, and rollback are the fourth
dialect, removal and return named in full and the unavailable time
before and after left unstated. The certificate surface honestly
names an 825-day issuing authority (`app.js:726`) and a previous
certificate kept as backup (`app.js:727`), a token surface
honestly shows "Contents — Read-only" in `<bdi>`
(`index.html:3215`), permission failures honestly collapse to
"Permission insufficient" (`app.js:4947`), the Bagher surface
honestly preserves the SSH keypair through purge
(`app.js:10766`), the engine surface honestly says uninstall stops
the engine and deletes its files and settings on that agent
(`meshtabs.js:157-159`), because turning the desired flag off
makes the agent delete the engine, its files, and its settings
(`meshtabs.js:3197-3198`), the repair surface honestly offers
Quick Repair (`app.js:1029`) and Apply fix (`app.js:8495`),
network settings honestly offer Restore Previous Settings
(`app.js:6119`, `6123`), the update surface honestly says the
previous binary is kept for rollback and restored if the new panel
does not start (`app.js:5298-5299`), and the mesh surface honestly
arms a 120-second rollback with Confirm keep and Rollback now
(`mesh.js:104-107`). Yet no surface names which downtime interval,
if any, a removal opened or a fix closed, what was excluded as
planned, or what residual harm remains afterwards, so removed,
repaired, restored, rolled back, downtime closed, and
downtime-unknown are one absence apart and a fix label reads as
proof the account closed. `title=` appears 117 times across the
checked files.

## 3. The downtime contract

- **Downtime must earn its authority.** A subject is presented
  with downtime only at a strength that names a real,
  Backend-published identity, subject, scope, accounting window,
  start and end criteria, duration, denominator,
  planned-or-unplanned, exclusions, clock and sample source,
  evidence gaps, residual harm, and closure rules, and a manager
  verdict records why that variant, rather than an uptime percent,
  an offline label, a last-seen age, an expected pause, or direct
  labelling, carries the meaning. Downtime presentation never
  creates a window, a start, an end, a denominator, an exclusion,
  or a downtime eligibility Backend did not publish, never
  declares downtime from one sample, silence, delay, or repeated
  attempts, never extends one interval to a neighbouring
  connection, session, cache entry, engine, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or refresh
  alone. Presenting an expected pause as measured downtime, a
  first alert as its proven start, silence as its proven end, a
  still-down interval as already ended, no samples as zero
  downtime, and an unknown subject as nobody are forbidden.
- **One family, named variants, declared semantics.** Downtime is
  exactly one of: agent downtime (measured unavailable time of a
  named agent inside a named window, against its start and end
  criteria, denominator, exclusions, and refusal consequences,
  with revoked permanent refusal declared apart); tunnel downtime
  (measured unavailable time of a named tunnel or topology link,
  with flapping summation declared apart); credential downtime
  (measured unavailable time of a named credential through
  narrowing, expiry pressure, or repeated refusal, against its
  window, denominator, and refusal consequences); engine downtime
  (measured unavailable time of a named engine, core, or service,
  against its window, denominator, and refusal consequences);
  panel downtime (measured unavailable time of the panel itself,
  expected restart pause declared apart from measured); record
  downtime (measured unavailable time of a named record or
  subject, against its window, evidence gaps, and refusal
  consequences); or no downtime, declared as such (downtime
  unknown, in words). Each variant states its subject, scope,
  window, start criterion, start, end criterion, end or
  still-down, duration, denominator, and closure in the same
  declaration and is never a second toast, badge, or refresh
  button in downtime clothing.
- **Available, suspected, down, still-down, restored, and
  downtime-unknown are six facts.** A subject still available,
  signs yet to meet the downtime criteria, a subject actually
  down, an interval still accruing, an interval proven ended, and
  a subject whose downtime was never published are each named in
  words and never collapsed into one dash, zero, pill, dot, toast,
  or absence. Planned, unplanned, excluded, partial, total,
  open-ended, refused, queued, waiting, remaining, recurred,
  superseded, expired, closed, shared, and unreported are distinct
  further facts, downtime is never dressed as safe or as failed
  without the published rule, and downtime never masks down, cut,
  expired, revoked, or not-serving — those facts are named beside
  it.
- **One subject, one downtime rule.** The same subject keeps one
  declared window, start criterion, end criterion, denominator,
  and exclusion rule on card, table, chart, meter, tooltip, and
  copied report, or the difference is a declared variant with its
  rule named in words where the values are compared. An uptime
  percent beside a subject judged as down, a denominator beside
  the subject it later bounds never named, an expected pause
  beside its subject, and a subject named on one surface and
  reversed on another are forbidden without that declaration;
  `title` alone is never the downtime.
- **Downtime is a Backend fact, and says so.** A subject, scope,
  window, start, end, duration, denominator, and exclusion run on
  the exact Backend-published clock, samples, and criteria, never
  on a browser timer, a string comparison of loaded reports, a
  source enum the browser maps to a friendlier word, or a fallback
  subject, and the surface names that basis — and what repairing,
  restoring, rolling back, reconnecting, starting, cancelling,
  purging, or deleting the subject does to the interval — in words
  where a downtime label could appear to contradict the evidence.
  Windows, starts, ends, durations, denominators, and exclusions
  are Backend facts and are never decided by a browser percent, a
  meter width, a chart rescale, or a refresh habit.
- **Unknown, loading, and failed are three states.** An unreported
  or unavailable subject, scope, window, start, end, duration,
  denominator, exclusion, or evidence is named in words and never
  a bare dash, a hidden hint, an empty plan, a subject the browser
  supplies, or a silently swallowed fetch; a failed downtime read
  names the failure, which part of the account still stands, and
  the retry, and never leaves a stale verdict dressed as current.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, window, duration, and
  refusal consequences reachable, tunnel surface with subject,
  window, and flapping summation declared apart, engine surface
  with subject, start, end, and denominator declared, panel
  surface with expected and measured declared apart, or record
  surface with subject, evidence gap, and refusal reachable — with
  its keyboard model stated once; the same subject is never down
  on one surface, merely offline on another, and absent on a third
  without a verdict recording why. Acting on downtime states
  whether it declares, refuses, queues, preserves, bounds, closes,
  or deletes, what evidence it re-reads, and what stop and
  rollback do to the account, before the operator commits; a
  destructive refusal or closure confirms with focus on Cancel and
  names the subject it keeps out.
- **Downtime is a promise kept in words.** A subject, scope,
  window, start criterion, end criterion, denominator, or
  exclusion rule is never changed without the old and new rules
  both named in words before the change; a partial downtime names
  which subjects were unavailable and which were not, an empty or
  invalid downtime field is refused in words, never parsed as no
  subject, unlimited downtime, off, or a default, and a refused,
  restored, or closed downtime is a named state, never a silent
  absence. A declared downtime is part of the value: card, table,
  chart, meter, and copied report carry one subject under one
  declared downtime rule, and downtime presentation never turns a
  downtime-unknown account into a verdict or a pending
  confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, scope, window, start, end,
  duration, denominator, and state; agent downtime names its
  subject and window, tunnel downtime its subject and flapping
  summation apart, credential downtime its subject and former
  scope apart, engine downtime its subject and denominator, panel
  downtime its expected and measured apart, record downtime its
  subject and evidence gap, and a secret beside a
  downtime-bearing surface is never downtime text. Downtime is
  never auto-corrected by a decision; forcing a downtime
  declaration, refusal, or closure is a separate, confirmed
  operator action on the exact subject and account.
- **Type and colour come from tokens only.** Downtime text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes are
  closed. Available, suspected, down, still-down, restored,
  downtime-unknown, warning, and critical states are never carried
  by accent colour, badge, dot, ring, glyph, or disabled styling
  alone; the state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical downtime values stay one token isolated in
  `<bdi>` under Q4, subject and window words stay with them, and
  no mirroring reverses subject and scope, giver and receiver,
  before and after, start and end, numerator and denominator,
  Iran and foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never re-sorted by a
  downtime state.
- **Downtime keeps its identity and actions.** Each
  downtime-bearing subject or verdict names its subject in words,
  its scope, window, start, and end or still-down are stated
  beside it and never by colour or glyph alone, and any action
  inside or beside a downtime-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No downtime
  option, subject, scope, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A downtime-bearing subject
  wraps with its surface without clipping subject, scope, window,
  start, end, duration, denominator, closure, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating downtime surface
  is a named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  downtime identity and state survive in system colours and words;
  under reduced-motion, a downtime-bearing word still updates in
  words without moving content or implying an account that has not
  been accepted.

## 4. Proposal gate

Every downtime change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why an uptime percent, an
offline label, a last-seen age, an expected pause, a busy flag, or
direct labelling cannot carry the meaning as well; the downtime
identity, subject, scope, accounting window, start, end or
still-down, duration, denominator, planned-or-unplanned,
exclusions, clock and sample source, evidence gaps, residual harm,
refusal, closure, and coverage semantics as published by Backend,
including what happens on failure, pending, partial downtime,
refusal, open-ended duration, rollback, and re-measurement and when
the downtime takes effect; the variant and its presentation pattern
and
no-downtime/suspected/down/still-down/restored/closed/refused/downtime-unknown
rule; the surfaces and sections affected; the downtime and
call-site denominator counted on merged `dev` before the change,
script-injected markup included; downtime wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned, not
accepted. Repurposing downtime to fake a declared account, hide an
outcome, overwrite an account silently, spend a confirmation
window silently, declare a value without its denominator, or carry
state is forbidden. No data, state, rule, or effect is invented
here; an unproven downtime stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Downtime proof, every change

Proof is per surface, never per downtime in isolation, in FA and
EN, light and dark.

- Every downtime actually takes effect with its declared variant
  and semantics: the declared subject, scope, window, start, and
  end or still-down are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The downtime is announced with its subject and state; subject,
  scope, down, still-down, restored, and downtime-unknown read in
  words, and empty, loading, and failed states are named, never an
  exact value, a bare dash, a bare question mark, a supplied zero,
  a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects available,
  at the start criterion, at the end criterion, planned,
  unplanned, excluded, still-down, no samples, and across a
  recurrence render the declared state, verdict, and label, a
  downtime claim follows exactly the declared rule, a partial
  downtime names every subject's outcome, confirmation expiry
  rolls back in words, a failed read names which part of the
  account still stands, and one subject keeps one downtime rule
  wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no down/restored,
  start/end, giver/receiver, sent/received, numerator/denominator,
  or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, scope, window,
  start, end, duration, denominator, closure, consequence, or
  action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the downtime;
  removing colour and badge styling loses no information.
- Focus survives update and re-render; downtime controls are
  reachable by keyboard with effect announced, a destructive
  downtime or closure confirms with focus on Cancel, and a
  downtime change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  downtime-bearing updates still read in words without moving
  content.

A surface that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone is
never downtime acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared downtime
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
  today. Downtime state and empty text follow the same rule; no
  downtime or state word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A subject down inside that drawer follows
  this process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:259`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No downtime change
  waives either gate; a destructive action beside a
  downtime-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no downtime labels a surface
  fresh, stale, online, or offline from an invented comparison,
  and no bulk-selection downtime pattern is introduced under D1.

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
downtime score. A downtime change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, scope, window, start, end or still-down, duration,
denominator, planned-or-unplanned, exclusions, clock, evidence,
residual harm, refusal, closure, and identity in words, C4
downtime, outcome, consequence, and named states stated, C5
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
downtime and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries expected-pause, uptime-share, agent-and-tunnel alerting,
and credential-engine-repair-restore-rollback dialects with no
declared identity, subject, scope, window, start, end or
still-down, duration, denominator, planned-or-unplanned,
exclusions, clock, evidence, or residual harm, an expected few
seconds with no measured interval beside it, an uptime percent
with no window or sample count beside a dash for no samples, a
flapping link with no summation rule, and unreported counterparts
rendered as the same absence as no subject down, with unknown,
loading, and failed collapsed into dashes, absence, fallback
parties, or swallowed reads and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DWT1 | Manager verdict adopting this downtime process | Manager, UI/UX |
| DWT2 | One downtime family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DWT3 | Identity, subject, scope, window, start, end or still-down, duration, denominator, planned-or-unplanned, exclusions, clock, evidence, residual harm, refusal, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| DWT4 | Subject identity, scope, and window in words beside the downtime-bearing form, never a bare number or toast | Frontend #1, QA |
| DWT5 | Unknown, loading, and failed downtime states named | Frontend #2, Backend |
| DWT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DWT7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| DWT8 | Downtime state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DWT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DWT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next panel-update, uptime, agent-status, tunnel
alerting, threshold, credential, engine-purge, repair, restore, or
rollback change so variant, subject, scope, window, start
criterion, start, end criterion, end or still-down, duration,
denominator, and exclusions apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
