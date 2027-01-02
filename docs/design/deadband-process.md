# Deadband process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (deadband presentation,
naming, deadband variants, subject/centre/width/
inside-outside presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs every
known zone inside which a change deliberately produces
no response: a chart peak that moves only when a new
point exceeds it by two percent, a chart axis that holds
its scale while the candidate stays near it, an alert
gap inside which a state change sends nothing, an input
step below which a typed value cannot land, and a
displayed zero that covers a small measured value. It is
distinct from the hysteresis process, which governs
state memory between different enter and leave rules;
from the tolerance process, which governs the allowed
deviation around a boundary; from the threshold and
limit processes, which govern the boundary and the cap
themselves; and from rounding, which shortens a value
for display. Deadband governs the no-response zone
itself: what its centre and width are, what happens
inside it, what crossing its edge does, and how an
operator can tell "nothing changed" from "something
changed inside the band and was deliberately not acted
on". It changes no surface, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev`
evidence counts.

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
| Deadband presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared deadband treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Deadband identity, subject, centre, width, inside behaviour, edge behaviour, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the centre, the width, and the
inside and edge behaviour a change is judged by; UI/UX
states how inside, at the edge, and outside are
presented, named, and reached. Neither may invent the
other's half: deadband never states a width Backend did
not publish, and no surface presents an in-band change
as no change, or an edge crossing as the first change,
in a way another surface contradicts.

## 2. Deadband on merged `dev` today

No deadband component ships, and the no-response zone is
rebuilt per surface under competing hold habits. Across
the ten panel script, markup, and style files checked,
`deadband` appears zero times, `hysteresis` once — a code
comment, never an operator word — and `tolerance` zero,
while `threshold` appears 12 times, `baseline` 19,
`consecutive` seven, `peak` 52, and `forced-colors` zero;
whether a change fell inside a band, crossed its edge,
or never happened is carried by adjacency, local labels,
and badge colour, and no surface names subject, centre,
width, and inside behaviour together beside the value it
holds still.

The chart peak and axis are the fullest grammar and still
local. The peak honestly holds until a new point exceeds
the stored value by two percent, and says so in its
comment (`app.js:2786-2788`), re-seeding on range change,
first show, or forced animation (`app.js:2775-2784`) and
when the stored point scrolls out of view
(`app.js:2810-2816`); the axis honestly holds its stored
scale while the candidate stays above sixty percent of
it, steps one nice rung down below that, and rescales at
once when a spike leaves the visible range
(`app.js:2732-2744`), so neither marker nor gridlines
chase every sample. Yet both band widths are code
comments and constants no operator inherits, the peak
band is one-sided — it only ever moves up or resets —
and no surface names the held peak or scale as held, how
far the current value sits inside the band, or the reset
that replaced it, so a held peak, a stale peak, and a
real new peak are one line, and a quiet axis and a flat
traffic curve are one chart.

The alert gap is the second dialect, a time deadband with
an honest contract and a silent interior. External
alerts honestly state their contract — only state
changes, a minimum gap per link so a flapping tunnel
cannot spam, the first reading after a restart only a
baseline (`index.html:3328`) — with the gap itself an
operator field, minimum ten seconds (`index.html:3334`).
Yet the gap is silently re-defaulted to 120 seconds when
empty or unreported (`app.js:5517`, `5524`), a failed
settings read is swallowed in an empty catch
(`app.js:5519`), and no surface names a change that fell
inside the gap, how much of the gap remains, or which
state the operator was last told, so armed, inside the
band, and unreadable are one form and a tolerated flap
and a missed outage are one silence.

The input step is the third dialect, a deadband the
operator types into without its name. Fields honestly
declare their grain before typing — a health-check
interval in steps of 100 ms (`index.html:2247`), a speed
limit in steps of 0.1 (`index.html:3577`), a coefficient
in steps of 0.1 from 1.0 (`wizard.js:116`), and a quota
accepting any step (`index.html:3586`) — so the smallest
landable change is stated in the control. Yet no surface
names what happens to a typed value between steps —
stored, snapped, rounded, or refused — why one limit
promises tenths and its neighbour any value, or what
grain the stored value keeps, so a value inside the step
band, a value snapped to its edge, and a value refused
are one field, and the printed result returns with the
formatter's grain, not the input's.

