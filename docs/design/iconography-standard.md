# Iconography standard — six sections (phase 2)

Status: design standard for `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, `benchmark`. This document extends §5 of
[design-standard.md](design-standard.md) with a measured inventory and the
final glyph set. It does not change code. No external icon set or tool is
introduced: every glyph below already exists in this repository, and every
gap is listed explicitly in §8.

Evidence base: `dev` at `f44a535`, read fresh. Counts below come from a
scripted scan of `internal/panel/` (`index.html`, `app.js`, `meshtabs.js`,
`topology.js`, `mesh.html`, `mesh.js`, `tunnel_overview.js`,
`design-system.html`, and the four stylesheets). Line numbers are that
revision's.

## 1. Inventory on dev

### 1.1 What exists

| Asset | Count | Evidence |
|---|---|---|
| `<svg>` tags in panel sources | 337 | index.html 105, meshtabs.js 116, app.js 70, topology.js 35, mesh.html 4, mesh.js 3, design-system.html 3, tunnel_overview.js 1 |
| Sprite symbols `#i-*` | 13 | `index.html:1434-1446` |
| `ICO_*` string constants | 16 | app.js 10, meshtabs.js 6 (see §1.2) |
| Inline redraws of an existing glyph | 49 duplicated `d=` path values | e.g. bolt path at index.html:1434, 1857, 2293, 3065 and app.js:1782 |
| Text glyphs used as icons | `✓` ×19, `✗` ×4, `⚠` ×3, `☰` ×1 | menu button `index.html` (`#menuBtn`) is the `☰` |
| `<use>` references to the sprite | 9 | index.html 2, app.js 6, meshtabs.js 1 |

Most of the 337 `<svg>` tags are charts, rings, flags and artwork, not
icons: only 289 use the icon grid `viewBox="0 0 24 24"`, and the rest are
`0 0 100 100` brand/flag art, `0 0 42 42` rings, and chart canvases with
computed viewBoxes. The icon problem is therefore not volume; it is that
the same concept is drawn many times instead of referenced once.

### 1.2 The two named sets

Sprite (`index.html:1434-1446`), all `viewBox="0 0 24 24"`:
`i-bolt`, `i-lock`, `i-alert`, `i-globe`, `i-info`, `i-eye`, `i-expand`,
`i-star`, `i-trash`, `i-edit`, `i-antenna`, `i-sun`, `i-moon`.

`ICO_*` constants: `ICO_SRV` (app.js:1539), `ICO_GRE` (app.js:1540),
`ICO_FRP` (app.js:1541), `ICO_GLOBE` (app.js:1640), `ICO_TRASH`
(app.js:2141), `ICO_BOLT` (app.js:3499), `ICO_CLOUD` (app.js:6879),
`ICO_USERS` (app.js:6889), `ICO_APP` (app.js:6890), `ICO_INFO`
(app.js:6891), `ICO_EMPTY` (meshtabs.js:430), `ICO_ERR` (meshtabs.js:431),
`ICO_TUN` (meshtabs.js:766), `ICO_AGT` (meshtabs.js:767), `ICO_ALERT`
(meshtabs.js:768), `ICO_BILL` (meshtabs.js:769).

Four concepts exist in both sets with different path data: bolt
(`i-bolt` vs `ICO_BOLT`, app.js:3499), globe (`i-globe` vs `ICO_GLOBE`),
trash (`i-trash` vs `ICO_TRASH`, different lid geometry), info (`i-info`
vs `ICO_INFO`, different stem). Alert exists three times: `i-alert`,
`ICO_ALERT` (which is actually a bell), and `ICO_ERR` (a triangle).

### 1.3 Sizes and strokes as shipped

The global rule already exists: `tokens.css:18` sets every `svg` to
`fill:none; stroke:currentColor; stroke-width:1.9`, round caps/joins, and
`tokens.css:20` sizes sprite icons `.i` at `1.15em`. Components then
override both, inconsistently:

- Sizes in CSS: 12, 13, 15, 16, 17, 18, 19, 22, 26px (enterprise.css:128,
  155, 361, 378, 387, 412, 522, 547, 687, 739, 877, 962, 1020, 1096,
  1148, 1243, 1302, 1329, 1691, 1707, 1710, 1736), plus `.iA` 15px
  (base.css:32, unused by any markup) and inline `width` attributes
  13–22px on 20 tags.
- Stroke-widths: 1.7, 1.8, 1.85, 1.9, 2, 2.2, 3 in CSS, and 16 distinct
  values in markup (`0.5`–`5`), most from charts.
- One filled exception: `.topo-kebab svg` is `fill:currentColor;
  stroke:none` (enterprise.css:1329).
