# Stepper process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (stepper and wizard-progress
presentation, step naming and state wording, keyboard and
touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that shows progress through an ordered task as
steps — wizard step indicators, progress rings and dots,
numbered setup sequences, checklists, and long-operation step
lists — and how step identity, position, state, and movement
between steps are declared. It is distinct from the numeric
stepper input, which changes a value and is governed
separately. It changes no surface, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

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
| Stepper presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared stepper treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Step meaning, eligibility, order, completion semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each step means, which steps exist, their authoritative order,
which are optional or conditional, and what evidence completes
a step; UI/UX states how position, state, and movement are
presented. Neither may invent the other's half: presentation
never reorders, drops, merges, or relabels steps Backend
published, and no step is marked complete, skipped, or failed
from a presentational guess.

## 2. Steppers on merged `dev` today

Steppers ship, but in several dialects that do not agree.
The benchmark wizard is the most complete: four named steps
render as buttons in a labelled list, done steps carry a tick,
future steps are disabled until reachable, and a connector
line fills behind completed steps (`app.js:9803-9825`,
`enterprise.css:2441-2456`). Even there, no step carries
`aria-current`, the current step is stated by colour and pill
fill alone, and a disabled future step gives no reason in
words. The Xray wizard renders four titled steps as an ordered
list with `on` and `done` classes and a CSS counter
(`app.js:7205-7206`, `enterprise.css:1078-1083`), but the items
are not controls, current is class-only, and there is no
position statement with a denominator. The agent wizard and
agent edit flow use pill step dots with labels, toggling `on`
and `done` and swapping the number for a tick
(`meshtabs.js:2429-2433`, `2568-2574`, `3554-3558`,
`enterprise.css:3051-3060`); the tunnel wizard instead shows
a conic progress ring with a bare `1/6` count, the current
step title, and a hint (`meshtabs.js:640-646`, `1905`,
`2165-2167`), so the full step set and what remains are never
listed. Topology creation pairs a ring whose SVG is labelled
"Step {x} of {n}" with progress text and dots whose only name
is a `title` attribute (`topology.js:2583-2591`, `2619-2622`),
while the topology wizard is the single surface in the ten
panel files that marks the current step with
`aria-current="step"` alongside "Step {x} of {n}" text
(`topology.js:1977-1979`, `index.html:3722`).

Neighbouring dialects widen the spread. The standalone setup
wizard renders seven steps with `on` and `done` classes only
(`wizard.js:102-107`). Static setup sequences number their
blocks without any current or completion state
(`index.html:2302`, `2312`, `2339`, `2390`), the first-run
checklist is eight buttons whose done state is a class driven
by live probes (`mesh.js:710-745`, `quantum-mesh.css:224-237`),
and the update sequence is the one list with named
`active`, `done`, and `fail` data states, still expressed as
counter, tick, and exclamation glyphs in colour
(`index.html:738-748`, `3186`). Movement rules differ too:
benchmark steps are jump buttons gated by reachability, agent
and topology wizards hide Back on the first step and swap Next
for the final action on the last (`meshtabs.js:2575-2578`,
`topology.js:2623-2627`), and validation blocks Next in some
flows by disabling it and in others by an error on click.
`forced-colors` appears nowhere in the ten panel files, so no
current, done, or failed step has a system-colour survival
story, and on narrow screens the benchmark stepper scrolls
sideways (`enterprise.css:2443`, `2538-2545`), where an
off-view current step can exist with no visible sign.

## 3. The stepper contract

- **One family, named variants.** A stepper is exactly one
  of: wizard stepper (one task step shown at a time, with
  Back and Next); progress stepper (a long operation moving
  through named stages without operator navigation); or
  checklist stepper (steps completed in any order against
  live evidence). Each variant is a labelled group or list
  whose name states its task. A numeric stepper input, a
  carousel, tabs, and pagination are not variants, and their
  naming is never borrowed for steps. Inventing a stepper
  dialect per section is forbidden.
- **Step identity, position, and denominator are stated.**
  Every step states what it is in words, and the stepper
  states position with its denominator — "step 2 of 5" in
  the single copy system — in visible text or an accessible
  name, never as dots, a ring, or a bare fraction alone. A
  conditional step set states why the denominator changed;
  an optional step says optional in words. Unknown, loading,
  and failed step sets are named states, never zero steps,
  an empty stepper, or the previous set presented as
  current.
- **State is stated in words, not colour alone.** Current,
  completed, upcoming, blocked, failed, skipped, and
  optional are separate named states. The current step
  carries `aria-current="step"` and reads as current in
  words or shape as well as colour; a completed step states
  completed, not only a tick; a failed step names the
  failure and the recovery; a skipped step states who or
  what skipped it. Completion follows Backend-published
  evidence: visiting a step, filling a field, or time
  passing never completes it, and going back never silently
  un-completes a step whose evidence still holds.
- **Movement is named and honest.** Back and Next name
  their destination step in words where space allows and
  always in their accessible name; the final action names
  its consequence, never a bare Next that creates, applies,
  or deletes. A step that can be jumped to is a real control
  naming its step; a step that cannot states why without
  hover, and a disabled control is never the only statement
  of the blocking reason. Validation that blocks movement
  names the field and the fix at the field and in a summary,
  moves focus to the first problem, and never discards
  entered work. Leaving mid-task states whether work is
  saved, and resuming states where it resumed.