The displayed zero and the activity window are the
fourth dialect, no-response zones with no band word at
all. The doctor honestly separates not tested, no reply,
and a measured value and judges exact loss, jitter, and
RTT against named bands (`app.js:8361-8372`), but loss
prints whole beside jitter's hundredths, so a measured
0.4 percent loss reads `0%` — inside a display deadband
nobody declared — beside a badge judged on the exact
value. Session activity honestly states its rule —
sign out after this many minutes without clicks or key
presses, background refresh is not activity, zero is off
(`index.html:3350-3351`) — yet requests within thirty
seconds of real input are marked active by a browser
constant (`app.js:202-205`) no surface names, so activity
inside the window, activity just outside it, and no
activity are one silent session. `title=` appears 115
times across the checked files.

## 3. The deadband contract

- **Deadband must earn its silence.** A change is
  presented as inside a band, at its edge, or outside
  only at a strength that names a real,
  Backend-published subject, centre, and width, and a
  manager verdict records why that variant, rather than
  the raw value or direct labelling, carries the
  meaning. Deadband never creates a width, a centre, or
  an eligibility Backend did not publish, never
  substitutes for a heading, caption, or empty state,
  and operational status is never carried by an in-band
  silence alone. Presenting an in-band change as no
  change, and an edge crossing as the first change, are
  forbidden.
- **One family, named variants, declared semantics.**
  Deadband is exactly one of: exceed-band (a stored
  value moves only when a new value exceeds it by a
  named margin); scale-band (a stored scale holds while
  the candidate stays within a named fraction of it,
  with its rung and rescale rules named);
  suppression-gap (a minimum interval with the changes
  inside it named); input-step (a declared grain with
  the between-step behaviour named); or zero-zone (a
  declared display grain under which a measured value
  prints as zero, with the exact value reachable). Each
  variant states its subject, centre, and width in the
  same declaration and is never a second toast, badge,
  or bare silence in deadband clothing.
- **Inside, at the edge, and outside are three facts.** A
  change absorbed by the band, a change landing exactly
  on the edge, and a change crossing it are each named
  in words and never collapsed into one dash, zero,
  badge, dot, or absence. Inside is never dressed as
  nothing happened or as failed without the published
  rule, a suppressed change is never proof nothing
  changed, and deadband never masks down, cut, expired,
  or not-serving — those facts are named beside it.
- **One subject, one band.** The same subject keeps one
  declared centre, width, and inside behaviour on card,
  table, chart, meter, tooltip, and copied report, or
  the difference is a declared variant with its width
  named in words where the values are compared. A
  two-percent held peak beside an unheld twin, a
  120-second gap beside an immediate alert, and a
  whole-percent loss beside a hundredth-percent jitter
  are forbidden without that declaration; `title` alone
  is never the deadband.
- **Edges are judged on the exact value, and say so.**
  An inside, edge, or outside test runs on the exact
  Backend value against its published centre and width,
  never on the printed or rounded form, and the surface
  names that order — and the distance still required to
  cross — in words where a held label could appear to
  contradict the evidence. Centres, widths, and edge
  rules are Backend facts and are never decided by a
  browser percent, a meter width, a fallback width, or
  a timer habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, centre, or width is
  named in words and never a bare dash, a hidden hint,
  an empty status, a width the browser supplies, or a
  silently swallowed fetch; a failed read names the
  failure and the retry and never leaves a stale held
  value dressed as current, and a held value shown
  before a fresh read is never shown as fresh. State
  text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — held value with its band
  reachable, gap with its suppressed changes declared,
  or field with its between-step behaviour stated — with
  its keyboard model stated once; the same subject is
  never inside on one surface, outside on another, and
  absent on a third without a verdict recording why.
  Re-checking states whether it resets the band,
  replaces the shown value immediately, on completion,
  or on expiry, what evidence it re-reads, and what stop
  does, before the operator commits; acting on a held
  value confirms with focus on Cancel and names the band
  it acts on.
