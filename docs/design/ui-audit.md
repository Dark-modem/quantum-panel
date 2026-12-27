# Quantum Panel — UI Audit (first task)

Status: audit only. No page rewrite is proposed in this document.
Scope: **dashboard, agents, topologies, tunnels, cores, benchmark** only.
Baseline audited: `Dark-modem/quantum-panel` branch `dev` at `ed54b43`
(`feat(ui): engine state model — active/installed/stopped/not-installed`).

Companion document: [`design-standard.md`](./design-standard.md).

## 1. How the six sections are built today

| Section | Entry point in code | Main renderers / styles |
|---|---|---|
| Dashboard | `#tab-dashboard` (`internal/panel/index.html:1589`) | KPI/summary cards in `index.html`; chart and summary rendering in `app.js`; card styles split between the inline `<style>` in `index.html` and `enterprise.css` |
| Agents | `#tab-magt`, injected at runtime (`internal/panel/meshtabs.js:41`, `:2280`, `:2798`) | `meshtabs.js` list/detail/modals, plus a second injected style block in `app.js` (e.g. `.mtb-agent-card`, `#mtbAgentModal` around `app.js:12163` and `app.js:12464`) |
| Topologies | `#tab-tunnel` (`index.html:1676`), list card `#topologyListCard`, detail/graph in the same tab | `topology.js` (graph, wizard, flags), topology list/table styles in `enterprise.css` (`.topo-*`) |
| Tunnels | Two surfaces: `#tunnelsListCard` inside `#tab-tunnel` (`index.html:1775`) and the runtime `#tab-mtun` table (`meshtabs.js:1319`–`:1430`) | `meshtabs.js` (`.mtb-tun-tbl`, detail, weight/delete modals), `tunnel_overview.js`, legacy tunnel cards in `app.js` |
| Cores | `#tab-cores` (`index.html:2081`), `#engList`, `#engArtCard`, `#chkCard`, detail `#coresDetail` | `app.js` engine cards/artifact/checker rendering (`.eng-card`, `.eng-act`, `.eng-skel-*` around `app.js:13415`–`:13643`); styles in `enterprise.css` and injected styles in `app.js` |
| Benchmark | `#tab-benchmark` (`index.html:3106`), `#benchWizard`, `#benchHistCard` | `app.js` pair-benchmark wizard (`.pbw-*`, around `app.js:9760`–`:10251`), history/results tables `.ent-tbl.bench-results`; styles in `enterprise.css` (`.bw-*`, `.pbw-*`) |

Shared foundation that already exists and should be kept:

- `internal/panel/tokens.css` is the real token file: it is embedded and
  served (`internal/panel/main.go:32`, `:792`) and loaded second in
  `index.html:13`–`:16` (`fonts.css` → `tokens.css` → `base.css` →
  `enterprise.css`). It already defines dark black/sky-blue and light
  white/sky-blue surfaces, one sky-blue (آبی آسمانی) brand accent
  (current token hue 217), status colors, type scale, spacing
  scale, control geometry and radius scale.
- `internal/panel/base.css` holds shared utilities, the `.badge` component,
  generic `.btn`/`button`, focus-visible and reduced-motion guards, and the
  coarse-pointer 44px touch-target rule.
- `internal/panel/design-system.html` is a preview page, **not** part of the
  shipped panel: it is absent from the `//go:embed` list and routes in
  `main.go`, and nothing in the repo references it. It also contradicts the
  tokens in places (see §3.6). It must not be treated as the source of truth;
  `tokens.css` is.

## 2. Cross-cutting findings

Severity: **H** = users see two different products; **M** = visible
inconsistency inside one workflow; **L** = polish / future-proofing.

### 2.1 Tables — four table dialects (H)

1. `.ent-tbl` in `enterprise.css:20`–`:42` is the intended standard: wrapped
   in `.ent-tbl-wrap` (scroll region, `role="region"`, `tabindex="0"`),
   numeric cells right-aligned with tabular numerals, sortable headers
   (`enterprise.css:468`–`:473`), and a stacked-card mode `.ent-stack`
   below the breakpoint (`enterprise.css:477`–`:482`).
2. Agents uses `.ent-tbl` correctly (`meshtabs.js:2810`, `:2860`), but its
   header cells use `.mtb-th` with an icon in every column
   (`meshtabs.js:2785` area), while benchmark results headers are plain text
   (`app.js:10200`, `:10468`). Same component, two header treatments.
