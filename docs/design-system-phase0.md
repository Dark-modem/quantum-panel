# Quantum Panel design system — Phase 0 map and shared-component plan

Status: proposal only. This document maps the current dashboard, agents, and
shared UI and proposes a migration sequence. It does not change any page,
component, style, script, or asset.

Baseline: `dev` at `ed54b43f3878dc8060ccf383cbed2680596436dd`.
Owner: Frontend #1 (design system, shared components, dashboard, agents).
Visual standard: UI/UX. Frontend #2 owns topologies, tunnels, cores, and
benchmark, so changes in those areas should consume the shared components
rather than fork them.

## 1. Scope and method

The requested Phase 0 scope was `app.js`, `index.html`, and
`enterprise.css`. Those files cannot be understood in isolation, so the map
also records the directly connected `tokens.css`, `base.css`,
`design-system.html`, and the agents implementation in `meshtabs.js`.
No employer archive was used and no repository script was executed.

The current visual reference in the repository is
`internal/panel/design-system.html`. Its stated rules include token-only
color, one accent/status meaning per color, type no smaller than 12px,
tabular numbers, one primary button per card, SVG sprite icons, spacing on a
4/8 grid, utilities instead of inline style, explicit empty/loading/error
states, English source text with Persian in `i18n-fa.js`, and RTL-aware text
runs. The inconsistencies below are measured against that page and the
manager's target: a clean Cloudflare-like dashboard, black/sky-blue in dark
mode, white/sky-blue in light mode, Persian RTL and English.

Counts in this document are static source counts at the baseline. They show
where patterns repeat; they are not visual-regression results.

## 2. Current file and load map

| File | Size | Lines | Current role |
| --- | ---: | ---: | --- |
| `internal/panel/index.html` | 300,110 B | 4,091 | Static shell, navigation, most tab markup, 20 `ent-modal` shells, dashboard markup, agent enrollment/add/tunnel modals, icon sprite, a 1,382-line inline `<style>` block (lines 54-1435), and inline scripts at lines 18 and 4045. |
| `internal/panel/app.js` | 871,387 B | 15,084 | Global helpers, routing, dashboard data/rendering, most page behavior, string-template rendering, modal/toast/state helpers. About 904 function definitions were found by static scan. |
| `internal/panel/enterprise.css` | 209,264 B | 2,688 | The `ent-*` component layer plus a large amount of page- and feature-specific CSS. About 1,761 selector starts, 65 media queries, and 16 `!important` declarations were found. |
| `internal/panel/tokens.css` | 14,808 B | 468 | Design tokens, dark/light themes, `quantum-btn`, and `quantum-input`/`quantum-select`. |
| `internal/panel/base.css` | 9,576 B | 196 | Badge, legacy `.btn`, utilities (`u-*`), and small shared rules. |
| `internal/panel/design-system.html` | 14,739 B | 222 | Phase 1 preview and written UI rules; it is not loaded by the panel shell. |
| `internal/panel/meshtabs.js` | 296,891 B | 4,357 | Agents (`#tab-magt`) and related mesh tabs. This is where the live agents list/detail UI is built. |

`index.html` loads `fonts.css`, `tokens.css`, `base.css`,
`enterprise.css`, then `xterm.css` (lines 13-17). At the end of the body it
loads `app.js`, `meshtabs.js`, `matrix_edit.js`, `topology.js`, and
`tunnel_overview.js` (lines 4084-4088). `internal/panel/main.go` embeds the
assets explicitly and serves/version-tags them, so adding a new shared CSS or
JS file is not a frontend-only change: the embed list, asset route, cache
versioning list, and tests must be updated together.

Rendering is mixed:

- Static HTML for the shell, dashboard cards, many forms, and modals.
- Global functions and string templates in `app.js` (262 `innerHTML`
  occurrences, 186 `<button>` strings, 106 `onclick=` occurrences).
- A second global-script surface in `meshtabs.js` for agents (28
  `innerHTML` occurrences and about 716 `mtb-` class references).
- Direct DOM creation for a smaller set of helpers, notably toasts.
- Page-specific class families (`dkpi-*`, `mc-*`, `hc-*`, `trf-*`, `ag-*`,
  `mtb-*`, `topo-*`, `ctun-*`, `eng-*`, and others) beside shared
  `quantum-*`, `ent-*`, and `u-*` classes.

