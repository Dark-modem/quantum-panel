# Quantum Panel — Six-Section Responsive Re-Audit (Phase 2)

Status: re-audit only, no implementation or device claim.
Owner: Quantum UI Lead — UI/UX. Audited live `dev`
`97f84ab` against the responsive contract in
[`responsive-layout-standard.md`](./responsive-layout-standard.md)
(#109): layout switch points 640/1024px (480 type/padding
only), acceptance widths 1440/1024/768/375, page never
scrolls horizontally, data is never hidden by width.
Evidence is scripted source measurement of the eight
`internal/panel/` files with `file:line` citations.
Open PRs were verified pending and given no credit.
Real screenshots remain **0/109** (94 shootable /
15 blocked / 0 taken, incl. the blocked defined drawer shot); no visual sign-off
and no device testing is claimed.

## 1. Global measurement vs #109

- Width `@media` rules: **92** across 14 distinct widths
  (480, 500, 560, 600, 640, 700, 760, 761, 768, 799, 800,
  900, 1020, 1200, 1240 minus one unused in this scan:
  500/560/600/700/760/761/768/799/800/900/1020/1200/1240
  all still ship). Contract values are only {480, 640,
  1024}; **1024 appears zero times** and 640 is a minority
  cluster, so the §4 grep gate still fails everywhere.
  Largest clusters: 799 (15 in `enterprise.css`), 640,
  700, 760. At the 768 acceptance width components are
  still half-switched by cluster, exactly the #109 §1 risk.
- `@container` queries: 12, at 400/420/440/520/620/640/
  720/760/900/1060px — also off-contract values.
