# Prodrome process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (prodrome presentation,
naming, prodrome variants, subject/anticipated-condition/baseline/
early-signs/lead-window/evidence/outcome/refusal
presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs prodrome itself: a subject — agent,
tunnel, topology, core, engine, service, credential, or
record — showing named early signs, before onset, of a
named anticipated condition, against a published
baseline, sign set, lead window, and evidence rule. It
is distinct from prodrome and exacerbation, which govern
sudden worsening of a condition already present; from
relapse and recurrence, which govern a condition
returning after proven recovery or remission; from
remission, which governs sustained absence of signs;
from prediction and forecast, which state likelihood
without observed early signs in this subject; from
threshold crossing, spike, alert, degradation, and
flapping, none of which by itself states a prodrome;
and from repair, restore, or rollback, which answer a
condition rather than precede it. Prodrome governs the
early-sign period itself: the subject, the anticipated
condition, the baseline before the signs, the named
early signs, the lead window, the evidence, the
possible outcomes (onset, no onset, or unresolved),
what action the signs do and do not justify, refusal,
and closure. One odd reading was not necessarily a
prodrome, a warning colour was not necessarily an early
sign of a named condition, a subject is not prodromal
by one sample, and silence, delay, repeated attempts,
or an unverified override never prove a prodrome or
its passing by themselves; that judgement is published,
never assumed, and a prodrome is never dressed as the
condition itself, as a prediction of certainty, or as
recovery. It changes no surface, implements nothing,
declares no prodrome, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged
`dev` evidence counts.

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
| Prodrome presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared prodrome treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Prodrome identity, subject, anticipated condition, baseline, early signs, sign criteria, lead window, evidence, outcome, justified action, refusal, closure, retention, and prodrome eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a subject prodromal on its own say-so,
and no owner treats another owner's silence as proof of
a prodrome or of its passing. QA only verifies and does
not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the anticipated condition, the
baseline, and the early-sign, lead-window, evidence,
outcome, justified-action, and closure rules;
UI/UX states how at-baseline, signs-but-undeclared,
prodromal, passing, passed, refused, and prodrome-unknown
are presented, named, and reached. Neither may invent
the other's half: prodrome never states a baseline, a
sign strength, a lead window, or a prodrome Backend did not publish,
and no surface presents a spike, a threshold crossing,
an alert, a prediction, or a capacity limit as a declared
prodrome in a way another surface contradicts. A secret
beside a prodrome-bearing surface is never prodrome text, and
no credential, token, or private key is ever rendered
to prove whose early signs they are.

## 2. Prodrome on merged `dev` today

No prodrome component ships, and early signs are
rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `prodrome`, `prodromal`,
`precursor`, `early warning`, `warning sign`,
`foreshadow`, `herald`, `premonitory`, `aura`,
`symptom`, `predict`, and `forecast` appear zero times,
while `sign` appears 134, `warn` 490, `alert` 212,
`threshold` 17, `spike` 6, `degrad` 63, `health` 318,
and `forced-colors` zero. Whether a word means named
early signs of a named anticipated condition, a chart
shape, a threshold crossing, a flapping link, or a
condition already present is carried by adjacency and a
local label, and no surface names subject, anticipated
condition, baseline, early signs, sign criteria, lead
window, evidence, outcome, justified action, refusal,
and closure together beside the subject.

Agent and tunnel alerting is the first dialect, state
change named and any early-sign rule left unstated. The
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
overridden agent or tunnel can prodrome, what baseline,
early signs, lead window, or evidence would prove it,
or what outcome followed, so at-baseline,
signs-but-undeclared, prodromal, flapping, and
prodrome-unknown are one label apart and a spike storm
reads as a declared prodrome.

Metric shape is the second dialect, peaks drawn in full
and the anticipated condition they might precede left
local. The chart
surface honestly rescales when a spike leaves the
visible range (`app.js:2735`), tracks sticky peak
detection on the download series (`app.js:2768`), and
keeps a burst from dipping below zero (`app.js:2832`),
the benchmark surface honestly names a packet-loss
trigger threshold (`app.js:960`), and a failure counter
honestly shows consecutive failures against its
threshold (`app.js:7667`). Yet no surface names which
anticipated condition a spike, peak, or burst is an
early sign of, what baseline it rose from, what lead
window applies, or whether onset followed, so a drawn
peak, a crossed threshold, a prodromal subject, and a
condition already present are one rescale apart.

