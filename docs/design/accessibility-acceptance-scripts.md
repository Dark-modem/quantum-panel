# Accessibility acceptance test scripts — six sections (phase 2)

Owner: Quantum UI Lead — UI/UX. Evidence base: live `dev`
`f662e58` rechecked 2026-12-28 (design docs unchanged since
`4c782e9`), merged panel code only; open PRs are
pending and earn no credit. Companions:
[`accessibility-standard.md`](./accessibility-standard.md) (#106,
A11Y-1…13), [`keyboard-focus-audit.md`](./keyboard-focus-audit.md)
(#198, 11 pass / 32 partial / 5 fail of 48),
[`screenshot-run-preparation.md`](./screenshot-run-preparation.md)
(#193). This document is the executable script pack QA runs on a
real build. **No script here has been executed**: no keyboard-only,
screen-reader, forced-colors, zoom or device run is claimed, real
screenshots remain **0/109**, there is no WCAG compliance claim and
no visual sign-off. A script result exists only when its evidence
record (§7) is filled from a run.

## 1. Denominator and run matrix

One acceptance pass = **48 script runs**: 6 sections
(`dashboard`, `agents`, `topologies`, `tunnels`, `cores`,
`benchmark`) × 8 scripts (S1–S8, §3). Each run is executed in FA
(RTL) and EN, which doubles observations to 96 but does not change
the denominator: a run passes only if both languages pass. Theme:
dark is the default run; light is repeated for S5/S7 only.
Viewports: 1440 for S1–S4, 375 for the S6 reflow leg. A section
may be called accepted only at 8/8 with both P0 gates (§2) closed;
the phase gate is 48/48 plus the 109-shot pack. Partial credit is
recorded per step, never rounded up to a pass.

## 2. Entry gates (run first, block everything)

| Gate | Check | Pass evidence |
|---|---|---|
| G1 P0 | Open any `entConfirm` danger dialog by keyboard; initial focus is **Cancel**, Enter does nothing destructive. Today `app.js:260` focuses the danger button — expected **fail** until Frontend #1 fixes it | Focus screenshot + step log |
| G2 P0 | Trigger a loading button; `aria-busy="true"` is set and cleared. Today `setBtnLoading` is shadowed (`app.js:117` vs `app.js:1542`) and `aria-busy` is dead — expected **fail** | DOM snapshot before/during/after |
| G3 | Build identity recorded: commit, browser + version, OS, AT + version, language, theme, viewport, seed/fixture id | Evidence record header complete |
| G4 | Seed data present per section (no empty-by-accident runs); empty/error states are forced separately in S4 | Fixture id + row counts |

If G1 or G2 fails, S1/S2/S4 still run for evidence but no section
can pass; the failure is filed once against the P0, not 48 times.

## 3. The eight scripts (exact steps, every section)

Each script lists: setup → steps → pass criteria. "Section" means
the named section's list/detail surface; section-specific targets
are in §4.

### S1 — Keyboard order and operability
1. Reload, press Tab from the address bar. First stop is the skip
   link (A11Y-1); activating it lands focus on `<main>`.
2. Tab through shell → toolbar → table/list → row actions → pager.
   Order matches visual order (mirrored in RTL); no stop is
   invisible, no positive `tabindex`, focus ring always visible
   (`:focus-visible`, `base.css:92`).
3. Operate every control with Enter/Space; menus and tabs with
   Arrow/Home/End; Escape closes the topmost layer only.
4. Shift+Tab back to the start; no trap outside a modal.
Pass: every action reachable and operable keyboard-only, zero
focus loss to `<body>`, zero keyboard-only dead ends.

### S2 — Dialog and drawer focus contract
1. Open the section's primary create/edit dialog from a row action.
   Focus lands on the dialog title or first field, never on a
   danger button; background is inert.
2. Tab cycles inside only; Shift+Tab wraps; Escape closes and
   focus returns to the exact invoking control.
3. Open a danger confirmation: focus on Cancel (G1); type-to-confirm
   tier focuses the input; confirming with keyboard announces the
   result (S4) and focus lands on the updated row or list heading.
4. Repeat on mobile width: drawer behaves as a modal dialog.
5. Agents only: open agent detail — it opens in the inline-end
   detail drawer (D5 as amended by the DD1 verdict, 2026-12-28;
   verdict already given, not pending). Focus lands on the drawer
   heading or first control, Tab order is logical, Escape closes
   the drawer and focus returns to the invoking row control. A
   separate detail page or dialog-only detail is a fail; dialog
   remains only for confirmation/limited forms. DD1 is a decision,
   not an implementation claim: drawer shell and agent-detail
   connection are Frontend #1, Frontend #2 connects drawers only
   in its own sections.
Pass: one `.ent-modal` contract for confirmation/limited forms
(#122) plus the DD1 drawer contract for agent detail; the injected
`.mtb-modal` dialect (`meshtabs.js:1841`) is a fail until removed.

### S3 — Screen-reader names, roles, structure
Run with one desktop SR (NVDA/JAWS + Chrome or VoiceOver + Safari;
record which). 1. Landmarks list: banner, nav (labelled), main —
exactly one main. 2. Headings outline matches the visual hierarchy,
one h1. 3. Every button/link/input announces a unique, meaningful
name (row actions include the row identity, never bare "Edit" ×N);
icon-only controls are named, `title=` alone is a fail. 4. Tables:
caption or labelled region, `scope="col"` headers announced per
cell, sort state announced where sorting exists (D4: agents never
sort). 5. Status badges announce text, not colour; charts/graphs
announce name + summary with a data-table alternative.
Pass: a blind operator can identify every control and value
without guessing; zero unnamed interactives in the SR element list.

### S4 — Live regions, states and copy (SC9)
1. Trigger loading: region carries `aria-busy`, skeleton is
   `aria-hidden`, completion announces once via `role="status"`.
2. Force empty, filtered-empty, error and partial states (fixture
   or network block): each announces its #77 `state.*` text,
   error offers a working Retry of the exact failed loader, no raw
   backend text is read, no fake zero is announced as data.
3. Submit an invalid form: error summary receives focus, each
   field error is wired with `aria-describedby` + `aria-invalid`,
   correcting a field clears its error announcement.
4. Toasts: success/info announce politely, errors assertively and
   persist until dismissed; nothing auto-dismisses an error.
Pass: exactly one announcement per event (no double-fire from the
two toast systems), all state text from the single SC9 copy system
(62 approved `state.*` keys of #77 are the sole source, plus
`tuNoVitals` with the #200 text; the 29 dead keys are removed only
after proof and tests). Today 0/62 keys are wired — expected fail.

### S5 — Forced colors (Windows High Contrast)
1. Enable forced-colors emulation (or real WHCM); reload section.
2. Every control boundary, focus indicator, selected/current state,
   badge, chart series and graph edge remains distinguishable by
   system colours (`CanvasText`, `Highlight`, `ButtonText`…) or
   shape/text — never by author colour alone.
3. Disabled vs enabled, ok/warn/err, and chart series are separable
   in grayscale screenshot.
Pass: no information lost. Today `forced-colors` occurs **0 times**
in the panel CSS/JS scanned — expected fail in all six sections
until Frontend #1 adds the layer.

### S6 — Zoom and reflow
1. 200% browser zoom at 1440: no clipped controls, no two-axis
   scroll for reading, dialogs fit with internal scroll only.
2. 400% zoom / 320px width (WCAG reflow): single column, tables
   stack or scroll inside a labelled region, **no data column is
   hidden** (responsive standard), sticky header/identity column
   does not cover content.
3. Text spacing override (line-height 1.5, letter-spacing 0.12em,
   word-spacing 0.16em, paragraph 2em): no overlap or truncation
   of essential text; ellipsised names expose the full value.
Pass: all content and actions available at every step; the legacy
620px min-width tables (benchmark, legacy tunnels) are a fail.

### S7 — Motion, contrast and target size
1. `prefers-reduced-motion: reduce`: no non-essential animation,
   no auto-playing movement, skeleton shimmer stops; state changes
   remain perceivable without motion.
2. Spot-check text pairs in both themes and every accent preset
   with a contrast tool: ≥4.5:1 text, ≥3:1 large text/UI graphics;
   the known light `--orange` 4.49:1 case is recorded, not waived.
3. Measure targets: ≥32px fine pointer, ≥44px coarse pointer
   (`--ctl-touch: 44px`); 28px row actions are a fail.
Pass: all three legs; measurements recorded with tool + values.

### S8 — Touch and pointer independence
1. On a touch viewport (375, coarse pointer): every hover-revealed
   action is reachable by tap; chart/graph inspection works by
   tap-to-inspect with a pinned, announced tooltip.
2. No action is gesture-only; drawer and dialogs open/close by
   button; swipe (if ever added) has a button equivalent and RTL
   direction is proven.
3. 200% zoom touch targets remain ≥44px and non-overlapping;
   safe-area insets respected on fixed chrome.
Pass: full task completion touch-only. No real-device claim is made
until QA records device + OS in the evidence record.

## 4. Section-specific targets

| Section | Must-open surfaces during S1–S8 |
|---|---|
| dashboard | KPI cards, traffic chart + table alternative, activity list, onboarding card dismiss/return |
| agents | List + pager, add-agent wizard (3 steps + result), agent detail in the inline-end drawer (D5 as amended by DD1 — page drill-in or dialog-only detail today is a recorded fail until Frontend #1 connects the drawer), delete type-to-confirm |
| topologies | Graph canvas keyboard path (nodes/edges focusable, named), list fallback, weight edit wizard-only (D7) |
| tunnels | 9-column table (sole `#tab-mtun` view), recommender chip + Apply (no auto-decide), stale marker with timestamp (D3) |
| cores | ctunnel pinned first, install picker multi-select counts, uninstall danger tier (D11, ctunnel excluded) |
| benchmark | Four-state result (never fake zero/rank), stacked layout ≤640px, run/stop with partial preserved |

## 5. Readiness matrix (code audit, not execution)

Scored from merged code on `dev` `f662e58` only: ✓ ready to pass,
~ partial (script will find defects), ✗ blocked/failing by
construction. This predicts runs; it is not a result.

| Section | S1 keys | S2 dialog | S3 SR | S4 live/SC9 | S5 forced | S6 zoom | S7 motion/contrast | S8 touch |
|---|---|---|---|---|---|---|---|---|
| dashboard | ~ | ~ | ~ | ✗ | ✗ | ~ | ~ | ~ |
| agents | ~ | ✗ | ~ | ✗ | ✗ | ✗ | ~ | ~ |
| topologies | ~ | ~ | ~ | ✗ | ✗ | ~ | ~ | ~ |
| tunnels | ~ | ~ | ~ | ✗ | ✗ | ~ | ~ | ~ |
| cores | ~ | ~ | ~ | ✗ | ✗ | ~ | ~ | ~ |
| benchmark | ~ | ~ | ~ | ✗ | ✗ | ✗ | ~ | ~ |

Tally: **0 ✓ / 33 ~ / 15 ✗ of 48**. S4 fails everywhere (0/69 SC9
keys wired, two toast systems), S5 fails everywhere (zero
`forced-colors`), S2 fails in agents (`.mtb-modal` + D5/DD1 drill-in, drawer not yet connected),
S6 fails where columns hide or 620px tables ship. No section is
ready to pass a full script today; that is the honest baseline QA
executes against.

A11Y-1…13 recount (manager verdict 2026-12-29): recounted item by
item on the single base merged `dev` `f662e58` under one evidence
criterion in the accessibility re-audit (#270 §4) — closed only
where acceptance is met in merged code with no rendered/AT
evidence owed, partial only for a working mechanism satisfying a
named subset, open for dead/unwired or unchanged-baseline states.
Derived tally **1 closed / 3 partial / 9 open of 13**; neither
earlier tally (keyboard audit 1/6/6, re-audit 1/3/9) governs by
claim. Agent detail drawer accessibility is scored in the
separate submatrix in #270 §4.1, denominator **7** (X1, X2, X3,
X4, X5, X6, X8; X7 excluded because drawer chart/sparkline has
its own submatrix #256 §2.7), tally **0 pass / 4 partial / 3 fail
of 7**, **never summed with this 48 or with A11Y-13**. Agents may
not pass until all seven checks pass with merged Frontend #1
implementation and real AT evidence from these scripts (S2/S3/S4
run against the drawer surface in FA and EN) plus the real
defined agent detail drawer screenshot (0/109, no sign-off).
Both P0 entry gates G1/G2 stay open until merged execution plus
QA evidence; open #207/#821 earn no credit.

## 6. Fix queue

| ID | Item | Owner |
|---|---|---|
| AX1 | Close both P0s (G1 danger focus, G2 `aria-busy`) before any pass is recorded | Frontend #1 |
| AX2 | Skip link + landmark/heading sweep (S1/S3) | Frontend #1, #2 adoption |
| AX3 | Single `.ent-modal` contract for confirmation/limited forms; remove `.mtb-modal`; connect agent-detail inline-end drawer per DD1 verdict (already given 2026-12-28) | Frontend #1 (drawer shell + agent connection), Frontend #2 own sections only, UI/UX text/acceptance, QA verify |
| AX4 | Wire 69 SC9 `state.*` keys + `tuNoVitals`; one toast/live system (S4) | Frontend #1/#2, UI/UX text |
| AX5 | `forced-colors` layer with system colours (S5) | Frontend #1 |
| AX6 | Reflow: remove 620px tables and column hiding (S6) | Frontend #2 |
| AX7 | Target-size floor 32/44px; light `--orange` contrast (S7) | Frontend #1, UI/UX tokens |
| AX8 | Tap-to-inspect + hover independence (S8) | Frontend #1/#2 |
| AX9 | Execute 48 runs × FA/EN on a seeded build; file evidence records | QA |
| AX10 | Re-run after fixes; only 48/48 + 109/109 screenshots unlock sign-off | QA, UI/UX acceptance |

## 7. Evidence record (one per run, mandatory)

`script, section, language, theme, viewport, build commit,
browser/version, OS, AT/version (S3/S4), fixture id, tester, date
(Tehran), step results (pass/fail per numbered step), defects
filed, screenshots attached (ids from the 109 pack), verdict`.
A run without this record did not happen. Defects link the exact
step; re-runs append, never overwrite. QA owns execution and
records; Frontend #1/#2 own fixes; Backend owns seed/fixture data
and any timestamp/threshold evidence (D3/D12 — none invented here);
UI/UX owns this script pack, text and final acceptance. Quality
first, speed second; no gate in this document may be weakened to
declare a pass.
