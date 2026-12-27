# Frontend #2 page plan — topologies, tunnels, cores, benchmark (phase zero)

Status: proposal for review. Documentation only; no page code is changed by this PR.
Owner: Frontend #2. Depends on: shared components from Frontend #1 and the visual
standard from UI/UX. Base: `dev` at `ed54b43f3878dc8060ccf383cbed2680596436dd`.

## 1. How this map was made

Static review of the UI files on `dev` (sizes/line counts below are from that
revision), plus the existing UI test files. No runtime/browser test was run for
this document; see §7 for what still has to be verified live before any rewrite.

| File | Lines | Role today |
| --- | ---: | --- |
| `internal/panel/index.html` | 4,091 | Single shell: sidebar nav, all tab sections, most static markup and modals (983 element ids, 272 buttons) |
| `internal/panel/app.js` | 15,085 | Main logic (~920 functions): tunnels list/detail, cores page, benchmark wizard, health, i18n/theme glue |
| `internal/panel/topology.js` | 3,132 | Topologies list/detail, create/edit/delete wizards, members, graph |
| `internal/panel/meshtabs.js` | 4,357 | Mesh/agent tabs, tunnel core/method rows, topology cards |
| `internal/panel/tunnel_overview.js` | 157 | Tunnel overview header/details rendering |
| `internal/panel/mesh.js` | 2,137 | Older mesh rendering (topologies/tunnels/engines); **not loaded by `index.html`** |
| `internal/panel/enterprise.css` | 2,688 | Main component/page styles; heavy `var(--…)` use (~1,800 references) |
| `internal/panel/tokens.css` | 468 | Design tokens (type, spacing, radii, semantic colors, accent) |
| `internal/panel/base.css` | 196 | Base styles |
| `internal/panel/quantum-mesh.css` | 434 | Mesh styles; **not linked from `index.html`** |
| `internal/panel/design-system.html` | 222 | Standalone design-system preview (tokens/base only) |
| `internal/panel/i18n-fa.js` | — | Persian strings; pages also carry `data-i18n` attributes in the shell |

Scripts loaded by the shell, in order: `app.js`, `meshtabs.js`,
`matrix_edit.js`, `topology.js`, `tunnel_overview.js`.
Stylesheets: `fonts.css`, `tokens.css`, `base.css`, `enterprise.css`, `xterm.css`.

## 2. Where the four pages live today

### 2.1 Topologies + tunnels — one shared tab

There is no separate "topologies" nav item. Both pages live in the single
`#tab-tunnel` section (`index.html` lines 1676–2080, class `topo-managed-only`):

- Topology list card (`#topologyListCard`): stats, search, status/country/DC
  filters, table (`#topologyListTable`, columns: Name, Status, Tunnels,
  Foreign server, Iran servers, Actions), pager. Rendered by `topology.js`
  (`topologyRender`, `topologyFilterRows`, …) from `/api/ui/topologies`,
  `/api/topologies`, `/api/mesh/datacenters`, `/api/mesh/servers`.
- Topology detail (`#topologyHeadCard`, `#topologyDetailCard`): header actions
  (New Tunnel, Activate, Deactivate, Edit, Delete, Back), graph
  (`#topologyGraph`), members, tunnel list (`#topologyTunnelList`), bound
  agents. Create/edit/delete/member flows are modals (`#topoWizModal`,
  `#topoCreateModal`, `#topoEditModal`) driven by `topology.js`.
- Tunnels list (`#tunnelsListCard`, `#tunnelsList`, "+ New Tunnel") and tunnel
  detail (`#tunnelDetailBar`, `#tunnelOverviewHeader`, `#tunnelOverviewDetails`,
  `#tunnelStatusCard`, `#tunnelHealthCard`) are in the same section, rendered
  mainly from `app.js` (`renderTunnelsList`, `openTunnelDetail`,
  `renderTunnelHealth`) and `tunnel_overview.js` (`renderTunnelOverview`),
  using `/api/agent-tunnels`, `/api/tunnel-health`, `/api/tunnel/swap`.