- 306 of 337 `<svg>` tags carry no width/height at all, so their size is
  whatever the nearest CSS rule happens to say.

### 1.4 Accessibility as shipped

`aria-hidden` appears 299 times and `aria-label` 238 times across the five
main sources, but coverage is uneven: mesh.js has 3 `<svg>` and zero
`aria-hidden`. Icon-only buttons usually pair `aria-label` with `title`
(e.g. index.html:2819, 3463; app.js:2175), and the row-action helper
(app.js:12974) emits both — but `title` text is not localized everywhere
the label is, and decorative icons inside labelled buttons are not
uniformly hidden.

### 1.5 Inconsistencies to close

1. Same concept, several glyphs (§1.2) and 49 duplicated path values.
2. Sprite exists but is barely used: 9 `<use>` vs hundreds of inline
   redraws; meshtabs.js and topology.js cannot reference it reliably
   because their markup is injected, so they redraw.
3. Size/stroke overrides per component (§1.3) against design-standard §5.
4. Text glyphs `✓ ✗ ⚠ ☰` as icons, against design-standard §5
   ("No emoji as UI icons").
5. `.iA` dead class; kebab filled while everything else is stroked.
6. No canonical glyph for several required actions (§8).

## 2. The standard

These rules restate design-standard §5 and make it enforceable. Where §5
and this document differ, this document wins for icons.

- **Grid:** every icon is drawn on `viewBox="0 0 24 24"`, stroke
  `currentColor`, `fill:none`, round caps and joins. Flag and brand
  artwork is exempt (design-standard §5) and is not an icon.
- **Stroke:** `1.9` everywhere (the `tokens.css:18` global). No component
  overrides stroke-width. The kebab keeps its filled dots as the single
  documented exception, because three 1.9-stroke circles at 16px read as
  noise; it is drawn once in the sprite, not per component.
- **Sizes, only these four:** 14 inline-in-text/badge, 16 buttons and
  table actions, 18 card headers and nav, 22 hero and empty-state. The
  `.i` `1.15em` rule (tokens.css:20) remains for icons inside running
  text only. 12/13/15/17/19/26px icon sizes are defects.
- **One glyph per concept:** a concept is defined once in the sprite as
  `#i-<name>` and referenced with `<use>`. Injected markup
  (meshtabs.js, topology.js) uses the same `<use>` reference; the sprite
  is in `index.html`, which hosts both. `ICO_*` constants are retired as
  their concepts move into the sprite; no new `ICO_*` is added.
- **Color:** icons inherit `currentColor`. The parent sets a token color:
  `--tx`/`--tx2` default, `--mu`/`--dim` secondary, `--ac` current
  selection and primary emphasis, `--ok`/`--wr`/`--er`/`--info` status
  only. No hex, no `hsl()` literal, no per-icon color class. An icon
  never carries meaning by color alone (§6).
- **No text glyphs:** `✓`, `✗`, `⚠`, `☰` are replaced by sprite glyphs
  (§8 lists which must be drawn). Until then they are known defects, not
  a pattern to copy.

Acceptance: a grep for `stroke-width` in component CSS returns only the
global rule and chart rules; a grep for duplicated icon `d=` values
returns zero outside the sprite.

## 3. Final set — actions

Canonical name, source glyph already in the repo, and the accessible
label in both languages. Labels are the button's `aria-label`; the icon
itself is decorative (§6).

| Name | Glyph source | EN label | FA label |
|---|---|---|---|
| `i-plus` | inline plus, index.html:1682 | Add | افزودن |
| `i-edit` | sprite `i-edit` | Edit | ویرایش |
| `i-trash` | sprite `i-trash` (retire `ICO_TRASH`) | Delete | حذف |
| `i-eye` | sprite `i-eye` | View | مشاهده |
| `i-eye-off` | eye with slash, index.html:3211 family | Hide | پنهان کردن |
| `i-copy` | inline copy, index.html:2977 | Copy | کپی |
| `i-search` | inline search, index.html:1570 | Search | جستجو |
| `i-refresh` | inline refresh, index.html:1518 | Refresh | تازه‌سازی |
| `i-expand` | sprite `i-expand` | Fullscreen | تمام‌صفحه |
| `i-kebab` | kebab, meshtabs.js:1377 (filled, §2) | More actions | اقدام‌های بیشتر |
| `i-lock` | sprite `i-lock` | Locked | قفل‌شده |
| `i-star` | sprite `i-star` | Recommended | پیشنهادشده |
| `i-sun` / `i-moon` | sprite | Light theme / Dark theme | پوستهٔ روشن / پوستهٔ تیره |

