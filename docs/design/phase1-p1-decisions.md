# Phase 1 — P1 design decisions

Final UI/UX decisions for every P1 gap in
[dashboard-gap-review.md](./dashboard-gap-review.md) (G5–G14) and
[sections-gap-review.md](./sections-gap-review.md) (A2–B3): 22
decisions. P0 decisions are separate
([phase1-p0-decisions.md](./phase1-p0-decisions.md)) and are not
repeated here. Criteria references are to
[phase1-acceptance.md](./phase1-acceptance.md) §1 (sky-blue tokens),
§2 (component matrix), §3 (dashboard), §4 (five sections). Each
decision is final: **Decision** (chosen option, exact values),
**Change** (implementation owner work), **Test** (acceptance).

## Dashboard (G5–G14)

### G5 — Shell widths, padding, card gap/radius

- **Decision:** tokens win, no exception. Sidebar
  `--ent-w-sidebar` 232px with `border-inline-end`; page max-width
  `--ent-w-page` 1180px, padding `--sp-4` block / `--sp-4` inline
  (16px), bottom `--sp-6`; grid gap `--sp-4`; card radius
  `--r-md` 12px, padding `--sp-4`. Summary cards same shell.
- **Change:** replace 248px/`border-right`, `20px 24px 72px`,
  12px gap, `--r-lg`+18px and `11px 14px` literals with tokens.
- **Test:** computed styles at 1440/1024/768/375 match §3.1; no
  horizontal scroll (§3.6 screenshots).

### G6 — KPI breakpoints and value size

- **Decision:** viewport outcome is fixed: 1440→4 across,
  1024→4, 768→2×2, 375→1 column. With G5 widths, container
  breakpoints become 1100px→span 6 is deleted; use container
  ≤820px → 2×2 (span 6), ≤480px → 1 column (span 12). One KPI
  value size: `--fs-h2` at ≥768px, `--fs-h3` below; shared
  baseline via equal-height rows, label `--fs-sm` `--mu`.
- **Change:** retune container queries to 820/480; delete
  20/26/32/34px per-card sizes.
- **Test:** §3.6 screenshots four widths, both themes; baselines
  aligned in each row.

### G7 — Chart series tokens, axis, height

- **Decision:** series 1 `--sc1`, series 2 `--sc2`, read from
  computed style at render; axis labels `--mu` 12px; chart
  min-height 240px, 180px at ≤640px; legend dot+label kept.
- **Change:** delete `#38bdf8`/`#a66bfa` and palette hexes from
  `app.js`; axis fill `--tx`→`--mu`; JS height 260→token steps.
- **Test:** grep series hex in `app.js` = 0; 375px screenshot.

### G8 — Dashboard CSS out of JS strings

- **Decision:** all dashboard component CSS moves to the
  stylesheet layer on `--sp-*`/`--fs-*`/`--r-*`/color tokens; JS
  keeps state/classes only. No 6/10/11/14px spacing, no
  half-pixel font sizes, no hex in moved CSS.
- **Change:** extract ~200 injected rules; map literals to
  nearest token (6→8 `--sp-2` for gaps, 10→8,
  11→12 `--sp-3`, 14→16 `--sp-4`; 12.5→12, 15→14 `--fs-h4`).
- **Test:** §3.5 grep passes for dashboard files; computed styles
  unchanged except tokenized values.

### G9 — Button disabled/loading, sizes

- **Decision:** two heights only: 36px default, 30px compact.
  Disabled: opacity `--ctl-disabled-opacity`, `cursor:
  not-allowed`, no hover change, not focusable when natively
  disabled. Loading: 16px spinner replaces icon, label
  unchanged, `aria-busy="true"`, width fixed to pre-loading
  width, clicks ignored. Ghost label `--tx2`; danger hover
  border `--er-b45`, bg unchanged.
- **Change:** add disabled/loading rules; retire `.u-btn-28`,
  `.u-btn-xs`, `.u-btn-input-h` (38px) → map call sites to
  36/30; fix ghost/danger per §2.1.
- **Test:** state row screenshot (normal/hover/focus/disabled/
  loading) dark+light; grep retired classes in dashboard = 0.

### G10 — Table header and numeric alignment

- **Decision:** header 12px/500 sentence case `--mu`; numeric
  cells `text-align:end`, tabular numerals; row hover `--s2`
  dark / `--s3` light. Every table wrap: `role="region"`,
  `aria-label` (section name, active language), `tabindex="0"`.
- **Change:** shared table CSS per §2.2; wrap all dashboard
  tables; keep `aria-sort` + stacked `data-label` mode.
- **Test:** FA/EN table screenshots; keyboard reaches wrap then
  row actions in DOM order.

### G11 — Form error ARIA

