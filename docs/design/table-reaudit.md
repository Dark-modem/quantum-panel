# Quantum Panel — Six-Section Table Re-audit (Phase 2)

Status: re-audit only; nothing here is implemented by this
document. Quantum UI Lead — UI/UX re-measured the six
sections (dashboard, agents, topologies, tunnels, cores,
benchmark) against the merged table standard
[`table-standard.md`](./table-standard.md) (PR #120) on live
`dev` `a0cb7af`. Evidence is a scripted scan of the merged
panel code (`index.html`, `app.js`, `meshtabs.js`,
`topology.js`, `enterprise.css`, `base.css`,
`quantum-mesh.css`); open PRs were checked and given no
credit. Real screenshots remain **0/109** (94 shootable / 15 blocked /
0 taken) and no visual sign-off is claimed.

## 1. Headline counts (unchanged since #120)

- 21 `<table>` elements, 19 with `<thead>`, 21 with
  `<tbody>`, 130 `<th>`, 136 `<td>` template occurrences,
  0 `<caption>` — identical to the #120 audit at `f44a535`.
- Only 7 of 130 `<th>` carry `scope=`, all `scope="col"`
  in the topologies list header (`index.html:1717`);
  `scope="row"` is still 0 panel-wide, so no row identity
  is a programmatic header (#120 §3.2 unmet).
- `ent-tbl` shell is shared (`enterprise.css:20-44`:
  sticky header, hover/focus-within, `.num` end-aligned
  tabular, focus ring on the wrapper), but wrapper
  dialects persist: `ctun-tblwrap` (`app.js:13460`),
  `art-tblwrap` (`app.js:13727`), `kt-tblwrap`
  (`app.js:10554`), `sp-ttable` (`app.js:6858`) and the
  legacy `tblwrap` family (22 references in
  `quantum-mesh.css`, shell at `quantum-mesh.css:373`).
- `aria-current` appears once panel-wide and it is the
  topology wizard step (`topology.js:1979`), never a
  pager. `aria-busy` appears 7 times, never on a table
  or its wrapper (dashboard grid and buttons,
  `app.js:119`, `app.js:2468`). Evidence-count drift is
  recounted on one base: on live `dev` `f662e58`
  (`index.html` + `app.js` + `meshtabs.js` +
  `topology.js`) there are exactly 130 `<th>` template
  occurrences and 7 `aria-busy` occurrences; older
  counts of 145 `<th>` and 10 `aria-busy` in merged docs
  are superseded by this recount, and no item closes on
  a count that was not recounted on one base.
- `ent-stack` is used once, by the diagnostics errors
  table (`app.js:4686`, CSS `enterprise.css:482-487`);
  tunnels still stack via `data-l` (8 cells,
  `meshtabs.js:1363-1370`). Benchmark still carries
  `min-width: 620px` (`enterprise.css:480`) and the
  legacy tunnels table another (`quantum-mesh.css:281`).
- D1/D4 still hold: no selection column in any
  six-section table and no sortable six-section header;
  the only `data-sort`/`aria-sort` is the named
  diagnostics exception (`app.js:4686`). Dead
  `th.sortable` CSS remains (`quantum-mesh.css:139-142`).

## 2. Matrix — 6 sections × 8 checks = 48

Checks: C1 shell + labelled wrapper; C2 headers
(scope, localised, none empty); C3 density + 32px
targets; C4 numerals/units/alignment; C5 row actions
(D1 no bulk, D4 no sorting); C6 pager (one pattern,
`aria-current`, range line); C7 stacked ≤640px, no
hidden data; C8 states (empty/filtered/error/loading,
`aria-busy`). Pass = contract met in merged code;
partial = present but incomplete; fail = absent or
contradicting #120.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Dashboard | partial | fail | partial | partial | partial | pass | fail | partial |
| Agents | pass | partial | partial | partial | pass | partial | fail | partial |
| Topologies | pass | partial | partial | partial | partial | partial | fail | partial |
| Tunnels | pass | partial | partial | pass | pass | partial | partial | partial |
| Cores | partial | fail | partial | partial | partial | partial | fail | partial |
| Benchmark | pass | fail | partial | partial | pass | pass | fail | partial |

**Tally: 10 pass / 30 partial / 8 fail of 48.**

### 2.1 Agent-detail drawer table submatrix — denominator 7

Manager verdict (2026-12-29): the drawer table surface is
scored in a **separate submatrix with only the truly
applicable table criteria**. The main denominator stays
**48**, the drawer denominator is **7**, and **the two are
never summed** (no 55 is declared). Scope is the one real
data table inside agent detail — the tunnels relations
table (`meshtabs.js:3221-3257`, 8 columns) that moves into
the inline-end drawer under DD1. Summary-fact tiles,
topology tiles and engine cards are not data tables (no
row/column header semantics), so they are not scored here;
they are scored in the drawer component, responsive and
form submatrices where those criteria apply. No pass is
given without the merged Frontend #1 drawer implementation,
QA verification and the real defined drawer shot
(screenshots 0/109); the drawer does not exist in merged
`dev` and open #305/#815/#826 get no evidence credit.

| Check | Drawer table | Evidence on merged `dev` |
|---|---|---|
| C1 shell + labelled wrapper | partial | `ent-tbl` shell inside `ent-tbl-wrap` (`meshtabs.js:3253`), but this wrapper has no `role="region"`, label or `tabindex`, unlike the agents list wrapper (`meshtabs.js:2860`) |
| C2 headers | partial | Localised, non-empty headers (`meshtabs.js:3254-3256`); no `scope="col"` and the tunnel identity cell is a `<td>`, not `th scope="row"` |
| C3 density + 32px targets | partial | Shared padding-token density only; the row action is `u-btn-xs` (4px/10px padding, `base.css:154`) with no 32px floor, as in every main-matrix section |
| C4 numerals/units/alignment | partial | Units are present (weight %, today bytes, latency ms, dash for no measurement, `meshtabs.js:3245-3247`), but numeric cells carry no `.num` end-aligned tabular class and no `<bdi>` isolation |
| C5 row actions, no bulk, no sorting | partial | One named row action (`data-agopentun`, `meshtabs.js:3248`), no selection column (D1) and no sortable header — sorting is banned in all six sections in the current phase, fixed order, `i-sort` unused; drawer action behaviour and focus return are unimplemented |
| C7 stacked ≤640px, no hidden data | fail | No `ent-stack` or `data-l` form: an 8-column `nowrap` table (`enterprise.css:30-34`) inside a 560px drawer, full-width at ≤640px, can only wrapper-scroll |
| C8 states + `aria-busy` | partial | Filter chips and an empty/filtered `colspan` row exist (`meshtabs.js:3215`, `meshtabs.js:3257`), but the header stays visible, no `aria-busy` is set on the wrapper, and state text is not on the SC9 single registry |

**Drawer tally: 0 pass / 6 partial / 1 fail of 7.**

Excluded criterion, with reason: **C6 pager is not
applicable** and is not scored to fill the matrix. The
drawer table is a single-entity relations list with filter
chips; neither the shipped detail nor the drawer contract
(#305) defines pagination for it, and the one-pager
contract governs section lists. If Backend evidence later
shows the per-agent tunnel count is unbounded, C6 returns
only with a fresh manager verdict and an explicit new
denominator.

**The Agents row of the main matrix may not pass until
all seven drawer checks pass** with real evidence, so the
drawer table surface is never left unmeasured behind a
section pass. Staleness absorbed here, without duplicate
output: the tunnels spec sorting requirement and stale
sortable pattern/icon label are fixed in open #813–#816
(no evidence credit until merge); SC9 state copy is the
single registry of 69 `state.*` keys with `badge.*` and
`form.*` as separate namespaces in the same registry,
implementation 0/69, recorded in open #272/#817/#808/
#809/#810; screenshots are 0/109 (94/15/0) in open
#822/#823. Drawer table fixes ride the existing queue
items TQ1/TQ2/TQ5/TQ7/TQ8; no new queue denominator is
created.

## 3. Per-section evidence

### Dashboard (1/5/2)
- Two tables in bare wrappers (`index.html:2194`,
  `index.html:2266`): no `role="region"`, label or
  `tabindex`, against #120 §3.1 (C1 partial).
- Headers are hardcoded English (`index.html:2195`) and
  the actions header cell is empty (`index.html:2267`)
  (C2 fail). No pager is correct for these short lists
  (C6 pass). No stacked form (C7 fail).

### Agents (2/5/1)
- Labelled region wrapper (`meshtabs.js:2860`) and
  localised 8-column header (`meshtabs.js:2783-2793`),
  but no `scope` anywhere (C1 pass, C2 partial).
- Identity is the row action and D1/D4 hold (C5 pass).
  Pager sizes are 5/10/20/50, not the contract
  10/25/50, current page is class-only and there is no
  range line (`meshtabs.js:2875-2895`) (C6 partial).
- No stack; legacy CSS hides columns 4/7/8 at small
  widths (`quantum-mesh.css:287-289`), which #120 §3.7
  forbids (C7 fail).

### Topologies (1/6/1)
- List wrapper is a labelled region (`index.html:1716`)
  and the only `scope="col"` headers in the panel
  (`index.html:1717`), but one header is icon-only and
  the members table (`topology.js:1581`) has no scope
  and empty-key `tr('', …)` headers (C1 pass, C2
  partial).
- Pager is a clone of the agents pager with 5/10/20/50
  sizes and English-fallback labels
  (`topology.js:1398-1425`) (C6 partial). Empty and
  skeleton rows exist (`topology.js:1486-1488`) but the
  header stays visible and no `aria-busy` is set (C8
  partial). No stacked form (C7 fail).

### Tunnels (3/5/0) — strongest section
- Labelled region, localised 9-column header
  (`meshtabs.js:1413-1423`), numeric weight/traffic
  columns with `<bdi>` (`meshtabs.js:1367-1370`) and
  identity row action (`meshtabs.js:1363`) (C1/C4/C5
  pass).
- Pager sizes are the contract 10/25/50 but current
  page is class-only, no `aria-current`, no range line
  (`meshtabs.js:1382-1410`) (C6 partial). Stacking uses
  the tunnels-only `data-l` mechanism, not `ent-stack`,
  and legacy `.hide-sm` hides data ≤1200px
  (`quantum-mesh.css:277`) (C7 partial). Empty and
  filtered-empty are distinguished in a `colspan` row
  under a visible header (`meshtabs.js:1424`) (C8
  partial).

### Cores (0/6/2) — weakest section
- Catalogue, artifacts and checker use three wrapper
  dialects (`app.js:13460`, `app.js:13727`,
  `app.js:14409`) (C1 partial) and empty-key
  `tr('', …)` headers throughout, e.g.
  `app.js:13461-13472`, plus an empty actions header
  (`app.js:13735`) (C2 fail).
- The `ctun-pager` is the only pager with a range line,
  but it is English-fallback only and a different
  pattern (`app.js:13473-13482`) (C6 partial). No
  stacked form (C7 fail).

### Benchmark (3/3/2)
- Both results tables sit in labelled regions
  (`app.js:10220`, `app.js:10488`) (C1 pass) and no
  pager is correct (C6 pass); D1/D4 hold (C5 pass).
- Headers are empty-key `tr('', …)` (`app.js:10220`,
  `app.js:10489-10492`) (C2 fail) and
  `min-width: 620px` remains (`enterprise.css:480`)
  with no stacked form (C7 fail).

### Cross-cutting
- Density is still a padding token only; `.ent-row-action`
  carries no minimum height (`enterprise.css:39-40`), so
  compact density can drop targets below the 32px floor
  (C3 partial in all six sections).
- Every header and cell is `white-space: nowrap`
  (`enterprise.css:30-33`), so wide tables depend on
  wrapper scroll or stacking that mostly does not exist.

## 4. Fix queue (owners per #120 §4/§6)

| ID | Fix | Owner |
|---|---|---|
| TQ1 | Shell convergence: retire `ctun-`/`art-`/`kt-tblwrap`, `tblwrap`, `sp-ttable`; label every scrollable wrapper | Frontend #1 |
| TQ2 | `scope="col"` on all headers, `th scope="row"` identity, no empty/icon-only headers | Frontend #1 shell, #2 adoption |
| TQ3 | Localise dashboard/cores/benchmark headers; remove empty-key `tr('', …)` table headers | Frontend #2 |
| TQ4 | One pager: 10/25/50, `aria-current="page"`, localised range line, 32px targets | Frontend #1 |
| TQ5 | `ent-stack` everywhere ≤640px; tunnels off `data-l`; delete column-hiding CSS and both 620px rules | Frontend #1 stack, #2 sections |
| TQ6 | Compact-density target floor: `min-height` on row/pager actions | Frontend #1 |
| TQ7 | States: header hidden for empty/error, `aria-busy` on wrapper, skeleton geometry | Frontend #2 |
| TQ8 | Delete dead `th.sortable` CSS; keep diagnostics sort as sole exception | Frontend #1 |

Order follows #120 §6: TQ1/TQ4/TQ6 shell first with the
agents pilot, then TQ5, then section adoption
(agents, tunnels, topologies, cores, benchmark,
dashboard), then TQ7. QA verifies; UI/UX accepts
visually per section.

## 5. QA plan — needs real testing, not claimed

- Screen-reader table navigation (NVDA/JAWS/VoiceOver)
  in FA and EN, stacked-card header semantics and
  `scope="row"` announcement once TQ2 lands.
- Keyboard-only traversal of wrapper regions, pager and
  row actions at 375px and 1440px, both directions.
- Compact-density touch targets and 200% zoom/reflow on
  the widest tables (tunnels 9, cores catalogue 11
  columns) on real devices.
- Screenshot evidence per section at 1440 and 375, FA
  and EN, populated and empty, from the 109-shot matrix
  before any sign-off; today 0/109.

## 6. Verdict

The table surface is materially unchanged since #120:
same 21 tables, same 7 scoped headers, same dialects,
same pager and stacking gaps. 10/48 checks pass, and
the passes cluster where meshtabs already did the work
(agents/tunnels wrappers, tunnels numerals/actions).
Nothing here blocks the manager's merge order for open
docs PRs; this re-audit is the evidence base for the
Frontend table migration, not a sign-off.
