# Design token re-audit — Quantum UI Lead, UI/UX

Evidence read from merged `dev` `4c782e9`, with the layer/shadow/motion
literals below rechecked on live `dev` `f662e58` (2026-12-29). Open PRs
are pending and received no credit. Screenshots taken: **0/109**
(94 shootable / 15 blocked / 0 taken); no visual sign-off.

## Method

Scripted counts over `tokens.css`, `base.css`, `enterprise.css`,
`quantum-mesh.css`, `index.html`, `app.js`, `meshtabs.js`, `topology.js`
and `main.go`, plus WCAG relative-luminance contrast computed from the
token values themselves. No browser, device or assistive-technology run
is claimed.

## Inventory

- `tokens.css` (484 lines) holds 180 token definitions, 136 unique names
  (`internal/panel/tokens.css:28` dark `:root`, `:239` light theme,
  `:459` enterprise density block). It is embedded and served
  (`internal/panel/main.go:32`, `:792`) and loaded first, before
  `base.css` and `enterprise.css` (`internal/panel/index.html:14-16`).
- Token consumption is real and broad: 4,052 `var(--…)` uses outside
  `tokens.css` (enterprise.css 2,789; index.html 775; quantum-mesh.css
  198; meshtabs.js 160; base.css 94; app.js 30; topology.js 6), covering
  133 unique names.
- The file's own contract is explicit: "No hex values outside this file:
  tint with color-mix" (`internal/panel/tokens.css:10`), one color one
  meaning (`:4-9`).

## Sky-blue brand (hue 202)

- Dark `--ac: hsl(202 90% 65%)`, fill `hsl(202 88% 38%)`
  (`tokens.css:125-128`, `:155`); light `--ac`/`--ac-fill`
  `hsl(202 88% 33%)` (`tokens.css:156-160`); `--ac-on: #ffffff`
  (`tokens.css:129`).
- Computed contrast: white on dark fill **4.82:1**, white on light fill
  **6.03:1**, dark accent on `#09090b` **8.78:1** equivalent step,
  light accent on white **6.03:1**. All text pairs pass 4.5:1.
- Leakage of the brand as literals: `#38bdf8` (the pre-token sky) still
  ships in the brand mark (`index.html:1502`, `:1576`), terminal theme
  (`app.js:5664`), cores mark (`app.js:12745`) and as `var(--ac, #38bdf8)`
  fallbacks in tunnels (`meshtabs.js:629-661`); `#55bbf6` gradient stop
  at `index.html:1456`. These do not follow theme or accent preset.

## Contrast (computed, token on `--bg`)

| Pair | Dark | Light |
|---|---|---|
| `--tx` | 18.10 | 15.83 |
| `--tx2` | 15.68 | 13.30 |
| `--dim` | 6.13 | 5.40 |
| `--ok` | 8.73 | 6.37 |
| `--wr` | 10.37 | 6.12 |
| `--er` | 7.19 | 5.78 |
| `--orange` | 9.26 | **4.49** |
| `--sc` | 5.03 | 4.81 |
| white on `--ok-fill`/`--er-fill`/`--wr-fill`/`--sc-fill` | 5.48 / 6.47 / 4.92 / 5.70 | same fills |

Only light `--orange` on light `--bg` falls below 4.5:1, by 0.01.
Accent presets (`enterprise.css:253-264`) all pass as dark text and as
light fills with white labels, except light orange accent as text on
`#f2f2f2` at **4.29:1**. Preset definitions live in `enterprise.css`,
not `tokens.css`, so the token file is not the single source for them.

## Hex and literal leakage

Hex literals outside `tokens.css`: base.css 1, enterprise.css 26
(18× `#fff`), quantum-mesh.css 3, index.html 17, app.js 11,
meshtabs.js 61, topology.js 98 — **217 total**. Most topology.js hexes
are national-flag artwork (`topology.js:343-348`) and are legitimate
non-token content; excluding them, UI hex leakage is still ~119.
`rgb()/hsl()` literals outside `tokens.css`: 140 (app.js 55,
index.html 36, meshtabs.js 27, enterprise.css 15, quantum-mesh.css 6,
topology.js 1). Canvas/terminal themes hardcode surfaces
(`app.js:4465`, `:5664`) and cannot follow light theme.

