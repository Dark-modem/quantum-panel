# Quantum Panel — Modal and Dialog Standard (Phase 2)

Status: standard only; nothing here is implemented by this
document. It fixes the modal/dialog contract for the six
sections (dashboard, agents, topologies, tunnels, cores,
benchmark) on upstream `dev` `f44a535`. It builds on, and
does not repeat, the P0 decision that `.ent-modal` is the
sole modal system (PR #60), the component shell contract in
[`component-inventory.md`](./component-inventory.md) §5
(PR #107), the accessibility standard (PR #106), the form
and validation standard (PR #118), motion (PR #113),
responsive layout (PR #109), iconography (PR #97),
typography and spacing (PR #102), state copy (PR #77), the
section specs (PR #83 agents, #84 topologies, #89 tunnels,
#93 cores/benchmark), and open item D5 as amended by
the DD1 verdict (2026-12-28, senior manager: agent detail
opens in an inline-end agent detail drawer; no separate detail
page; dialog only for confirmation and limited forms) in
[`open-design-decisions.md`](./open-design-decisions.md)
(PR #95). Links to unmerged PRs resolve when they merge, in
the senior manager's order. Audit evidence is a scripted
scan of the eight `internal/panel/` files (`index.html`,
`app.js`, `meshtabs.js`, `topology.js`, `base.css`,
`tokens.css`, `enterprise.css`, `quantum-mesh.css`) read at
`f44a535`; counts below are reproducible from that scan, not
from a running panel. Naming is explicit throughout: the
mobile navigation surface is always the **nav drawer** and
the DD1 agent surface is always the **agent detail drawer**;
the bare word is not used where it could mean either surface.

## 1. Audit — three modal systems

- **`.ent-modal` is the majority system.** 20 overlays are
  declared in `index.html` (`.ent-modal-ov` with `hidden`,
  first at `index.html:3525`), each with header, body, and
  footer (`.ent-modal-h` ×20, `.ent-modal-f` ×20 in
  `index.html`), plus dynamically built ones in `app.js`
  (cores picker, `app.js:14514`) and `topology.js:1032`.
  21 of the 30 `aria-modal="true"` dialogs in the scan are
  in `index.html` (the 21st is the command palette,
  `index.html:3517`, which is not a modal and is out of
  scope here except for stacking, §3.6).
- **`.mtb-modal` is a second, private system.** Its CSS is
  injected from `meshtabs.js:525-529` (overlay, dialog,
  own keyframes), and 7 overlays are created by assignment
  (`ov.className = 'mtb-modal-ov'` at `meshtabs.js:1830`,
  `:2424`, `:3319`, `:3412`, `:3502`, `:3549`, `:3634`):
  the generic tunnel dialog, the add-agent wizard, agent
  update (×3 variants), agent edit, and agent delete.
  These are exactly the flows PR #60 ordered migrated.
- **`.modal` is dead CSS.** `.modal-scrim`, `.modal`,
  `.modal h3`, and `.modal .mfoot` exist only in
  `quantum-mesh.css:195-205`; no markup or script in the
  scan uses them. It is a third dialect that costs review
  attention and must be deleted, not adopted.
- No native `<dialog>` element and no `showModal()` call
  exists in the scan, and no dialog uses
  `role="alertdialog"` (0 occurrences), including the
  destructive confirms in §2.4.

## 2. Audit — size, focus, closing, footer, danger

### 2.1 Size: one base, at least seven widths

- Base: `.ent-modal { width: min(94vw, 520px) }` with
  `max-height: calc(100dvh - 2 * var(--sp-4))` and internal
  scroll (`enterprise.css:64-68`); the named wide modifier
  `.ent-modal-wide` is `min(94vw, 640px)`
  (`enterprise.css:69`) — but it has exactly **one**
  occurrence in the scan (its own definition). No dialog
  uses it.
- Instead, per-dialog widths proliferate: 600px
  (`.mx-help-modal`, `enterprise.css:100`), 620px
  (`.topo-wiz-modal`, `enterprise.css:1409`; cores picker
  `enterprise.css:2055`), 720px max-width (`.ag-detail-modal`,
  `enterprise.css:1610`), 760px (`.sw-modal`,
  `enterprise.css:815`), utility classes `u-maxw-520` (×2)
  and `u-maxw-540` (×6) in `index.html`, and a restated
  520px (`.lm-modal`, `enterprise.css:1175`).
- `.mtb-modal` is `min(520px, 92vw)` with `max-height:86vh`
  (`meshtabs.js:529`), widened to 600px by a `:has()` rule
  (`meshtabs.js:639`) and to 640px for the agent wizard and
  edit dialogs by CSS injected from `app.js:12484` and
  `app.js:12538`. The dead `.modal` is `max-width:520px`,
  `max-height:85vh` (`quantum-mesh.css:199-203`).
- So the same nominal dialog is 92vw in one system and
  94vw in the other, heights use `86vh`, `85vh`, and
  `100dvh` arithmetic, and "wizard width" is 640px in the
  contract but 620px in the topology wizard that ships.

### 2.2 Focus and trap: one good helper, unevenly wired

- The shared helper is sound: `trapModal(ov, onClose)`
  (`app.js:160-180`) captures the opener, closes on
  Escape, wraps Tab in both directions, pulls focus back
  inside if it escapes, and restores focus to the opener
  on release. `modalShow`/`modalHide` (`app.js:182-191`)
  wire it idempotently to `[hidden]` overlays.
- Wiring is partial. `modalShow(` has 19 call sites
  (`app.js` 15, `topology.js` 3, `meshtabs.js` 1) against
  20 declared `.ent-modal` overlays plus dynamic ones, and
  `trapModal(` is called directly only 4 times
  (`app.js:184` inside `modalShow`, `:258`, `:5603`,
  `:9492`). Dialogs opened by toggling `hidden` without
  `modalShow` get no trap, no Escape, and no focus return;
  the scan cannot prove every opener uses the helper, which
  is itself the defect — behaviour depends on the caller
  remembering, not on the shell.
- `.mtb-modal` mostly has no trap at all. Only the generic
  `tuModal` (`meshtabs.js:1829-1851`) implements its own
  Escape/Tab handling and focus return — a second
  implementation of the same grammar — and one update
  dialog reuses `modalShow` (`meshtabs.js:3490`). The
  add-agent wizard (`meshtabs.js:2424`), the other update
  variants (`:3319`, `:3502`), edit (`:3549`), and delete
  (`:3634`) install no keydown handler: Escape does
  nothing, Tab walks into the page behind, and closing
  drops focus to `<body>`.
- Initial focus is inconsistent and, for danger, wrong.
  `entConfirm` focuses the **danger** button on open
  (`app.js:260`, `$('entModalYes').focus()`), so Enter or
  Space immediately after opening confirms the destructive
  action. Elsewhere focus goes to the first field
  (`app.js:282`, `meshtabs.js:2585`), to Cancel
  (`app.js:5277`, `:5318` — the safe choice, for update
  review), to the dialog container (`meshtabs.js:1849`),
  or nowhere explicit. There is no stated rule.
- The background is never made `inert`: the only `inert`
  in the scan is a deprecated legacy block
  (`index.html:1810`). `aria-modal="true"` promises
  assistive technology a modal boundary that the DOM does
  not enforce for pointer or virtual-cursor users.

### 2.3 Closing: Escape and backdrop are per-dialog folklore

- Escape closes only where `trapModal` or `tuModal` is
  wired (§2.2). A user who learns Escape in one dialog
  finds it dead in the add-agent wizard and agent delete.
- Backdrop click closes in 13 places (`e.target === ov`:
  `app.js:269`, `:1928`, `:9761`, `:14190`, `:14566`;
  `meshtabs.js:1839`, `:2512`, `:3367`, `:3486`, `:3522`,
  `:3576`, `:3654`; `topology.js:1040`) and is absent
  elsewhere, with no distinction between a read-only
  detail dialog (safe to dismiss) and a half-filled form
  or wizard (dismissal destroys input). No dialog asks
  before discarding dirty input.
- The close (×) button is the one consistent affordance:
  `.ent-x` on all 20 declared dialogs, `.mtb-x` in the
  mesh tabs, shared sizing and focus ring
  (`enterprise.css:76-83`, 32px fine pointer, 44px coarse).
  But its glyph is a raw `×` character, not the icon set
  of PR #97, and some instances lack the i18n aria hook
  (`index.html:3552` has `aria-label="Close"` with no
  `data-i18n-aria`, unlike `index.html:3527`).

### 2.4 Footer and danger confirmation

- Footer shape is consistent where it exists:
  `.ent-modal-f` is a wrapping flex row aligned to
  `flex-end` (`enterprise.css:75`), `.mtb-acts` the same
  idea (`meshtabs.js:536`), `.mfoot` in the dead system
  (`quantum-mesh.css:205`). `flex-end` is a physical
  direction: in RTL the actions sit at the visual left,
  which happens to be the inline end, but the rule is
  stated physically in all three systems, so the intent
  is unreviewable and breaks if direction handling changes.
- Button order in markup is secondary-then-primary
  (Cancel before the action, `index.html:3529`,
  `meshtabs.js:3650`), which is correct in reading order;
  nothing states it, and the wizard footers are built
  per-step in script.
- Danger confirmation has two dialects. The shared
  `entConfirm(title, body, confirmYes)` (`app.js:252-273`)
  replaces native `confirm()` (0 native calls remain),
  names the action on the danger button, and is called
  from 46 sites (`app.js` 42, `meshtabs.js` 2,
  `topology.js` 3, minus the definition) — but it focuses
  the danger button (§2.2), uses `role="dialog"` not
  `alertdialog`, and its body is a single plain-text
  paragraph (`index.html:3528`), so it cannot show the
  object identity, dependency list, or typed confirmation
  that high-blast-radius deletes need. The agent delete
  dialog (`meshtabs.js:3634-3651`) does all of that —
  named agent, status badge, type-the-name gate with the
  Delete button disabled until it matches
  (`meshtabs.js:3667-3670`) — but lives in the private
  `.mtb-modal` system with no trap and no Escape.
- Pending state is per-flow: some submits disable their
  button (`meshtabs.js:1863`, `:1870`), the shared confirm
  has no pending state at all (its promise resolves on
  click; the caller's async work runs after the dialog is
  gone), and no dialog sets `aria-busy`.

### 2.5 Naming and description

- 30 dialogs carry `aria-modal="true"`; naming splits
  between `aria-labelledby` pointing at the visible title
  (the `.ent-modal` pattern, e.g. `index.html:3526`) and
  `aria-label` duplicating it (the `.mtb-modal` pattern,
  e.g. `meshtabs.js:3351`, `:3550`, `:3635`), which can
  drift from the visible text and from its translation.
  One dialog has neither (`topology.js:1032`,
  `role="dialog" aria-modal="true"` with no name).
- No dialog uses `aria-describedby` for its body or
  consequence text (6 occurrences in the scan, none on a
  dialog), so the destructive consequence in a confirm is
  not part of the announced description.

## 3. Contract — one modal

### 3.1 Shell

- One system: `.ent-modal-ov` + `.ent-modal` with
  `.ent-modal-h` / `.ent-modal-b` / `.ent-modal-f`, per
  PR #60. `.mtb-modal*`, `.mtb-x` as a separate dialect,
  `.mtb-acts`, and the dead `.modal`/`.modal-scrim`/`.mfoot`
  are deleted in migration (§6); acceptance is grep-zero
  for `mtb-modal` and `.modal-scrim`.
- The shell owns behaviour, not the caller. Opening any
  dialog goes through one `openDialog`/`closeDialog` pair
  (the successor of `modalShow`/`modalHide`) that always
  installs the trap, Escape, backdrop rule, initial focus,
  focus return, and background `inert`. A dialog that
  toggles `hidden` directly is a defect, reviewable by
  grep. Native `<dialog>`/`showModal()` is not adopted in
  phase 2: the existing helper already implements the
  grammar, and switching primitives mid-migration would
  re-open every behaviour at once; revisit only with
  browser evidence (§7).
- Structure: header with the title as a heading element
  and the close button at the inline end; body; footer.
  The close glyph is the PR #97 close icon, with a
  localized `aria-label` from the state-copy keys
  (PR #77) on every instance, no exceptions.

### 3.2 Sizes

Three named widths only, all `width: min(94vw, …)` with
`max-height: calc(100dvh - 2 * var(--sp-4))` and internal
body scroll (header and footer stay visible):

| Modifier | Width | Use |
|---|---|---|
| (base) | 520px | confirm, single form, detail summary |
| `.ent-modal-wide` | 640px | wizard (PR #60), multi-field form |
| `.ent-modal-xwide` | 760px | wide detail / picker with table or list |

- The 600/620/720px one-offs and the `u-maxw-520/540`
  utilities on dialogs are retired onto the nearest named
  size; the topology wizard moves 620px → 640px so every
  wizard is the same width. A dialog that fits none of the
  three is a design decision for UI/UX, not a new CSS rule.
- At ≤640px viewport the dialog is full-bleed within the
  `--sp-4` overlay padding; footer actions wrap to a
  column with the primary action first in visual order
  only if it stays last in reading/DOM order — DOM order
  never changes for layout (PR #109).

### 3.3 Focus, trap, and return

- On open, focus moves inside the dialog, always:
  destructive confirm → the **Cancel** (safe) button;
  form/wizard → the first field needing input (or the
  first invalid field on reopen, per PR #118);
  read-only detail → the dialog container
  (`tabindex="-1"`) so the title is announced, then Tab
  reaches the first control.
- Tab and Shift+Tab cycle within the dialog; focus that
  escapes (programmatic or assistive-tech driven) is
  pulled back to the first control. The background is
  `inert` while any dialog is open, so pointer and
  virtual-cursor users get the same boundary
  `aria-modal` announces.
- On close, focus returns to the invoker; if the invoker
  no longer exists (row deleted, list re-rendered), focus
  goes to the section heading or the list container, never
  silently to `<body>`. The successor helper keeps the
  current `trapModal` wrap logic (`app.js:167-173`) and
  opener capture (`app.js:163`, `:178`).

### 3.4 Closing rules

- Escape closes every dialog, with two exceptions that
  must be visible, not silent: while a submit is pending
  (§3.5), and in a destructive typed-confirmation while
  the gate input is non-empty — there Escape first clears
  the gate, a second Escape closes. Escape never confirms.
- Backdrop click follows the dialog's class, declared at
  open time, not per call site: read-only detail and
  confirm dialogs dismiss on backdrop click (equivalent
  to Cancel); form and wizard dialogs do **not** dismiss
  on backdrop click once dirty — a backdrop click on a
  dirty form shakes/highlights the dialog or shows the
  discard prompt (§3.7), and a clean form dismisses.
  Dismissal is always equivalent to Cancel, never to the
  primary or danger action.
- The close (×) button behaves exactly like Cancel,
  including the dirty check.

### 3.5 Footer, pending, and errors

- Footer: secondary (Cancel/Back) then primary
  (Save/Next/Confirm) in DOM and reading order, aligned
  to the inline end with logical properties
  (`justify-content: flex-end` is replaced by the logical
  equivalent so RTL intent is explicit). One primary
  action per footer; a third action (e.g. wizard
  "Save draft") is secondary-styled and separated to the
  inline start.
- Pending submit: footer actions and the close button
  disable, the dialog gets `aria-busy="true"`, the
  primary button shows the PR #113 pending state, and
  Escape/backdrop are inert until the request settles.
  Double-submit is impossible by construction, not by
  each flow remembering to disable its button.
- Errors render inline in the dialog per PR #118 (field
  errors at fields, summary at top, focus to first
  error); a failed submit never closes the dialog, never
  opens a second modal, and never reports only by toast.
  Server errors map to fields or to the summary without
  raw backend text (PR #118). Form copy uses the `form.*`
  namespace in the same single registry (manager verdict
  2026-12-29): denominator **16**, independent of and never
  counted inside the 69 `state.*` keys, **0/16 wired**; no
  parallel or synonym copy. A bounded edit/confirm dialog
  over the agent detail drawer returns focus and values to
  the agent detail drawer; agent detail drawer form acceptance is the separate
  DF1–DF8 submatrix (#251 §6, denominator 8, never summed
  with the form 48), and the Agents form row may not pass
  until all eight items pass with real evidence. The
  `setBtnLoading` P0 closes only with the merged fix plus
  QA evidence.

### 3.6 Stacking

- One dialog at a time. Opening a dialog from a dialog
  (e.g. picker inside a wizard) replaces or queues; it
  does not stack a second overlay. The confirm for an
  action inside a form dialog is the single exception and
  it returns focus to the form dialog, which stays open
  and dirty-state intact.
- Overlay z-index comes from the semantic token layer
  (manager verdict 2026-12-29; full literal mapping in the
  design-token re-audit #275, agent detail drawer contract in #305 §3.1):
  `--z-sticky` 20, `--z-sidebar` 50, `--z-nav-scrim` 60,
  `--z-nav-drawer` 61, `--z-popover` 80, `--z-drawer` 110,
  `--z-dialog` 120, `--z-toast` 130, `--z-terminal` 140.
  Every value maps an existing literal except
  `--z-drawer: 110`, the one new value, justified by the
  layering gap: above nav drawer and popover, below dialog
  so an edit/confirm dialog opens over the agent detail drawer,
  below toast so a result toast is visible after close.
  The current spread (`.ent-modal-ov` 120, palette 125,
  `.mtb-modal-ov` 200, `.modal-scrim` 90, toast 99/100/400)
  collapses onto these tokens; the command palette shares
  `--z-dialog` and likewise never stacks with a dialog.
  No implementation may introduce a z-index, shadow,
  overlay or motion literal outside this family:
  `--overlay-bg`/`--overlay-drawer-bg` are the existing
  `--ent-modal-bg` `rgba(0,0,0,.55)`, `--overlay-blur` is
  the existing `blur(6px)`, `--sh-dialog`/`--sh-drawer`
  are the existing `var(--lift)`, and agent detail drawer motion is
  enter `var(--dur) var(--spring)`, exit
  `var(--dur-fast) var(--ease-out)`. UI/UX owns the
  standard and values, Frontend #1 implements in
  `tokens.css`, QA owns the evidence; none of the new
  token names exists in code yet.

### 3.7 Danger confirmation and discard

- Destructive confirms use `role="alertdialog"`,
  `aria-labelledby` the title, `aria-describedby` the
  consequence text. The title names the action and the
  object ("Delete agent «name»"), the body states the
  consequence and reversibility in FA/EN copy (PR #77
  keys), the danger button repeats the verb (never
  "OK"/"Yes"), and initial focus is Cancel (§3.3).
- Blast radius decides the gate, in three tiers:
  (1) single object, reversible or low impact → plain
  confirm; (2) single object, irreversible → confirm
  showing object identity and status, as the agent delete
  dialog already does (`meshtabs.js:3634-3651`), migrated
  onto `.ent-modal`; (3) irreversible with dependents
  (topology with tunnels, core in use) → typed
  confirmation of the object name plus the dependency
  list, Delete disabled until the name matches, with the
  mismatch explained in text — not only by the disabled
  state, which is how `meshtabs.js:3669` signals it today.
- The shared confirm API grows to carry identity,
  consequence, and tier; call sites do not hand-build
  delete dialogs. Native `confirm()` stays at zero.
- Discarding a dirty form/wizard uses the same confirm
  at tier 1 ("Discard changes?"), never a bespoke prompt.

### 3.8 Naming and description

- Every dialog: `role="dialog"` (or `alertdialog`,
  §3.7), `aria-modal="true"`, `aria-labelledby` pointing
  at the visible title element. `aria-label` duplication
  of a visible title is retired; a dialog with no name
  (`topology.js:1032`) is a release-blocking defect.
- `aria-describedby` points at the body's lead
  consequence or instruction paragraph where one exists,
  so opening the dialog announces what it will do, not
  only its name.

## 4. Wizard contract

- One wizard shape, from PR #60: `.ent-modal-wide`
  (640px), 3 steps + result, used by add-agent and
  topology create/edit; no section invents a step count
  or a private wizard shell. Step indicator shows
  position in text ("Step 2 of 3") as well as visually,
  with `aria-current="step"` on the current step.
- Footer per step: Back (secondary, absent on step 1),
  Cancel, Next/Create (primary). Validation runs per
  step on Next (PR #118 timing: no premature errors,
  errors inline, focus to first error); Back never
  validates and never loses entered values; changing an
  earlier choice never silently clears later fields
  (PR #60 field-union rule).
- The result step is read-only: enrollment code and
  commands in `dir="ltr"` mono blocks with per-block Copy
  (PR #60), the "shown only once" warning above them, and
  a single Done primary action. Closing the result step
  by Escape/backdrop is allowed only after the warning
  has been presented; the code is not re-showable, so
  accidental dismissal is the failure this guards.
- Wizard state survives a failed submit: the dialog stays
  on the failing step with values intact and the error
  summary focused (PR #118). A pending create disables
  the footer per §3.5; the topology wizard's
  no-empty-topology-on-cancel guarantee is preserved
  exactly as implemented today.

## 5. Agent detail drawer (D5 as amended by DD1) and six-section mapping

DD1 (2026-12-28, senior manager) formally amended D5:
agent detail opens in an **inline-end agent detail drawer**;
there is no separate agent detail page, and dialog is
only for confirmation and limited forms. DD1 is a
decision, not an implementation claim. The agent detail drawer is
therefore a first-class surface, not a tooltip:
read-only fields in the PR #118 field grammar (label +
value, units per PR #102), status with the PR #77 state
copy, actions in the footer (Edit secondary, Delete
danger separated to the inline start, Close primary),
backdrop/Escape dismiss freely (read-only, §3.4), and
focus returns to the invoking row (§3.3). Editing from
detail opens the edit form dialog over the agent detail drawer
(one-dialog rule, §3.6) and returns to a refreshed
agent detail drawer on save. Agent detail drawer shell and
agent-detail connection are Frontend #1; Frontend #2 connects
the agent detail drawer only inside its own sections; UI/UX owns text
and acceptance; QA verifies.

Dialog over the agent detail drawer scoring (manager verdict
2026-12-29): confirmation and bounded-form dialogs over the
agent detail drawer are scored in the separate submatrix in
the modal re-audit (#260 §5.1), denominator **8**, tally
**0 pass / 6 partial / 2 fail of 8**, never summed with the
modal 40 or the #122 acceptance denominator 5. Escape closes
only the top dialog, focus returns to the trigger inside the
agent detail drawer, and the agent detail drawer stays open
with the agents-list context preserved. The related dialog
families may not pass until all eight checks pass on merged
Frontend #1 implementation and QA evidence; the `entConfirm`
P0 closes only with the merged fix plus QA evidence
(screenshots 0/109, no sign-off).

| Section | Dialogs under this standard |
|---|---|
| dashboard | confirm (tier 1–2) for destructive card actions; rename/limit forms (520px); update review (xwide, Cancel focused) |
| agents | add wizard 640px 3 steps + result; edit form; delete tier 2–3 typed confirm; inline-end agent detail drawer (D5 as amended by DD1); update dialogs on the shared shell |
| topologies | create/edit wizard 640px; member/weight dialogs (520px, wizard-only weight edit per D7); delete tier 3 with dependency list |
| tunnels | create/edit form (520px); delete confirm naming the tunnel; detail summary dialog; no private `tuModal` shell |
| cores | picker (xwide); install/uninstall confirm (uninstall non-ctunnel only, tier 2, per D11); artifact/checker detail |
| benchmark | run confirm with scope stated; result detail dialog; no dialog for measured/unmeasured states — those are table states (PR #120) |

## 6. RTL, language, and accessibility summary

- Logical properties throughout: close at inline end,
  footer at inline end, wizard steps and progress follow
  reading order, step indicator mirrors. Physical
  `flex-end`/`float:inline-end` leftovers
  (`enterprise.css:75`, `meshtabs.js:530`) are restated
  logically during migration so FA RTL and EN LTR are the
  same code path.
- Titles, consequence text, and button verbs come from
  i18n keys in both languages (PR #77); object names,
  codes, IPs, and tokens render `dir="ltr"` inside
  `<bdi>` so a Latin name in a Persian sentence cannot
  reorder the consequence text. Typed-confirmation input
  is `dir="ltr"` with the expected name shown beside it.
- Accessibility acceptance is the PR #106 dialog
  checklist applied per dialog: name + description
  announced, trap verified by keyboard, Escape and
  backdrop per §3.4, initial focus per §3.3, focus return
  to invoker, background inert, 44px coarse-pointer
  targets (close already complies,
  `enterprise.css:83`), reduced-motion substitution for
  the pop animation (PR #113), and no information carried
  by the danger colour alone — the verb and consequence
  text carry it.

## 7. Migration, owners, and real-test needs

Order (each step screenshot-verified per PR #71/#74
before the next; Frontend #1 owns the shell and helper,
Frontend #2 adopts inside section flows, UI/UX accepts):

1. Shell hardening (Frontend #1): single open/close pair
   owning trap/Escape/backdrop/initial-focus/return/inert,
   three named widths, logical footer, the §3.6 semantic
   `--z-*`/`--sh-*`/`--overlay-*` tokens in `tokens.css`;
   delete dead `.modal` CSS. No visual change intended.
2. Danger confirm (Frontend #1): `alertdialog`, Cancel
   focus, identity/consequence/tier API; migrate the 46
   `entConfirm` call sites onto it mechanically.
3. Agents proving case: add wizard, edit, update and
   delete onto `.ent-modal` (Frontend #2 adoption);
   agent detail drawer shell and agent-detail connection onto
   the DD1 inline-end agent detail drawer (Frontend #1);
   delete `.mtb-modal` CSS injection
   (`meshtabs.js:525-529`) when the last user leaves.
4. Tunnels and topologies (Frontend #2): retire `tuModal`
   as a shell (its flows keep their content), topology
   wizard to 640px, unnamed dialog (`topology.js:1032`)
   named.
5. Cores, benchmark, dashboard (Frontend #2): picker to
   xwide, remaining `u-maxw-*` dialog utilities retired,
   grep-zero acceptance for `mtb-modal`, `.modal-scrim`,
   and direct `hidden` toggling of overlays.

Real-test needs, explicit and not claimed here: keyboard-
only completion of wizard, delete gate, and discard flow;
screen-reader announcement of name/description and of
`alertdialog` in FA and EN (NVDA/JAWS/VoiceOver); focus
return after row deletion and list re-render; backdrop
behaviour with dirty forms on touch; 375px footer wrap
and internal scroll with the on-screen keyboard open;
200% zoom reflow; forced-colors rendering of overlay and
danger button; reduced-motion substitution feel. QA owns
these; this document claims source-measured structure
only.

## Acceptance

- Grep: `mtb-modal` = 0, `.modal-scrim` = 0, native
  `confirm(` = 0, every `aria-modal` dialog has
  `aria-labelledby`, destructive confirms are
  `alertdialog` with `aria-describedby`.
- One open/close pair; no overlay toggled by direct
  `hidden` manipulation outside it; Escape, backdrop,
  initial focus, and focus return behave per §3.3–§3.4 in
  every dialog, verified per section.
- Exactly three dialog widths (520/640/760px at 94vw);
  wizard is 640px, 3 steps + result, everywhere.
- Danger: Cancel focused on open, verb on the button,
  tier gate per §3.7, typed confirmation where required.
- FA RTL and EN LTR pass the same checklist with logical
  properties only; screenshot pack (PR #71) covers
  confirm, wizard step, detail, and delete at
  1440/1024/768/375 in both themes and languages.
