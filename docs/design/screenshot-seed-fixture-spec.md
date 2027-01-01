# Screenshot seed and fixture specification — phase 2

Canonical seed/fixture contract for the 108-shot visual-acceptance
matrix, by Quantum UI Lead — UI/UX. Inputs re-read on live `dev`
`f66bca9`: [screenshot-execution-pack.md](./screenshot-execution-pack.md)
(matrix, fixtures, pass criteria), [screenshot-run-preparation.md](./screenshot-run-preparation.md)
(readiness audit), and `tests/ui_screenshots.py` (the runner).

**Real screenshots taken: 0/108. No execution, device test or visual
sign-off is claimed.** This document specifies the data and clock the
first real run must use; it does not run the panel, Docker or
Playwright, and nothing was installed for it. Open PRs were treated
as pending and given no credit; only merged `dev` code was counted.

## 1. Denominator and fixture assignment

Matrix (pack §1, unchanged): **108 = A48 + B36 + C12 + D12**, six
sections × 18 shots. Every shot maps to exactly one fixture class:

| Fixture class | Shots | Source of truth |
|---|---|---|
| `seeded` populated (A48 + D12) | 60 | canonical seed §3, one dataset for all |
| `fresh-panel` empty (B) | 12 | untouched disposable data dir, before seeding |
| `api-500-intercept` error (B) | 12 | route interception, seeded panel behind it |
| `api-delay-intercept` loading (B) | 12 | route delay, seeded panel behind it |
| `seeded+action` extras (C) | 12 | canonical seed + one real UI action each |
| **Total** | **108** | |

Readiness today (runner `BLOCKED` map, verified by `--self-test` and
`--dry-run` for this audit: A48/B36/C12/D12, 108 unique names,
blocked=14): **94 shootable, 14 blocked, 0 taken** (§6). "Shootable"
is a script property, not a pass prediction and not seed completeness:
§2 shows the current seed is thinner than §3, so populated shots
taken before the seed is extended must be labelled
`seed=partial` in the report and cannot sign a section off.

## 2. Current seed audit (what the runner actually creates)

`seed()` in `tests/ui_screenshots.py` creates, through the mesh REST
API with the panel's own CSRF pattern: 3 datacenters, 4 servers
(2 iran + 2 foreign), and 1 generated topology
(`tunnels_per_pair=3`). It returns only
`{datacenters, servers, tunnels}` counts. Gaps against §3:

| # | Gap | Sections affected | Owner |
|---|---|---|---|
| S1 | No agent status/role variety, no pager-sized list (4 servers, pack asks 12 agents) | agents, dashboard | Backend/QA + UI/UX |
| S2 | One topology only; no second/third topology, no selected-graph fixture | topologies | Backend/QA + UI/UX |
| S3 | Tunnel count/status/weight mix is whatever generation yields; not asserted | tunnels, dashboard | Backend/QA + UI/UX |
| S4 | **Cores not seeded at all**: no installed / update-available / not-installed / no-release cards | cores (all 8 A + 2 D populated) | Backend/QA |
| S5 | **Benchmark not seeded at all**: no history, no measured/unmeasured/pending/error rows | benchmark (all 8 A + 2 D populated) | Backend/QA |
| S6 | No 24h traffic series; dashboard chart depends on live accumulation | dashboard | Backend/QA |
| S7 | No fixed clock/timezone; timestamps and uptimes drift between runs | all | UI/UX + QA |
| S8 | Seed result is counts only; no per-section assertion that the fixture is visible | all | UI/UX |

UI/UX does not invent API payloads for S4–S6: Backend/QA must confirm
safe fixture endpoints (or a fixture import) for core artifacts,
benchmark history and traffic history on a disposable panel. Until
then cores/benchmark populated shots are near-empty and must not be
read as populated evidence.

## 3. Canonical seed dataset (target)

One dataset, identical across theme/language/viewport, ASCII-stable
names so FA shots exercise bidi wrapping of Latin identifiers. IDs
are assigned by the panel; the seed script must resolve by name, never
hard-code numeric IDs. No real hostnames, tokens or credentials in
any seeded field; addresses use documentation ranges only.

| Entity | Count | Required variety |
|---|---|---|
| Datacenters | 3 | 2 iran + 1 foreign, distinct price coefficients |
| Agents/servers | 12 | pager page 1 full; mixed role (iran/foreign); statuses covering online, offline, pending, unknown, revoked per status vocabulary; one long Latin name for truncation |
| Topologies | 3 | one multi-member graph (selected-node fixture), one small, one with a disabled member |
| Tunnels | 9 | mixed up/down/disabled, weights spanning the wizard range, one disabled with a reason (U4 fixture), one long name |
| Dashboard traffic | 24h series | hourly points with a peak, a zero stretch and a gap; agent/tunnel counts derivable from the rows above, never seeded separately |
| Cores | 4 cards | installed-current, update-available, not-installed, no-release; ctunnel present and first |
| Benchmark | 1 history run | 4 rows: measured, unmeasured, pending, error; summary derivable from the rows |

Rules: seed through real APIs or a Backend-confirmed fixture import
only — no DOM edits, no hand-added classes, no direct database
writes unless Backend/QA own and document them. Seeding is
idempotent-by-reset: each run starts from a fresh disposable data
dir; re-running against a seeded dir is forbidden (empty must stay
empty). The seed step asserts §3 counts and variety and fails the run
before any populated shot if an assertion misses; a thinner seed may
only proceed with the manager's recorded acceptance and
`seed=partial` labelling per §1.

