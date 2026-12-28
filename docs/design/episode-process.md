# Episode process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (episode presentation, naming, episode
variants,
subject/condition/baseline/start/end/duration/peak/evidence/outcome/relation/refusal
presentation, keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs an episode itself: one
bounded occurrence of a named condition in a named subject — agent,
tunnel, topology, core, engine, service, credential, or record — with a
published baseline, start criterion and start time or window, end
criterion and end time or an explicitly open end, duration, peak or
worst point where published, evidence and its gaps, outcome, and its
relation to a wider course. It is distinct from a course, which is the
whole path of a condition over a window and may contain, sit beside, or
have no declared relation to an episode; from onset, which governs the
beginning only; from prodrome and aura, which govern signs before onset;
from flare and exacerbation, which govern sudden worsening; from
deterioration and decline, which govern a downward path; from relapse
and recurrence, which govern a condition returning after proven recovery
or remission; from remission, which governs sustained absence of signs;
from recovery, convalescence, and rehabilitation, which govern return
toward a healthy baseline; from chronicity, which governs persistence;
from prediction and forecast, which state likelihood without an observed
occurrence in this subject; from incident and outage labels, threshold
crossing, spike, peak, trend, progress, alert, degradation, and
flapping, none of which by itself states a bounded episode; and from
repair, restore, or rollback, which answer a condition rather than bound
one occurrence of it. Episode governs the bounded occurrence itself: the
subject, the condition, the baseline, the start and end criteria, the
start and end, the duration, the peak, the evidence and its gaps, the
outcome, the relation to a course, what action the episode does and does
not justify, refusal, and closure. One odd reading was not necessarily
an episode, one alert was not necessarily its start, silence after an
alert was not necessarily its end, a chart peak was not necessarily the
episode peak, a progress bar was not necessarily progress through an
episode, and silence, delay, repeated attempts, or an unverified
override never prove a start, an end, a duration, or an outcome by
themselves; that judgement is published, never assumed, and an episode
is never dressed as a whole course, as onset alone, as a prediction, as
recovery, or as a cure. It changes no surface, implements nothing,
declares no episode, and claims no sign-off. Open pull requests are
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
| Episode presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared episode treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Episode identity, subject, condition, baseline, start and end criteria, start and end times, duration, peak, evidence and gaps, outcome, relation to a course, justified action, refusal, closure, retention, and episode eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a subject mid-episode on its own say-so, and no owner
treats another owner's silence as proof of an episode or of its absence.
QA only verifies and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope. Backend publishes
the subject, the condition, the baseline, and the start, end, duration,
peak, evidence, outcome, course-relation, justified-action, and closure
rules; UI/UX states how at-baseline, signs-but-undeclared, mid-episode,
ended, open-ended, refused, and episode-unknown are presented, named,
and reached. Neither may invent the other's half: episode presentation
never states a baseline, a start, an end, a peak, or an episode Backend
did not publish, and no surface presents a spike, a threshold crossing,
an alert, a prediction, or a capacity limit as a declared episode in a
way another surface contradicts. A secret beside an episode-bearing
surface is never episode text, and no credential, token, or private key
is ever rendered to prove whose episode it is.

## 2. Episode on merged `dev` today

No episode component ships, and a bounded occurrence is rebuilt surface
by surface from competing dialects. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `episode`, `course`,
`onset`, `prodrome`, `aura`, `exacerb`, `relapse`, `recurr`,
`remission`, `chronic`, `symptom`, and `incident` appear zero times (the
59 `flare` substrings are all inside the name Cloudflare), while
`outage` appears 2, `progress` 40, `phase` 45, `stage` 16, `degrad` 63,
`health` 318, and `forced-colors` zero. Whether a word means one bounded
occurrence of a named condition, a wizard step, a progress bar, a chart
shape, a threshold crossing, or a flapping link is carried by adjacency
and a local label, and no surface names subject, condition, baseline,
start criterion, start, end criterion, end, duration, peak, evidence,
outcome, course relation, justified action, refusal, and closure
together beside the subject.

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
when an episode of degradation, disablement, or override began, what
baseline and criterion would prove its start, whether it has ended or is
merely quiet, or what outcome it reached, so at-baseline, mid-episode,
flapping, ended, and episode-unknown are one label apart and a spike
storm reads as one bounded episode.