- `overflow-x`: 8 `auto` on named wrappers, 3 `hidden`;
  no page-level guard (correct per #109 §5), so any
  uncontained fixed width is still page h-scroll risk.
- `white-space:nowrap`: 115 declarations, unchanged.
  `min-width:0`: 185 uses (shrinkable children, keep).
- Fixed minimums above 320px still shipping:
  benchmark 620px (`enterprise.css:480`), tunnels table
  620px (`quantum-mesh.css:281`), topology graph 640px
  (`enterprise.css:1386`), map 680px
  (`enterprise.css:607`), cores tables 860px/640px
  (`enterprise.css:2587`, `enterprise.css:2656`, both
  removed in their ≤700px stacked mode).
- Data hidden by width still shipping: `.hide-sm`
  ≤1200px (`quantum-mesh.css:277`), agents columns 4/7/8
  ≤560px (`quantum-mesh.css:287-289`), topology index
  cell ≤799px (`enterprise.css:1645`), cores ID cell in
  mobile cards (`enterprise.css:2636`). #109 §5 bans all
  of these; none has been removed since #109.
- Strengths kept: viewport meta `viewport-fit=cover`
  (`index.html:5`), `.ent-stack` stacked CSS
  (`enterprise.css:482-487`) — still used by exactly one
  table (`app.js:4686`, dashboard errors).

## 2. Matrix — 6 sections × 8 checks = 48

Checks: C1 breakpoint conformance (640/1024 only);
C2 no page h-scroll (containment + affordance);
C3 no data hidden by width; C4 narrow 375 single-column/
stacked; C5 medium 768/1024 coherent; C6 wide 1440;
C7 touch targets + toolbar wrap; C8 RTL/logical layout.
Pass = source evidence satisfies the check; partial =
works with a named contract deviation; fail = contract
violated in shipped code. Rendering is unverified, so
no check that needs pixels is marked pass on that basis.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Dashboard | partial | partial | pass | partial | partial | pass | partial | partial |
| Agents | partial | partial | fail | partial | partial | pass | partial | partial |
| Topologies | partial | partial | partial | partial | partial | pass | partial | partial |
| Tunnels | partial | partial | fail | fail | partial | pass | partial | partial |
| Cores | partial | partial | partial | pass | partial | pass | pass | partial |
| Benchmark | partial | partial | pass | fail | partial | pass | partial | partial |

**Tally: 10 pass / 34 partial / 4 fail of 48.**

### 2.1 Agent-detail drawer responsive submatrix (separate denominator)

By manager verdict (2026-12-29) the agent-detail drawer (DD1,
independent tenth component) is scored in a **separate submatrix
with the same eight responsive checks C1–C8**. The main
denominator stays **48**; the drawer submatrix denominator is
**8**; **the two denominators are never summed** (no 56), and
shared evidence is not unique work. No drawer exists in merged
`dev` — agent detail is page drill-in plus `.mtb-modal` overlays,
the only drawer is the mobile navigation drawer, and open #305 /
#815 / Frontend #1 shell styles #826 receive no credit — so
**no check passes** without the merged Frontend #1 implementation
and real screenshot evidence (screenshots 0/109).

| Surface | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Agent-detail drawer | fail | partial | partial | fail | partial | partial | partial | partial |

**Drawer tally: 0 pass / 6 partial / 2 fail of 8.**

- C1 fail: no drawer breakpoint ships; existing agent detail
  switches at 700px, off the {480, 640, 1024} contract, and the
  ≤640px full-width drawer form exists only in open #305/#815.
- C2 partial: `.ent-modal` is viewport-capped
  (`min(94vw, 520px)`, `overflow: auto`, `enterprise.css:63-64`)
  and a nav drawer ships, but no drawer containment, body lock
  or `overscroll-behavior: contain` exists for detail.
- C3 partial: shipped agent detail data is not width-hidden in
  the drill-in head (stacks, `enterprise.css:1810-1817`), but
  drawer content hiding at any width is unverifiable until the
  surface exists; section column-hiding stays scored in §2.
- C4 fail: no full-width ≤640px drawer and no 375px drawer
  form ships; a 94vw modal is not the drawer surface.
- C5 partial: capped modal widths and the nav drawer are
  reusable evidence at 768/1024, but the contracted
  `min(560px, 100vw)` / `100dvh` drawer is unimplemented and
  unmeasured at both medium widths.
- C6 partial: wide detail exists as page/modal, but there is
  no 1440px drawer evidence; the defined shot
  `agents-agent-detail-drawer-1440-dark-fa.png` is blocked in
  the 109 pack (0/109 taken).
- C7 partial: agent detail actions ship, but drawer close/row
  targets and toolbar wrap are undefined in merged code (the
  ≥44px coarse-pointer rule is contract only, open #305/#815)
  and the section clear-filter target is still 28px.
- C8 partial: inline-end anchoring and logical properties are
  contracted (open #305/#815), but RTL mirroring of the drawer
  edge, back affordance and breadcrumb is unverified.

**Agents-row condition:** the Agents row in §2 may not be
reported pass — in whole or by rounding its tally — until
**all eight drawer checks pass** on merged implementation plus
screenshot evidence, so the drawer surface is never left
unmeasured behind a section pass. Until then Agents stays
1/6/1 of 8 within the main 48, and the drawer stays 0/6/2
of its separate 8.

## 3. Section evidence

### Dashboard (2/6/0)
Chart heights follow the contract pattern (240px, 180px
≤640, `enterprise.css:504-515` area) and no data is
hidden by width. Deviations: health-card reorder and
legend rail switch at 700/1020px, not 640/1024
(`enterprise.css:1842-1850`); legend scrolls silently
(`scrollbar-width:none`, same block); KPI value is
`nowrap` inside an `overflow:hidden` card
(`enterprise.css:2730`, `enterprise.css:2733`), so a
long FA value clips instead of wrapping at 375px.

### Agents (1/6/1)
Phone filter layout is genuinely good: search full-row,
2×2 filter grid, touch-height buttons
(`enterprise.css:1827-1835`), detail head stacks with
`overflow-wrap:anywhere` (`enterprise.css:1810-1817`) —
but at 700px, not 640. Fail: table columns 4/7/8 are
`display:none` ≤560px (`quantum-mesh.css:287-289`);
data vanishes instead of stacking, and the table never
adopts `.ent-stack`. Engine-chip rail scrolls silently
(`enterprise.css:1821-1822`); clear-filter target is
28px (`enterprise.css:1835`), below the 32px floor.

### Topologies (1/7/0)
List rows stack with `data-label` cells
(`enterprise.css:1396-1400`) — the model pattern — but
at 799px, with settings at 800px
(`enterprise.css:1406`), so 768px is stacked while
neighbouring components are not. Graph keeps
`min-width:640px` in a scroll well
(`enterprise.css:1381-1386`): contained, but at 375px
it is pan-by-scroll with no affordance and no fixed
240/200/180 height contract. Index cell hidden ≤799px
(`enterprise.css:1645`) is minor but still width-hiding.

### Tunnels (1/5/2)
Worst section. `.hide-sm` hides data ≤1200px
(`quantum-mesh.css:277`) — at the 1024 acceptance width
columns are already gone. Legacy table forces
`min-width:620px` + `nowrap` cells ≤700px
(`quantum-mesh.css:281-283`) instead of stacked cards,
so 375px is sideways scroll. The newer `.tnl-row`
grid does stack (`enterprise.css:1246`), proving the
pattern exists; the legacy surface is the blocker.
No sticky first column evidence for 641–1024.

### Cores (3/5/0)
Best section. Both tables become labelled cards with
44px targets (`enterprise.css:2625-2641`,
`enterprise.css:2677-2690`), removing their 860/640px
minimums in that mode. Deviations: switch at 700px not
640; ID cell hidden in cards (`enterprise.css:2636`);
above 700px the 860px table scrolls in-card
(`enterprise.css:2586-2587`) with no affordance.
ctunnel-first at every width still needs screenshot
proof, not source proof.

### Benchmark (2/5/1)
`min-width:620px` results table (`enterprise.css:480`)
with no stacked mode: 375px scrolls sideways and the
P0 #60 removal is still unimplemented. No width-hiding
of data, and wide layout is sound, hence the two
passes. Measured value truncation risk at 375px is
exactly what the stacked-card contract was written for.

## 4. Fix queue

| # | Item | Owner |
|---|---|---|
| RQ1 | Migrate clusters 700/760/799/800/900/1020 to 640/1024; grep gate {480,640,1024} | Frontend #1 |
| RQ2 | Remove `.hide-sm` and agents column-hiding; stack instead | Frontend #1 |
| RQ3 | Tunnels legacy table: stacked cards ≤640, remove 620px+nowrap, sticky name 641–1024 | Frontend #2 |
| RQ4 | Benchmark stacked result cards ≤640, remove 620px | Frontend #2 |
| RQ5 | Agents table `.ent-stack` adoption; clear-filter ≥32px | Frontend #2 |
| RQ6 | Graph: remove 640px minimum, fixed heights 240/200/180, pan affordance | Frontend #2 |
| RQ7 | Scroll affordances on legend/filter rails (no silent scroll) | Frontend #1 |
| RQ8 | Dashboard KPI value wrap/clip rule at 375 FA | Frontend #2 |
| RQ9 | Cores switch 700→640, restore ID in cards, scroller affordance | Frontend #2 |
| RQ10 | Container-query values onto 640/1024 | Frontend #1 |

Drawer closure is not a new queue denominator: it rides RQ1
(breakpoint), RQ2/RQ5 (agents stacking/targets) and the DD1
drawer item owned by Frontend #1, and closes only when all
eight §2.1 checks pass with the real drawer shot.
Order: RQ1–RQ2 (shared) → RQ3–RQ6 (section fails) →
RQ7–RQ10. Each item closes only on screenshot evidence
at 1440/1024/768/375 FA+EN, per #109 §8.

## 5. QA device plan (not executed)

1. Docker host + pinned Playwright run of the 109-shot
   matrix; responsive subset is every section ×
   1440/1024/768/375 × FA/EN, populated + one state.
2. Scripted assertion per shot:
   `scrollingElement.scrollWidth <= clientWidth`;
   list every in-card scroller and match it to §4.
3. Real devices: 375px-class phone (safe-area with
   `viewport-fit=cover`), 768/1024 tablet rotation,
   200% zoom reflow, FA font metrics at 375px,
   graph touch pan, sticky column in RTL.
4. UI/UX sign-off only after shots exist. Today:
   screenshots **0/109**, sign-off **none**, device
   testing **none** — this audit is source evidence only.
