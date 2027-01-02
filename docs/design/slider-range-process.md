# Slider and range process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (slider semantics, value
presentation, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
slider or range control enters, changes, or leaves the panel. It
changes no slider, implements nothing, waives no gate, and claims
no sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[form and validation](form-validation-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[component inventory](component-inventory.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Slider semantics, value presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Slider implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Range meaning, bounds, step, unit, eligibility | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what a
value means, what its bounds and step are, and what applying it
does; UI/UX states how the value is labelled, adjusted by
keyboard and touch, and read back. Neither may invent the
other's half: a slider never offers a bound, step, or unit
Backend has not published, and a real Backend bound is never
hidden behind an unlabelled track.

## 2. Slider behaviour on merged `dev` today

Only two native range controls ship, and both are weight
controls with different ranges and different jobs. The pool
member weight in `app.js:11894-11895` is a labelled
`input[type=range]` from 1 to 100 whose current value is shown
in the label and updated on `input`, then read back on save
(`app.js:12039`). The setup wizard pair weight in
`wizard.js:483-484` is a range from 1 to 26 inside its label,
with the value repeated in a pill; moving it seeds an even
per-tunnel split (`wizard.js:490-505`), and each tunnel's own
weight stays editable as a number from 0 to 1000 with its share
shown beside it (`wizard.js:512-520`). That seed-then-edit model
is genuinely good: the slider proposes, the number disposes, and
no tunnel is forced to share its pair's weight.

Around those two controls there is no shared contract. Neither
declares a `step`, so both silently inherit the browser default
of 1; neither uses `aria-valuetext` or an `<output>` element, so
the announced value is the bare number with no unit, share, or
meaning attached; and the visible value text is updated by
script with no declared relationship to the control for
assistive technology. Styling is three local treatments:
`.cl-range` is full width with `accent-color: var(--ac)` and a
24px minimum height (`enterprise.css:660`), the mesh stylesheet
sets only padding and `accent-color: var(--ac-fill)` on every
range input (`quantum-mesh.css:158`), and the wizard slider
takes its width and accent from its own page styles. The touch
rule that raises controls to the 44px floor explicitly excludes
range inputs (`base.css:192`), so the one control operated by
dragging a thumb is the one control exempt from the touch
floor, and its shipped height is 24px. There is no custom
slider, no `role="slider"`, and no dual-thumb range anywhere in
the panel files, which is correct restraint; `forced-colors`
appears nowhere, so track, thumb, and fill boundaries are
unproven there. D7 already decided that link weight editing is
wizard-only; the pool member weight is a different surface, and
today nothing names that boundary, so a reader cannot tell
whether the two weight sliders are one concept or two.

## 3. The slider and range contract

- **One native control, named variants.** A slider is a native
  `input[type=range]` in exactly two variants: direct value
  (the slider is the value, as in pool weight) and seed (the
  slider proposes a distribution that editable numbers then
  own, as in the wizard). A custom `role="slider"`, a
  dual-thumb range, or a drag-only graph handle is a new
  component and needs its own verdict; it is never smuggled in
  as a restyle.
- **Bounds, step, and unit are published, not implied.** Every
  slider declares `min`, `max`, and `step` explicitly, the
  label names the quantity and its unit in FA and EN, and the
  bounds are the Backend-published bounds for that quantity.
  A slider whose step is the silent browser default, or whose
  maximum is a round number chosen for the track, is
  unfinished. Where 0 means excluded or disabled, that meaning
  is stated in text next to the control, never encoded as the
  bottom of the track alone.
- **The value is readable without the thumb.** The current
  value is visible text beside the control at all times, in
  tabular numerals, and the same value with its unit or share
  is what assistive technology announces, through
  `aria-valuetext` or an associated `<output>` where the bare
  number is not the whole meaning. A share, percentage, or
  derived value shown beside the slider is computed from the
  same numbers the operator can edit, and the two never
  disagree.
- **Keyboard is complete and declared.** Tab reaches the
  slider, arrow keys move by one step, Page Up and Page Down
  move by a declared larger step, Home and End reach the
  bounds, and focus is visible on the thumb or track. Arrow
  direction follows the document direction: in FA/RTL the
  inline-end arrow increases the value exactly as it does in
  EN/LTR, and this is proven, not assumed from the native
  control. Typing an exact value is always possible through a
  paired number field where precision matters; a slider is
  never the only way to reach a value.
- **Touch meets the floor.** The slider's hit area, thumb
  included, meets the 44px touch floor and the 32px
  fine-pointer floor; the range exclusion in the touch rule is
  migration debt, not a pattern. Dragging never scrolls the
  page underneath, never triggers the action beneath the
  thumb, and releasing outside the track commits the same
  value the thumb shows. A tap on the track moves to a value
  the operator can then correct by keyboard or number field.
- **Applying is explicit.** Moving a slider changes a pending
  value, not the running system, unless Backend semantics say
  the change is live and that liveness is stated in text.
  Save, Apply, and Cancel keep their ordinary meanings; a
  seed slider states what it will overwrite before it
  overwrites it, and per-item numbers edited after seeding are
  never silently reseeded by a later slider move, refresh, or
  re-render.
- **States are honest.** Disabled, read-only, busy, and
  ineligible are distinct and announced with their reason
  discoverable by keyboard, touch, and assistive technology;
  a disabled slider still shows its value as text. An unknown
  or unloaded value renders as its honest state, never as the
  minimum, the midpoint, or zero.
- **Appearance is tokenised and survives.** Track, fill, and
  thumb from tokens in both themes and every accent preset,
  thumb and fill boundaries at least 3:1 against adjacent
  colours, value text at least 4.5:1, and in forced-colors
  the track, thumb, fill, and focus survive in system colours
  (`Canvas`, `CanvasText`, `Highlight`). Reduced motion
  removes thumb and fill animation without removing the value.
  The slider reads correctly in FA/RTL and EN/LTR with logical
  properties and `<bdi>` isolation for Latin technical values,
  at 1440/1024/768/375 and 200% zoom, without page horizontal
  scroll and without hiding the value to save space.

## 4. Proposal gate

Every slider change is one record naming: the change class
(add, remove, re-bound, re-step, make-live, restyle); the
section and the Backend-published quantity it adjusts; the
variant, direct value or seed; the bounds, step, large step,
and unit with their Backend source; the exact FA and EN label
and value text; what applying the value does and when; the
surfaces and sections affected; the call-site denominator
counted on merged `dev` before the change, both shipped weight
sliders and their number fields included; the keyboard, touch,
and assistive-technology path; contrast pairs for thumb, fill,
and value text in both themes; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
slider to carry a status, a progress value, or a threshold
Backend has not published is forbidden. No bound, step, or
unit is invented here; an unproven slider stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Keyboard, touch, and value proof, every change

Proof is per surface, never per component in isolation, in FA
and EN, light and dark.

- With no pointer at all, Tab reaches the slider, arrows move
  by the declared step in the correct inline direction in
  both languages, Page Up and Page Down move by the declared
  large step, Home and End reach the bounds, and the paired
  number field accepts an exact typed value.
- A screen reader hears the label, the value with its unit or
  share, and the bounds; a seed slider announces that it seeds
  a distribution, and the per-item numbers announce their own
  values.
- On touch, the hit area meets the 44px floor, dragging does
  not scroll the page or fire the control beneath, and the
  committed value is the value shown on release.
- The visible value, the announced value, the paired number,
  and any derived share agree at every position, including
  both bounds and the excluded or zero state where one exists.
- Moving the slider without applying changes nothing in the
  running system; applying, cancelling, and leaving with an
  unsaved value each behave as their labels state, and edited
  per-item numbers survive refresh and re-render.
- In forced-colors the track, thumb, fill, and focus survive
  in system colours; with reduced motion nothing animates and
  every value remains readable; at 375px and 200% zoom the
  label, value, and control stack without hiding data.

A slider that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never slider acceptance, and code reading alone never
passes a keyboard or touch item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, both shipped weight
   sliders, their number fields, and the touch-rule exclusion
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   semantics, bounds presentation, and keyboard and touch
   behaviour before the verdict, not after. D7's wizard-only
   boundary for link weight is named in the record whenever a
   weight slider is touched.
3. **Implement** — Frontend #1 changes the shared slider
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Bounds, step, label, value text, and
   touch geometry change together, never the accent colour
   now and the hit area later.
4. **Verify** — QA re-checks every named surface by keyboard
   in FA and EN, by touch, and in forced-colors; the
   denominator never silently shrinks, and a removed slider
   needs scripted proof its value remains reachable on the
   merged tree, including dynamically built references, plus
   tests.
5. **Accept** — UI/UX accepts the visual and interaction
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Slider labels, units, and value
  text follow the same rule; a slider never introduces a
  synonymous state or unit word.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A slider inside the
  drawer follows this same contract, and the row value and
  drawer value for one entity never disagree. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No slider change waives either gate; applying a
  destructive value still confirms with focus on Cancel, and
  a busy apply still announces busy.
- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting),
  and D7 (link weight editing wizard-only) stand. No stale
  threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no slider sets an age, freshness, or stale
  limit Backend has not published, and no slider ranks,
  bulk-selects, or reorders what D1 and D4 fix.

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
one slider score. A slider change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one native component with named variants only, C3 published
bounds, step, and unit, C4 value readable and announced with
meaning, C5 keyboard complete in FA and EN, C6 touch floor and
tokenised appearance with forced-colors survival, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; one-component, published bounds, announced
value, keyboard, and touch appearance are partial because two
native weight sliders with visible values and editable numbers
ship without a declared step, unit, or value text for
assistive technology, with three local styles and an explicit
exclusion from the 44px touch floor, with `forced-colors`
absent panel-wide, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SLD1 | Manager verdict adopting this slider process | Manager, UI/UX |
| SLD2 | One native slider treatment; retire local range styles | Frontend #1, UI/UX |
| SLD3 | Declared bounds, step, large step, and unit per slider | Frontend #1, Backend, QA |
| SLD4 | Announced value with unit or share; paired number field | Frontend #1, QA |
| SLD5 | Keyboard proof in FA/RTL and EN/LTR, arrows and bounds | Frontend #2, QA |
| SLD6 | Remove the touch-floor exclusion; 44px slider hit area | Frontend #1, QA |
| SLD7 | Explicit apply; seed never silently reseeds edited numbers | Frontend #2, Backend, QA |
| SLD8 | Tokenised track, fill, thumb; forced-colors layer | Frontend #1, QA |
| SLD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SLD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next slider, weight, or range change so
bounds, keyboard, and touch behaviour apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