## Undefined and unused tokens

- Used but defined nowhere (fallback-dependent): `--mono`
  (`enterprise.css:2602`, real token is `--font-mono`), `--sh-pop`
  (`enterprise.css:2805`), `--warn` (`meshtabs.js:577`, `:1491`, real
  token is `--wr`). All three silently take fallbacks forever.
- 47 `var(--token, #hex)` fallbacks in meshtabs.js (e.g.
  `meshtabs.js:529-569`) freeze a dark palette into agents/tunnels even
  though the tokens are always defined.
- 21 tokens defined in `tokens.css` are never used elsewhere, including
  the whole glass set (`--glass*`, `tokens.css:170-176` area),
  `--ac-subtle`, `--faint`, `--gold-2`, `--neon-blue`, `--tnum`,
  `--ent-chart-grid`, `--ent-row-h`, `--er-b25`, `--orange-soft` and
  type tokens `--fw-body/--fw-caption/--fw-small/--lh-small`.
- No `--sh-*` shadow, `--z-*` stacking or `--ease-*` easing token family
  exists; `--dur-*` has 2 definitions (`--dur-fast`, `--dur`) but easing is `--spring` plus
  literals. Literal `font-size` (395), `border-radius` (380) and
  `box-shadow` (50) declarations without `var(--…)` remain across the
  five style-bearing files.
- `prefers-reduced-transparency` and `prefers-contrast: more` adjust
  only glass (`tokens.css:178-186`); `forced-colors` appears **0**
  times in panel CSS/JS.

## Semantic layer, shadow, motion and drawer-overlay contract

Manager verdict (2026-12-29): semantic `--z-*`, `--sh-*` and motion
families plus a drawer-overlay token are defined; no new arbitrary
literal may be introduced in implementation. UI/UX owns the standard
and values below, Frontend #1 implements them in `tokens.css`, QA owns
the evidence. Every value is mapped from an existing literal; the one
new numeric value is `--z-drawer`, justified by layering alone. This
is a contract, not an implementation claim: on live `dev` `f662e58`
`--z-*` and `--sh-*` occur 0 times in `tokens.css`, and the only
overlay token is `--ent-modal-bg: rgba(0,0,0,.55)` (`tokens.css:473`).

### Stacking (`--z-*`, global fixed surfaces only)

| Token | Value | Mapped from (existing literal) |
|---|---|---|
| `--z-sticky` | 20 | topbar `index.html:130` |
| `--z-sidebar` | 50 | sidebar `index.html:73` |
| `--z-nav-scrim` | 60 | mobile nav overlay `.drawer-ov` `index.html:626` |
| `--z-nav-drawer` | 61 | mobile nav drawer `index.html:629` |
| `--z-popover` | 80 | fixed topology menu `enterprise.css:1333` |
| `--z-drawer` | **110 (new)** | real gap: above nav drawer (61) and popover (80), below dialog (120) so an edit/confirm dialog opens over the detail drawer, below toast (130) |
| `--z-dialog` | 120 | `.ent-modal-ov` `enterprise.css:59`; command palette (125, `enterprise.css:367`) shares this layer and never stacks with a dialog; `.mtb-modal-ov` (200, `meshtabs.js:525`) and dead `.modal-scrim` (90, `quantum-mesh.css:197`) retire into it |
| `--z-toast` | 130 | `#entToasts` `enterprise.css:112`; toast literals 99 (`index.html:616`), 100 (`quantum-mesh.css:181`) and 400 (`enterprise.css:2885`) retire into it |
| `--z-terminal` | 140 | fullscreen terminal `enterprise.css:218`; QA must prove a confirm dialog is never required above it, otherwise this anchor is revisited by verdict, not by a local literal |