That mix is workable, but component ownership is implicit. The same visual
idea can be implemented as static markup, an `app.js` template, a
`meshtabs.js` template, an `ent-*` class, a page class, or a utility stack.

## 3. Dashboard map

The dashboard is the static `#tab-dashboard` section in `index.html`
(lines 1589-1675), populated mainly by `refreshDash()` in `app.js`
(starting at line 3136) from `/api/dashboard?range=...` (line 3142).
Fleet/agent summary data also comes from `/api/agents`,
`/api/agent-tunnels`, and `/api/audit` in `refreshControllerFleet()`
(lines 3101-3135).

| Region | Markup | Data/render path | Shared pieces used today |
| --- | --- | --- | --- |
| CPU, RAM, disk KPIs | `tunnel-card dkpi` cards, `mc-head dcard-head`, `dkpi-chip`, rings and sparklines, lines 1591-1605 | `refreshDash()` writes values by ID (`cpuVal`, `ramVal`, `diskVal`, rings, sparks) | Card, KPI value, icon chip, ring, sparkline; all dashboard-specific class names |
| System health | `tunnel-card dkpi hcard`, `hc-*`, lines 1606-1610 | `refreshDash()` writes `healthVal`, `healthSub`, `healthUp`, `healthIco` | Card, status icon, pill; another header/body/footer naming family |
| Total agent traffic | `tunnel-card dkpi`, `dkpi-head`, `trf-*`, lines 1611-1623 | `refreshDash()` writes Iran/foreign download/upload IDs | KPI values, side swatches, direction labels |
| Agents status | `tunnel-card dsum agcard`, link to `#t=magt`, donut and legend, lines 1624-1633 | Fleet/dashboard data writes `agLegend`, `agDonut`, `agOnline`, `agTotal` | Summary card, donut, legend, status counts |
| Tunnels summary | `tunnel-card dsum`, `tc-header`, `trow`, donut, lines 1634-1643 | `refreshDash()` writes `tunUpN`, `tunDownN`, `tunDonut`, `tunBig` | Summary card and donut, but a different header/row family from agents status |
| Active connections | `tunnel-card dsum`, `conn-*`, mini chart, lines 1644-1651 | `refreshDash()` writes `connIr`, `connFo`, `agtConnChart` | Summary card, side values, mini chart |
| Traffic volume chart | `tunnel-card dash-span chart-card`, range filters, live badge, legend buttons, tooltip, lines 1652-1674 | Chart code around `refreshDash()` and `drawActivityChart()` (line 3522) | Chart shell, segmented/range control, live badge, legend, tooltip |
| Peer/detail surfaces | Containers outside the compact dashboard section are filled by templates | `renderDashPeers()` (line 3642), `heroTopo()` (line 3733), detail-card templates around lines 3465-3511 | Div-based peer rows (`pt-row`), badges, detail cards/rows, copy buttons, empty text |

Dashboard strengths to preserve:

- The main section is compact and uses a consistent card surface
  (`tunnel-card`) with dense KPI layout.
- Most visible labels use `data-i18n`; the dashboard slice has 29 i18n
  markers and 24 ARIA attributes.
- Values are mostly ID-addressed, which makes a component migration possible
  without changing APIs.
- Status is not color-only in several places: badges include text and dots,
  and chart legend items are real buttons with `aria-pressed`.

Dashboard-specific debt:

- Card anatomy has several names for the same slots: `mc-head`,
  `hc-top`, `dkpi-head`, and `tc-header` for headers; `mc-title`,
  `dcard-title`, `dkpi-k`, and `tc-title` for titles; `dkpi-chip`,
  `mc-chip`, `ag-chip`, and `chart-chip` for icon chips.
- KPI values use `mc-val`, `hc-val`, `kpi-val`, and `dkpi-val`.
- The dashboard slice contains 16 inline SVGs and no `quantum-btn`; its
  actions are links, legend buttons, and range controls with bespoke
  classes. That is not automatically wrong, but it means the shared button
  and icon systems do not describe the dashboard.
- `renderDashPeers()` clears the list when there are no peers
  (`list.innerHTML = ''`, line 3646), which conflicts with the design-system
  rule that a data surface should render an explicit state rather than a
  blank area.
