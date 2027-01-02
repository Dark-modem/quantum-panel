# Incident process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (incident presentation, naming, incident
variants,
identity/severity/scope/impact/detection/declaration/commander/affected-subjects/status/timeline/mitigation/communication/resolution/residual/review/refusal
presentation, keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs an incident itself: a
declared operational event requiring a coordinated response — with a
published identity, severity, scope and impact, detection source and
time, declaration authority and time, incident commander or accountable
owner, affected subjects (agent, tunnel, topology, core, engine,
service, credential, or record), status lifecycle, timeline,
mitigation, operator communication, resolution criteria, residual
harm, and post-incident review. It is distinct from an episode, which
is one declared response event of a condition and may exist with no declared
incident or response; from a course, which is the
whole path of a condition over a window and may contain, sit beside, or
have no declared relation to an incident; from onset, which governs the
beginning only; from prodrome and aura, which govern signs before onset;
from flare and exacerbation, which govern sudden worsening; from
deterioration and decline, which govern a downward path; from relapse
and recurrence, which govern a condition returning after proven recovery
or remission; from remission, which governs sustained absence of signs;
from recovery, convalescence, and rehabilitation, which govern return
toward a healthy baseline; from chronicity, which governs persistence;
from prediction and forecast, which state likelihood without an observed
occurrence in this subject; from outage labels, threshold
crossing, spike, peak, trend, progress, alert, degradation, and
flapping, none of which by itself states a declared incident; and from
repair, restore, or rollback, which are response actions inside or
beside an incident rather than the declared event itself; and from
escalation, which raises handling level without by itself declaring an
incident. Incident governs the declared response event itself: the
identity, severity, scope, impact, detection, declaration, commander,
affected subjects, status, timeline, mitigation, communication,
resolution, residual harm, review, refusal, and closure. One odd
reading was not necessarily an incident, one alert was not necessarily
its declaration, silence after an alert was not necessarily resolution,
a chart peak was not necessarily incident severity, a progress bar was
not necessarily mitigation progress, and silence, delay, repeated
attempts, or an unverified override never prove declaration, impact,
mitigation, resolution, or closure by themselves; that judgement is
published, never assumed, and an incident is never dressed as an
episode alone, a whole course, onset alone, a prediction, recovery, or
a cure. It changes no surface, implements nothing, declares no
incident, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence counts.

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
| Incident presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared incident treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Incident identity, severity, scope, impact, detection, declaration authority, commander, affected subjects, status lifecycle, timeline, mitigation, communication, resolution criteria, residual harm, review, refusal, closure, retention, and incident eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a subject incident-declared on its own say-so, and no owner
treats another owner's silence as proof of an incident or of its absence.
QA only verifies and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope. Backend publishes
the identity, severity, scope, impact, detection, declaration,
commander, affected subjects, status, timeline, mitigation,
communication, resolution, residual, review, and closure rules; UI/UX
states how no-incident, suspected, declared, mitigating, monitoring,
resolved, closed, refused, and incident-unknown are presented, named,
and reached. Neither may invent the other's half: incident presentation
never states a severity, scope, impact, commander, resolution, or an
incident Backend did not publish, and no surface presents a spike, a
threshold crossing, an alert, a prediction, or a capacity limit as a
declared incident in a
way another surface contradicts. A secret beside an incident-bearing
surface is never incident text, and no credential, token, or private key
is ever rendered to prove whose incident it is.

## 2. Incident on merged `dev` today

No incident component ships, and a declared response event is rebuilt
surface by surface from competing dialects. Across the twenty-one panel
script, markup, and style files checked on merged `dev`, `incident`,
`episode`, `course`, `onset`, `escalat`, `postmortem`, `root cause`,
`timeline`, `mitigat`, `impact`, and `forced-colors` appear zero times,
while `outage` appears 2 (only in the peer-unreachable probe label,
`app.js:1077`, and its FA text, `i18n-fa.js:1069`), `alert` 212,
`warn` 490, `degrad` 63, `health` 318, `severity` 8, `acknowledg` 3,
and `resolv` 83. Whether a word means a declared incident, an alert, a
warning colour, a degraded state, or a resolved label is carried by
adjacency and a local label, and no surface names identity, severity,
scope, impact, detection, declaration, commander, affected subjects,
status, timeline, mitigation, communication, resolution, residual
harm, review, refusal, and closure together beside the subject.