3. Tunnels (runtime tab) layers `.mtb-tun-tbl` overrides on `.ent-tbl`
   (`meshtabs.js:581`–`:607`): centered numeric columns (the base table
   right-aligns them), duplicated rules for `.mtb-topobadge` font-size
   (11.5px at `:598`, then 11px at `:601`), and its own mobile stacking
   (`:607`) that duplicates `.ent-stack` with different padding/labels
   (`data-l` vs `data-label`).
4. Topologies list is a real `<table>` (`#topologyListTable`,
   `index.html:1722`) but styled by the `.topo-list-*` family in
   `enterprise.css` instead of `.ent-tbl`, with icon+label headers and a
   pager (`.mtb-pager`) borrowed from meshtabs.
5. The legacy tunnels list inside the topology tab is not a table at all:
   `.tnl-head` + `#tunnelsList` divs (`index.html:1775`–`:1793`), so it has
   no column semantics, no sort, and different row rhythm from `#tab-mtun`.
6. Cores has no table for its main list (`.eng-card` grid), but artifact and
   checker sub-lists render table-like rows from `app.js`; benchmark history
   and results are `.ent-tbl.bench-results` with `min-width:620px`
   (`enterprise.css:475`), i.e. horizontal scroll instead of stacking.

### 2.2 Icons — inline SVG everywhere, three size systems (H)

- The stated rule in `design-system.html` (“SVG sprite `#i-*` in
  `index.html`”) is not what the code does: sprite references are rare
  (a handful of `#i-` uses), while the six sections inline their SVGs
  directly — nav (`index.html:1518`–`:1532`), dashboard chips, topology
  headers, `MTB_ICO.*` strings in `meshtabs.js`, wizard icons in
  `topology.js`, `.pbw-*` icons in `app.js`.
- `tokens.css` sets a global `svg` stroke of 1.9 and `.i` at 1.15em, but
  component CSS overrides size/stroke per place: observed icon boxes of
  11/12/13/14/15/16/17/18/19/20/22/24/26px and stroke-widths
  1.6/1.7/1.8/1.9/2/2.2/2.5/3 across `index.html`, `app.js`, `meshtabs.js`,
  `enterprise.css`. The same concept (e.g. topology nodes, link/chain,
  sliders) is redrawn at different sizes in dashboard, topology header,
  tunnels table and benchmark stepper.
- Icon-only actions are inconsistent: tunnels rows use `.mtb-act`
  (eye/pen/trash + kebab, `meshtabs.js:1371`–`:1377`) with `title` only on
  some, `aria-label` only on the kebab; cores uses text buttons
  (`.eng-act` Details/Install/Manage); topology uses `.topo-inline-btn` /
  menu items. Touch size therefore differs per section (base.css forces
  44px only on coarse pointers).
- Flag SVGs in `topology.js` legitimately contain many hard-coded hex
  colors; they are artwork, not UI color, and should be exempted explicitly
  in the standard so token linting does not chase them.

### 2.3 Modals — two modal systems plus wizards (H)

- System A: `.ent-modal-ov/.ent-modal/.ent-modal-h/.ent-modal-b/.ent-modal-f`
  (`enterprise.css:56`–`:70`), used ~20 times in `index.html` (agent add /
  token / tunnel-create dialogs at `index.html:3627`–`:3719` are examples),
  with `.ent-x` close buttons.
- System B: `.mtb-modal-ov/.mtb-modal/.mtb-x/.mtb-form/.mtb-acts`, defined in
  the injected style block in `meshtabs.js:525`–`:538` (520px width,
  16px radius, own overlay blur/animation), used for agents add/update/
  delete and tunnel weight/delete (`meshtabs.js:1830`–`:1881`, `:2410`–
  `:2435`). `app.js` then re-overrides `#mtbAgentModal .mtb-modal` to 640px
  (`app.js:12464`).
- The same user task exists in both systems: “Add agent” is an `.ent-modal`
  in `index.html:3643` and an `.mtb-modal` wizard in `meshtabs.js:2425`,
  with different fields, labels and footer button order.
