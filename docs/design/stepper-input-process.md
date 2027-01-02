# Stepper input process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (stepper anatomy, increment and
bound presentation, at-bound behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
an operator nudges a Backend-published quantity up or down by a
declared step — the increment and decrement controls beside a
numeric value, their keyboard equivalents, and what happens at
the minimum and maximum — in FA/RTL and EN/LTR, both themes,
forced-colors, narrow width, and zoom. It changes no bound, no
step, and no endpoint, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[form and validation](form-validation-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[typography and spacing](typography-spacing-standard.md),
[iconography](iconography-standard.md),
[empty and error state](empty-error-state-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Stepper anatomy, step/bound text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Stepper component and pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Quantity, bounds, step, unit, effect truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes the
quantity a stepper moves — what the number means, its minimum
and maximum, the meaningful increment, its unit, whether zero
or exclusion is a real state, and when a change takes effect.
UI/UX states how that truth is presented: the step in words,
the two controls and their names, the at-bound state, and the
apply moment. Presentation never invents a bound or a step,
never lets a press move the value by an amount nobody declared,
and never presents a browser default as a product decision. A
design token is never a credential token; server and
credential-token matters stay with DevOps.

## 2. Stepper surfaces on merged `dev` today

No stepper component ships. The word itself belongs to wizard
progress — `.pbw-stepper-wrap` and `bwStepperHTML()`
(`app.js:9956`, `10225`; `enterprise.css:2441-2442`) — while
increment and decrement are left entirely to the raw browser
spin buttons on 58 native `type="number"` fields scattered
across six panel files: 27 in `index.html`, 12 in `app.js`, 7
in `topology.js`, 5 in `wizard.js`, 4 in `mesh.js`, and 3 in
`meshtabs.js`. No custom plus/minus pair exists, no
`role="spinbutton"` appears anywhere, and no code calls
`stepUp` or `stepDown`, so there is no declared control whose
name, size, or at-bound behaviour anyone owns.

The step is mostly a silent browser default. Only 9 of the 58
fields declare a `step` beside the number input: the
health-check interval steps by 100 between 500 and 10000 ms
(`index.html:2247`), re-declared in a template literal
(`app.js:11937`); bandwidth and pool counts step by 1
(`index.html:2654`, `2716`, `2721`, `2745`); speed and the
wizard coefficient step by 0.1 (`index.html:3577`,
`wizard.js:116`); and quota declares `step="any"`
(`index.html:3586`), which removes stepping granularity
altogether. The other 49 fields take the browser's default
increment of 1 whether or not 1 is meaningful — a TTL of
60–3600 seconds (`index.html:2225`), an alert gap of 10–86400
seconds (`index.html:3333`), and ports up to 65535
(`index.html:2060`) all nudge one unit at a time, and nothing
beside any field states the increment in words before the
first press.

Bounds are uneven, so the ends of the travel are uneven too.
Strong fields carry both ends in markup — pool count 2–1000
with a wired hint (`index.html:2716`), backhaul pool 1–64
(`index.html:2745`) — beside setup ports and a pool size with
no bounds at all, only placeholder examples
(`index.html:2382-2385`), where stepping has no declared end
to stop at. One label states a discontinuous rule its
attributes cannot: "Minutes (0, or 5–1440)" over
`min="0" max="1440"` (`index.html:3352`), so stepping from 0
lands on 1, a value the label forbids, with no hint explaining
the jump. The one live-clamp, agent expiry held to the
Backend's 1–365 window as it is typed (`meshtabs.js:2559`),
proves an honest end-stop exists once — and only on typing,
not as a stated stepper behaviour.

At the bound, nothing speaks. The native control simply stops
moving: no field announces that the maximum is reached, names
the bound it hit, or distinguishes "at the limit" from
"broken", and `aria-valuemin`, `aria-valuemax`, and
`aria-valuenow` appear on no number field, so assistive
technology receives whatever the browser derives from the
attributes alone. No stylesheet rule styles the spin buttons,
so their size, contrast, and hit area are whatever the
browser ships, below the declared 32px `--ctl-icon` and 44px
`--ctl-touch` floors (`tokens.css:77-78`); the coarse-pointer
rule raises the input itself to the touch floor
(`base.css:192`) but cannot reach inside it to the two small
targets the operator actually presses. `forced-colors`
appears nowhere in the ten panel files read, so the increment
and decrement glyphs are unproven in that mode, and no field
states whether a step applies immediately, on Save, or not at
all until submission.

## 3. The stepper input contract

One stepper family with named variants — integer count, port,
duration, decimal quantity, and weight or share — built once
and consumed by every section. A stepper declares its
quantity, bounds, step, unit, and apply moment; it does not
write its own increment grammar or at-bound sentence. The
native number input with declared `min`, `max`, and `step` is
the baseline; declared plus/minus controls replace or
accompany the raw spin buttons wherever the floors in this
process cannot otherwise be met, and a custom spinbutton is
introduced only with a manager verdict and a complete keyboard
model, never as a styling preference. Where exact entry
matters more than nudging, typing leads and stepping assists;
both reach the same value by the same rules.

Bounds and step are stated in words before the first press.
The label names the quantity, and a persistent statement
beside the control gives the Backend-published minimum,
maximum, and increment in the single copy system — "steps of
100 ms, from 500 to 10000" — including what the ends mean:
whether the floor is exclusion, the smallest share, or merely
the smallest allowed value, and whether zero is reachable or
its absence is stated. A bound or step the Backend has not
published is not rendered as a travel end or an increment; a
field with no published bounds says so instead of implying
ends from a placeholder example. `step="any"` is a published
Backend decision stating that any precision is accepted, and
such a field offers no stepping affordance that pretends a
granularity exists. A discontinuous range — zero, or 5 to
1440 — steps between its named branches: incrementing from 0
lands on 5, decrementing from 5 lands on 0, and the forbidden
values are never landed on silently.

The two controls are named, sized, and honest. Increment and
decrement carry names in words that name the quantity and the
amount — "increase check interval by 100 ms" — never a bare
plus or minus glyph as the only name, and the glyph itself is
decorative beside the name. Each control meets the 32px
fine-pointer and 44px touch floors as its own hit area; the
raw browser spin buttons, which meet neither and cannot be
styled to, do not ship as the stepper. The value between the
controls is readable with its unit, tabular so it does not
jitter while stepping, `dir="ltr"` inside FA text with the
unit bidi-isolated, and announced as one statement matching
the visible value. Persian and Arabic digits typed or pasted
are accepted and normalised, and stepping from a typed value
moves by the declared step from that value, snapping only by
a stated rule, never silently rewriting what was typed.

At the bound, the control says so. Reaching the minimum or
maximum is a named state: the exhausted direction is disabled
with its reason discoverable without hover, or remains
focusable and announces the bound it cannot cross, and the
bound value is restated in words — never a silent stop that
reads as breakage. A press that cannot move the value changes
nothing and says why. Disabled-at-bound, disabled-with-reason,
and not-yet-loaded are three distinct states, and a missing
or unknown value is never rendered as the floor for stepping
to start from. Where a live-clamp exists, as on agent expiry,
it is announced and never rewrites a value still being
composed without saying so; the submitted value is never
different from the displayed value.

Keyboard, press-and-hold, and scroll are complete and safe.
Arrow keys step by the declared increment, PageUp and
PageDown by a declared larger step where the quantity has
one, and Home and End reach the stated bounds, identically in
FA/RTL and EN/LTR, with the direction decision stated and
tested rather than inherited. Press-and-hold repeats only at
a declared rate, stops at the bound, and never accelerates
past a value the operator meant to land on; a single press
always moves exactly one step. Scrolling over a focused field
never changes its value silently. Focus stays on the control
being operated while stepping, is visible in both themes and
every accent preset, and is never dropped when the value
re-renders or a direction becomes disabled at the bound.

Apply is explicit. The stepper states whether each step
applies immediately or only on Save, shows an unsaved marker
while the value differs from the stored one in the deferred
case, and restores the stored value on cancel or navigation.
An immediate step that restarts a service, drops connections,
or moves traffic states that consequence beside the control
before the first press, and a destructive or traffic-moving
apply sits behind the confirmation grammar with focus on
Cancel, never on the increment itself. Background refresh
never moves a value under the operator's hand or focus, and a
failed apply retains the attempted value with the failure
stated inline, never reverting silently to the stored number.

Geometry is one token treatment for controls, value, unit,
bounds statement, and at-bound state in both themes and every
accent preset, wrapping without hiding the unit, the step
statement, or either control at narrow width, with no page
sideways scroll at the acceptance widths 1440, 1024, 768, and
375 or at 200% zoom. State survives in forced-colors system
colours with words, not colour alone: at minimum, at maximum,
disabled, and unsaved are each readable with colour removed.

## 4. States on the stepper surface

The five states reach the stepper honestly. Empty is a
quantity with no stored value, stated as unset with the
Backend-published default named beside it, and stepping from
empty starts from that named default or is unavailable with
the reason stated — never from a silent zero or floor.
Loading reserves the control's final geometry with both
directions unavailable and the value labelled unknown. Error
keeps the attempted value visible with the failure named
inline and the stored value distinguishable from it. A stale
value behind the control is labelled with its Backend
timestamp rather than dressed as current, and no stale
threshold is invented. Partial outcomes — a form where some
stepped values applied and others were rejected — are
labelled partial per field, never collapsed into a clean
success.

## 5. What this process forbids

- A section-local stepper beside the shared family, or a
  custom spinbutton without a manager verdict and a complete
  keyboard model.
- Raw browser spin buttons as the shipped stepper, below the
  32px/44px floors, or a bare plus/minus glyph as the only
  control name.
- A bound or step invented in presentation, stated only in
  attributes, or inherited silently from the browser default
  of 1 where the meaningful increment differs.
- `step="any"` presented with a stepping affordance, or a
  discontinuous range stepping onto forbidden values.
- A silent stop at the bound, or at-bound, disabled, and
  not-yet-loaded rendered as one state.
- A missing value rendered as the floor or zero for stepping
  to start from, or silent clamping of a typed value.
- Press-and-hold acceleration past the intended value, scroll
  over a focused field changing its value, or focus dropped
  when a direction disables at the bound.
- A deferred stepped value with no unsaved marker, or an
  immediate traffic-moving step with no stated consequence.
- A background refresh moving the value under hand or focus.

## 6. Acceptance evidence

A stepper change is accepted on evidence, not on one press:
every variant proving its stated bounds, step, and unit
against the Backend-published quantity, including both ends,
the zero or exclusion state where one exists, and each branch
of a discontinuous range; boundary proof that stepping stops
at the minimum and maximum with the bound named in words and
announced, and that a press beyond the bound changes nothing
and says why; keyboard proof of arrows, PageUp and PageDown,
Home and End in FA/RTL and EN/LTR; press-and-hold proof of
the declared repeat rate stopping at the bound, and scroll
proof that a focused field never mutates; typed entry proving
Persian and Arabic digits, stepping from a typed value, and
the displayed value equal to the submitted value; deferred
proof of the unsaved marker, cancel restoration, and failed
apply retaining the attempted value; both themes, every
accent preset, and forced-colors with every state readable in
words; and the acceptance widths and 200% zoom with no page
sideways scroll. Green CI alone is not acceptance, and no
tally moves without merged evidence re-measured on its own
denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Step statements, control names, and at-bound sentences are
  copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A stepper inside that drawer keeps its
  value, unsaved marker, and focus intact across open and close;
  until the drawer lands, the page drill-in is recorded debt, and
  this document claims no drawer exists. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A stepper whose
  traffic-moving confirmation focuses the danger action, or
  whose applying state nobody can announce, inherits both
  wounds and is not accepted while they stand.
- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting),
  and D7 (link weight editing wizard-only) stand, so no bulk
  step action is hung off a stepper, no stepping reorders a
  list by presentation judgement, and no second weight editor
  outside the wizard is introduced. No stale threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no value
  is aged, expired, or auto-corrected from presentation
  judgement.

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

Unlike denominators are never added, averaged, or turned into
one number score. A stepper change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one stepper family with named variants,
C3 bounds and step stated in words before pressing,
C4 named controls meeting the 32px/44px floors,
C5 at-bound state named and announced,
C6 explicit apply with stated consequence,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; the one-family, bounds-and-step, named-control,
at-bound, and apply checks are partial because no stepper
component ships and increment/decrement today are the raw
browser spin buttons on 58 scattered number fields — only 9
declaring a `step`, the rest silently inheriting the browser
default of 1, bounds absent beside placeholder examples on
setup fields, a discontinuous minutes rule stepping onto
forbidden values, no `role="spinbutton"`, no `stepUp` or
`stepDown`, no at-bound announcement, and spin buttons below
the 32px/44px floors (`tokens.css:77-78`) that no stylesheet
can reach — while real strengths exist locally: the interval
stepping by a declared 100 ms (`index.html:2247`), pool counts
with both bounds and wired hints (`index.html:2716`), the
expiry live-clamp to the Backend's 1–365 window
(`meshtabs.js:2559`), and consistent `dir="ltr"` digit order
inside FA text, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| STP1 | Manager verdict adopting this stepper input process | Manager, UI/UX |
| STP2 | One stepper family: count, port, duration, decimal, weight | Frontend #1, QA |
| STP3 | Published bounds, step, unit, apply moment per quantity | Backend, Frontend #1 |
| STP4 | Bounds and step stated in words beside the control | Frontend #1, UI/UX |
| STP5 | Named increment/decrement at the 32px/44px floors | Frontend #1, UI/UX |
| STP6 | At-bound state named, announced, focus retained | Frontend #2, QA |
| STP7 | Discontinuous ranges stepping between named branches | Frontend #2, Backend |
| STP8 | Explicit apply, unsaved marker, stated consequence | Frontend #2, UI/UX |
| STP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| STP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next port, interval, pool-size, expiry,
or bounded-quantity surface change so step, bound, and
at-bound semantics apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
