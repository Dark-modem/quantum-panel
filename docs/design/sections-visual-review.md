# Quantum Panel — Five-Section Visual Review (merged skeleton)

Review of agents, topologies, tunnels, cores and benchmark on
`dev` against [phase1-acceptance.md](phase1-acceptance.md) §4,
[sections-gap-review.md](sections-gap-review.md) A1–B4, and the
P0/P1/P2 decisions. Code-evidence review only: no screenshots
were taken for this document, and no visual pass is claimed from
code alone where the criterion needs rendered pixels.

## Base and method

- Base: `Dark-modem/quantum-panel:dev` at
  `d54f819fb97d1851a23b9e9cf727010ebce629b7` (re-verified live).
- Fork `showalterfranklin6-art/quantum-panel:dev` (`9d5d291`)
  contains that head; fork is synced, no sync PR was needed.
- Evidence: local worktree at exactly the base SHA, so every
  `file:line` below is the base tree. Paths under
  `internal/panel/`.
- Merged work in base affecting these sections: #38 sky-blue
  tokens, #41 shared table/modal, #44 RTL/theme baseline, #46
  topologies list errors. Design docs #32/#42/#50/#60/#63/#66 are
  not merged into this base yet; PR #66 was re-checked at review
  time: open, `mergeable_state: clean` (was `unstable` at open).

Verdicts: **pass** = criterion met in code as written;
**partial** = mechanism exists but a named part is missing or
unverifiable from code; **fail** = criterion contradicted by code.