- **Decision:** error = `--er` border, 12px `--er` message below
  field replacing hint (never stacked), `aria-invalid="true"`,
  `aria-describedby` → message id; submit focuses first error;
  single focus treatment = §2.5 ring shadow only (delete extra
  outline offset). Disabled field: `--s2` bg, `--mu` text;
  loading field: spinner inline-end, value kept.
- **Change:** wire all dashboard/settings forms; one focus rule.
- **Test:** submit-invalid screenshot; screen-reader name +
  description announced; disabled/loading field shots.

### G12 — Chart range filter pattern

- **Decision:** range segment is the shared §2.6/§2.1 selected
  pattern, not its own dialect: selected `--ac-fill` bg +
  `--ac-on` text (sky-blue §1), unselected transparent `--tx2`,
  hover `--s2`, height 30px, radius `--r-sm`, `aria-pressed`
  kept. No count badge/Clear for range (documented exemption).
- **Change:** delete neutral `color-mix` override, 32px height,
  7/8px radii.
- **Test:** selected/hover/focus screenshots dark+light; tab
  order range → legend.

### G13 — RTL bidi and logical properties

- **Decision:** every number/IP/rate/hostname in dashboard is
  wrapped in `<bdi>` with tabular numerals, both languages;
  physical `text-align:right/left`, `border-right` in dashboard
  CSS become `start/end`, `border-inline-end`. Traffic values
  keep `direction:ltr` inside `<bdi>` only.
- **Change:** markup + CSS sweep of dashboard section only.
- **Test:** FA/EN 1440/375 screenshots; mixed Persian label +
  IP renders without reordering.

### G14 — Heading structure

- **Decision:** one `<h1>` per screen, 24px `--fs-h1`; shell
  topbar title is not an h1 (demote to `p`); dashboard card
  titles are `<h4>` 14px `--fs-h4`; 15px titles unify to h4.
- **Change:** semantic elements in shell + dashboard; no visual
  change beyond token size.
- **Test:** heading outline per screen has exactly one h1;
  computed card-title size = `--fs-h4`.

## Agents (A2–A3)

### A2 — `.mtb-*` dialect retirement (agents)

- **Decision:** agents table = shared §2.2 table, filter =
  shared §2.6 dropdown, pager = §2.1 compact buttons with
  disabled ends unfocusable, badges ≥12px dot+text. `.mtb-cdd`
  deleted; hex fallbacks deleted, token colors only.
- **Change:** map `.mtb-*` 1:1 onto shared components in
  `meshtabs.js`; 11/11.5px → 12px minimum everywhere.
- **Test:** grep `.mtb-cdd` = 0, font-size <12px in agents CSS
  = 0; keyboard pager test.

### A3 — Agents stacked table ≤640px

- **Decision:** ≤640px stacked-card mode, `data-label` on every
  cell (active-language label), filter bar wraps (no horizontal
  scroll), long names/keys ellipsis with `title`, primary CTA
  full-width reachable at 375px.
- **Change:** add `data-label` rendering + stacked CSS reuse;
  filter row wrap.
- **Test:** 375px FA/EN screenshots populated + filtered-empty.

## Topologies (T2–T4)

### T2 — Hero stats and detail header

- **Decision:** hero stats use shared §2.3 KPI/stat component,
  equal row heights, gap `--sp-4`; detail title one `<h1>`
  24px; status badge from shared mapping dot+text; header
  actions §2.1 (primary 36px, secondary/ghost beside it).
- **Change:** replace `.topo-hero`/`.mtb-agstatbig` markup and
  10/18px gaps; card titles `--fs-h4` everywhere.
- **Test:** detail screenshots 1440/768/375; stats 2×2 at 768.

### T3 — Wizard selectable cards and stepper

- **Decision:** one shared selectable-card + stepper for
  topologies and benchmark: selected = `--ac` border 2px +
  check icon + `aria-pressed`/radio semantics, distinguishable
  without color; Next disabled with visible reason text under
  footer; Back/Next labels stable all steps; country picker =
  shared §2.6 dropdown.
- **Change:** retire `.tu-cards`/`.tu-pick-ok`/`.topo-dd-*`
  dialects onto shared components.
- **Test:** wizard step screenshots; keyboard-only completion;
  grayscale selected check.

### T4 — Per-card topology errors

- **Decision:** list, detail and graph errors are per-card
  `.ent-empty.ent-error` with Retry; a failed graph never blanks
  the page or other cards; empty detail sub-list keeps header +
  stats visible. Page banner `#topologyError` deleted.
- **Change:** error state per card + Retry refetch per card.
- **Test:** forced-failure screenshot per card; Retry refetches
  only that card.

## Tunnels (U2–U3)

### U2 — Tunnels table metrics and badges