Agent and tunnel alerting is the first dialect, state change named and
any start or end rule left unstated. The agents surface honestly says
revoked agents can never connect again (`app.js:642`), the mesh surface
honestly labels an operator override as unverified (`meshtabs.js:67`,
rendered in `<bdi>` at `meshtabs.js:3056`), the tunnel notification
surface honestly sends only state changes with a minimum gap per link so
a flapping tunnel cannot spam the operator (`index.html:3328`), and the
watchdog honestly monitors every minute, alerts, and optionally
auto-restarts after consecutive failures (`app.js:926`), disabled by
default to prevent CPU spike storms (`app.js:928`). Yet no surface names
whether degradation, disablement, or override was declared an
incident, by whom, at what severity and scope, who commands the
response, or whether it is resolved or merely quiet, so no-incident,
suspected, declared, mitigating, resolved, and incident-unknown are one
label apart and a spike storm reads as a declared incident.

Metric shape is the second dialect, peaks and progress drawn in full and
the declared response event they might belong to left local. The chart
surface honestly rescales when a spike leaves the visible range
(`app.js:2735`), tracks sticky peak detection on the download series
(`app.js:2768`), and keeps a burst from dipping below zero
(`app.js:2832`), the benchmark surface honestly names a packet-loss
trigger threshold (`app.js:960`), and a failure counter honestly shows
consecutive failures against its threshold (`app.js:7667`). Yet no
surface names which declared incident, if any, a spike, peak, burst, or
progress value belongs to, what its severity and impact are, or whether
mitigation is under way, so a drawn peak, a crossed threshold, a
declared incident, and a resolved condition are one rescale apart.

Credential and engine removal is the third dialect, removal named in
full and the declared response event before and after it left unstated. The
certificate surface honestly names an 825-day issuing authority
(`app.js:726`) and a previous certificate kept as backup (`app.js:727`),
a token surface honestly shows "Contents — Read-only" in `<bdi>`
(`index.html:3215`), permission failures honestly collapse to
"Permission insufficient" (`app.js:4947`), the Bagher surface honestly
preserves the SSH keypair through purge (`app.js:10766`), and the engine
surface honestly says uninstall stops the engine and deletes its files
and settings on that agent (`meshtabs.js:157-159`), because turning the
desired flag off makes the agent delete the engine, its files, and its
settings (`meshtabs.js:3197-3198`). Yet no surface names whether a
narrowed, expired, purged, or uninstalled subject was part of a
declared incident, what impact followed, or what residual harm remains
beyond the named keypair, so narrowed, removed, desired-off,
incident-affected, and incident-unknown are one confirm apart and a
removal reads as the whole incident story.

Repair, restore, and rollback are the fourth dialect, settings and
versions returned and the declared response event they answer left unstated.
The repair surface honestly offers Quick Repair (`app.js:1029`) and
Apply fix (`app.js:8495`), network settings honestly offer Restore
Previous Settings (`app.js:6119`, `6123`), the update surface honestly
says the previous binary is kept for rollback and restored if the new
panel does not start (`app.js:5298-5299`), and the mesh surface honestly
arms a 120-second rollback with Confirm keep and Rollback now
(`mesh.js:104-107`). Yet no surface names which declared incident, if any, the fix
answers, whether the fix, the old settings, or the old binary met the
resolution criteria, or what residual harm and review remain afterwards,
so repaired, restored, rolled back, resolved, and incident-unknown are
one absence apart and a fix label reads as proof the incident closed. `title=` appears 117 times across the checked files.

