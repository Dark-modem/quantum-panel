# Onset process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (onset presentation,
naming, onset variants, subject/condition/baseline/
onset-criteria/onset-time/first-manifestation/evidence/
outcome/refusal presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs onset itself: the beginning of a named
condition in a named subject — agent, tunnel, topology,
core, engine, service, credential, or record — the moment
or window at which the subject leaves a published baseline
and first meets published onset criteria, with its first
manifestation, abruptness (sudden or gradual), and evidence
rule. It is distinct from prodrome and aura, which govern
signs before onset; from flare and exacerbation, which
govern sudden worsening of a condition already present;
from relapse and recurrence, which govern a condition
returning after proven recovery or remission; from
remission, which governs sustained absence of signs; from
prediction and forecast, which state likelihood without an
observed beginning in this subject; from threshold
crossing, spike, alert, degradation, and flapping, none of
which by itself states an onset; and from repair, restore,
or rollback, which answer a condition rather than begin it.
Onset governs the beginning itself: the subject, the
condition, the baseline before it, the onset criteria, the
onset time or window, the first manifestation, the
abruptness, the evidence, what action the beginning does
and does not justify, refusal, and closure. One odd reading
was not necessarily an onset, a warning colour was not
necessarily a first manifestation of a named condition, a
subject is not at onset by one sample, the first alert is
not necessarily the onset time, and silence, delay,
repeated attempts, or an unverified override never prove an
onset or its absence by themselves; that judgement is
published, never assumed, and an onset is never dressed as
the whole course of the condition, as a prodrome or aura,
as a prediction, or as recovery. It changes no surface,
implements nothing, declares no onset, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Onset presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared onset treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Onset identity, subject, condition beginning, baseline, first manifestations, onset criteria, onset window, evidence, outcome, justified action, refusal, closure, retention, and onset eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a subject at-onset on its own say-so,
and no owner treats another owner's silence as proof of
an onset or of its absence. QA only verifies and does
not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the condition beginning, the
baseline, and the onset-criterion, onset-window, evidence,
outcome, justified-action, and closure rules;
UI/UX states how at-baseline, manifestations-but-undeclared,
at-onset, establishing, established, refused, and onset-unknown
are presented, named, and reached. Neither may invent
the other's half: onset never states a baseline, a
onset strength, an onset window, or an onset Backend did not publish,
and no surface presents a spike, a threshold crossing,
an alert, a prediction, or a capacity limit as a declared
onset in a way another surface contradicts. A secret
beside an onset-bearing surface is never onset text, and
no credential, token, or private key is ever rendered
to prove whose first manifestations they are.

## 2. Onset on merged `dev` today

No onset component ships, and first manifestations are
rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `onset`, `commence`,
`commencement`, `incipient`, `prodrome`, `symptom`,
`predict`, and `forecast` appear zero times, while
`beginning` appears once (a topology comment,
`topology.js:805`), `started` 44, `begin` 36, `trigger`
50, `since` 18, `warn` 490, `alert` 212, `threshold` 17,
`spike` 6, `degrad` 63, `health` 318, and
`forced-colors` zero. Whether a word means named
first manifestations of a named condition beginning, a chart
shape, a threshold crossing, a flapping link, or a
condition already present is carried by adjacency and a
local label, and no surface names subject, condition, baseline, first manifestations, onset criteria, onset
window, evidence, outcome, justified action, refusal,
and closure together beside the subject.

Agent and tunnel alerting is the first dialect, state
change named and any onset-criterion rule left unstated. The
agents surface honestly says revoked agents can never
connect again (`app.js:642`), the mesh surface honestly
labels an operator override as unverified
(`meshtabs.js:67`, rendered in `<bdi>` at
`meshtabs.js:3056`), the tunnel notification surface
honestly sends only state changes with a minimum gap
per link so a flapping tunnel cannot spam the operator
(`index.html:3328`), and the watchdog honestly monitors
every minute, alerts, and optionally auto-restarts
after consecutive failures (`app.js:926`), disabled by
default to prevent CPU spike storms (`app.js:928`). Yet
no surface names whether a degraded, disabled, or
overridden agent or tunnel can reach onset, what baseline,
first manifestations, onset window, or evidence would prove it,
or what outcome followed, so at-baseline,
manifestations-but-undeclared, at-onset, flapping, and
onset-unknown are one label apart and a spike storm
reads as a declared onset.

Metric shape is the second dialect, peaks drawn in full
and the condition beginning they might precede left
local. The chart
surface honestly rescales when a spike leaves the
visible range (`app.js:2735`), tracks sticky peak
detection on the download series (`app.js:2768`), and
keeps a burst from dipping below zero (`app.js:2832`),
the benchmark surface honestly names a packet-loss
trigger threshold (`app.js:960`), and a failure counter
honestly shows consecutive failures against its
threshold (`app.js:7667`). Yet no surface names which
condition beginning a spike, peak, or burst is an
first manifestation of, what baseline it rose from, what onset
window applies, or whether onset followed, so a drawn
peak, a crossed threshold, an at-onset subject, and a
condition already present are one rescale apart.

