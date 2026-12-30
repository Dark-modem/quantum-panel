# Quantum Panel — Design Standard

Status: normative for dashboard, agents, topologies, tunnels, cores and
benchmark. Companion: [`ui-audit.md`](./ui-audit.md) (evidence and findings).

This standard **codifies the system that already exists** in
`internal/panel/tokens.css` + `base.css` + `enterprise.css`. It does not
introduce a new visual identity. Where code and this document disagree,
this document wins for new work, and existing screens migrate section by
section (see audit §4). No page is rewritten by adopting this document.

## 1. Principles

1. **One color, one meaning.** Accent = primary action and current
   selection. Status colors = status only. Nothing else is colored to
   “look nice”.
2. **Quiet surfaces, loud data.** Black/white surfaces, sky-blue (آبی آسمانی) accent,
   tabular numbers. The one expressive element per screen is its data
   (chart, topology graph, benchmark result), not its chrome.
3. **One component per job.** One table, one modal, one button system,
   one selectable card, one filter dropdown, one empty/error/loading
   pattern — shared by all six sections. Section-local clones
   (`.mtb-*`, `.eng-*`, `.pbw-*`, `.topo-*` variants of the same job)
   are migration debt, not a pattern to copy.
4. **Tokens or it does not ship.** No hex, font-size, radius or spacing
   literals in component CSS/JS outside `tokens.css` (flag artwork in
   `topology.js` is the single documented exemption).
5. **Persian and English are both first-class.** Vazirmatn, logical
   properties (`margin-inline-*`, `inset-inline-*`, `text-align:start/end`),
   values in `<bdi>` where direction can flip.

## 2. Color

Identity: **dark = black/sky-blue, light = white/sky-blue.** The brand
color is **sky blue (آبی آسمانی)**. The default accent token is sky blue
(hue 202 in `tokens.css`); the dark fill and light-theme accent are
darkened there so accent text and white labels on the fill
stay at or above 4.5:1. User accent presets (`data-acc` in
`enterprise.css`) may re-hue the accent; components must therefore
reference accent tokens only and never
hard-code the brand color.

Source of truth: `internal/panel/tokens.css`. Key roles:

| Role | Tokens | Dark | Light |
|---|---|---|---|
| Page background | `--bg`, `--sidebar-bg` | `#09090b` | `#f2f2f2` / sidebar `#ffffff` |
| Surfaces | `--s1` card, `--s2` elevated/field, `--s3` hover/active, `--sunk` inset | `#121214` / `#18181b` / `#222226` | `#ffffff` / `#fafafa` / `#f4f4f4` |
| Borders | `--ln`, `--ln2`, `--ln3` | white 7% / 12% / `#27272a` | black 8% / 14% / `#e4e4e7` |
| Text | `--tx` titles/metrics, `--tx2` body, `--mu` labels, `--dim` captions, `--faint` timestamps | `#f4f4f5` → `#888893` | `#18181b` → `#686b72` |
| Accent (brand: sky blue / آبی آسمانی) | `--ac` text/rings, `--ac-fill` filled primary, `--ac-on` text on fill, `--ac-soft` tint | hsl(202 90% 65%), fill hsl(202 88% 38%) | hsl(202 88% 33%) for text and fill |
| Status | `--ok`, `--wr`, `--er`, `--info` (+ `-soft` tints, `-fill` solids) | green/yellow/red/sky text variants | darker text variants for ≥4.5:1 on tints |
| Secondary | `--sc` chart second series, `--gold` premium tier only | purple / champagne | purple / deep gold |

Rules:

- Tints are `color-mix(in srgb, var(--token) N%, transparent)` — never a
  new hex. White text sits only on `--ac-fill` or a `--*-fill`.
- All text ≥ 4.5:1 in both themes, including status text on its own tint.
- Status is never conveyed by color alone: badge/dot + text label.
- `--gold` means premium tier only; `--sc` means second data series only.
  Neither means warning/error/info.
- JS-injected styles must not carry dark-only fallback hexes
  (e.g. `#94a3b8`, `#12161f`); reference the token, with a token fallback
  if one is truly needed: `var(--mu, var(--dim))`.
- `theme-color` meta and chart series colors derive from the same tokens
  (dark background `#09090b`), not from a third navy.

## 3. Typography

Font: Vazirmatn (offline, `fonts.css`) with system fallbacks
(`--font-sans`); mono only for code/keys/commands (`--font-mono`).
Numbers in metrics, tables, IPs, ports and rates use tabular numerals.