## 3. The incident contract

- **Incident must earn its authority.** A subject is presented as
  incident-declared only at a strength that names a real, Backend-published
  identity, severity, scope, impact, detection, declaration authority,
  commander, affected subjects, status lifecycle, timeline, mitigation,
  communication, resolution criteria, residual harm, review, and
  closure rules, and a manager verdict records why that
  variant, rather than a spike label, a threshold crossing, an alert, a
  flapping label, or direct labelling, carries the meaning. Incident
  presentation never creates a baseline, a start, an end, a peak, or an
  incident eligibility Backend did not publish, never declares an incident
  from one sample, silence, delay, or repeated attempts, never extends
  one incident to a neighbouring connection, session, cache entry,
  engine, or record, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a silent push or
  refresh alone. Presenting a spike as an incident, a first alert as its
  proven start, silence as its proven end, an open incident as already
  ended, a queued subject as already incident-declared, and an unknown subject
  as nobody are forbidden.
- **One family, named variants, declared semantics.** Incident is exactly
  one of: agent incident (one declared response event of a named condition in
  a named agent, against its baseline, start and end criteria, duration,
  peak, outcome, course relation, and refusal consequences, with revoked
  permanent refusal declared apart); tunnel incident (one declared
  occurrence in a named tunnel or topology link, with flapping declared
  apart); credential incident (one declared response event in a named
  credential through narrowing, expiry pressure, or repeated refusal,
  against its baseline, start, end, outcome, and refusal consequences);
  engine incident (one declared response event in a named engine, core, or
  service, against its baseline, start, end, outcome, and refusal
  consequences); record incident (one declared response event in a named
  record or subject, against its baseline, evidence gaps, outcome, and
  refusal consequences); or no incident, declared as such (incident
  unknown, in words). Each variant states its subject, condition,
  baseline, start criterion, start, end criterion, end or open end,
  duration, and closure in the same declaration and is never a second
  toast, badge, or refresh button in incident clothing.
- **At-baseline, suspected, incident-declared, ended, and
  incident-unknown are five facts.** A subject still at its baseline,
  signs yet to meet the incident criteria, a subject actually
  incident-declared, an incident proven ended, and a subject whose incident was
  never published are each named in words and never collapsed into one
  dash, zero, pill, dot, toast, or absence. Open-ended, refused, queued,
  waiting, remaining, recurred, superseded, expired, closed, shared, and
  unreported are distinct further facts, an incident is never dressed as
  safe or as failed without the published rule, and an incident never
  masks down, cut, expired, revoked, or not-serving — those facts are
  named beside it.
- **One subject, one incident rule.** The same subject keeps one declared
  condition, baseline, start criterion, end criterion, and duration rule
  on card, table, chart, meter, tooltip, and copied report, or the
  difference is a declared variant with its rule named in words where
  the values are compared. A chart peak beside a condition judged as an
  incident, a threshold beside the subject it later bounds never named,
  an alert beside its subject, and a subject named on one surface and
  reversed on another are forbidden without that declaration; `title`
  alone is never the incident.
- **Incident is a Backend fact, and says so.** A subject, condition,
  baseline, start, end, duration, peak, outcome, and course relation run
  on the exact Backend-published baseline and criteria, never on a
  browser timer, a string comparison of loaded reports, a source enum
  the browser maps to a friendlier word, or a fallback subject, and the
  surface names that baseline — and what repairing, restoring, rolling
  back, reconnecting, starting, cancelling, purging, or deleting the
  subject does to the incident — in words where a incident-declared label could
  appear to contradict the evidence. Baselines, starts, ends, durations,
  and peaks are Backend facts and are never decided by a browser
  percent, a meter width, a chart rescale, or a refresh habit.