- Overlay treatment differs: `.ent-modal` uses `--ent-modal-bg`
  (rgba(0,0,0,.55)); `.mtb-modal-ov` uses rgba(0,0,0,.45) + blur(9px).
  Radius, padding (14/16px vs 16/18px) and close-button style (`.ent-x`
  text × vs `.mtb-x` float) also differ.
- Benchmark and topology creation are multi-step wizards (`.pbw-steps`,
  `.tu-cards`/`.mtb-wstep`) rather than modals; their step dots, selected
  cards (`.pbw-card.on`, `.mtb-agent-card.on`, `.tu-pick.on`) are three
  separate implementations of “pick one card”.

### 2.4 Buttons — one primary system, three escape hatches (M)

- Intended system: `.quantum-btn` + `-primary/-secondary/-ghost/-danger`
  (`tokens.css`, control height `--ctl-h:36px`, radius `--ctl-r:10px`),
  plus generic `.btn`/`button` in `base.css`. Both define the same variants
  with slightly different hover/active behavior (`.btn` scales to .97 on
  active; `.quantum-btn` does not).
- Size escape hatches: `.u-btn-30` (30px), `.u-btn-28` (28px) and
  `.u-btn-xs` (padding-only) in `base.css`, used heavily in dense areas
  (e.g. “New Tunnel” is `.quantum-btn-primary.u-btn-30` in
  `index.html:1763`/`:1780` but full-height primary in `meshtabs.js:1323`
  and `index.html:1740`). The same action therefore has two heights.
- Section-local buttons: `.eng-act` / `.eng-act.pri` / `.eng-act.danger`
  (cores), `.mtb-act` icon buttons (agents/tunnels), `.topo-inline-btn`,
  `.chart-filters button`, `.lg-item`, `.pbw-card`, `.mtb-cdd-btn` filter
  dropdowns. Each re-implements height, radius, hover and disabled states.
- Primary-action discipline is mostly good (one primary per card), but
  dashboard chart filters, benchmark stepper and cores cards each introduce
  their own “selected” treatment (filled accent, accent border + tint,
  check badge) for the same meaning.

### 2.5 Forms — labels, hints and validation drift (M)

- Three field wrappers: `.fg` + `.qs-label` + `.qs-hint` (index/topology),
  `.mtb-field`/`.mtb-form` with bare `<label>` (meshtabs), and
  `.ent-label`/`.ent-help`/`.ent-err-text` (enterprise/design-system).
  `.quantum-input` is the common input; `.quantum-select` exists in
  `tokens.css` but is effectively unused — selects are styled ad hoc or via
  custom dropdowns (`.mtb-cdd-*` in agents/tunnels filters,
  `.topo-dd-*` in topology).
- Hint text (`.qs-hint`) is used for three different jobs: field help,
  section explanation, and empty-state guidance (100+ uses in
  `index.html` alone), so users cannot tell “optional detail” from
  “you must do this next”.
- Validation feedback differs: inline `.xr-err` banner (topology,
  `index.html:1677`), `.warnbox`, `.ag-warn` (token warning), toast via
  `mtbToast` (meshtabs), `.pbw-hint[role=status]` (benchmark), and disabled
  Next buttons with focus-jump (agent wizard, `meshtabs.js:2577`–`:2634`).
  There is no single field-error pattern (message under field +
  `aria-invalid` + describedby).
- Search fields: cores search is a bare `<input type="search">` inside
  `.eng-search` (`index.html:2089` area, no `.quantum-input`), while
  agents/tunnels/topology searches use `.quantum-input` with icon
  affordances from `.mtb-search`/topology toolbar.

### 2.6 Color — tokens exist, leakage is in JS-injected styles (M)

- `tokens.css` already implements the target identity: dark `--bg:#09090b`
  with sky-blue brand accent (current token hue 217); light
  `--bg:#f2f2f2`, white `--s1`, same accent.
  Status colors have text and fill variants with documented contrast.
- Leakage: hard-coded hex outside `tokens.css` concentrates in
  JS-injected style blocks — `meshtabs.js` fallbacks such as `#94a3b8`,
  `#cbd5e1`, `#12161f`, `#161b26` (dark-only values that will be wrong in
  light theme if a token is ever missing), `app.js` chart/status hexes
  (`#38bdf8`, `#a66bfa`, `#34d399`, `#f59e0b`), and `index.html` theme-color
  `#0a0e17` which matches neither `--bg` value. `enterprise.css` is
  comparatively clean (mostly `#fff` on accent fills).