## 4. Deterministic clock, locale and randomness

| Dimension | Contract | Owner |
|---|---|---|
| Browser clock | Frozen at one recorded instant for every context (Playwright clock API or equivalent); the instant is printed in the report | UI/UX (script), QA (verify) |
| Panel clock | Same frozen instant on the disposable host, or Backend-confirmed time injection; seeded timestamps are offsets from it (e.g. last-seen −5m, −2h, −3d) | DevOps/Backend |
| Timezone | `Asia/Tehran` for fa, `UTC` for en, set explicitly per context; never inherited from the host | UI/UX |
| Locale | `fa-IR` / `en-US` per shot (runner already sets this); Jalali vs Gregorian follows the dashboard Q4 verdict, not host defaults | UI/UX |
| Theme/language | `gre_theme` + `quantum_lang` init script per shot (already in runner); no reliance on stored state | UI/UX |
| Motion | `reduced_motion=reduce` (already in runner); animations must not decide pixel diffs | UI/UX |
| Randomness | Any generated name/ID/port derives from a fixed seed string recorded in the report; no wall-clock or random suffixes in visible text | Backend/QA |
| Network | Localhost only, pinned Playwright image by digest (preparation §4); no external fonts/CDN at capture time | DevOps |

If the panel clock cannot be frozen, the fallback is masked diff
regions for timestamps/uptimes, decided and recorded before the
release D run — not silent acceptance of drift (preparation gap 5).

## 5. Run order and per-fixture procedure

Fixed order, one disposable panel: (1) fresh-panel empty B shots;
(2) seed §3 with assertions; (3) populated A/D and extras C;
(4) error B via `**/ui/api/**` HTTP 500 interception;
(5) loading B via route delay. Error/loading interception must not
cover the session-refresh path in a way that logs the panel out; QA
confirms per section on the first run and the intercept scope is
adjusted in the runner, never by editing the DOM. Extras C use one
real UI action on seeded data each; a missing control is an honest
`failed` with owner, never a faked shot. Credentials come from the
environment for a throwaway admin on the disposable panel only; the
runner's built-in defaults must never point at a real deployment.

## 6. The 14 blocked shots (reported, never dropped)

| Section | Blocked | Shots | Blocker | Owner |
|---|---|---|---|---|
| dashboard | error ×2, chart-empty, chart-error | 4 | G3, G4 | Frontend #1 |
| agents | wizard, delete-confirm | 2 | A1 | Frontend #1 |
| topologies | error ×2, graph-selected | 3 | T4, T1 | Frontend #1 |
| tunnels | disabled-reason | 1 | U4 | Frontend #1 |
| cores | installing, checker-fail | 2 | C4 verification | Frontend #1 |
| benchmark | results, summary | 2 | B1 | Frontend #1 |
| **Total** | | **14** | | |

Unblocking requires both the Frontend fix merged and the runner
updated in the same change (remove the `BLOCKED` entry, add the real
`EXTRA_ACTIONS` entry where the shot is a C extra, seed fixture from
§3 present). Blocked shots stay in `screenshots-report.json` with
blocker and owner until then; silently dropping one fails acceptance.

## 7. Owners and next steps

| # | Work | Owner | Next step |
|---|---|---|---|
| 1 | Docker host + pinned Playwright + disposable panel | DevOps | Provision, record dev SHA, run preparation §4 |
| 2 | Cores/benchmark/traffic fixture endpoints (S4–S6) | Backend/QA | Confirm safe endpoints or fixture import; document payloads |
| 3 | Extend `seed()` to §3 + assertions (S1–S3, S8) | UI/UX + Backend/QA | One runner PR after step 2; `--self-test` stays green |
| 4 | Frozen clock/timezone in runner and host (S7) | UI/UX + DevOps | Implement §4 or record masked-region fallback |
| 5 | 14 blocked fixes + runner unblock (§6) | Frontend #1 | Per fix queue; unblock in the fixing PR |
| 6 | Judge shots vs pack §4, criteria and section acceptance | QA + UI/UX | Human checks 2/3/5/7; manager final verdict |

## 8. Acceptance for the seed itself

The seed is accepted when, on a fresh disposable panel: §3 counts and
variety assert green; empty shots precede seeding; two consecutive
runs produce identical visible text (clock §4) and diffs only where a
code change intends them; the report records dev SHA, frozen instant,
seed completeness (`full`/`partial`) and the 14 blocked entries; and
no shot contains a real hostname, token or credential. Section
sign-off still needs its A+B+C 16 shots passing pack §4 — seed
acceptance alone signs nothing off. Today: **0/108 taken, seed
partial (S1–S8 open), no sign-off.**

## 9. TW-UIUX-06 endpoint/selector closure list (2026-12-30, UI/UX Lead, UI/UX)

This section supersedes the 108/14 counts above for runner closure.
Official denominator is **109 = taken 73 + failed 9 + blocked 15 +
loading missing 12** (DevOps run 52657351164 completed/failure;
rerun 52675226694 also completed/failure). No visual sign-off is
claimed. The 9 failed are the 8 non-blocked B error shots for
agents/tunnels/cores/benchmark plus `tunnels-row-spinner`; the 12
loading are B loading for all six sections × {1440-dark-fa,
375-light-en}. Count for this list: **9 + 12 = 21**.