- **Focus and announcement follow the step.** Moving to a
  new step moves focus to the step heading, never to the
  body or a hidden control; step changes are announced once,
  politely, as identity and position. A progress stepper
  announces stage changes and terminal states once, never
  per poll or per percent, and a stalled or failed stage
  announces its named state and recovery. Hidden step panels
  are absent from the tab order and the accessibility tree.
- **Keyboard, touch, and direction agree.** With no pointer
  at all, the stepper, every jump control, Back, Next, and
  every step action are reachable in logical order; controls
  meet the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). Step order
  follows the declared FA/RTL and EN/LTR direction, numbers
  and fractions are isolated so they never reorder, and
  connector lines and rings are decoration that never carry
  the only state. Geometry holds at 1440/1024/768/375 and
  200% zoom with no page horizontal scroll; where the
  stepper itself must scroll, the current step is scrolled
  into view and position is still stated in words. Current,
  completed, and failed survive forced-colors in system
  colours and words, and step motion uses the motion tokens
  and stills under reduced-motion without removing the
  position signal.
- **States and actions are honest.** Loading, empty,
  unavailable, failed, stale-with-last-good, blocked,
  paused, and finished are separate named states; unknown
  is never zero, complete, healthy, or current. Step actions
  name their step, state their consequence before acting
  where the effect leaves the stepper, confirm destructive
  actions with focus on Cancel, announce busy and result
  once, and never fire twice. Bulk actions follow D1: none
  are introduced in phase 2.

## 4. Proposal gate

Every stepper change is one record naming: the change class
(add, re-variant, re-order, re-state, restyle, remove); the
step semantics, eligibility, order, and completion evidence
as published by Backend, including conditional and optional
steps; the variant; the surfaces and sections affected; the
step and call-site denominator counted on merged `dev` before
the change, script-built steps included; position,
denominator, and state wording; movement, jump, validation,
save, and resume behaviour; keyboard, touch, and direction
behaviour; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Marking a step complete without its
published evidence, or hiding a required step to shorten the
denominator, is forbidden. No order, eligibility, or
completion rule is invented here; an unproven stepper stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Stepper proof, every change

Proof is per surface, never per step in isolation, in FA and
EN, light and dark.

- With no pointer at all, the stepper, jump controls, Back,
  Next, and every step action are reachable in logical order
  and named for their step; hidden step panels take no focus.
- Position and denominator read as declared at the first,
  middle, and last step; a conditional denominator change
  states its reason; current, completed, upcoming, blocked,
  failed, skipped, and optional each read as their named
  state, and unknown never reads as zero or complete.
- Movement behaves as declared: Back preserves entered work,
  blocked Next names the field and fix and moves focus to
  the first problem, the final action names its consequence,
  leaving states whether work is saved, and resuming states
  where it resumed.
- Step identity and state survive with colour removed;
  `aria-current="step"` sits on exactly the current step;
  step order follows FA/RTL and EN/LTR direction and numbers
  never reorder.
- Step actions name their step, confirm destructive effects
  with focus on Cancel, announce busy and result, and cannot
  double-fire; a progress stepper announces stage and
  terminal states once, never per poll.
- At 1440/1024/768/375 and 200% zoom, controls meet the
  32/44 floors, step motion causes no layout shift under the
  reader or page horizontal scroll, and a scrolling stepper
  keeps the current step in view with position in words.
- In forced-colors, current, completed, failed, and focus
  survive in system colours and words; under reduced-motion,
  ring, line, and step travel still without removing the
  position signal.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never stepper acceptance, and code reading alone
never passes a focus or announcement item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected steps included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, position, and state effect before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared stepper
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, position, state, and
   movement change together, never the surface now and parity
   later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across blocked and failed steps, save
   and resume, and travel to both ends of the set; the
   denominator never silently shrinks, and a removed dialect
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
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
  of 62 keys are wired today. Step position, state, blocked,
  and step action labels are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A stepper inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No stepper change waives either gate; a
  destructive step action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no step or checklist item
  is labelled fresh or stale from an invented age, and no
  bulk-selection stepper pattern is introduced under D1.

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
one stepper score. A stepper change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 step identity,
position, and denominator stated, C4 state semantics in words,
C5 movement, jump, and validation stated, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family, step identity/position/denominator,
state semantics, movement/jump/validation, and
keyboard/touch/RTL/forced-colors are partial because steppers
ship in benchmark-button, Xray-list, agent-dot, tunnel-ring,
topology-ring-and-dots, standalone-wizard, static-numbered,
checklist, and update-list dialects, only the topology wizard
marks `aria-current="step"`, position is often a bare fraction
or class-only state, blocked movement gives no reason in
words, and no forced-colors layer exists, while both P0 gates
and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| WZP1 | Manager verdict adopting this stepper process | Manager, UI/UX |
| WZP2 | One stepper family; retire local step dialects | Frontend #1, UI/UX |
| WZP3 | Step identity, position, and denominator stated | Frontend #1, Backend |
| WZP4 | Current, done, blocked, failed, skipped in words | Frontend #1, QA |
| WZP5 | Named movement, jump reasons, validation focus | Frontend #2, UI/UX |
| WZP6 | Hidden step panels out of tab order and tree | Frontend #1, QA |
| WZP7 | Named states distinct: empty, failed, unknown, stale | Frontend #2, Backend |
| WZP8 | Stepper copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| WZP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| WZP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next wizard, progress-ring, checklist,
or long-operation step change so step identity, position,
state, and movement apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