Metric shape is the second dialect, peaks and progress drawn in full and
the bounded occurrence they might belong to left local. The chart
surface honestly rescales when a spike leaves the visible range
(`app.js:2735`), tracks sticky peak detection on the download series
(`app.js:2768`), and keeps a burst from dipping below zero
(`app.js:2832`), the benchmark surface honestly names a packet-loss
trigger threshold (`app.js:960`), and a failure counter honestly shows
consecutive failures against its threshold (`app.js:7667`). Yet no
surface names which condition's episode a spike, peak, burst, or
progress value belongs to, what baseline it departed from, when it
started or ended, or whether the drawn peak was the episode peak, so a
drawn peak, a crossed threshold, a subject mid-episode, and a condition
already ended are one rescale apart.

Credential and engine removal is the third dialect, removal named in
full and the bounded occurrence before and after it left unstated. The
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
narrowed, expired, purged, or uninstalled subject passed through one
bounded episode or several, what baseline it departed from, or what
outcome followed beyond the named keypair, so narrowed, removed,
desired-off, mid-episode, and episode-unknown are one confirm apart and
a removal reads as the whole episode story.

Repair, restore, and rollback are the fourth dialect, settings and
versions returned and the bounded occurrence they answer left unstated.
The repair surface honestly offers Quick Repair (`app.js:1029`) and
Apply fix (`app.js:8495`), network settings honestly offer Restore
Previous Settings (`app.js:6119`, `6123`), the update surface honestly
says the previous binary is kept for rollback and restored if the new
panel does not start (`app.js:5298-5299`), and the mesh surface honestly
arms a 120-second rollback with Confirm keep and Rollback now
(`mesh.js:104-107`). Yet no surface names which subject, if any, was
mid-episode, when that episode started, whether the fix, the old
settings, or the old binary ended it, or whether it continued, recurred,
or closed afterwards, so repaired, restored, rolled back, not-bounded,
and episode-unknown are one absence apart and a fix label reads as proof
the episode ended. `title=` appears 117 times across the checked files.

## 3. The episode contract

- **Episode must earn its authority.** A subject is presented as
  mid-episode only at a strength that names a real, Backend-published
  subject, condition, baseline, start criterion, end criterion or open
  end, duration rule, peak rule where published, outcome, course
  relation, and closure rules, and a manager verdict records why that
  variant, rather than a spike label, a threshold crossing, an alert, a
  flapping label, or direct labelling, carries the meaning. Episode
  presentation never creates a baseline, a start, an end, a peak, or an
  episode eligibility Backend did not publish, never declares an episode
  from one sample, silence, delay, or repeated attempts, never extends
  one episode to a neighbouring connection, session, cache entry,
  engine, or record, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a silent push or
  refresh alone. Presenting a spike as an episode, a first alert as its
  proven start, silence as its proven end, an open episode as already
  ended, a queued subject as already mid-episode, and an unknown subject
  as nobody are forbidden.
- **One family, named variants, declared semantics.** Episode is exactly
  one of: agent episode (one bounded occurrence of a named condition in
  a named agent, against its baseline, start and end criteria, duration,
  peak, outcome, course relation, and refusal consequences, with revoked
  permanent refusal declared apart); tunnel episode (one bounded
  occurrence in a named tunnel or topology link, with flapping declared
  apart); credential episode (one bounded occurrence in a named
  credential through narrowing, expiry pressure, or repeated refusal,
  against its baseline, start, end, outcome, and refusal consequences);
  engine episode (one bounded occurrence in a named engine, core, or
  service, against its baseline, start, end, outcome, and refusal
  consequences); record episode (one bounded occurrence in a named
  record or subject, against its baseline, evidence gaps, outcome, and
  refusal consequences); or no episode, declared as such (episode
  unknown, in words). Each variant states its subject, condition,
  baseline, start criterion, start, end criterion, end or open end,
  duration, and closure in the same declaration and is never a second
  toast, badge, or refresh button in episode clothing.
- **At-baseline, signs-but-undeclared, mid-episode, ended, and
  episode-unknown are five facts.** A subject still at its baseline,
  signs yet to meet the episode criteria, a subject actually
  mid-episode, an episode proven ended, and a subject whose episode was
  never published are each named in words and never collapsed into one
  dash, zero, pill, dot, toast, or absence. Open-ended, refused, queued,
  waiting, remaining, recurred, superseded, expired, closed, shared, and
  unreported are distinct further facts, an episode is never dressed as
  safe or as failed without the published rule, and an episode never
  masks down, cut, expired, revoked, or not-serving — those facts are
  named beside it.