Credential and engine removal is the third dialect,
removal named in full and any first manifestations before it
left unstated. The certificate surface honestly names an
825-day issuing authority (`app.js:726`) and a previous
certificate kept as backup (`app.js:727`), a token
surface honestly shows "Contents — Read-only" in
`<bdi>` (`index.html:3215`), permission failures
honestly collapse to "Permission insufficient"
(`app.js:4947`), the Bagher surface honestly preserves
the SSH keypair through purge (`app.js:10766`), and the
engine surface honestly says uninstall stops the engine
and deletes its files and settings on that agent
(`meshtabs.js:157-159`), because turning the desired
flag off makes the agent delete the engine, its files,
and its settings (`meshtabs.js:3197-3198`). Yet no
surface names whether a narrowed, expired, purged, or
uninstalled subject showed first manifestations before it was
removed, what baseline they departed from, or what
outcome followed beyond the named keypair, so narrowed,
removed, desired-off, at-onset, and onset-unknown
are one confirm apart and a removal reads as the whole
onset-criterion story.

Repair, restore, and rollback are the fourth dialect,
settings and versions returned and the first manifestations
they answer left unstated. The repair surface honestly
offers Quick Repair (`app.js:1029`) and Apply fix
(`app.js:8495`), network settings honestly offer
Restore Previous Settings (`app.js:6119`, `6123`), the
update surface honestly says the previous binary is
kept for rollback and restored if the new panel does
not start (`app.js:5298-5299`), and the mesh surface
honestly arms a 120-second rollback with Confirm keep
and Rollback now (`mesh.js:104-107`). Yet no surface
names which subject, if any, was at-onset, which first manifestations it showed, what onset window applied, or whether
onset followed after the fix, the old settings, or the
old binary came back, so repaired, restored, rolled
back, not-established, and onset-unknown are
one absence apart and a fix label reads as proof the
condition never began.
`title=` appears 117 times across the checked files.

## 3. The onset contract

- **Onset must earn its authority.** A subject is
  presented as at-onset only at a strength that names a
  real, Backend-published subject, condition, baseline, onset window, onset criteria,
  onset strength, first manifestation, window, outcome, and closure
  rules, and a manager verdict records why that
  variant, rather than a spike label, a threshold
  crossing, an alert, a flapping label, or direct
  labelling, carries the meaning. Onset never creates a
  baseline, an onset strength, a first manifestation, or an onset eligibility
  Backend did not publish, never declares an onset from
  one sample, silence, delay, or repeated attempts, and
  never extends one onset to a neighbouring connection,
  session, cache entry, engine, or record, never
  substitutes for a heading, caption, or empty state,
  and operational status is never carried by a silent
  push or refresh alone. Presenting a spike as an onset,
  a threshold crossing as an onset-criterion, the condition as
  already long present, an establishing onset as
  recovered, a queued subject as already at-onset, and
  an unknown subject as nobody are forbidden.
- **One family, named variants, declared semantics.**
  Onset is exactly one of: agent onset (a named agent
  showing named first manifestations of a named
  condition, against its baseline, first manifestations, onset
  window, outcome, and refusal consequences, with
  revoked permanent refusal declared apart); tunnel
  onset (a named tunnel or topology link whose named
  condition beginning, with flapping declared
  apart); credential onset (a named credential whose
  condition beginning after narrowing,
  expiry pressure, or repeated refusal, against its
  baseline, onset strength, outcome, and refusal
  consequences); engine onset (a named engine, core, or
  service showing first manifestations of a named
  condition,
  against its baseline, first manifestation, outcome, and
  refusal consequences); record onset (a named record
  or subject showing first manifestations of a named
  condition,
  against its baseline, evidence gap, outcome,
  and refusal consequences); or no onset, declared as
  such (onset unknown, in words). Each variant states
  its subject, condition, baseline, onset window, onset
  criteria, onset strength, first manifestation, window, and closure in the
  same declaration and is never a second toast, badge,
  or refresh button in onset clothing.
- **At-baseline, manifestations-but-undeclared, at-onset, and
  onset-unknown are four facts.** A subject still at
  its baseline, signs yet to meet the onset
  criteria, a subject actually at
  onset, and a subject whose onset was never
  published are each named in words and never collapsed
  into one dash, zero, pill, dot, toast, or absence.
  Establishing, established, not-established,
  refused, queued, waiting, remaining, relapsed,
  superseded, expired, closed, shared, and unreported
  are distinct further facts, onset is never dressed as
  safe or as failed without the published rule, and
  onset never masks down, cut, expired, revoked, or
  not-serving — those facts are named beside it.
