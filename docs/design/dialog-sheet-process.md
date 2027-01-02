# Dialog and sheet process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (dialog and sheet semantics,
focus contract, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs every surface that takes the
operator out of the page flow — a modal dialog, a confirmation,
a bounded form, a wizard step, and the inline-end detail sheet
(drawer) — so that opening one never loses the operator's place,
closing one always returns it, and the dangerous choice is never
the one already under the Enter key. It changes no dialog
behaviour, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[modal and dialog](modal-dialog-standard.md),
[navigation shell](navigation-shell-standard.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[form and validation](form-validation-standard.md),
[responsive layout](responsive-layout-standard.md),
[motion](motion-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Dialog/sheet semantics, focus contract, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Dialog shell, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| What the action does, its consequence and reversibility | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what an
action does and whether it can be undone; UI/UX states which
surface may ask for it, where focus lands, and how the operator
gets back. Neither may invent the other's half: a dialog never
promises a rollback Backend does not publish, and a real
destructive consequence is never softened into a plain OK.

## 2. Dialog and sheet behaviour on merged `dev` today

Three modal systems ship side by side, and no sheet exists.
The named system is `.ent-modal` (`enterprise.css:58-74`):
overlay z-index 120, width `min(94vw, 520px)` with one wide
modifier at 640px (`enterprise.css:69`) and local widths beside
it — 760px for the swap dialog (`enterprise.css:815`), 620px
for the cores picker (`enterprise.css:2055`). The second system
is `.mtb-modal`, injected as a style string from `meshtabs.js`
(`meshtabs.js:525-529`): width `min(520px, 92vw)`, z-index 200,
its own backdrop blur, radius, and shadow, with a wider variant
only through a `:has()` rule (`meshtabs.js:639`). The third is
the mobile navigation drawer (`index.html:626-663`,
`index.html:1574-1578`), an inline-start panel at z-index 61
that is a sheet in shape but navigation in job. The word sheet
names no component anywhere in the panel, and the inline-end
detail drawer decided under DD1 does not exist yet: agent and
tunnel detail still ship as page drill-ins. No native
`<dialog>`, `showModal`, or `alertdialog` role appears in any
panel file; every dialog is a `div` with `role="dialog"` and
`aria-modal="true"` — 21 in `index.html`, 8 built in
`meshtabs.js`, 1 each in `app.js` and `topology.js`, 2 in
`mesh.js` — and naming is uneven: some carry
`aria-labelledby`, others a bare `aria-label`, and the cores
picker and core-detail dialogs built in `app.js`
(`app.js:13069-13070`, `app.js:13504-13506`) carry neither role
nor name at all.

Focus handling is one good primitive, unevenly applied.
`trapModal` (`app.js:162-183`) is correct in shape: capture-phase
Escape closes, Tab wraps inside the overlay, focus returns to
the opener on release, and `modalShow`/`modalHide`
(`app.js:186-195`) wire it idempotently for `[hidden]` overlays.
But it is called from only five places in `app.js` and nowhere
in `meshtabs.js`, `topology.js`, or `mesh.js`; the mesh dialogs
re-implement the trap locally — `tuModal`
(`meshtabs.js:1828-1855`) has its own Escape, Tab wrap, opener
restore, and initial focus on the dialog container — so two
traps with different focusable-element selectors and different
landing rules govern the same gesture. The navigation drawer
restores focus to its opener (`app.js:525-540`) and focuses the
current tab on open, but it is not a modal dialog, has no trap,
and its global Escape handler (`app.js:548`) fires whether or
not the drawer is open. Nothing makes the page behind a dialog
inert, nothing locks body scroll, and stacking is three literal
z-index values (61, 120, 200) with no declared layer contract,
so a mesh dialog opened over an enterprise dialog wins by
number, not by rule, and Escape order between stacked dialogs
is whichever capture handler runs first.

Initial focus is where the panel is most dangerous. The shared
confirmation, `entConfirm` (`app.js:252-275`), focuses the
danger button itself — `$('entModalYes').focus()` at
`app.js:260` — so Enter or Space immediately after opening
executes the destructive action the dialog exists to guard.
This is the standing P0 gate, reached from 42 call sites in
`app.js` and more in `meshtabs.js` and `topology.js`, and the
confirmation is not an `alertdialog` and its body is not wired
with `aria-describedby`, so assistive technology announces a
plain dialog whose described consequence may never be read.
Elsewhere landing is local: rename focuses its input, `tuModal`
focuses the container, the drawer focuses the current tab, and
several built dialogs focus nothing declared. Backdrop click
closes both modal systems (`app.js:270`, `meshtabs.js:1841`)
with no distinction between a read-only detail, a form with
unsaved input, and a destructive confirmation, and no dialog
asks before discarding typed work. Scrolling is whole-dialog:
`.ent-modal` and `.mtb-modal` both scroll their entire box
(`enterprise.css:64`, `meshtabs.js:529`), so header and footer
scroll away with the body except in the one swap dialog that
pins them (`enterprise.css:815-817`); no surface pairs scroll
containment with a body lock. Entry motion is declared per
system (`.22s` spring for enterprise, `.18s` for mesh) with a
reduced-motion rule for the enterprise modal only
(`enterprise.css:142`); the mesh modal and the drawer keep
animating. `forced-colors` appears nowhere in the panel files,
so backdrop, border, and shadow separation have no system-colour
fallback. Dialog copy is mixed: some titles and labels resolve
through the copy system, others are hardcoded English beside
them, and the confirmation's default labels are literal
`Confirm`/`Cancel` strings in markup (`index.html:3525-3530`).

## 3. The dialog and sheet contract

1. **One family, named kinds.** Every out-of-flow surface is one
   of: confirmation (a decision, nothing else), bounded form
   (a limited set of fields with one save), wizard (declared
   steps with Back and a result), detail sheet (the inline-end
   drawer for working detail), or navigation drawer (mobile
   only). A new surface names its kind before it is built; a
   second shell for an existing kind is migration debt, not a
   pattern. Detail that the operator works in belongs to the
   sheet; a dialog is only for confirmation or a limited form;
   a page is only for a workspace.
2. **Honest semantics.** A modal surface is a dialog with
   `aria-modal="true"`, named by its visible title through
   `aria-labelledby`; a confirmation that guards a destructive
   or irreversible action is an `alertdialog` whose consequence
   text is wired with `aria-describedby`. The sheet is a
   complementary region or non-modal dialog named for the entity
   it shows, declared modal or not, never both by accident. No
   dialog ships without a name, and the name is the title the
   operator sees, in the operator's language.
3. **Focus contract, every path.** Opening moves focus inside:
   to the first field of a form, to the sheet heading or first
   control of a sheet, and in a confirmation to Cancel — never
   to the destructive action. Tab and Shift+Tab cycle inside a
   modal surface and nowhere else; the page behind is inert.
   Every close path — Escape, backdrop, close button, Cancel,
   successful save — returns focus to the opener, or to a named
   successor when the opener no longer exists, and the return
   is visible. Focus is never dropped to the body.
4. **Escape and backdrop follow consequence.** Escape closes
   the topmost layer only, one layer per press, and equals
   Cancel. Backdrop click may close a read-only surface; it
   never silently discards unsaved input or answers a
   destructive confirmation — those ask, with focus on the
   safe choice. A dialog that cannot be dismissed while work
   is in flight says so, names the work, and offers the honest
   exit Backend actually supports.
5. **Geometry and scroll.** Widths come from the named scale —
   confirmation, form, wizard — not per-dialog literals; the
   sheet takes its declared inline-end width and never covers
   the whole viewport on a wide screen. At the acceptance
   widths 1440/1024/768/375 and 200% zoom the surface fits
   without page horizontal scroll, header and footer stay
   pinned, the body is the only scroll region with
   `overscroll-behavior: contain`, and body scroll is locked
   while a modal surface is open. Controls keep the 32px
   fine-pointer and 44px touch floors, including the close
   button.
6. **Stacking is a contract, not a number race.** Layers are
   named — page, navigation drawer, sheet, dialog, confirmation
   — and a surface may only open above its declared layer.
   A confirmation opened from a sheet returns to the sheet;
   closing the sheet never orphans a dialog above it. Literal
   z-index values outside the layer tokens are debt.
7. **States inside the surface.** Loading, empty, error, and
   partial states render inside the dialog or sheet under the
   five-state presentation; a failed load never closes the
   surface and loses the operator's place, retry retries the
   failed load exactly, and a busy action announces busy and
   blocks duplicate activation until it settles. Stale content
   in an open sheet is marked stale, never silently replaced
   under the operator's hands.
8. **Copy from the single system.** Titles, consequence text,
   button verbs, and close labels come from the single copy
   system in FA and EN; the confirm button names the action
   and its object, Cancel is always Cancel, and no raw Backend
   text reaches the body. Identifiers in a title are isolated
   for bidi so a Latin key inside a Persian title reads in the
   right order.
9. **Appearance survives every variant.** Surfaces are tokenised
   in both themes and every accent preset, separation never
   rests on shadow or backdrop blur alone, `forced-colors`
   renders border and focus in system colours with `Highlight`
   focus, and reduced motion replaces entry animation with an
   instant or opacity-only appearance without removing the
   surface or its announcement. RTL mirrors the sheet to the
   inline-end side and reverses no other meaning.

## 4. Proposal gate

A new dialog, sheet, or kind is proposed only with: the kind
from section 3 and why an existing kind cannot carry it; the
consequence Backend publishes for every action inside it,
including reversibility; the focus landing and return for every
open and close path; the dismissal rule for Escape and
backdrop, including unsaved-input handling; geometry at the
acceptance widths and 200% zoom; the states it can show and
their copy keys; and the declared call-site denominator it
migrates, so the count of local shells falls instead of rising.
A proposal that cannot name its consequence or its focus return
is not ready, and no dialog is approved on a screenshot alone.

## 5. Focus, dismissal, and stacking proof, every change

Every change to a dialog or sheet proves, with keyboard alone:
open from the real opener, land where the contract says, Tab
through every control and wrap, Shift+Tab back, Escape and
land back on the opener; the same for backdrop, close button,
and Cancel; a destructive confirmation opened and dismissed
with Enter pressed at landing must not execute. Stacked proof
opens the deepest declared stack — sheet, dialog, confirmation —
and closes it one layer per Escape, focus returning one level
each time. Touch proof closes by backdrop and by the close
button at the 44px floor without activating anything beneath.
The proof runs in FA/RTL and EN/LTR, both themes, and
forced-colors, and names the denominator it moves; a green CI
run is not focus proof.

## 6. Migration and verification

Migration retires local shells into the one family in declared
order: the confirmation first, because its landing focus is the
P0 gate; then the mesh modal system into the named shell; then
the unnamed built dialogs; the detail sheet lands with the DD1
drawer work and replaces page drill-in section by section.
Each step declares its call-site denominator before it starts,
never silently shrinks it, and proves non-use of a retired
shell by scripted search on the merged tree before removal.
Verification is the section 5 proof per surface plus
re-measurement on the keyboard/focus denominator; closing an
item requires merged evidence, not a pending pull request.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Dialog titles, consequence text, and button verbs are copy and
  follow the same rule; literal `Confirm`/`Cancel` markup is
  migration debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. The sheet in this contract is that drawer;
  until it lands, page drill-in is recorded debt, and this
  document claims no drawer exists. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. The first gate is
  this process's own wound: no dialog work is accepted while
  the shared confirmation lands focus on the destructive action,
  and a busy dialog action cannot be announced honestly while
  busy state is dead.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so an open sheet marks content stale only
  on a published limit, and no dialog selects in bulk or
  reorders what D1 and D4 fix.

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
dialog score. A dialog or sheet change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named kinds, sheet present,
C3 honest semantics, every dialog named,
C4 focus contract on every open and close path,
C5 dismissal follows consequence, unsaved input guarded,
C6 geometry, pinned chrome, contained scroll, 32/44 floors,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; one-family kinds, honest semantics, the focus
contract, consequence-based dismissal, and geometry are partial
because three modal systems ship side by side (`.ent-modal` at
z-index 120, `.mtb-modal` injected from `meshtabs.js` at 200,
the navigation drawer at 61) and no detail sheet exists, built
dialogs in `app.js` ship without role or name and the
confirmation is no `alertdialog`, `trapModal` is correct but
called from five places while mesh dialogs re-implement the
trap with different landing rules and nothing is inert or
scroll-locked, backdrop click closes forms and confirmations
alike with no unsaved-input guard, whole-dialog scrolling takes
header and footer with it outside one swap dialog, widths are
local literals beside the named scale, and `forced-colors` is
absent panel-wide, while both P0 gates and screenshot evidence
fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| DLS1 | Manager verdict adopting this dialog and sheet process | Manager, UI/UX |
| DLS2 | Confirmation lands on Cancel, `alertdialog` with described consequence | Frontend #1, QA |
| DLS3 | One dialog shell; retire `.mtb-modal` and local traps into it | Frontend #1, UI/UX |
| DLS4 | Every dialog named by its title; no role-less built dialogs | Frontend #2, QA |
| DLS5 | Inert page, body scroll lock, named layer stacking contract | Frontend #1, QA |
| DLS6 | Dismissal follows consequence; unsaved input asks before discard | Frontend #2, UI/UX |
| DLS7 | Pinned header/footer, contained body scroll, named width scale | Frontend #2, QA |
| DLS8 | Tokenised surfaces both themes; forced-colors and reduced-motion layer | Frontend #2, QA |
| DLS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DLS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next dialog, confirmation, wizard, or drawer
change so kind, focus, and dismissal apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