Row actions follow design-standard §6: view, edit, delete, then kebab for
the rest, end-aligned, 16px glyph in a 32px box (`--ctl-icon`), 44px on
coarse pointers. Delete is `--er` only on hover/focus, never permanently
red in a resting table.

## 4. Final set — status and states

| Name | Glyph source | Meaning | Token |
|---|---|---|---|
| `i-bolt` | sprite (retire `ICO_BOLT`) | benchmark, speed, backhaul | `--ac` or inherit |
| `i-alert` | sprite triangle | warning, error state | `--wr` / `--er` |
| `i-info` | sprite (retire `ICO_INFO`) | information, hint | `--info` |
| `i-bell` | `ICO_ALERT` bell, renamed | notifications | inherit, `--er` dot only |
| `i-empty` | `ICO_EMPTY` meshtabs.js:430 | empty state | `--dim` |
| `i-globe` | sprite (retire `ICO_GLOBE`) | region, public endpoint | inherit |
| `i-antenna` | sprite | signal, agent reachability | inherit |
| `i-agent` | `ICO_AGT` meshtabs.js:767 | agent | inherit |
| `i-tunnel` | `ICO_TUN` meshtabs.js:766 | tunnel | inherit |
| `i-server` | `ICO_SRV` app.js:1539 | core, host | inherit |
| `i-link` | `ICO_GRE` app.js:1540 | link, GRE | inherit |
| `i-users` | `ICO_USERS` app.js:6889 | members | inherit |
| `i-app` | `ICO_APP` app.js:6890 | application, artifact | inherit |
| `i-cloud` | `ICO_CLOUD` app.js:6879 | cloud endpoint | inherit |
| `i-bill` | `ICO_BILL` meshtabs.js:769 | billing, quota | inherit |

Status is never icon-only: a status icon always sits beside its text
label or badge (design-standard §6 badge), so `✓`/`✗` removal loses no
information. Pending/loading replaces the action icon with the spinner
(§8) and keeps the label, per design-standard §6.1. Disabled actions keep
their glyph at `--dim` with the visible reason required by the section
specs; the glyph does not change shape to signal disabled.

## 5. Per-section mapping

- **dashboard:** nav glyph, KPI chips at 18px (`--mu`, `--ac` only for
  the primary metric), `i-bell`, `i-search`, theme `i-sun`/`i-moon`.
  Charts and rings are not icons and keep their own rules.
- **agents:** `i-agent` identity, `i-antenna` reachability, row actions
  view/edit/delete/kebab, `i-plus` add-agent, `i-empty`/`i-alert` states
  with the copy keys from the state-copy document.
- **topologies:** node glyphs reuse `i-agent`/`i-server`/`i-globe` —
  the graph does not get its own drawing of a concept; `i-users` members,
  `i-tunnel` related tunnels, `i-kebab` card menu, `i-expand` graph
  fullscreen. Graph edge/node colors stay token-driven per the P0
  decision; icon stroke inside nodes is 1.9 at 16px.
- **tunnels:** `i-tunnel` identity, `i-bolt` benchmark recommendation
  chip (with `i-star` only for the recommended row, never both),
  `i-lock` encrypted, row actions as §3, disabled reason text beside
  the glyph.
- **cores:** `i-server` identity, `i-bolt` for ctunnel-first emphasis,
  `i-app` artifacts, `i-refresh` health re-check, install/update actions
  labelled in text, not icon-only.
- **benchmark:** `i-bolt` identity, `i-star` recommended, `i-alert`
  error state, `i-empty` unmeasured, pending spinner; measured values
  are numbers, never replaced by an icon.

Acceptance: each section's screenshots (screenshot pack) show only §3/§4
glyphs at §2 sizes; any other glyph in a section is a defect with an
owner in the fix queue.

## 6. Accessibility and labels

- An icon inside a labelled control is decorative:
  `aria-hidden="true"` and `focusable="false"` on the `<svg>`, always.
- An icon-only control has an `aria-label` in the active language from
  the §3 table (FA and EN are both required; a label present in only one
  language is a defect). `title` may repeat the label as a tooltip; it
  never substitutes for `aria-label`.
- A standalone meaningful icon (status, state illustration) is paired
  with visible text; if that is impossible it gets `role="img"` and an
  `aria-label` in both languages. Empty/error illustrations are
  decorative because the heading carries the meaning.
- Meaningful icons meet ≥3:1 against their background
  (design-standard §7); `--dim` is for decorative and disabled only.
- Focus is shown on the control, never by recoloring the glyph alone.

Acceptance: keyboard/screen-reader pass per section announces every
icon-only control by its §3 label in FA and in EN; no control announces
as "image" or by its glyph name.