- `meshtabs.js` adds a second rendering path for related data (topology cards,
  tunnel core/method rows: `tuCoreRow`, `tuCoreMethods`, `topoCards`).

### 2.2 Cores — thin shell, JS-rendered

`#tab-cores` (`index.html` lines 2081–2135) is mostly containers:
`#coresList`/`#coresDetail`, engine search/filters (`#engSearch`,
`#engFilters`, `#engList`), artifacts card (`#engArtCard`) and checker card
(`#chkCard`). Rendering is in `app.js` (`loadCores`, `renderCores`,
`coresEngineCard`, `coresBadges`, install/update/picker flows) backed by
`/api/cores/available`, `/api/ui/engines`, `/api/ui/engines/artifacts`,
`/api/mesh/engines/artifacts`. Only the `ctunnel` core is in scope for now;
other cores appear in the catalog UI but must stay untouched until scheduled.

### 2.3 Benchmark — thin shell, wizard in JS

`#tab-benchmark` (`index.html` lines 3106–3131) contains only `#benchWizard`
and the history card (`#benchHistCard`, `#benchHistList`). The wizard itself
(topology cards, core/method step, run/stop, history) is rendered from
`app.js` (`loadBenchWizard`, `bwRenderTopoCards`, `bwRenderCoreStep`,
`benchHistoryRender`) against `/api/benchmark/method-board`,
`/api/benchmark/pair`, `/api/benchmark/pair-run`, `/api/benchmark/pair-stop`,
`/api/benchmark/pair-clear`. Product rule to preserve in any redesign:
benchmark only *recommends* the better method; applying the winner requires
employer approval, so the UI must never present "apply" as a one-click done deal.

## 3. Inconsistencies found (static evidence)

1. **Two rendering generations side by side.** `mesh.js` (2,137 lines,
   20 `<table>` templates, 69 `innerHTML` writes) and `quantum-mesh.css` are
   not loaded by the shell, while `meshtabs.js`/`topology.js` render similar
   entities. Dead or legacy paths make it unclear which markup is canonical.
2. **Event wiring is mixed.** `app.js` generates ~106 inline `onclick=`
   attributes and uses `addEventListener` ~92 times; `topology.js` and
   `meshtabs.js` use listeners only. Same-looking rows therefore behave and
   are tested differently per page.
3. **Button system exists but is applied unevenly.** `quantum-btn` variants
   (primary/secondary/ghost/danger) dominate, yet size utilities proliferate
   (`u-btn-30`, `u-btn-xs`, `u-btn-28`) and one-off classes remain
   (`art-mode-btn`, `cl-row-btn`, `mx-help-btn`, `peer-remove-btn`). Primary
   "add" actions are not consistently the same variant across pages
   (e.g. "Add topology" vs "+ New Tunnel" in two places vs "Add artifact").
4. **Tables vs cards differ per page.** Topologies use a real table; tunnels
   and cores render card/list markup from JS templates; benchmark is a wizard.
   `enterprise.css` has ~74 `tbl`-related selectors but only ~8 `table`
   selectors, so table styling is mostly class-based and page-specific
   (~618 `topo`-related selectors vs ~21 `tunnel`, ~19 `core`, ~1 `bench`).
5. **Modals are hand-rolled per flow.** No `<dialog>`/`showModal` anywhere;
   the shell carries many bespoke modals (`entModal`, `agTunnelModal`,
   `topoWizModal`, `topoCreateModal`, `topoEditModal`, …) and JS references
   "modal" ~199 times in `app.js` alone. Focus handling, escape/backdrop
   behavior and footer button order need one shared pattern.
6. **Token discipline is good in CSS, weaker in JS templates.** Stylesheets
   mostly use tokens (few hard-coded hex values), but JS templates still emit
   inline `style=` (app.js 11, meshtabs.js 13, mesh.js 25) and hard-coded
   sizes; `enterprise.css` also mixes token radii with literal radii
   (10px/12px/8px/9px/14px) and many literal font sizes (12px ×124, 12.5px ×40).