- Accent presets (`enterprise.css:247`–`:262`: indigo/violet/rose/emerald/
  teal/orange via `data-acc`) mean sky blue is only the default brand
  accent. Components must therefore never hard-code the brand color;
  several dashboard chips
  (`.ic-ac`, `.c-ac`, `.sw-ir/.sw-fo`) and chart series colors need checking
  against preset changes in the implementation phase.
- Gold (`--gold`) and purple secondary (`--sc`) are used for premium/chart
  meanings; in cores/benchmark they can read as status. The standard
  reserves them explicitly.

### 2.7 Typography — scale exists, half-pixel drift (M)

- Token scale: H1 24 / H2 19 / H3 16 / H4 14 / body 13 / small+caption 12,
  Vazirmatn (`fonts.css`), tabular numerals for metrics.
- Drift: `enterprise.css` alone has ~124 `font-size:12px` literals plus
  12.5px (40), 13px, 13.5px, 14.5px; `app.js` injected styles use
  12.5px/13px as the de-facto body size; `meshtabs.js` uses 11px/11.5px in
  table badges/meta, below the stated 12px minimum; `quantum-mesh.css`
  has 10px/11px. `design-system.html` even documents “caption 11” while
  `tokens.css` says caption is 12 and the project minimum.
- Weights: tokens define 500/600, but components use 700/800 for titles
  (`.u-fw-700`, `.mtb-tunhead .dcard-title` 18px/800, benchmark
  `.tc-title.u-fs-18.u-fw-700`), so card titles render at 14/16/18px
  depending on section (`.card-title`, `.tc-title`, `.dcard-title`,
  `.mc-title`, `.ag-title` are parallel classes).

### 2.8 Spacing & radius — 4/8 grid in name, 6/10/14 in practice (M)

- Token spacing: 4/8/12/16/20/24/32/48. Actual gap/padding/margin values
  cluster on 6px, 10px and 14px in every file (e.g. `enterprise.css`:
  10px ×95, 6px ×53, 14px ×43), plus utility classes `.u-mt-2/3/6/14`
  that encode off-grid values. Card padding varies: `.ent-modal-b` 16px,
  `.mtb-modal` 16/18px, `.eng-card` 12px, topology hero/cards own values.
- Radius tokens: 8/12/16/20 + control 10. Actual: 6/7/9/11/13/14/18px and
  pill 99px vs 999px both in use. Cards that sit side by side (dashboard
  `.dkpi`, cores `.eng-card`, benchmark `.pbw-card`, agent cards) do not
  share one radius.

### 2.9 Empty / error / loading states (M)

Good pieces exist — `.ent-empty` (+`.ent-error`, `.ent-empty-sm`),
`.ent-skel`, `.ent-spinner` in `enterprise.css:139`–`:160` — but each
section mixes them differently:

- Dashboard: values start as `—` placeholders; no skeleton/empty pattern
  for “no agents yet” vs “loading” vs “fetch failed” in the KPI cards.
- Agents: skeleton via `skel(3)` (`meshtabs.js:2281`), error card with
  retry (`:2290`), empty hero with CTA (`:2806`); detail has its own
  skeleton/error path (`:3013`–`:3262`).
- Topologies: `.topo-list-empty`, `#topologyError` `.xr-err` banner, and
  graph-area states in `topology.js`; tunnels legacy list has an
  “empty/hint slot” comment (`index.html:1795`) rather than `.ent-empty`.
- Tunnels: table empty row, `.mtb-pending` opacity for not-yet-loaded
  traffic cells (`meshtabs.js:541`, `:1369`–`:1370`) — pending, empty and
  zero are visually similar.
- Cores: bespoke `.eng-skel-*` skeleton cards (`app.js:13561`) instead of
  `.ent-skel`; artifact/checker errors are inline retry blocks
  (`.eng-act` Retry) rather than `.ent-empty.ent-error`.
- Benchmark: `.ent-empty-sm` for no topologies/agents
  (`app.js:9997`, `:10052`), `.pbw-hint` for unavailable active measurement,
  `.pbw-pollerr` lines for poll errors, history card hidden when empty.
  “Unmeasured is not ranked” is stated in copy but results table still
  needs an explicit unmeasured row state in the standard.

