# Range input process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (range-field anatomy, bounds and
value statement, paired numeric entry, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
bounded quantity the operator sets by dragging, tapping, or
arrowing a native range control is labelled, bounded, read
back, applied, and announced, in FA/RTL and EN/LTR, both
themes, forced-colors, narrow width, and zoom. It changes no
bound, no step, and no endpoint, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[form and validation](form-validation-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[typography and spacing](typography-spacing-standard.md),
[search, filter and toolbar](search-filter-toolbar-standard.md),
[empty and error state](empty-error-state-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Range anatomy, bounds/value text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Range component and pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Quantity, bounds, step, unit, effect truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes the
quantity a range controls — what the number means, its minimum,
maximum, and step, whether zero or exclusion is a real state,
what share or effect a value produces, and when a change takes
effect. UI/UX states how that truth is presented: the bounds in
words, the current value with its unit or share, the paired
numeric field, and the apply moment. Presentation never invents
a bound, a step, or a unit, and never lets the track imply a
precision or a proportion the quantity does not have. A design
token is never a credential token; server and credential-token
matters stay with DevOps.

## 2. Range surfaces on merged `dev` today

Only two native range inputs ship in the ten panel files read,
and they do two different jobs under two different grammars.
The pool-member weight is a direct value: `min="1" max="100"`
with a wired label and the current number in bold beside it,
updated on input, applied only by an explicit Save
(`app.js:11894-11895`), with honest help text stating where
weight counts (`app.js:11903`). The setup-wizard slider is a
seed: `min="1" max="26"` per tunnel pair, wrapped in its label
with the value repeated in a pill, distributing an even split
across per-tunnel numbers that stay separately editable with a
share column (`wizard.js:470-483`, `511-520`) — the strongest
model in the panel, because the consequence of the drag is
visible as numbers and percentages before anything is created.
No custom or dual-thumb slider ships, and that restraint is
preserved by this process.

Bounds and step live only in attributes. Neither control states
its minimum or maximum in words, neither declares `step`, so
both silently take the browser default of 1, and the wizard's
ceiling of 26 is explained nowhere — an operator cannot tell
whether 26 is a product limit, a tunnel count, or an accident.
The pool weight's floor of 1 means zero, and with it exclusion
from the pool, is unreachable from the control, and nothing
says so; a missing stored weight renders as 1 through a silent
fallback (`app.js:11894-11895`), so unknown and deliberately
set to 1 are the same picture. The wizard's per-tunnel numbers
accept 0 to 1000 (`wizard.js:517`), a wider range than the
slider that seeds them, and that difference is also unstated.

The value is a bare number. `aria-valuetext` and `<output>`
appear nowhere in the ten files, so assistive technology
announces a number with no unit, no share, and no consequence —
"Weight 40" with no statement of what 40 of a possible 100, or
of the pool's total, means for traffic. The pool surface shows
no resulting share at all; the wizard shows share only in the
seeded table, not on the slider itself. Neither control has a
paired numeric field, so an exact value is reachable only by
dragging or arrowing one step at a time across as many as 99
steps, and neither states its bounds where a keyboard operator
can read them before starting.

Apply semantics differ and neither is stated on the control.
The pool weight is deferred until Save, with no unsaved marker
while it differs from the stored value. The wizard slider acts
immediately — and reseeds: moving it after hand-editing the
per-tunnel numbers silently overwrites those edits through
`distributeWeight` (`wizard.js:494-504`), destroying operator
work with no warning and no way back. The D7 boundary is
unnamed beside either control: link weight editing is
wizard-only, while pool-member weight is a different quantity
edited in place, and nothing on either surface tells the
operator which weight they are holding.

Geometry is three local treatments and one explicit exemption.
`.cl-range` is full width with `accent-color: var(--ac)` and a
24px minimum height (`enterprise.css:660`); the mesh stylesheet
styles every range input with `accent-color: var(--ac-fill)`
(`quantum-mesh.css:158`); the wizard's `.slider` class has no
rule in the panel stylesheets read. The coarse-pointer rule
that raises controls to the 44px touch floor
(`--ctl-touch`, `tokens.css:78`) explicitly exempts range
inputs (`base.css:192`), so the one control operated by
dragging is the one control excused from the touch floor, and
no fine-pointer floor is declared either, against the 32px
`--ctl-icon` token. Direction is undeclared: neither control
carries a `dir` decision, so which end is minimum in FA/RTL
versus EN/LTR is whatever the browser does, untested and
unstated. `forced-colors` appears nowhere in the ten panel
files read, so track, thumb, and filled portion are unproven
in that mode.

## 3. The range input contract

One range family with named variants — direct value and seed —
built once and consumed by every section. A range field
declares its quantity, bounds, step, value statement, and apply
moment; it does not write its own track grammar or value
sentence. The native `type="range"` is the component: a custom
slider, a dual-thumb range, or a draggable substitute is
introduced only with a manager verdict and a complete keyboard
model, never as a styling preference. Where the quantity needs
exact entry more than proportion, the number field leads and
the range assists; where proportion is the point, the range
leads and the number field accompanies. Neither ships alone
for a quantity an operator must set exactly.

Bounds, step, and unit are stated in words before the drag.
The label names the quantity and its owner — pool-member
weight, per-pair seed weight — and a persistent statement
beside the control gives the Backend-published minimum,
maximum, and step in the single copy system, including what
the ends mean: whether the floor is exclusion, the smallest
share, or merely the smallest allowed value. A bound the
Backend has not published is not rendered as a track end; an
unexplained ceiling such as 26 does not ship. Zero, where the
quantity has one, is reachable or its absence is stated.
Missing or unknown is a named state, never a silent fallback
to the floor: a control that does not know its current value
says so instead of pointing at 1.

The value is readable, announced, and exact. The current value
is shown in words with its unit or, for a share quantity, its
resulting share against a stated denominator — the wizard's
share column is the model, extended to the control itself.
`aria-valuetext` carries the same statement, so the announced
value and the visible value are one sentence, and an
`<output>` or equivalent wired element keeps them in step.
Every range is paired with a numeric field bound to the same
value: typing an exact number moves the thumb, dragging updates
the number, and an out-of-bounds entry is rejected inline
naming the bound it crossed, never silently clamped to a
different value than the one typed. Persian and Arabic digits
are accepted and normalised in the numeric field.

Keyboard and touch are complete. Arrow keys move by the
declared step in the declared inline direction — increasing
toward the inline end in both FA/RTL and EN/LTR, with the
direction decision stated and tested rather than inherited —
PageUp and PageDown move by a declared larger step, and Home
and End reach the stated bounds. The track and thumb meet the
32px fine-pointer and 44px touch floors; the coarse-pointer
exemption for range inputs is removed, and the hit area is the
whole track height, not the thumb alone. Dragging never
scrolls the page, a touch drag can be abandoned without
committing where the variant is deferred, and focus is visible
on the thumb in both themes and every accent preset.

Apply is explicit and reseeding is honest. A direct-value
range states whether it applies immediately or on Save, shows
an unsaved marker while it differs from the stored value, and
restores the stored value on cancel or navigation without
silently keeping the drag. A seed range states that it seeds:
moving it after the seeded numbers have been hand-edited warns
before overwriting them, or preserves the edits and says how
the seed and the edits now relate; silent reseed of edited
numbers is forbidden. The consequence of the value — the share,
the split, the effect named in the help text — is restated as
the value changes, before commit, in the same words the
Backend published. A destructive or traffic-moving apply sits
behind the confirmation grammar with focus on Cancel, never
on the drag itself.

States and eligibility are named. Disabled carries its reason
in words discoverable without hover; a range whose quantity is
not yet loaded shows its final geometry with an unknown value,
not a thumb parked at the floor; a failed save restores or
retains the operator's value with the failure stated inline,
never reverting silently to the stored number. Background
refresh never moves a thumb under the operator's hand or
focus. Geometry is one token treatment for track, thumb,
filled portion, bounds statement, and paired field in both
themes and every accent preset, wrapping without hiding the
value or the bounds at narrow width, with no page sideways
scroll at the acceptance widths 1440, 1024, 768, and 375 or
at 200% zoom. State survives in forced-colors system colours
with words, not colour alone: value, bounds, disabled, and
unsaved are each readable with colour removed.

## 4. States on the range surface

The five states reach the range field honestly. Empty is a
quantity with no stored value, stated as unset with the
default the Backend publishes named beside it, distinct from
a stored floor value. Loading reserves the control's final
geometry and labels the value unknown; the thumb does not
pose at a number nobody chose. Error keeps the operator's
value visible with the failure named inline and the stored
value distinguishable from the attempted one. A stale value
behind the control is labelled with its Backend timestamp
rather than dressed as current, and no stale threshold is
invented. Partial data — a share computed over some members
while others failed to load — states the denominator it used,
so a percentage is never read as complete when it is not.

## 5. What this process forbids

- A section-local slider beside the shared family, or a custom
  or dual-thumb control without a manager verdict and a
  complete keyboard model.
- Bounds, step, or unit stated only in attributes; an
  unexplained ceiling; a floor that silently forbids zero.
- A missing value rendered as the floor, or an unknown total
  behind a share percentage.
- A bare announced number with no unit or share, or visible
  and announced values that can disagree.
- A range with no paired numeric field for an exact quantity,
  or silent clamping of a typed value.
- The touch-floor exemption for range inputs, or a hit area
  smaller than the track.
- Silent reseed overwriting hand-edited numbers, or a deferred
  value with no unsaved marker.
- Direction inherited untested from the browser, or arrow keys
  increasing toward opposite ends in FA and EN.
- A background refresh moving the thumb under hand or focus.

## 6. Acceptance evidence

A range change is accepted on evidence, not on one drag: every
variant proving its stated bounds, step, and unit against the
Backend-published quantity, including both ends and the zero
or exclusion state where one exists; the paired numeric field
proving two-way binding, exact entry, Persian and Arabic
digits, and inline rejection naming the crossed bound; a
screen-reader pass proving one announced value sentence with
unit or share matching the visible statement; keyboard proof
of arrows, PageUp and PageDown, Home and End in FA/RTL and
EN/LTR with the declared direction; touch proof at the 44px
floor with no page scroll during drag; seed proof that
hand-edited numbers survive or warn before reseed; deferred
proof of the unsaved marker, cancel restoration, and failed
save retaining the attempted value; both themes, every accent
preset, and forced-colors with every state readable in words;
and the acceptance widths and 200% zoom with no page sideways
scroll. Green CI alone is not acceptance, and no tally moves
without merged evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Bounds statements, value sentences, and unsaved markers are
  copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A range field inside that drawer keeps its
  value, unsaved marker, and focus intact across open and close;
  until the drawer lands, the page drill-in is recorded debt, and
  this document claims no drawer exists. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A range surface
  whose traffic-moving confirmation focuses the danger action, or
  whose applying state nobody can announce, inherits both wounds
  and is not accepted while they stand.
- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting),
  and D7 (link weight editing wizard-only) stand, so no bulk
  weight action is hung off a range, no drag reorders a list by
  presentation judgement, and pool-member weight is named as the
  different quantity it is rather than a second weight editor.
  No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no stored value is aged or expired from
  presentation judgement.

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
one number score. A range change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one range family with named variants,
C3 bounds, step, and unit stated in words,
C4 readable and announced value with unit or share,
C5 paired numeric field with honest rejection,
C6 explicit apply and honest reseed,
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
the only pass; the one-family, bounds, value, pairing, and
apply checks are partial because no range component ships and
the two native controls are local dialects — pool-member weight
1–100 deferred to Save with a wired label and honest help text
(`app.js:11894-11895`) beside the wizard seed slider 1–26
distributing editable per-tunnel numbers with shares
(`wizard.js:483`, `511-520`), bounds and step stated nowhere in
words, `aria-valuetext` and `<output>` nowhere so the announced
value is a bare number, no paired numeric field on either
control, silent reseed overwriting hand-edited numbers, three
styling treatments, and the coarse-pointer rule explicitly
exempting range inputs from the 44px touch floor
(`base.css:192`) — while real strengths exist locally: both
controls are native, the pool label is wired, the wizard's
seed-then-edit model shows its consequence as numbers and
shares before creation, and no custom slider has been invented,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| RNG1 | Manager verdict adopting this range input process | Manager, UI/UX |
| RNG2 | One range family: direct value and seed variants | Frontend #1, QA |
| RNG3 | Published quantity, bounds, step, and unit per control | Backend, Frontend #1 |
| RNG4 | Bounds and ends stated in words beside the control | Frontend #1, UI/UX |
| RNG5 | Value statement with unit or share, visible and announced | Frontend #1, UI/UX |
| RNG6 | Paired numeric field with inline bound rejection | Frontend #2, QA |
| RNG7 | Explicit apply, unsaved marker, honest reseed warning | Frontend #2, UI/UX |
| RNG8 | Remove touch-floor exemption; declared RTL direction | Frontend #1, QA |
| RNG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RNG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next weight, share, threshold, or bounded
quantity surface change so bounds, value, and apply semantics
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