Credential and engine removal is the third dialect,
removal named in full and any early signs before it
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
uninstalled subject showed early signs before it was
removed, what baseline they departed from, or what
outcome followed beyond the named keypair, so narrowed,
removed, desired-off, prodromal, and prodrome-unknown
are one confirm apart and a removal reads as the whole
early-sign story.

Repair, restore, and rollback are the fourth dialect,
settings and versions returned and the early signs
they answer left unstated. The repair surface honestly
offers Quick Repair (`app.js:1029`) and Apply fix
(`app.js:8495`), network settings honestly offer
Restore Previous Settings (`app.js:6119`, `6123`), the
update surface honestly says the previous binary is
kept for rollback and restored if the new panel does
not start (`app.js:5298-5299`), and the mesh surface
honestly arms a 120-second rollback with Confirm keep
and Rollback now (`mesh.js:104-107`). Yet no surface
names which subject, if any, was prodromal, which early
signs it showed, what lead window applied, or whether
onset followed after the fix, the old settings, or the
old binary came back, so repaired, restored, rolled
back, passed-without-onset, and prodrome-unknown are
one absence apart and a fix label reads as proof the
prodrome passed without onset.
`title=` appears 117 times across the checked files.

## 3. The prodrome contract

- **Prodrome must earn its authority.** A subject is
  presented as prodromal only at a strength that names a
  real, Backend-published subject, pre-existing
  condition, baseline, lead window, early-sign criteria,
  sign strength, strongest sign, window, outcome, and closure
  rules, and a manager verdict records why that
  variant, rather than a spike label, a threshold
  crossing, an alert, a flapping label, or direct
  labelling, carries the meaning. Prodrome never creates a
  baseline, a sign strength, a strongest sign, or a prodrome eligibility
  Backend did not publish, never declares a prodrome from
  one sample, silence, delay, or repeated attempts, and
  never extends one prodrome to a neighbouring connection,
  session, cache entry, engine, or record, never
  substitutes for a heading, caption, or empty state,
  and operational status is never carried by a silent
  push or refresh alone. Presenting a spike as a prodrome,
  a threshold crossing as a early-sign, the anticipated condition as
  already present, a passing prodrome as
  recovered, a queued subject as already prodromal, and
  an unknown subject as nobody are forbidden.
- **One family, named variants, declared semantics.**
  Prodrome is exactly one of: agent prodrome (a named agent
  showing named early signs of a named anticipated
  condition, against its baseline, early signs, lead
  window, outcome, and refusal consequences, with
  revoked permanent refusal declared apart); tunnel
  prodrome (a named tunnel or topology link whose named
  anticipated condition, with flapping declared
  apart); credential prodrome (a named credential whose
  anticipated condition after narrowing,
  expiry pressure, or repeated refusal, against its
  baseline, sign strength, outcome, and refusal
  consequences); engine prodrome (a named engine, core, or
  service showing early signs of a named anticipated
  condition,
  against its baseline, strongest sign, outcome, and
  refusal consequences); record prodrome (a named record
  or subject showing early signs of a named anticipated
  condition,
  against its baseline, evidence gap, outcome,
  and refusal consequences); or no prodrome, declared as
  such (prodrome unknown, in words). Each variant states
  its subject, condition, baseline, lead window, early-sign
  criteria, sign strength, strongest sign, window, and closure in the
  same declaration and is never a second toast, badge,
  or refresh button in prodrome clothing.
- **At-baseline, signs-but-undeclared, prodromal, and
  prodrome-unknown are four facts.** A subject still at
  its baseline, signs yet to meet the early-sign
  criteria, a subject actually prodromal before
  onset, and a subject whose prodrome was never
  published are each named in words and never collapsed
  into one dash, zero, pill, dot, toast, or absence.
  Passing, passed-without-onset, onset-followed,
  refused, queued, waiting, remaining, relapsed,
  superseded, expired, closed, shared, and unreported
  are distinct further facts, prodrome is never dressed as
  safe or as failed without the published rule, and
  prodrome never masks down, cut, expired, revoked, or
  not-serving — those facts are named beside it.
- **One subject, one prodrome rule.** The same subject
  keeps one declared condition, baseline, early-sign
  criteria, sign strength, and strongest sign rule on card, table,
  chart, meter, tooltip, and copied report, or the
  difference is a declared variant with its rule named
  in words where the values are compared. A chart peak
  beside a condition judged as a prodrome, a threshold
  beside the subject it later precedes never named, an
  alert beside its subject, and a subject named on one
  surface and reversed on another are forbidden without
  that declaration; `title` alone is never the prodrome.
