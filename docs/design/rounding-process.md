# Rounding process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (rounding presentation,
naming, rounding variants, subject/exact-value/mode/tie/
precision/state presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every known value whose displayed form is
moved to a coarser step: a share or loss rounded to a
whole percent, a coefficient printed at three decimals, an
age or duration floored to minutes, a capacity ceiled to a
whole unit, parts of a whole rounded independently, and a
chart ceiling raised to a named rung. It is distinct from
the approximation process, which governs shortening a
known value for display in general; from the estimate
process, which governs a value that is itself uncertain;
and from the measurement process, which governs the claim
of an observed number. Rounding governs the direction of
that move — nearest, floor, or ceiling — what happens at
the exact half, whether a threshold is judged before or
after the move, and whether rounded parts still sum to
their whole. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull requests
are pending and receive no credit; only merged `dev`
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
| Rounding presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared rounding treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Rounding identity, subject, exact value, mode semantics, tie rule, thresholds, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the exact value, the threshold a
rounded form is judged against, and the semantics the
direction must preserve; UI/UX states how that direction
is presented, named, and reached. Neither may invent the
other's half: rounding never states an exact value, a
threshold, or a tie rule Backend did not publish, and no
mode, decimal count, or rung is chosen per surface in a
way that makes a moved value read as the exact count or
crosses a threshold the exact value did not cross.

## 2. Rounding on merged `dev` today

No rounding component ships, and direction is rebuilt per
surface under competing modes. Across the nine panel
script, markup, and style files checked, `rounding`
appears once and never as an operator-facing word, while
`Math.round` appears 95 times, `Math.floor` 21,
`Math.ceil` 14, `Math.trunc` zero, `toFixed` 117, and
`parseInt` 52, and `forced-colors` is zero; whether a
shown number moved to nearest, down, or up, what happened
at the half, and whether the verdict beside it was judged
on the exact or the moved value is carried by adjacency,
local labels, and decimal places, and no surface names
subject, exact value, mode, tie rule, and threshold
together beside the value it colours.

Nearest is the fullest grammar and still local. Cluster
share is honestly named beside its member in table, map,
and inspector (`app.js:11104`, `11692`, `11807`), and the
share bar honestly keeps one decimal in its width
(`app.js:11085`). Yet every printed share is rounded to a
whole percent independently, so parts of one whole need
not sum to 100, a real 0.4% share and no share are one
`0%`, the table prints a bare dash for a zero share while
the inspector prints `0%` for the same member
(`app.js:11104` versus `11807`), and the bar's own
`title` rounds the same share whole, so the one-decimal
form exists only where no operator reads it. Doctor loss
is rounded whole beside its received/sent count while
jitter beside it keeps two decimals (`app.js:8361-8362`),
so 0.4% loss reads as no loss at a precision chosen by
surface habit, not declared meaning.

Thresholds are judged unrounded and labelled rounded,
the honest exception that still misleads. The doctor
badge honestly tests the exact loss — above 15 high,
above 2 unstable (`app.js:8368-8372`) — and the volume
meter honestly tests the exact percentage against 90 and
the rate meter against 95 (`app.js:8694`, `8702`,
`8705`), so rounding never manufactures a warning. But
the label beside the verdict is the moved value: 2.4%
loss prints `2%` under an Unstable badge and 15.4% prints
`15%` under High loss, and the meter width is printed at
one decimal (`app.js:8700`) while its warning waits for
the exact 90, so the operator reads a number that appears
to contradict the state it colours and no word says the
verdict was judged before rounding. Certificate days-left
is an integer judged below 15 (`app.js:8046-8047`) with
no word on whether a partial day was floored or ceiled
into it, so expiry rounding direction is invisible exactly
where a day decides.

Directed rounding is capacity and time, each local. The
pool check honestly ceils the required maximum and names
the raised value before saving — "will be raised to {0}
(1.5 × Client Pool Count)" (`app.js:6026-6027`) — the
honest exception proving a ceiling can be declared. Yet
ceil elsewhere is pagination and sampling (`app.js:8576`,
`13423`), never named as a value claim, while floor owns
time: uptime floors days, hours, and minutes and drops
seconds entirely, printing `0m` for any uptime under a
minute (`app.js:2587`), last-seen floors minute, hour,
and day buckets (`meshtabs.js:390-392`), and update age
rounds to the nearest minute or hour instead
(`app.js:4932-4936`), so 89 seconds is one minute on one
surface, floored away on another, and "just now" covers
under 60 seconds on both, with no boundary rule named
beside any of them.

