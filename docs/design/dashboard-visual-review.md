# Quantum Panel — Dashboard Visual Review (merged skeleton)

Review of the merged dashboard skeleton and shared components on
`dev` against [phase1-acceptance.md](phase1-acceptance.md) §3,
[dashboard-gap-review.md](dashboard-gap-review.md) G1–G18, and the
dashboard-relevant P0/P1/P2 decisions. Code-evidence review only:
no screenshots were taken for this document, and no visual pass is
claimed from code alone where the criterion needs rendered pixels.

## Base and method

- Base: `Dark-modem/quantum-panel:dev` at
  `d54f819fb97d1851a23b9e9cf727010ebce629b7`.
- Fork `showalterfranklin6-art/quantum-panel:dev` (`9d5d291`)
  contains that head; fork is synced, no sync PR was needed.
- Evidence: local worktree checked out at exactly the base SHA
  above (fetched from upstream), so every `file:line` below is the
  base tree, not a stale clone. Paths are under `internal/panel/`.
- Merged work visible in base history affecting the dashboard:
  #33 dashboard-skeleton contract, #38 sky-blue tokens, #41 shared
  table/modal, #47 dashboard skeleton. PR #32/#42/#50/#60/#63/#66
  (design docs) are not merged into this base yet.

Verdicts: **pass** = criterion met in code as written;
**partial** = mechanism exists but a named part is missing or
unverifiable from code; **fail** = criterion contradicted by code.

## §3.1 Layout

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 3.1.1 | Page 1180px, sidebar 232px, token padding, no h-scroll | partial | `tokens.css:460` sidebar 232px, `tokens.css:461` page 1180px, `enterprise.css:8` `.ent-page` uses the token | Verify padding tokens + no h-scroll in screenshots; Frontend #1 |
| 3.1.2 | Spacing tokens only, no 6/10/14px in new CSS | partial | Token gaps in use (`enterprise.css:10`), but literal gaps remain, e.g. `enterprise.css:269` `gap:10px`, `enterprise.css:312` `gap:14px` | Sweep literals to `--sp-*`; Frontend #1 |
| 3.1.3 | One H1 24px, card titles H4 14px, nothing <12px | partial | Two `<h1>` in shell: `index.html:1475`, `index.html:1542` | One H1 per screen, card titles as H4; Frontend #1 |
| 3.1.4 | KPI row 4 / 2×2 / 1 at checklist widths | partial | No explicit 4→2→1 KPI grid rule found; dashboard order rule only at `enterprise.css:1181` | Add explicit breakpoints per P1 decision; Frontend #1 |
| 3.1.5 | Chart full width, min-height 240/180, axis 12px `--mu`, series tokens, legend dot+label | partial | Loading min-height `enterprise.css:504` 240px, `enterprise.css:505` 180px; series colors are hex literals `app.js:13126` area (`#38bdf8`/`#a66bfa`), not `--sc1`/`--sc2` (`tokens.css:175`) | Series colors from tokens; Frontend #1 |

## §3.2 KPI cards and chart area

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 3.2.1 | KPI anatomy §2.3, tabular numerals, unit once | partial | Tabular numerals `tokens.css:163`; anatomy not uniform across card types | Unify anatomy; Frontend #1 |
| 3.2.2 | Status badge dot+text; `--gold` premium only, `--sc` second series only | partial | Badge tints tokenised `tokens.css:143`; gold/series usage needs visual check | Screenshot check; UI/UX sign-off |
| 3.2.3 | Chart empty: range-aware message, no fake zeros | fail | Empty renders bare `—`: `app.js:13137` | Empty pattern with range message (G4); Frontend #1 |
| 3.2.4 | Chart/KPI loading skeletons at final height, independent | partial | `.dash-loading` skeleton `enterprise.css:494`, chart height `enterprise.css:504` | Per-widget independence check; Frontend #1 |

## §3.3 Empty / error / loading states

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 3.3.1 | First-load skeletons match layout, no `—`, no shift | partial | Skeleton starts in markup `index.html:1590` (`dash-loading`, `aria-busy`), removed `app.js:2450`; shift unverifiable without shots | Before/after screenshots; UI/UX |
| 3.3.2 | Empty dashboard: per-widget empty + next step/CTA, nothing red | partial | Shared empty pattern exists (`.ent-empty`), dashboard CTA coverage not in code evidence | Per-widget empty+CTA; Frontend #1 |
| 3.3.3 | API error: per-widget error + Retry, shell usable | partial | Peer cards get error+Retry `app.js:2452` via `stateError` `app.js:109`; main dashboard catch keeps stale/`—` silently `app.js:3519` | KPI/chart error+Retry (G3); Frontend #1 |
| 3.3.4 | Zero vs empty vs pending distinct | fail | Chart empty and error identical bare `—`: `app.js:13137`, `app.js:13230` | Distinct states (G4); Frontend #1 |
| 3.3.5 | Loading buttons §2.1, no full-page spinner | partial | No `.quantum-btn` disabled/loading rule found in `tokens.css`/`enterprise.css`/`base.css` | Button states (G9); Frontend #1 |