- **Unknown, loading, and failed are three states.** An unreported or
  unavailable subject, condition, baseline, start, end, duration, peak,
  outcome, or course relation is named in words and never a bare dash, a
  hidden hint, an empty plan, a subject the browser supplies, or a
  silently swallowed fetch; a failed incident read names the failure,
  which part of the baseline still stands, and the retry, and never
  leaves a stale verdict dressed as current. State text follows the
  single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares one
  pattern — agent surface with subject, condition, baseline, and refusal
  consequences reachable, tunnel surface with subject, baseline, and
  flapping declared apart, engine surface with subject, start, end, and
  outcome declared, or record surface with subject, evidence gap, and
  refusal reachable — with its keyboard model stated once; the same
  subject is never incident-declared on one surface, merely spiking on
  another, and absent on a third without a verdict recording why. Acting
  on an incident states whether it declares, refuses, queues, preserves,
  bounds, closes, or deletes, what evidence it re-reads, and what stop
  and rollback do to the baseline, before the operator commits; a
  destructive refusal or closure confirms with focus on Cancel and names
  the subject it keeps out.
- **Incident is a promise kept in words.** A subject, baseline, start
  criterion, end criterion, or duration rule is never changed without
  the old and new rules both named in words before the change; a partial
  incident names which subjects were incident-declared and which were not, an
  empty or invalid incident field is refused in words, never parsed as no
  subject, unlimited incident, off, or a default, and a refused, ended,
  or closed incident is a named state, never a silent absence. A declared
  incident is part of the value: card, table, chart, meter, and copied
  report carry one subject under one declared incident rule, and incident
  presentation never turns an incident-unknown baseline into a verdict or
  a pending confirmation into a declared baseline.
- **Exactness end to end.** Display, copy, and submission carry exactly
  the published subject, condition, baseline, start, end, duration, and
  state; agent incident names its subject and condition, tunnel incident
  its subject and flapping apart, credential incident its subject and
  former scope apart, engine incident its subject and outcome, record
  incident its subject and evidence gap, and a secret beside an
  incident-bearing surface is never incident text. An incident is never
  auto-corrected by a decision; forcing an incident declaration, refusal,
  or closure is a separate, confirmed operator action on the exact
  subject and baseline.
- **Type and colour come from tokens only.** Incident text is set from
  the declared token at or above the 12px floor, selected geometry comes
  from spacing tokens, and literal sizes are closed. At-baseline,
  suspected, incident-declared, ended, incident-unknown, warning,
  and critical states are never carried by accent colour, badge, dot,
  ring, glyph, or disabled styling alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order, tab
  order, and assistive-technology order agree in FA/RTL and EN/LTR;
  technical incident values stay one token isolated in `<bdi>` under Q4,
  subject and baseline words stay with them, and no mirroring reverses
  subject and baseline, giver and receiver, before and after, start and
  end, numerator and denominator, Iran and foreign, inside and outside
  the tunnel, or download and upload. Fixed agent order under D4 is
  never re-sorted by an incident state.
- **Incident keeps its identity and actions.** Each incident-bearing
  subject or verdict names its subject in words, its condition,
  baseline, start, and end or open end are stated beside it and never by
  colour or glyph alone, and any action inside or beside an
  incident-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No incident option, subject,
  baseline, or rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** An incident-bearing subject wraps
  with its surface without clipping subject, condition, baseline, start,
  end, duration, peak, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating incident surface is a named variant with a
  keyboard-reachable path to the full declaration, never an omitted row
  alone. In forced-colors, incident identity and state survive in system
  colours and words; under reduced-motion, an incident-bearing word still
  updates in words without moving content or implying a baseline that
  has not been accepted.

## 4. Proposal gate

Every incident change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a spike label, a threshold
crossing, an alert, a flapping label, a busy flag, or direct labelling
cannot carry the meaning as well; the incident identity, subject,
identity, severity, scope, impact, detection, declaration, commander,
affected subjects, status, timeline, mitigation, communication,
resolution, residual harm, review, closure, and coverage
semantics as published by Backend, including what happens on failure,
pending, partial incident, refusal, open-ended duration, rollback, and
re-measurement and when the incident takes effect; the variant and its
presentation pattern and
no-incident/suspected/declared/mitigating/monitoring/resolved/closed/incident-unknown rule;
the surfaces and sections affected; the incident and call-site
denominator counted on merged `dev` before the change, script-injected
markup included; incident wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing incident to fake
a declared baseline, hide an outcome, overwrite a baseline silently,
spend a confirmation window silently, declare a value without its
condition, or carry state is forbidden. No data, state, rule, or effect
is invented here; an unproven incident stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Incident proof, every change

