# Hysteresis process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (hysteresis presentation,
naming, hysteresis variants, subject/state/enter-rule/
leave-rule presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`,
and `benchmark`. This document governs every known state
that deliberately does not flip on a single crossing: a
chart peak held until a new point exceeds it, a watchdog
counting consecutive failures before it acts, an alert
gap suppressing flapping, a doctor badge judged on one
run, and a pending transition awaiting confirmation. It
is distinct from the tolerance process, which governs
the allowed band around one boundary; from the threshold
and limit processes, which govern the boundary and the
cap themselves; from the pacing and fairness concerns
inside other processes; and from debounce, which delays
an input rather than holding a state. Hysteresis governs
state memory: which threshold enters a state, which
different threshold, count, or duration leaves it, what
the held state is called while evidence disagrees, and
when the memory resets. It changes no surface,
implements nothing, waives no gate, and claims no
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
| Hysteresis presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared hysteresis treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Hysteresis identity, subject, held state, enter and leave thresholds, counts, durations, reset and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the held state, the enter rule,
the leave rule, and the reset rule a crossing is judged
by; UI/UX states how held, entering, leaving, and reset
are presented, named, and reached. Neither may invent
the other's half: hysteresis never states a threshold, a
count, or a duration Backend did not publish, and no
surface presents a held state as current evidence, or a
single crossing as a settled change, in a way another
surface contradicts.

## 2. Hysteresis on merged `dev` today

No hysteresis component ships, and state memory is
rebuilt per surface under competing hold habits. Across
the ten panel script, markup, and style files checked,
`hysteresis` appears once — a code comment, never an
operator word — `deadband`, `cooldown`, `dwell`, and
`oscillat` zero, while `consecutive` appears seven
times, `flap` two, `debounce` one, `stable` 93, `peak`
72, and `forced-colors` zero; whether a state is held,
entering, leaving, suppressed, or reset is carried by
adjacency, local labels, and badge colour, and no
surface names subject, held state, enter rule, leave
rule, and reset together beside the verdict it colours.

The chart peak is the fullest grammar and still local.
It honestly holds its stored peak until a new point
exceeds it by two percent, and says so in its comment
(`app.js:2786-2788`), re-seeds on range change, first
show, or forced animation (`app.js:2775-2784`), and
re-seeds again when the stored point scrolls out of
view (`app.js:2810-2816`), so the marker does not chase
every sample. Yet the two-percent enter rule is a code
comment no operator inherits, there is no leave rule at
all — the peak only ever moves up or resets — and no
surface names the held peak as held, its age, or the
reset that replaced it, so a held peak, a stale peak,
and a real new peak are one line.

The watchdog is the second dialect, persistence counted
without a leave rule. It honestly prints consecutive
fails against its threshold (`app.js:7667`) beside a
labelled alert threshold (`index.html:2798`), and its
hint honestly states the cadence and the consequence —
checks every minute, alerts, and optional auto-restart
after consecutive failures (`index.html:2782`). Yet the
threshold falls back to 2 in the browser when unreported
(`app.js:7667`), no surface names how many consecutive
successes clear the count, whether one success resets
it, or whether the held health state lags the last
check, so entering failure, held failure, and recovered
are one counter.

The alert gap is the third dialect, suppression timed
without a held-state word. External alerts honestly
state their contract — only state changes, a minimum
gap per link so a flapping tunnel cannot spam, the first
reading after a restart only a baseline
(`index.html:3328`) — with the gap itself an operator
field (`index.html:3334`). Yet the gap is silently
re-defaulted to 120 seconds when empty or unreported
(`app.js:5517`, `5524`), a failed settings read is
swallowed in an empty catch, and no surface names a
suppressed alert, a crossing inside the gap, or which
state the operator was last told, so armed, suppressed,
and unreadable are one form and a tolerated flap and a
missed outage are one silence.

The doctor badge and pending states are the fourth
dialect, no memory where memory is implied. The badge
honestly separates not tested, no reply, and a measured
value and judges exact loss, jitter, and RTT against
named bands (`app.js:8361-8372`), but one run outside
the band and a link persistently outside it wear one
badge with no enter count, leave rule, or held word, so
a lucky run, an unlucky run, and a stable link are one
verdict. Pending is named honestly in places — a core
without its catalog row is `pending`, never an invented
number — yet no surface names what would confirm or
clear the pending state or how long it has been held.
`title=` appears 99 times across the checked files.

## 3. The hysteresis contract

- **Hysteresis must earn its memory.** A state is
  presented as held, entering, leaving, or reset only
  at a strength that names a real, Backend-published
  subject, held state, enter rule, and leave rule, and
  a manager verdict records why that variant, rather
  than the raw value or direct labelling, carries the
  meaning. Hysteresis never creates a threshold, a
  count, a duration, or an eligibility Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried
  by a held state alone. Presenting a held state as
  current evidence, and a single crossing as a settled
  change, are forbidden.
- **One family, named variants, declared semantics.**
  Hysteresis is exactly one of: dual-threshold (separate
  enter and leave thresholds, both named);
  count hysteresis (a required consecutive count to
  enter, and its clearing count named); duration
  hysteresis (a required dwell to enter or leave,
  named); suppression hysteresis (a minimum gap with
  the suppressed crossings named); or held-marker (a
  stored peak or value with its exceed rule and reset
  named). Each variant states its subject, held state,
  and both rules in the same declaration and is never a
  second toast, badge, or bare counter in hysteresis
  clothing.
- **Held, entering, and leaving are three facts.** A
  state held against newer evidence, a crossing
  accumulating toward entry, and a recovery accumulating
  toward leaving are each named in words and never
  collapsed into one dash, zero, badge, dot, or absence.
  Held is never dressed as freshly measured or as failed
  without the published rule, a suppressed crossing is
  never proof nothing crossed, and hysteresis never
  masks down, cut, expired, or not-serving — those facts
  are named beside it.
- **One subject, one memory.** The same subject keeps one
  declared enter rule, leave rule, and reset on card,
  table, chart, meter, tooltip, and copied report, or
  the difference is a declared variant with both rules
  named in words where the states are compared. A
  two-percent held peak beside an unheld twin, a
  consecutive-fail counter beside a single-run badge,
  and a 120-second gap beside an immediate alert are
  forbidden without that declaration; `title` alone is
  never the hysteresis.
- **Crossings are judged on the exact value, and say so.**
  An enter, leave, suppression, or eligibility test runs
  on the exact Backend value against its published
  rules, never on the printed or rounded form, and the
  surface names that order — and the count or duration
  still required — in words where a held label could
  appear to contradict the evidence. Enter and leave
  thresholds, counts, durations, and resets are Backend
  facts and are never decided by a browser percent, a
  meter width, a fallback threshold, or a timer habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable state, rule, or count is
  named in words and never a bare dash, a hidden hint,
  an empty status, a threshold the browser supplies, or
  a silently swallowed fetch; a failed read names the
  failure and the retry and never leaves a stale held
  verdict dressed as current, and a held value shown
  before a fresh read is never shown as fresh. State
  text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — held value with both rules
  reachable, counter with its clearing rule declared, or
  verdict card with its enter and leave evidence — with
  its keyboard model stated once; the same subject is
  never held on one surface, entering on another, and
  absent on a third without a verdict recording why.
  Re-checking states whether it resets the memory,
  replaces the shown state immediately, on completion,
  or on expiry, what evidence it re-reads, and what stop
  does, before the operator commits; acting on a held
  verdict confirms with focus on Cancel and names the
  rules it acts on.
- **A rule is a promise kept in words.** An enter or
  leave threshold, count, duration, or gap is never
  widened, narrowed, or re-based without the old and new
  rules both named in words before the change; a minimum
  gap is declared with the alerts it suppresses, an empty
  or invalid rule field is refused in words, never parsed
  as zero, off, or a default, and a suppressed crossing
  is a named state, never a silent absence. Declared
  hysteresis is part of the state: card, table, chart,
  meter, and copied report carry one state under one
  declared memory, and hysteresis never turns an
  unreported value into a verdict or a tolerated flap
  into health.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, held state, enter
  rule, leave rule, reset, and state; a dual-threshold
  state names both thresholds, a count state names its
  clearing count, a suppression state names its gap, a
  held marker names its exceed rule and reset, and a
  secret beside a held value is never hysteresis text.
  Hysteresis is never auto-applied to a decision; acting
  on it is a separate, confirmed operator action on the
  exact state and rules.
- **Type and colour come from tokens only.** Hysteresis
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Held, entering,
  leaving, warning, and critical states are never carried
  by accent colour, badge, dot, ring, or glyph alone; the
  state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical hysteresis values stay
  one token isolated in `<bdi>` under Q4, subject and
  scope words stay with them, and no mirroring reverses
  held and current, entering and leaving, above and
  below, numerator and denominator, Iran and foreign,
  inside and outside the tunnel, or download and upload.
  Fixed agent order under D4 is never re-sorted by a held
  state.
- **Hysteresis keeps its identity and actions.** Each
  shown state or verdict names its subject in words, its
  enter and leave rules are stated beside it and never by
  colour or glyph alone, and any action inside or beside
  a held value is a real control keeping the 32px
  fine-pointer and 44px touch floors. No hysteresis
  option, subject, or exact value is reachable only by
  hover or `title`.
- **Size and survival are declared.** A held state wraps
  with its surface without clipping subject, state, enter
  rule, leave rule, reset, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating hysteresis
  surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row
  alone. In forced-colors, hysteresis identity and state
  survive in system colours and words; under
  reduced-motion, hysteresis changes still without moving
  content or implying a crossing that did not happen.
## 4. Proposal gate

Every hysteresis change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why the
raw value or direct labelling cannot carry the meaning as
well; the hysteresis identity, subject, held state, enter rule,
leave rule, and reset, and
coverage semantics as published by Backend, including
what happens on failure, refusal, full, expiry, and
rollback and when the hysteresis takes effect; the variant
and its presentation pattern and held/entering/leaving
rule; the surfaces and sections affected; the hysteresis
and call-site denominator counted on merged `dev` before
the change, script-injected markup included; hysteresis
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned,
not accepted. Repurposing hysteresis to fake stability,
hide a crossing, widen a gap silently, hold a
state, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unproven
hysteresis stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Hysteresis proof, every change

Proof is per surface, never per hysteresis in isolation, in
FA and EN, light and dark.

- Every hysteresis actually takes effect with its declared
  variant and semantics: the declared subject, held state,
  enter rule, and leave rule are present at
  that call site, verified in the rendered layout, not
  assumed from the control name.
- The hysteresis is announced with its subject and scope;
  held, entering, and leaving read in words, and empty,
  loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied
  zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: values just
  inside, at, and just outside each enter and leave
  threshold and count render the declared state, verdict, and
  label, and one subject keeps one memory wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no held/current, entering/leaving, sent/received, numerator/denominator,
  or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, value,
  enter rule, leave rule, reset, consequence, or action
  control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  hysteresis; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; hysteresis controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and an
  hysteresis change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  hysteresis transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never hysteresis acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared hysteresis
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
  Hysteresis state and empty text follow the same rule; no
  hysteresis or scope word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. An
  held value inside that drawer follows this process,
  and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No hysteresis change waives either gate; a
  destructive action beside a held value still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no hysteresis
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection hysteresis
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
into one hysteresis score. An hysteresis change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, held state, rules, and identity in words,
C4 hysteresis, held state, and named states stated, C5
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
is the only pass; family and semantics, enter and leave rules
and identity, hysteresis and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries held-peak, consecutive-count,
suppression-gap, and single-run dialects with no
declared enter or leave rule, a peak held by a private
two-percent rule, a watchdog counter with no clearing
rule and a browser fallback threshold, an alert gap
re-defaulted in the browser, and a single-run badge
with no memory, with unknown, loading, and failed
collapsed into dashes, absence, fallback
thresholds, or swallowed reads and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| HYS1 | Manager verdict adopting this hysteresis process | Manager, UI/UX |
| HYS2 | One hysteresis family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| HYS3 | Subject, held state, enter rule, leave rule, and reset declared for every variant, FA and EN | Frontend #1, Backend |
| HYS4 | Subject identity, enter rule, and leave rule in words beside the shown form, never a bare counter or badge | Frontend #1, QA |
| HYS5 | Unknown, loading, and failed hysteresis states named | Frontend #2, Backend |
| HYS6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| HYS7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| HYS8 | Hysteresis state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| HYS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| HYS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next dual-threshold, count,
duration, suppression, or held-marker change
so variant, subject, held state, enter rule, and leave rule
apply from
the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after
a recount.
