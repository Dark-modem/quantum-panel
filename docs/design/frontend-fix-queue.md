# Quantum Panel — Unified Frontend Fix Queue (phase 1)

Single execution queue consolidating every fail/partial item from
[dashboard-visual-review.md](dashboard-visual-review.md) (PR #69:
27 criteria, 2 pass / 21 partial / 4 fail; gaps G1–G18) and
[sections-visual-review.md](sections-visual-review.md) (PR #70:
32 criteria, 1 pass / 21 partial / 10 fail; gaps A1–B4),
deduplicated across the six sections. Decisions in PR #60
(P0), #63 (P1) and #66 (P2) are referenced, not repeated;
screenshot shots are from the execution pack PR #71
([screenshot-execution-pack.md](screenshot-execution-pack.md)).
Closed items are not reopened (see end). No screenshots were
taken for this document.

## Ownership assumption

Frontend #1 owns the design system/shared components and the
dashboard (evidence: #38 tokens, #41 shared table/modal, #47
dashboard skeleton). Frontend #2 owns section page skeletons
(evidence: #35 Frontend #2 page skeletons). Where a section
item needs a shared pattern first, the dependency names it;
if the senior manager assigns differently, only the Owner
field changes, not the acceptance criterion.

## Counts

- Queue items: 28 (P0 6, P1 18, P2 4)
- Owners: Frontend #1 19, Frontend #2 9
- Source coverage: 56 fail/partial criteria (25 dashboard +
  31 sections) and 36 open/partial gaps (16 G + 20 A–B),
  each mapped in a Covers line below.

## Execution waves

1. Shared foundations: F01, F07, F08, F10, F11.
2. P0 section/dashboard fixes: F02–F06.
3. Tables, KPI, states, shell: F09, F12, F13, F19, F20.
4. Section completion: F14–F18, F21, F22.
5. Polish and keyboard: F23–F27.
6. Sign-off shots: F28 (per fixing PR, not only at the end).

## Queue

### F01 [P0] Single modal system + inline validation (agents, tunnels, forms)

- Owner: Frontend #1
- Priority: P0; Wave: 1
- Covers: 4.1.3, 4.3.2; A1, A4, G11
- Depends on: decisions #60 D1, #66 A4
- Acceptance: Only .ent-modal ships; .mtb-modal removed incl. edit/delete/weight; inline aria-invalid/aria-describedby errors, Next stays enabled, danger confirm names the entity
- Retake shots: agents-wizard-1440-dark-fa.png, agents-delete-confirm-1440-dark-fa.png, tunnels-populated-375-light-en.png

### F02 [P0] Tunnels: single list surface, legacy list removed

- Owner: Frontend #2
- Priority: P0; Wave: 2
- Covers: 4.3.6; U1
- Depends on: #60 D3; F08
- Acceptance: #tab-mtun table is the only tunnels list; #tunnelsListCard removed; topology detail is read-only summary + link to filtered table
- Retake shots: tunnels-populated-1440-dark-fa.png, tunnels-populated-375-dark-fa.png, tunnels-empty-1440-dark-fa.png

### F03 [P0] Topology graph contract (height, tokens, internal pan/zoom)

- Owner: Frontend #2
- Priority: P0; Wave: 2
- Covers: 4.2.2, 4.2.6; T1
- Depends on: #60 D2
- Acceptance: Fixed 240/200/180px heights in all states; token colors only (flag hex excepted); no page h-scroll; named keyboard-operable pan/zoom controls
- Retake shots: topologies-populated-1440-dark-fa.png, topologies-populated-375-dark-fa.png, topologies-graph-selected-1440-dark-fa.png

### F04 [P0] Benchmark four-state results + stacked table

- Owner: Frontend #2
- Priority: P0; Wave: 2
- Covers: 4.5.3, 4.5.6; B1
- Depends on: #60 D4
- Acceptance: measured/unmeasured/pending/error explicit in code and copy FA/EN; rank only on measured, no fake zero; min-width:620px removed, stacked data-label ≤640px
- Retake shots: benchmark-results-1440-dark-fa.png, benchmark-populated-375-dark-fa.png, benchmark-summary-1440-dark-fa.png

### F05 [P0] Dashboard chart empty vs error distinct

- Owner: Frontend #1
- Priority: P0; Wave: 2
- Covers: 3.2.3, 3.3.4; G4
- Depends on: #63 G4 decision
- Acceptance: Chart empty shows range-aware message, error shows message + Retry, neither is bare —; zero/empty/pending visually distinct
- Retake shots: dashboard-chart-empty-1440-dark-fa.png, dashboard-chart-error-1440-dark-fa.png

### F06 [P0] Dashboard KPI/chart per-widget error + Retry

- Owner: Frontend #1
- Priority: P0; Wave: 2
- Covers: 3.3.3; G3
- Depends on: #63 G3 decision
- Acceptance: Main dashboard catch renders per-widget error + Retry like peer cards; shell stays usable; no silent stale/—
- Retake shots: dashboard-error-1440-dark-fa.png, dashboard-error-375-light-en.png

### F07 [P1] Agents: shared table, filter bar, pager (kill .mtb-* dialect)

- Owner: Frontend #1
- Priority: P1; Wave: 1
- Covers: 4.1.1, 4.1.2; A2
- Depends on: shared table/modal #41; F01
- Acceptance: Agents render .ent-tbl with badge dot+text and named actions; §2.6 filter bar and ghost pager with --ac current page; no .mtb-cdd/.mtb-pager
- Retake shots: agents-populated-1440-dark-fa.png, agents-populated-375-light-en.png

### F08 [P1] Tunnels: shared table/actions, badge ≥12px

- Owner: Frontend #1
- Priority: P1; Wave: 1
- Covers: 4.3.1; U2
- Depends on: shared table #41; F02
- Acceptance: No .mtb-tun-tbl/.mtb-act; .ent-tbl with tabular cells; status badge dot+text at ≥12px
- Retake shots: tunnels-populated-1440-light-en.png, tunnels-populated-375-dark-fa.png

### F09 [P1] Stacked tables with data-label ≤640px (agents first)

- Owner: Frontend #1
- Priority: P1; Wave: 3
- Covers: 4.1.6; A3
- Depends on: F07, F08
- Acceptance: Agents (and tunnels via F02/F08) emit data-label on every cell; stacked mode ≤640px with no horizontal page scroll
- Retake shots: agents-populated-375-dark-fa.png, agents-populated-375-light-en.png

### F10 [P1] Button disabled/loading states §2.1

- Owner: Frontend #1
- Priority: P1; Wave: 1
- Covers: 3.3.5; G9
- Depends on: #63 G9 decision
- Acceptance: .quantum-btn disabled + loading (spinner, aria-busy, no width jump) defined once and used panel-wide; no full-page spinner
- Retake shots: dashboard-loading-1440-dark-fa.png, cores-installing-1440-dark-fa.png

### F11 [P1] Chart series/spark colors from tokens, no JS hex

- Owner: Frontend #1
- Priority: P1; Wave: 1
- Covers: 3.1.5, 3.5.6; G7, G8
- Depends on: tokens #38
- Acceptance: Series colors read --sc1/--sc2 (and status tokens); no hex literals or inline style strings for chart/spark in app.js; legend dot+label, axis 12px --mu
- Retake shots: dashboard-populated-1440-dark-fa.png, dashboard-populated-1440-light-en.png

### F12 [P1] KPI breakpoints 4/2×2/1 + uniform KPI anatomy

- Owner: Frontend #1
- Priority: P1; Wave: 3
- Covers: 3.1.4, 3.2.1, 3.5.1; G6
- Depends on: #63 G6 decision
- Acceptance: Explicit KPI grid rules at checklist widths; §2.3 anatomy, tabular numerals, unit once on every card type; breakpoint contract ≥1024/768–1023/≤640 documented in CSS
- Retake shots: dashboard-populated-1440-dark-fa.png, dashboard-populated-375-dark-fa.png, dashboard-populated-768-dark-fa.png

### F13 [P1] State honesty everywhere: empty vs filtered-empty vs error vs skeleton

- Owner: Frontend #1
- Priority: P1; Wave: 3
- Covers: 3.2.4, 3.3.1, 3.3.2, 4.1.4, 4.3.4, 4.4.4, 4.5.4; U3, B3
- Depends on: F05, F06, F10
- Acceptance: Per-widget empty + CTA, filtered-empty distinct, per-card error + Retry, skeleton rows/cards at final height with no shift, in dashboard and all five sections
- Retake shots: dashboard-empty-1440-dark-fa.png, agents-empty-375-light-en.png, tunnels-error-1440-dark-fa.png, cores-loading-1440-dark-fa.png, benchmark-empty-1440-dark-fa.png

### F14 [P1] Topologies hero/wizard/error on shared patterns

- Owner: Frontend #2
- Priority: P1; Wave: 4
- Covers: 4.2.1, 4.2.3, 4.2.4; T2, T3, T4
- Depends on: F01, F03; shared selectable card
- Acceptance: Hero stats use §2.3 anatomy, one H1; one stepper with selectable cards (border+check+pressed) and visible Next reason; per-card error + Retry instead of banner-only
- Retake shots: topologies-populated-1440-light-en.png, topologies-wizard-1440-dark-fa.png, topologies-error-1440-dark-fa.png

### F15 [P1] Cores shared card shell, four-state badge, shared rows

- Owner: Frontend #2
- Priority: P1; Wave: 4
- Covers: 4.4.1, 4.4.3; C1, C2, C3
- Depends on: shared shell/badge from Frontend #1
- Acceptance: No .eng-* dialect for shell/actions; title 14px, nothing <12px; one four-state badge mapping; artifact/checker as §2.2 table/shared rows with named pass/fail
- Retake shots: cores-populated-1440-dark-fa.png, cores-populated-375-light-en.png, cores-checker-fail-1440-dark-fa.png

### F16 [P1] Benchmark wizard/progress on the one wizard pattern

- Owner: Frontend #2
- Priority: P1; Wave: 4
- Covers: 4.5.1, 4.5.2; B2
- Depends on: F14 shared stepper
- Acceptance: No .pbw-* duplicate; shared stepper/cards, visible Next reason; token progress bar, tabular %, named phase, §2.1 cancel, consent ≥12px
- Retake shots: benchmark-populated-1440-dark-fa.png, benchmark-loading-1440-dark-fa.png

### F17 [P1] Chart axis labels per range (7D/30D) + tooltip date

- Owner: Frontend #1
- Priority: P1; Wave: 4
- Covers: 3.1.5; G17
- Depends on: F11
- Acceptance: 1H/6H/24H time, 7D weekday+day, 30D day+month, FA/EN localised; tooltip always date+time; 375px thins ticks instead of shrinking/rotating
- Retake shots: dashboard-populated-1440-dark-fa.png, dashboard-populated-375-light-en.png

### F18 [P1] Dashboard range filter on shared filter pattern + name chain

- Owner: Frontend #1
- Priority: P1; Wave: 4
- Covers: 3.4.4; G12
- Depends on: §2.6 filter pattern
- Acceptance: Range control uses the shared segmented/filter pattern with pressed state; icon-only controls named; one name button→dialog→toast panel-wide
- Retake shots: dashboard-populated-1440-light-en.png

### F19 [P1] Shared table alignment contract

- Owner: Frontend #1
- Priority: P1; Wave: 3
- Covers: 3.5.1; G10
- Depends on: shared table #41
- Acceptance: Numeric cells end-aligned tabular, text start-aligned, actions end-aligned in .ent-tbl across sections; verified in populated shots
- Retake shots: agents-populated-1440-dark-fa.png, tunnels-populated-1440-dark-fa.png

### F20 [P1] Shell layout literals + heading structure

- Owner: Frontend #1
- Priority: P1; Wave: 3
- Covers: 3.1.1, 3.1.2, 3.1.3; G5, G14
- Depends on: tokens #38
- Acceptance: Page 1180px/sidebar 232px with token padding and no h-scroll; no 6/10/14px literals in new CSS; one H1 24px per screen, card titles H4 14px, nothing <12px
- Retake shots: dashboard-populated-1440-dark-fa.png, dashboard-populated-375-dark-fa.png

### F21 [P1] RTL/bidi/ellipsis audit across sections

- Owner: Frontend #2
- Priority: P1; Wave: 4
- Covers: 3.4.1, 3.4.2, 3.4.3, 3.4.5, 4.1.5, 4.2.5, 4.3.5, 4.4.5, 4.5.5; G13, B4
- Depends on: RTL baseline #44; F14, F16
- Acceptance: Logical properties only (no physical tooltip positioning), directional icons mirror and others do not, numbers/IPs/names in <bdi> tabular, long labels ellipsis with no overflow at 375px, benchmark stepper mirrors logically
- Retake shots: dashboard-populated-375-dark-fa.png, agents-populated-1440-dark-fa.png, topologies-populated-1440-dark-fa.png, benchmark-summary-1440-dark-fa.png

### F22 [P1] Cores grid breakpoints + install loading guard

- Owner: Frontend #2
- Priority: P1; Wave: 4
- Covers: 4.4.2, 4.4.6; C4
- Depends on: F10, F15
- Acceptance: Grid 3/2/1 at the 1024/768/375 contract; §2.1 actions only; install/update loading + progress FA/EN, card actions disabled without height jump, install error returns to prior state with per-card Retry
- Retake shots: cores-populated-768-dark-fa.png, cores-installing-1440-dark-fa.png, cores-error-375-light-en.png

### F23 [P2] Tunnels disabled actions visible with reason

- Owner: Frontend #2
- Priority: P2; Wave: 5
- Covers: 4.3.3; U4
- Depends on: #66 U4; F08
- Acceptance: Disabled actions always visible and disabled with visible 12px reason in popover (not tooltip-only, not hidden/no-op); keyboard focus skips them
- Retake shots: tunnels-disabled-reason-375-dark-fa.png

### F24 [P2] Modal dimensions/close, KPI hover/chips, explicit touch targets

- Owner: Frontend #1
- Priority: P2; Wave: 5
- Covers: 3.5.2; G15, G16, G18
- Depends on: #66 G15–G18; F01, F12
- Acceptance: Modal 520/640px, calc(100dvh - 2*--sp-4), fixed header/footer, body-only scroll, plain 32/44px close; non-interactive KPI no hover, agents KPI one focusable element with --ac-b30 border hover, chip 18px/icon 14px; legend/filter targets 32px fine / 44px coarse both axes, global min-width:44px removed after component coverage
- Retake shots: dashboard-populated-375-dark-fa.png, agents-wizard-1440-dark-fa.png

### F25 [P2] Badge colour discipline: --gold premium only, --sc second series only

- Owner: Frontend #1
- Priority: P2; Wave: 5
- Covers: 3.2.2
- Depends on: F11
- Acceptance: Status badge dot+text everywhere; gold appears only on premium, series tokens only on chart series; verified in dark/light populated shots
- Retake shots: dashboard-populated-1440-dark-fa.png, dashboard-populated-1440-light-en.png

### F26 [P1] Keyboard pass: order, focus ring, modal trap/Esc, listbox

- Owner: Frontend #1
- Priority: P1; Wave: 5
- Covers: 3.5.3
- Depends on: F01, F07
- Acceptance: Tab order follows visual order, visible focus ring, modal trap + Escape + focus restore, listbox keyboard pattern; QA keyboard pass recorded
- Retake shots: agents-wizard-1440-dark-fa.png

### F27 [P2] Reduced motion/transparency/contrast fallbacks

- Owner: Frontend #1
- Priority: P2; Wave: 5
- Covers: 3.5.5
- Depends on: —
- Acceptance: prefers-reduced-motion, reduced-transparency (glass fallback) and contrast fallbacks defined for dashboard shell and shared components
- Retake shots: dashboard-populated-1440-dark-fa.png

### F28 [P1] Screenshot sign-off set attached per fixing PR

- Owner: Frontend #1
- Priority: P1; Wave: 6
- Covers: 3.6.1, 4.6.1
- Depends on: screenshot pack #71; F01–F27
- Acceptance: Each fixing PR attaches its section A+B+C shots (16/section) named per pack §3 and checked against pack §4; UI/UX signs off per section; D sampled set once on release candidate
- Retake shots: all A+B+C shots per touched section (pack §1)

## Closed — not reopened

- G1 sky-blue tokens (closed, #38); G2 first-load skeleton
  activation (closed). Criteria 3.5.4 contrast, 3.6.2 and
  4.6.2 non-passing listing: pass.

## Merge/reporting

Each fixing PR reports to the senior manager immediately with
head, CI, mergeable, tests and dependency, and attaches its
section shots (F28). Final verdict/order is the senior
manager's; merging is the employer's Muse; workflow-file
manual merge stays with the employer.