- **Prodrome is a Backend fact, and says so.** A subject,
  condition, baseline, lead window, early-sign criteria,
  sign strength, strongest sign, window, outcome, and closure
  outcome run on the exact Backend-published baseline,
  never on a browser timer, a string comparison of
  loaded reports, a source enum the browser maps to a
  friendlier word, or a fallback subject, and the
  surface names that baseline — and what repairing,
  restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to
  the prodrome — in words where a prodromal label could
  appear to contradict the evidence. Baselines, lead windows,
  sign strengths, strongest signs, windows, and durations are Backend
  facts and are never decided by a browser percent, a
  meter width, a chart rescale, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, condition,
  baseline, lead window, early-sign criteria, sign strength, strongest sign,
  window, or prodrome outcome is named in words and never
  a bare dash, a hidden hint, an empty plan, a subject
  the browser supplies, or a silently swallowed fetch;
  a failed prodrome read names the failure, which part of
  the baseline still stands, and the retry, and never
  leaves a stale verdict dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each
  variant declares one pattern — agent surface with
  subject, condition, baseline, and refusal consequences
  reachable, tunnel surface with subject, baseline, and
  flapping declared apart, engine surface with subject,
  strongest sign, outcome, and outcome declared, or
  record surface with subject, evidence gap, and
  refusal reachable — with its keyboard model stated
  once; the same subject is never prodromal on one
  surface, merely spiking on another, and absent on a
  third without a verdict recording why. Acting on a
  prodrome states whether it declares, refuses, queues,
  preserves, passes, closes, or deletes, what evidence
  it re-reads, and what stop and rollback do to the
  baseline, before the operator commits; a destructive
  refusal or closure confirms with focus on Cancel and
  names the subject it keeps out.
- **Prodrome is a promise kept in words.** A subject,
  baseline, early-sign criteria, sign strength, or strongest sign rule
  is never changed without the old and new rules both
  named in words before the change; a partial prodrome
  names which subjects was prodromal and which did not, an
  empty or invalid prodrome field is refused in words,
  never parsed as no subject, unlimited sign strength, off,
  or a default, and a refused, passed, or closed prodrome
  is a named state, never a silent absence. Declared
  prodrome is part of the value: card, table, chart,
  meter, and copied report carry one subject under one
  declared prodrome rule, and prodrome never turns a
  prodrome-unknown baseline into a verdict or a pending
  confirmation into a declared baseline.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  condition, baseline, lead window, sign strength, strongest sign, and
  state; agent prodrome names its subject and condition,
  tunnel prodrome its subject and flapping apart,
  credential prodrome its subject and former scope apart,
  engine prodrome its subject and outcome, record
  prodrome its subject and evidence gap, and a secret
  beside a prodrome-bearing surface is never prodrome text.
  Prodrome is never auto-corrected by a decision; forcing
  a prodrome declaration, refusal, or closure is a
  separate, confirmed operator action on the exact
  subject and baseline.
- **Type and colour come from tokens only.** Prodrome text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens,
  and literal sizes are closed. At-baseline,
  signs-but-undeclared, prodromal, passing,
  prodrome-unknown, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical prodrome values
  stay one token isolated in `<bdi>` under Q4, subject
  and baseline words stay with them, and no mirroring
  reverses subject and baseline, giver and receiver,
  before and after, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never
  re-sorted by a prodrome state.
- **Prodrome keeps its identity and actions.** Each
  prodrome-bearing subject or verdict names its subject in
  words, its condition, baseline, lead window, and sign strength
  are stated beside it and never by colour or glyph
  alone, and any action inside or beside a
  prodrome-bearing surface is a real control keeping the
  32px fine-pointer and 44px touch floors. No prodrome
  option, subject, baseline, or rollback path is
  reachable only by hover or `title`.
- **Size and survival are declared.** A prodrome-bearing
  subject wraps with its surface without clipping
  subject, condition, baseline, lead window, sign strength, strongest sign,
  window, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating prodrome
  surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row
  alone. In forced-colors, prodrome identity and state
  survive in system colours and words; under
  reduced-motion, a prodrome-bearing word still updates in
  words without moving content or implying a baseline
  that has not been accepted.

## 4. Proposal gate