Component-local stacking (sticky table head 1, badge 2, chart layers
5, in-card menus 8/10/30/40) is not a global layer and must not use
`--z-*` tokens; it stays inside its component's stacking context.
The detail drawer is one fixed overlay container at `--z-drawer`
with the panel anchored inline-end inside it, so no second
panel z-index literal exists.

### Shadow (`--sh-*`, elevation only)

| Token | Value | Mapped from |
|---|---|---|
| `--sh-sm` | `var(--lift-sm)` | existing theme pair `tokens.css:228` / `:261` |
| `--sh-md` | `var(--lift)` | existing theme pair `tokens.css:227` / `:260` |
| `--sh-pop` | `0 12px 40px rgba(0,0,0,.5)` | the existing fallback at `enterprise.css:2805`, defined at last; the fallback is then deleted (check 9) |
| `--sh-dialog` | `var(--lift)` | `.ent-modal` already uses it (`enterprise.css:66`); palette `0 24px 70px` (`enterprise.css:374`), `.mtb-modal` `0 18px 60px` (`meshtabs.js:529`) and dead `.modal` `0 16px 60px` (`quantum-mesh.css:202`) retire into it |
| `--sh-drawer` | `var(--lift)` | mobile nav drawer already uses it (`index.html:630`); direction-neutral, so RTL mirroring needs no second shadow |

Focus/status rings (`0 0 0 3px color-mix(…)`) are state, not
elevation, and stay component rules; they are not `--sh-*` tokens.

### Motion and drawer overlay

The six-token motion contract of the motion standard stands
unchanged: `--dur-fast: .15s` and `--dur: .25s` exist
(`tokens.css:87-88`), `--spring: cubic-bezier(.32,.72,0,1)` exists
(`tokens.css:120`); `--dur-meter: .6s`, `--ease-out:
cubic-bezier(.16,1,.3,1)` and `--ease-pulse: ease-in-out` are new
names for existing literals only. No other duration or curve may be
introduced for the drawer.

| Token | Value | Mapped from |
|---|---|---|
| `--overlay-bg` | `rgba(0,0,0,.55)` | `--ent-modal-bg` (`tokens.css:473`), renamed semantic; the old name becomes an alias during migration, then is deleted |
| `--overlay-drawer-bg` | `var(--overlay-bg)` | same scrim as dialog: the list behind the drawer must recede exactly as behind a dialog, and an edit dialog over the drawer needs the second separation; `.mtb-modal-ov` `.45` (`meshtabs.js:525`), `.scrim` `.45` (`quantum-mesh.css:83`) and nav `color-mix(var(--bg) 55%)` (`index.html:626`) do not set the detail-drawer value |
| `--overlay-blur` | `blur(6px)` | `.ent-modal-ov` `enterprise.css:61`; `.mtb-modal-ov` blur(9px) saturate(120%) retires with that system |

Agent detail drawer motion (manager verdict 2026-12-29, scored
in the motion re-audit #267 §4.1, denominator **7**, tally
**0 pass / 5 partial / 2 fail of 7**, never summed with the
motion main 48 or migration 6; this token denominator stays
**16**): panel enter `transform var(--dur) var(--spring)`,
overlay enter `opacity var(--dur-fast) var(--ease-out)` (the
modal-overlay rule, motion standard §5.1), exit
`var(--dur-fast) var(--ease-out)` for both; under
`prefers-reduced-motion` both are instant with no information
loss. Only the six contractual motion tokens may be used; no
arbitrary new duration or curve is created. The inline-end
sign is explicit and opposite the nav drawer: EN-LTR starts
at `translateX(102%)`, FA-RTL at `translateX(-102%)`, both
ending at `transform: none`. Agents may not pass until all
seven checks pass with merged Frontend #1 implementation, QA
real animated/reduced and FA/EN evidence, and the defined
agent detail drawer screenshot (0/109, no sign-off).
Under `prefers-reduced-transparency` the overlay blur is removed and
under `forced-colors` the panel keeps a `CanvasText` border; QA
proves both, neither is claimed here.