- **Decision:** shared §2.2 table metrics with zero section
  overrides; badges 12px dot+text; numeric `text-align:end`
  logical; row icon actions 32px, ≥44px coarse pointer, named
  in active language; no `.mtb-act`.
- **Change:** delete `.mtb-tun-tbl` override block and 11px
  badge rules; logical alignment sweep.
- **Test:** FA/EN table screenshots; grep overrides = 0;
  coarse-pointer touch-target check.

### U3 — Tunnels state distinction

- **Decision:** four distinct states per §2.2: loading =
  skeleton rows at final height; empty = empty pattern + Add
  CTA; filtered-empty = empty pattern + Clear filter; error =
  per-card error + Retry. Pending cell opacity pattern deleted.
  Row action: inline spinner, no layout shift; failed action
  returns row to prior state + inline error, never stuck.
- **Change:** state rendering in tunnels list; remove
  `.mtb-pending`.
- **Test:** state screenshots (empty/filtered/error/loading/
  failed start-stop) one theme/language (§4.6).

## Cores (C1–C3)

### C1 — `.eng-*` dialect retirement

- **Decision:** one shared card shell (padding `--sp-4`, radius
  `--r-md`), §2.1 button variants only, `.ent-skel` skeleton at
  final card height; grid 3/2/1 columns at 1440/768/375, equal
  heights per row.
- **Change:** retire `.eng-card`/`.eng-act`/`.eng-skel-*` and
  `.mtb-eng-card` onto shared components.
- **Test:** grid screenshots 1440/768/375; grep `.eng-act` = 0;
  no reflow when data lands.

### C2 — Four-state badge mapping

- **Decision:** one shared mapping table in code:
  active = `--ok` dot + "Active/فعال", installed = `--ac` dot +
  "Installed/نصب‌شده", stopped = `--wn` dot + "Stopped/متوقف",
  not-installed = `--mu` hollow dot + "Not installed/نصب‌نشده";
  text always present, distinguishable without color. Filter
  chips selected = `--ac` border + `--ac` text (§1/§2.6). Gold/
  purple never encode status.
- **Change:** single mapping used by card, list and chips;
  delete split rendering.
- **Test:** all-four-states + chip row screenshot dark/light;
  grayscale still distinguishable.

### C3 — Artifact/checker sub-lists

- **Decision:** artifact and checker lists are shared §2.2
  table/rows with header metrics, stacked `data-label` ≤640px;
  checker states: not-run = empty pattern + Run CTA, all-passed
  = `--ok` badge summary, failed = `--er` badge + plain-language
  failing check (fa/en), raw codes only in expandable detail,
  never title; load error = `.ent-empty.ent-error` + Retry;
  search = §2.6 pattern with clear button.
- **Change:** replace div rows and inline Retry blocks; search
  component swap.
- **Test:** artifact + checker screenshots incl. not-run,
  failed check, load error with Retry.

## Benchmark (B2–B3)

### B2 — `.pbw-*` dialect retirement

- **Decision:** shared stepper + selectable-card (T3 rules);
  stepper fits 375px without horizontal scroll (compact labels
  ≤640px); progress = `--ac` fill on `--s2` track, tabular %
  and phase named in text; Cancel = §2.1 secondary, disabled
  only while cancel in flight; consent text body size ≥12px
  `--mu`, never fine print; hints split: help `--mu` 12px,
  status uses state pattern, unavailable uses B3/P0 state.
- **Change:** retire `.pbw-steps`/`.pbw-card`/`.pbw-hint`
  multi-use onto shared components.
- **Test:** wizard + running screenshots; 375px stepper no
  scroll; cancel state check.

### B3 — Benchmark empty/history states

- **Decision:** no-history = empty pattern + Run benchmark CTA
  (card never hidden); pre-run results = empty pattern;
  run/poll error = inline error + Retry with partial results
  kept visible and labeled "Partial/ناقص"; unavailable
  measurement uses the P0 unmeasured state, not a hint line.
- **Change:** state rendering for history/results cards.
- **Test:** no-history, pre-run, failed-run-with-partial
  screenshots.

## Implementation sequence

1. Shared foundations first: G9 buttons, G10 table, G11 form,
   G5 shell tokens, C2 badge mapping — every section consumes
   these.
2. Dashboard skeleton: G8 CSS extraction, then G6, G7, G12,
   G13, G14 on the extracted CSS.
3. Dialect retirements per section: A2, U2, C1, B2, T3
   (shared selectable-card/stepper lands with T3+B2 together).
4. State completeness: U3, T4, B3, C3, A3, T2.
5. QA sign-off per §3.6/§4.6 screenshot plan in
   sections-gap-review; no section ships with a P1 decision
   unimplemented or untested.