- **One subject, one episode rule.** The same subject keeps one declared
  condition, baseline, start criterion, end criterion, and duration rule
  on card, table, chart, meter, tooltip, and copied report, or the
  difference is a declared variant with its rule named in words where
  the values are compared. A chart peak beside a condition judged as an
  episode, a threshold beside the subject it later bounds never named,
  an alert beside its subject, and a subject named on one surface and
  reversed on another are forbidden without that declaration; `title`
  alone is never the episode.
- **Episode is a Backend fact, and says so.** A subject, condition,
  baseline, start, end, duration, peak, outcome, and course relation run
  on the exact Backend-published baseline and criteria, never on a
  browser timer, a string comparison of loaded reports, a source enum
  the browser maps to a friendlier word, or a fallback subject, and the
  surface names that baseline — and what repairing, restoring, rolling
  back, reconnecting, starting, cancelling, purging, or deleting the
  subject does to the episode — in words where a mid-episode label could
  appear to contradict the evidence. Baselines, starts, ends, durations,
  and peaks are Backend facts and are never decided by a browser
  percent, a meter width, a chart rescale, or a refresh habit.
- **Unknown, loading, and failed are three states.** An unreported or
  unavailable subject, condition, baseline, start, end, duration, peak,
  outcome, or course relation is named in words and never a bare dash, a
  hidden hint, an empty plan, a subject the browser supplies, or a
  silently swallowed fetch; a failed episode read names the failure,
  which part of the baseline still stands, and the retry, and never
  leaves a stale verdict dressed as current. State text follows the
  single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares one
  pattern — agent surface with subject, condition, baseline, and refusal
  consequences reachable, tunnel surface with subject, baseline, and
  flapping declared apart, engine surface with subject, start, end, and
  outcome declared, or record surface with subject, evidence gap, and
  refusal reachable — with its keyboard model stated once; the same
  subject is never mid-episode on one surface, merely spiking on
  another, and absent on a third without a verdict recording why. Acting
  on an episode states whether it declares, refuses, queues, preserves,
  bounds, closes, or deletes, what evidence it re-reads, and what stop
  and rollback do to the baseline, before the operator commits; a
  destructive refusal or closure confirms with focus on Cancel and names
  the subject it keeps out.
- **Episode is a promise kept in words.** A subject, baseline, start
  criterion, end criterion, or duration rule is never changed without
  the old and new rules both named in words before the change; a partial
  episode names which subjects were mid-episode and which were not, an
  empty or invalid episode field is refused in words, never parsed as no
  subject, unlimited episode, off, or a default, and a refused, ended,
  or closed episode is a named state, never a silent absence. A declared
  episode is part of the value: card, table, chart, meter, and copied
  report carry one subject under one declared episode rule, and episode
  presentation never turns an episode-unknown baseline into a verdict or
  a pending confirmation into a declared baseline.
- **Exactness end to end.** Display, copy, and submission carry exactly
  the published subject, condition, baseline, start, end, duration, and
  state; agent episode names its subject and condition, tunnel episode
  its subject and flapping apart, credential episode its subject and
  former scope apart, engine episode its subject and outcome, record
  episode its subject and evidence gap, and a secret beside an
  episode-bearing surface is never episode text. An episode is never
  auto-corrected by a decision; forcing an episode declaration, refusal,
  or closure is a separate, confirmed operator action on the exact
  subject and baseline.
- **Type and colour come from tokens only.** Episode text is set from
  the declared token at or above the 12px floor, selected geometry comes
  from spacing tokens, and literal sizes are closed. At-baseline,
  signs-but-undeclared, mid-episode, ended, episode-unknown, warning,
  and critical states are never carried by accent colour, badge, dot,
  ring, glyph, or disabled styling alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order, tab
  order, and assistive-technology order agree in FA/RTL and EN/LTR;
  technical episode values stay one token isolated in `<bdi>` under Q4,
  subject and baseline words stay with them, and no mirroring reverses
  subject and baseline, giver and receiver, before and after, start and
  end, numerator and denominator, Iran and foreign, inside and outside
  the tunnel, or download and upload. Fixed agent order under D4 is
  never re-sorted by an episode state.
- **Episode keeps its identity and actions.** Each episode-bearing
  subject or verdict names its subject in words, its condition,
  baseline, start, and end or open end are stated beside it and never by
  colour or glyph alone, and any action inside or beside an
  episode-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No episode option, subject,
  baseline, or rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** An episode-bearing subject wraps
  with its surface without clipping subject, condition, baseline, start,
  end, duration, peak, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating episode surface is a named variant with a
  keyboard-reachable path to the full declaration, never an omitted row
  alone. In forced-colors, episode identity and state survive in system
  colours and words; under reduced-motion, an episode-bearing word still
  updates in words without moving content or implying a baseline that
  has not been accepted.

