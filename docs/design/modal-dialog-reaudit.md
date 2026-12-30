# Quantum Panel — Modal and Dialog Re-audit (Phase 2)

Status: re-audit only; nothing here is implemented by this
document. Quantum UI Lead — UI/UX re-measured the merged
code on upstream `dev` `f5db149` against the modal and
dialog standard ([`modal-dialog-standard.md`](./modal-dialog-standard.md),
PR #122). Evidence is a scripted scan of the eight
`internal/panel/` files at that head; no panel was run.
Open PRs were treated as pending and given no credit —
including #207 (`feat/entconfirm-focus`), which targets
the P0 below but is not merged code. Real screenshots
remain **0/109** and there is no visual sign-off.
Naming is explicit throughout: the mobile navigation
surface is always the **nav drawer** and the DD1 agent
surface is always the **agent detail drawer**; the bare
word is not used where it could mean either surface.

## 1. What changed since #122 — almost nothing

The three-system picture from #122 §1 still ships:

- **`.ent-modal` majority.** 20 declared overlays in
  `index.html` (first `index.html:3525`), each with
  `.ent-modal-h` and `.ent-modal-f` (×20 each), plus four
  dynamically built overlays: cores picker (`app.js:13069`),
  ctunnel detail (`app.js:13504`), artifact store
  (`app.js:13835`) and topology member wizard
  (`topology.js:1031`). 21 of the 30 `aria-modal="true"`
  occurrences are in `index.html` (the command palette,
  `index.html:3517`, is not a modal).
- **`.mtb-modal` private system intact.** CSS still
  injected from `meshtabs.js:525-529`; 7 overlays created
  by assignment (`meshtabs.js:1830`, `:2424`, `:3319`,
  `:3412`, `:3502`, `:3549`, `:3634`): generic tunnel
  dialog, add-agent wizard, three agent-update variants,
  agent edit, agent delete — exactly the flows PR #60
  ordered migrated. `mtb-modal` occurs 23 times in
  `meshtabs.js` and 3 times in `enterprise.css`
  (`enterprise.css:3100`, `:3141-3142`).
- **Dead `.modal` CSS intact.** `.modal-scrim`, `.modal`,
  `.modal h3`, `.modal .mfoot` still exist only in
  `quantum-mesh.css:195-205`, used by no markup or script.
- Still no native `<dialog>`, no `showModal()`, and
  `role="alertdialog"` occurs **0** times, including on
  every destructive confirm. Native `confirm(` occurs
  only in a comment (`app.js:249`); that part of #122
  acceptance stays met.

## 2. Widths — seven-plus, contract three

Contract (#122 §3.2): exactly 520/640/760px at 94vw via
base / `.ent-modal-wide` / `.ent-modal-xwide`. Measured:

- Base `.ent-modal` is `min(94vw, 520px)` with
  `max-height: calc(100dvh - 2 * var(--sp-4))`
  (`enterprise.css:63-68`); `.ent-modal-wide` is
  `min(94vw, 640px)` (`enterprise.css:69`) and still has
  exactly **one** occurrence — its own definition. No
  dialog uses it. `.ent-modal-xwide` occurs **0** times.
- One-offs unchanged: 600px (`.mx-help-modal`,
  `enterprise.css:100`), 620px (`.topo-wiz-modal`,
  `enterprise.css:1409`, used by three topology dialogs
  `index.html:3720`, `:3736`, `:3751`; cores picker
  `enterprise.css:2055`), 720px max-width
  (`.ag-detail-modal`, `enterprise.css:1610`), 760px
  (`.sw-modal`, `enterprise.css:815` — the xwide width
  under a private name), restated 520px (`.lm-modal`,
  `enterprise.css:1175`), `u-maxw-520` (×2) and
  `u-maxw-540` (×6) utilities in `index.html`
  (definitions `index.html:1276-1277`).
- `.mtb-modal` is `min(520px, 92vw)`, `max-height:86vh`
  (`meshtabs.js:529`), widened to 600px by `:has()`
  (`meshtabs.js:639`) and to `min(640px,92vw)` for the
  agent wizard and edit/update dialogs
  (`enterprise.css:3100`, `:3140`). Dead `.modal` is
  `max-width:520px`, `max-height:85vh`
  (`quantum-mesh.css:199-203`).
- So 92vw vs 94vw, `86vh`/`85vh`/`100dvh` heights, and a
  620px topology wizard against the 640px wizard contract
  all remain. Stacking is likewise uncontracted:
  `.ent-modal-ov` z-index 120 (`enterprise.css:59`) vs
  `.mtb-modal-ov` z-index 200 (`meshtabs.js:525`).

## 3. Focus, trap, Escape, return

- The shared helper is still sound: `trapModal`
  (`app.js:162-180`) captures the opener, closes on
  Escape, wraps Tab both ways, pulls escaped focus back
  and restores focus on release; `modalShow`/`modalHide`
  (`app.js:182-191`) wire it idempotently.
- Wiring is still caller-dependent. `modalShow(` has 19
  call sites (`app.js` 15, `topology.js` 3, `meshtabs.js` 1) against 20 declared plus 4 dynamic
  overlays; `trapModal(` is called directly at
  `app.js:184`, `:258`, `:5603`, `:9492`. Two dynamic
  overlays bypass the helper entirely: cores picker sets
  `ov.hidden = false` (`app.js:13084`) and topology
  member wizard sets `ov.hidden = false`
  (`topology.js:1043`) — no trap, no Escape, no return.
- `.mtb-modal` agent flows still have no trap. Only
  `tuModal` (`meshtabs.js:1829-1851`) implements its own
  Escape/Tab/return — a second implementation — and one
  update dialog reuses `modalShow` (`meshtabs.js:3490`,
  focus to channel select `:3491`). The add-agent wizard
  (`meshtabs.js:2424`), other update variants (`:3319`,
  `:3502`), edit (`:3549`) and delete (`:3634`) install
  no keydown handler: Escape is dead, Tab walks behind
  the overlay, closing drops focus to `<body>`.
- **P0 unchanged: `entConfirm` focuses the danger button
  on open** (`app.js:260`, `$('entModalYes').focus()`),
  so Enter/Space immediately after opening confirms the
  destructive action. #122 §3.3/§3.7 requires Cancel
  focused. Open PR #207 targets this; until it merges,
  merged code still fails. Owner: Frontend #1.
- Initial focus elsewhere is still folklore: first field
  (`app.js:282`, `meshtabs.js:2585`), Cancel for update
  review (`app.js:5276`, `:5317` area), dialog container
  (`meshtabs.js:1849`), or nowhere explicit (cores
  picker, ctunnel detail, artifact, member wizard).
- Background is never made `inert`: the only `inert`
  attribute is the deprecated legacy block
  (`index.html:1810`). `aria-modal="true"` promises a
  boundary the DOM does not enforce.

## 4. Closing, footer, danger, naming

- Backdrop click closes in 13 places (`e.target === ov`:
  `app.js` ×5, `meshtabs.js` ×7, `topology.js` ×1) with
  no distinction between read-only detail and a
  half-filled form or wizard; no dialog asks before
  discarding dirty input.
- Close (×) is consistent (`.ent-x` ×20 declared,
  `.mtb-x` in mesh tabs, 32px fine / 44px coarse,
  `enterprise.css:76-83`) but the glyph is a raw `×`, and
  7 declared close buttons lack `data-i18n-aria`
  (e.g. `index.html:3552`, `:3771`, `:3860`); only 13
  carry `data-i18n-aria="aria_close"`.
- Footer is physical `justify-content: flex-end` in both
  systems (`enterprise.css:74`, `meshtabs.js:536`);
  button order in markup is secondary-then-primary
  (`index.html:3529`), correct but unstated.
- Danger still has two dialects. `entConfirm`
  (`app.js:252-272`, 47 occurrences incl. definition:
  `app.js` 42, `meshtabs.js` 2, `topology.js` 3) names
  the verb on the danger button but focuses it (§3),
  uses `role="dialog"` not `alertdialog`, body is one
  plain paragraph (`index.html:3528`) with no object
  identity, dependency list, typed gate or pending
  state. The agent delete dialog (`meshtabs.js:3634`)
  does identity + status + type-the-name gate with
  Delete disabled until match (`meshtabs.js:3668`)
  but lives in `.mtb-modal` with no trap or Escape.
- Naming: declared dialogs use `aria-labelledby`
  (e.g. `index.html:3526`); `.mtb-modal` mostly duplicates
  the title in `aria-label` (e.g. `meshtabs.js:3351`,
  `:3550`, `:3635`), which can drift from visible text
  and translation. Three dynamic dialogs have no dialog
  name at all: cores picker (`app.js:13070`) and ctunnel
  detail (`app.js:13506`) have no `role="dialog"`/
  `aria-modal`, and topology member wizard
  (`topology.js:1032`) has both but no name. No dialog
  uses `aria-describedby` for body/consequence text
  (6 occurrences in the scan, none on a dialog).

## 5. Matrix — 5 dialog families × 8 checks = 40

Checks: sole shell · width contract · name/description ·
initial focus · trap/Escape/return · closing/dirty ·
footer/danger/pending · RTL/i18n/responsive.

| Family | Shell | Width | Name | Focus | Trap | Closing | Footer | RTL | Row |
|---|---|---|---|---|---|---|---|---|---|
| Declared `.ent-modal` (20) | pass | partial | partial | partial | partial | partial | partial | partial | 1/7/0 |
| Dynamic `.ent-modal` (4) | partial | partial | fail | fail | partial | partial | partial | partial | 0/6/2 |
| `tuModal` generic | fail | partial | partial | pass | pass | partial | partial | partial | 2/5/1 |
| `.mtb-modal` agent flows (6) | fail | partial | partial | partial | fail | fail | partial | partial | 0/5/3 |
| `entConfirm` | pass | pass | fail | fail | pass | pass | partial | partial | 4/2/2 |

**Total denominator 40: 7 pass / 25 partial / 8 fail.**
The two `entConfirm` fails are the P0 danger focus and
the missing `alertdialog` + `aria-describedby`; the
agent-flow fails are the private shell, absent trap and
absent Escape/return on the highest-blast-radius flows.

### 5.1 Dialog over the agent detail drawer — separate submatrix

Manager verdict (2026-12-29): a confirmation or bounded-form
dialog opened over the agent detail drawer is scored in this
separate submatrix, denominator **8**, tally **0 pass /
6 partial / 2 fail of 8**. It is **never summed with the
main 40 or with the #122 acceptance denominator 5**, and no
combined total is announced. All eight main checks are truly
applicable to this stacked surface, so none is excluded and
none is scored merely to fill the matrix:

| Check | Verdict | Merged-evidence basis |
|---|---|---|
| C1 sole shell and layering | partial | `.ent-modal` and the `--z-dialog` 120 over `--z-drawer` 110 contract exist as text (#802 §3.6, #305 §3.1), but the agent detail drawer and the stacked dialog are not merged implementation |
| C2 width contract | partial | 520/640/760px widths are defined, but dialog width over the 560px agent detail drawer at 375/768px is unimplemented and unshot |
| C3 name and description | fail | `entConfirm` has no `alertdialog` or `aria-describedby`; bounded-form naming is uneven, so the top layer is not reliably announced over the agent detail drawer |
| C4 initial focus | fail | P0: `entConfirm` focuses the danger button (`app.js:260`); Cancel must receive focus, and the P0 closes only with the merged fix plus QA evidence |
| C5 trap, Escape and return | partial | `trapModal` traps and returns focus generically, but Escape closing **only the top dialog** and focus returning to the exact trigger **inside the agent detail drawer** are not merged or QA-verified |
| C6 closing, dirty state and context | partial | Dirty/discard rules exist as text, but the agent detail drawer staying open underneath with its values, scroll and the agents-list context preserved is not merged or QA-verified |
| C7 footer, danger and pending | partial | Verb-on-button and tier text exist, but danger focus is the P0 above and pending/`aria-busy` behaviour over the agent detail drawer is unverified |
| C8 RTL, i18n and responsive | partial | Logical-property and copy rules exist, but FA/EN, RTL mirroring and the stacked form at 375px have no merged implementation or screenshot evidence (0/109) |

No check passes without merged Frontend #1 implementation,
QA verification of Escape-top-only, focus return to the
trigger inside the agent detail drawer, and preservation of
the open agent detail drawer plus agents-list context, and
the real defined agent detail drawer screenshot. The related
dialog families — `entConfirm` and the `.mtb-modal` agent
flows that migrate onto the bounded dialog — may not be
reported pass until all eight checks pass on that evidence.

## 6. #122 acceptance re-scored — denominator 5

| #122 acceptance item | Verdict |
|---|---|
| Grep-zero `mtb-modal` / `.modal-scrim`, native `confirm(` = 0, every dialog `aria-labelledby`, destructive = `alertdialog` + `aria-describedby` | open (only native-confirm part met) |
| One open/close pair, no direct `hidden` toggling, Escape/backdrop/focus/return per §3.3–3.4 everywhere | open |
| Exactly three widths 520/640/760 at 94vw; wizard 640 everywhere | open |
| Danger: Cancel focused, verb on button, tier gate, typed confirmation where required | partial (verb + one typed gate only) |
| FA RTL / EN LTR same checklist, logical properties, screenshot pack coverage | open (0/109 shots) |

**0 closed / 1 partial / 4 open of 5.** No acceptance
item closed since #122 merged; this is a standards-to-
code gap, not a standards gap.

## 7. Fix queue

| ID | Fix | Owner |
|---|---|---|
| MQ1 | **P0:** `entConfirm` initial focus danger → Cancel (`app.js:260`); closes only with the merged fix plus QA evidence, never on an open PR | Frontend #1 |
| MQ2 | One open/close pair owning trap/Escape/backdrop/initial-focus/return/`inert`, including Escape closing only the top dialog over the agent detail drawer and focus returning to its trigger inside the agent detail drawer; ban direct `hidden` toggling (`app.js:13084`, `topology.js:1043`) | Frontend #1 |
| MQ3 | Three named widths only; use `.ent-modal-wide`, add `.ent-modal-xwide`, retire 600/620/720/`u-maxw-*` dialog widths; topology wizard 620→640 | Frontend #1 |
| MQ4 | `alertdialog` + `aria-describedby` + identity/consequence/tier API for danger; migrate `entConfirm` call sites | Frontend #1 |
| MQ5 | Name every dialog via `aria-labelledby`; fix cores picker, ctunnel detail, member wizard; describedby for consequence text | Frontend #1/#2 |
| MQ6 | Migrate agent wizard/edit/update/delete onto `.ent-modal` as confirmation/bounded-form dialogs over the agent detail drawer, preserving the open agent detail drawer and agents-list context; delete `.mtb-modal` injection (`meshtabs.js:525-529`) | Frontend #1 agent detail drawer connection; Frontend #2 own sections |
| MQ7 | Retire `tuModal` as a shell (keep flow content); dirty-input discard guard per §3.4 | Frontend #2 |
| MQ8 | Delete dead `.modal` CSS (`quantum-mesh.css:195-205`); z-index token (120 vs 200) | Frontend #1 |
| MQ9 | Logical footer/close properties; icon-set close glyph; `data-i18n-aria` on all 7 missing close buttons | Frontend #2 |

## 8. QA plan — real tests, none claimed here

QA verifies only: keyboard-only completion of wizard,
delete gate and discard flow; screen-reader announcement
of name/description and `alertdialog` in FA and EN
(NVDA/JAWS/VoiceOver); Enter-immediately-after-open must
not confirm (MQ1 regression); Escape over the agent detail drawer
closes only the top dialog, focus returns to the trigger
inside the agent detail drawer, and the agent detail drawer
plus agents-list context stay intact; focus return after row
deletion and list re-render; backdrop behaviour with
dirty forms on touch; 375px footer wrap and internal
scroll with on-screen keyboard; 200% zoom reflow;
forced-colors overlay/danger rendering; reduced-motion
substitution. Screenshot pack covers confirm, wizard
step, detail and delete at 1440/1024/768/375 in both
themes and languages — currently **0/109**, no sign-off.

## Acceptance for this re-audit

- Matrix denominator 40 (7/25/8), dialog over the agent detail drawer submatrix denominator 8 (0/6/2, §5.1, never summed
  with 40 or 5) and #122 acceptance denominator 5 (0/1/4)
  recomputed by script from the tables above; every `file:line` citation inside the
  live file ranges at `f5db149`.
- Dependency: none hard; independent docs. Preferably
  merged before Frontend modal migration so MQ1/MQ2 are
  in scope from the start. Open PR #207, if merged,
  closes MQ1 only — MQ2–MQ9 and both denominators must
  be re-measured, not assumed.
