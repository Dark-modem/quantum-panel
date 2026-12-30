# Screenshot execution pack — phase 1 visual acceptance

Execution pack for the screenshot plan in
[sections-gap-review.md](sections-gap-review.md) (§3.6/§4.6 of
[phase1-acceptance.md](phase1-acceptance.md)). This document is the
runnable matrix, fixtures, pass criteria and tool decision. **No
screenshots were taken for this document and none are claimed**;
execution starts per §6 once each state's blocker lands. Readiness
evidence: [dashboard-visual-review.md](dashboard-visual-review.md),
[sections-visual-review.md](sections-visual-review.md).

## 1. Matrix (pruned, prioritized)

Full cross-product (6 sections × 5 states × 4 viewports × 2 themes
× 2 languages = 480) is wasteful: theme/language do not change
layout, and mid viewports only test breakpoint transitions. Pruning
rationale: layout risk lives at 1440 (desktop) and 375 (stacked);
theme/language risk lives in the populated state; state risk
(empty/error/loading) is theme-independent except contrast, sampled
once per theme. Priority P0 = sign-off blocking, P1 = required,
P2 = sampled.

| Tier | Scope | Per section | × 6 | Priority |
|---|---|---|---|---|
| A core | populated × {1440, 375} × {dark, light} × {fa-RTL, en} | 8 | 48 | P0 |
| B states | {empty, error, loading} × {1440-dark-fa, 375-light-en} | 6 | 36 | P0 |
| C extras | section-specific states (§2), 1440-dark-fa unless noted | 2 | 12 | P1 |
| D sampled | populated × {1024, 768} × dark × fa | 2 | 12 | P2 |
| E drawer | agents agent-detail drawer (DD1), 1440-dark-fa | 1 (agents only) | 1 | P0 |

**Total: 48 + 36 + 12 + 12 + 1 = 109 shots** (94 shootable /
15 blocked / 0 taken; the drawer shot is blocked until Frontend #1
implements the DD1 drawer). A section signs off when
its A+B+C shots pass (16 shots; agents also needs the drawer shot,
17); D is shot once per release, not
per PR. Per implementation PR, only the touched section's A+B+C
subset is required (§3.6/§4.6 unchanged).

## 2. States and fixtures per section

Same fixture data across themes/languages/viewports; seed via the
mesh REST API like `tests/ui_smoke.py` does (real data, no mocks in
the UI). Fixture names are ASCII-stable so RTL shots test bidi
wrapping of Latin identifiers inside Persian text.

| Section | Populated fixture | Empty | Error | Loading | Extras (C) |
|---|---|---|---|---|---|
| dashboard | 4 agents, 6 tunnels, 24h chart data | no agents/tunnels | API 500 per widget | first-load skeleton | chart-empty, chart-error |
| agents | 12 agents, mixed status/role, pager page 1 | no agents; filtered-empty counts as empty shot variant | list fail + Retry | skeleton rows | add-wizard step 2, delete confirm |
| topologies | 3 topologies, detail with graph + tunnels | no topologies | list/detail/graph fail | skeleton rows/stats/graph | detail-graph selected node, create wizard |
| tunnels | 9 tunnels, mixed status, weights | no tunnels; filtered-empty variant | list fail; failed start/stop toast | skeleton rows; row spinner = loading variant | disabled action with reason (375), row spinner |
| cores | card grid: installed, update, not-installed, no-release | no artifacts; checker not run | load fail; install fail per-card | card skeletons | installing progress, checker fail |
| benchmark | wizard + results with measured/unmeasured/pending/error rows | no history; pre-run | run/poll fail, partial kept | progress running | results 4-row states, summary fa+en pair counts as the 2 |

Error fixtures are produced by stopping/failing the backing call
(route interception or stopped service), never by editing the DOM.
Loading fixtures use network throttling/delayed response so the
real skeleton renders; a shot of a hand-added class is invalid.

## 3. Naming and capture rules

Naming (unchanged from the plan):
`<section>-<state>-<width>-<theme>-<lang>.png`, e.g.
`agents-populated-1440-dark-fa.png`,
`tunnels-error-375-light-en.png`. State ∈ {populated, empty, error,
loading} plus the §2 extra slugs (chart-empty, chart-error,
wizard, delete-confirm, graph-selected, disabled-reason,
row-spinner, installing, checker-fail, results, summary,
agent-detail-drawer). The defined drawer shot is
`agents-agent-detail-drawer-1440-dark-fa.png`.

Capture rules: deviceScaleFactor 1; viewport height 900 (1440/1024),
1024 (768), 812 (375); full-page off (above-the-fold is the
acceptance surface; modals shot as-is); animations disabled via
`prefers-reduced-motion` emulation; wait for network idle + 300ms;
fixed clock/locale so timestamps are stable; no real credentials,
tokens or production hostnames in any shot.