- **A width is a promise kept in words.** A centre,
  width, gap, or step is never widened, narrowed, or
  re-based without the old and new bands both named in
  words before the change; a suppression gap is declared
  with the changes it absorbs, an empty or invalid width
  field is refused in words, never parsed as zero, off,
  or a default, and an absorbed change is a named state,
  never a silent absence. Declared deadband is part of
  the value: card, table, chart, meter, and copied
  report carry one value under one declared band, and
  deadband never turns an unreported value into a
  verdict or a tolerated flap into health.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, centre, width,
  inside behaviour, and state; an exceed-band names its
  margin, a scale-band names its fraction and rung rule,
  a suppression-gap names its interval, an input-step
  names its between-step behaviour, a zero-zone names
  its grain, and a secret beside a held value is never
  deadband text. Deadband is never auto-applied to a
  decision; acting on it is a separate, confirmed
  operator action on the exact value and band.
- **Type and colour come from tokens only.** Deadband
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Inside, edge,
  outside, warning, and critical states are never
  carried by accent colour, badge, dot, ring, or glyph
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical deadband values stay
  one token isolated in `<bdi>` under Q4, subject and
  scope words stay with them, and no mirroring reverses
  inside and outside, held and current, above and
  below, numerator and denominator, Iran and foreign,
  inside and outside the tunnel, or download and upload.
  Fixed agent order under D4 is never re-sorted by a held
  value.
- **Deadband keeps its identity and actions.** Each shown
  value or verdict names its subject in words, its
  centre and width are stated beside it and never by
  colour or glyph alone, and any action inside or beside
  a held value is a real control keeping the 32px
  fine-pointer and 44px touch floors. No deadband
  option, subject, or exact value is reachable only by
  hover or `title`.
- **Size and survival are declared.** A held value wraps
  with its surface without clipping subject, value,
  centre, width, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating deadband
  surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row
  alone. In forced-colors, deadband identity and state
  survive in system colours and words; under
  reduced-motion, deadband changes still without moving
  content or implying a crossing that did not happen.

## 4. Proposal gate

Every deadband change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why the
raw value or direct labelling cannot carry the meaning as
well; the deadband identity, subject, centre, width, and
inside and edge behaviour, and coverage semantics as
published by Backend, including what happens on failure,
refusal, full, expiry, and rollback and when the deadband
takes effect; the variant and its presentation pattern and
inside/edge/outside rule; the surfaces and sections
affected; the deadband and call-site denominator counted
on merged `dev` before the change, script-injected markup
included; deadband wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field
is returned, not accepted. Repurposing deadband to fake
stability, hide a change, widen a gap silently, hold a
value, or carry state is forbidden. No data, state, rule,
or effect is invented here; an unproven deadband stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Deadband proof, every change

Proof is per surface, never per deadband in isolation, in
FA and EN, light and dark.

- Every deadband actually takes effect with its declared
  variant and semantics: the declared subject, centre,
  and width are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The deadband is announced with its subject and scope;
  inside, at the edge, and outside read in words, and
  empty, loading, and failed states are named, never an
  exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: values just
  inside, at, and just outside each edge render the
  declared state, verdict, and label, and one subject
  keeps one band wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no inside/outside, held/current, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, value,
  centre, width, consequence, or action control is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  deadband; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; deadband controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  deadband change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  deadband transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never deadband acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared deadband
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Deadband state and empty text follow the same rule; no
  deadband or scope word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. A held
  value inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No deadband change waives either gate; a
  destructive action beside a held value still confirms
  with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no deadband
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection deadband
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
| SC9 copy keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned
into one deadband score. A deadband change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, centre, width, and identity in words,
C4 deadband, inside state, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, centre and width
and identity, deadband and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries exceed-band, scale-band, suppression-gap,
input-step, and zero-zone dialects with no declared centre
or width, a peak held by a private two-percent margin, an
axis held by a private sixty-percent fraction, an alert
gap re-defaulted in the browser, a step grain with no
between-step word, and a displayed zero covering a
measured value, with unknown, loading, and failed
collapsed into dashes, absence, fallback widths, or
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DBD1 | Manager verdict adopting this deadband process | Manager, UI/UX |
| DBD2 | One deadband family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DBD3 | Subject, centre, width, and inside behaviour declared for every variant, FA and EN | Frontend #1, Backend |
| DBD4 | Subject identity, centre, and width in words beside the shown form, never a bare silence or badge | Frontend #1, QA |
| DBD5 | Unknown, loading, and failed deadband states named | Frontend #2, Backend |
| DBD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DBD7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| DBD8 | Deadband state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DBD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DBD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next exceed-band, scale-band,
suppression-gap, input-step, or zero-zone change so
variant, subject, centre, and width apply from the start.
It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