Proof is per surface, never per incident in isolation, in FA and EN,
light and dark.

- Every incident actually takes effect with its declared variant and
  semantics: the declared subject, condition, baseline, start, and end
  or open end are present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The incident is announced with its subject and state; subject,
  condition, incident-declared, ended, and incident-unknown read in words, and
  empty, loading, and failed states are named, never an exact value, a
  bare dash, a bare question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects at baseline, at
  the start criterion, at the end criterion, open-ended, and across a
  recurrence render the declared state, verdict, and label, a
  incident-declared claim follows exactly the declared rule, a partial incident
  names every subject's outcome, confirmation expiry rolls back in
  words, a failed read names which part of the baseline still stands,
  and one subject keeps one incident rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no declared/resolved,
  start/end, giver/receiver, sent/received, numerator/denominator, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, condition, baseline,
  start, end, duration, peak, closure, consequence, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the incident;
  removing colour and badge styling loses no information.
- Focus survives update and re-render; incident controls are reachable by
  keyboard with effect announced, a destructive incident or closure
  confirms with focus on Cancel, and an incident change never strands
  focus or removes its result.
- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, incident-bearing updates still
  read in words without moving content.

A surface that cannot be proven is recorded as unproven with its owner
and next step, never rounded up to a pass. Green CI alone is never
incident acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted
   on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared incident treatment and
   the pilot surface in one pull request per task branch, titled with
   name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; the denominator
   never silently shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including dynamically built
   references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken, never
   carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Incident state and empty text follow the
  same rule; no incident or state word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or a
  limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. A subject
  incident-declared inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:259`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No incident change waives either gate; a
  destructive action beside an incident-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale-evidence threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no incident labels a surface fresh, stale, online, or
  offline from an invented comparison, and no bulk-selection incident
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

Unlike denominators are never added, averaged, or turned into one
incident score. An incident change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, severity, scope, impact, detection, declaration,
commander, affected subjects, status, timeline, mitigation,
communication, resolution, residual harm, review, closure, and
identity in words, C4 incident, outcome,
consequence, and named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and baseline and identity, incident
and named states, direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries agent-and-tunnel alerting,
metric-shape, credential-and-engine, and repair-restore-rollback
dialects with no declared identity, severity, scope, impact, detection,
declaration, commander, status, timeline, mitigation, resolution,
residual harm, or review,
a flapping link and a spike storm with no start or end rule beside them,
a drawn peak with no condition or baseline beside a crossed threshold, a
purge with no outcome statement beside a later reinstall, and unreported
counterparts rendered as the same absence as no subject incident-declared,
with unknown, loading, and failed collapsed into dashes, absence,
fallback parties, or swallowed reads and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| INC1 | Manager verdict adopting this incident process | Manager, UI/UX |
| INC2 | One incident family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| INC3 | Identity, severity, scope, impact, detection, declaration, commander, affected subjects, status, timeline, mitigation, communication, resolution, residual harm, review, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| INC4 | Subject identity, condition, and baseline in words beside the incident-bearing form, never a bare number or toast | Frontend #1, QA |
| INC5 | Unknown, loading, and failed incident states named | Frontend #2, Backend |
| INC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| INC7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| INC8 | Incident state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| INC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| INC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next agent-status, tunnel alerting, chart-peak, threshold,
credential, engine-purge, repair, restore, or rollback change so
variant, subject, condition, baseline, start criterion, start, end
criterion, end, duration, peak, and course relation apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
