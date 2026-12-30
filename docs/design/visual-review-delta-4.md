# Visual review delta 4 — Quantum UI Lead, UI/UX

Remeasurement on merged `dev` `175db0a` (2026-12-28 Tehran).
Open PRs (#190, #250, #251, #255, #256, #259, #260, #262, #263,
#264, #266, #267, #268 and all others) are pending and receive
**no credit**; only merged code counts. Since delta 3 (#196,
merged), #176/#177/#184/#188/#193/#198/#200/#201 also merged —
all documentation, no panel-code change — so verdicts below are
re-verified against live code, not assumed.

- Criteria denominator **59**: **7 pass / 41 partial / 11 fail**,
  unchanged from delta 3. No criterion moved.
- Fix queue (#75) denominator **28**: **2 closed / 14 partial /
  12 open**, unchanged.
- Queue 2 (#176) denominator **54** = 26 carried unresolved
  (14 partial + 12 open) + 28 new Q01–Q28, **0 closed**; no
  Q-item has merged implementation evidence yet.
- Screenshots **0/109** (94 shootable / 15 blocked / 0 taken);
  **no visual sign-off**.

Manager verdict (2026-12-29): the denominator stays **59** at
**7 pass / 41 partial / 11 fail**; no criterion moved and no
separate drawer criterion is added, because pilot X41 and the
defined agent-detail drawer shot already cover it — double
counting is forbidden. Acceptance evidence for the criteria
below is bound to the later decisions: DD1 (agent detail is an
inline-end drawer, dialog only for confirmation/bounded forms;
Frontend #1 implements, QA verifies), dashboard Q1–Q6 (sole
Q5 title «نرخ ترافیک ایجنت‌ها» / Agent traffic rate, sole stale
word «کهنه», FA Jalali / EN Gregorian with explicit locale and
no stored-calendar override), SC9 (one copy registry, 69
`state.*` keys plus `tuNoVitals`, 0/69 wired, no parallel or
synonym copy), and the sorting ban (no sorting in any of the
six sections this phase, fixed order, `i-sort` unused).
Decisions are not implementation claims; a future pass may not
rest on pre-decision wording.

Key live evidence: `setBtnLoading` still shadowed
(`internal/panel/app.js:117` vs `internal/panel/app.js:1542`),
`setFieldError` definition only, no call site
(`internal/panel/app.js:122`), P0 `entConfirm` initial focus on
the danger button (`internal/panel/app.js:260`), `.mtb-modal`
ships (`internal/panel/meshtabs.js:525`), 0 `data-label` in
`meshtabs.js`, legacy tunnels surface ships
(`internal/panel/index.html:1770`), benchmark
`min-width: 620px` (`internal/panel/enterprise.css:480`),
backend `data_state`/`unmeasured` 0 UI references, range segment
still 30px (`internal/panel/index.html:431`) vs legend 32/44px
(`internal/panel/enterprise.css:3407`), 11 hex literals remain
in `app.js`, two `<h1>` remain.

## Criteria (59)

| ID | Criterion | Verdict | Evidence |
|---|---|---|---|
| 3.1.1 | Page/sidebar tokens, no h-scroll | partial | tokens shell; h-scroll needs shots (0/109) |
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
| 3.6.1 | Screenshot set dashboard | fail | 0/109 screenshots exist |
| 3.6.2 | Non-passing listed | pass | this document |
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
| 4.6.1 | Screenshot set five sections | fail | 0/109 screenshots exist |
| 4.6.2 | Non-passing listed | pass | this document |

## Fix queue F01–F28 (28)

| ID | Item | State | Evidence |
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
| F28 | screenshot sign-off set | open | 0/109; Docker host blocker |

Queue accounting: **2 closed** (F05, F17), **14 partial**,
**12 open** = 28. Queue 2 accounting: 26 carried + 28 new
Q01–Q28 = **54**, 0 closed, owners Frontend #1 32 / #2 14 /
shared 8 per #176. F28/Q-wave-6 screenshot sign-off remains
blocked on a Docker host with the pinned Playwright image;
0/109 taken, no sign-off claimed.

Next remeasurement triggers: any merged Frontend fix (F10/Q22
un-shadow, Q16 danger-focus, F01–F04 dialect removal, range
30px→32px) or the 109-shot run. Final verdict/order is the
senior manager's.
