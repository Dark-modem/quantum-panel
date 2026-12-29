# Quantum Panel — Accessibility Re-audit (Phase 2)

Status: re-audit only, no implementation, conformance or visual
sign-off claim. Author: Quantum UI Lead — UI/UX. Evidence was read
from merged `dev` `f662e58` (recount, manager verdict 2026-12-29)
by scripted scan of the same eight UI
files as the accessibility standard (#106): `index.html`, `app.js`,
`meshtabs.js`, `topology.js`, `tokens.css`, `base.css`,
`enterprise.css`, `quantum-mesh.css` under `internal/panel/`. Open
PRs were treated as pending and given no credit, including #207
and #821 (P0 fixes) and #826 (drawer shell styles). Screenshots
remain 0/109 (94 shootable / 15 blocked / 0 taken); no screen
reader, keyboard-only, zoom, forced-colors or device test is
claimed. WCAG 2.2 AA stays the target yardstick from #106 §1, not a
claim about the current build.

## 1. Counts against #106

| Measure | #106 | Now | Evidence |
|---|---:|---:|---|
| skip link | 0 | 0 | no skip-to-content match in eight files |
| `focus-visible` rules | 51 | 45 | 34 `enterprise.css`, 4 `base.css`, 3 each `index.html`/`quantum-mesh.css`, 1 `meshtabs.js` |
| `outline:none` | graph nodes/edges | 2 | `enterprise.css:608`, `enterprise.css:624` |
| `<th>` / `scope=` | 145 / 7 | 130 / 7 | headers: 60 `app.js`, 52 `meshtabs.js`, 17 `index.html`, 1 `topology.js`; all 7 `scope="col"` in `index.html`, `scope="row"` 0 |
| `index.html` inputs with `id` / no `label[for]` | 143 / 39 | 143 / 39 | 140 `label[for]` in `index.html`; 12 inputs carry `aria-label`; 85 `placeholder` in `index.html` |
| `aria-invalid` / `aria-describedby` | 0 set / 4 | 5 / 6 refs | sets only inside `setFieldError` (`app.js:126-131`), which still has 0 call sites |
| `aria-busy` | 1 | 10 refs (3 CSS selectors, 7 HTML/JS) | dashboard grid `index.html:1585`, toggled `app.js:2468`; button path still shadowed, §2 |
| `aria-live` / `role="status"` / `role="alert"` | 21 / 20 / 17 | 21 / 33 / 18 | announcement surface grew; once-per-event behaviour is untested |
| `aria-label` / `aria-hidden` | 212 / 301 | 233 / 299 | only 1 `focusable="false"` in all sources (`topology.js`) |
| `aria-expanded` / `aria-current` | 8 / — | 13 / 1 | the single `aria-current` is the wizard step in `topology.js`; no pager or nav item carries it |
| `<h1>` / `<h2>` | 2 / 5 | 2 / 5 (2 static + 3 JS-built) | `index.html:1469`, `index.html:1536`; section titles are still styled divs |
| `forced-colors` | 0 | 0 | no match in eight files |
| `title="` attribute | 113 (word count, see §4) | 98 | 43 `app.js`, 32 `meshtabs.js`, 14 `index.html`, 9 `topology.js`; `\btitle\s*=` word count is 116 because it also matches JS assignments, so 98 is the attribute count |
| positive `tabindex` | 0 | 0 | 21 `tabindex="0"`, 18 `tabindex="-1"`, none positive |
| `prefers-reduced-motion` | 25 | 25 | blanket guard `base.css:107-114` intact |
| checkbox/radio size | 18×18 | 18×18 | `tokens.css:21` |

Real movement since #106 is narrow: live/status/alert references
and `aria-expanded` grew, dashboard `aria-busy` is wired, and graph
focus gained a stroke replacement (§2). The structural gaps —
skip link, table scope, label association, error wiring, headings,
forced-colors, title-only names — are numerically unchanged.

## 2. What improved, what still blocks

- Focus ring: one global `:focus-visible` 2px `var(--ent-focus)`
  ring (`base.css:92-98`) remains the standard. Graph nodes/edges
  still set `outline:none` (`enterprise.css:608`,
  `enterprise.css:624`) but now pair it with a `:focus-visible`
  stroke change (`enterprise.css:612`, `enterprise.css:633`):
  visible, yet colour-only at the same 1.5px stroke, so A11Y-2 is
  partial, not closed. Search inputs still change only border
  colour on `:focus` (`enterprise.css:1978`,
  `enterprise.css:2582`); the global ring is not removed there, so
  A11Y-3 is partial pending a rendered check.
- P0 unchanged: `entConfirm` focuses the danger button on open
  (`app.js:260`, `$('entModalYes').focus()`), so Enter immediately
  confirms a destructive action. Focus must land on Cancel
  (#122). #207 may fix this; it is pending and earns no credit
  here. Trap/Escape/return exist (`app.js:162` `trapModal`), and
  21 static dialogs carry `role="dialog"` + `aria-modal`, but no
  dialog carries `aria-describedby`.
- P0 unchanged: `setBtnLoading` is defined twice (`app.js:117`
  with the `aria-busy` path, `app.js:1542` without); the second
  definition wins, so button pending is visual-only (A11Y-9).
  Dashboard grid `aria-busy` (`index.html:1585`) is the exception,
  not the pattern.
- Error wiring is still dead code: `setFieldError`
  (`app.js:122-131`) is the only place `aria-invalid` is set and
  it has zero call sites; clearing it also removes
  `aria-describedby` wholesale, endangering hint text (A11Y-8).
  `aria-required` occurs 0 times.
- Targets below the 32px floor remain in section chrome:
  topology inline/kebab 28×28 (`enterprise.css:1301`,
  `enterprise.css:1327`), topology actions 30px
  (`enterprise.css:1296`), chips 26px/22px
  (`enterprise.css:1654`, `enterprise.css:1737`), range
  `min-height:24px` (`enterprise.css:660`), filter clear 28×28
  (`enterprise.css:2852`), checkbox/radio 18×18 (`tokens.css:21`)
  with no guaranteed enlarged label target (A11Y-4/A11Y-5).
- Contrast: token text pairs keep the #106/#184 baseline, but the
  recorded exceptions stand — dark `--sc` (`tokens.css:234`) and
  light `--orange` (`tokens.css:271`) as text fall below 4.5:1 on
  deep surfaces, and some accent presets fail on `--s2`. Colour is
  still the only signal in places the status-badge re-audit lists;
  no new contrast table was computed in this pass, so §3 of #106
  is scored partial everywhere.
- Language/RTL: `lang`/`dir` are set and switched
  (`app.js:1322-1323`) and `<bdi>` use is broad (107 refs), but
  English-only `aria-label` in FA mode, 200% zoom reflow and
  forced-colors rendering remain unverified (A11Y-11).

## 3. Matrix — six sections × eight checks

Checks: X1 contrast/non-colour signal, X2 focus/keyboard,
X3 names/roles/structure, X4 forms/errors, X5 live/pending
announcement, X6 target size, X7 chart/graph text equivalent,
X8 language/zoom/preferences.

| Section | X1 | X2 | X3 | X4 | X5 | X6 | X7 | X8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | partial | partial | partial | partial | partial | partial | fail | partial |
| agents | partial | partial | partial | fail | partial | partial | partial | partial |
| topologies | partial | partial | partial | partial | partial | fail | partial | partial |
| tunnels | partial | partial | partial | fail | partial | partial | partial | partial |
| cores | partial | partial | partial | partial | partial | partial | partial | partial |
| benchmark | partial | partial | partial | partial | partial | fail | partial | partial |

Denominator 48: **0 pass / 43 partial / 5 fail**. No check passes
outright: every section still carries at least one unclosed
#106 gap, and no AT, zoom or device evidence exists to promote a
partial. Fails are the dashboard chart without a text equivalent,
dead error wiring in the two form-heaviest sections (agents,
tunnels), and sub-32px targets dominating topologies and
benchmark. This is a code-evidence score, not a conformance
verdict.

## 4. A11Y-1…13 recount — one base, one criterion (manager verdict 2026-12-29)

Two tallies for this denominator were in circulation — merged
`keyboard-focus-audit.md` §3 (evidence base `97f84ab`) at
1 closed / 6 partial / 6 open, and this re-audit (evidence base
`54fc6d1`) at 1 / 3 / 9 — with different meanings of "partial".
Neither tally governs by claim. Every item below was recounted
item by item on the single base merged `dev` `f662e58`, scripted
scan of the same eight UI files, under one evidence criterion:

- **closed**: the #106 acceptance line is met in merged code by
  scripted source evidence, and no rendered/AT evidence is owed
  for that item's own acceptance.
- **partial**: merged code contains a working mechanism that
  satisfies a named subset of the acceptance line; the remainder
  is named. A pre-existing subset already counted in the #106
  baseline, with no change since, is not partial.
- **open**: no working mechanism satisfies any subset, or the
  mechanism is dead/unwired, or the state is unchanged from the
  #106 baseline.

| # | State | Source on `f662e58` (explicit) |
|---|---|---|
| A11Y-1 skip link | open | 0 skip-link matches in eight files; `<main>` exists to target |
| A11Y-2 graph focus | partial | `outline:none` `enterprise.css:608,624`; `:focus-visible` stroke replacement `enterprise.css:612,633` (colour-only, same 1.5px) |
| A11Y-3 search focus | partial | `.eng-search`/`.ctun-search input:focus` change border colour only (`enterprise.css:1978,2582`) and remove no outline; global `:focus-visible` ring `base.css:92-98` still applies to inputs — rendered check owed, so not closed |
| A11Y-4 targets <32px | open | listed controls unchanged below floor: 28×28 `enterprise.css:1301,1327`, 30px `:1296`, chips 26/22px `:1654,1737`, range 24px `:660` |
| A11Y-5 checkbox 18×18 | open | `tokens.css:21`, no enlarged label target |
| A11Y-6 table scope | open | 130 `<th>` (60 `app.js`, 52 `meshtabs.js`, 17 `index.html`, 1 `topology.js`), 7 `scope="col"` all `index.html`, `scope="row"` 0 |
| A11Y-7 label association | open | 39 of 143 `index.html` inputs with `id` have no `label[for]` (140 `label[for]`, 12 inputs carry `aria-label`) |
| A11Y-8 error wiring | open | `setFieldError` defined `app.js:122`, exactly 1 occurrence = 0 call sites; `aria-invalid` 5 refs (2 `app.js` inside the dead helper, 3 CSS), `aria-describedby` 6, `aria-required` 0 — dead code satisfies no subset |
| A11Y-9 pending `aria-busy` | partial | dashboard grid wired (`index.html:1585`, toggled `app.js:2468`); button path shadowed `app.js:117` vs `app.js:1542`; 10 refs total incl. 3 CSS selectors, none on the pending-button path |
| A11Y-10 headings | open | 2 `<h1>`, 5 `<h2>` (2 static + 3 JS-built) for six sections; section titles still styled divs — unchanged from baseline |
| A11Y-11 forced-colors | open | 0 matches in eight files |
| A11Y-12 `title=` names | open | 98 `title="` attributes (43 `app.js`, 32 `meshtabs.js`, 14 `index.html`, 9 `topology.js`); the 116 word count also matches JS assignments and is not the attribute count; title-only names remain, no sweep since baseline |
| A11Y-13 positive tabindex | closed | 0 positive; 21 `tabindex="0"`, 18 `tabindex="-1"`; regression guard holds |

Recount tally, denominator 13: **1 closed / 3 partial / 9 open**.
This is a derived tally under the criterion above, not a claim:
the five items where the two earlier tallies disagreed resolve as
A11Y-3 partial (working global ring, rendered check owed — the
keyboard audit scored the border-colour rule alone) and A11Y-4,
A11Y-8, A11Y-10, A11Y-12 open (unchanged baseline subset or dead
code, which the keyboard audit scored partial). The keyboard
48-cell matrix (11/32/5, checks C1–C8) and this 48-cell matrix
(0/43/5, checks X1–X8) measure different criteria on the same
denominator size; they are never summed or directly compared.
No item closes on this recount alone where rendered/AT evidence
is owed; both P0s stay open until merged Frontend #1 execution
plus QA evidence (open #207/#821 earn no credit).

### 4.1 Agent detail drawer accessibility submatrix (manager verdict 2026-12-29)

The agent detail drawer (DD1) surface is in none of the 48 cells
above, so it is scored in a separate submatrix with only the
truly applicable checks from §3: X1, X2, X3, X4, X5, X6, X8.
X7 chart/graph text equivalent is excluded with reason: drawer
chart/sparkline already has its own submatrix (#256 §2.7,
denominator 7) and scoring it here would double-count.
Denominator **7**, tally **0 pass / 4 partial / 3 fail of 7**,
**never summed with the main 48 or with A11Y-13**, and no
combined total is announced. The drawer is not implemented on
merged `dev` (open #826 shell styles earn no credit); partial
means a reusable merged mechanism exists, fail means the
surface-specific behaviour is absent.

| Check | State | Evidence / remainder |
|---|---|---|
| X1 contrast/non-colour signal | partial | token pairs keep the #106 baseline; recorded `--sc`/`--orange` exceptions stand; drawer status must pair colour with text (badge submatrix #264 §3.1) |
| X2 focus/keyboard | partial | `trapModal` primitive (`app.js:162`) and global ring exist; not wired to an agent detail drawer, no focus entry/return to agent row, and the `entConfirm` P0 (`app.js:260`) sits on dialogs over it |
| X3 names/roles/structure | fail | no drawer element, role, accessible name/description, heading or landmark structure on merged `dev`; A11Y-10 headings thin |
| X4 forms/errors | fail | `setFieldError` dead (A11Y-8), `setBtnLoading` shadowed P0 (A11Y-9); bounded-form dialog over the drawer inherits both |
| X5 live/pending announcement | partial | live regions exist (21 `aria-live`, 33 `role="status"`, 18 `role="alert"`); drawer status change is not announced and SC9 copy is 0/69 wired |
| X6 target size | partial | 32px floor is the standard; sub-32px controls remain (A11Y-4/5) and drawer close/action targets are unmeasured |
| X8 language/zoom/preferences | fail | `forced-colors` 0 (A11Y-11), 200% zoom/reflow unverified; `lang`/`dir` switch and 107 `<bdi>` refs exist but FA/EN drawer names are unproven (`tuNoVitals` still missing) |

The Agents row may not pass until all seven checks pass with
merged Frontend #1 implementation, QA verification with real AT
evidence (NVDA/JAWS and VoiceOver, FA and EN — §6), and the real
defined agent detail drawer screenshot (0/109, no sign-off).
Fixes ride the existing queue AQ1–AQ10; no new queue denominator
is created.

## 5. Fix queue

| ID | Fix | Owner |
|---|---|---|
| AQ1 | P0: `entConfirm` initial focus danger → Cancel; verify trap/Escape/return per dialog family | Frontend #1 |
| AQ2 | P0: delete `setBtnLoading` shadow so the `aria-busy` implementation is the only one | Frontend #1 |
| AQ3 | Skip link first in DOM, FA/EN, targets `<main>`; one `<h1>` per section, real heading outline | Frontend #1 shell, #2 sections |
| AQ4 | Graph/search focus: equal-or-stronger `:focus-visible` replacement, not colour-only stroke/border | Frontend #1 shared, #2 topologies |
| AQ5 | 32px target floor sweep (28/30/26/24px list §2); checkbox/radio label hit area ≥32px | Frontend #1 shared, #2 sections |
| AQ6 | `scope="col"`/`scope="row"` on all 130 headers incl. JS-built tables; stacked mode keeps AT association | Frontend #1 table, #2 adoption |
| AQ7 | Label association for the 39 inputs; `title=` never the only name; `focusable="false"` on decorative svg | Frontend #2, #1 pattern |
| AQ8 | Wire `setFieldError` (preserve hint `aria-describedby`), `aria-invalid`, required in text, alert summary | Frontend #1 pattern, #2 forms |
| AQ9 | Chart/graph text equivalents (dashboard first); `aria-current` on nav/pager; dialog `aria-describedby` | Frontend #1/#2 |
| AQ10 | `forced-colors` block with system colours; contrast exceptions `--sc`/`--orange`/presets recomputed in PR | Frontend #1, UI/UX acceptance |

## 6. QA plan — real AT testing still required

QA verifies only, UI/UX reviews results: NVDA/JAWS and VoiceOver
passes over all six sections in FA and EN (names, headings,
tables, live regions announcing exactly once, dialog
trap/return, tablist/menu patterns); keyboard-only task
completion per section spec incl. graph pan/zoom/select and
wizard flows; focus visibility shots on accent fills, graph and
stacked cards in both themes; 200% zoom / 320px reflow and
text-spacing overrides; Windows High Contrast forced-colors
rendering per section; touch target measurement at 375 on
device. Until those run with recorded results, screenshots stay
0/109, there is no visual sign-off and no AA conformance claim.

Related: [accessibility standard](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[form and validation standard](form-validation-standard.md),
[table standard](table-standard.md).