### 2.10 RTL / i18n / accessibility notes (L–M)

- Persian is first-class (`i18n-fa.js`, Vazirmatn, logical properties in
  utilities), but meshtabs/topology injected styles still use physical
  values in places (`float:inline-end` is fine; several `margin-left/right`
  and `text-align:right` for `.num` need RTL review — tunnels already
  special-cases `[dir=rtl] .mtb-tun-tbl td.num`).
- Focus-visible is defined globally in `base.css`; custom dropdowns
  (`.mtb-cdd`), selectable cards (`.pbw-card`, `.mtb-agent-card`) and
  icon-only row actions need one keyboard/aria pattern
  (`aria-pressed` is used in benchmark, radio inputs hidden in agent
  cards, plain buttons in tunnels filters).
- Reduced-motion and reduced-transparency guards exist; dashboard/nav
  hover animations and modal scale-in must stay inside them.

## 3. Section-by-section summary

### Dashboard
Card zoo: `.dkpi`, `.hcard`, `.dsum`, `.chart-card` with parallel title
classes and per-card icon chips (`.dkpi-chip.ic-*`). Chart range/legend
controls are bespoke buttons. Fix direction: one card shell + one card
header + KPI value/label classes; keep the live chart as the single
expressive element.

### Agents
Most complete list pattern (search/filter/pager/table/detail), but it is
also the source of the second design system (`.mtb-*` injected styles,
own modal, own dropdown, own badges). Fix direction: promote the good
patterns into the shared system, delete the duplicates; resolve the two
“Add agent” flows into one.

### Topologies
Richest visuals (hero stats, map/graph, flags) and the most custom CSS.
List table, detail header, tunnel sub-list and wizard each have own
components. Fix direction: `.ent-tbl` for the list, shared stat/KPI
component for hero numbers, shared selectable-card for wizard steps.

### Tunnels
Two list surfaces (legacy div list in topology tab vs runtime table tab)
is the single biggest inconsistency in scope. Fix direction: one tunnels
list (the table), one row-action pattern, one detail header; retire or
align the legacy list in the implementation phase (not in this docs task).

### Cores
Card grid + artifact store + methods checker are three sub-products with
`.eng-*` buttons/cards/skeletons. Engine state badges (active/installed/
stopped/not-installed, latest `dev` commit) need one status-badge mapping.
Fix direction: shared card, shared button variants, `.ent-skel`/
`.ent-empty` states, status only via `.badge` variants.

### Benchmark
Wizard is well-structured (stepper, summary, consent/cleanup copy) but
`.pbw-*` duplicates selectable cards, hints and progress states; results
table scrolls horizontally. Fix direction: shared stepper/selectable-card/
hint patterns, stacked results on narrow screens, explicit
unmeasured/pending/error row states.

## 4. Recommended implementation order (next phases, not this PR)

1. Freeze the standard (`design-standard.md`) and token file ownership.
2. Unify modal, button sizes, table header/row actions, empty/error/
   loading, selectable card, filter dropdown — as shared components.
3. Migrate sections in order: tunnels (remove duality) → agents →
   topologies → cores → benchmark → dashboard polish.
4. Add lint/tests: no hex outside `tokens.css` (flag artwork exempt),
   no font-size below 12px, no new `.mtb-*`/section-local component
   without a shared equivalent.

## 5. Blockers / open items for the fork + PR step

- GitHub OAuth for `showalterfranklin6-art` is connected and the GitHub
  App is installed with **All repositories** selected (account-owner
  confirmed). This docs PR is submitted from the fork
  `showalterfranklin6-art/quantum-panel`, branch
  `docs/ui-ux-audit-design-standard`, to `Dark-modem/quantum-panel:dev`;
  each write went through its normal approval. Brand color in these docs
  is sky blue (آبی آسمانی); no token values were changed.
- `dev` exists on the upstream (`origin/dev`, audited at `ed54b43`), so
  branch `docs/ui-ux-audit-design-standard` can be cut from `dev` as
  agreed; PR target is `Dark-modem/quantum-panel:dev`, never `main`.
- No token values need to change for this docs task. If a later phase
  changes tokens, the only correct file is `internal/panel/tokens.css`
  (embedded + served); `design-system.html` is an unshipped preview and
  should either be wired up deliberately or removed in a separate task.