7. **i18n/RTL coverage is uneven.** The shell has ~383 i18n markers; `app.js`
   has i18n/theme glue, but `topology.js`/`meshtabs.js` have almost no i18n
   references, so Persian RTL strings in those flows likely come from
   elsewhere or are missing. This must be audited string by string.
8. **Polling/liveness differs.** `app.js` has 12 `setInterval` loops,
   `topology.js` 1, others none; refresh behavior and stale-state presentation
   (cores already has stale/unknown states) are not uniform.

## 4. Incomplete / unclear areas to confirm before rewriting

- Whether `mesh.js` + `quantum-mesh.css` + `mesh.html` are dead code to
  delete, or a fallback surface that must keep working.
- The intended final information architecture: keep topologies+tunnels in one
  tab, or split into two nav items? This changes routing, deep links and tests.
- Benchmark: which wizard steps are final, what history must show, and the
  exact employer-approval step for applying a recommended method.
- Cores: catalog states for non-`ctunnel` cores (visible but disabled?
  hidden?) until each core is scheduled.
- Empty/loading/error states per page: cores has skeleton/stale/unknown
  patterns; topologies/tunnels/benchmark need the same inventory.
- Accessibility baseline: focus trap in modals, keyboard operation of filters
  and wizard, contrast of sky-blue accent on black (dark) and white (light).

## 5. Proposed plan (after this document is approved)

Target look (from UI/UX direction): clean Cloudflare-dashboard feel; dark =
black + sky blue, light = white + sky blue; Persian RTL and English.

Phase A — foundations with Frontend #1 (no page rewrites yet):
shared button/table/card/modal/filter-bar/empty-state components on top of
`tokens.css`; one modal shell; one table pattern; icon set decision.
Frontend #2 consumes these; no fork of the design system per page.

Phase B — topologies: rebuild list + detail on shared components, keep APIs
and ids stable where tests depend on them; unify filters/search/pager;
wizard modals onto the shared modal shell.

Phase C — tunnels: list + detail + health on the same patterns; remove
duplicate "New Tunnel" entry points or make them identical; overview header
from `tunnel_overview.js` folded into the shared detail layout.

Phase D — cores: catalog/detail/artifacts/checker on shared cards and states;
`ctunnel`-only scope enforced in UI copy and actions.

Phase E — benchmark: wizard steps and history on shared components;
recommendation vs apply clearly separated with the approval step explicit.

Phase F — cleanup: delete or quarantine dead rendering paths (`mesh.js`,
`quantum-mesh.css`) once confirmed unused; remove inline styles/onclick from
the four pages; i18n/RTL pass; theme pass (dark/light).

Each phase = one branch from `dev`, one PR to `dev`, small enough to review,
and sequenced so the shared large files (`index.html`, `app.js`,
`enterprise.css`) are touched by one owner at a time to avoid conflicts with
Frontend #1 (dashboard/agents) and other roles.

## 6. Decisions needed from manager / UI/UX / Frontend #1

1. Final nav structure for topologies vs tunnels (one tab or two).
2. Canonical component set and where it lives (Frontend #1 ownership).
3. Fate of `mesh.js`/`quantum-mesh.css`/`mesh.html`.
4. Benchmark approval-step UX and copy.
5. Non-`ctunnel` cores presentation until scheduled.

## 7. Verification plan (honest status)

Done for this PR: static mapping above; branch created from current `dev`;
this document is the only change.

Not done yet (must not be claimed): running the panel, browser/visual checks,
or the existing UI tests. Before/while implementing each phase, run the
relevant existing tests and report real results, e.g. topology UI tests
(`topology_ui.test.cjs`, wizard/create/delete tests), `tunnel_overview.test.cjs`,
cores tests (`cores_art_ui`, `cores_checker_ui`, `ctunnel_ui`),
`bench_wizard.test.cjs`, and `tests/ui_lint.js` / UI smoke tests where the
environment allows. Any test that cannot run will be reported as not run,
with the reason.