## Matrix — 16 checks: 5 pass / 7 partial / 4 fail

Denominator unchanged at 16: the drawer-overlay contract is recorded
under check 12, not added as a seventeenth check, so nothing is
double-counted and the tally does not move silently.

| # | Check | Verdict | Evidence |
|---|---|---|---|
| 1 | Single token file, embedded, loaded first | pass | `main.go:32,792`; `index.html:14-16` |
| 2 | Sky-blue hue 202, text/fill split | pass | `tokens.css:125-160` |
| 3 | Dark text/signal contrast ≥4.5:1 | pass | table above, min 5.03 |
| 4 | Light text/signal contrast ≥4.5:1 | partial | `--orange` 4.49 |
| 5 | Accent presets contrast | partial | light orange text 4.29; presets in `enterprise.css:253-264` |
| 6 | Hex-free stylesheets | partial | 30 hex in 3 CSS files outside tokens |
| 7 | Hex-free HTML/JS UI | fail | 187 hex; brand `#38bdf8` literals |
| 8 | Token consumption breadth | pass | 4,052 uses, 133 names |
| 9 | No undefined token references | fail | `--mono`, `--sh-pop`, `--warn` |
| 10 | No dead tokens | partial | 21 unused definitions |
| 11 | Type/spacing token-only | partial | 395 literal font-size declarations |
| 12 | Radius/shadow/motion token families | partial | contract above recorded 2026-12-29; `--sh-*`/`--z-*`/`--ease-out` still 0 in `tokens.css` on `f662e58`, so no pass |
| 13 | Tint via color-mix | pass | 39 in tokens.css, 446 total CSS |
| 14 | Preference media (transparency/contrast) | partial | glass only, `tokens.css:178-186` |
| 15 | Forced-colors support | fail | 0 occurrences |
| 16 | No frozen fallback palettes | fail | 47 hex fallbacks in meshtabs.js |

## Fix queue

| ID | Fix | Owner |
|---|---|---|
| TK1 | Rename `--mono`→`--font-mono`, `--warn`→`--wr`; define `--sh-pop` at its existing fallback value and delete the fallback | Frontend #1 |
| TK2 | Delete all 47 meshtabs.js hex fallbacks; tokens are always defined | Frontend #2 |
| TK3 | Replace `#38bdf8`/`#55bbf6` brand literals with `currentColor`/token-driven SVG and canvas theme read from CSS variables | Frontend #1 |
| TK4 | Darken light `--orange` and light orange preset text step to ≥4.5:1 on `--bg` | Frontend #1 |
| TK5 | Move accent presets into `tokens.css`; enterprise.css keeps no token definitions | Frontend #1 |
| TK6 | Remove or adopt the 21 unused tokens; glass set decision recorded | Frontend #1 |
| TK7 | Implement the semantic contract above in `tokens.css` exactly (`--z-*`, `--sh-*`, `--overlay-*`, six motion tokens) and migrate the mapped literals; no value outside the tables | Frontend #1 |
| TK8 | Sweep remaining CSS hex (`#fff` → `--ac-on`/surface token) with grep gate: hex allowed only in tokens.css and flag artwork | Frontend #2 |
| TK9 | `forced-colors` token mapping (Canvas/CanvasText/Highlight) | Frontend #1 |
| TK10 | QA: contrast script in CI for every text pair both themes + presets; screenshot pack 109 before sign-off | QA |

## QA plan

Recompute the contrast table from live tokens (script, both themes, all
presets); grep gates for hex outside `tokens.css` (flag artwork
allowlisted), undefined `var(--…)` names, and hex fallbacks; then the
109-screenshot pack in FA-RTL/EN-LTR × light/dark. Until then:
screenshots **0/109**, no visual sign-off.
