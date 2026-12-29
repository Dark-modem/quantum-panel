# Quantum Panel — Component Inventory and Contract Re-audit

Status: re-audit only; no implementation, device, assistive-technology,
screenshot or visual sign-off claim. Real screenshots remain **0/109**
(94 shootable / 15 blocked / 0 taken; the blocked set includes the
defined agent-detail drawer shot
`agents-agent-detail-drawer-1440-dark-fa.png`).

Owner: Quantum UI Lead — UI/UX. Frontend #1 owns the shared design
system and components; Frontend #2 adopts them in section skeletons;
QA verifies only.

Measured by scripted scan of the merged `dev` tree (`2fa1edc`) against
[component-inventory.md](./component-inventory.md) (PR #107, measured on
`f44a535`). Open pull requests are pending and received no credit; only
merged code counts. Counts are occurrences in `index.html`, `app.js`,
`meshtabs.js`, `topology.js`, `base.css`, `tokens.css`,
`enterprise.css`, `quantum-mesh.css` and `design-system.html`, including
JS templates, so they are dialect evidence, not rendered-instance counts.

## 1. Verdict

None of the ten components is closed. The inventory denominator is
**10**: by manager verdict (2026-12-29) the agent-detail drawer
(DD1) is an independent tenth component, not a Modal subset,
because its shell, focus behaviour, layout and responsive form are
separate from a dialog. The earlier nine-component matrix and its
tally of 72 are **superseded** by §2 below. Every retired dialect named
in #107 §1 still ships, the canonical shell class for the filter bar
still does not exist in code, and two P0 behaviour defects inside
components remain: `entConfirm` initial focus and the shadowed
`setBtnLoading`. Token definitions and canonical families exist and are
used more than at #107, so most cells are partial rather than fail; the
acceptance gates in #107 (zero retired dialects) fail for all ten.

| Component | #107 canonical | Live dialect evidence |
|---|---|---|
| Button | `quantum-btn` | `quantum-btn` 815, `.btn` class 394, `u-btn-30` 89, `u-btn-28` 2 |
| Table | `ent-tbl` | 23 `<table>`, `ent-tbl` 97, `tblwrap` 30, 620px min-width 2 |
| Card | one shell | `ent-card` 32, `tunnel-card` 154, `dcard` 40 |
| Modal | `ent-modal` | `ent-modal` 136, `mtb-modal` 26, `.modal-scrim` 1 |
| Form field | `quantum-input` + one wrapper | 210 inputs, 1 `<form>`, `quantum-input` 241 |
| Filter bar | filter bar (§7) | `ent-filter-bar` 0, `mtb-cdd` 87 |
| Status badge | `badge` | `badge` 358, `pill` 97, `topo-state-pill` 13, `u-pill-*` 8 |
| Pager | one pager | `pager` 33 across three dialects, pager `aria-current` 0 |
| Overflow + states | one menu, one state block | `topo-menu` 21, `usermenu` 6, `ent-empty` 74 |
| Agent-detail drawer | inline-end drawer (DD1) | no drawer component in merged `dev`; detail is page drill-in plus `mtb-modal` overlays, and the only drawer is the mobile navigation drawer; spec #305, alignment #802 and Frontend #1 shell styles #826 are open and received no credit |

## 2. Matrix — 10 components × 8 checks = 80

Checks: C1 single dialect (retired dialects zero); C2 canonical
definition is token-based; C3 required states present; C4 semantics and
accessible name; C5 keyboard and focus behaviour; C6 RTL and i18n;
C7 responsive and touch target; C8 #107 acceptance gate passes.

| Component | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Button | fail | partial | partial | partial | partial | partial | fail | fail |
| Table | fail | partial | partial | fail | partial | partial | fail | fail |
| Card | fail | partial | partial | partial | partial | partial | partial | fail |
| Modal | fail | partial | partial | partial | fail | partial | partial | fail |
| Form field | fail | partial | fail | fail | partial | partial | partial | fail |
| Filter bar | fail | fail | partial | fail | fail | partial | partial | fail |
| Status badge | fail | partial | partial | partial | partial | partial | partial | fail |
| Pager | fail | partial | partial | fail | partial | partial | partial | fail |
| Overflow + states | fail | partial | partial | partial | partial | partial | partial | fail |
| Agent-detail drawer | fail | partial | fail | fail | fail | partial | partial | fail |

**Tally: 0 pass / 47 partial / 33 fail of 80.** C1 and C8 fail for all
ten components; no component passes any check outright because each
retains at least one retired dialect or an unverified state. The
drawer row scores 0 pass / 3 partial / 5 fail: no pass is given
without a merged implementation and the real drawer screenshot, and
neither exists (screenshots 0/109).

