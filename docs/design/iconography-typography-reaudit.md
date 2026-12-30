# Iconography, typography and spacing re-audit — six sections

Quantum UI Lead — UI/UX. Re-measurement of merged code on `dev`
`adb2739` against [iconography-standard.md](iconography-standard.md)
(#97) and [typography-spacing-standard.md](typography-spacing-standard.md)
(#102), both written at `f44a535`. Open PRs are pending and receive no
credit; only merged `dev` code is counted. This document changes no code.

Scope scanned by script: `tokens.css`, `base.css`, `enterprise.css`,
`quantum-mesh.css`, `fonts.css`, `index.html`, `app.js`, `meshtabs.js`,
`topology.js`, `tunnel_overview.js`, `matrix_edit.js` under
`internal/panel/`. Counts are reproducible greps, not visual inspection.
Real screenshots remain **0/109**; no visual sign-off, device, or
assistive-technology claim is made.

## 1. Verdict

Token adoption improved materially since #97/#102 — `var(--fs-*)` in
`enterprise.css` rose 120 → 244 and `var(--sp-*)` references across the
stylesheets rose 34 → 310 — but no acceptance gate of either standard
passes yet. The sprite is unchanged (13 symbols, 9 `<use>`), duplicated
icon path data is unchanged (49 duplicated `d=` values), half-pixel and
sub-12px type are unchanged in CSS (45 and 7), and off-grid spacing grew
in absolute terms as `enterprise.css` absorbed dashboard CSS. The defect
remains adoption, not definition: the token layer in `tokens.css:33-73`
already matches #102 §2–§3 exactly.

## 2. Iconography — measured delta vs #97

| Measure | #97 at `f44a535` | Now at `adb2739` | Reading |
|---|---|---|---|
| Sprite symbols `#i-*` | 13 | 13 (`index.html:1434-1446`) | migration step 1 not started |
| `<use>` references | 9 | 9 (index 2, app.js 6, meshtabs 1) | unchanged |
| Duplicated icon `d=` values | 49 | 49 (242 values, 151 unique, 91 extra copies) | unchanged; §2 target is 0 |
| `ICO_*` constants | 16 | 10 in `app.js` + 2 `ST_ICO_*` (`app.js:100-101`) | meshtabs set retired, app.js set intact |
| `<svg>` tags in scanned sources | 337 (wider scope) | 328 (index 105, meshtabs 116, app.js 70, topology 35, tunnel_overview 1) | scope differs; do not read as progress |
| `viewBox="0 0 24 24"` | 289 | 297 | grid is the norm, not the rule |
| Text glyphs as icons | `✓` ×19, `✗` ×4, `⚠` ×3, `☰` ×1 | `✓` ×11, `✗` ×4, `⚠` ×1, `☰` ×1, `×` ×33 | fewer, still defects per #97 §2/§8 |

Evidence that has not moved:

- The four split concepts of #97 §1.2 still exist in both sets: bolt
  (`i-bolt` vs `ICO_BOLT`, `app.js:3499`), globe (`i-globe` vs
  `ICO_GLOBE`, `app.js:1640`), trash (`i-trash` vs `ICO_TRASH`,
  `app.js:2141`), info (`i-info` vs `ICO_INFO`, `app.js:6891`). The ten
  missing glyphs of #97 §8 (`i-close`, `i-check`, `i-chevron-*`,
  `i-filter`, `i-menu`, `i-spinner`, `i-download`/`i-upload`,
  `i-play`/`i-stop`, canonical `i-eye-off`) are still absent;
  `i-sort` is **not used** in this phase — no sorting in any of the
  six sections (manager sorting verdict, 2026-12-29) — and must not
  be drawn
  from the sprite; the menu button is still the text glyph `☰`
  (`index.html:1534`).
- Global stroke is still correct (`tokens.css:18`, 1.9 round) and still
  overridden per component: `enterprise.css` alone declares
  `stroke-width` 1.7/1.8/2/2.2/2.5/2.6/3 and more beside 1.9, `base.css:32`
  keeps the dead `.iA` class at 15px/1.85, and markup carries
  `stroke-width` attributes from 0.5 to 5 (2 ×16, 1.5 ×7, 1.6 ×7). The
  kebab filled exception survives as specified
  (`enterprise.css:1329`), still drawn per component, not in the sprite.
- Icon sizes in `enterprise.css` svg rules still span 9–56px; the four
  sanctioned sizes (14/16/18/22) are the most common but 12/13/15/17/19/
  20/26px overrides remain frequent (e.g. 13px ×20, 15px ×14, 17px ×10
  width/height declarations). `quantum-mesh.css` sizes icons at 17/19px.
- Accessibility: 226 scanned `<svg>` tags carry `aria-hidden`, but only
  1 carries `focusable="false"` (`topology.js`), against #97 §6
  "always". Icon-only controls generally pair `aria-label` with `title`
  (e.g. `app.js:2176`), so the gap is uniformity, not absence.

## 3. Typography and spacing — measured delta vs #102

| Measure | #102 at `f44a535` | Now at `adb2739` | Reading |
|---|---|---|---|
| CSS literal `font-size` | 254 | 256 (22 values) | unchanged |
| CSS half-pixel / below 12px | 45 / 7 | 45 / 7 | unchanged; §7 target is 0/0 |
| Inline literal `font-size` (HTML/JS) | 257 | 138 | real progress, still the largest defect pool |
| Inline half-pixel / below 12px | 61 / 7 | 25 / 7 | half-pixel halved; floor still broken |
| `font-size: var(--fs-*)` | enterprise 120, index 64, mesh 33, base 9, app.js 5, meshtabs 1 | enterprise 244, index 64, mesh 33, base 9, app.js 0, meshtabs 1 | CSS adoption doubled; JS adoption nil |
| `var(--sp-*)` references | 34 | 310 (enterprise 294) | spacing tokens now real in CSS |
| Spacing declarations / literal px | 986 / 1,108, 619 off-grid (56%) | 1,297 / 1,180, 669 off-grid (57%) | token use grew and literals grew with it |
| Weights off set | 650 ×8, 800 ×3 (CSS) | 650 ×8, 800 ×3 (CSS), 800 ×4 inline | unchanged |
| px `line-height` | 18px ×4, 17px, 16px | 18px ×4 + inline 18px ×2, 17px, 16px, 28px | unchanged |

Evidence:

- Sub-12px type is concentrated where #102 found it: topology graph
  labels 11/11/10px (`quantum-mesh.css:245-252`), KPI label/sub
  11/10px (`quantum-mesh.css:272`, `quantum-mesh.css:290`), chart text
  10px (`quantum-mesh.css:396`), and tunnels table badges 11.5/11px
  (`meshtabs.js:598`, `meshtabs.js:601`). Half-pixel type is dominated
  by `12.5px` ×40 in CSS (e.g. `enterprise.css:214`) and ×16 inline;
  cores surfaces carry `12.5px`/`14.5px` (`enterprise.css:1979`,
  `enterprise.css:2006`).
- Display sizes still sit outside the §2 exception set: `.kpi-big`
  30px (`index.html:248`), `.u-fs-42` 42px (`index.html:1234`), fleet
  figure 28px is the only conforming display size found
  (`enterprise.css:324`). No `--fs-display` token exists yet (#102 §8).
- Weight/line-height pairing is still manual: only 9 CSS declarations
  use `var(--lh-*)`; bare `font-size` without its paired line-height is
  the norm, and px line-heights persist on badges
  (`enterprise.css:774` and siblings).
- Persian tracking guard exists in exactly one place —
  `[dir="rtl"] .topo-list-head th { letter-spacing:0 }`
  (`enterprise.css:1268-1269`, with the correct comment) — while heading
  tracking (`base.css:3-6`), uppercase micro-label tracking
  (`base.css:177`, `enterprise.css:198`) and inline `-.02em` ×8 still
  apply unguarded in FA, against #102 §5.
- What is right and stays right: Vazirmatn offline variable font
  (`fonts.css:2-8`), token scale and 12px floor comment
  (`tokens.css:33-73`), `--fs-body` 15px at ≤640px, logical properties
  (131 `*-inline` declarations, zero physical `margin-left/right` in
  CSS), `<bdi>` isolation ×109 in generated markup, tabular numerals on
  KPI/mono surfaces (`tokens.css:16`, 38 uses in `enterprise.css`).
  Numeric table cells outside KPI/mono are not yet tabular (#102 §6).

## 4. Matrix — six sections × eight checks = 48

Checks: **C1** one glyph per concept (sprite/`<use>`, no redraws) ·
**C2** icon sizes only 14/16/18/22 · **C3** stroke 1.9 + token color,
no overrides · **C4** decorative icons hidden, icon-only labels FA/EN,
no text glyphs · **C5** type token-only, ≥12px, no half-pixel ·
**C6** weights 500/600/700 with paired line-height · **C7** spacing
`--sp-*`/4px grid, logical properties · **C8** FA tracking guard,
tabular numerals, `<bdi>` units. A pass requires zero defects in the
section; anything else is partial, and a hard floor/contract breach is
a fail.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | Tally |
|---|---|---|---|---|---|---|---|---|---|
| dashboard | partial | partial | partial | partial | partial | partial | partial | partial | 0/8/0 |
| agents | partial | partial | partial | partial | partial | partial | partial | partial | 0/8/0 |
| topologies | partial | partial | partial | partial | **fail** | **fail** | partial | partial | 0/6/2 |
| tunnels | partial | partial | partial | partial | **fail** | partial | partial | partial | 0/7/1 |
| cores | partial | partial | partial | partial | partial | partial | partial | partial | 0/8/0 |
| benchmark | partial | partial | partial | partial | partial | partial | partial | partial | 0/8/0 |
| **Total (48)** | | | | | | | | | **0 pass / 45 partial / 3 fail** |

Fail rationale: topologies graph labels ship 10–11px type
(`quantum-mesh.css:245-252`, C5) and topology surfaces ship weight
650/800 (`enterprise.css:1267`, `enterprise.css:1423`, C6); tunnels
table badges ship 11–11.5px type (`meshtabs.js:598-601`, C5). No
section passes any check outright because every check has at least one
measured defect in shared CSS or generated markup; partial here means
"token layer correct, adoption incomplete", not "nearly done".

### 4.1 Agent detail drawer submatrix (manager verdict, 2026-12-29)

Icon, typography and spacing inside the agent detail drawer (DD1) are
scored in this **separate submatrix, denominator 8**, using the same
C1–C8 checks. All eight truly apply to the drawer surface (close and
action icons, header/metadata type, internal padding/gap, FA tracking
and bidi units); none is excluded and none is scored merely to fill
the matrix. **The 8 is never summed with the main 48 or with the
#102 §7 acceptance denominator 5**, and no combined total is
announced. Only existing icons and standard tokens are used — icon
sizes 14/16/18/22, stroke 1.9, `--fs-*`/`--lh-*`/`--sp-*` — and no
arbitrary new size, weight or spacing value is created for the
drawer. `i-sort` is not used in this phase and is not drawn. Any new
icon-only label text comes only from the SC9 single copy registry,
with no parallel or synonym text, and is not counted inside the 69
`state.*` keys without an explicit verdict.

| Check | Drawer surface | Score | Evidence on merged `dev` |
|---|---|---|---|
| C1 | close/action glyphs from sprite, one glyph per concept | **fail** | `i-close` still absent from sprite; text `×` is the shipped close pattern (§2) |
| C2 | icon sizes 14/16/18/22 only | partial | sanctioned sizes are the norm; 9–56px overrides remain in shared CSS (§2) |
| C3 | stroke 1.9 + token colour, no overrides | partial | global stroke correct; per-component overrides remain (§2) |
| C4 | decorative icons hidden; icon-only FA/EN labels; no text glyphs | **fail** | close is a text glyph and its FA/EN label is not wired from the single registry; `focusable="false"` on 1 svg (§2) |
| C5 | type token-only, ≥12px, no half-pixel | partial | token scale correct; literal/half-pixel/sub-12 type remains (§3) |
| C6 | weights 500/600/700, paired line-height | partial | 650/800 and px line-heights remain (§3) |
| C7 | spacing `--sp-*`/4px grid, logical properties | partial | `--sp-*` adoption real; 669 off-grid literals remain (§3) |
| C8 | FA tracking guard, tabular numerals, `<bdi>` units | partial | guard exists in one place only; tabular numerals not on all numeric cells (§3) |

**Tally: 0 pass / 6 partial / 2 fail of 8.** No check passes without
merged Frontend #1 implementation, QA verification and the real
defined agent detail drawer screenshot (screenshots 0/109, no
sign-off); open implementation PRs receive no evidence credit. The
Agents row of the main 48 matrix may not be reported pass until all
eight drawer checks pass. Fixes ride the existing ITQ1–ITQ9 items;
no new queue denominator is created.

## 5. Acceptance gates re-scored

- #97 §2 grep acceptance (stroke-width only global + charts; duplicated
  `d=` zero outside sprite): **fail / fail** — 49 duplicated values and
  per-component stroke overrides remain.
- #102 §7 acceptance, denominator 5: **0 closed / 2 partial / 3 open**.
  Partial: tabular numerals on KPI/mono (not numeric cells), card
  rhythm tokens present in CSS (not verified in computed style).
  Open: zero sub-12/half-pixel, zero off-set weights and px
  line-heights, zero off-grid spacing; FA joined-letterform evidence
  needs screenshots (0/109).
- Migration order: #97 steps 1–5 — step 1 not started (sprite still
  13), meshtabs `ICO_*` retirement is the only step-2 movement.
  #102 steps 1–5 — step 1 partial (token adoption doubled, literals
  flat), step 2 partial (inline literals 257 → 138), steps 3–5 open.

