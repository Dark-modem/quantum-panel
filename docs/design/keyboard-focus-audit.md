# Six-section keyboard and focus audit (phase 2)

Owner: Quantum UI Lead — UI/UX. Evidence base: live `dev`
`97f84ab` (2026-12-28), panel code only. Open PRs #176, #177, #184,
#188, #190, #193 and #196 are pending and earn no credit here.
Companion: [`accessibility-standard.md`](./accessibility-standard.md)
(#106, A11Y-1…13), [`modal-dialog-standard.md`](./modal-dialog-standard.md)
(#122), [`navigation-shell-standard.md`](./navigation-shell-standard.md)
(#132). This is a code audit: no keyboard-only, screen-reader, device
or forced-colors test was run, no WCAG compliance is claimed, real
screenshots remain 0/108 and there is no visual sign-off.

## 1. What already works (keep, regression-guard)

- Global `:focus-visible` ring, 2px outline with offset, inputs at 1px
  offset (`base.css:92`, `base.css:96`); 30 further `:focus-visible`
  rules in `enterprise.css`.
- No positive `tabindex` anywhere (0 matches); `tabindex="0"` ×18 and
  `tabindex="-1"` ×18 across sources — A11Y-13 guard holds.
- Shell tablist roving tabindex with Arrow keys (RTL-aware), Home and
  End (`app.js:505`, `app.js:514`).
- `.ent-modal` helper: Escape closes, Tab traps, focus returns to the
  opener (`app.js:162`, `app.js:165`, `app.js:178`); the injected
  `.mtb-modal` has its own Escape + trap (`meshtabs.js:1841`,
  `meshtabs.js:1843`) — two implementations, one contract owed (#122).
- Topology graph nodes/edges are keyboard-focusable with names:
  `role="button" tabindex="0" aria-label` (`topology.js:751`,
  `topology.js:860`), with a `:focus-visible` stroke replacement
  (`enterprise.css:612`, `enterprise.css:633`).
- Live regions exist: `aria-live` ×21, `role="status"` ×32,
  `role="alert"` ×18 across sources; dashboard grid carries
  `aria-busy` (`index.html:1585`, cleared `app.js:2468`).
- Table scroll wrappers are focusable labelled regions in the injected
  tabs (`meshtabs.js:1413`, `meshtabs.js:2810`).

## 2. Critical and major findings

1. **Danger confirm focuses the danger button.** `entConfirm` calls
   `$('entModalYes').focus()` (`app.js:260`; definition `app.js:252`), so Enter/Space immediately after opening confirms a
   destructive action. #122 requires initial focus on Cancel for all
   three danger tiers. Owner: Frontend #1. Priority: P0.
2. **No skip link** (A11Y-1): 0 skip-link matches; one `<main>`
   (`index.html:1582`) exists to target. Keyboard users tab through
   sidebar + topbar on every section switch. Owner: Frontend #1.
3. **`setBtnLoading` is still shadowed** (`app.js:117` vs
   `app.js:1542`); the first definition's `aria-busy` path
   (`app.js:119`) never runs, so button pending is visual-only
   (A11Y-9). Owner: Frontend #1.
4. **`setFieldError` has no call site** (definition `app.js:122`,
   sets `aria-invalid` at `app.js:129`, zero callers); error wiring
   remains CSS-only in practice (A11Y-8). `aria-describedby` ×6 total.
   Owner: Frontend #1 pattern, Frontend #2 adoption.
5. **Table headers unscoped** (A11Y-6): 130 `<th>` across sources,
   only 7 `scope="col"`, all in `index.html`; JS-built tables
   (`app.js` 60, `meshtabs.js` 52) have none.
6. **Labels incomplete** (A11Y-7): of 143 inputs with `id` in
   `index.html`, 39 have no matching `label[for]`; `placeholder=` ×130
   must never be the only name.
7. **Search focus is colour-only** (A11Y-3):
   `.eng-search input:focus` and `.ctun-search input:focus` change
   border colour only (`enterprise.css:1978`, `enterprise.css:2582`).
8. **Graph outline removed** (A11Y-2): `.cl-n`/`.cl-e` set
   `outline:none` (`enterprise.css:608`, `enterprise.css:624`); the
   stroke replacement exists but is thinner than the 2px ring and
   untested at 200% zoom.
9. **Sub-32px targets** (A11Y-4/5): topology inline/kebab 28×28
   (`enterprise.css:1301`, `enterprise.css:1327`), action buttons 30px
   (`enterprise.css:1296`), chips 26px/22px (`enterprise.css:1654`,
   `enterprise.css:1737`), checkbox/radio 18×18 (`tokens.css:21`).
10. **Headings thin** (A11Y-10): 2 `<h1>` (`index.html:1469`,
    `index.html:1536`) and 5 `<h2>` total for six sections; heading
    navigation finds almost nothing.
11. **No forced-colors support** (A11Y-11): 0 matches; state carried
    by border/shadow vanishes in Windows High Contrast.
12. **`title=` as name** (A11Y-12): 98 uses; title is not an
    accessible name on touch/keyboard. `aria-label` ×224 is the
    healthy counterweight.
13. **Chart text alternative missing**: dashboard chart is canvas
    with labelled range group (`index.html:1652`) but no data table /
    text summary equivalent; fleet ring and latency SVG do carry
    `role="img"` names (`index.html:1915`, `index.html:3314`).
14. **Disabled discoverability**: `aria-disabled` ×1 in HTML vs
    `disabled` ×317 references; disabled controls leave the tab order
    with no focusable reason text in most sections (tunnels/cores
    disabled-reason contract, #89/#93).

## 3. A11Y-1…13 re-score (denominator 13)

| ID | Verdict | Evidence on live dev |
|---|---|---|
| A11Y-1 skip link | open | 0 matches; `<main>` `index.html:1582` |
| A11Y-2 graph focus | partial | outline removed `enterprise.css:608`; stroke replacement `enterprise.css:612` |
| A11Y-3 search focus | open | colour-only `enterprise.css:1978`, `enterprise.css:2582` |
| A11Y-4 targets | partial | 28px `enterprise.css:1301`, 30px `enterprise.css:1296`, chips 22–26px |
| A11Y-5 checkbox | open | 18×18 `tokens.css:21` |
| A11Y-6 table scope | open | 130 `<th>`, 7 `scope="col"` |
| A11Y-7 labels | open | 39/143 inputs without `label[for]` |
| A11Y-8 error wiring | partial | `setFieldError` defined `app.js:122`, no call site |
| A11Y-9 pending | partial | dashboard `aria-busy` `index.html:1585`; button path shadowed `app.js:1542` |
| A11Y-10 headings | partial | 2 `<h1>`, 5 `<h2>` |
| A11Y-11 forced-colors | open | 0 matches |
| A11Y-12 title names | partial | `title=` ×98, `aria-label` ×224 |
| A11Y-13 tabindex guard | closed | 0 positive tabindex |

Tally: **1 closed / 6 partial / 6 open of 13**. No A11Y item closed
since #106 except the A11Y-13 guard, which was already passing.

## 4. Per-section matrix (6 sections × 8 checks = 48)

Checks: C1 tab order/no positive tabindex · C2 focus-visible ·
C3 modal/menu trap, Escape, focus return · C4 names and labels ·
C5 table scope / headings · C6 live regions and pending ·
C7 target size ≥32px · C8 graph/chart/row keyboard alternative.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | pass | pass | partial | partial | partial | partial | partial | partial |
| agents | pass | pass | partial | partial | fail | partial | partial | partial |
| topologies | pass | partial | partial | partial | partial | partial | fail | partial |
| tunnels | pass | pass | partial | partial | fail | partial | partial | partial |
| cores | pass | pass | partial | partial | partial | partial | fail | partial |
| benchmark | pass | pass | partial | partial | partial | partial | partial | fail |

Tally: **11 pass / 32 partial / 5 fail of 48**. C3 is partial
everywhere because of finding 1 (danger focus) and the dual modal
implementation; C1 passes everywhere on the A11Y-13 guard.

## 5. Fix queue (owners, order)

1. Frontend #1: entConfirm initial focus → Cancel (P0, finding 1);
   delete shadowed `setBtnLoading` (finding 3).
2. Frontend #1: skip link to `<main>`; search `:focus-visible` ring;
   forced-colors block; heading/landmark pass with shell (#132).
3. Frontend #1: shared field/error pattern wiring `setFieldError`;
   table shell with `scope` (#120); target-size tokens ≥32px.
4. Frontend #2: section adoption — labels (39), table scope in
   agents/tunnels, disabled-reason text, title→aria-label sweep.
5. Frontend #2: topologies graph focus ring parity + 28px actions;
   cores checkbox hit area; benchmark chart text alternative +
   range segment ≥32px.
6. QA: real keyboard-only walk of all six sections FA RTL + EN LTR,
   screen-reader pass (NVDA/VoiceOver), 200% zoom/reflow,
   forced-colors check; UI/UX acceptance only on that evidence plus
   the 108-shot matrix (today 0/108, no sign-off).

## 6. Acceptance

Pass = QA evidence exists (keyboard walk recording/notes, AT notes,
grep counts), never this audit alone. Denominators: A11Y 13,
matrix 48, screenshots 108. Re-audit after Frontend #1 steps 1–3
land; expected first closures: A11Y-1, A11Y-3, A11Y-9.
