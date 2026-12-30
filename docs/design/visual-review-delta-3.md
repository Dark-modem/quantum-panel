# Quantum Panel — Visual Review Delta 3 (phase 2)

Third delta against [visual-review-delta.md](visual-review-delta.md)
(#82) and [visual-review-delta-2.md](visual-review-delta-2.md)
(#152), and the fix queue in
[frontend-fix-queue.md](frontend-fix-queue.md) (#75): the same
59 criteria and the same 28 queue items, re-measured against
live panel code. Every criterion row is present below.
Code-evidence review only. **Screenshots: 0/108. No visual
sign-off is claimed.**

## Base and method

- Delta-2 base (#152): `dev` at `e98ca31`.
- Delta-3 base: `dev` at
  `97f84ab7491ccc25bf08eabcc41e8836865b0ceb`, verified live
  before this review (dev had advanced past `45c2a00` seen at
  the #193 check). Panel files fetched at that SHA; every
  `file:line` is that tree, paths under `internal/panel/`.
- Open PRs #176, #177, #184, #188, #190, #193 verified open
  and **not credited**; only merged panel code counts.
- Panel merges since delta 2 credited here: dashboard CSS
  slices completed into `enterprise.css` (#130–#161 line),
  benchmark cards to shared `ent-card` (#131), empty states
  announce `role="status"` (#164), dashboard G16/G17/G18 and
  remaining G9 (#169), plus backend benchmark `partial_error`
  (#165) and cores contract work (#167/#170) — backend moves
  a verdict only where the UI renders it, and `data_state`
  still has **zero references** in panel UI code.
- Verdicts keep #69/#70 meaning: pass / partial / fail as in
  delta 2.

## Counts (pass / partial / fail), denominator 59

| Section | Criteria | #152 delta 2 | Delta 3 |
|---|---|---|---|
| Dashboard (§3) | 27 | 6 / 20 / 1 | 6 / 20 / 1 |
| Agents (§4.1) | 6 | 0 / 3 / 3 | 0 / 3 / 3 |
| Topologies (§4.2) | 6 | 0 / 5 / 1 | 0 / 5 / 1 |
| Tunnels (§4.3) | 6 | 0 / 3 / 3 | 0 / 3 / 3 |
| Cores (§4.4) | 6 | 0 / 6 / 0 | 0 / 6 / 0 |
| Benchmark (§4.5) | 6 | 0 / 4 / 2 | 0 / 4 / 2 |
| Sign-off (§4.6) | 2 | 1 / 0 / 1 | 1 / 0 / 1 |
| **Total** | **59** | **7 / 41 / 11** | **7 / 41 / 11** |

**0 criteria changed verdict.** Merged work improved evidence
inside partials (axis labels, legend touch target, empty-state
announcements, CSS-in-stylesheet) but every improved criterion
still has a named missing part, and the blocking dialects
(`.mtb-*`, `.eng-*`, `.pbw-*`, legacy tunnels, benchmark
620px) still ship. 7 + 41 + 11 = 59.

## Dashboard criteria (27)

| # | Criterion | Verdict | Evidence at delta-3 base |
|---|---|---|---|
| 3.1.1 | Page/sidebar tokens, no h-scroll | partial | tokens shell; h-scroll needs shots (0/108) |
| 3.1.2 | Spacing tokens only | partial | literal gaps remain `enterprise.css:269`, `enterprise.css:312` |
| 3.1.3 | One H1, card titles H4, ≥12px | partial | h4 titles `index.html:1587`; two `<h1>` `index.html:1469`, `index.html:1536` |
| 3.1.4 | KPI row 4/2×2/1 | pass | container breakpoints (delta 1, re-verified in CSS) |
| 3.1.5 | Chart height/axis/series/legend | pass | axis now range-aware `app.js:12506`; series tokens |
| 3.2.1 | KPI anatomy, tabular, unit once | partial | tabular `index.html:318`; anatomy not uniform |
| 3.2.2 | Badge dot+text, gold/sc discipline | partial | needs populated shots |
| 3.2.3 | Chart empty range-aware | pass | `stateEmpty` `app.js:103`, dashboard empty `app.js:3182` |
| 3.2.4 | Loading skeletons final height | partial | `dash-loading` cleared `app.js:3168`; independence unshot |
| 3.3.1 | First-load skeleton, no shift | partial | shift unverifiable without shots |
| 3.3.2 | Empty dashboard per-widget CTA | partial | banner empty+Setup `app.js:3182`; per-widget incomplete |
| 3.3.3 | API error per-widget + Retry | partial | banner+Retry `app.js:3539`; KPI stale under banner |
| 3.3.4 | Zero vs empty vs pending distinct | pass | empty `app.js:3182` vs error `app.js:3539` |
| 3.3.5 | Loading buttons §2.1 | partial | `setBtnLoading` still shadowed `app.js:117` vs `app.js:1542` |
| 3.4.1 | RTL logical properties | partial | dashboard logical `index.html:283`; five sections unaudited in shots |
| 3.4.2 | Directional icons mirror | partial | no mirroring rule verified |
| 3.4.3 | Numbers/IPs `<bdi>` tabular | partial | 67 `<bdi>` in `app.js`; per-value coverage unverified |
| 3.4.4 | Icon-only named, name chain | partial | name chain unaudited |
| 3.4.5 | Ellipsis 375px | partial | no dashboard-wide rule; unshot |
| 3.5.1 | Breakpoints + stacked data-label | partial | KPI contract only; stacked incomplete |
| 3.5.2 | Touch ≥44 coarse / 32 fine | partial | legend 32/44 `enterprise.css:3407`; range still 30px `index.html:431` |
| 3.5.3 | Keyboard, focus, trap/Esc | partial | focus-visible `enterprise.css:44`; trap/Esc unverified |
| 3.5.4 | Contrast ≥4.5 accent pairs | pass | hue 202 pairs `tokens.css:152`–`tokens.css:155` |
| 3.5.5 | Reduced motion/transparency | partial | reduced-motion `enterprise.css:55`; transparency open |
| 3.5.6 | No literals in new CSS/JS | partial | injected `dashCss` gone (0 in `app.js`); 11 hex remain e.g. `app.js:5664` |
| 3.6.1 | Screenshot set dashboard | fail | 0/108 screenshots exist |
| 3.6.2 | Non-passing listed | pass | this document |

## Five-section + sign-off criteria (32)

| # | Criterion | Verdict | Evidence at delta-3 base |
|---|---|---|---|
| 4.1.1 | Agents ent-tbl, no mtb | partial | `.mtb-cdd` 44 refs `meshtabs.js:1231` |
| 4.1.2 | Agents filter bar + pager | fail | `.mtb-cdd`/pager dialect remains `meshtabs.js:1227` |
| 4.1.3 | Agents single modal + validation | fail | `.mtb-modal` ships `meshtabs.js:529`; `setFieldError` no call sites `app.js:122` |
| 4.1.4 | Agents states distinct | partial | shared empty `app.js:104` role=status; filtered/skeleton unverified |
| 4.1.5 | Agents RTL/bdi/ellipsis | partial | 23 `<bdi>` in `meshtabs.js`; coverage unverified |
| 4.1.6 | Agents stacked data-label | fail | 0 `data-label` in `meshtabs.js` |
| 4.2.1 | Topologies list/hero/H1/badge | partial | hero dialect remains; list data-label in `topology.js` |
| 4.2.2 | Graph height/tokens/controls | fail | `.topo-map-scroll` overflow-x `enterprise.css:1381`, used `topology.js:905` |
| 4.2.3 | Topologies stepper/cards | partial | card semantics unverified |
| 4.2.4 | Topologies empty/error/skeleton | partial | empty role=status (#164); per-card Retry missing |
| 4.2.5 | Topologies RTL/bdi | partial | 4 `<bdi>` in `topology.js`; coverage unverified |
| 4.2.6 | Topologies responsive/graph 180 | partial | graph scroll fails 4.2.2 |
| 4.3.1 | Tunnels ent-tbl, badge ≥12 | fail | `.mtb-tun-tbl` 23 refs; badge 11px `meshtabs.js:601` |
| 4.3.2 | Tunnels single modal/form | fail | `.mtb-modal` `meshtabs.js:529` |
| 4.3.3 | Tunnels disabled with reason | partial | visible-reason pattern not in code |
| 4.3.4 | Tunnels states distinct | partial | empty role=status (#164); pending distinction unverified |
| 4.3.5 | Tunnels RTL/bdi/ellipsis | partial | coverage unverified |
| 4.3.6 | Tunnels stacked, single surface | fail | `#tunnelsListCard` ships `index.html:1770`; 0 data-label |
| 4.4.1 | Cores shared shell/badge/chips | partial | `.eng-*` dialect remains `index.html:2078` |
| 4.4.2 | Cores §2.1 actions/install guard | partial | `.eng-act` 16 refs in `app.js` |
| 4.4.3 | Cores artifact/checker rows | partial | div rows remain |
| 4.4.4 | Cores states/skeletons | partial | `.eng-skel` dialect; empty role=status (#164) |
| 4.4.5 | Cores RTL/bdi/ellipsis | partial | coverage unverified; `data_state` 0 refs in UI |
| 4.4.6 | Cores grid 3/2/1, stacked | partial | breakpoints off contract |
| 4.5.1 | Benchmark shared stepper/cards | partial | `.pbw-steps` duplicate `app.js:9814`; cards ent-card (#131) |
| 4.5.2 | Benchmark progress/cancel/consent | partial | token/phase/consent unverified |
| 4.5.3 | Benchmark four-state results | fail | no `unmeasured` in UI; backend `data_state` unrendered (0 refs) |
| 4.5.4 | Benchmark empty/error/skeleton | partial | partial_error backend (#165) not rendered as UI state |
| 4.5.5 | Benchmark RTL/bdi/ellipsis | partial | stepper mirroring unverified |
| 4.5.6 | Benchmark stacked ≤640 | fail | `min-width: 620px` `enterprise.css:480` |
| 4.6.1 | Screenshot set five sections | fail | 0/108 screenshots exist |
| 4.6.2 | Non-passing listed | pass | this document |

## What improved without a verdict change

- F17/G17 axis labels: 24h shows HH:MM, longer ranges show a
  localised date (`app.js:12506`, `app.js:12655`) — queue item
  closed below; criterion 3.1.5 was already pass.
- G18 legend touch: `.chart-legend .lg-item` 32px, 44px
  coarse (`enterprise.css:3407`–`enterprise.css:3408`); range
  segments remain 30px (`index.html:431`), so 3.5.2/F24 stay
  partial.
- G8 CSS-in-JS: injected `dashCss` is gone (0 references in
  `app.js`); 11 hex literals remain (e.g. terminal theme
  `app.js:5664`), so 3.5.6/F11 stay partial.
- Empty states announce: shared `stateEmpty` carries
  `role="status"` (`app.js:104`) after #164; per-card Retry
  and filtered-empty distinctions still missing, so the
  section state criteria stay partial.
- Benchmark cards carry shared `ent-card` (#131); the `.pbw-*`
  wizard duplicate (40 references in `app.js`) remains, so
  4.5.1 stays partial and F16 stays open.
- G9 remaining: `setBtnLoading` is **still shadowed**
  (`app.js:117` vs `app.js:1542`); the `aria-busy` path still
  never runs. F10 stays partial for exactly this reason.

## Fix-queue delta 3 (PR #75, F01–F28), denominator 28

| Item | Name | State | Evidence |
|---|---|---|---|
| F01 | single modal + inline validation | open | `.mtb-modal` `meshtabs.js:529`; `setFieldError` 1 ref, no call sites |
| F02 | tunnels single surface | open | `#tunnelsListCard` `index.html:1770` |
| F03 | topology graph contract | open | overflow-x:auto `enterprise.css:1381` |
| F04 | benchmark four-state + stacked | open | no `unmeasured`; 620px `enterprise.css:480`; `data_state` unrendered |
| F05 | chart empty vs error | closed | `app.js:3182` vs `app.js:3539` |
| F06 | per-widget error + Retry | partial | banner+chart Retry; KPI stale `app.js:3539` |
| F07 | agents shared table/filter/pager | open | `.mtb-*` unchanged |
| F08 | tunnels shared table/actions | open | `.mtb-tun-tbl` 23 refs |
| F09 | stacked data-label | open | 0 in `meshtabs.js` |
| F10 | button loading §2.1 | partial | shadowed `app.js:117` vs `app.js:1542` despite #169 G9 |
| F11 | chart colours/no JS hex | partial | dashboard CSS fully in stylesheet, `dashCss` 0; 11 hex remain |
| F12 | KPI breakpoints + anatomy | partial | breakpoints closed; anatomy open |
| F13 | state honesty everywhere | partial | empty role=status #164; backend states unrendered |
| F14 | topologies hero/wizard/error | partial | hero/wizard remain |
| F15 | cores shared shell/badge/rows | partial | `.eng-*` remains |
| F16 | benchmark wizard pattern | open | `.pbw-*` 40 refs `app.js`; ent-card #131 only |
| F17 | chart axis labels per range | closed | 24h HH:MM, else localised date `app.js:12506`, `app.js:12655` (#169) |
| F18 | range filter + name chain | partial | pattern landed; chain unaudited; 30px `index.html:431` |
| F19 | shared table alignment | partial | alignment unshot |
| F20 | shell literals + headings | partial | h4 titles; two h1 remain |
| F21 | RTL/bidi/ellipsis audit | partial | dashboard done; five sections/375 open |
| F22 | cores grid + install guard | open | unchanged |
| F23 | tunnels disabled with reason | open | unchanged |
| F24 | modal/KPI/touch polish | partial | legend 32/44 `enterprise.css:3407` (#169 G18); range 30px remains |
| F25 | badge colour discipline | open | needs populated shots |
| F26 | keyboard pass | partial | focus ring; trap/Esc unverified |
| F27 | reduced motion/transparency | partial | motion guard; transparency open |
| F28 | screenshot sign-off set | open | 0/108; Docker host blocker |

Queue accounting: **2 closed** (F05, F17), **14 partial**
(F06, F10–F15, F18–F21, F24, F26, F27), **12 open**
(F01–F04, F07–F09, F16, F22, F23, F25, F28);
2 + 14 + 12 = 28. Against delta 2 (1 / 13 / 14) exactly two
items moved: F17 open → closed, F24 open → partial.

Relation to queue 2 (#176, open, denominator 55 = 27 carried
+ 28 new Q-items): this delta is the re-measurement #176
explicitly waited for. Carried unresolved items drop from 27
to **26** (F17 closed); the Q01–Q28 denominator is unchanged
and not double-counted here. #176 itself is not credited or
edited by this document; updating its carried table is a
separate PR after manager verdict.

## Real-test needs (explicit)

- Screenshots 0/108; F28 needs the Docker host + pinned
  Playwright run (preparation in open #193). No rendered-pixel,
  device, keyboard/AT, or sign-off claim is made.
- Cheapest next verdict movement: render cores/benchmark
  `data_state` + staleness (backend done, UI 0 references),
  un-shadow `setBtnLoading` (F10), F01–F04 dialect removal,
  range segment 30px → 32px (F24 remainder), F28 run.

## Summary

Criteria **7 pass / 41 partial / 11 fail of 59 — unchanged
from #152**; queue **2 closed / 14 partial / 12 open of 28**
(F17 closed, F24 partial). Final verdict/order is the senior
manager's; merging is the employer's Muse.