## §3.4 Persian RTL + English

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 3.4.1 | RTL mirrors via logical properties only | partial | Physical positioning remains, e.g. tooltip `app.js:13200` `tip.style.left` | Logical properties in new CSS; Frontend #1 |
| 3.4.2 | Directional icons mirror, others do not | partial | No mirroring rule found in dashboard CSS evidence | Icon mirror rule + check; Frontend #1 |
| 3.4.3 | Numbers/IPs LTR in `<bdi>`, tabular, Vazirmatn | partial | `<bdi>` used in JS rendering (67 occurrences in `app.js`), tabular `tokens.css:163`; coverage per value unverified | Audit dashboard values (G13); Frontend #1 |
| 3.4.4 | Icon-only controls named; one name button→dialog→toast | partial | Range buttons named/pressed state `index.html:1658`; full name chain unverified | Name-chain audit; Frontend #1 |
| 3.4.5 | Long labels ellipsis, no wrap/overflow at 375px | partial | No dashboard-wide ellipsis rule in evidence | Truncation rules + 375px shots; Frontend #1 |

## §3.5 Responsive and interaction

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 3.5.1 | Breakpoints ≥1024 / 768–1023 / ≤640, stacked table `data-label` | partial | ≤640 body 15px token `tokens.css:166`; KPI/table breakpoint contract incomplete (3.1.4) | Breakpoint contract; Frontend #1 |
| 3.5.2 | Touch ≥44px coarse, 32px fine icon buttons | partial | Coarse close-button rule `enterprise.css:82`; legend/filter rely on global rule (G18) | Explicit component targets; Frontend #1 |
| 3.5.3 | Keyboard order, focus ring, modal trap/Esc, listbox | partial | Shared modal merged (#41) but trap/Esc not verified in this review | Keyboard pass in QA; QA + Frontend #1 |
| 3.5.4 | Contrast ≥4.5:1 text, accent pairs §1.1 | pass | Sky-blue landed: hue 202 `tokens.css:125`, dark fill `hsl(202 88% 38%)` `tokens.css:155`, light 33% `tokens.css:156`, hover darken `tokens.css:231` | None for tokens; status-on-tint in shots |
| 3.5.5 | Reduced motion/transparency/contrast fallbacks | partial | Reduced-motion rules present, e.g. `enterprise.css:55`, `enterprise.css:508`; glass fallback unverified | Transparency/contrast fallback; Frontend #1 |
| 3.5.6 | No hex/size/radius/spacing literals in new CSS/JS | fail | Series/spark hex in JS: `app.js:13126` area, spark colors near `app.js:13089` | Tokenise chart colors (G7/G8); Frontend #1 |

## §3.6 Sign-off

| # | Criterion | Verdict | Evidence | Remaining fix / owner |
|---|---|---|---|---|
| 3.6.1 | Screenshots 1440/375 × dark/light × FA/EN + states | fail | No screenshots exist yet; plan only in sections-gap-review | Execute screenshot plan; UI/UX after fixes |
| 3.6.2 | Non-passing items listed with reason + follow-up | pass | This document lists every partial/fail with owner | Keep updated per fix PR; UI/UX |

## Gap closure G1–G18 on this base

| Gap | State | Evidence |
|---|---|---|
| G1 sky-blue tokens | closed | `tokens.css:125`, `tokens.css:155`, `tokens.css:231` |
| G2 skeleton never activates | closed | `index.html:1590`, `enterprise.css:494`, removal `app.js:2450` |
| G3 silent API error | partial | peer error+Retry `app.js:2452`; KPI catch silent `app.js:3519` |
| G4 chart empty = error | open | `app.js:13137`, `app.js:13230` both bare `—` |
| G5 shell widths/padding | partial | tokens `tokens.css:460`; literal gaps remain `enterprise.css:269` |
| G6 KPI breakpoints | open | no explicit 4/2/1 rule (3.1.4) |
| G7 chart series hex | open | hex series colors in `app.js` chart block |
| G8 dashboard CSS in JS strings | partial | no `<style>` injection found in `app.js`; inline style strings remain |
| G9 button disabled/loading | open | no `.quantum-btn` state rule found |
| G10 table alignment | partial | shared table merged (#41); alignment unverified here |
| G11 form error ARIA | open | no `aria-invalid` in `app.js`/`index.html` |
| G12 range filter pattern | partial | segmented pressed buttons `index.html:1658`, not shared filter pattern |
| G13 RTL `<bdi>`/physical | partial | `<bdi>` in JS; physical tooltip positioning `app.js:13200` |
| G14 heading structure | partial | two `<h1>` `index.html:1475`, `index.html:1542` |
| G15 modal dimensions/close | partial | wide modal 640px `enterprise.css:69`; base width unverified |
| G16 KPI hover/chips | partial | no KPI hover rule found; chip size unverified |
| G17 axis labels 7D/30D | open | x labels time-only `app.js:13162` |
| G18 legend/filter touch | partial | coarse rule `enterprise.css:82` only |

## Screenshot execution readiness

- Can be shot now (meaningful): first-load skeleton, KPI row,
  chart with data, dark/light × FA/EN at 1440/375 — these test
  3.1.1, 3.2.1, 3.3.1, 3.4, 3.5.1.
- Blocked / not yet meaningful: chart empty vs error (G4),
  KPI error+Retry (G3), button loading (G9), axis labels (G17) —
  shooting these now would only re-prove known fails.
- No screenshots were taken for this review; readiness above is
  the execution queue once G3/G4/G9 land.

## Summary

Criteria verdicts and gap states are counted from the tables
above by script at publication time; see PR description. Merge
order for design docs remains #32 (after QA) → #42 → #50 → #60 →
#63 → #66, then this review; final verdict/order is the senior
manager's, merging is the employer's Muse.