- Peer rows are clickable `div` elements with `role="row"` and
  `tabindex="0"` rather than a table or a button/link pattern. Keyboard and
  screen-reader behavior therefore has to be maintained by hand.

## 4. Agents map

There is no `#tab-agents` section in `index.html`. The dashboard agents card
links to `#t=magt` (`index.html` line 1625), and the live agents tab is
`#tab-magt`, built by `meshtabs.js`. The existing agents UI test also drives
the tab through `meshtabs.js`. This boundary is the most important ownership
finding in Phase 0: Frontend #1 owns the agents page, but the page does not
live in the three files originally named for the task.

| Region | Current implementation | Notes |
| --- | --- | --- |
| Agents list | `loadAgt()` (line 2276), `agentHeader()` (2293), `agSumFill()` (2319), `renderAgt()` (2795) in `meshtabs.js` | Uses `ent-tbl`/`ent-tbl-wrap`, `badge`, `quantum-btn`, `quantum-input`, and many `mtb-*` classes. |
| Filters/search/pagination | `agtFilter()` (2731), `agtFilterCdd()` (2744), `agtThead()` (2783), pager classes such as `mtb-pager`, `mtb-pg-btn`, `mtb-fbtn`, `mtb-search` | Filter dropdowns and pagination are bespoke `mtb-*` components, not shared primitives. |
| Agent identity/status cells | `flagBadge()` (2382), `agentRoleCell()` (2390), `agtTopoCell()` (2722) | Badge/status/role/topology presentation is local to agents. |
| Agent detail | `openAgtDetail()` (2986), `renderAgtDetail()` (3009), scroll-preserving rerender (3270) | Detail is rendered inside `#tab-magt`; hash state carries the open agent. |
| Update/edit/delete flows | `openAgtUpd*()` (3299-3541), `openAgtEdit()` (3542), `agtDel()` (3624) | Uses `mtb-modal`, `mtb-ed-modal`, `mtb-upd-modal`, and `mtb-del-modal`, separate from `ent-modal`. |
| Add/enrollment/token/tunnel modals | Static `ent-modal` markup in `index.html` lines 3623-3722 (`agTokenModal`, `agAddModal`, `agTunnelModal`) | These use `quantum-btn`, `quantum-input`, `qs-label`, and `qs-hint`; wiring is split across scripts. |
| Dashboard summary | `index.html` lines 1624-1633 plus `app.js` fleet/dashboard refresh | Summary and full page use different class families and status presentations. |
| Agent pickers elsewhere | `bwAgentCard()` and `ctbAgentCard()` in `app.js` (lines 10000 and 10288) | Benchmark/ctunnel agent cards are separate implementations. They are outside Frontend #1 page ownership but should consume a shared selectable-agent-card component later. |

Agents strengths to preserve:

- The list already uses the shared table surface (`ent-tbl`), shared buttons,
  shared inputs, badges, and `ent-empty` in places.
- `meshtabs.js` has no `onclick=` occurrences in the static scan; event
  handling is more centralized than in `app.js`.
- Deep-linking to an open agent detail is already part of the behavior and
  must be treated as a contract during migration.

Agents-specific debt:

- Two modal systems serve one page: static `ent-modal` shells in
  `index.html` and generated `mtb-modal` shells in `meshtabs.js`.
- `enterprise.css` still contains `#tab-agents .ag-hero` and `.ag-card`
  rules, while the live tab is `#tab-magt` and `meshtabs.js` uses
  `mtb-agent-card`. Those rules are either legacy or for another surface;
  they should be verified before deletion, not assumed dead.
- Search, filter dropdown, row actions, pagination, field, and detail-header
  patterns are `mtb-*` only. Frontend #2 pages cannot reuse them without
  copying agents-specific CSS.
- The agents page uses about 116 inline SVG strings in `meshtabs.js`, while
  the design-system rule says icons come from the `#i-*` sprite in
  `index.html`. The sprite currently has 13 symbols and very little use
  (`<use href="#i-...">` appears twice in `index.html` and six times in
  `app.js`).

## 5. Shared components that already exist

The panel is not starting from zero. The problem is that several generations
of shared components coexist without a declared canonical layer.

