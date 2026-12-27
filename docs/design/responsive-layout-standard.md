# Quantum Panel — Responsive Layout Standard (Phase 2)

Status: standard only, no implementation claim. Audited on
upstream `dev` `f44a535` by scripted scan of the eight
`internal/panel/` files; every count below is reproducible
from that scan and carries `file:line` evidence. Section
contracts reference the phase-2 specs (agents #83,
topologies #84, tunnels #89, cores/benchmark #93), the
component contract (#107), and the accessibility standard
(#106) instead of repeating them; those PRs were open and
unmerged when this was authored, so their links resolve
once they merge. Nothing here was device-tested: §9 lists
what still needs real hardware and screenshots.

## 1. Audit — breakpoints

93 width-based `@media` rules across the eight files, at
15 distinct widths: 480, 500, 560, 600, 640, 700, 760,
761, 768, 799, 800, 900, 1020, 1200, 1240px. The load is
concentrated at 640 (18 rules), 760/761 (18), 799/800
(17), 700 (10), and 900 (10); the rest are one-off local
fixes. 12 `@container` queries also exist (e.g.
`enterprise.css:604`, map wrap collapses at 1060px
container width). Consequences:

- There is no single breakpoint scale. A 768px viewport
  (the acceptance width) sits between the 760 and 799
  clusters, so at exactly 768 some components have
  switched and others have not — behaviour there is an
  accident of which cluster each author picked.
- 799/800 and 760/761 pairs mean adjacent components can
  disagree by one pixel about whether they are "mobile".
- Breakpoints live in five files (`enterprise.css` 69
  `@media`, `index.html` 22, `app.js` 13, `quantum-mesh.css`
  11, `meshtabs.js` 10), including injected style strings,
  so no single edit can retune the scale.

## 2. Audit — horizontal overflow risks

- Fixed table minimums inside scroll wrappers:
  `.ent-tbl.bench-results { min-width: 620px }`
  (`enterprise.css:480`), `#page-tunnels .tblwrap table`
  620px (`quantum-mesh.css:281`), `.chk-tbl` 640px
  (`enterprise.css:2656`). The P0 benchmark decision (#60)
  already orders the 620px benchmark minimum removed and
  stacked mode ≤640px; it is still present.
- Graph minimums: `.topo-graph { min-width:640px }`
  (`enterprise.css:1386`) inside `.topo-map-scroll`
  (`enterprise.css:1381`), and `#clMap { min-width:680px }`
  (`enterprise.css:607`) inside `.cl-map-scroll`
  (`enterprise.css:606`). Both scroll inside their card,
  so the page does not scroll — but at 375px the graph is
  a 640–680px surface in a ~343px window: pan-by-scroll
  with no visible affordance, contradicting the P0 graph
  contract (fixed heights 240/200/180, pan/zoom, no page
  h-scroll, #60 decision 2).
- Only 11 `overflow-x` declarations exist; 8 are `auto`
  on named wrappers (`.ent-tbl-wrap` `enterprise.css:20`,
  `.tblwrap` `quantum-mesh.css:373`, filter and legend
  rails `enterprise.css:1821,1842`), 3 are `hidden`
  (sidebar nav `index.html:88`, wizard body
  `enterprise.css:817`). There is no page-level
  `overflow-x:hidden` guard on `body` — correct, because
  hiding would mask bugs — which means any uncontained
  fixed width becomes page h-scroll.
- 115 `white-space:nowrap` declarations. Nowrap is right
  for badges and numbers; combined with long FA labels or
  hostnames in table cells it is the most likely source
  of uncontained width at 375px.
- Grid floors: `#grid` cards `minmax(336px,1fr)`
  (`base.css:14`) — at 375px with page padding the floor
  nearly equals the content width; `.cl-map-wrap`
  `1fr 340px` (`enterprise.css:600`) relies on its
  container query to collapse; `.topo-list-row` fixed
  columns sum to 404px plus gaps (`enterprise.css:1265`)
  and depend on the ≤640px stacked rule
  (`enterprise.css:1397`) to survive.
- Toast `min-width:250px` (`app.js:12280`) fits 375px but
  leaves no margin for FA text growth; `.cl-head-txt`
  `min-width:240px` (`enterprise.css:572`) similar.
- Strengths to keep: viewport meta with `viewport-fit`
  (`index.html:5`), sidebar token `--ent-w-sidebar:232px`
  (`tokens.css:460`) with 68px collapsed state
  (`enterprise.css:426`) and drawer variant, modal widths
  `min(94vw, 640px)` (`enterprise.css:69`), `min-width:0`
  used 185 times (flex/grid children can actually shrink),
  and `.ent-stack` stacked-table CSS with `data-label`
  already written (`enterprise.css:482-487`) — but used
  by exactly one table (`app.js:4686`, dashboard errors).

## 3. Audit — table, graph, chart behaviour

- Tables: three containment dialects (`.ent-tbl-wrap`,
  `.tblwrap`, section wrappers `enterprise.css:2101,2586,
  2709`), all scroll-in-card; stacked-card mode exists
  only for the dashboard error table and the topology
  list (`enterprise.css:1397`, `topology.js:1476`).
  Agents/tunnels/cores tables scroll sideways at 375px
  today; their specs order stacked cards ≤640px.
- Graph: topology SVG scrolls in-card (above); node/edge
  focus and keyboard contract is specified in #84 §9 and
  audited in #106; heights are not yet the fixed
  240/200/180 contract.
- Charts: dashboard chart min-height 240px, 180px ≤640px
  (`enterprise.css:504-515`) — the right pattern; sparkline
  fixed 44px height, fluid width (`enterprise.css:326`);
  usage bars fixed 128px (`enterprise.css:909`). Canvas
  use is minimal (1 in `index.html`, 6 references in
  `app.js`); charts are DOM/SVG and reflow with their card.
- `.hide-sm` hides columns ≤1200px (`quantum-mesh.css:277`)
  — hiding data by width is a contract violation under
  §5: columns stack or scroll in-card, they do not vanish.

## 4. Breakpoint contract

One scale, four acceptance widths, three switch points.
Existing clusters migrate onto it; no new one-off widths.

| Name | Range | Acceptance width | Layout intent |
|---|---|---|---|
| wide | >1024px | 1440 | sidebar 232px, multi-column |
| medium | 641–1024px | 1024, 768 | sidebar collapsed/drawer, 2-col |
| narrow | ≤640px | 375 | single column, stacked cards |

- Switch points are exactly 1024px and 640px for layout;
  480px may remain for type/padding tightening only.
  The 700/760/799/900 clusters migrate to 640 or 1024 by
  component, decided in the migration PR, not per author.
- Container queries stay for card-internal collapse (map
  wrap pattern) with the same 640/1024 values.
- Acceptance: grep of `@media` width values returns only
  {480, 640, 1024} plus container queries at the same
  values; screenshots at 1440/1024/768/375 show no
  component in a half-switched state at 768.

## 5. Overflow contract

- The page never scrolls horizontally at any width
  320–2560px, FA RTL or EN. `document.scrollingElement
  .scrollWidth <= clientWidth` is the measurable form.
- Horizontal scroll is allowed only inside a named
  wrapper (table wrap, graph viewport, filter rail),
  which must be focusable, labelled, and show a scroll
  affordance (edge fade or scrollbar) — never silent.
- No `min-width` above 320px on any element that is not
  inside such a wrapper; table/graph minimums in §2 are
  removed per their section contracts, not re-wrapped.
- Long unbroken strings (hostnames, IDs, FA compounds)
  wrap or truncate with `overflow-wrap:anywhere` or
  ellipsis + full value in `title`/detail; nowrap is
  reserved for badges, numbers, and units.
- Data is never hidden by width (`.hide-sm` pattern
  banned); it stacks, wraps, or scrolls in-card.
- Acceptance: scripted check at 375/768/1024/1440 in
  both languages reports zero page h-scroll and lists
  every in-card scroller; each scroller in the list is
  one the section contract names.

## 6. Section contracts by width

Dashboard: KPI grid auto-fit ≥150px tiles (pattern at
`enterprise.css:575`) 4-up at 1440, 2-up at 768, 1–2-up
at 375 with equal heights; chart 240px ≥641, 180px ≤640;
error table keeps `.ent-stack` ≤640. Acceptance: 375
screenshot shows no clipped KPI value and chart axis
labels ≥12px.

Agents (#83): table ≥641 with filter bar wrapping;
≤640 stacked cards with `data-label`, filter stacked,
primary CTA full-width; modal is a full-height sheet
≤640 (P2 G15). Acceptance: 375 populated + filtered-empty
screenshots, FA/EN, CTA reachable without h-scroll.

Topologies (#84): list/detail two-pane at 1440, single
column ≤1024; stats 2×2 at 768, stacked pairs at 375;
graph fixed heights 240/200/180 at 1440/768/375 with
pan/zoom inside the card — the 640px graph minimum is
removed, graph scales to card width. Acceptance: 375
graph screenshot shows whole topology or an explicit
pan affordance, never a silent crop.

Tunnels (#89): nine-column table ≥1024; 641–1024 table
scrolls in-card with sticky first column; ≤640 stacked
cards, state badge and primary action visible without
expanding; the 620px minimum (`quantum-mesh.css:281`)
is removed with the legacy surface. Acceptance: 768
screenshot shows sticky name column; 375 shows
`data-label` on every cell.

Cores (#93): card grid 3/2/1 columns at 1440/768/375,
ctunnel first at every width including filtered views;
artifact/checker sublists stack ≤640; `.chk-tbl` 640px
minimum removed in favour of stacked rows. Acceptance:
375 screenshot shows ctunnel first and no sideways
scroll to reach install action.

Benchmark (#93): measured table ≥641; ≤640 stacked
result cards; `min-width:620px` removed (P0 #60);
ranking and stale style (#95 D3) readable at 375
without truncation of the measured value. Acceptance:
375 screenshot shows measured/unmeasured/pending/error
distinguishable by text, not colour alone.

## 7. RTL and language behaviour

- Layout uses logical properties (`margin-inline`,
  `inset-inline`, `border-inline-end` as at
  `index.html:72`); physical left/right only for
  direction-locked surfaces (graph, chart, code), which
  carry `direction:ltr` explicitly as today
  (`enterprise.css:606,1381`).
- Stacked-card `data-label` sits inline-start; sticky
  first column sticks to inline-start, so FA mirrors
  without a second stylesheet.
- Numbers, units, and IDs stay LTR inside `<bdi>` at
  every width; truncation ellipsis follows text
  direction.
- Acceptance: FA and EN screenshots at 1440/375 are
  mirror images except graph/chart internals; no
  physical-property rule is added in migration PRs
  (grep gate).

## 8. Migration order and owners

Owners follow the fix queue (#75): Frontend #1 owns
shared shells, Frontend #2 owns section adoption;
UI/UX owns this contract and screenshot acceptance.

1. Breakpoint scale (§4) in shared CSS — Frontend #1.
2. Overflow guardrails (§5): wrapper affordances, nowrap
   audit, `.hide-sm` removal — Frontend #1.
3. Table stacking adoption agents/tunnels/cores/
   benchmark, minimum removals — Frontend #2 per section.
4. Graph width contract topologies — Frontend #2.
5. Dashboard/cores grid tightening — Frontend #2.
6. Screenshot pass 1440/1024/768/375 FA/EN per section
   (pack #71, script #74) — QA with UI/UX sign-off.

Each step is one PR; a step is done when its acceptance
line above passes on screenshots, not when CSS lands.

## 9. Needs real testing — not claimed

- No device or browser rendering was run for this audit;
  counts are source measurements, not layout proof.
- Real-device checks still owed: 375px-class phones
  (notch/safe-area with `viewport-fit=cover`), tablet
  768/1024 rotation, 200% zoom reflow (#106), FA font
  metrics at narrow widths, graph pan/zoom by touch,
  and sticky-column behaviour in RTL.
- Until the screenshot pass (step 6) runs on a Docker
  host, responsive status is honestly: contract written,
  source audited, rendering unverified.

## 10. Gaps

- No shared breakpoint tokens exist in `tokens.css`;
  §4 values must be added there by Frontend #1 (CSS
  cannot use `var()` in media queries, so the token is
  documentation + grep gate, or a build step nobody has
  approved — decision for the senior manager).
- `.ent-stack` exists but only one table uses it;
  adoption is the bulk of step 3.
- Filter-rail and legend rails scroll silently today
  (`enterprise.css:1821,1842`, `scrollbar-width:none`);
  affordance design is owed by UI/UX in step 2.
- Print layout has one `@media print` rule; out of
  scope until the manager asks.