## 6. Fix queue

| ID | Fix | Owner | Gate |
|---|---|---|---|
| ITQ1 | Move §3/§4 glyphs into sprite (plus, copy, search, refresh, kebab, bell, empty, agent, tunnel, server, link, users, app, cloud, bill); retire `ICO_*`/`ST_ICO_*` | Frontend #1 | duplicated `d=` → 0 |
| ITQ2 | Draw #97 §8 glyphs except `i-sort` (not used this phase, do not draw); replace `✓ ✗ ⚠ ☰ ×` text icons | Frontend #1 | glyph grep = 0 in markup |
| ITQ3 | Remove component icon size/stroke overrides; four sizes only; delete `.iA` | Frontend #1 | stroke-width grep = global + charts |
| ITQ4 | `aria-hidden` + `focusable="false"` on every decorative svg; FA/EN label audit of icon-only controls | Frontend #2 | scripted svg scan |
| ITQ5 | CSS type literals → tokens, half-pixel and sub-12 first (graph/KPI/chart labels to `--fs-caption`) | Frontend #1 | CSS literal count → 0 |
| ITQ6 | Inline JS type literals → tokens (138 remaining, app.js/meshtabs.js) | Frontend #2 | inline literal count → 0 |
| ITQ7 | Weights 650→600, 800→700; px line-heights → `--lh-*`; pair size/line-height/weight | Frontend #1 | weight/px-lh grep = 0 |
| ITQ8 | Off-grid spacing literals → `--sp-*` (669 values; 10px/14px/6px/2px first) | Frontend #1/#2 | off-grid count → 0 |
| ITQ9 | FA letter-spacing/uppercase guard generalised from `enterprise.css:1269`; tabular numerals to numeric table cells | Frontend #1 | FA screenshot + cell scan |
| ITQ10 | `--fs-display` token decision for KPI/hero figures (28/32/40 only meanwhile) | UI/UX + Frontend #1 | token landed or exception recorded |

## 7. QA verification plan

QA verifies only, after Frontend fixes land: re-run the scripted counts
in §2–§3 (same greps, same scope) and require the §5 gates to flip;
keyboard/screen-reader pass announcing every icon-only control by its
#97 §3 label in FA and EN; FA screenshots showing joined letterforms and
mirrored directional glyphs with unmirrored search/refresh; numeric
columns aligned digit-for-digit in both languages; card padding/gap
computed style `--sp-4` at 1440/1024/768/375 in all six sections.
Screenshot evidence comes from the 109-shot pack; until it runs, this
re-audit claims no visual confirmation.

## 8. Dependency and order

No hard dependency. Land before Frontend icon/type migration so ITQ1,
ITQ5 and ITQ8 are in scope from the start; ITQ10 needs the display-token
decision before KPI figures are touched. Screenshots 0/109, no sign-off.