| Component | Canonical candidate today | Other implementations / variants | Evidence |
| --- | --- | --- | --- |
| Tokens/theme | `tokens.css` variables and dark/light overrides | Accent variants in `enterprise.css`; gold, purple, orange, and multiple blue tokens | Dark `--bg:#09090b`, light `--bg:#f2f2f2`, accent hue 217, `--info:#38bdf8` in dark mode |
| Button | `.quantum-btn` with primary/secondary/ghost/danger in `tokens.css` lines 271-329 | Legacy `.btn` in `base.css`; size utilities `u-btn-30`, `u-btn-28`, `u-btn-xs`; bespoke `mtb-fbtn`, `mtb-cdd-btn`, `mtb-pg-btn`, `topo-inline-btn`, `ctun-iconbtn`, `ctun-pagebtn`, `art-mode-btn`, `cl-row-btn`, `pal-btn`, `lg-item`, `ht-node` | `quantum-btn` appears 162 times as a class token in `index.html`, 135 in `app.js`, and 50 in `meshtabs.js`; bespoke buttons remain common |
| Input/select/textarea | `.quantum-input` and `.quantum-select` in `tokens.css` lines 330-345 | Selects usually use `quantum-input`, not `quantum-select`; bespoke search inputs in agents/cores/ctunnel; field wrappers `fg`, `qs-label`/`qs-hint`, `xr-field`, `art-field`, `mtb-field`, `field` | `quantum-select` is defined and shown in the design-system page but has no use in `index.html`, `app.js`, or `meshtabs.js` |
| Badge/status | `.badge` with `ok`/`err`/`warn`/`info`/`dim` and `.dot` in `base.css` lines 18-26 | `.ent-st`, `.status-indicator`, `.nav-badge`, `.gw-badge`, `.eng-badge`, `.mtb-eng-badge`, `.mtb-topobadge`, `li-dot`, `pt-dot`, `live-dot`, KPI/status chips | Badge is the most reused status pattern, but status meaning is also encoded in page classes |
| Card | `.tunnel-card` as the de facto surface | `.ent-card`, `.det-card`, `.ag-card`, `.mtb-agent-card`, `.eng-card`, `.cores-pick-card`, `.pbw-card`, `.fl-card`, `.peer-card`, KPI/summary variants | `tunnel-card` is used far beyond tunnels, including dashboard and agents |
| KPI/stat | `.kpi`, `.kpi-val`, `.kpi-label`, `.kpi-sub` in the design-system preview | Dashboard `dkpi-*`, `mc-*`, `hc-*`, `trf-*`, `conn-*`; watchdog `wd-stat-*`; other stat families | Same label/value/sub-value anatomy has many names |
| Table | `.ent-tbl` + `.ent-tbl-wrap` in `enterprise.css` lines 20-42, with sorting and stacked modes at lines 468-482 | `.topo-list-table`, `.tnl-table`, `.sp-ttable`, `.mtb-tun-tbl`, div rows such as dashboard `pt-row` | Agents list uses `ent-tbl`; dashboard peers do not |
| Modal/confirm | `.ent-modal-ov`, `.ent-modal`, header/body/footer in `enterprise.css` lines 56-70; `trapModal()`, `modalShow()`, `modalHide()`, `entConfirm()` in `app.js` lines 144-256 | 20 repeated static shells in `index.html`; generated `mtb-modal`; `art-modal`; `cores-pick-modal`; `ag-detail-modal`; feature modifiers such as `topo-wiz-modal`, `mx-help-modal`, `sw-modal` | Focus trapping exists, but shell construction and wiring are repeated |
| Toast | `.ent-toast` in `enterprise.css` lines 107-132 and `toastMsg()` in `app.js` lines 21-63 | Legacy `#toast` fallback inside `toastMsg()`; `mtb-toast` family in `meshtabs.js` | One user-visible notification concept has three surfaces |
| Empty/error/loading | `.ent-empty`, `.ent-spinner`, `stateEmpty()`, `stateError()`, `skel()` | Manual `ent-empty` templates, `ev-empty`, `eng-empty`, `det-empty`, `ns-empty`, `ent-skel`, `eng-skel-*`, blank containers, `—` placeholders | Helpers exist but are not the only path |
| Icon | `#i-*` SVG sprite in `index.html` | Inline SVG in static markup and templates; text glyphs such as `×`, `⧉`, and `●`; page icon chips | 105 SVGs in `index.html`, 70 in `app.js`, 116 in `meshtabs.js`; only 13 sprite symbols |
| Detail rows/copy/code | `det-card`, `det-row`, `det-k`, `det-v`, `det-copy`, `ent-code` | `dr`/`k`/`v`, `mtb-*` detail fields, token textareas, bundle boxes | Copyable technical values appear in dashboard, agents, setup, and cores |
| Chart | `ent-chart-wrap`, chart legend/tooltip patterns in the design-system preview | Dashboard `chart-*`/`mtr-*`, mini charts, sparklines, donuts/rings, topology visualizations | Chart shell, legend, tooltip, empty/down states are not one component |
| Navigation/drawer | Sidebar/drawer markup and `drawerOpen()`/`drawerClose()` | `meshtabs.js` patches tab activation for agents/mesh tabs | Routing contracts cross script boundaries |

