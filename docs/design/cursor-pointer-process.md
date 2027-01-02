# Cursor and pointer process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (cursor vocabulary, pointer acceptance,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how a cursor value, a
hover behaviour, or a pointer-only affordance enters, changes, or leaves
the panel. It changes no cursor, implements nothing, waives no gate, and
claims no sign-off.
Open pull requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[motion](motion-standard.md),
[responsive](responsive-layout-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Cursor vocabulary, hover meaning, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Pointer implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backend semantics, busy meaning, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own
a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. A cursor is a hint for one input method: it
is never the only carrier of meaning, state, or affordance, and it is
never a substitute for a label, a focus ring, or a touch target.

## 2. Cursor and pointer behaviour on merged `dev` today

The shipped vocabulary is small and uneven. Across the eight panel
files read on merged `dev`, `cursor: pointer` appears 118 times
(`enterprise.css` 74, `index.html` 19, `quantum-mesh.css` 11,
`meshtabs.js` 7, `base.css` 4, `tokens.css` 3), `not-allowed` 13
times, `help` 6 times, `default` 4 times, and `wait` once
(`.eng-refresh:disabled`, `enterprise.css:1990`). No `grab`,
`grabbing`, `text`, `move`, resize, `zoom-in`, or `crosshair` cursor
ships, although the topology graph is draggable and chart surfaces
are inspectable: the two surfaces where a grab or crosshair hint would
mean something are exactly the ones without it. `help` marks
hover-only explanation (`.mtb-tun-key:not(button)`,
`enterprise.css:1854`; `.mtb-wtx`, `.tu-wt`, `.tu-tile` in
`meshtabs.js`), so the explanation behind it is unreachable by touch
and keyboard unless a second path exists. Disabled controls mostly
agree on `not-allowed` with reduced opacity, but one busy control
uses `wait` while disabled, mixing the busy and disabled meanings in
one state. `pointer-events` appears 39 times, concentrated in
`enterprise.css` (30), with no named layer contract for which surface
may swallow or pass a click. Hover and pointer media queries exist
but are local: nine `hover` and three `pointer` queries in
`enterprise.css`, one `pointer` query in `base.css`, and none in the
other six files, so hover independence is proven surface by surface,
not by contract. `touch-action` appears twice and `user-select` 11
times; the 44px touch token (`--ctl-touch`) exists, but cursor,
hover, and target size are not yet one acceptance check.

## 3. The cursor and pointer contract

- **One vocabulary, named meanings.** The panel cursor set is:
  `default` for plain surface, `pointer` only for a control that
  activates, `text` only where text can be selected or edited,
  `not-allowed` only for a disabled control whose reason is also
  stated in text, `wait` or `progress` only for a busy surface that
  also announces busy state, `grab`/`grabbing` only for a surface
  that actually drags, and resize or `crosshair` only where that
  manipulation exists. A new value enters only with a named meaning
  no existing value carries. `help` never carries the only path to
  an explanation.
- **Cursor never means alone.** Anything a cursor hints — clickable,
  disabled, busy, draggable, explainable — is also true in text,
  shape, or accessible name, so touch, keyboard, and assistive
  technology receive the same meaning with no pointer present.
- **Hover is enhancement, never a gate.** No action, explanation, or
  state is reachable only on hover. Hover styles sit behind
  `(hover: hover)` where they would otherwise stick after a tap, and
  the tap, focus, and keyboard paths reach the same result.
- **Disabled and busy are different states.** Disabled uses
  `not-allowed` plus the reason in text or accessible description;
  busy keeps the control's identity, announces `aria-busy`, and uses
  `wait`/`progress` only while the operation runs. One element never
  shows both meanings at once, and a busy control is not silently
  re-labelled disabled. The shadowed `setBtnLoading` P0 (section 7)
  blocks trusting any busy cursor until it is closed.
- **Targets before cursors.** A fine-pointer target is at least 32px
  and a coarse-pointer target at least 44px; a `pointer` cursor on a
  smaller target is a defect, not a fix. Density never shrinks a
  target below either floor.
- **Pointer-events layers are named.** A surface that sets
  `pointer-events: none` names the layer below that receives the
  click, and a decorative overlay never swallows a control's click.
  Modal, drawer, toast, and tooltip layers declare their order in
  one place instead of by local z-index accident.
- **Drag and inspection parity.** A draggable graph shows
  `grab`/`grabbing`, pans by keyboard, and keeps node selection
  reachable without a pointer; a chart inspection point is reachable
  by touch tap and keyboard with the same value announced. Cursor
  change during drag never hides focus or selection.
- **Selection stays honest.** `user-select: none` is for chrome and
  controls, never for values an operator copies; copyable values keep
  text selection and the copy contract. RTL mirrors inline-axis
  affordances only; cursor meanings do not change with direction.

## 4. Proposal gate

Every cursor or pointer change is one record naming: the value or
behaviour and change class (add, change meaning, rename, remove, or
hover/pointer layer); the surfaces and sections affected; the
call-site denominator counted on merged `dev` before the change,
literals in scripts included; the non-pointer path that carries the
same meaning (touch, keyboard, assistive technology); target sizes
at fine and coarse pointers; disabled and busy behaviour; the
executing and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not queued. Repurposing an
existing cursor value to a new meaning is forbidden. No hover delay,
target exception, or pointer threshold is invented here; any such
number needs a manager verdict with Frontend and QA evidence. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Touch and keyboard proof, every change

Proof is per surface, never per cursor value in isolation, in FA and
EN, light and dark.

- With no pointer at all, every action the cursor hints at is
  reachable and operable by keyboard, with visible focus, in a
  logical order, and Escape and focus return behave as the dialog
  and drawer standards require.
- With touch only, every hover explanation and hover action has a
  tap path, no hover style sticks after tap, and coarse targets
  meet the 44px floor at the acceptance widths.
- Disabled reasons and busy state are announced without reading the
  cursor; a screen reader user hears the same state a pointer user
  sees hinted.
- Drag, pan, zoom, and chart inspection complete by keyboard and
  touch with the same result announced; the cursor is never the
  proof that the manipulation worked.
- Forced-colors behaviour is stated in the record: boundaries,
  selection, and focus survive with system colours, and no meaning
  depends on a custom cursor image. A custom cursor image needs a
  named exception and is never the default.
- Reduced-motion users lose no meaning when hover transitions are
  removed; the state change itself remains visible and announced.

A surface that cannot be proven without a pointer is recorded as
unproven with its owner and next step, never rounded up to a pass.
Green CI alone is never pointer acceptance, and code reading alone
never passes a touch or keyboard item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals included.
2. **Verdict** — the senior manager decides; UI/UX states the
   meaning and non-pointer effect before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared vocabulary and the
   pilot surface in one pull request per task branch, titled with
   name and role; Frontend #2 adopts in its own sections. Cursor,
   hover gate, target size, and keyboard path change together,
   never the cursor now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard and
   touch, disabled and busy announcements, and forced-colors
   behaviour; the denominator never silently shrinks, and a removed
   value needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and meaning result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies.
  Zero of 62 keys are wired today. Disabled reasons and busy labels
  are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. The
  drawer opens, closes, and returns focus by keyboard and touch like
  every other surface. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No cursor change waives either gate; a
  `wait` cursor is not a fix for a busy state that never announces.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no pointer state is defined from an invented age.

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

Unlike denominators are never added, averaged, or turned into one
pointer score. A cursor change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one cursor vocabulary with named meanings,
C3 disabled and busy kept distinct and announced,
C4 hover never a gate, C5 fine/coarse target floors,
C6 keyboard and touch parity for every hinted action,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; vocabulary, disabled/busy separation, hover independence,
target floors, and keyboard/touch parity are partial because the
shipped set is uneven, `help` still gates explanations, one busy
control mixes meanings, and hover/pointer queries are local, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- | --- |
| CUR1 | Manager verdict adopting this cursor and pointer process | Manager, UI/UX |
| CUR2 | One named cursor vocabulary; remove or justify every outlier value | Frontend #1, UI/UX |
| CUR3 | `help` explanations reachable by touch and keyboard, never hover-only | Frontend #1, Frontend #2 |
| CUR4 | Disabled reason in text; busy announced with `aria-busy`, meanings unmixed | Frontend #1, UI/UX |
| CUR5 | Hover styles gated by `(hover: hover)`; no sticky hover after tap | Frontend #1, QA |
| CUR6 | Fine 32px and coarse 44px target floors proven per section | Frontend #2, QA |
| CUR7 | Drag and chart inspection by keyboard and touch with announced result | Frontend #1, QA |
| CUR8 | Named `pointer-events` layer contract for modal, drawer, toast, tooltip | Frontend #1, UI/UX |
| CUR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CUR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next cursor value, hover behaviour, or
pointer-only affordance so parity applies from the start. It takes
its exact place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