## §4.1 Agents

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 4.1.1 | `.ent-tbl` table, no `.mtb-*` overrides, badge dot+text, named actions | partial | Shared table exists (`enterprise.css:482` stack mode) but agents render via `.mtb-*` dialect (`meshtabs.js:525` injected styles, 44 `mtb-cdd` refs) | Migrate table to §2.2 (A2); Frontend #1 |
| 4.1.2 | §2.6 filter bar, ghost pager, `--ac` current page | fail | `.mtb-cdd` dropdown dialect and `.mtb-pager` remain (`meshtabs.js:1395`) | Shared filter + pager (A2); Frontend #1 |
| 4.1.3 | Single §2.4 modal, §2.5 inline validation, danger confirm with name | fail | Two modal systems: `.ent-modal` (`index.html:3530`) and `.mtb-modal` (`meshtabs.js:529`); no `aria-invalid` anywhere in panel JS/HTML | P0 decision 1 + A4; Frontend #1 |
| 4.1.4 | Empty vs filtered-empty distinct, per-card error+Retry, skeleton rows | partial | Shared empty/error pattern used (`meshtabs.js:433`, `meshtabs.js:443`); filtered-empty distinction and skeleton rows unverified | Distinct states + skeletons; Frontend #1 |
| 4.1.5 | RTL logical mirroring, `<bdi>` values, ellipsis at 375px | partial | RTL baseline merged (#44); agents-specific `<bdi>`/ellipsis coverage unverified | Audit values (A3); Frontend #1 |
| 4.1.6 | Full table ≥1024, stacked `data-label` ≤640, no h-scroll | fail | Stack mode exists (`enterprise.css:486`) but agents table emits no `data-label` (0 in `meshtabs.js`) | Stacked agents table (A3); Frontend #1 |

## §4.2 Topologies

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 4.2.1 | `.ent-tbl` list, §2.3 hero stats, one H1, badge dot+text | partial | List emits `data-label` cells (`topology.js:1476`) but hero is `.topo-stat` section component (`topology.js:1219`), not §2.3 | Shared stat anatomy (T2); Frontend #1 |
| 4.2.2 | Graph min-height 240/180, token colors, `--ac` ring, named controls | fail | `.topo-map-scroll { overflow-x:auto }` (`enterprise.css:1375`), no min-height contract; hex in hero artwork (`topology.js:1494`) | P0 decision 2 (T1); Frontend #1 |
| 4.2.3 | One stepper, selectable cards border+check+pressed, Next reason visible | partial | Wizard exists; card semantics/reason text unverified against §4.2 | Shared selectable card (T3); Frontend #1 |
| 4.2.4 | Empty+CTA, per-card error+Retry, skeletons at final height | partial | Empty hero with CTA (`topology.js:1497`); errors surface via banner (`topology.js:1271`), not per-card Retry | Per-card error (T4); Frontend #1 |
| 4.2.5 | RTL mirroring, `<bdi>` names/addresses, icons mirror | partial | `<bdi>` on topology name (`topology.js:1476`); full coverage unverified | RTL audit; Frontend #1 |
| 4.2.6 | Side-by-side ≥1024, stats 2×2 at 768, stacked ≤640, graph 180px | partial | Stacked list cells exist (`enterprise.css:1392`); graph height/scroll fails 4.2.2 | Graph contract (T1); Frontend #1 |

## §4.3 Tunnels

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 4.3.1 | `.ent-tbl`, no `.mtb-tun-tbl`/`.mtb-act`, badge ≥12px, tabular cells | fail | `.mtb-tun-tbl` (23 refs) and `.mtb-act` (33 refs) in `meshtabs.js`; badge `font-size:11px` (`meshtabs.js:601`) | Shared table/actions (U2); Frontend #1 |
| 4.3.2 | Single §2.4 modal/§2.5 form, selectable cards, danger confirm named | fail | Second modal system `.mtb-modal` (`meshtabs.js:529`) still ships | P0 decisions 1+3; Frontend #1 |
| 4.3.3 | Disabled actions visible with reason, not hidden/no-op | partial | Disabled strings exist (`meshtabs.js:87` tooltip copy); visible-reason pattern per P2 U4 not in code | Reasoned disabled (U4); Frontend #1 |
| 4.3.4 | Empty/filtered-empty, per-card error+Retry, skeleton rows | partial | Shared empty/error (`meshtabs.js:433`); pending/empty/zero distinction unverified (U3) | Distinct states (U3); Frontend #1 |
| 4.3.5 | RTL mirroring without hacks, `<bdi>` endpoints/keys, ellipsis | partial | RTL baseline merged (#44); tunnels-specific coverage unverified | RTL audit; Frontend #1 |
| 4.3.6 | Full table ≥1024, stacked `data-label` ≤640, no h-scroll | fail | Tunnels table emits no `data-label` (0 in `meshtabs.js`); legacy list `#tunnelsListCard` still ships (`index.html:1775`) | Single surface + stack (U1); Frontend #1 |

## §4.4 Cores

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 4.4.1 | Shared card shell, title 14px, nothing <12px, four-state badge, §2.6 chips | partial | `.eng-grid` card grid (`enterprise.css:1986`) is section dialect; four states exist in model, shared badge mapping unverified | Shared card/badge (C1/C2); Frontend #1 |
| 4.4.2 | §2.1 actions only, install loading+progress, disabled with reason | partial | `.eng-act` dialect remains (19 refs in `app.js`); loading guard unverified | §2.1 actions (C1/C4); Frontend #1 |
| 4.4.3 | Artifact/checker as §2.2 table/shared rows, badge pass/fail named | partial | Sub-lists exist; table-like div structure not yet replaced (C3) | Shared rows (C3); Frontend #1 |
| 4.4.4 | Empty+CTA, checker-not-run distinct, per-card error+Retry, skeletons | partial | `.ent-skel` used in shell (`index.html:1972`); cores card skeletons are `.eng-skel` dialect (`enterprise.css:2037`) | Shared states (C1); Frontend #1 |
| 4.4.5 | RTL mirroring, `<bdi>` versions/hashes, ellipsis, no wrap | partial | RTL baseline merged (#44); cores-specific coverage unverified | RTL audit; Frontend #1 |
| 4.4.6 | Grid 3/2/1 columns, stacked tables ≤640, no h-scroll | partial | Grid is 3 cols, 2 at ≤1240, 1 at ≤760 (`enterprise.css:1986`), not the 1024/768/375 contract | Breakpoint contract; Frontend #1 |

## §4.5 Benchmark

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 4.5.1 | Shared stepper/cards, Next reason visible, summary labels match | partial | `.pbw-steps` stepper (`app.js:9794`) is a duplicate pattern, not shared with §4.2 | One wizard pattern (B2/B4); Frontend #1 |
| 4.5.2 | Token progress, tabular %, phase named, cancel §2.1, consent ≥12px | partial | Progress rendering exists; token/phase-name/consent size unverified in code evidence | Running-state contract (B2); Frontend #1 |
| 4.5.3 | `.ent-tbl` results, explicit measured/unmeasured/pending/error, no fake zero/rank | fail | Results table is `.ent-tbl bench-results` (`app.js:10200`) but no `unmeasured` state in code (0 refs) | P0 decision 4 (B1); Frontend #1 |
| 4.5.4 | Empty+run CTA, error+Retry with partial results, skeleton rows | partial | History/results render; empty pattern vs hidden shell unverified (B3) | Empty pattern (B3); Frontend #1 |
| 4.5.5 | RTL stepper mirror, `<bdi>` rates/pairs, ellipsis at 375px | partial | RTL baseline merged (#44); stepper mirroring unverified (B4) | RTL audit (B4); Frontend #1 |
| 4.5.6 | Cards grid ≥1024, stacked results ≤640, no h-scroll | fail | `.ent-tbl.bench-results { min-width: 620px }` (`enterprise.css:480`) forces horizontal scroll | Remove min-width, stack (B1); Frontend #1 |

## §4.6 Sign-off (all five sections)

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 4.6.1 | Screenshots 1440/375 × dark/light × FA/EN + states per section | fail | No screenshots exist yet; plan only in sections-gap-review | Execute screenshot plan; UI/UX after fixes |
| 4.6.2 | Non-passing items listed with reason + follow-up | pass | This document lists every partial/fail with owner | Keep updated per fix PR; UI/UX |

## Gap closure A1–B4 on this base

| Gap | State | Evidence |
|---|---|---|
| A1 two Add-agent flows/modals | open | `.mtb-modal` `meshtabs.js:529` + `.ent-modal` `index.html:3530` |
| A2 `.mtb-*` table/filter/pager | open | `.mtb-cdd` dialect, `.mtb-pager` `meshtabs.js:1395` |
| A3 no stacked agents table | partial | stack CSS `enterprise.css:486`, no `data-label` emitted |
| A4 toast/disabled-Next validation | open | no `aria-invalid` in panel code |
| T1 graph h-scroll, no min-height | open | `enterprise.css:1375` overflow-x:auto |
| T2 hero/detail section components | partial | `.topo-stat` `topology.js:1219`, list `data-label` landed |
| T3 wizard cards third implementation | open | section wizard, shared card not adopted |
| T4 banner error, not per-card | partial | list errors improved (#46); banner remains `topology.js:1271` |
| U1 two tunnels surfaces | open | `#tunnelsListCard` `index.html:1775` + table tab |
| U2 `.mtb-tun-tbl`, 11px badges | open | `meshtabs.js:601` 11px badge |
| U3 pending/empty/zero alike | partial | shared empty/error `meshtabs.js:433`; distinction unverified |
| U4 disabled hidden/no-op | partial | reason copy `meshtabs.js:87`; visible-reason pattern absent |
| C1 `.eng-*` dialect | partial | `.eng-grid` `enterprise.css:1986`; shared shell partly used |
| C2 four-state badge mapping | partial | states in model; one shared mapping unverified |
| C3 artifact/checker div lists | open | sub-lists not yet §2.2/shared rows |
| C4 install loading guard | partial | actions exist; §2.1 loading/progress unverified |
| B1 unmeasured state + h-scroll | open | no `unmeasured` in code; `enterprise.css:480` min-width |
| B2 `.pbw-*` duplicates | open | `.pbw-steps` `app.js:9794` |
| B3 empty/history hide | partial | results render `app.js:10200`; empty pattern unverified |
| B4 summary labels/RTL stepper | partial | RTL baseline #44; stepper mirror unverified |

## Screenshot execution readiness

- Agents: list/filter at 1440/375 both themes/languages can be
  shot now; modal and stacked shots blocked by A1/A3.
- Topologies: list and empty hero can be shot now; graph shots
  blocked by T1 (scroll/height), error shots by T4.
- Tunnels: table list can be shot now; stacked and single-surface
  shots blocked by U1/U2.
- Cores: card grid can be shot now; state-badge and install
  loading shots blocked by C2/C4 verification.
- Benchmark: wizard steps can be shot now; results/unmeasured
  and 375px shots blocked by B1.
- No screenshots were taken for this review; readiness above is
  the execution queue once the P0 fixes land.

## Summary

Criteria verdicts and gap states are counted from the tables
above by script at publication time; see PR description. Merge
order for design docs remains #32 (after QA) → #42 → #50 → #60 →
#63 → #66, then the dashboard review and this review; final
verdict/order is the senior manager's, merging is the employer's
Muse.