## 6. Inconsistencies against the UI/UX standard

### P0 — decide before page rewrites

1. **Canonical component layer is not declared.** `quantum-*`, `ent-*`,
   `u-*`, legacy `.btn`, and page families all look like design-system APIs.
   Without a decision, Frontend #1 and Frontend #2 will keep adding parallel
   components. Recommendation: `quantum-*` for primitives, one documented
   pattern layer for composite components, `u-*` only for layout utilities,
   and page classes only for page layout/composition. Keep `ent-*` as a
   compatibility alias during migration rather than renaming everything at
   once.

2. **Agents ownership boundary does not match the file boundary.** The live
   agents page is in `meshtabs.js`, its enrollment modals are in
   `index.html`, its summary is in the dashboard, and its CSS is split across
   `enterprise.css` selectors for `#tab-magt`, `.ag-*`, and `.mtb-*`.
   Shared-component work must include `meshtabs.js` or explicitly coordinate
   a split; otherwise the agents page cannot be migrated.

3. **Modal and toast duplication creates behavior risk.** Focus trap, Escape,
   overlay click, close-button labeling, destructive-action wording, and
   toast lifetime should not depend on whether a flow uses `ent-modal`,
   `mtb-modal`, `art-modal`, or the legacy toast. These are shared behavior
   components, not only visual classes.

4. **State rendering is optional in practice.** The design-system page says
   every data surface must render empty, loading, or error and never a blank
   card. Current code still has blank-clearing paths, manual empty markup,
   skeleton variants, and `—` placeholders. A shared `StateView` contract is
   needed before dashboard/agents migration.

5. **Icon system does not match the written rule.** The rule says sprite
   icons and no emoji. The implementation mostly uses inline SVG paths and
   some text glyphs. Either the sprite becomes the real icon component with
   a governed icon set, or UI/UX should amend the rule to allow a documented
   inline-SVG helper. Leaving both claims in place guarantees drift.

### P1 — visible inconsistency

6. **Buttons have one main system and many exceptions.** Primary action color
   is mostly token-driven, which is good. The inconsistency is size, shape,
   and affordance: 36px control token, 30px/28px/xs utilities, icon buttons,
   filter buttons, pager buttons, row-action buttons, legend buttons, and
   node buttons. Add-action buttons should be audited by intent
   (primary create vs secondary vs icon-only) rather than by page color.

7. **Selects do not use the select component.** `.quantum-select` exists but
   real selects use `.quantum-input` or bespoke dropdowns (`mtb-cdd`).
   Native select, custom dropdown, segmented control, and filter chip need
   separate documented patterns with keyboard/ARIA contracts.

8. **Field anatomy is repeated under several names.** Label, hint, error,
   required marker, prefix/suffix icon, and copy action should be one
   `Field` pattern. Today `fg`, `qs-*`, `xr-field`, `art-field`, and
   `mtb-field` encode overlapping anatomy.

9. **Cards and KPIs are surfaces without a shared anatomy.** `tunnel-card`
   is the common surface, but header/title/meta/action/body/footer slots are
   renamed per feature. Dashboard is the clearest example. A `Card` and
   `KpiCard` anatomy would remove most dashboard-specific class families
   without changing the visual design.