| Token | Size / line-height / weight | Use |
|---|---|---|
| `--fs-h1` | 24 / 1.25 / 600 | Page title (one per screen) |
| `--fs-h2` | 19 / 1.3 / 600 | Major section title |
| `--fs-h3` | 16 / 1.35 / 600 | Card group / wizard step title |
| `--fs-h4` | 14 / 1.4 / 600 | Card title, modal title, table emphasis |
| `--fs-body` | 13 / 1.5 / 500 (15px ≤640px) | Body, controls, table cells |
| `--fs-small` / `--fs-caption` | 12 / 1.45–1.4 / 500 | Labels, hints, badges, table headers |

Rules:

- **Nothing below 12px.** 11px/11.5px meta text (tunnels/agents tables)
  migrates to `--fs-caption`. Half-pixel sizes (12.5/13.5/14.5px) are
  not a scale; pick the nearest token.
- Weights 400–700. 800 is not used; emphasis comes from size + `--tx`.
- One card-title style (`.card-title`, H4) for every section. Parallel
  classes (`.tc-title`, `.dcard-title`, `.mc-title`, `.ag-title`) converge
  to it; benchmark/topology hero titles use H3, not ad-hoc 18px/700.
- Button labels Title Case (EN) / sentence case descriptions; one action
  keeps one name from button → dialog → confirmation → toast.

## 4. Spacing, radius, elevation, motion

- Spacing scale (tokens): `--sp-1` 4, `--sp-2` 8, `--sp-3` 12,
  `--sp-4` 16, `--sp-5` 20, `--sp-6` 24, `--sp-8` 32, `--sp-12` 48.
  Component gaps/padding use these tokens. 6/10/14px values and
  `.u-mt-2/3/6/14`-style utilities are migration debt.
- Page rhythm: card gap `--sp-4`; card padding `--sp-4`; card header to
  body `--sp-3`; form field gap `--sp-3`; inline icon+label gap `--sp-2`.
- Radius: `--r-sm` 8 (chips, inputs-in-cards), `--ctl-r` 10 (all
  controls), `--r-md` 12 (cards), `--r-lg` 16 (modals, hero cards),
  `--r-xl` 20 (rare, large shells), pill `999px` (badges/dots only —
  `99px` is retired).
- Elevation: two levels only, `--lift-sm` and `--lift`. No glows, no
  hover lift. Glass (`--glass*`) is for topbar/overlays only and must
  respect `prefers-reduced-transparency` / `prefers-contrast`.
- Motion: `--dur-fast` .15s for hover/state, `--dur` .25s for
  enter/exit; transform/opacity only; fully off under
  `prefers-reduced-motion`. Motion explains a change; it never decorates.

## 5. Icons

- One icon set: inline SVG, 24×24 viewBox, stroke `currentColor`,
  round caps/joins. Default stroke-width **1.9** (the `tokens.css`
  global); do not override per component.
- Sizes (only these): **14** inline-in-text/badge, **16** buttons/table
  actions, **18** card headers/nav, **22** hero/empty-state. The `.i`
  1.15em rule is for icons inside running text.
- Same concept = same glyph everywhere (topology nodes, tunnel/link,
  agent/server, core/engine, benchmark/bolt, sliders, eye, pen, trash,
  kebab, copy, close). Redrawing a concept per section is a defect.
- Icon-only buttons: 32px box (`--ctl-icon`) on fine pointers, 44px
  (`--ctl-touch`) on coarse pointers, always with `aria-label` (not
  `title` alone) and a visible tooltip where the action is not obvious.
- No emoji as UI icons. Flag SVGs are artwork and exempt from token rules.

## 6. Components

### 6.1 Buttons

One system: `.quantum-btn` + `-primary` / `-secondary` / `-ghost` /
`-danger`. Height `--ctl-h` (36px; 44px coarse), radius `--ctl-r`,
padding `0 --ctl-px`, gap `--sp-2`, weight 600, label never wraps.

- One primary per card/dialog. Destructive actions use `-danger`
  (tinted, not solid red) and confirm in a modal that names the object.