- **One subject, one onset rule.** The same subject
  keeps one declared condition, baseline, onset
  criteria, onset strength, and first manifestation rule on card, table,
  chart, meter, tooltip, and copied report, or the
  difference is a declared variant with its rule named
  in words where the values are compared. A chart peak
  beside a condition judged as an onset, a threshold
  beside the subject it later precedes never named, an
  alert beside its subject, and a subject named on one
  surface and reversed on another are forbidden without
  that declaration; `title` alone is never the onset.
- **Onset is a Backend fact, and says so.** A subject,
  condition, baseline, onset window, onset criteria,
  onset strength, first manifestation, window, outcome, and closure
  outcome run on the exact Backend-published baseline,
  never on a browser timer, a string comparison of
  loaded reports, a source enum the browser maps to a
  friendlier word, or a fallback subject, and the
  surface names that baseline — and what repairing,
  restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to
  the onset — in words where an at-onset label could
  appear to contradict the evidence. Baselines, onset windows,
  onset strengths, first manifestations, windows, and durations are Backend
  facts and are never decided by a browser percent, a
  meter width, a chart rescale, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, condition,
  baseline, onset window, onset criteria, onset strength, first manifestation,
  window, or onset outcome is named in words and never
  a bare dash, a hidden hint, an empty plan, a subject
  the browser supplies, or a silently swallowed fetch;
  a failed onset read names the failure, which part of
  the baseline still stands, and the retry, and never
  leaves a stale verdict dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each
  variant declares one pattern — agent surface with
  subject, condition, baseline, and refusal consequences
  reachable, tunnel surface with subject, baseline, and
  flapping declared apart, engine surface with subject,
  first manifestation, outcome, and outcome declared, or
  record surface with subject, evidence gap, and
  refusal reachable — with its keyboard model stated
  once; the same subject is never at-onset on one
  surface, merely spiking on another, and absent on a
  third without a verdict recording why. Acting on an
  onset states whether it declares, refuses, queues,
  preserves, establishes, closes, or deletes, what evidence
  it re-reads, and what stop and rollback do to the
  baseline, before the operator commits; a destructive
  refusal or closure confirms with focus on Cancel and
  names the subject it keeps out.
- **Onset is a promise kept in words.** A subject,
  baseline, onset criteria, onset strength, or first manifestation rule
  is never changed without the old and new rules both
  named in words before the change; a partial onset
  names which subjects were at onset and which did not, an
  empty or invalid onset field is refused in words,
  never parsed as no subject, unlimited onset strength, off,
  or a default, and a refused, established, or closed onset
  is a named state, never a silent absence. Declared
  onset is part of the value: card, table, chart,
  meter, and copied report carry one subject under one
  declared onset rule, and onset never turns an
  onset-unknown baseline into a verdict or a pending
  confirmation into a declared baseline.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  condition, baseline, onset window, onset strength, first manifestation, and
  state; agent onset names its subject and condition,
  tunnel onset its subject and flapping apart,
  credential onset its subject and former scope apart,
  engine onset its subject and outcome, record
  onset its subject and evidence gap, and a secret
  beside an onset-bearing surface is never onset text.
  Onset is never auto-corrected by a decision; forcing
  an onset declaration, refusal, or closure is a
  separate, confirmed operator action on the exact
  subject and baseline.
- **Type and colour come from tokens only.** Onset text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens,
  and literal sizes are closed. At-baseline,
  manifestations-but-undeclared, at-onset, establishing,
  onset-unknown, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical onset values
  stay one token isolated in `<bdi>` under Q4, subject
  and baseline words stay with them, and no mirroring
  reverses subject and baseline, giver and receiver,
  before and after, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never
  re-sorted by an onset state.
- **Onset keeps its identity and actions.** Each
  onset-bearing subject or verdict names its subject in
  words, its condition, baseline, onset window, and onset strength
  are stated beside it and never by colour or glyph
  alone, and any action inside or beside a
  onset-bearing surface is a real control keeping the
  32px fine-pointer and 44px touch floors. No onset
  option, subject, baseline, or rollback path is
  reachable only by hover or `title`.
- **Size and survival are declared.** An onset-bearing
  subject wraps with its surface without clipping
  subject, condition, baseline, onset window, onset strength, first manifestation,
  window, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating onset
  surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row
  alone. In forced-colors, onset identity and state
  survive in system colours and words; under
  reduced-motion, an onset-bearing word still updates in
  words without moving content or implying a baseline
  that has not been accepted.

## 4. Proposal gate