10. **Tables and row lists diverge.** Agents use `ent-tbl`; dashboard peers
    use div rows; topology/tunnel/cores have their own table classes.
    Sorting, sticky headers, numeric alignment, row actions, empty rows,
    mobile stacking, and focus behavior should come from one `DataTable`
    pattern, with a documented card-list alternative for small screens.

11. **Status language is broader than the status system.** Badge variants are
    clear, but chips, dots, pills, `ent-st`, and page badges also carry
    status. Accent, info/sky, success, warning, danger, neutral, and
    side identity (Iran/foreign) need separate semantic roles so sky-blue
    does not mean primary action, information, selection, and foreign side
    at the same time.

12. **Theme tokens are strong but not fully governed.** Dark mode is close
    to black/sky-blue and light mode is white/near-white, but there are
    multiple accent hues, gold/purple secondary colors, glass effects, and
    repeated `#fff` declarations in `enterprise.css`. The design-system page
    says one accent hue and no glows; the implementation includes accent
    variants and glow/drop-shadow usages. UI/UX should confirm which are
    product features and which are legacy.

13. **Typography rules conflict in one detail.** `tokens.css` sets caption
    to 12px as the project minimum, while `design-system.html` describes a
    caption of 11px. Static scan found no `font-size` below 12px in the
    checked CSS/HTML/JS, so the token rule appears to win in practice; the
    preview text should be corrected by UI/UX or Frontend #1 in a later PR.

### P2 — maintainability and accessibility polish

14. **Inline style/script surface is large.** `index.html` contains a
    1,382-line inline style block. Even when token-based, it bypasses the
    CSS file ownership model and makes cascade order harder to reason about.
    Inline `style=` attributes are comparatively few, but JS also sets style
    properties directly for animation, opacity, and chart series.

15. **Event wiring is mixed.** `app.js` has 106 `onclick=` occurrences and
    92 `addEventListener` occurrences; `index.html` has 31 `onclick=`
    occurrences. Shared components should expose data attributes and one
    delegated wiring pattern instead of inline handlers.

16. **Button `type` is inconsistent.** Static scan found 272 `<button>`
    tags in `index.html` but only 130 with an explicit `type=` on the same
    tag; `app.js` has 186 button strings and 146 explicit types. A shared
    button helper should default to `type="button"` and require submit/reset
    to be explicit.

17. **RTL/i18n is present but uneven.** Dashboard and agent modals use many
    `data-i18n` markers, and `<bdi>` is used in templates. Hardcoded English
    still appears in JS-generated labels, tooltips, and status text. Shared
    components should accept already-translated strings and isolate technical
    values with `<bdi>`/direction utilities by default.

18. **Accessibility contracts are implicit.** Focus trapping, tab roles,
    `aria-pressed`, and labeled close buttons exist. Clickable rows, custom
    dropdowns, icon-only buttons, chart legends, and modal shells need
    written keyboard/focus/label contracts and tests, not per-page memory.

## 7. Proposed shared-component program

### Principles

1. **No framework migration in this program.** The panel is embedded Go plus
   global JS/CSS. Shared components should first be CSS classes plus small
   plain-JS render/wiring helpers that fit the current asset model.
2. **One component, one anatomy, documented variants.** Page classes may
   position a component; they should not redefine its internal slots.
3. **Tokens before components, components before pages.** Color, spacing,
   radius, control height, focus ring, and motion decisions belong in
   `tokens.css` and the UI/UX standard.
4. **Behavior is part of the component.** Modal focus, dropdown keyboard
   handling, table sorting, toast dismissal, copy feedback, and state views
   ship with tests.
5. **Compatibility aliases during migration.** Existing `ent-*` and page
   classes remain until their call sites move. Deletion is a separate,
   evidence-based step.
6. **RTL and i18n by construction.** Components accept translated labels,
   use logical CSS properties where practical, and isolate IPs, ports,
   codes, names, and numbers.
7. **Small PRs by component or page region.** Avoid rewriting dashboard and
   agents in one change. Each PR should be reviewable against screenshots or
   DOM tests for dark/light, English/Persian, desktop/mobile.

### Component tiers