Overlap with Modal is explicit, not hidden double counting: the
drawer and Modal rows share underlying evidence at C2 (`.ent-modal`
tokens, with no drawer, `--z-*` or shadow token family yet), C4
(dialog semantics and accessible name), C5 (focus trap, Escape,
focus return, and the P0 `entConfirm` danger focus), C6 (inline-end
RTL mirroring) and C8 (the screenshot gate). They are scored as two
rows only because the components are independent; the tally of 80 is
a matrix denominator, not a count of unique work items, and shared
evidence must not be summed as separate fixes. C3 likewise overlaps
the shared state block in the Overflow + states row.

## 3. Evidence by component

### 3.1 Button
Canonical family is token-based (`tokens.css:287`, intents at
`tokens.css:304-340`), but the second family remains (`base.css:37`,
`base.css:55`, `base.css:70`, `base.css:81`) and sub-floor heights
remain (`base.css:179` 30px, `base.css:180` 28px; 89 `u-btn-30` uses),
against the 36px/32px contract. Pending is broken at the source:
`setBtnLoading` is defined at `app.js:117` and again at `app.js:1542`,
so the `aria-busy` path never runs. 616 `<button>` occurrences.

### 3.2 Table
`ent-tbl-wrap` exists (`enterprise.css:20`) with a focus ring
(`enterprise.css:44`) and the stacked form exists
(`enterprise.css:482-487`), but `tblwrap` still ships
(`quantum-mesh.css:373-385`), benchmark still forces 620px
(`enterprise.css:480`), tunnels legacy still forces 620px with nowrap
(`quantum-mesh.css:281-283`), agents columns are hidden at small widths
(`quantum-mesh.css:287-289`), and only 7 of 157 `<th>` carry
`scope="col"`. No column sorting exists in any of the six sections
in the current phase (manager sorting verdict, 2026-12-29): fixed
order only, no `data-sort`/`aria-sort` requirement, `i-sort` unused;
a future review needs real-need evidence and a fresh verdict.

### 3.3 Card
At least the #107 shells remain: `ent-card` 32, `tunnel-card` 154,
`dcard` 40, plus section cards. No single shell class with named
variants exists, so padding, radius and title rules still vary by
section; selectable-card semantics are per-flow, not contractual.

### 3.4 Modal
Three systems still ship: `ent-modal` 136, `mtb-modal` 26 (defined
inline with hex fallbacks, `meshtabs.js:525-529`, 600px variant
`meshtabs.js:639`), `.modal-scrim` 1. `role="dialog"` 33 and
`aria-modal` 31 show the canonical behaviour is partly adopted, but
`alertdialog` is 0 and **P0:** `entConfirm` (`app.js:252`) still places
initial focus on the danger button, so Enter confirms a destructive
action; focus must start on Cancel. Owner Frontend #1.

### 3.5 Form field
`quantum-input`/`quantum-select` are canonical (`tokens.css:346`, 241
uses), but there is still exactly 1 `<form>` for 210 inputs, 56 selects
and 26 textareas, so Enter-to-submit and native validation remain
inconsistent. `setFieldError` (`app.js:122`) has no call site beyond its
definition and `aria-invalid` appears only 5 times, so the error
association contract is unwired.

### 3.6 Filter bar
The contract shell does not exist: `ent-filter-bar` occurs 0 times.
Custom dropdowns dominate (`mtb-cdd` 87, template at
`meshtabs.js:1227-1235`) without complete listbox semantics; `listbox`
appears 7 times in total. Clear-all remains rare (`mtb-fclear` 5).
D1 (no bulk) and the sorting ban (no sorting in any of the six
sections in the current phase, fixed order, `i-sort` unused) remain
respected and must not be regressed by the migration.