Every onset change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why
a spike label, a threshold crossing, an alert, a
flapping label, a busy flag, or direct labelling cannot
carry the meaning as well; the onset identity, subject,
condition, baseline, onset window, onset criteria,
onset strength, first manifestation, window, outcome, closure, and
coverage semantics as published by Backend, including
what happens on failure, pending, partial onset,
refusal, onset-window expiry, rollback, and re-measurement
and when the onset takes effect; the variant and its
presentation pattern and
at-baseline/manifestations-but-undeclared/at-onset/onset-unknown
rule; the surfaces and sections affected; the onset and
call-site denominator counted on merged `dev` before
the change, script-injected markup included; onset
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single
denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any
field is returned, not accepted. Repurposing onset to
fake a declared baseline, hide outcome, overwrite
a baseline silently, spend a window or confirmation
window silently, declare a value without its condition,
or carry state is forbidden. No data, state, rule, or
effect is invented here; an unproven onset stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Onset proof, every change

Proof is per surface, never per onset in isolation, in
FA and EN, light and dark.

- Every onset actually takes effect with its declared
  variant and semantics: the declared subject,
  condition, baseline, onset window, and onset strength are present
  at that call site, verified in the rendered layout,
  not assumed from the control name.
- The onset is announced with its subject and onset strength;
  subject, condition, at-onset, and onset-unknown read
  in words, and empty, loading, and failed states are
  named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects
  at baseline, at onset window, at first manifestation, at onset-window expiry, at
  establishing, and across establishing render the declared
  state, verdict, and label, an at-onset claim follows
  exactly the declared rule, a partial onset names
  every subject's outcome, confirmation expiry rolls
  back in words, a failed read names which part of the
  baseline still stands, and one subject keeps one
  onset rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  at-baseline/at-onset, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  condition, baseline, onset window, onset strength, first manifestation, window,
  closure, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside
  the onset; removing colour and badge styling loses
  no information.
- Focus survives update and re-render; onset controls
  are reachable by keyboard with effect announced, a
  destructive onset or closure confirms with focus on
  Cancel, and an onset change never strands focus or
  removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, onset-bearing updates still without
  moving content.

A surface that cannot be proven is recorded as
unproven with its owner and next step, never rounded
up to a pass. Green CI alone is never onset acceptance,
and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX
   states the variant, presentation pattern, and state
   rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared onset
   treatment and the pilot surface in one pull request
   per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics,
   effect, and parity change together, never the
   surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both plans; the denominator never silently
   shrinks, and a removed dialect needs scripted proof
   of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and
   exact merge order.
6. **Re-measure** — after the merge wave, affected
   tallies are re-measured on the same denominators;
   screenshots are re-taken, never carried over from
   the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single
  baseline for state text. No parallel system,
  synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption,
  with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance;
  QA verifies. Zero of 62 keys are wired today. Onset
  state and empty text follow the same rule; no onset
  or onset strength word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A subject
  at-onset inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the
  danger button (`app.js:259`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with
  dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No onset change
  waives either gate; a destructive action beside a
  onset-bearing surface still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so
  no onset labels a surface fresh, stale, online, or
  offline from an invented comparison, and no
  bulk-selection onset pattern is introduced under D1.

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

Unlike denominators are never added, averaged, or
turned into one onset score. An onset change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, condition, baseline, onset window, onset strength,
first manifestation, window, closure, and identity in words, C4 onset,
outcome, consequence, and named states stated,
C5 direction and values honest in FA/RTL and EN/LTR,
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

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics,
subject and baseline and identity, onset and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because one meaning carries agent-and-tunnel
alerting, metric-shape, credential-and-engine, and
repair-restore-rollback dialects with no declared
subject, condition, baseline, onset window, onset criteria,
onset strength, first manifestation, window, or closure, a flapping link and
a spike storm with no onset-criterion rule beside them, a
drawn peak with no condition or baseline beside a
crossed threshold, a purge with no outcome
statement beside a later reinstall, and unreported
counterparts rendered as the same absence as no subject
at-onset, with unknown, loading, and failed collapsed
into dashes, absence, fallback parties, or swallowed
reads and no forced-colors layer, while both P0 gates
and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ONS1 | Manager verdict adopting this onset process | Manager, UI/UX |
| ONS2 | One onset family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ONS3 | Subject, condition, baseline, onset window, onset criteria, onset strength, first manifestation, window, evidence, outcome, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| ONS4 | Subject identity, condition, and baseline in words beside the onset-bearing form, never a bare number or toast | Frontend #1, QA |
| ONS5 | Unknown, loading, and failed onset states named | Frontend #2, Backend |
| ONS6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ONS7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| ONS8 | Onset state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ONS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ONS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next agent-status, tunnel
alerting, chart-peak, threshold, credential,
engine-purge, repair, restore, or rollback change so
variant, subject, condition, baseline, onset window, onset
criteria, onset strength, first manifestation, and window apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last,
after a recount.
