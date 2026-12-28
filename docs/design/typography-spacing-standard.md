# Typography and spacing standard — six sections (phase 2)

Status: design standard for `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, `benchmark`. This document extends §3–§4 of
[design-standard.md](design-standard.md) with a measured inventory
and the final scale. It does not change code. No external font or
tool is introduced: the only typeface is the repository's own
offline Vazirmatn (`internal/panel/fonts.css`, variable weight
100–900, served locally), and every gap is listed explicitly in §8.

Evidence base: `dev` at `f44a535`, read fresh. Counts below come
from a scripted scan of `internal/panel/` (`tokens.css`,
`base.css`, `enterprise.css`, `quantum-mesh.css`, `fonts.css`,
`index.html`, `app.js`, `meshtabs.js`, `topology.js`). Line numbers
are that revision's.

## 1. Inventory on dev

### 1.1 Font sizes

| Surface | Literal `font-size` | Distinct values | Half-pixel | Below 12px |
|---|---|---|---|---|
| Stylesheets | 254 | 22 | 45 | 7 |
| Inline in HTML/JS | 257 | 22 | 61 | 7 |

Stylesheet literals are dominated by `12px` ×135, then `12.5px`
×40 (e.g. `enterprise.css:214`), `13px` ×21, `14px` ×10; the tail
runs through 15/16/17/18/19/20/22/24/26/28px and four `rem`
literals in `quantum-mesh.css` (`1.02rem` :23, `1.45rem` :106,
`.95rem` :107, `1.12rem` :271). Half-pixel sizes are `12.5px` ×40,
`13.5px` ×3 (`enterprise.css:2511`), `14.5px` ×2
(`enterprise.css:2006`). Below the 12px floor: `10px` ×4
(`quantum-mesh.css:252`) and `11px` ×3 (`quantum-mesh.css:245`).

Inline styles repeat the pattern at larger scale: `12px` ×82,
`12.5px` ×49 (e.g. `app.js:12144`), `13px` ×45, `13.5px` ×6,
`11.5px` ×5 (`meshtabs.js:598`), `11px` ×2 (`meshtabs.js:573`),
plus one-off display sizes up to `42px` (`index.html:1234`).
JS-injected markup is therefore the largest single source of
off-scale type, ahead of the stylesheets.

Token usage exists but is uneven: `font-size: var(--fs-*)` appears
120 times in `enterprise.css`, 64 in `index.html`, 33 in
`quantum-mesh.css`, 9 in `base.css` — and only 5 in `app.js` and
1 in `meshtabs.js`, against 257 inline literals there.

### 1.2 Weights and line-heights

Stylesheet `font-weight` declarations: 161 — `600` ×74, `700`
×70, `650` ×8 (`enterprise.css:39`), `500` ×4, `800` ×3
(`enterprise.css:1423`), `400` ×1. The `650` and `800` values are
off the design-standard weight set (400–700, no 800); `400` body
text contradicts the `--fw-body: 500` token.

`line-height` is declared only 40 times in 14 distinct values:
unitless `1` ×11, `1.6` ×6, `1.5` ×4, `1.7` ×3, and px-based
values (`18px` ×4 at `enterprise.css:774`, `17px`, `16px`) that
do not scale with the size token they sit on. Most text inherits
whatever its container set, so the `--lh-*` tokens are honoured
only where a component remembered to pair them.

Negative `letter-spacing` is applied to all headings
(`base.css:3-6`, −0.01em to −0.025em) and to `.mono`
(`base.css:15`). Uppercase micro-labels use positive tracking
(`base.css:117`, `base.css:177`, `enterprise.css:13`). See §5:
the negative tracking is a Persian-script defect, not a style
choice.

### 1.3 Spacing

`margin`/`padding`/`gap` declarations in the stylesheets: 986,
carrying 1,108 literal px values. Of those, 619 (56%) fall off
the 4px grid. The most frequent values overall are `10px` ×195,
`8px` ×182, `12px` ×164, `14px` ×115, `6px` ×93, `4px` ×66,
`16px` ×63, `2px` ×55 — i.e. the two commonest spacings in the
panel (10px and 14px) are not on the token scale at all, and
`2px`/`6px` micro-gaps outnumber the `--sp-1`/`--sp-2` rhythm
they approximate. Only 34 `var(--sp-*)` references exist across
all four stylesheets. Two fractional values (`-1.5px`,
`enterprise.css:708`) and 179 distinct declaration strings
complete the picture: spacing is currently chosen per component,
not from the scale.

### 1.4 What is already right

The token layer itself is complete and correct: type tokens
`--fs-h1`…`--fs-caption` with paired `--lh-*`/`--fw-*`
(`tokens.css:33-60`), spacing `--sp-1`…`--sp-12`
(`tokens.css:66-73`), the 12px floor stated in the token comment
(`tokens.css:57`), `--fs-body` rising to 15px at ≤640px
(`tokens.css:166`), tabular numerals on KPI/mono surfaces
(`tokens.css:16`, 35 uses in `enterprise.css`), and `<bdi>`
isolation already present in generated markup (`app.js` ×67,
`meshtabs.js` ×23). The defect is adoption, not definition.

## 2. Final type scale

One scale, token-only. Every text surface in the six sections
maps to exactly one row; a size that is not in this table does
not ship.

| Token | Size / line-height / weight | Use |
|---|---|---|
| `--fs-h1` | 24 / 1.25 / 600 | Page title, one per screen |
| `--fs-h2` | 19 / 1.3 / 600 | Major section title |
| `--fs-h3` | 16 / 1.35 / 600 | Card group, wizard step, hero title |
| `--fs-h4` | 14 / 1.4 / 600 | Card title, modal title, table emphasis |
| `--fs-body` | 13 / 1.5 / 500 (15 ≤640px) | Body, controls, table cells |
| `--fs-small` | 12 / 1.45 / 500 | Labels, hints, badges, table headers |
| `--fs-caption` | 12 / 1.4 / 500 | Meta text, timestamps, footnotes |

Rules:

- **Nothing below 12px, no half-pixel sizes.** `10px`, `11px`,
  `11.5px` migrate to `--fs-caption`; `12.5px` migrates to
  `--fs-body` where it is running text and `--fs-small` where it
  is a label; `13.5px` → `--fs-body`, `14.5px` → `--fs-h4`. The
  migration direction is recorded per component in the fix queue,
  not decided ad hoc during implementation.
- **Weights 500/600/700 only** in UI text (400 reserved for long
  prose, which the panel does not have). `650` → 600, `800` →
  700; emphasis beyond that comes from size and `--tx`, per
  design-standard §3.
- **Size, line-height and weight travel together** via the
  `--fs-*`/`--lh-*`/`--fw-*` triple. A bare `font-size` without
  its paired line-height is a defect; px line-heights are
  retired in favour of the unitless token.
- Display sizes above `--fs-h1` (KPI numerals, hero figures) are
  the single exception: they use `--fs-h1` at minimum and may
  scale up only as whole multiples on the 4px grid (28/32/40),
  always tabular. The `42px` one-off (`index.html:1234`) and
  `26px`/`30px` inline values converge to that set.
- `rem` literals outside `tokens.css` are retired; components
  reference tokens, never raw `rem`/`px` sizes.

## 3. Final spacing scale

| Token | Value | Use |
|---|---|---|
| `--sp-1` | 4 | Icon-to-label micro-gap, badge padding-block |
| `--sp-2` | 8 | Inline gaps, chip padding, control icon gap |
| `--sp-3` | 12 | Card header-to-body, form field gap |
| `--sp-4` | 16 | Card gap, card padding, page rhythm unit |
| `--sp-5` | 20 | Section separation inside a card |
| `--sp-6` | 24 | Major block separation |
| `--sp-8` | 32 | Page-level separation |
| `--sp-12` | 48 | Empty-state / hero breathing room |

Rules:

- **Every margin, padding and gap is a `--sp-*` token.** The
  dominant off-grid values migrate deterministically: `2px` →
  `--sp-1` (or 0 where it was optical nudging), `6px` → `--sp-2`,
  `10px` → `--sp-2` inline / `--sp-3` block, `14px` → `--sp-3`
  block / `--sp-4` where it padded a card. `18px`/`22px`/`26px`
  hero paddings → `--sp-5`/`--sp-6`. Negative margins survive
  only for documented overlap (badges, graph labels) and are
  commented at the site.
- Page rhythm is fixed: card gap `--sp-4`, card padding
  `--sp-4`, header-to-body `--sp-3`, form field gap `--sp-3`,
  inline icon+label gap `--sp-2` (design-standard §4, unchanged).
- Logical properties only (`margin-inline-start`,
  `padding-inline`, `inset-inline-*`); physical `left`/`right`
  spacing is a defect because it breaks under RTL (§5).
- Control geometry (`--ctl-h` 36, `--ctl-icon` 32,
  `--ctl-touch` 44) is not spacing and does not enter this scale;
  padding inside a control comes from `--sp-*` or the control
  tokens, never a fresh literal.

## 4. Mapping — every text surface, six sections

| Surface | Dashboard | Agents | Topologies | Tunnels | Cores | Benchmark |
|---|---|---|---|---|---|---|
| Page title | h1 | h1 | h1 | h1 | h1 | h1 |
| Section / group title | h2 | h2 | h2 | h2 | h2 | h2 |
| Card title | h4 | h4 | h4 | h4 | h4 | h4 |
| Hero / KPI figure | display (§2) | — | h3 | — | h3 | display (§2) |
| Table header | small | small | small | small | small | small |
| Table cell | body | body | body | body | body | body |
| Cell meta / sub-line | caption | caption | caption | caption | caption | caption |
| Badge / status pill | small | small | small | small | small | small |
| Button label | body 600 | body 600 | body 600 | body 600 | body 600 | body 600 |
| Form label | small 600 | small 600 | small 600 | small 600 | small 600 | small 600 |
| Form hint / error | small | small | small | small | small | small |
| Modal title | h4 | h4 | h4 | h4 | h4 | h4 |
| Wizard step title | — | h3 | h3 | h3 | — | — |
| Empty / error state title | h4 | h4 | h4 | h4 | h4 | h4 |
| Empty / error state body | body | body | body | body | body | body |
| Graph node / edge label | — | — | caption | — | — | — |
| Timestamp / age | caption | caption | caption | caption | caption | caption |

Parallel card-title classes converge to the single h4 style
(design-standard §3); benchmark/topology hero titles are h3, not
ad-hoc 18px/700. No section owns a private size.

## 5. Persian RTL and English

- **No `letter-spacing` on Persian/Arabic script, ever.**
  Tracking breaks letter joining. The negative heading tracking
  (`base.css:3-6`) and uppercase-label tracking apply only under
  `:lang(en)` / `[dir="ltr"]`; in FA they compute to `normal`.
  Uppercase transformation likewise is EN-only — Persian has no
  case, and `text-transform: uppercase` on FA labels is inert
  weight that hides the intended emphasis, which must come from
  weight 700 + `--mu` instead.
- **Line-height:** FA text keeps the token line-heights as a
  floor; Vazirmatn's taller ascenders/descenders must not clip
  in fixed-height rows. Table row height is therefore derived
  from `--lh-body`, never a px line-height (§1.2).
- **Direction:** spacing uses logical properties (§3); text
  alignment is `start`/`end`, never `left`/`right`, in shared
  components. Numbers, IPs, ports, hostnames and units inside FA
  sentences are wrapped in `<bdi>` (already the pattern in
  `app.js`/`meshtabs.js`) so bidi reordering cannot detach a
  value from its unit.
- **Font stack** is `--font-sans` (Vazirmatn offline first) for
  both languages; EN does not get a different family. Mono
  (`--font-mono`) is only for code, keys and commands, in both
  directions, always `dir="ltr"` on the element.

## 6. Numerals and units

- Metrics, table figures, IPs, ports, rates, weights and ages use
  **tabular numerals** (`font-variant-numeric: tabular-nums`,
  the `--tnum` token) so columns align and live updates do not
  jitter. This extends the current KPI/mono coverage
  (`tokens.css:16`) to every numeric table cell in the six
  sections.
- Digits are Latin (0–9) in both languages for technical values;
  FA prose may use Persian digits only in non-technical copy
  from the state-copy keys, never mixed within one value.
- A unit appears **once per value**, attached with a narrow
  no-break space (`12.4 MB/s`), in `--fs-small`/`--mu` when it
  follows a display figure, and in the column header — not every
  cell — when a table column shares one unit. The value+unit pair
  is one `<bdi>` island in FA.
- Percentages, weights and ratios keep one decimal place
  consistently per column; `0` is shown only for a measured zero
  (benchmark four-state model), never as a placeholder.

## 7. Migration order and acceptance

Migration is mechanical and screenshot-verified per section, in
this order: (1) stylesheets — half-pixel/sub-12 sizes and
off-grid spacing to tokens; (2) inline JS styles — the 257
literals, largest first (`app.js`, then `meshtabs.js`);
(3) weight/line-height pairing; (4) FA letter-spacing guard;
(5) tabular-numeral extension to numeric cells. Each step is a
separate Frontend PR against the fix queue; this standard is
the acceptance reference, not the implementation.

Acceptance (measurable, per section screenshot set):

- Zero literal `font-size` below 12px or at half-pixel values in
  CSS and generated markup (scripted grep, as §1).
- Zero `font-weight` outside 500/600/700 in UI text; zero px
  `line-height`.
- Every `margin`/`padding`/`gap` value is a `--sp-*` token or a
  commented overlap exception; off-grid px count = 0.
- FA screenshots show joined letterforms (no tracking), EN
  screenshots keep heading tracking; numeric columns align
  digit-for-digit in both languages.
- Card padding/gap reads `--sp-4`/`--sp-4` in computed style at
  1440/1024/768/375 in all six sections.

## 8. Gaps (explicit)

- **No display-size token** exists for KPI/hero figures above
  `--fs-h1`; §2 constrains them to 28/32/40 meanwhile. Adding
  `--fs-display` is a Frontend #1 token change, not assumed here.
- **No FA-specific line-height tokens**: §5 sets the EN tokens
  as floor; if screenshot review shows clipping, `--lh-*-fa`
  variants are the follow-up, decided from evidence.
- **Weight 400** has no token; long-prose surfaces (help text,
  docs links) currently borrow `--fw-body`. A `--fw-prose` token
  is deferred until such a surface exists in the six sections.
- **Density variants** (compact/comfortable tables) are not
  specified; row padding is `--sp-2`/`--sp-3` fixed. Any density
  toggle is an open product decision, not smuggled in here.
- **Print/PDF typography** is out of scope; no print stylesheet
  exists in the panel today.