### 3.7 Status badge
`badge` is canonical (`base.css:18`) but the parallel `pill` family
remains (`quantum-mesh.css:114-122`), with `topo-state-pill` 13 and
category tones `u-pill-sky`/`u-pill-violet` (`base.css:186-187`)
bypassing the five-tone set. Static-versus-interactive meaning is still
blurred where chips render status. Copy follows SC9: one copy
registry only, the 69 `state.*` keys are the state-copy source, and
the 15 badge label keys live in the same registry under a separate
`badge.*` namespace, never in `state.*` and never as a parallel or
synonym system (recorded in #808/#817, open, no credit).

### 3.8 Pager
Three dialects remain (`mtb-pager`, `topo-pager` at
`enterprise.css:1932-1933` with 34px buttons, `ctun-pager`). The only
`aria-current` in the scanned files is a wizard step
(`topology.js:1979`), so no pager marks the current page
programmatically, against #107 §9.

### 3.9 Overflow menu and shared states
One true menu exists (`topo-menu`, `enterprise.css:1326-1341`, trigger
and `role="menu"` popover at `topology.js:1482`); `usermenu`
(`quantum-mesh.css:336-350`) still has no menu roles, and `role="menu"`
appears once. Shared states are adopted (`ent-empty` 74,
`enterprise.css:145`; `ent-skel` 19; `ent-spinner` 23) but hand-rolled
section states remain, so the one-state-block gate fails.

### 3.10 Agent-detail drawer (tenth component, DD1)
No agent-detail drawer exists in merged `dev`: agent detail is a
page drill-in that moves no focus, plus `mtb-modal` detail overlays,
and the only drawer shipped is the mobile navigation drawer, which
has no `role="dialog"`/`aria-modal` and no focus trap (it does
restore focus and close on Escape, which is the partial evidence
behind C6/C7 together with the logical inline-end convention).
`.ent-modal` tokens and `trapModal` exist to reuse, but there is no
drawer, `--z-*` or shadow token family, so C2 is partial only.
States inside the drawer (loading, error, empty, partial), dialog
semantics, trap/Escape/focus return to the agent row, inline-end
placement in FA and EN, and the ≤640px full-width form are defined
only in open #305/#802; Frontend #1 shell styles in open #826 are
likewise unmerged. None of that is implementation evidence: C1, C3,
C4, C5 and C8 fail, and no cell may pass until the Frontend #1
shell and agent connection merge, QA verifies keyboard and
screen-reader behaviour, and the defined drawer shot
`agents-agent-detail-drawer-1440-dark-fa.png` is really taken
(screenshots 0/109, 15 blocked including that shot). Owner:
Frontend #1 (shell and agent connection), Frontend #2 drawer
connection only in its own sections, UI/UX text and acceptance, QA
verifies only.

## 4. Migration order re-score (#107 §11, denominator 8)

| Step | State |
|---|---|
| 1 badge and state block | partial — adopted, dialects remain |
| 2 modal shell and form field | open — three modals, one form |
| 3 table shell with stack | partial — shell exists, legacy remains |
| 4 button family cleanup | open — `.btn` and 28/30px remain |
| 5 filter bar and pager | open — no shell class, three pagers |
| 6 overflow menu and row actions | partial — one menu, user menu unroled |
| 7 card shell | open — multiple shells remain |
| 8 agent-detail drawer | open — tenth component, no merged shell or agent connection |

**0 closed / 3 partial / 5 open of 8** (the earlier denominator of 7
is superseded by the tenth component). No step may be declared done
without its #107 acceptance gate plus screenshot evidence; screenshots
are 0/109, so visual acceptance is outstanding for every step.

## 5. Fix queue

| ID | Item | Owner |
|---|---|---|
| CC1 | P0: `entConfirm` initial focus to Cancel | Frontend #1 |
| CC2 | P0: remove `setBtnLoading` shadow so `aria-busy` runs | Frontend #1 |
| CC3 | Delete `.btn` family and 28/30px utilities; 36/32px only | Frontend #1, #2 adoption |
| CC4 | Retire `tblwrap`/section tables, 620px rules, hidden columns; `scope="col"` everywhere | Frontend #1, #2 |
| CC5 | One card shell with named variants | Frontend #1, #2 |
| CC6 | Retire `mtb-modal` and `.modal`; widths 520/640/760 only | Frontend #1, #2 |
| CC7 | Real `<form>` per flow; wire `setFieldError`, `aria-invalid`, describedby | Frontend #1, #2 |
| CC8 | Create the filter-bar shell; listbox or native select; clear-all everywhere | Frontend #1, #2 |
| CC9 | Retire `pill`/`*-pill`/`u-pill-*`; five tones only | Frontend #1, #2 |
| CC10 | One pager with `aria-current="page"`; one menu incl. user menu; one state block | Frontend #1, #2 |
| CC11 | Agent-detail drawer shell + agent connection (inline-end, trap/Escape/return to agent row, ≤640px full width); define or bound drawer/z/shadow tokens, no new literals | Frontend #1; Frontend #2 own sections only |

Order follows #107 §11. Each item closes only when its grep gate is
zero, keyboard behaviour is verified by QA on a real device and
assistive technology, and the affected screenshot subset is taken;
until then it stays partial or open in this matrix.

## 6. QA plan

QA verifies, per component: grep gates (retired dialect names zero),
keyboard-only operation (focus visible, trap/Escape/return for modal
and menu, arrow keys in menu and dropdown), screen-reader name/role/
state for badge, pager current page and form errors, 375px stacking
with no hidden data and no page horizontal scroll, FA-RTL and EN-LTR
in light and dark, and the 109-shot pack subset for the six sections,
including the blocked drawer shot
`agents-agent-detail-drawer-1440-dark-fa.png`, which passes only
with the merged Frontend #1 implementation and QA verification.
No result is claimed here; this document is the contract baseline for
that verification.