Every prodrome change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why
a spike label, a threshold crossing, an alert, a
flapping label, a busy flag, or direct labelling cannot
carry the meaning as well; the prodrome identity, subject,
condition, baseline, lead window, early-sign criteria,
sign strength, strongest sign, window, outcome, closure, and
coverage semantics as published by Backend, including
what happens on failure, pending, partial prodrome,
refusal, lead-window expiry, rollback, and re-measurement
and when the prodrome takes effect; the variant and its
presentation pattern and
at-baseline/signs-but-undeclared/prodromal/prodrome-unknown
rule; the surfaces and sections affected; the prodrome and
call-site denominator counted on merged `dev` before
the change, script-injected markup included; prodrome
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single
denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any
field is returned, not accepted. Repurposing prodrome to
fake a declared baseline, hide outcome, overwrite
a baseline silently, spend a window or confirmation
window silently, declare a value without its condition,
or carry state is forbidden. No data, state, rule, or
effect is invented here; an unproven prodrome stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Prodrome proof, every change

Proof is per surface, never per prodrome in isolation, in
FA and EN, light and dark.

- Every prodrome actually takes effect with its declared
  variant and semantics: the declared subject,
  condition, baseline, lead window, and sign strength are present
  at that call site, verified in the rendered layout,
  not assumed from the control name.
- The prodrome is announced with its subject and sign strength;
  subject, condition, prodromal, and prodrome-unknown read
  in words, and empty, loading, and failed states are
  named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects
  at baseline, at lead window, at strongest sign, at lead-window expiry, at
  passing, and across passing render the declared
  state, verdict, and label, a prodromal claim follows
  exactly the declared rule, a partial prodrome names
  every subject's outcome, confirmation expiry rolls
  back in words, a failed read names which part of the
  baseline still stands, and one subject keeps one
  prodrome rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  at-baseline/prodromal, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  condition, baseline, lead window, sign strength, strongest sign, window,
  closure, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside
  the prodrome; removing colour and badge styling loses
  no information.
- Focus survives update and re-render; prodrome controls
  are reachable by keyboard with effect announced, a
  destructive prodrome or closure confirms with focus on
  Cancel, and a prodrome change never strands focus or
  removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, prodrome-bearing updates still without
  moving content.

A surface that cannot be proven is recorded as
unproven with its owner and next step, never rounded
up to a pass. Green CI alone is never prodrome acceptance,
and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX
   states the variant, presentation pattern, and state
   rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared prodrome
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
  QA verifies. Zero of 62 keys are wired today. Prodrome
  state and empty text follow the same rule; no prodrome
  or sign strength word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A subject
  prodromal inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the
  danger button (`app.js:259`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with
  dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No prodrome change
  waives either gate; a destructive action beside a
  prodrome-bearing surface still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so
  no prodrome labels a surface fresh, stale, online, or
  offline from an invented comparison, and no
  bulk-selection prodrome pattern is introduced under D1.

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
turned into one prodrome score. A prodrome change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, condition, baseline, lead window, sign strength,
strongest sign, window, closure, and identity in words, C4 prodrome,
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
subject and baseline and identity, prodrome and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because one meaning carries agent-and-tunnel
alerting, metric-shape, credential-and-engine, and
repair-restore-rollback dialects with no declared
subject, condition, baseline, lead window, early-sign criteria,
sign strength, strongest sign, window, or closure, a flapping link and
a spike storm with no early-sign rule beside them, a
drawn peak with no condition or baseline beside a
crossed threshold, a purge with no outcome
statement beside a later reinstall, and unreported
counterparts rendered as the same absence as no subject
prodromal, with unknown, loading, and failed collapsed
into dashes, absence, fallback parties, or swallowed
reads and no forced-colors layer, while both P0 gates
and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PDM1 | Manager verdict adopting this prodrome process | Manager, UI/UX |
| PDM2 | One prodrome family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PDM3 | Subject, condition, baseline, lead window, early-sign criteria, sign strength, strongest sign, window, evidence, outcome, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| PDM4 | Subject identity, condition, and baseline in words beside the prodrome-bearing form, never a bare number or toast | Frontend #1, QA |
| PDM5 | Unknown, loading, and failed prodrome states named | Frontend #2, Backend |
| PDM6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PDM7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| PDM8 | Prodrome state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PDM9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PDM10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next agent-status, tunnel
alerting, chart-peak, threshold, credential,
engine-purge, repair, restore, or rollback change so
variant, subject, condition, baseline, lead window, early-sign
criteria, sign strength, strongest sign, and window apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last,
after a recount.