| Tier | Components | First consumers |
| --- | --- | --- |
| 0. Foundations | Color/status/side-identity tokens, type scale, spacing, radius, elevation, focus ring, motion, icon set | All pages |
| 1. Primitives | `Button`, `IconButton`, `Input`, `Select`, `Textarea`, `Checkbox/Radio/Switch`, `Field`, `Badge`, `StatusDot`, `Chip`, `Code`, `CopyButton` | Dashboard actions, agent modals, agents filters |
| 2. Patterns | `Card`, `KpiCard`, `SummaryCard`, `DetailCard`, `DetailRow`, `Toolbar`, `SearchField`, `FilterDropdown`, `SegmentedControl`, `Pagination`, `DataTable`, `RowActions`, `StateView` (empty/loading/error), `Skeleton` | Dashboard cards/peers, agents list/detail |
| 3. Overlays/feedback | `Modal`, `ConfirmDialog`, `Drawer`, `Toast`, `Tooltip`, `Popover/Menu` | Agent add/token/tunnel/update/edit/delete, dashboard confirmations |
| 4. Domain composites | `AgentStatusSummary`, `AgentCard`, `AgentPickerCard`, `TrafficSummary`, `HealthSummary`, `ChartShell`, `ChartLegend`, `Donut/Ring`, `Sparkline` | Dashboard, agents, later benchmark/ctunnel pickers |

Suggested naming:

- CSS primitives: keep `quantum-btn`, `quantum-input`, `quantum-select`;
  add only missing primitives in the same namespace.
- Composite patterns: choose one prefix with UI/UX and use it consistently.
  A practical path is to keep existing `ent-*` names for table/modal/empty/
  toast while documenting them as the pattern layer, then stop adding new
  page-prefixed equivalents.
- JS helpers: one namespace object for shared UI helpers rather than more
  unrelated globals. Helpers should return escaped HTML strings or DOM nodes
  consistently; mixing both is acceptable only if the contract is explicit.
- Page classes: `dash-*`, `ag-*`, and `mtb-*` should shrink to layout and
  domain composition. `mtb-*` in particular should not become the shared
  component namespace for Frontend #2.

### Component contracts to write before implementation

Each shared component needs a short contract in the design-system page or a
linked doc:

- Purpose and when not to use it.
- Anatomy/slots and variants.
- States: default, hover, focus-visible, active, disabled, loading, error,
  empty, selected, destructive.
- Keyboard and screen-reader behavior.
- RTL/Persian behavior and technical-value isolation.
- Dark/light token usage.
- Example markup and JS helper signature.
- Migration notes: which legacy classes it replaces.

Priority contracts: Button/IconButton, Field/Input/Select, Badge/Status,
Card/KpiCard, DataTable/RowActions, Modal/Confirm, Toast, StateView,
FilterDropdown/Pagination, ChartShell/Legend.

## 8. Migration sequence

### Phase 0 — this document

- Map dashboard, agents, and shared components.
- Record inconsistencies and ownership boundaries.
- No page rewrite and no asset changes.

### Phase 1 — foundations and contracts

Owner: Frontend #1 with UI/UX approval.

- Confirm canonical namespaces and semantic color roles: accent/sky,
  info, success, warning, danger, neutral, Iran side, foreign side.
- Resolve caption-size text, icon rule, accent-variant policy, glass/glow
  policy, and control-height exceptions.
- Expand `design-system.html` from preview to contract/examples for the
  priority components, or split contracts into docs linked from it.
- Decide whether shared JS/CSS stays in existing files or gets new embedded
  assets. If new assets are added, update `main.go` embed/routes/cache
  versioning and asset tests in the same PR.
- Add static guard tests where practical: no new inline handlers in migrated
  areas, button type default, token-only color in shared CSS, icon helper
  usage, and required state rendering.

### Phase 2 — primitives and feedback behavior

Owner: Frontend #1.

- Normalize Button/IconButton sizes and variants; keep aliases.
- Make `quantum-select` the native select pattern and document custom
  dropdown separately.
- Introduce `Field` anatomy and migrate agent add/token/tunnel modals first
  because they are bounded and already use `quantum-*` controls.
- Unify Modal/Confirm shell construction and wiring while preserving focus
  trap, Escape, overlay, and destructive-action behavior.
- Unify Toast on `ent-toast`; remove the legacy `#toast` fallback only after
  call sites and tests prove it is unused.