## 7. RTL behaviour

- Directional glyphs mirror in RTL (`transform: scaleX(-1)` under
  `[dir="rtl"]`, applied by one utility class, not per component):
  back/next arrows, `i-tunnel` flow arrows, expand-to-side, logout,
  breadcrumb separators, pagination chevrons (§8).
- Never mirror: `i-search` (handle stays), `i-refresh` (rotation is
  time, not direction), `i-lock`, `i-eye`, `i-trash`, `i-edit`,
  `i-bolt`, `i-star`, `i-globe`, `i-antenna`, checkmarks, media
  play/stop (§8), and any glyph containing a letter or number.
- Icon+label order follows inline direction automatically; the gap is
  `--sp-2` (design-standard §4). No physical `margin-left/right` on
  icons.

Acceptance: FA screenshots of agents/tunnels tables show mirrored flow
arrows and unmirrored search/refresh; EN screenshots are the reference.

## 8. Gaps — glyphs that do not exist yet

No canonical glyph was found on `dev` for these required concepts. They
must be drawn in-repo on the §2 grid (no external set, per task rules)
and added to the sprite before the surfaces that need them ship:

| Missing | Needed by | Interim |
|---|---|---|
| `i-close` (×) | modal/agent detail drawer close, chip remove | text `×`/`✗` — defect |
| `i-check` | success, selected, measured | text `✓` ×19 — defect |
| `i-chevron-down` / `-end` | selects, accordions, pagination | CSS triangles / rotated glyphs |
| `i-filter` | filter bars (agents/tunnels/cores) | text label only |
| `i-menu` | mobile menu button | text `☰` — defect |
| `i-spinner` | pending/loading actions | button text change only |
| `i-download` / `i-upload` | core install, export | text label only |
| `i-play` / `i-stop` | tunnel start/stop (D9: overflow only, only with real Backend semantics) | not shipped |
| `i-eye-off` canonical | password/token visibility | inline variants |
| `i-sort` | not used — no sorting in any of the six sections in the current phase (manager sorting verdict, 2026-12-29) | not shipped, do not draw |

Drawing the required §8 glyphs — `i-sort` excluded, not used in this phase and not to be drawn — is Frontend #1 work under this standard; each lands as
one sprite symbol with a §3-style FA/EN label row added here in the same
PR. Until then, no surface may invent a local variant.

### 8.1 Agent detail drawer scoring (manager verdict, 2026-12-29)

Icon, typography and spacing inside the agent detail drawer are
scored in the separate submatrix in the iconography/typography
re-audit (#263 §4.1), denominator **8**, tally **0 pass / 6 partial /
2 fail of 8**, never summed with the main 48 or the #102 §7
acceptance denominator 5. All eight C1–C8 checks truly apply; none
is excluded or scored to fill the matrix. Only existing icons and
standard tokens are used (sizes 14/16/18/22, stroke 1.9,
`--fs-*`/`--lh-*`/`--sp-*`); no arbitrary new size or spacing value
is created for the agent detail drawer, and `i-sort` is not used in
this phase. Agents may not pass until all eight checks pass with
merged Frontend #1 implementation, QA verification and the real
defined agent detail drawer screenshot (0/109, no sign-off).

## 9. Migration order

1. Add §3/§4 glyphs missing from the sprite (`i-plus`, `i-copy`,
   `i-search`, `i-refresh`, `i-kebab`, `i-bell`, `i-empty`, `i-agent`,
   `i-tunnel`, `i-server`, `i-link`, `i-users`, `i-app`, `i-cloud`,
   `i-bill`) by moving the existing path data, unchanged.
2. Replace inline redraws and `ICO_*` uses with `<use>`; delete the
   constants. Target: duplicated icon `d=` count zero.
3. Remove component size/stroke overrides; keep the four §2 sizes.
4. Draw §8 glyphs except `i-sort` (not used this phase); replace text glyphs.
5. Re-shoot the screenshot pack; sign off per §5 acceptance.

Each step is a separate small PR; steps 1–2 change no pixels and need no
visual sign-off beyond the §2 grep acceptance.

## 10. Open items

- Whether the kebab filled exception (§2) survives, or it is redrawn
  stroked at 18px. Recommendation: keep filled, it is the one glyph
  where stroke fails at small size. Owner: senior manager.
- Whether `i-star` (recommended) and `i-bolt` (benchmark) may co-occur
  outside tunnels. Recommendation: no, one emphasis glyph per row.
  Owner: senior manager.
- Icon font vs sprite is settled: sprite only; no font, no external
  set. Recorded here so it is not reopened per section.