Axis and coefficient rounding are rungs and decimals
without a declared step. The traffic axis honestly
comments its nice ceiling — gridlines reading 20/15/10/5
instead of 18.6/14.0/9.3 — and raises the ceiling through
a named ladder (`app.js:2709-2715`), the honest exception
proving a rung can be declared in code; no operator-facing
word inherits it, and the ceiling only steps down one rung
per draw (`app.js:2739`), so the same peak can sit under
different ceilings on successive polls without a word. The
billing row honestly separates real bytes from any
coefficient — "every number is a real byte; no coefficient
is ever applied" (`meshtabs.js:325`) — yet overhead ratio,
price hint, and suggested coefficient all print at three
decimals in one row (`meshtabs.js:3841-3843`), so a ratio
computed from today's bytes, a hint, and a suggestion wear
one precision and one column shape, an unreported value is
a bare dash, and no basis, window, or tie rule stands
beside any of them. `title=` appears 92 times across the
checked files.

## 3. The rounding contract

- **Rounding must earn its direction.** A value is moved
  only when it names a real, Backend-published subject and
  exact value, the mode and precision it applies, and a
  manager verdict records why that variant, rather than
  the exact value or direct labelling, carries the
  meaning. Rounding never creates an exact value, a
  threshold, or an eligibility Backend did not publish,
  never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a
  rounded value alone. Inventing a mode per section, and
  calling nearest, floored, and ceiled forms of one
  quantity the same claim without a declared direction,
  are forbidden.
- **One family, named variants, declared semantics.**
  Rounding is exactly one of: nearest-value rounding
  (share, loss, latency, or coefficient moved to nearest
  at a named precision, tie rule named); directed rounding
  (capacity ceiled or duration and age floored, direction
  and boundary named); parts-of-whole rounding (shares of
  one whole, sum rule named); threshold-adjacent rounding
  (a value printed beside a verdict, judged unrounded and
  labelled as such); or axis-rung rounding (chart ceiling
  or tick raised to a named rung, ladder named). Each
  variant states its subject, exact value, mode, tie rule,
  and precision in the same declaration and is never a
  second toast, badge, or bare decimal in rounding
  clothing.
- **Rounded, exact, and unreported are three facts.**
  Rounded is a moved form of a known exact value, exact is
  the value itself named as exact, and unreported is a
  subject with no value; each is named in words and never
  collapsed into one dash, zero, badge, or absence. A
  rounded zero is never a measured zero, a small share
  rounded to `0%` is never no share, a floored age is
  never the exact age, a ceiled capacity is never the
  typed value, and rounding never masks down, cut,
  expired, or not-serving — those facts are named beside
  it.