- Introduce `StateView` and migrate blank/placeholder paths in dashboard and
  agents.

### Phase 3 — dashboard migration

Owner: Frontend #1.

- Replace dashboard card header/title/chip/value families with
  `Card`/`KpiCard`/`SummaryCard` anatomy without changing data IDs or APIs.
- Normalize donut/ring/sparkline/chart shell, legend, tooltip, live badge,
  and range control.
- Replace peer div rows with `DataTable` or a documented responsive
  card-list pattern; preserve navigation to peer detail.
- Verify dark/light, English/Persian RTL, 375px layout, keyboard focus, and
  empty/error/loading states.

### Phase 4 — agents migration

Owner: Frontend #1, coordinated with whoever owns `meshtabs.js` changes at
the time.

- Migrate agents list toolbar, search, filters, table, row actions, and
  pagination to shared patterns.
- Migrate agent detail header, detail rows, status/role/topology cells, and
  update/edit/delete overlays to shared Modal/Field/Badge/StateView.
- Keep `#t=magt` routing and agent-detail deep links stable.
- Verify or remove legacy `#tab-agents`/`.ag-card` CSS only with evidence
  from tests and a full selector search.

### Phase 5 — Frontend #2 adoption

Owner: Frontend #2 for page migration; Frontend #1 for component support.

- Topologies, tunnels, cores, and benchmark adopt the same primitives and
  patterns instead of extending `topo-*`, `ctun-*`, `eng-*`, or `bw-*`
  equivalents.
- Agent picker cards in benchmark/ctunnel move to the shared
  `AgentPickerCard` when those pages are touched.
- Delete compatibility aliases only after selector/call-site searches and
  tests show no remaining use.

## 9. Testing and acceptance for later phases

This Phase 0 PR is documentation-only, so product tests are not a substitute
for review of the map. Later component/page PRs should report only tests
actually run, with failures or missing infrastructure stated explicitly.

Recommended checks for implementation PRs:

- Existing relevant Go/UI tests for the touched area, including agents UI,
  dashboard scope, UI foundation, accessibility, and i18n tests where they
  apply.
- Static searches proving migrated legacy classes/handlers are gone from the
  touched region and no new parallel component was added.
- Browser verification in dark and light themes.
- English LTR and Persian RTL verification, including technical values such
  as IPs, ports, tokens, and agent names.
- Mobile width verification, including no horizontal scroll at 375px.
- Keyboard verification for modal focus trap/return, dropdowns, table row
  actions, pagination, chart legend, and icon-only buttons.
- Empty, loading, error, disabled, and destructive-confirmation states.
- Screenshot or DOM evidence for dashboard and agents before/after when the
  visual result is meant to change; if the migration is meant to be visually
  neutral, say so and prove it as far as the available tooling allows.

## 10. Risks and open decisions for UI/UX / senior manager

1. Should `ent-*` remain the composite-pattern namespace, or should patterns
   move to `quantum-*` with `ent-*` as a temporary alias?
2. Are multiple accent hues and glass/glow effects approved product
   features, or should the target be strictly black/white plus sky-blue?
3. Should icons be sprite-only, or is a documented inline-SVG helper the
   real standard?
4. Is `meshtabs.js` inside Frontend #1's editable scope for agents, or
   should agents be split out of `meshtabs.js` before migration?
5. Should new shared assets be introduced, accepting the `main.go` embed and
   cache-versioning change, or should shared code remain in existing files
   until the monoliths are split by page ownership?
6. Which legacy selectors are safe to delete? `#tab-agents`, `.ag-card`,
   legacy `.btn`, and `#toast` need evidence-based cleanup, not assumption.

## 11. Phase 0 conclusion

The panel already has the beginnings of a design system: tokens, themes,
`quantum-btn`, `quantum-input`, badges, `ent-tbl`, `ent-modal`,
`ent-toast`, `ent-empty`, focus trapping, and a written UI standard. The
main Phase 0 finding is not absence; it is duplication across generations
and files.

The safest next step is not a dashboard or agents rewrite. It is a small
foundations PR that declares the canonical layers, resolves the open UI/UX
decisions above, and writes contracts for the priority components. After
that, dashboard and agents can migrate region by region with stable APIs,
stable routing, and shared components that Frontend #2 can reuse.