## 4. Per-shot pass criteria

Every shot is checked against phase1-acceptance §2 (component
states) and its section checklist §3/§4. A shot passes only if all
apply:

1. No horizontal page scroll at any width (375 especially);
   tables stack or scroll inside their card only where §4 allows.
2. Sky-blue tokens visible: primary fill `#0c78b6` dark /
   `#0a689e` light, white label; no hue-217 blue remains.
3. State honesty: empty ≠ error ≠ loading visually and in copy;
   error shots show message + Retry; loading shows skeleton, never
   `—` placeholders or layout shift vs the populated shot.
4. RTL fa shots: mirrored layout, logical alignment, `<bdi>`
   isolation of Latin names/IPs, numbers tabular; en shots LTR.
5. Focus/hover not required in shots; disabled controls visibly
   disabled with reason where §4 requires (tunnels U4).
6. Text ≥12px, no clipped labels, touch targets ≥44px at 375.
7. Diff vs previous accepted shot of the same name: any change is
   intentional and noted in the PR; silent visual drift fails.

A checklist item that cannot pass is listed in the PR with reason +
follow-up; silent skips fail acceptance (§3.6/§4.6).

## 5. Blockers and owners (from visual reviews PR #69/#70)

Shooting a blocked state now only re-proves a known fail. Owner =
who unblocks; UI/UX owns execution and sign-off for all.

P0 evidence (danger-button initial focus, `setBtnLoading` shadow /
dead `aria-busy`) is keyboard, grep and screen-reader evidence,
not a screenshot; no button-loading shot is defined.

| Blocked shots | Blocker | Owner |
|---|---|---|
| dashboard chart-empty vs chart-error | G4 | Frontend #1 |
| dashboard KPI error+Retry | G3 | Frontend #1 |
| dashboard axis labels (populated chart) | G17 | Frontend #1 |
| agents modal/wizard, stacked 375 | A1, A3 | Frontend #1 |
| agents agent-detail drawer | DD1 drawer not implemented | Frontend #1 |
| topologies graph (scroll/height/tokens) | T1 | Frontend #1 |
| topologies error states | T4 | Frontend #1 |
| tunnels stacked, single-surface | U1, U2 | Frontend #1 |
| cores state badges, install loading | C2, C4 verification | Frontend #1 |
| benchmark results/unmeasured, 375 | B1 | Frontend #1 |
| all remaining A/B/C/D shots | none — shootable now | UI/UX |

## 6. Execution order and sign-off flow

1. Wave 1 (now): all unblocked A+B shots (dashboard skeleton/KPI/
   chart-with-data, agents list/filter, topologies list/empty,
   tunnels table, cores grid, benchmark wizard) — baseline set.
2. Wave 2: each blocked row of §5 within the PR that lands its fix;
   the fixing PR attaches that section's full A+B+C set.
3. Wave 3: D sampled set once, on the release candidate.
4. QA checks shots against §4 criteria; UI/UX signs off per
   section; senior manager gives final verdict/order; merging is
   the employer's Muse (workflow-file manual merge stays with the
   employer). Failed shots loop back to Frontend #1 with the shot
   name + criterion number.

## 7. Tool options (rule 3 review — nothing installed)

No tool is installed by this document; installation needs senior
manager approval first. Options from official/reliable sources:

| Option | Source | Access needed | Fit |
|---|---|---|---|
| Playwright (Python) in official MS container | Already in repo: `tests/ui_smoke.py` + `tests/ui_smoke_container_test.sh` pin `mcr.microsoft.com/playwright/python:v1.49.0-jammy`, `playwright==1.49.0`; seeds real data via REST, already screenshots desktop/phone fa/RTL | Docker on the runner; panel binary on localhost; no new accounts, no extra repo permissions | Exact fit: viewport/theme/locale emulation, route interception for error fixtures, reduced-motion, deterministic waits |
| Built-in Muse browser | Muse platform, already available | User's browser session; manual per-shot work | Poor fit for 109 deterministic shots; no fixture seeding or interception; keep for spot checks only |
| Headless Chrome / CDP directly | Google Chrome official builds | Local Chrome install; hand-rolled CDP client | Workable but re-implements Playwright; more code, more flake; no advantage here |

**Recommendation: Playwright via the repo's existing pinned
container** — zero new dependencies, already reviewed in-repo,
deterministic. The only new artifact is a screenshot script beside
`tests/ui_smoke.py` (Frontend #1 or UI/UX to add in the execution
PR, after manager approval). No hidden or extra access: localhost
panel + seeded fixture data only.