Common contract for every row: `{base}` is read at runtime from
`document.documentElement.dataset.base` (fallback: current pathname
without trailing slash), never hardcoded `/ui`. Register the route
before opening the section; intercept **only** the exact endpoint in
the row — bootstrap/auth/session/health and every other API continue
normally (delaying or cutting all API was the failure cause). Error
rows fulfill that one GET with HTTP 500 JSON
`{"error":"screenshot fixture: backend cut"}`, wait for the selector,
settle 300 ms, shoot, then remove the route and click Retry to prove
recovery. Loading rows hold that one GET until the selector is
visible + 300 ms, shoot, then release it and verify the populated
surface replaces the skeleton. At 375, non-dashboard sections open
only via `#menuBtn` → wait `#drawer.open` →
`#drawerNav button[data-tab="<tab>"]` → wait nav drawer closed.
Seed assertions (§3) run before interception; a missing seed is a
failed shot with owner, never a DOM edit or forced click.

### 9.1 Failed 9 — exact intercept, selector, expected state, seed

| # | Shot | Intercept only | Stable selector | Expected state | Seed required |
|---|---|---|---|---|---|
| F1 | `agents-error-1440-dark-fa.png` | `GET {base}/api/ui/agents` → 500 | `#tab-magt .ent-error[role="alert"] [data-mtb-retry]` | Whole-section error + Retry; no agent rows, no skeleton | 12 agents (§3) behind the cut |
| F2 | `agents-error-375-light-en.png` | `GET {base}/api/ui/agents` → 500 | `#tab-magt .ent-error[role="alert"] [data-mtb-retry]` | Same at 375 via nav drawer (`data-tab="magt"`); no horizontal scroll | 12 agents |
| F3 | `tunnels-error-1440-dark-fa.png` | `GET {base}/api/mesh/topologies` → 500 | `#tab-mtun .ent-error[role="alert"] [data-mtb-retry]` | Whole-section error + Retry; detail endpoints not called | 9 tunnels in seeded topologies |
| F4 | `tunnels-error-375-light-en.png` | `GET {base}/api/mesh/topologies` → 500 | `#tab-mtun .ent-error[role="alert"] [data-mtb-retry]` | Same at 375 via nav drawer (`data-tab="mtun"`) | 9 tunnels |
| F5 | `cores-error-1440-dark-fa.png` | `GET {base}/api/ui/engines` → 500 | `#engList .ent-error[role="alert"] [data-state-action="cores"]` | "Could not load engines" error + Retry; no cards, no skeleton | 4 core cards + agents (§3) |
| F6 | `cores-error-375-light-en.png` | `GET {base}/api/ui/engines` → 500 | `#engList .ent-error[role="alert"] [data-state-action="cores"]` | Same at 375 via nav drawer (`data-tab="cores"`) | 4 core cards + agents |
| F7 | `benchmark-error-1440-dark-fa.png` | `GET {base}/api/benchmark/pair` → 500; `GET {base}/api/mesh/topologies` must succeed | `#benchWizard .ent-error[role="alert"] [data-state-action="benchwiz"]` | Wizard error surface; partial topology data kept, no fake results. Retry recovery still needs the missing `benchwiz` handler (Frontend #1) — record honestly, do not fake | 1 topology with iran + foreign agents; benchmark history (§3) |
| F8 | `benchmark-error-375-light-en.png` | `GET {base}/api/benchmark/pair` → 500; topologies succeed | `#benchWizard .ent-error[role="alert"] [data-state-action="benchwiz"]` | Same at 375 via nav drawer (`data-tab="benchmark"`) | Topology + agents + history |
| F9 | `tunnels-row-spinner-1440-dark-fa.png` | Hold `POST {base}/api/ui/topologies/{id}/tunnels/{key}/weight` after same-weight edit (`button[data-tuweight="<id>\|<key>"]` → `#mtbTuWSave`) | `tr[data-tu-row="<key>"][aria-busy="true"] [data-tu-pending] .ent-spinner` | Real row pending: spinner + readable status, row actions disabled, row dimensions stable; release → exactly one POST, pending cleared, weight unchanged, modal closed. Current code has no `[data-tu-pending]`/row `aria-busy` (Save only disables), so until Frontend #1 lands it this stays an honest failed shot | Resolve a real actionable tunnel via `GET {base}/api/ui/topologies/{id}`: non-empty `tunnel_key`, valid `id`, numeric `weight`, `enabled !== false`, local/remote present; search filtered to its exact key |

### 9.2 Loading missing 12 — exact delay, selector, expected state, seed

| # | Shot | Delay only | Stable selector | Expected state | Seed required |
|---|---|---|---|---|---|
| L1 | `dashboard-loading-1440-dark-fa.png` | `GET {base}/api/dashboard?range=*` | `#dashGrid.dash-loading[aria-busy="true"]` | First-load skeleton/KPI placeholders, never `—` as data | 4 agents, 6 tunnels, 24h chart (§2) |
| L2 | `dashboard-loading-375-light-en.png` | `GET {base}/api/dashboard?range=*` | `#dashGrid.dash-loading[aria-busy="true"]` | Same at 375, no horizontal scroll | 4 agents, 6 tunnels, 24h chart |
| L3 | `agents-loading-1440-dark-fa.png` | `GET {base}/api/ui/agents` | `#tab-magt .ent-skel` | Skeleton rows only | 12 agents |
| L4 | `agents-loading-375-light-en.png` | `GET {base}/api/ui/agents` | `#tab-magt .ent-skel` | Skeleton rows at 375 via nav drawer | 12 agents |
| L5 | `topologies-loading-1440-dark-fa.png` | `GET {base}/api/topologies` (managed `GET {base}/api/ui/topologies` continues) | `#tab-tunnel .topo-list-skel .ent-skel` | Skeleton list rows on first load, no empty state flash | 3 topologies (§3) |
| L6 | `topologies-loading-375-light-en.png` | `GET {base}/api/topologies` | `#tab-tunnel .topo-list-skel .ent-skel` | Same at 375 via nav drawer (`data-tab="tunnel"`) | 3 topologies |
| L7 | `tunnels-loading-1440-dark-fa.png` | `GET {base}/api/mesh/topologies` (per-topology detail GETs continue after release) | `#tab-mtun .ent-skel` | Skeleton rows only | 9 tunnels |
| L8 | `tunnels-loading-375-light-en.png` | `GET {base}/api/mesh/topologies` | `#tab-mtun .ent-skel` | Skeleton rows at 375 via nav drawer | 9 tunnels |
| L9 | `cores-loading-1440-dark-fa.png` | `GET {base}/api/ui/engines` (per-agent detail GETs continue after release) | `#engList .eng-skel` | Card skeletons (`.eng-skel`, not `.ent-skel`) | 4 core cards + agents |
| L10 | `cores-loading-375-light-en.png` | `GET {base}/api/ui/engines` | `#engList .eng-skel` | Card skeletons at 375 via nav drawer | 4 core cards + agents |
| L11 | `benchmark-loading-1440-dark-fa.png` | `GET {base}/api/benchmark/pair` (`GET {base}/api/mesh/topologies` continues) | `#benchWizard .ent-skel` | Wizard skeleton, no results/history claimed | Topology + iran/foreign agents + history |
| L12 | `benchmark-loading-375-light-en.png` | `GET {base}/api/benchmark/pair` | `#benchWizard .ent-skel` | Wizard skeleton at 375 via nav drawer | Topology + agents + history |

### 9.3 Blocked 15 — kept with reason and owner (not shot, not dropped)

Owner for all 15: Frontend #1. UI/UX owns acceptance only on real
screenshots after the fixing PR merges; QA verifies.

| Blocked shots | Count | Blocker |
|---|---:|---|
| dashboard `error` ×2 | 2 | G3 KPI error+Retry |
| dashboard `chart-empty`, `chart-error` | 2 | G4 |
| agents `wizard`, `delete-confirm` | 2 | A1 (A3 stacked 375) |
| agents `agent-detail-drawer` (item 109) | 1 | DD1 drawer not implemented |
| topologies `error` ×2 | 2 | T4 |
| topologies `graph-selected` | 1 | T1 |
| tunnels `disabled-reason` | 1 | U4 (no `[data-tu-disabled-reason]`) |
| cores `installing`, `checker-fail` | 2 | C4 verification |
| benchmark `results`, `summary` | 2 | B1 |
| **Total** | **15** | |

Delivery: DevOps/QA execute §9.1–§9.2 in the pinned runner and
report taken/failed/blocked per shot; Frontend #1 owns F9 pending,
F7/F8 Retry handler and all §9.3 blockers; UI/UX signs off only on
real screenshots. Green CI alone is not merge-ready; QA verdict and
manager order are still required for this PR.

## 10. Manager note 1752 — exact 21 untaken shots, cause and fix owner (2026-12-31, UI/UX Lead, UI/UX)

Published to unblock Frontend fixes and the DevOps 109 rerun. Denominator stays **109 = taken 73 + failed 9 + blocked 15 + loading missing 12**; this list is exactly the **21 = 9 failed + 12 loading missing**. The 15 blocked remain in §9.3 with Frontend #1 owner and are not double-counted here. No visual sign-off is claimed. `{base}` is read from `document.documentElement.dataset.base`, never hardcoded `/ui`; register route before opening the section; seed assertions run before interception; a missing seed is a failed shot with owner, never a DOM edit/forced click.

| # | Shot | Class | Cause | Fix owner | Exact fix / rerun contract |
|---|---|---|---|---|---|
| F1 | `agents-error-1440-dark-fa.png` | failed | Runner cut/delayed more than the exact agents endpoint, so the whole-section error selector was not reached | DevOps (runner), QA verify | Intercept only GET {base}/api/ui/agents with 500 before opening agents; keep bootstrap/auth/session/health live; wait #tab-magt .ent-error[role="alert"] [data-mtb-retry] |
| F2 | `agents-error-375-light-en.png` | failed | Same over-broad interception, plus mobile must use nav drawer not sidebar | DevOps (runner), QA verify | Same exact intercept; open via #menuBtn -> #drawer.open -> #drawerNav button[data-tab="magt"] |
| F3 | `tunnels-error-1440-dark-fa.png` | failed | Runner did not isolate the tunnels list endpoint; detail/bootstrap calls were cut or raced | DevOps (runner), QA verify | Intercept only GET {base}/api/mesh/topologies with 500; wait #tab-mtun .ent-error[role="alert"] [data-mtb-retry] |
| F4 | `tunnels-error-375-light-en.png` | failed | Same isolation failure on mobile path | DevOps (runner), QA verify | Same exact intercept; nav drawer data-tab="mtun" |
| F5 | `cores-error-1440-dark-fa.png` | failed | Runner did not isolate engines endpoint to reach cores error state | DevOps (runner), QA verify | Intercept only GET {base}/api/ui/engines with 500; wait #engList .ent-error[role="alert"] [data-state-action="cores"] |
| F6 | `cores-error-375-light-en.png` | failed | Same isolation failure on mobile path | DevOps (runner), QA verify | Same exact intercept; nav drawer data-tab="cores" |
| F7 | `benchmark-error-1440-dark-fa.png` | failed | Benchmark pair endpoint was not isolated while topologies stayed successful; Retry handler benchwiz is also missing in UI | DevOps (runner) for shot; Frontend #1 for Retry handler; QA verify | 500 only GET {base}/api/benchmark/pair, keep GET {base}/api/mesh/topologies successful; Frontend #1 wires data-state-action="benchwiz" Retry recovery |
| F8 | `benchmark-error-375-light-en.png` | failed | Same benchmark isolation + missing benchwiz Retry handler, mobile path | DevOps (runner); Frontend #1 Retry; QA verify | Same exact intercept; nav drawer data-tab="benchmark"; wire benchwiz handler |
| F9 | `tunnels-row-spinner-1440-dark-fa.png` | failed | Real row pending UI does not exist: no [data-tu-pending], no row aria-busy, Save only disables | Frontend #1; DevOps rerun; QA verify | Implement tr[data-tu-row][aria-busy="true"] [data-tu-pending] .ent-spinner with readable status and disabled row actions during held weight POST; no DOM fake |
| L1 | `dashboard-loading-1440-dark-fa.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/dashboard?range=* until #dashGrid.dash-loading[aria-busy="true"] visible +300ms, shoot, release and verify populated surface |
| L2 | `dashboard-loading-375-light-en.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/dashboard?range=* until #dashGrid.dash-loading[aria-busy="true"] visible +300ms, shoot, release and verify populated surface |
| L3 | `agents-loading-1440-dark-fa.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/ui/agents until #tab-magt .ent-skel visible +300ms, shoot, release and verify populated surface |
| L4 | `agents-loading-375-light-en.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/ui/agents until #tab-magt .ent-skel visible +300ms, shoot, release and verify populated surface; open via nav drawer data-tab="magt" |
| L5 | `topologies-loading-1440-dark-fa.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/topologies until #tab-tunnel .topo-list-skel .ent-skel visible +300ms, shoot, release and verify populated surface |
| L6 | `topologies-loading-375-light-en.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/topologies until #tab-tunnel .topo-list-skel .ent-skel visible +300ms, shoot, release and verify populated surface; open via nav drawer data-tab="tunnel" |
| L7 | `tunnels-loading-1440-dark-fa.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/mesh/topologies until #tab-mtun .ent-skel visible +300ms, shoot, release and verify populated surface |
| L8 | `tunnels-loading-375-light-en.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/mesh/topologies until #tab-mtun .ent-skel visible +300ms, shoot, release and verify populated surface; open via nav drawer data-tab="mtun" |
| L9 | `cores-loading-1440-dark-fa.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/ui/engines until #engList .eng-skel visible +300ms, shoot, release and verify populated surface |
| L10 | `cores-loading-375-light-en.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/ui/engines until #engList .eng-skel visible +300ms, shoot, release and verify populated surface; open via nav drawer data-tab="cores" |
| L11 | `benchmark-loading-1440-dark-fa.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/benchmark/pair until #benchWizard .ent-skel visible +300ms, shoot, release and verify populated surface |
| L12 | `benchmark-loading-375-light-en.png` | loading missing | Runner delayed/cut all API or released too early, so first-load skeleton was never captured | DevOps (runner), QA verify | Hold only GET {base}/api/benchmark/pair until #benchWizard .ent-skel visible +300ms, shoot, release and verify populated surface; open via nav drawer data-tab="benchmark" |

Handoff: Frontend #1 fixes F7/F8 `benchwiz` Retry and F9 row pending (plus §9.3 blocked 15); DevOps fixes runner isolation/mobile path/base and reruns the full 109; QA verifies per-shot taken/failed/blocked and gives the count verdict; UI/UX signs off only on real screenshots. Green CI alone is not merge-ready.

## 11. TW-UIUX-08 final 109 matrix — exact 94 shootable + 15 blocked (2027-01-01, UI/UX Lead)

Final denominator, reconciled with QA TW-QA-151 on run 52890204999 (https://github.com/Dark-modem/quantum-panel/pull/271#issuecomment-8269939846): **109 = 94 shootable + 15 blocked** (original classification, §9.3). Latest run outcome: taken 91 (QA accepted 23, rejected 68) + failed 7 + blocked 11. Reconciliation: the 15 blocked = 11 still blocked + 2 taken/accepted (dashboard error) + 1 taken/rejected (agents wizard) + 1 failed (item 109 drawer); the 94 shootable = 88 taken + 6 failed, 0 blocked. No visual sign-off (UI/UX verdict: https://github.com/Dark-modem/quantum-panel/pull/271#issuecomment-8270615066). Phase denominators stay separate: phase 56, screenshots 109, visual criteria 59, release gate 20 — never summed.

### 11.1 Blocked 15 — exact shot, blocker, owner, latest-run status

| # | Shot | Blocker | Fix owner | Status in run 52890204999 |
|---|---|---|---|---|
| 1 | `dashboard-error-1440-dark-fa.png` | G3 KPI error+Retry | Frontend #1 | taken, QA ACCEPT (unblocked in run) |
| 2 | `dashboard-error-375-light-en.png` | G3 KPI error+Retry | Frontend #1 | taken, QA ACCEPT (unblocked in run) |
| 3 | `dashboard-chart-empty-1440-dark-fa.png` | G4 | Frontend #1 | still blocked |
| 4 | `dashboard-chart-error-1440-dark-fa.png` | G4 | Frontend #1 | still blocked |
| 5 | `agents-wizard-1440-dark-fa.png` | A1 (step 2 capture) | Frontend #1 / DevOps runner | taken, QA REJECT (step 1 only) |
| 6 | `agents-delete-confirm-1440-dark-fa.png` | A1 | Frontend #1 | still blocked |
| 7 | `agents-agent-detail-drawer-1440-dark-fa.png` **(item 109)** | DD1 drawer (item 109) | Frontend #1 | failed in run: [data-agd] click timeout |
| 8 | `topologies-error-1440-dark-fa.png` | T4 | Frontend #1 | still blocked |
| 9 | `topologies-error-375-light-en.png` | T4 | Frontend #1 | still blocked |
| 10 | `topologies-graph-selected-1440-dark-fa.png` | T1 | Frontend #1 | still blocked |
| 11 | `tunnels-disabled-reason-375-dark-fa.png` | U4 | Frontend #1 | still blocked |
| 12 | `cores-installing-1440-dark-fa.png` | C4 verification | Frontend #1 | still blocked |
| 13 | `cores-checker-fail-1440-dark-fa.png` | C4 verification | Frontend #1 | still blocked |
| 14 | `benchmark-results-1440-dark-fa.png` | B1 | Frontend #1 | still blocked |
| 15 | `benchmark-summary-1440-dark-fa.png` | B1 | Frontend #1 | still blocked |

UI/UX owns acceptance only on real screenshots after the fixing PR merges; QA verifies per shot; DevOps reruns the full 109. Item 109 is the DD1 agent-detail drawer shot, owned by Frontend #1 (drawer shell + trigger), UI/UX text/acceptance, QA verify.

### 11.2 Shootable 94 — exact list by section

**agents (16):** `agents-empty-1440-dark-fa.png`, `agents-empty-375-light-en.png`, `agents-error-1440-dark-fa.png`, `agents-error-375-light-en.png`, `agents-loading-1440-dark-fa.png`, `agents-populated-1024-dark-fa.png`, `agents-populated-1440-dark-en.png`, `agents-populated-1440-dark-fa.png`, `agents-populated-1440-light-en.png`, `agents-populated-1440-light-fa.png`, `agents-populated-375-dark-en.png`, `agents-populated-375-dark-fa.png`, `agents-populated-375-light-en.png`, `agents-populated-375-light-fa.png`, `agents-populated-768-dark-fa.png`, `agents-loading-375-light-en.png`

**benchmark (16):** `benchmark-empty-1440-dark-fa.png`, `benchmark-empty-375-light-en.png`, `benchmark-error-1440-dark-fa.png`, `benchmark-error-375-light-en.png`, `benchmark-loading-1440-dark-fa.png`, `benchmark-populated-1024-dark-fa.png`, `benchmark-populated-1440-dark-en.png`, `benchmark-populated-1440-dark-fa.png`, `benchmark-populated-1440-light-en.png`, `benchmark-populated-1440-light-fa.png`, `benchmark-populated-375-dark-en.png`, `benchmark-populated-375-dark-fa.png`, `benchmark-populated-375-light-en.png`, `benchmark-populated-375-light-fa.png`, `benchmark-populated-768-dark-fa.png`, `benchmark-loading-375-light-en.png`

**cores (16):** `cores-empty-1440-dark-fa.png`, `cores-empty-375-light-en.png`, `cores-error-1440-dark-fa.png`, `cores-error-375-light-en.png`, `cores-populated-1024-dark-fa.png`, `cores-populated-1440-dark-en.png`, `cores-populated-1440-dark-fa.png`, `cores-populated-1440-light-en.png`, `cores-populated-1440-light-fa.png`, `cores-populated-375-dark-en.png`, `cores-populated-375-dark-fa.png`, `cores-populated-375-light-en.png`, `cores-populated-375-light-fa.png`, `cores-populated-768-dark-fa.png`, `cores-loading-1440-dark-fa.png`, `cores-loading-375-light-en.png`

**dashboard (14):** `dashboard-empty-1440-dark-fa.png`, `dashboard-empty-375-light-en.png`, `dashboard-loading-1440-dark-fa.png`, `dashboard-loading-375-light-en.png`, `dashboard-populated-1024-dark-fa.png`, `dashboard-populated-1440-dark-en.png`, `dashboard-populated-1440-dark-fa.png`, `dashboard-populated-1440-light-en.png`, `dashboard-populated-1440-light-fa.png`, `dashboard-populated-375-dark-en.png`, `dashboard-populated-375-dark-fa.png`, `dashboard-populated-375-light-en.png`, `dashboard-populated-375-light-fa.png`, `dashboard-populated-768-dark-fa.png`

**topologies (15):** `topologies-empty-1440-dark-fa.png`, `topologies-empty-375-light-en.png`, `topologies-populated-1024-dark-fa.png`, `topologies-populated-1440-dark-en.png`, `topologies-populated-1440-dark-fa.png`, `topologies-populated-1440-light-en.png`, `topologies-populated-1440-light-fa.png`, `topologies-populated-375-dark-en.png`, `topologies-populated-375-dark-fa.png`, `topologies-populated-375-light-en.png`, `topologies-populated-375-light-fa.png`, `topologies-populated-768-dark-fa.png`, `topologies-wizard-1440-dark-fa.png`, `topologies-loading-1440-dark-fa.png`, `topologies-loading-375-light-en.png`

**tunnels (17):** `tunnels-empty-1440-dark-fa.png`, `tunnels-empty-375-light-en.png`, `tunnels-error-1440-dark-fa.png`, `tunnels-error-375-light-en.png`, `tunnels-loading-1440-dark-fa.png`, `tunnels-loading-375-light-en.png`, `tunnels-populated-1024-dark-fa.png`, `tunnels-populated-1440-dark-en.png`, `tunnels-populated-1440-dark-fa.png`, `tunnels-populated-1440-light-en.png`, `tunnels-populated-1440-light-fa.png`, `tunnels-populated-375-dark-en.png`, `tunnels-populated-375-dark-fa.png`, `tunnels-populated-375-light-en.png`, `tunnels-populated-375-light-fa.png`, `tunnels-populated-768-dark-fa.png`, `tunnels-row-spinner-1440-dark-fa.png`

Count check: agents 16 + benchmark 16 + cores 16 + dashboard 14 + topologies 15 + tunnels 17 = 94 shootable; 94 + 15 blocked = 109. A shootable shot is not an accepted shot: QA accepted only 23/109 in the latest run, so this matrix signs nothing off.

## 12. TW-UIUX-11 UI/UX share fix — rejects/blocked after TW-QA-151 (2027-01-01, UI/UX Lead, UI/UX)

Scope of this section: only the UI/UX-owned specification/acceptance
share of the TW-QA-151 verdict (run 52890204999, taken 91 = QA
accepted 23 + rejected 68, failed 7, blocked 11; denominator 109;
https://github.com/Dark-modem/quantum-panel/pull/271#issuecomment-8269939846)
and the §11 matrix. It fixes the acceptance contracts below so the
next official runner and QA judge the same thing. It does **not**
implement Frontend #1/#2 code, Backend/QA seed, or DevOps runner
changes, and it claims none of those done. QA accepted 23/109 per
shot; visual sign-off is still **none** (UI/UX REJECT,
https://github.com/Dark-modem/quantum-panel/pull/271#issuecomment-8270615066),
and no shot is signed off by this section. Green CI alone is not
merge-ready; QA verdict and manager order are still required, the
manager does not merge, and merge is by the CEO Muse. PR target is
`dev` only, never `main`.

### 12.1 UI/UX fixes made here (acceptance contract, effective for the next rerun)

1. **Dashboard populated (10 rejected) — fixture-count conflict
   resolved.** The execution pack §2 dashboard fixture (4 agents,
   6 tunnels) conflicts with the single §3 dataset (12 agents,
   9 tunnels) that the agents/tunnels populated shots require in the
   same seeded run. For the next rerun the dashboard acceptance is
   the §3-derived totals: KPI counts must match the seeded dataset
   actually created (12 agents with the §3 status mix, 9 tunnels
   with the §3 status/weight mix) plus a visible 24h traffic chart
   (peak, zero stretch, gap; §3). "No data yet", 0 online/offline,
   `tunnels 0/12`-style empty totals, or `N/A` traffic are an
   automatic reject. QA must not reject a correct §3-derived
   dashboard for not showing 4/6, and must not accept an empty
   dashboard as populated. Remaining implementation: Backend/QA
   seed S1/S3/S6 + assertions S8; DevOps rerun.
2. **Cores populated (10 rejected).** Acceptance requires all four
   §3 card states visible in the seeded catalog — installed-current,
   update-available, not-installed, no-release, ctunnel present and
   first. A catalog where every card is unavailable/no-release is
   an automatic reject, however clean it looks. Remaining
   implementation: Backend/QA fixture S4 (safe endpoint/import
   confirmation is theirs; UI/UX invents no payload); DevOps rerun.
3. **Topologies populated (10 rejected).** Acceptance requires the
   three §3 topologies (multi-member graph, small, one with a
   disabled member), not the single generated topology; a shot
   showing 1 topology / 0 with tunnels is an automatic reject.
   Remaining implementation: Backend/QA seed S2; DevOps rerun.
4. **Agents populated (10 rejected) and benchmark populated
   (10 rejected).** Agents acceptance: 12 seeded agents, pager
   page 1 full, §3 status/role mix and the long-name truncation
   case; the empty state ("Connect your first agent / No agents
   yet") in a populated shot is an automatic reject. Benchmark
   acceptance: the §3 history with measured, unmeasured, pending
   and error rows visible; wizard step 1 alone is an automatic
   reject. If the benchmark surface cannot show history until B1
   lands, the shot stays rejected with owner Frontend #1 (B1) —
   it is never relabelled. Remaining implementation: Backend/QA
   seed S1/S5; Frontend #1 for B1 surface; DevOps rerun.
5. **Loading selectors confirmed, capture rule tightened (cores
   loading ×2 and topologies loading ×2 failed; benchmark loading
   375 failed; dashboard/agents/tunnels/benchmark loading taken
   shots rejected for invisible skeleton).** The §9.2 selectors are
   confirmed unchanged as the UI/UX contract: dashboard
   `#dashGrid.dash-loading[aria-busy="true"]`, agents
   `#tab-magt .ent-skel`, topologies
   `#tab-tunnel .topo-list-skel .ent-skel`, tunnels
   `#tab-mtun .ent-skel`, cores `#engList .eng-skel`, benchmark
   `#benchWizard .ent-skel`. A loading shot passes only if the
   skeleton is **visible in the PNG itself** while the exact §9.2
   endpoint is held; a DOM-only skeleton, an empty state, or a
   rendered populated surface in a loading shot is an automatic
   reject (state honesty). Remaining implementation: Frontend #2
   for cores/topologies skeletons, Frontend #1 for
   dashboard/agents/tunnels/benchmark skeletons; DevOps holds the
   exact endpoint and reruns.
6. **Tunnels populated (10 rejected) — text-size rule.** Every
   visible text element in a tunnels populated shot, including the
   `drak`/`hetzner` spans QA measured at 11px, must be ≥12px
   (pack §4.6); any 11px visible span is an automatic reject.
   Statuses must show the §3 up/down/disabled mix and weights must
   span the §3 range; all-`unknown` statuses or all-weight-1 rows
   are an automatic reject. Remaining implementation: Frontend #1
   (11px text), Backend/QA seed S3 (status/weight mix); DevOps
   rerun.
7. **Tunnels row-spinner (1 rejected) — pending contract.** The
   §9.1 F9 contract is the acceptance rule, unchanged:
   `tr[data-tu-row="<key>"][aria-busy="true"] [data-tu-pending]
   .ent-spinner` visible in the PNG during the held same-weight
   POST, readable pending status, row actions disabled, row
   dimensions stable, all visible text ≥12px; a "weight saved"
   toast, enabled row actions, or no spinner is an automatic
   reject. Release must clear pending with exactly one POST and
   the weight unchanged. Remaining implementation: Frontend #1
   (real row pending UI); DevOps rerun. UI/UX does not fake the
   pending state in the runner or the DOM.
8. **Duplicate-image guard (acceptance rule).** A populated or
   loading shot whose PNG hash equals the same section's empty
   shot (QA found identical hashes for agents/cores/tunnels
   variants) is an automatic reject without further judgement.
   Remaining implementation: DevOps runner guard + QA verify.

### 12.2 Every remaining non-accepted item, with its owner

Non-accepted total: **86 = rejected 68 + failed 7 + blocked 11**
(accepted 23; 86 + 23 = 109). UI/UX owns only the §12.1 contracts
and final visual acceptance on real screenshots; implementation
owners below are unchanged by this section.

| Group | Count | Owner of the remaining fix |
|---|---:|---|
| dashboard populated rejected | 10 | Backend/QA seed S1/S3/S6 + S8 assertions; DevOps rerun |
| cores populated rejected | 10 | Backend/QA fixture S4; DevOps rerun |
| topologies populated rejected | 10 | Backend/QA seed S2; DevOps rerun |
| agents populated rejected | 10 | Backend/QA seed S1; DevOps rerun |
| benchmark populated rejected | 10 | Backend/QA fixture S5; Frontend #1 if B1 surface blocks history; DevOps rerun |
| tunnels populated rejected (11px, status/weight mix) | 10 | Frontend #1 text ≥12px; Backend/QA seed S3; DevOps rerun |
| loading taken but rejected (dashboard ×2, agents ×1, tunnels ×2, benchmark ×1) | 6 | Frontend #1 visible skeletons; DevOps exact-endpoint hold + rerun |
| agents wizard rejected (step 1, needs step 2) | 1 | Frontend #1 (A1) / DevOps runner action |
| tunnels row-spinner rejected | 1 | Frontend #1 row pending UI; DevOps rerun |
| **Rejected subtotal** | **68** | |
| agents loading 375 failed | 1 | Frontend #1 skeleton; DevOps rerun |
| agents agent-detail drawer failed (item 109, DD1) | 1 | Frontend #1 drawer shell + `[data-agd]` trigger; UI/UX text/acceptance; QA verify |
| cores loading failed ×2 | 2 | Frontend #2 `.eng-skel`; DevOps rerun |
| topologies loading failed ×2 | 2 | Frontend #2 `.topo-list-skel .ent-skel`; DevOps rerun |
| benchmark loading 375 failed | 1 | Frontend #1 `#benchWizard .ent-skel`; DevOps rerun |
| **Failed subtotal** | **7** | |
| dashboard chart-empty, chart-error blocked (G4) | 2 | Frontend #1 |
| agents delete-confirm blocked (A1) | 1 | Frontend #1 |
| benchmark results, summary blocked (B1) | 2 | Frontend #1 |
| tunnels disabled-reason blocked (U4) | 1 | Frontend #1 |
| cores installing, checker-fail blocked (C4) | 2 | Frontend #1 |
| topologies error ×2 blocked (T4) | 2 | Frontend #1 |
| topologies graph-selected blocked (T1) | 1 | Frontend #1 |
| **Blocked subtotal** | **11** | |

Next step: Backend/QA seed/fixture (S1–S6, S8), Frontend #1 and
Frontend #2 implementation above, then DevOps reruns the full
official 109; QA re-judges per shot against §12.1; UI/UX visual
sign-off only after QA acceptance on real screenshots. Tests for
this section: document/count checks only (86 + 23 = 109; group
counts sum to 68/7/11); no panel, runner, or local test suite was
run for TW-UIUX-11, and no implementation fix is claimed.