- Dense table/toolbar actions may use **one** compact size: 30px height,
  12px label (today's `.u-btn-30`). 28px and padding-only xs variants
  retire. The same action keeps the same size in every section
  (“New Tunnel” is compact everywhere or full everywhere — pick compact
  in toolbars, full in empty states/heroes).
- Section-local buttons (`.eng-act`, `.mtb-act`, `.topo-inline-btn`,
  chart filter/legend buttons) migrate to `.quantum-btn` variants or to
  the icon-button / segmented-control patterns below.
- States: hover, active, `:focus-visible` (2px `--ac` outline, offset 2),
  disabled (`--ctl-disabled-opacity`, `not-allowed`, still readable
  label), loading (spinner replaces icon, label stays, button disabled).

Segmented control (chart range, density, theme): one pattern, selected =
`--ac-fill` + `--ac-on`, `aria-pressed` on each option.

### 6.2 Tables

One table: `.ent-tbl` inside `.ent-tbl-wrap`
(`role="region"`, `aria-label`, `tabindex="0"`).

- Header: `--fs-caption`, `--mu`, sentence case, **text only** (no icon
  per column). No sortable headers in any of the six sections in
  the current phase (manager sorting verdict, 2026-12-29): no
  `data-sort`/`aria-sort` sorting pattern, fixed section order
  only; a future review needs real-need evidence and a fresh
  verdict.
- Cells: `--fs-body`, row padding `--ent-tbl-py/--ent-tbl-px`
  (8/12px; compact density 4px vertical). Numeric columns use `.num`:
  end-aligned in LTR, mirrored correctly in RTL, tabular numerals.
  Mono columns (keys, IPs) use `.mono` + `dir="ltr"` + `<bdi>`.
- Row actions: right/end-aligned icon buttons (view/edit/delete + kebab
  for overflow), same order in agents, tunnels, topologies, cores
  artifact lists. Row click opens detail only where a visible view
  action also exists.
- Narrow screens: `.ent-stack` card mode with `data-label` on every cell
  (one attribute name; tunnels' `data-l` converges). No horizontal-scroll
  tables in the six sections; benchmark results stack like the rest.
- Pagination: one pager pattern (page size dropdown + prev/next +
  numbered pages), shared by agents/tunnels/topologies.
- Pending cell data (traffic totals still loading) shows a skeleton bar,
  not dimmed `—`; zero, empty and pending are three different states.

### 6.3 Modals and wizards

One modal: `.ent-modal-ov` + `.ent-modal` (+ `-h/-b/-f`), radius
`--r-lg`, overlay `--ent-modal-bg`, header H4 title + `.ent-x` close
(`aria-label="Close"`), body padding `--sp-4` gap `--sp-3`, footer
end-aligned: ghost Cancel, then primary confirm. Widths: 520px default,
640px for multi-field/wizard dialogs — as a modifier class, not a
per-id override. `.mtb-modal*` migrates to this system; there is one
“Add agent” flow.

- `role="dialog"`, `aria-modal="true"`, labelled by the title; focus
  moves in on open, returns to the invoker on close; Esc closes unless
  the dialog holds unsaved destructive input.
- Wizards (topology create, benchmark, agent enroll) share: stepper
  (numbered dots, done = check, current = accent fill), selectable cards
  (§6.5), summary block, Back (ghost, start-aligned) / Next-Create
  (primary, end-aligned), disabled Next only with an inline reason.
- Consent/safety copy (benchmark endpoints, token shown once) uses the
  warning pattern (§6.7), never plain hint text.

### 6.4 Forms

- Field = `.fg` wrapper: `.qs-label` (12px, 600, `--tx2`) above,
  `.quantum-input` / `.quantum-select` (height `--ctl-h`, radius
  `--ctl-r`, `--field` background, `--ln` border), `.qs-hint` below
  (12px, `--dim`) for help only.
- `.quantum-select` is the select; custom dropdowns (`.mtb-cdd`,
  `.topo-dd`) are reserved for filter bars with icons/counts and must
  implement listbox keyboard behavior + `aria-expanded`. Filter bars
  (search + dropdowns + clear) are one shared pattern across
  agents/tunnels/topologies/cores, including the search input style.
- Error: message under the field in `--er`, `aria-invalid="true"`,
  `aria-describedby` to the message, border `--er`. Toasts confirm
  success; they are not the only place an error appears. Banners
  (`.xr-err`) are for page-level load failures with a Retry action.
- Checkbox/radio 18px, `accent-color:--ac-fill`, label row ≥44px on
  coarse pointers. Required fields marked in the label, not by color.

### 6.5 Selectable cards, badges, status

- Selectable card (agent role, topology, endpoint, core/method):
  border `--ln`, radius `--r-md`, padding `--sp-3`; hover border
  accent-30; selected border `--ac` + `--ac-soft` tint + check indicator;
  disabled dimmed with reason text. Implemented as `<button
  aria-pressed>` or real radio inputs — one behavior, keyboard included.
  `.pbw-card`, `.mtb-agent-card`, `.tu-pick` converge here.
- Status badge: `.badge` + `.ok/.err/.warn/.info/.dim`, dot + label,
  12px/600, pill radius. Engine states map once: active = ok,
  installed = info, stopped = warn, not-installed = dim. Dots outside
  badges (`.li-dot`, `.live-dot`) use the same status tokens.
- KPI/stat: label `--fs-caption` `--mu` uppercase-tracked only for
  eyebrow labels; value H3/H2 `--tx` tabular; sub-caption `--dim`.
  Dashboard cards, topology hero stats, agent/tunnel header stats and
  benchmark summary all use this one pattern.

### 6.6 Cards and page layout

- Card: `--s1` background, 1px `--ln`, radius `--r-md`, padding
  `--sp-4`, header row (H4 title + optional icon chip 18px + actions
  end-aligned). `.tunnel-card`, `.ent-card`, `.eng-card`, `.dkpi`,
  `.dsum` converge to this shell with content modifiers only.
- Content max width `--ent-w-page` (1180px); sidebar `--ent-w-sidebar`.
  No horizontal scroll at 375px; headers and toolbars wrap.
- Density (`data-dens="compact"`) changes table cell padding only,
  never control height or font size.

### 6.7 Empty, error, loading, warning

One pattern each, from `enterprise.css`:

- **Loading:** `.ent-skel` skeleton matching the final layout (cards,
  table rows) or `.ent-spinner` inside the control that triggered it.
  No bespoke skeletons (`.eng-skel-*` migrates). Initial `—`
  placeholders are not a loading state.
- **Empty:** `.ent-empty` — icon 22px, H4 title saying what is missing,
  one sentence saying what to do next, primary CTA where an action
  exists (“No agents enrolled yet” + Add agent). Filtered-empty is a
  different message with Clear filters.
- **Error:** `.ent-empty.ent-error` for failed loads (title, plain
  cause, Retry button); field errors per §6.4; page banner only when
  the whole section failed. Before setup completes, nothing is red.
- **Warning/consent:** tinted `--wr-soft` box, `--wr` icon+title,
  body `--tx2`; token-once and benchmark-consent copy use this, not
  `.qs-hint`. Success/info use the same box with `--ok`/`--info`.
- **Unmeasured/pending results** (benchmark): explicit row state
  (“Not measured”, dim badge) — never ranked, never shown as 0.

## 7. Accessibility & RTL checklist (per screen)

- Focus-visible on every interactive element; logical tab order;
  dialogs trap and restore focus; menus/dropdowns are keyboard operable.
- Touch targets ≥44px on coarse pointers (base.css rule is normative).
- Contrast ≥4.5:1 text, ≥3:1 large text/icons that carry meaning.
- `prefers-reduced-motion`, `prefers-reduced-transparency`,
  `prefers-contrast` honored; no information by animation alone.
- RTL: logical properties only; icons that imply direction (back,
  next, arrows) mirror; numbers/IPs/keys stay LTR inside `<bdi>`.
- Every icon-only control has an accessible name in both languages.

## 8. Token ownership & change process

- `internal/panel/tokens.css` is the **only** design-token file. It is
  embedded/served by `main.go` and loaded before `base.css` and
  `enterprise.css` in `index.html`. Token changes land there, with both
  themes updated together and contrast re-checked.
- `internal/panel/design-system.html` is an unshipped preview (not in
  the embed list or routes) and currently contradicts tokens (caption
  11px, sprite-icon rule). It is not a source of truth. A later task
  should either wire it up as a living reference generated from the
  real components or delete it; this docs task does not modify it.
- New component CSS goes in `enterprise.css` (shared) — not in
  JS-injected `<style>` blocks (`meshtabs.js`, `app.js`) and not in the
  inline `<style>` in `index.html`. Existing injected styles migrate
  out section by section.
- Guardrails for implementation phases: tests/lint for (a) no hex
  outside `tokens.css` except flag artwork, (b) no font-size <12px,
  (c) no new section-local clone of a §6 component.

## 9. What this standard does not change

- No page rewrites, no layout re-architecture, no behavior changes.
- `app.js`, `index.html`, `enterprise.css` are untouched by the docs PR
  that introduces this standard; migration happens in later, separately
  reviewed PRs per section (audit §4).