## 4. Proposal gate

Every episode change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a spike label, a threshold
crossing, an alert, a flapping label, a busy flag, or direct labelling
cannot carry the meaning as well; the episode identity, subject,
condition, baseline, start criterion, start, end criterion, end or open
end, duration, peak, outcome, course relation, closure, and coverage
semantics as published by Backend, including what happens on failure,
pending, partial episode, refusal, open-ended duration, rollback, and
re-measurement and when the episode takes effect; the variant and its
presentation pattern and
at-baseline/signs-but-undeclared/mid-episode/ended/episode-unknown rule;
the surfaces and sections affected; the episode and call-site
denominator counted on merged `dev` before the change, script-injected
markup included; episode wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing episode to fake
a declared baseline, hide an outcome, overwrite a baseline silently,
spend a confirmation window silently, declare a value without its
condition, or carry state is forbidden. No data, state, rule, or effect
is invented here; an unproven episode stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Episode proof, every change

Proof is per surface, never per episode in isolation, in FA and EN,
light and dark.

- Every episode actually takes effect with its declared variant and
  semantics: the declared subject, condition, baseline, start, and end
  or open end are present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The episode is announced with its subject and state; subject,
  condition, mid-episode, ended, and episode-unknown read in words, and
  empty, loading, and failed states are named, never an exact value, a
  bare dash, a bare question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects at baseline, at
  the start criterion, at the end criterion, open-ended, and across a
  recurrence render the declared state, verdict, and label, a
  mid-episode claim follows exactly the declared rule, a partial episode
  names every subject's outcome, confirmation expiry rolls back in
  words, a failed read names which part of the baseline still stands,
  and one subject keeps one episode rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no at-baseline/mid-episode,
  start/end, giver/receiver, sent/received, numerator/denominator, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, condition, baseline,
  start, end, duration, peak, closure, consequence, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the episode;
  removing colour and badge styling loses no information.
- Focus survives update and re-render; episode controls are reachable by
  keyboard with effect announced, a destructive episode or closure
  confirms with focus on Cancel, and an episode change never strands
  focus or removes its result.
- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, episode-bearing updates still
  read in words without moving content.

A surface that cannot be proven is recorded as unproven with its owner
and next step, never rounded up to a pass. Green CI alone is never
episode acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted
   on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared episode treatment and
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
  of 62 keys are wired today. Episode state and empty text follow the
  same rule; no episode or state word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or a
  limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. A subject
  mid-episode inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:259`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No episode change waives either gate; a
  destructive action beside an episode-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale-evidence threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no episode labels a surface fresh, stale, online, or
  offline from an invented comparison, and no bulk-selection episode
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
episode score. An episode change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 subject, condition,
baseline, start, end, duration, peak, evidence, outcome, course
relation, closure, and identity in words, C4 episode, outcome,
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
pass; family and semantics, subject and baseline and identity, episode
and named states, direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries agent-and-tunnel alerting,
metric-shape, credential-and-engine, and repair-restore-rollback
dialects with no declared subject, condition, baseline, start criterion,
start, end criterion, end, duration, peak, outcome, or course relation,
a flapping link and a spike storm with no start or end rule beside them,
a drawn peak with no condition or baseline beside a crossed threshold, a
purge with no outcome statement beside a later reinstall, and unreported
counterparts rendered as the same absence as no subject mid-episode,
with unknown, loading, and failed collapsed into dashes, absence,
fallback parties, or swallowed reads and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| EPS1 | Manager verdict adopting this episode process | Manager, UI/UX |
| EPS2 | One episode family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| EPS3 | Subject, condition, baseline, start criterion, start, end criterion, end or open end, duration, peak, evidence, outcome, course relation, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| EPS4 | Subject identity, condition, and baseline in words beside the episode-bearing form, never a bare number or toast | Frontend #1, QA |
| EPS5 | Unknown, loading, and failed episode states named | Frontend #2, Backend |
| EPS6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| EPS7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| EPS8 | Episode state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| EPS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| EPS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next agent-status, tunnel alerting, chart-peak, threshold,
credential, engine-purge, repair, restore, or rollback change so
variant, subject, condition, baseline, start criterion, start, end
criterion, end, duration, peak, and course relation apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