- **Thresholds are judged before rounding, and say so.**
  A verdict, warning, or eligibility test runs on the
  exact Backend value, never on the printed form, and the
  surface names that order in words where the printed
  value could appear to contradict the state ("2% shown,
  exact 2.4%, unstable above 2%"). A threshold, its
  denominator, and its comparison direction are Backend
  facts and are never decided by a browser percentage, a
  meter width, a hardcoded day count, or a decimal habit;
  `title` alone is never the rounding.
- **Parts still sum to their whole, or say they do not.**
  Shares of one whole are rounded by one declared rule —
  largest remainder, declared residual, or exact values
  beside whole percents — so printed parts sum to the
  printed whole, and a part below display precision is
  named as such, never printed as exact zero or a dash
  that another surface prints as `0%`. Subject, exact
  value, mode, and precision are stated in FA and EN
  beside the value, and the exact value stays reachable
  in words, not only in a tooltip or report after it.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable value, exact form, or
  threshold is named in words and never a bare dash, a
  hidden hint, an empty status, a zero the browser
  supplies, or a silently swallowed fetch; a failed read
  names the failure and the retry and never leaves a
  stale rounded value dressed as current, and a cached
  rounded value shown before a fresh read is never shown
  as fresh. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — inline rounded form with its
  exact value reachable, table cell with its column
  declaration, or axis label with its shared rung — with
  its keyboard model stated once; the same value is never
  whole on one surface, one decimal on another, and two
  on a third without a verdict recording why. Re-rounding
  states whether it replaces the shown value immediately,
  on completion, or on expiry, what evidence it re-reads,
  and what stop does, before the operator commits; acting
  on a rounded value confirms with focus on Cancel and
  names the exact value it acts on.
- **Input is never silently rounded.** A typed value is
  never floored, ceiled, truncated, or clamped into a
  different saved value without the typed and applied
  values both named in words before saving, as the pool
  ceiling already names its raised maximum; an empty or
  invalid field is refused in words, never parsed as zero,
  off, or a default. Declared precision is part of the
  rounding: card, table, chart, and copied report carry
  one value at one declared precision and mode, and
  rounding never turns an unreported value into zero or a
  small value into a verdict.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, exact value, mode,
  tie rule, precision, and state; a nearest percent names
  its tie rule, a floored age names its boundary, a ceiled
  capacity names its raise, an axis label names its rung,
  and a secret beside a rounded value is never rounding
  text. Rounding is never auto-applied to a decision;
  acting on it is a separate, confirmed operator action
  on the exact value.
- **Type and colour come from tokens only.** Rounding
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Rounded, exact,
  unreported, warning, and critical states are never
  carried by accent colour, badge, dot, ring, or glyph
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical rounding values stay
  one token isolated in `<bdi>` under Q4, subject and
  scope words stay with them, and no mirroring reverses
  rounded and exact, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download and
  upload. Fixed agent order under D4 is never re-sorted
  by a rounded value.
- **Rounding keeps its identity and actions.** Each
  rounded value names its subject in words, its mode, tie
  rule, and exact value are stated beside it and never by
  colour or glyph alone, and any action inside or beside
  a rounded value is a real control keeping the 32px
  fine-pointer and 44px touch floors. No rounding option,
  subject, or exact value is reachable only by hover or
  `title`.
- **Size and survival are declared.** A rounded value
  wraps with its surface without clipping subject, exact
  value, mode, tie rule, precision, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a truncating
  rounding surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, rounding
  identity and state survive in system colours and words;
  under reduced-motion, rounding changes still without
  moving content or implying a fresh value that did not
  happen.

## 4. Proposal gate

Every rounding change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why the
exact value or direct labelling cannot carry the meaning as
well; the rounding identity, subject, exact value, mode,
tie rule, precision, bucket boundary, sum rule, and
coverage semantics as published by Backend, including what
happens on failure, refusal, full, expiry, and rollback and
when the rounding takes effect; the variant and its
presentation pattern and rounded/exact/unreported rule; the
surfaces and sections affected; the rounding and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; rounding wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A
record missing any field is returned, not accepted.
Repurposing rounding to fake an exact count, hide a pending
change, widen precision silently, cross a threshold, or
carry state is forbidden. No data, threshold, or effect is
invented here; an unproven rounding stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Rounding proof, every change

Proof is per surface, never per rounding in isolation, in
FA and EN, light and dark.

- Every rounding actually takes effect with its declared
  variant and semantics: the declared subject, exact
  value, mode, tie rule, and precision are present at
  that call site, verified in the rendered layout, not
  assumed from the control name.
- The rounding is announced with its subject and scope;
  rounded, exact, and unreported read in words, and
  empty, loading, and failed states are named, never an
  exact value, a bare dash, a supplied zero, a hidden
  hint, or a silently swallowed read.
- Threshold cases are proven at the boundary: values just
  below, at, and just above each threshold, and at the
  exact half, render the declared verdict and label, and
  printed parts sum to their printed whole.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no rounded/exact, sent/received, numerator/denominator,
  or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, exact
  value, mode, tie rule, precision, consequence, or action
  control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  rounding; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; rounding controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  rounding change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  rounding transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never rounding acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared rounding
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
  Rounding state and empty text follow the same rule; no
  rounding or scope word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. A
  rounded value inside that drawer follows this process,
  and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No rounding change waives either gate; a
  destructive action beside a rounded value still confirms
  with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no rounding
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection rounding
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
into one rounding score. A rounding change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, exact value, and identity in words, C4
rounding, transitions, and named states stated, C5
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
is the only pass; family and semantics, exact value and
identity, rounding and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries nearest, floor, and ceiling modes with no
tie rule, shares rounded independently that need not sum
to their whole beside a dash for the same member another
surface prints as `0%`, loss rounded whole beside
two-decimal jitter under a verdict judged on the exact
value it appears to contradict, an age floored on one
surface and rounded on another, and an uptime that drops
seconds to `0m`, with unknown, loading, and failed
collapsed into dashes, supplied zeros, absence, or
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RND1 | Manager verdict adopting this rounding process | Manager, UI/UX |
| RND2 | One rounding family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RND3 | Subject, exact value, mode, tie rule, precision, sum rule, and denominator declared for every variant, FA and EN | Frontend #1, Backend |
| RND4 | Subject identity, mode, tie rule, and exact value in words beside the rounded form, never a bare decimal | Frontend #1, QA |
| RND5 | Unknown, loading, and failed rounding states named | Frontend #2, Backend |
| RND6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RND7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| RND8 | Rounding state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RND9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RND10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next nearest-value, directed,
parts-of-whole, threshold-adjacent, or axis-rung change so
variant, subject, exact value, mode, and tie rule apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
