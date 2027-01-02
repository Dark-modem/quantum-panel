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

## 13. TW-UIUX-14 visual-acceptance checklist (59) mapped to official screenshots (109) (2027-01-02, UI/UX Lead, UI/UX)

Scope: before TW-UIUX-09 visual acceptance, map every one of the 59
phase-1 visual criteria (merged `docs/design/visual-review-delta-4.md`,
denominator 59 = 7 pass / 41 partial / 11 fail; recount unchanged under
TW-UIUX-05) to the official 109-shot matrix in §11, list criteria with
no or only partial screenshot coverage, and list text/label
inconsistencies against TW-UIUX-10 (evidence:
https://github.com/Dark-modem/quantum-panel/pull/190#issuecomment-8296344386).
Live `dev` rechecked 2027-01-02: `7196200` (same head TW-UIUX-10 read).
This section is updated in place on existing PR #271 to `dev` (never
`main`); no new PR (stop/duplicate rule). It claims no implementation,
no criterion movement and **no visual sign-off**: QA TW-QA-151 accepted
23/109 (https://github.com/Dark-modem/quantum-panel/pull/271#issuecomment-8269939846),
UI/UX final visual verdict remains REJECT
(https://github.com/Dark-modem/quantum-panel/pull/271#issuecomment-8270615066).
Green CI alone is not merge-ready; QA verdict and manager order are
required, the manager does not merge, merge is by the CEO Muse.
Denominators stay separate and are never summed: criteria 59,
screenshots 109, `state.*` 69, `badge.*` 15, `form.*` 16.

### 13.1 How to read the map (coverage is not a pass)

Shot shorthand per section (§11.2): **P10** = the 10 populated variants
(1024-dark-fa, 1440-dark-en/fa, 1440-light-en/fa, 375-dark-en/fa,
375-light-en/fa, 768-dark-fa); **E2** = empty 1440-dark-fa +
375-light-en; **Err2** = error 1440-dark-fa + 375-light-en; **L2** =
loading 1440-dark-fa + 375-light-en; named specials are written out.
Section totals: dashboard 18 (P10+E2+L2+Err2+chart-empty+chart-error),
agents 19 (P10+E2+Err2+L2+wizard+delete-confirm+drawer item 109),
topologies 18 (P10+E2+L2+wizard+Err2+graph-selected), tunnels 18
(P10+E2+Err2+L2+row-spinner+disabled-reason), cores 18
(P10+E2+Err2+L2+installing+checker-fail), benchmark 18
(P10+E2+Err2+L2+results+summary); 18+19+18+18+18+18 = 109.

Coverage class: **A** = a shot in the matrix can judge the criterion
visually if that shot is QA-accepted; **B** = partial — a shot shows
the surface but the criterion also needs DOM/code/AT/interaction
evidence, or only some states/variants are shot; **C** = no shot in
the 109 can judge it (code, document, keyboard/AT or media-emulation
evidence only). Class counts: **A 8, B 41, C 10; 8+41+10 = 59.**

Accepted evidence today is much narrower than matrix coverage: the 23
QA-accepted shots are exactly empty×12 + error×10 (dashboard, agents,
tunnels, cores, benchmark) + topologies wizard×1. Every populated shot
(60) and every taken loading shot (6) was rejected, 6 loading shots
failed, and 11 specials are blocked (§12.2). So any criterion whose
covering shots are only P10, L2 or a blocked/failed special has
**zero accepted screenshot evidence today**, whatever its class; the
"accepted today" column says so explicitly instead of implying a pass.

### 13.2 The 59-criterion map

| ID | Verdict | Covering shots | Class | Accepted today | Gap / owner |
|---|---|---|---|---|---|
| 3.1.1 tokens, no h-scroll | partial | dashboard P10+E2+Err2+L2 | B | E2+Err2 only | h-scroll is a DOM measure, tokens are code; P10/L2 rejected — Backend/QA seed, Frontend #1, DevOps rerun |
| 3.1.2 spacing tokens only | partial | none | C | none | code-only; no shot can prove token-only spacing — Frontend #1 |
| 3.1.3 one H1, H4 titles, ≥12px | partial | dashboard P10+E2+Err2 | B | E2+Err2 only | heading count is DOM; two `<h1>` in delta-4 evidence — Frontend #1 |
| 3.1.4 KPI row 4/2×2/1 | pass | dashboard P10 (1440/768/375) | A | none (P10 rejected) | pass rests on CSS, not an accepted shot; rerun must show seeded KPIs — Backend/QA seed S1/S3/S6 |
| 3.1.5 chart height/axis/series/legend | pass | dashboard P10, chart-empty, chart-error | B | none | chart specials blocked (G4); axis labels need seeded 24h series — Frontend #1 (G4), Backend/QA seed S6 |
| 3.2.1 KPI anatomy, tabular, unit once | partial | dashboard P10 | B | none | tabular/unit-once are DOM/text checks on a seeded shot — Frontend #1 |
| 3.2.2 badge dot+text, colour discipline | partial | dashboard P10 | B | none | `badge.*` wiring 0/15 (TW-UIUX-10): visible labels are not yet the exact registry texts — Frontend #1 |
| 3.2.3 chart empty range-aware | pass | chart-empty, dashboard E2 | B | E2 only | chart-empty blocked (G4); E2 is widget empty, not range-aware chart empty — Frontend #1 (G4) |
| 3.2.4 loading skeletons final height | partial | dashboard L2 | A | none (L2 rejected) | no skeleton visible in PNG (§12.1.5) — Frontend #1, DevOps hold+rerun |
| 3.3.1 first-load skeleton, no shift | partial | dashboard L2 | B | none | layout shift needs a sequence, one still cannot prove it — Frontend #1, QA |
| 3.3.2 empty per-widget CTA | partial | dashboard E2 | A | E2 | accepted empty is banner-level; per-widget CTA still incomplete per delta-4 — Frontend #1 |
| 3.3.3 API error per-widget + Retry | partial | dashboard Err2 | A | Err2 | accepted, but KPI-stale-under-banner part is not judged by the shot alone — Frontend #1 |
| 3.3.4 zero vs empty vs pending distinct | pass | dashboard E2+Err2+L2+P10 | B | E2+Err2 | pending (L2 rejected) and true zero (P10 rejected, showed "No data yet"/N/A) unproven — Frontend #1, Backend/QA seed |
| 3.3.5 loading buttons §2.1 | partial | none (no dashboard button-loading shot) | C | none | shadowed `setBtnLoading` is code/interaction evidence; tunnels row-spinner does not cover dashboard buttons — Frontend #1 |
| 3.4.1 RTL logical properties | partial | dashboard fa shots (P10/E2/Err2) | B | E2+Err2 fa | logical properties are code; fa populated rejected — Frontend #1 |
| 3.4.2 directional icons mirror | partial | dashboard fa vs en P10, E2, Err2 | B | E2+Err2 | accepted pair covers few icons; populated icon set unshot-accepted — Frontend #1 |
| 3.4.3 numbers/IPs `<bdi>` tabular | partial | dashboard P10 | B | none | `<bdi>` coverage is DOM; seeded values absent in rejected P10 — Frontend #1 |
| 3.4.4 icon-only named, name chain | partial | none | C | none | accessible-name evidence is AT/DOM only — Frontend #1, QA AT check |
| 3.4.5 ellipsis 375px | partial | dashboard P10 375 variants, E2 375 | A | E2 375 only | populated long labels at 375 rejected — Frontend #1, Backend/QA seed |
| 3.5.1 breakpoints + stacked data-label | partial | dashboard P10 375/768/1024/1440 | B | none | data-label is DOM; P10 rejected at every width — Frontend #1 |
| 3.5.2 touch ≥44 coarse / 32 fine | partial | dashboard P10+E2+Err2 (scale only) | B | E2+Err2 | target size is a DOM measure; range segment 30px in delta-4 — Frontend #1 |
| 3.5.3 keyboard, focus, trap/Esc | partial | none | C | none | no focus/trap shot in the 109; interaction evidence only — Frontend #1, QA keyboard pass |
| 3.5.4 contrast ≥4.5 accent pairs | pass | dashboard dark/light P10, E2, Err2 | B | E2+Err2 | ratio is computed from tokens; light/dark populated rejected — Frontend #1 |
| 3.5.5 reduced motion/transparency | partial | none | C | none | matrix has no reduced-motion/transparency variant — Frontend #1, QA emulation |
| 3.5.6 no literals in new CSS/JS | partial | none | C | none | code-only (11 hex literals in delta-4) — Frontend #1 |
| 3.6.1 screenshot set dashboard | fail | dashboard 18 | A | 4/18 (E2+Err2) | still fail: P10+L2 rejected, chart specials blocked — owners per §12.2 |
| 3.6.2 non-passing listed | pass | none (document) | C | n/a | delta-4 list + this map; no shot involved — UI/UX |
| 4.1.1 agents ent-tbl, no mtb | partial | agents P10 | B | none | P10 showed empty state, table dialect is DOM — Frontend #2 adoption, Frontend #1 shell |
| 4.1.2 agents filter bar + pager | fail | agents P10 | B | none | no filtered-state shot exists; pager needs 12 seeded agents — Frontend #2, Backend/QA seed S1 |
| 4.1.3 agents single modal + validation | fail | agents wizard, delete-confirm, drawer 109 | B | none | wizard rejected (step 1), delete-confirm blocked, drawer failed; validation text `form.*` wiring 0/16 and no validation-error shot — Frontend #1 shared modal, Frontend #2 adoption |
| 4.1.4 agents states distinct | partial | agents E2+Err2+L2+P10 | B | E2+Err2 | loading rejected/failed; filtered-empty state has no shot — Frontend #1/#2, DevOps rerun |
| 4.1.5 agents RTL/bdi/ellipsis | partial | agents P10 fa/en, 375 variants | B | E2+Err2 only | populated rows absent in rejected P10 — Frontend #2 |
| 4.1.6 agents stacked data-label | fail | agents P10 375 variants | B | none | 0 `data-label` in `meshtabs.js` (delta-4); DOM + shot both needed — Frontend #2 |
| 4.2.1 topologies list/hero/H1/badge | partial | topologies P10 | B | none | P10 showed 1 topology; `badge.*` 0/15 — Frontend #2, Backend/QA seed S2 |
| 4.2.2 graph height/tokens/controls | fail | topologies P10, graph-selected | B | none | graph-selected blocked (T1); overflow contract is code+shot — Frontend #1/#2 |
| 4.2.3 topologies stepper/cards | partial | topologies wizard, P10 | B | wizard step 1 | accepted wizard is step 1/4 only; cards in rejected P10 — Frontend #2 |
| 4.2.4 topologies empty/error/skeleton | partial | topologies E2+Err2+L2 | B | E2 only | Err2 blocked (T4), L2 failed — Frontend #1 (T4), Frontend #2 skeleton |
| 4.2.5 topologies RTL/bdi | partial | topologies P10 | B | E2 only | populated graph/list labels rejected — Frontend #2 |
| 4.2.6 topologies responsive/graph 180 | partial | topologies P10 375/768 | B | none | graph height at 375 unproven while 4.2.2 fails — Frontend #1/#2 |
| 4.3.1 tunnels ent-tbl, badge ≥12px | fail | tunnels P10 | B | none | P10 rejected: 11px spans, all statuses unknown, weights all 1; `badge.*` 0/15 — Frontend #1 text, Backend/QA seed S3 |
| 4.3.2 tunnels single modal/form | fail | none (no tunnels modal shot; row-spinner only) | C | none | weight-edit modal is acted on for row-spinner but never captured; `form.*` 0/16 — Frontend #1 shared modal, Frontend #2 adoption; UI/UX: add modal capture to next matrix revision only by manager order |
| 4.3.3 tunnels disabled with reason | partial | tunnels disabled-reason 375-dark-fa | A | none (blocked) | U4: no visible-reason pattern in code — Frontend #1 |
| 4.3.4 tunnels states distinct | partial | tunnels E2+Err2+L2+row-spinner+disabled-reason | B | E2+Err2 | loading/pending rejected, disabled blocked — Frontend #1 |
| 4.3.5 tunnels RTL/bdi/ellipsis | partial | tunnels P10 | B | E2+Err2 only | populated labels rejected (11px) — Frontend #1/#2 |
| 4.3.6 tunnels stacked, single surface | fail | tunnels P10 375 variants | B | none | legacy `#tunnelsListCard` + 0 data-label are DOM evidence — Frontend #2 |
| 4.4.1 cores shell/badge/chips | partial | cores P10 | B | none | P10 all unavailable/no-release; `badge.not_installed`/`badge.outdated` exact texts not shown, `badge.*` 0/15 — Frontend #2, Backend/QA fixture S4 |
| 4.4.2 cores actions/install guard | partial | cores P10, installing | B | none | installing blocked (C4); guard behaviour is interaction — Frontend #1/#2 |
| 4.4.3 cores artifact/checker rows | partial | cores P10, checker-fail | B | none | checker-fail blocked (C4) — Frontend #1/#2 |
| 4.4.4 cores states/skeletons | partial | cores E2+Err2+L2+installing+checker-fail | B | E2+Err2 | L2 failed, specials blocked — Frontend #2 skeleton, Frontend #1 C4 |
| 4.4.5 cores RTL/bdi/ellipsis | partial | cores P10 | B | E2+Err2 only | populated card labels rejected — Frontend #2 |
| 4.4.6 cores grid 3/2/1, stacked | partial | cores P10 375/768/1024/1440 | B | none | grid judged on rejected catalog — Frontend #2, Backend/QA fixture S4 |
| 4.5.1 benchmark stepper/cards | partial | benchmark P10, results | B | none | P10 is wizard step 1 only; results blocked (B1) — Frontend #1 |
| 4.5.2 benchmark progress/cancel/consent | partial | none (no running/cancel/consent shot) | C | none | progress/cancel/consent are interaction states absent from the 109 — Frontend #1; UI/UX: matrix gap, add only by manager order |
| 4.5.3 benchmark four-state results | fail | benchmark results, summary, P10 | B | none | results/summary blocked (B1); `badge.unmeasured` (سنجش‌نشده/Unmeasured) not rendered, backend `data_state` unrendered — Frontend #1, Backend semantics |
| 4.5.4 benchmark empty/error/skeleton | partial | benchmark E2+Err2+L2 | B | E2+Err2 | L2 rejected/failed; partial_error state has no shot — Frontend #1 |
| 4.5.5 benchmark RTL/bdi/ellipsis | partial | benchmark P10 | B | E2+Err2 only | results labels absent in rejected P10 — Frontend #1/#2 |
| 4.5.6 benchmark stacked ≤640 | fail | benchmark P10 375 variants | B | none | `min-width: 620px` is code evidence; 375 shot rejected — Frontend #1/#2 |
| 4.6.1 screenshot set five sections | fail | agents+topologies+tunnels+cores+benchmark 91 | A | 19/91 | still fail per §12.2 owners; no section signs off |
| 4.6.2 non-passing listed | pass | none (document) | C | n/a | delta-4 list + this map — UI/UX |

### 13.3 Uncovered and partially covered — exact list

**No screenshot coverage at all (class C, 10):** 3.1.2 spacing
tokens, 3.3.5 dashboard loading buttons, 3.4.4 icon-only names,
3.5.3 keyboard/focus/trap/Esc, 3.5.5 reduced motion/transparency,
3.5.6 no literals, 3.6.2 non-passing listed, 4.3.2 tunnels modal/form
(no tunnels modal capture in the 109), 4.5.2 benchmark
progress/cancel/consent (no such capture), 4.6.2 non-passing listed.
These 10 can never pass on screenshots; each needs its named
code/document/AT/interaction evidence, and TW-UIUX-09 must not treat
an accepted shot as covering them. Two are matrix gaps (4.3.2, 4.5.2):
UI/UX does not silently enlarge the 109 denominator — adding captures
needs a manager order and a new denominator, otherwise the evidence
stays interaction-based with owner Frontend #1 (4.5.2) and
Frontend #1/#2 (4.3.2).

**Partial coverage with a named missing state (class B subset):**
filtered-empty agents (4.1.2/4.1.4, no filtered shot), validation-error
forms (4.1.3, no shot + `form.*` 0/16), benchmark partial_error
(4.5.4, no shot), layout-shift sequence (3.3.1), per-widget dashboard
empty/error granularity (3.3.2/3.3.3 accepted shots are banner-level).
Owners: Frontend #1 shared states/modal, Frontend #2 section adoption,
QA interaction evidence.

**Matrix-covered but zero accepted evidence today:** every criterion
whose covering shots are only P10/L2/blocked/failed — in particular
all 11 fails (3.6.1, 4.6.1 by count; 4.1.2, 4.1.3, 4.1.6, 4.2.2, 4.3.1,
4.3.2, 4.3.6, 4.5.3, 4.5.6 by surface) and the populated-dependent
partials. This is a seed/implementation/rerun problem (§12.2 owners),
not a mapping problem: the map above shows exactly which accepted
shot would judge each one after Backend/QA seed S1–S6+S8, Frontend
#1/#2 fixes and a DevOps full-109 rerun, QA per-shot verdict, then
UI/UX acceptance under TW-UIUX-09.

### 13.4 Text/label inconsistencies against TW-UIUX-10

1. **Stale checklist wording (UI/UX-owned, corrected here).**
   Merged delta-4 still says screenshots 0/109 and SC9 `state.*`
   0/69 wired, and criteria 3.6.1/4.6.1 fail with reason "0/109
   screenshots exist". Superseded facts: QA accepted 23/109
   (TW-QA-151) and TW-UIUX-10 verified all 69 `state.*` keys defined
   in `STATE_COPY` with FA mapping and single resolver `stateCopy()`
   on `dev` `7196200`. The fail verdicts stand, the reasons above
   replace the stale ones; the merged delta-4 file itself is only
   corrected through the index #190 (merges last) or a manager-ordered
   docs change — no new PR is opened for it under the stop rule.
2. **`badge.*` 15 exact FA/EN published, wiring 0/15.** Criteria
   3.2.2, 4.2.1, 4.3.1, 4.4.1 judge badge labels, but no panel code
   quotes a `badge.*` key, so labels visible in shots are hardcoded
   or seed states, not the registry texts: tunnels P10 all "unknown"
   (not the up/down/disabled mix; exact `badge.unknown`
   نامشخص/Unknown), cores P10 all unavailable/no-release (exact
   `badge.not_installed` نصب‌نشده/Not installed and `badge.outdated`
   قدیمی/Outdated never shown), benchmark `badge.unmeasured`
   سنجش‌نشده/Unmeasured not rendered (4.5.3). Stale wording must stay
   split: `badge.stale_age` کهنه · {age} / Stale · {age} is the only
   stale label, «قدیمی» is outdated only. Owners: Frontend #1
   (dashboard/tunnels/benchmark badges), Frontend #2
   (topologies/cores badges), QA verifies exact text in the rerun;
   UI/UX owns the texts (TW-UIUX-10 table), no synonym copy.
3. **`form.*` 16 exact FA/EN merged, wiring 0/16.** Criteria 4.1.3
   and 4.3.2 cannot pass on labels until validation messages come
   from the single registry; there is also no validation-error shot
   (§13.3). Owners: Frontend #1 shared form/modal, Frontend #2
   agents/tunnels adoption, QA verify.
4. **`state.*` 69 defined, per-surface wiring unverified.** Accepted
   empty/error shots (23) show state copy, but that does not prove
   each surface resolves through `stateCopy()`; rejected dashboard
   P10 text ("No data yet", 0 online/offline, tunnels 0/12, N/A
   traffic) is exactly the state-honesty failure §12.1.1 rejects,
   and the Q5 chart title must read «نرخ ترافیک ایجنت‌ها» / Agent
   traffic rate in the rerun. Owners: Frontend #1/#2 per section,
   QA verification, UI/UX text/acceptance; no superficial pass.
5. **`tuNoVitals` approved text, no dictionary entry.** FA «دادهٔ
   کیفیت اتصال و مصرف موتور هنوز ثبت نشده است.» / EN "No
   connection-quality or engine-usage data recorded yet." has one
   call site and no registry entry, so tunnels shots cannot yet
   prove the exact label. Owner: Frontend #2 (tunnels), QA verifies.

### 13.5 Result for TW-UIUX-09

The 59 criteria are now each bound to named shots or explicitly to
non-screenshot evidence: A 8 / B 41 / C 10 = 59, with 10 uncovered by
design, 5 named partial-state gaps, and zero accepted populated or
loading evidence today (23/109 accepted, all empty/error/wizard).
TW-UIUX-09 visual acceptance still cannot sign off until the §12.2
owners land seed and Frontend fixes, DevOps reruns the full 109, QA
re-judges per shot, and the C-class criteria produce their
code/AT/interaction evidence. Tests for this section: document/count
checks only (59 rows; 8+41+10=59; section shots 18+19+18+18+18+18=109;
accepted 12+10+1=23; five-section accepted 19/91, dashboard 4/18);
no panel, runner or local test suite was run for TW-UIUX-14, and no
implementation or label-wiring fix is claimed.

## 14. TW-UIUX-15 text/label fixes owned by UI/UX + Frontend-dependent list (2027-01-02, UI/UX Lead, UI/UX)

Scope: fix, in UI/UX ownership, the text/label inconsistencies found
in §13.4, in this existing PR to `dev` (never `main`, no new PR under
the stop/duplicate rule); list every Frontend-dependent item separately
with owner and evidence so TW-UIUX-09 is not held up by ambiguity.
Live `dev` rechecked 2027-01-02: `7196200`. No implementation, wiring
or visual sign-off is claimed: QA accepted 23/109, criteria stay
7 pass / 41 partial / 11 fail of 59, denominators (59 / 109 / 69 / 15 /
16) are never summed. Green CI alone is not merge-ready; QA verdict
and manager order required, manager does not merge, merge by CEO Muse.

### 14.1 UI/UX-owned fixes made here (exact replacement wording)

1. **Checklist screenshot wording.** Where merged
   `visual-review-delta-4.md` says screenshots "0/109" and criteria
   3.6.1/4.6.1 fail because "0/109 screenshots exist", the binding
   wording is now: *"Official screenshots: QA accepted 23/109
   (TW-QA-151, run 52890204999: taken 91 = accepted 23 + rejected 68,
   failed 7, blocked 11); dashboard 4/18, five sections 19/91; no
   visual sign-off. Criteria 3.6.1 and 4.6.1 remain fail until the
   §12.2 owners land and a full-109 rerun is QA-accepted."* The same
   correction block is added at the top of the design index in PR
   #190 (merges last), superseding its older taken=73 notes, which
   remain as dated history below it.
2. **SC9 state-copy wording.** Where delta-4 says `state.*` "0/69
   wired", the binding wording is now: *"`state.*` denominator 69
   (62 + 7 approved shared); exact FA/EN in merged
   `state-copy-fa-en.md`; all 69 keys defined in code `STATE_COPY`,
   every EN mapped to FA, single resolver `stateCopy()` (TW-UIUX-10,
   dev `7196200`); per-surface wiring still requires QA verification
   — no pass claimed."*
3. **`badge.*` exact texts moved from comment to document.** Merged
   `status-badge-standard.md` §9.3 names the 15 keys but gives exact
   text only for `badge.stale_age`. The final UI/UX-owned exact
   FA/EN for all 15 (first published in TW-UIUX-10) is now recorded
   here as the document source Frontend wires against — one registry,
   no parallel/synonym/hardcoded copy, dead keys removed only after
   proof of no consumption plus tests:

   | key | FA | EN |
   |---|---|---|
   | `badge.healthy` | سالم | Healthy |
   | `badge.degraded` | کاهش‌کیفیت | Degraded |
   | `badge.down` | قطع | Down |
   | `badge.checking` | در حال بررسی | Checking |
   | `badge.pending` | در انتظار | Pending |
   | `badge.running` | در حال اجرا | Running |
   | `badge.completed` | تکمیل‌شده | Completed |
   | `badge.stopped` | متوقف | Stopped |
   | `badge.unknown` | نامشخص | Unknown |
   | `badge.unmeasured` | سنجش‌نشده | Unmeasured |
   | `badge.not_installed` | نصب‌نشده | Not installed |
   | `badge.outdated` | قدیمی | Outdated |
   | `badge.stale_age` | کهنه · {age} | Stale · {age} |
   | `badge.revoked` | باطل‌شده | Revoked |
   | `badge.no_tunnels` | بدون تانل | No tunnels |

   Stale/outdated split is binding: «کهنه» only for `badge.stale_age`,
   «قدیمی» only for `badge.outdated`; neither word substitutes for
   the other in any section.
4. **`form.*` and `tuNoVitals` label source confirmed.** `form.*`
   denominator 16, exact FA/EN already in merged
   `form-validation-standard.md` (separate namespace, same single
   registry, not counted in 69) — no text change needed, wiring is
   Frontend-owned below. `tuNoVitals` exact approved text stands:
   FA «دادهٔ کیفیت اتصال و مصرف موتور هنوز ثبت نشده است.» / EN "No
   connection-quality or engine-usage data recorded yet."
5. **Dashboard chart title label confirmed.** Q5 sole title
   «نرخ ترافیک ایجنت‌ها» / Agent traffic rate; any other chart title
   in a rerun shot is a label reject under criterion 3.1.5.

### 14.2 Frontend-dependent items — owner and evidence (not fixed here)

| # | Item | Owner | Evidence | Acceptance for TW-UIUX-09 |
|---|---|---|---|---|
| F-1 | Wire `badge.*` 15 in dashboard/tunnels/benchmark (criteria 3.2.2, 4.3.1, 4.5.3) | Frontend #1 | wiring 0/15 quoted keys (TW-UIUX-10); tunnels P10 all unknown + 11px, benchmark unmeasured absent (TW-QA-151) | rerun shots show exact §14.1.3 texts, ≥12px, QA per-shot accept |
| F-2 | Wire `badge.*` in topologies/cores (4.2.1, 4.4.1) | Frontend #2 | cores P10 all unavailable/no-release; `badge.not_installed`/`badge.outdated` never shown | seeded catalog shots show exact texts incl. stale/outdated split |
| F-3 | Wire `form.*` 16 validation labels, shared modal/form (4.1.3, 4.3.2) | Frontend #1 shared, Frontend #2 agents/tunnels adoption | wiring 0/16; `.mtb-modal` ships, `setFieldError` no call sites (delta-4); no validation-error shot (§13.3) | validation errors render registry texts; QA interaction evidence (no shot in 109) |
| F-4 | Per-surface `state.*` wiring through `stateCopy()` (3.3.x, 4.1.4, 4.2.4, 4.3.4, 4.4.4, 4.5.4) | Frontend #1/#2 per section, QA verifies | 69 defined + resolver (TW-UIUX-10); dashboard P10 "No data yet"/N/A rejected (TW-QA-151) | empty/error/loading shots accepted with honest state text, no hardcoded synonyms |
| F-5 | `tuNoVitals` dictionary entry + tunnels label | Frontend #2 | 1 call site, no dictionary entry (TW-UIUX-10) | exact §14.1.4 text from registry in tunnels surface, QA verify |
| F-6 | Q5 chart title + stale label in dashboard (3.1.5, 3.2.2) | Frontend #1 | chart-empty/chart-error blocked G4; P10 rejected | seeded dashboard shot title «نرخ ترافیک ایجنت‌ها» / Agent traffic rate, stale only «کهنه · {age}» |
| F-7 | Seed/fixture so labels can appear at all (S1–S6+S8) | Backend/QA seed, DevOps rerun | populated 60/60 rejected, loading 0 accepted (§12.2) | full-109 rerun, QA re-judges per shot against §13 map |

Nothing in §14.2 is claimed done by this section; each row closes
only with its owner's merged fix plus QA evidence. Tests for this
section: document/count checks only (badge table 15 rows; F-1–F-7
owners named; denominators unchanged); no panel, runner or local
test suite was run for TW-UIUX-15.

## 15. TW-UIUX-16 agents phase-2 design preparation (2027-01-02, UI/UX Lead, UI/UX)

Scope: preparation only — the exact surfaces, states, FA/EN copy and
visual-acceptance criteria the agents section needs for phase 2.
**Phase 2 execution is not started by this section** and no
implementation, wiring or visual sign-off is claimed. It consolidates
merged `dev` `7196200` (rechecked 2027-01-02):
`agents-design-spec.md` (normative spec, authored on older base
`f44a535` — its §10 sign-off tally is superseded by §13/§14 here),
`detail-drawer-dialog-ux.md` (DD1 drawer), `state-copy-fa-en.md`
(SC9 single registry; binding wiring wording is §14.2 above, not the
merged file's older "0/69 wired" line), and
`status-badge-standard.md` §4/§7. Recorded in this existing PR to
`dev` (never `main`, no new PR under the stop/duplicate rule; the only
other open PR touching `agents-design-spec.md` is Frontend #2's #851,
not edited here). Denominators stay separate and are never summed:
criteria 59 (7/41/11), official screenshots 109 (QA accepted 23, no
visual sign-off), `state.*` 69, `badge.*` 15, `form.*` 16. Green CI
alone is not merge-ready; QA verdict + manager order required, manager
does not merge, merge by CEO Muse. Owners: UI/UX text/acceptance,
Frontend #1 drawer shell + agent connection and agents implementation,
Backend pending transition, QA verification.

### 15.1 Surfaces (complete list — no other agents surface in phase 2)

| ID | Surface | Form | Entry |
|---|---|---|---|
| A1 | Agents list | page (header, optional KPI strip, filter bar, table/stacked cards, pager) | sidebar tab |
| A2 | Agent detail | inline-end drawer only (DD1); no detail page, no dialog-only detail, no expandable row | named row control "View agent …" |
| A3 | Add agent | `.ent-modal` wizard 640px, incl. enrollment result step | header CTA / A1 empty CTA, one name everywhere |
| A4 | Edit agent | `.ent-modal` 520px, single step, prefilled | row edit action |
| A5 | Delete agent | danger confirm in `.ent-modal` 520px, names the agent, destructive button never default focus | row delete action |

Explicitly out of phase 2 (decided, not gaps): bulk actions/selection
(D1), sortable columns (D4 — fixed order status, then name), a second
list/card grid, `.mtb-*` components (deleted, not restyled).

### 15.2 State matrix per surface

| State | A1 list | A2 drawer | A3/A4 form | A5 delete |
|---|---|---|---|---|
| loading | skeleton rows at final height, count = page size, 0px shift on swap; shell/filter usable after first load | skeleton shaped like final blocks, `aria-busy`, header identity from row shown at once | submit: 16px spinner + progress text, fields disabled, double-submit impossible | confirm button loading, dialog not dismissible mid-flight |
| empty | empty pattern replaces table body, Add-agent CTA (§15.3) | n/a — a drawer always has an agent; missing agent = not-found below | n/a | n/a |
| filtered-empty | distinct from empty: `state.shared.no_results.*` + Clear filters, never Add-agent CTA | n/a | n/a | n/a |
| error | per-card error, Retry refetches list only, stale rows stay visible marked stale; no page reload | failed block retryable in place, loaded blocks stay (partial), raw backend text never shown | inline field errors (`form.*`, focus to first); toast/banner only for server/network failure, values preserved | failure banner in dialog, agent not removed, retry possible |
| pending | row-level Pending `info` badge + provisioning text until first connection; Backend owns transition, UI sets no timeout (D2) | same badge + text in drawer head | result step shows code/commands once, each with own Copy, warning above code | n/a |
| disabled | row action visible disabled + visible reason text, skipped by Tab | unavailable drawer actions same pattern | Next/Save stays enabled for validation (P2 A4); disabled only in flight | n/a |
| not-found | n/a | stale deep-link/deleted agent: named state + route back to list, no silent dashboard redirect | n/a | agent already deleted: named message, list refreshes |
| ready/populated | §2 table, status dot + text, never colour alone | all blocks labelled, partial never presented as complete | — | — |

### 15.3 Exact FA/EN copy (single registry — wire these keys, no new/hardcoded/synonym copy)

| Key | FA | EN |
|---|---|---|
| `state.shared.add_agent` | افزودن ایجنت | Add agent |
| `state.agents.empty.title` | هنوز ایجنتی نیست | No agents yet |
| `state.agents.empty.description` | اولین ایجنت را اضافه کنید تا اتصال و ترافیک آن را ببینید. | Add your first agent to see its connection and traffic. |
| `state.shared.no_results.title` | نتیجه‌ای پیدا نشد | No results found |
| `state.shared.no_results.description` | جستجو یا فیلترها را تغییر دهید تا موارد بیشتری ببینید. | Try a different search or clear the filters to see more. |
| `state.shared.clear_filters` | پاک‌کردن فیلترها | Clear filters |
| `state.agents.error.title` | بارگذاری ایجنت‌ها ناموفق بود | Could not load agents |
| `state.agents.error.description` | فهرست ایجنت‌ها دریافت نشد. | The agent list could not be loaded. |
| `state.shared.retry` | تلاش دوباره | Retry |
| `state.agents.loading.title` | در حال بارگذاری ایجنت‌ها… | Loading agents… |
| `state.agents.loading.description` | در حال دریافت وضعیت ایجنت‌ها. | Fetching agent status. |
| `state.agents.pending.title` | در حال آماده‌سازی ایجنت… | Provisioning agent… |
| `state.agents.pending.description` | ایجنت ساخته شده و منتظر اولین اتصال است. | The agent is created and waiting for its first connection. |
| `state.shared.action_unavailable` | این اقدام در دسترس نیست | Action unavailable |
| `state.agents.disabled.description` | ایجنت آفلاین است؛ پس از اتصال دوباره تلاش کنید. | The agent is offline; try again once it reconnects. |

Status words (one word per section, badge standard §4/§7): agents say
**Online/آنلاین** (`badge.healthy` key, `ok`), **Offline/آفلاین**
(`badge.down` key, `err`, offline-by-fault only), **Pending/در انتظار**
(`badge.pending`, `info`), **Unknown/نامشخص** (`badge.unknown`, `dim`
hollow dot, never-read and unknown backend values — raw backend string
never shown), **Revoked/باطل‌شده** (`badge.revoked`, `err`). Delete
confirm: «حذف ایجنت «نام»؟» / "Delete agent “name”?" with the real agent
name in the active language. Loading/pending have no action button.
Any agents text not in this table or the merged `form.*` 16 does not
exist yet: it is registered in the same single registry by UI/UX text
first, never hardcoded by Frontend.

### 15.4 Visual-acceptance criteria (measurable; each needs a real screenshot or grep/keyboard evidence)

1. Surfaces: exactly A1–A5 exist; grep for a second agents list
   container, `.mtb-`, `mtb-modal`, `mtbAgentModal` = 0; no agents
   detail route/page.
2. States: A1 empty vs filtered-empty vs error vs loading vs pending
   row are visually distinct shots at 1440 dark FA; filtered-empty
   shows Clear filters and no Add-agent CTA; skeleton→data swap moves
   no element (0px); error Retry recovers without reload; pending is
   badge + text, not spinner alone; Unknown renders `dim` hollow dot.
3. Copy: every §15.3 string appears verbatim FA and EN in its state
   shot; status shots show dot + §15.3 word, never colour alone, no
   raw backend status string; delete-confirm FA/EN shots contain the
   agent name.
4. Layout/responsive: populated shots 1440/1024/768/375 FA dark and
   1440/375 EN, dark + light for populated and empty; no horizontal
   page scroll at any width; ≤640px stacked cards with `data-label`
   on every cell; 768 column drop loses no data (location + version in
   name-cell secondary line); min font-size 12px (grep <12px = 0).
5. RTL/i18n: FA/EN mirror (columns, filters, pager, modal footer);
   names/IP/host/version/enrollment in `<bdi dir="ltr">` tabular;
   grep physical `left:`/`right:` in agents CSS = 0; FA Jalali / EN
   Gregorian dates (Q4).
6. Accessibility: one `<h1>`, `<th scope="col">`, no `aria-sort`;
   keyboard-only filter + pager + add + edit + delete + drawer
   open/close with visible `--ac` focus, trap + restore to invoker,
   disabled controls skipped; every icon action named in active
   language; `aria-live` polite for loading/pending, `role="alert"`
   once for error; reduced-motion respected; zero critical
   axe-equivalent violations on populated + empty.
7. Drawer (shot 109 family): A2 loading/partial/error/not-found/ready
   each captured; header identity visible during loading; partial
   blocks labelled, never shown as complete.

Pass rule: a criterion passes only with its real screenshot/evidence
QA-accepted in a full rerun — preparation in this section passes
nothing. Phase 2 starts only on manager order after phase-1 backlog
(visual sign-off 23/109, Iran test server) is closed; until then this
is the binding preparation pack and F01/F07/F09 remain the
implementation entry points.

## 16. TW-UIUX-17 topologies phase-3 design preparation (2027-01-02, UI/UX Lead, UI/UX)

Scope: preparation only — exact surfaces, states, keyboard/screen-reader
accessibility and visual-acceptance criteria for topologies phase 3.
**Phase 3 execution is not started** and no implementation, wiring or
visual sign-off is claimed. Consolidates merged `dev` `7196200`
(rechecked 2027-01-02): `topologies-design-spec.md` (normative, older
base `f44a535`; its §11 tally superseded by §13/§14 here),
`state-copy-fa-en.md` (SC9 single registry, binding wording §14.2),
`status-badge-standard.md` §4/§7. Recorded in this existing PR to
`dev` (never `main`, no new PR under stop/duplicate rule; only other
open PR touching the spec is Frontend #2's #851, not edited).
Denominators separate, never summed: criteria 59 (7/41/11), screenshots
109 (QA accepted 23, no sign-off), `state.*` 69, `badge.*` 15,
`form.*` 16. Green CI alone is not merge-ready; QA verdict + manager
order required, manager does not merge, merge by CEO Muse. Owners:
UI/UX text/acceptance, Frontend #2 topologies implementation (F03/F14),
Backend pending transition, QA verification. Standing decisions stand
until a new manager verdict: force-directed graph (D6), weights
wizard-only (D7), no templates/presets, blank wizard (D8), Backend owns
pending threshold, no UI threshold (D2), fixed order/no sorting (D4).

### 16.1 Surfaces (complete list — no other topologies surface)

| ID | Surface | Form |
|---|---|---|
| T1 | Topologies list | page: header (one `<h1>`, count sub-caption, Create CTA inline-end), shared `.ent-tbl` (status, name, members, tunnels, health, updated, actions), pager |
| T2 | Topology detail | back action, header (one `<h1>`, badge dot+text, Edit primary, Delete ghost), hero stats, graph card, members card, related-tunnels read-only sub-list + "View all tunnels" to `#tab-mtun` filtered |
| T3 | Create/edit wizard | shared stepper, steps identity → members (selectable agent cards) → links (pairing/weights) → review; edit prefilled at step 1 |
| T4 | Delete confirm | danger `.ent-modal`, names topology + member/tunnel consequence counts, destructive button never default focus |

Out of scope (decided): third surface, templates/presets, inline
membership or weight editing in detail/graph edge, `.mtb-*`/`.topo-*`/
`.tu-*` dialects (deleted, not restyled), page banner `#topologyError`,
legacy `#tunnelsListCard`.

### 16.2 State matrix (per-card failure: list/detail/graph/members/tunnels retry independently)

| State | T1 list | T2 detail/graph | T3 wizard | T4 delete |
|---|---|---|---|---|
| loading | skeleton rows final height, 0px shift | skeleton stats/graph at final height (240/200/180px by width), other cards usable | submit spinner + progress, fields disabled, double-submit impossible | confirm loading, not dismissible mid-flight |
| empty | empty pattern, CTA `state.shared.add_agent` (built from agents) | no tunnels: empty inside tunnels card only, header/stats/graph stay; no nodes: graph controls disabled + reason | no agents to select: named empty in members step, Next disabled with visible reason | n/a |
| filtered-empty | `state.shared.no_results.*` + Clear filters, never Create/Add CTA | members/tunnels sub-list filtered-empty keeps card + clear action | member search no-results inside step, selection preserved | n/a |
| error | per-card error + Retry refetches that card only, stale rows visible marked stale | failed graph never blanks page; each card own Retry; raw backend text never shown | inline field errors, focus first; banner/toast only server/network, values preserved | banner in dialog, nothing deleted, retry possible |
| pending | health Checking `info` badge + text while links probed | graph + stats Checking badge, nodes/links render, values update in place, no height change; Backend owns transition (D2) | links step shows probing state per link, review not blocked silently — state named | n/a |
| disabled | row action visible disabled + visible reason, Tab skips | graph Zoom/Pan/Fit visible disabled + reason until a node exists | Next disabled until step valid **with visible reason** under footer | n/a |
| not-found | n/a | stale deep-link/deleted topology: named state + route back to T1, no silent redirect | edit target deleted: named message, wizard closes to T1 refreshed | already deleted: named message, list refreshes |
| ready | status dot+text, never colour alone | legend dot+label always in populated graph; selection ring + check/label | selected card `--ac` 2px border + check, distinguishable in grayscale | — |

Exact copy (single registry, wire verbatim, no new/hardcoded/synonym):
`state.topologies.empty.title` هنوز توپولوژی‌ای نیست / "No topologies
yet"; `.empty.description` با افزودن ایجنت‌ها، نقشهٔ اتصال‌ها اینجا
ساخته می‌شود. / "The connection map will be built here once agents are
added."; `.error.title` بارگذاری توپولوژی ناموفق بود / "Could not load
the topology"; `.error.description` نقشهٔ اتصال‌ها دریافت نشد. / "The
connection map could not be loaded."; `.loading.title` در حال
بارگذاری توپولوژی… / "Loading topology…"; `.loading.description` در
حال دریافت گره‌ها و لینک‌ها. / "Fetching nodes and links.";
`.pending.title` در حال بررسی لینک‌ها… / "Probing links…";
`.pending.description` وضعیت لینک‌ها در حال سنجش است؛ نتیجه به‌زودی
به‌روز می‌شود. / "Link status is being measured; results will update
shortly."; `.disabled.title` کنترل‌های نقشه غیرفعال‌اند / "Map controls
disabled"; `.disabled.description` تا وقتی گره‌ای نباشد، بزرگ‌نمایی و
جابه‌جایی در دسترس نیست. / "Zoom and pan are unavailable until there
is a node."; shared: `state.shared.add_agent` افزودن ایجنت / "Add
agent", `state.shared.retry` تلاش دوباره / "Retry",
`state.shared.no_results.*` نتیجه‌ای پیدا نشد / "No results found",
`state.shared.clear_filters` پاک‌کردن فیلترها / "Clear filters".
Status words: topology **Active/فعال** `ok`, **Degraded/افت‌کرده**
`warn`, **Down/قطع** `err`, **Unknown/نامشخص** `dim` hollow,
**No tunnels/بدون تونل** `dim`; members use agents words
(Online/Offline/Unknown/Revoked), tunnels sub-list tunnels words
(Active/Degraded/Down/Checking) — one word per section, raw backend
strings never rendered.

### 16.3 Keyboard + screen-reader contract (binding for phase 3)

- Graph region focusable, visible `--ac` ring, accessible name +
  instructions in active language; arrows pan, `+`/`-` zoom (clamp
  0.5×–2×), `0` fit; Tab reaches nodes in DOM order with labels;
  Enter/Space selects, selection announces name + status via
  `aria-live` polite; Escape returns focus to graph region. Zoom in /
  Zoom out / Fit buttons named in active language, same clamp.
- Visually-hidden text summary before graph (node count, link count,
  health counts), updated on data change; graph is never the only
  source — members + tunnels tables carry the same entities as text.
- One `<h1>` per surface; tables captioned/`aria-label` active
  language, `<th scope="col">`, no `aria-sort` (D4); row activation is
  a named control, row actions named and do not trigger navigation.
- Wizard/modal: focus trap + restore to invoker, step announced,
  selectable cards `aria-pressed`/radio semantics, fields §2.5
  label+hint/error (`aria-invalid`/`aria-describedby`), focus to first
  error; disabled controls skipped by Tab, reason still visible text.
- Live regions: loading/pending `aria-live` polite with §16.2 titles;
  per-card error `role="alert"` once, not per retry; probing updates
  do not spam announcements (announce completion, not each link).
- Status/selection/validation never colour-only; contrast ≥4.5:1 text
  pairs, graph labels ≥12px both themes; `prefers-reduced-motion`:
  instant pan/zoom, no shimmer/transitions. Touch targets ≥44px
  coarse, graph controls included; pinch zoom, one-finger pan after
  movement threshold, Ctrl/⌘+wheel zoom, plain wheel scrolls page.

### 16.4 Visual-acceptance criteria (pass only with real QA-accepted evidence)

1. Surfaces T1–T4 only; grep `.mtb-`, `.topo-list`, `.topo-hero`,
   `.topo-map-scroll`, `.tu-cards`, `.topo-dd-`, `#tunnelsListCard`,
   `#topologyError` = 0; hex in `topology.js` outside flag artwork = 0.
2. States: empty vs filtered-empty vs error vs loading vs pending
   distinct at 1440 dark FA; forced graph failure = per-card error +
   Retry, page intact, Retry refetches graph only; skeleton→data 0px
   shift; pending = Checking badge + text, not spinner alone; Unknown
   `dim` hollow; §16.2 copy verbatim FA + EN in state shots.
3. Graph: populated 1440/375 dark FA + selected 1440 show contract
   height, legend dot+label, selection ring+check, no horizontal
   scrollbar; computed colours equal tokens both themes; identical
   geometry FA/EN (canvas not mirrored, chrome mirrored, grep physical
   `left:`/`right:` = 0, no `direction:ltr` hack).
4. Responsive: populated 1440/1024/768/375 FA dark, 1440/375 EN dark +
   light populated/empty; stats equal height (2×2 at 768, stacked
   pairs 375), wizard cards 3/2/1-up, stacked cards `data-label` every
   cell, 768 column drop loses no data, min font 12px.
5. Keyboard/SR evidence (recorded walk, not screenshot alone):
   list → detail → graph pan/zoom/fit/select/Escape → create/edit/
   delete keyboard-only with visible focus at every stop; SR pass
   names every control/node, reads graph summary, hears selection and
   state announcements once; zero critical axe-equivalent violations
   populated + empty; grayscale selected-card shot distinguishable.
6. Large topology: no cap/clustering claimed until a large-topology
   fixture with Frontend #2 evidence passes; that fixture is a phase-3
   entry item, not assumed here.

Phase 3 starts only on manager order after phase-1 backlog (visual
sign-off 23/109, Iran test server) closes; F03/F14 remain entry
points. This section passes nothing by itself.

## 17. TW-UIUX-18 agents error/empty/loading precision (2027-01-02, UI/UX Lead, UI/UX)

Scope: complement to Backend phase-2 preparation — the exact
trigger, owner, transition, disabled-reason, keyboard/screen-reader
and visual-acceptance contract for every agents state, refining
§15 (surfaces A1–A5, state matrix, copy) without repeating it.
**Phase 2 execution is not started**; no implementation, wiring,
screenshot or visual sign-off is claimed. Grounded in live `dev`
`7196200` (rechecked 2027-01-02): `agents-design-spec.md` §2–§7,
`state-copy-fa-en.md` (SC9 single registry), §15 above. Recorded
in this existing PR to `dev` (never `main`, no new PR under the
stop/duplicate rule). Denominators separate, never summed:
criteria 59 (7/41/11), screenshots 109 (QA accepted 23, no
sign-off), `state.*` 69, `badge.*` 15, `form.*` 16. Green CI
alone is not merge-ready; QA verdict + manager order required,
manager does not merge, merge by CEO Muse. Owners: UI/UX
text/acceptance, Frontend #1 agents/drawer implementation,
Backend state transitions, QA verification.

### 17.1 State ownership and transitions (no UI-invented state)

| State | Trigger (only this) | Owner | Exit |
|---|---|---|---|
| populated | list fetch succeeds with ≥1 row | Backend data, Frontend render | filter/search may yield filtered-empty; refresh failure → stale-error, rows stay |
| empty | fetch succeeds, total = 0, no filter/search active | Backend count | Add-agent success → populated with Pending row; never shown while a filter is active |
| filtered-empty | fetch succeeds, total > 0, filtered result = 0 | Frontend filter state | Clear filters → populated page 1; changing filter re-evaluates, never flashes empty |
| loading (first) | first list fetch in flight, no rows yet | Frontend | success → populated/empty/filtered-empty; failure → error (no stale rows exist) |
| loading (refresh) | refetch with rows already shown (filter, pager, Retry, poll) | Frontend | rows stay visible, region `aria-busy`, no skeleton replacing data; failure → stale-error |
| error (initial) | first fetch fails | Backend/network, Frontend render | Retry refetches list only → loading (first) → populated/empty or error again |
| error (stale) | refresh fails with rows shown | Backend/network | rows stay, marked stale (`state.shared.partial.*` wording), Retry in place; success clears stale mark in place |
| offline | panel unreachable (shared state, not agents-specific) | network | `state.shared.offline.*` + Retry; never rendered as agents error copy |
| pending (row) | agent created, no first connection yet | **Backend** transition (D2); UI sets no timeout/threshold | Backend reports Online/Offline/Unknown/Revoked; UI only re-renders API state |
| disabled (action) | row/drawer action unavailable for that agent's status (§17.3) | Backend status, Frontend render | status change re-enables in place; reason text updates with it |
| not-found (drawer) | deep-link/deleted agent opened | Backend | named state + route back to A1; no silent dashboard redirect (§15.2) |

Rules: exactly one list state at a time (populated, empty,
filtered-empty, loading-first, error-initial are mutually
exclusive; stale/refresh are overlays on populated, never a
second competing pattern). A state never changes on a timer
invented by the UI. Poll/refresh never moves focus, scroll or
page, and never re-announces an unchanged state.

### 17.2 Populated / empty / error / loading precision

- **Populated:** fixed order status → name (D4, no sorting, no
  `aria-sort`); each row one status word only — Online/آنلاین
  `ok`, Offline/آفلاین `err` (fault only), Pending/در انتظار
  `info`, Unknown/نامشخص `dim` hollow (never-read and unknown
  backend values; raw backend string never rendered),
  Revoked/باطل‌شده `err` — dot + text, never colour alone.
  Count sub-caption reflects filtered total; pager ends visible
  disabled and unfocusable.
- **Empty vs filtered-empty are different states, never merged:**
  empty shows `state.agents.empty.*` + Add-agent CTA
  (`state.shared.add_agent`); filtered-empty shows
  `state.shared.no_results.*` + Clear filters
  (`state.shared.clear_filters`) and **no** Add-agent CTA.
  Decision is by unfiltered total, not by visible row count.
- **Error:** per-card only; shell, filter bar and other cards
  stay usable. Copy verbatim `state.agents.error.*` +
  `state.shared.retry`; raw backend/network text, HTTP codes and
  stack text are never shown. Retry refetches the list only,
  preserves filter/search/page, and on success restores rows in
  place without reload. Repeated Retry failure keeps the same
  error pattern (no stacked banners, no toast duplicate).
- **Loading:** first load = skeleton rows at final row height,
  count = page size, 0px shift on swap, copy
  `state.agents.loading.*` announced once. Refresh = existing
  rows stay, no skeleton, no spinner replacing the table;
  in-flight row/form action = 16px spinner + progress text on
  that control only, double-submit impossible, other rows usable.
  Pending is badge + `state.agents.pending.*` text, never a
  spinner alone.

### 17.3 Disabled-reason taxonomy (visible reason, always)

Every disabled action stays visible, is skipped by Tab, and
carries visible reason text next to/under it (never tooltip-only,
never title-only), wired with `aria-describedby` to that reason.
Exact registered copy today: title
`state.shared.action_unavailable` این اقدام در دسترس نیست /
"Action unavailable"; offline reason
`state.agents.disabled.description` ایجنت آفلاین است؛ پس از
اتصال دوباره تلاش کنید. / "The agent is offline; try again once
it reconnects."

| Agent status | Actions affected | Reason shown |
|---|---|---|
| Offline | connection-dependent row/drawer actions | registered offline reason above |
| Pending | connection-dependent actions until first connection | **gap:** no registered key — proposed `state.agents.disabled.pending` (FA/EN by UI/UX text, manager approval before it joins the 69; not counted, not wired until approved) |
| Revoked | all mutating actions except Delete | **gap:** proposed `state.agents.disabled.revoked`, same approval route |
| Unknown | connection-dependent actions | **gap:** proposed `state.agents.disabled.unknown`, same approval route |
| in-flight (any) | the acting control only | progress text on the control itself; no separate reason line |
| pager ends / wizard Next invalid | prev/next; Next stays **enabled** for validation (P2 A4) | pager: visibly disabled, no reason needed; Next: inline field errors on activation, never pre-disabled |

Edit and Delete stay present for every status (spec §2); a
disabled action is never hidden and never rendered as enabled.
Until a proposed key is approved, Frontend wires no synonym,
hardcoded or borrowed tunnels copy for that row — the gap is
reported, not papered over.

### 17.4 Keyboard + screen-reader contract per state

- One `<h1>` (A1), table captioned/`aria-label` in active
  language, `<th scope="col">`, row activation is a named
  control ("View agent …"), row actions named in active language
  and do not trigger navigation; visible `--ac` focus ring at
  every stop, DOM order = visual order in FA and EN.
- State announcements: loading-first and pending via
  `aria-live="polite"` with the §15.3 titles, once per
  transition; error via `role="alert"` once on entry, not per
  Retry; refresh/stale and poll updates are silent unless the
  state actually changes; success after Retry is announced
  politely and focus stays on Retry's replacement region heading
  or returns to the list caption — never dropped to `<body>`.
- Empty: Add-agent CTA reachable by Tab in DOM order after the
  heading; filtered-empty: Clear filters likewise, and after
  clearing, focus moves to the search input with rows restored.
  Drawer/modal: focus trap + restore to invoker, Escape closes
  (not mid-flight), delete destructive button never default
  focus, form errors `aria-invalid`/`aria-describedby` with
  focus to first error (§15.2).
- Disabled controls are skipped by Tab but their reason text is
  in reading order; status is read as dot-label text, never
  colour; names/IP/host/version in `<bdi dir="ltr">` tabular so
  SR order stays correct in FA. Contrast ≥4.5:1 text pairs both
  themes, min font 12px, touch targets ≥44px coarse,
  `prefers-reduced-motion`: no shimmer/spinner animation beyond
  a static progress label.

### 17.5 Visual-acceptance criteria per state (pass only with real QA-accepted evidence)

1. Populated 1440/1024/768/375 FA dark + 1440/375 EN, light
   populated: fixed order, dot+word per status incl. Unknown
   `dim` hollow and Revoked, no raw backend string, no
   horizontal scroll, stacked cards `data-label` every cell
   ≤640px, 768 column drop loses no data.
2. Empty and filtered-empty shots side by side are visibly
   distinct: empty has Add-agent and no Clear filters;
   filtered-empty has Clear filters and no Add-agent; §15.3
   copy verbatim FA + EN.
3. Error: forced list failure = per-card error + Retry, shell/
   filters usable; stale variant keeps rows marked stale with
   `state.shared.partial.*`; Retry recovers without reload
   (recorded, not screenshot alone); offline shot uses shared
   offline copy, not agents error copy.
4. Loading: skeleton→data 0px shift measured; refresh keeps
   rows (no skeleton flash); pending row = `info` badge + text,
   not spinner alone; in-flight action disables only itself.
5. Disabled: offline row action visible disabled + visible
   registered reason FA/EN; Tab walk skips it while reason is
   read; pending/revoked/unknown reasons pass only after their
   proposed keys are approved and registered — until then they
   are recorded gaps, not passes.
6. Keyboard/SR recorded walk: filter → pager → add/edit/delete
   → drawer open/close keyboard-only with visible focus;
   announcements heard once per transition; zero critical
   axe-equivalent violations populated + empty + error.

Phase 2 starts only on manager order after phase-1 backlog
(visual sign-off 23/109, Iran test server) closes. This section
passes nothing by itself; F01/F07/F09 remain entry points.

## 18. TW-UIUX-19 topologies/tunnels error/empty/loading precision (2027-01-02, UI/UX Lead, UI/UX)

Scope: complement to Backend phase-2 preparation — the exact
trigger, owner, transition, disabled-reason, badge/form,
keyboard/screen-reader and visual-acceptance contract for every
topologies and tunnels state, refining §16 (topologies T1–T4)
and merged `tunnels-design-spec.md` §3–§5 without repeating
them. **Phase 2 execution is not started**; no implementation,
wiring, screenshot or visual sign-off is claimed. Grounded in
live `dev` `7196200` (rechecked 2027-01-02):
`topologies-design-spec.md`, `tunnels-design-spec.md`,
`state-copy-fa-en.md` (SC9 single registry, §14.1.2 wording),
`status-badge-standard.md` §4/§7 + §14.1.3 exact `badge.*`
texts, `form-validation-standard.md` (`form.*` 16), §16 above.
Recorded in this existing PR to `dev` (never `main`, no new PR
under the stop/duplicate rule). Denominators separate, never
summed: criteria 59 (7/41/11), screenshots 109 (QA accepted
23, no sign-off), `state.*` 69, `badge.*` 15, `form.*` 16.
Green CI alone is not merge-ready; QA verdict + manager order
required, manager does not merge, merge by CEO Muse. Owners:
UI/UX text/acceptance, Frontend #2 topologies/tunnels
implementation for this task, Backend state transitions, QA
verification. TW-UIUX-09 and TW-UIUX-13 remain waiting on
prerequisites; this section does not unblock them by itself.

### 18.1 State ownership and transitions (no UI-invented state)

Topologies — each card (list / detail header+stats / graph /
members / related tunnels) owns its state independently; one
card's failure never blanks another (§16.2):

| State | Trigger (only this) | Owner | Exit |
|---|---|---|---|
| populated | card fetch succeeds with ≥1 item/node | Backend data, Frontend render | filter may yield filtered-empty; refresh failure → stale-error, data stays |
| empty | fetch succeeds, total = 0, no filter/search active | Backend count | Add-agent success → populated; related-tunnels empty stays inside its card only |
| filtered-empty | total > 0, filtered result = 0 | Frontend filter state | Clear filters → populated page 1; never flashes empty |
| loading (first) | first fetch in flight, nothing shown yet | Frontend | success → populated/empty/filtered-empty; failure → error-initial |
| loading (refresh) | refetch with data shown (filter, pager, Retry, poll) | Frontend | data stays, region `aria-busy`, no skeleton over data; failure → stale-error |
| error (initial/stale) | first fetch fails / refresh fails with data shown | Backend/network, Frontend render | Retry refetches that card only; stale data stays marked `state.shared.partial.*` |
| offline | panel unreachable (shared, not topologies-specific) | network | `state.shared.offline.*` + Retry; never rendered as topologies error copy |
| pending (probing) | Backend reports links being probed | **Backend** transition (D2); UI sets no timeout/threshold | Backend reports Active/Degraded/Down/Unknown; UI only re-renders API state |
| disabled (controls) | no node exists, or action unavailable for that topology (§18.3) | Backend state, Frontend render | first node / status change re-enables in place, reason updates with it |
| not-found | stale deep-link / deleted topology opened | Backend | named state + route back to T1; no silent redirect (§16.2) |

Tunnels — one list surface `#tab-mtun` only (legacy
`#tunnelsListCard` deleted, not restyled); row state is
per-tunnel, list state is per-card:

| State | Trigger (only this) | Owner | Exit |
|---|---|---|---|
| populated | list fetch succeeds with ≥1 tunnel | Backend data, Frontend render | filters may yield filtered-empty; refresh failure → stale-error, rows stay |
| empty | fetch succeeds, total = 0, no filter/search active | Backend count | Create-tunnel success → populated with Checking row |
| filtered-empty | total > 0, search/topology/state filters match none | Frontend filter state | Clear filters resets all three → populated; topology deep-link chip removable in one action |
| loading (first/refresh) | first fetch / refetch with rows shown | Frontend | as topologies: skeleton only first, rows stay on refresh, 0px shift |
| error (initial/stale) | first fetch fails / refresh fails | Backend/network | Retry refetches list only, preserves search/filters/page; stale rows marked partial |
| offline | panel unreachable (shared) | network | `state.shared.offline.*` + Retry; never tunnels error copy |
| pending (connecting) | Backend reports tunnel being established/probed | **Backend** (D2); no UI threshold/timer | Backend reports Active/Degraded/Down/Stopped/Unknown; pending cells are skeleton bars, distinct from `0` and dim `—` |
| disabled (action) | action unavailable for that tunnel's state (§18.3) | Backend state, Frontend render | state change re-enables in place; in-flight disables only the acting control |
| not-found | view/edit/delete target already deleted | Backend | named message, dialog closes, list refreshes; nothing silently deleted |

Rules both sections: exactly one list state at a time
(populated, empty, filtered-empty, loading-first,
error-initial mutually exclusive; stale/refresh are overlays
on populated). A state never changes on a UI-invented timer.
Poll/refresh never moves focus, scroll or page, and never
re-announces an unchanged state. Fixed order, no sorting, no
`aria-sort` (D4).

### 18.2 Empty / error / loading / pending precision + exact copy

- **Empty vs filtered-empty are different states, never
  merged, decided by unfiltered total.** Topologies empty:
  `state.topologies.empty.*` هنوز توپولوژی‌ای نیست / "No
  topologies yet" + با افزودن ایجنت‌ها، نقشهٔ اتصال‌ها اینجا
  ساخته می‌شود. / "The connection map will be built here once
  agents are added." + CTA `state.shared.add_agent` افزودن
  ایجنت / "Add agent" (built from agents; no Create-topology
  CTA in empty). Tunnels empty: `state.tunnels.empty.*` هنوز
  تانلی نیست / "No tunnels yet" + اولین تانل را بسازید تا
  مسیر ترافیک مشخص شود. / "Create your first tunnel to route
  traffic." + `state.tunnels.empty.action` ساخت تانل /
  "Create tunnel" — the one create entry, same label as the
  header CTA. Filtered-empty (both): `state.shared.no_results.*`
  نتیجه‌ای پیدا نشد / "No results found" + جستجو یا فیلترها
  را تغییر دهید تا موارد بیشتری ببینید. / "Try a different
  search or clear the filters to see more." + Clear filters
  `state.shared.clear_filters` پاک‌کردن فیلترها / "Clear
  filters", and **no** Add-agent/Create CTA.
- **Error:** per-card only; shell, header, filter bar and
  sibling cards stay usable. Topologies verbatim
  `state.topologies.error.*` بارگذاری توپولوژی ناموفق بود /
  "Could not load the topology" + نقشهٔ اتصال‌ها دریافت نشد.
  / "The connection map could not be loaded." Tunnels verbatim
  `state.tunnels.error.*` بارگذاری تانل‌ها ناموفق بود /
  "Could not load tunnels" + فهرست تانل‌ها دریافت نشد. /
  "The tunnel list could not be loaded." Both + Retry
  `state.shared.retry` تلاش دوباره / "Retry". Raw
  backend/network text, HTTP codes and stack text are never
  shown. Retry refetches that card/list only, preserves
  filter/search/page (and graph selection/zoom), restores in
  place without reload; repeated failure keeps the same
  pattern — no stacked banners, no toast duplicate, no page
  banner `#topologyError`.
- **Loading:** first load = skeleton at final height (list
  rows; graph 240/200/180px by width, §16.2), 0px shift on
  swap, copy announced once: topologies
  `state.topologies.loading.*` در حال بارگذاری توپولوژی… /
  "Loading topology…" + در حال دریافت گره‌ها و لینک‌ها. /
  "Fetching nodes and links."; tunnels
  `state.tunnels.loading.*` در حال بارگذاری تانل‌ها… /
  "Loading tunnels…" + در حال دریافت وضعیت تانل‌ها. /
  "Fetching tunnel status." Refresh keeps data, no skeleton
  flash; in-flight row/form action = 16px spinner + progress
  text on that control only, double-submit impossible, other
  rows/cards usable.
- **Pending:** badge + text, never spinner alone. Topologies
  probing: `state.topologies.pending.*` در حال بررسی لینک‌ها…
  / "Probing links…" + وضعیت لینک‌ها در حال سنجش است؛ نتیجه
  به‌زودی به‌روز می‌شود. / "Link status is being measured;
  results will update shortly." — nodes/links render, values
  update in place, no height change. Tunnels connecting:
  `state.tunnels.pending.*` در حال اتصال تانل… / "Connecting
  tunnel…" + تانل در حال برقراری است؛ این کار ممکن است چند
  لحظه طول بکشد. / "The tunnel is being established; this
  may take a moment." as the row's accessible description.
- **Status words (one per section, dot + text, never colour
  alone, raw backend string never rendered):** topology
  Active/فعال `ok`, Degraded/افت‌کرده `warn`, Down/قطع `err`,
  Unknown/نامشخص `dim` hollow, No tunnels/بدون تانل `dim`
  (§16.2); tunnel Active/فعال `ok`, Degraded/کاهش‌کیفیت
  `warn`, Down/قطع `err`, Checking/در حال بررسی `info`,
  Stopped/متوقف `dim`, Unknown/نامشخص `dim` hollow.
  `badge.*` wiring uses §14.1.3 exact texts only
  (`badge.degraded` کاهش‌کیفیت, `badge.down` قطع,
  `badge.checking` در حال بررسی, `badge.stopped` متوقف,
  `badge.unknown` نامشخص, `badge.no_tunnels` بدون تانل,
  `badge.stale_age` کهنه · {age} — «کهنه» never «قدیمی»);
  سالم/`badge.healthy` is a health word and never substitutes
  for the section word فعال/Active. Unmeasured quality shows
  `badge.unmeasured` سنجش‌نشده / "Unmeasured" or the approved
  `tuNoVitals` text (§14.1.4), never a fake zero.

### 18.3 Disabled-reason taxonomy (visible reason, always)

Every disabled control stays visible, is skipped by Tab, and
carries visible reason text next to/under it (never
tooltip-only, never title-only), wired with
`aria-describedby`. Registered copy today: topologies
`state.topologies.disabled.*` کنترل‌های نقشه غیرفعال‌اند /
"Map controls disabled" + تا وقتی گره‌ای نباشد، بزرگ‌نمایی و
جابه‌جایی در دسترس نیست. / "Zoom and pan are unavailable
until there is a node."; tunnels title
`state.shared.action_unavailable` این اقدام در دسترس نیست /
"Action unavailable" + `state.tunnels.disabled.description`
تانل متوقف است؛ ابتدا آن را شروع کنید. / "The tunnel is
stopped; start it first."

| Case | Affected | Reason shown |
|---|---|---|
| topology: no nodes | Zoom/Pan/Fit | registered topologies reason above |
| topology: probing | weight/link-dependent edit actions | **gap:** proposed `state.topologies.disabled.probing` — FA/EN by UI/UX text, manager approval before it joins the 69; not counted, no synonym/hardcoded/borrowed copy until approved |
| topology wizard: no agents / step invalid | Next | visible reason under footer (§16.2); members-step empty named, selection preserved |
| tunnel: Stopped | connection-dependent row actions | registered tunnels reason above |
| tunnel: Checking/connecting | start/stop/weight actions until Backend settles | **gap:** proposed `state.tunnels.disabled.pending`, same approval route |
| tunnel: Down/Degraded | actions the Backend state forbids | **gap:** proposed `state.tunnels.disabled.down`, same route; Edit/Delete stay present |
| tunnel: Unknown | connection-dependent actions | **gap:** proposed `state.tunnels.disabled.unknown`, same route |
| in-flight (either) | the acting control only | progress text on the control; row height unchanged, others interactive |
| pager ends | prev/next | visibly disabled + unfocusable, no reason line needed |

Start/stop exists only if real Backend semantics exist —
otherwise not shown at all, never a disabled placeholder
(tunnels spec §4.3). A disabled action is never hidden and
never rendered as enabled; until a proposed key is approved
Frontend wires nothing for that row — the gap is reported,
not papered over.

### 18.4 Form contract (wizard + tunnel dialogs)

Create/edit topology wizard (identity → members → links →
review, §16.1) and tunnel create/edit-weight/delete dialogs
are shared `.ent-modal` + §2.5 form; no `.mtb-modal`/
`.mtb-cdd` dialect. Validation text only from `form.*` 16
(§14.1.4): required/optional markers, `form.error.required`
{field} اجباری است. / "{field} is required.",
`form.error.choice` for member/topology/engine card groups,
`form.error.range`/`min_value`/`max_value` for weight (never
silent clamp; share-% preview updates live),
`form.error.max_length` for the 120-char tunnel name,
`form.summary.title` + `form.error.server` ذخیره‌سازی
ناموفق بود. مقادیر شما حفظ شده است؛ دوباره تلاش کنید. /
"Saving failed. Your values are kept; try again." on
server/network failure with values preserved. Inline error
under the field, `aria-invalid` + `aria-describedby`, focus
to first error; toast only for server/network. Benchmark
suggestion is a hint chip only — never pre-fills, overwrites
or locks; stale chip carries `badge.stale_age` + run age, no
data = no chip and no fake zero (tunnels spec §4.1). Submit
= spinner + `form.pending.saving` در حال ذخیره‌سازی… /
"Saving…", fields disabled in flight, double-submit creates
exactly one tunnel/topology. Delete confirm names the
entity + consequence counts; destructive button never
default focus; failed delete restores the row with inline
error.

### 18.5 Keyboard + screen-reader contract per state

- §16.3 graph contract stands (focusable region, arrows pan,
  `+`/`-` zoom clamp 0.5×–2×, `0` fit, Tab nodes in DOM
  order, Enter/Space select + polite announcement, Escape
  returns focus; visually-hidden node/link/health summary;
  members + tunnels tables carry the same entities as text).
  Tunnels: one `<h1>`, table captioned/`aria-label` in active
  language, `<th scope="col">`, row activation is a named
  control, row actions named and never trigger navigation;
  search keeps focus while results update and the count is
  announced; state-filter options carry dot + text.
- Announcements: loading-first and pending/probing via
  `aria-live="polite"` with §18.2 titles, once per
  transition; per-card error `role="alert"` once on entry,
  not per Retry; probing/connecting completion announced,
  not each link/row; refresh/stale/poll silent unless the
  state changes; Retry success announced politely, focus
  stays on the region heading/caption — never dropped to
  `<body>`.
- Empty CTA / Clear filters reachable by Tab in DOM order;
  after clearing, focus moves to the search input with rows
  restored. Wizard/modal focus trap + restore to invoker,
  Escape closes (not mid-flight), selectable cards
  `aria-pressed`/radio semantics. Disabled controls skipped
  by Tab, reason in reading order. Names/IP/engine ids in
  `<bdi dir="ltr">` tabular; FA mirrors chrome via logical
  properties, canvas geometry unmirrored. Contrast ≥4.5:1,
  min font 12px, touch ≥44px coarse, `prefers-reduced-motion`:
  instant pan/zoom, no shimmer beyond a static progress label.

### 18.6 Visual-acceptance criteria per state (pass only with real QA-accepted evidence)

1. Populated 1440/1024/768/375 FA dark + 1440/375 EN, light
   populated, both sections: fixed order, dot+word per status
   incl. Unknown `dim` hollow and Stopped, no raw backend
   string, no horizontal scroll, stacked cards `data-label`
   every cell, 768 column drop loses no data, legend
   dot+label in populated graph.
2. Empty vs filtered-empty shots distinct in both sections:
   empty has Add-agent (topologies) / Create tunnel
   (tunnels) and no Clear filters; filtered-empty has Clear
   filters and no create CTA; §18.2 copy verbatim FA + EN;
   topology deep-link landing shows removable chip.
3. Error: forced list/graph failure = per-card error +
   Retry, shell/filters/sibling cards usable; stale variant
   keeps data marked `state.shared.partial.*`; Retry recovers
   without reload (recorded, not screenshot alone); offline
   shot uses shared offline copy, not section error copy.
4. Loading/pending: skeleton→data 0px shift measured;
   refresh keeps data (no skeleton flash); probing =
   Checking badge + §18.2 text with graph rendered;
   connecting row = `info` badge + text, pending/zero/missing
   cells distinct side by side; in-flight action disables
   only itself, row height unchanged.
5. Disabled: no-node graph controls and stopped-tunnel action
   visible disabled + visible registered reason FA/EN; Tab
   walk skips them while the reason is read; probing/pending/
   down/unknown reasons pass only after their proposed keys
   are approved and registered — until then recorded gaps,
   not passes.
6. Form/keyboard/SR recorded walk: wizard + create/edit/
   delete keyboard-only with visible focus; invalid weight/
   missing choice shows `form.*` inline error + focus to
   first error; suggestion chip never pre-fills; double
   submit = one entity; announcements once per transition;
   zero critical axe-equivalent violations populated + empty
   + error in both sections.

Phase 2 starts only on manager order after phase-1 backlog
(visual sign-off 23/109, Iran test server) closes. This
section passes nothing by itself.

## 19. TW-UIUX-20 cores/benchmark error/empty/loading precision (2027-01-02, UI/UX Lead, UI/UX)

Scope: complement to Backend phase-2 preparation — the exact
trigger, owner, transition, disabled-reason, badge/form,
keyboard/screen-reader and visual-acceptance contract for every
cores and benchmark state, continuing §17 (agents) and §18
(topologies/tunnels) without repeating them. **Phase 2 execution
is not started**; no implementation, wiring, screenshot or visual
sign-off is claimed. Grounded in live `dev` `7196200` (last
recheck 2027-01-02; a fresh `dev` branch read this run hit a
GitHub API rate limit, so no newer `dev` head is claimed):
`state-copy-fa-en.md` (SC9 single registry), §9/§10 endpoint and
selector closure above (`#engList`, `#benchWizard`), §14.1.3 exact
`badge.*` texts, §14.1.4 `form.*` 16. Recorded in this existing
PR to `dev` (never `main`, no new PR under the stop/duplicate
rule). Denominators separate, never summed: criteria 59
(7/41/11), screenshots 109 (QA accepted 23, no sign-off),
`state.*` 69, `badge.*` 15, `form.*` 16. Green CI alone is not
merge-ready; QA verdict + manager order required, manager does
not merge, merge by CEO Muse. Owners: UI/UX text/acceptance,
Frontend #2 cores/benchmark implementation for this task, Backend
state transitions and run/install lifecycle, QA verification.
TW-UIUX-09 and TW-UIUX-13 remain waiting on prerequisites; this
section does not unblock them by itself.

### 19.1 State ownership and transitions (no UI-invented state)

Cores — one card per core in `#engList`; each card owns its
install/version state independently, the list owns
empty/loading/error:

| State | Trigger (only this) | Owner | Exit |
|---|---|---|---|
| populated | `GET {base}/api/ui/engines` succeeds, ≥1 core card | Backend data, Frontend render | install/update per card; refresh failure → stale-error, cards stay |
| empty | fetch succeeds, no core installed, no filter active | Backend count | Install success → populated; never shown while a card exists |
| filtered-empty | only if a search/filter exists and matches none | Frontend filter state | Clear filters → populated; no Install CTA in this state |
| loading (first) | first engines fetch in flight, no cards yet | Frontend | success → populated/empty; failure → error-initial |
| loading (refresh) | refetch with cards shown (Retry, poll, after install) | Frontend | cards stay, region `aria-busy`, no skeleton over data; failure → stale-error |
| error (initial/stale) | first fetch fails / refresh fails with cards shown | Backend/network, Frontend render | Retry refetches engines only; stale cards stay marked `state.shared.partial.*` |
| offline | panel unreachable (shared, not cores-specific) | network | `state.shared.offline.*` + Retry; never rendered as cores error copy |
| pending (installing) | Backend reports install/update in progress for that card | **Backend** lifecycle; UI sets no timeout/progress estimate | Backend reports installed/failed; UI only re-renders API state, that card's actions disabled (§19.3) |
| disabled (install) | no installable release for this platform | Backend release data | a release appearing re-enables in place with reason removed |
| checker-fail | Backend checker reports the installed core failing verification | **Backend** checker | named per-card state, not list error; re-check/install action only if Backend semantics exist |

Benchmark — wizard surface `#benchWizard` plus results/history;
wizard, running run and history own their states independently
(topologies data for the wizard is a separate fetch):

| State | Trigger (only this) | Owner | Exit |
|---|---|---|---|
| populated | results/history fetch succeeds with ≥1 measured row | Backend data, Frontend render | new run appends/replaces per Backend; refresh failure → stale-error, results stay |
| empty | fetch succeeds, zero results, no run in flight | Backend count | Run success → populated; wizard stays usable above the empty state |
| filtered-empty | only if history filter/search exists and matches none | Frontend filter state | Clear filters → populated; no Run CTA duplicated inside |
| loading (first) | first pair/results fetch in flight, nothing shown | Frontend | success → populated/empty; failure → error-initial (wizard only) |
| loading (refresh) | refetch with results shown | Frontend | results stay, `aria-busy`, no skeleton over data; failure → stale-error |
| error (initial/stale) | pair/results fetch fails; topologies fetch may still succeed | Backend/network | Retry (`data-state-action="benchwiz"`) refetches benchmark data only, keeps topology selection; partial data kept, no fake results |
| offline | panel unreachable (shared) | network | `state.shared.offline.*` + Retry; never benchmark error copy |
| pending (running) | Backend reports a run in progress | **Backend** run lifecycle; UI invents no progress %/ETA | Backend reports completed/failed rows; results appear only on completion, never partially invented |
| disabled (run) | no connected agent | Backend agent state | first agent connecting re-enables in place, reason removed |
| unmeasured row | protocol/pair never measured in a completed run | Backend data | shown as unmeasured (§19.2), never as `0`, never ranked |

Rules both sections: exactly one list state at a time
(populated, empty, filtered-empty, loading-first, error-initial
mutually exclusive; stale/refresh are overlays on populated;
pending is per-card/per-run, never a whole-page takeover). A
state never changes on a UI-invented timer. Poll/refresh never
moves focus, scroll or page, and never re-announces an unchanged
state. Fixed order, no sorting, no `aria-sort` (D4) — benchmark
ranking, if shown, is Backend order rendered as-is, not a
sortable column.

### 19.2 Empty / error / loading / pending precision + exact copy

- **Empty vs filtered-empty are different states, never merged,
  decided by unfiltered total.** Cores empty:
  `state.cores.empty.*` هنوز کوری نصب نشده است / "No cores
  installed yet" + یک کور نصب کنید تا تانل‌ها بتوانند اجرا شوند.
  / "Install a core so tunnels can run." + CTA
  `state.cores.empty.action` نصب کور / "Install core".
  Benchmark empty: `state.benchmark.empty.*` هنوز نتیجهٔ
  بنچمارکی نیست / "No benchmark results yet" + بنچمارک را اجرا
  کنید تا پروتکل‌ها مقایسه شوند. / "Run a benchmark to compare
  protocols." + `state.benchmark.empty.action` اجرای بنچمارک /
  "Run benchmark" — same label as the wizard run control, one
  run entry, not two competing buttons. Filtered-empty (either,
  only where a filter exists): `state.shared.no_results.*`
  نتیجه‌ای پیدا نشد / "No results found" + جستجو یا فیلترها را
  تغییر دهید تا موارد بیشتری ببینید. / "Try a different search
  or clear the filters to see more." + Clear filters
  `state.shared.clear_filters` پاک‌کردن فیلترها / "Clear
  filters", and **no** Install/Run CTA inside it.
- **Error:** per-surface only; shell, header and sibling cards
  stay usable. Cores verbatim `state.cores.error.*` بارگذاری
  کورها ناموفق بود / "Could not load cores" + وضعیت کورها
  دریافت نشد. / "Core status could not be loaded." in
  `#engList .ent-error[role="alert"]`, Retry
  `data-state-action="cores"`. Benchmark verbatim
  `state.benchmark.error.*` بارگذاری بنچمارک ناموفق بود /
  "Could not load benchmark results" + نتایج بنچمارک دریافت
  نشد. / "Benchmark results could not be loaded." in
  `#benchWizard .ent-error[role="alert"]`, Retry
  `data-state-action="benchwiz"` — the handler must exist and
  recover in place (§9/§10 F7/F8 gap, Frontend #1 originally,
  Frontend #2 for this task's wiring); a Retry that does nothing
  is a defect, not a state. Both + Retry `state.shared.retry`
  تلاش دوباره / "Retry". Raw backend/network text, HTTP codes
  and stack text are never shown. Retry refetches that surface
  only, preserves wizard selection/filters/page, restores in
  place without reload; repeated failure keeps the same pattern
  — no stacked banners, no toast duplicate. A topologies-fetch
  failure inside the wizard is partial (`state.shared.partial.*`
  بخشی از داده‌ها بارگیری نشد / "Some data could not be loaded"),
  never rendered as benchmark-results error, and vice versa.
- **Loading:** first load = skeleton at final height (cores
  `#engList .eng-skel` card skeletons, not `.ent-skel`;
  benchmark `#benchWizard .ent-skel`), 0px shift on swap, copy
  announced once: cores `state.cores.loading.*` در حال
  بارگذاری کورها… / "Loading cores…" + در حال دریافت نسخه و
  وضعیت کورها. / "Fetching core versions and status.";
  benchmark `state.benchmark.loading.*` در حال بارگذاری
  نتایج… / "Loading results…" + در حال دریافت آخرین نتایج
  بنچمارک. / "Fetching the latest benchmark results." Refresh
  keeps data, no skeleton flash; in-flight card/run action =
  16px spinner + progress text on that control only,
  double-submit impossible, other cards usable.
- **Pending:** badge + text, never spinner alone, never an
  invented percentage. Cores installing:
  `state.cores.pending.*` در حال نصب کور… / "Installing core…"
  + نصب در جریان است؛ تا پایان، اقدام‌های این کارت غیرفعال‌اند.
  / "Installation is in progress; this card's actions are
  disabled until it finishes." on that card only; other cards
  stay fully usable. Benchmark running:
  `state.benchmark.pending.*` در حال اجرای بنچمارک… /
  "Benchmark running…" + سنجش در جریان است؛ نتایج پس از پایان
  نمایش داده می‌شوند. / "Measurement is in progress; results
  will appear when it finishes." Previous results stay visible
  and marked as previous (stale age where shown), never
  overwritten by partial numbers.
- **Status words (dot + text, never colour alone, raw backend
  string never rendered):** core Installed/نصب‌شده, Update
  available/به‌روزرسانی موجود, Not installed/نصب‌نشده,
  Installing/در حال نصب, Unknown/نامشخص `dim` hollow;
  benchmark row Measured, Unmeasured/سنجش‌نشده, Running/در حال
  اجرا, Failed. `badge.*` wiring uses §14.1.3 exact texts only
  (`badge.not_installed`, `badge.outdated`, `badge.running`,
  `badge.completed`, `badge.pending`, `badge.unknown`,
  `badge.unmeasured` سنجش‌نشده / "Unmeasured", `badge.stale_age`
  کهنه · {age} — «کهنه» never «قدیمی»). Unmeasured is never a
  fake zero and never ranked; a failed run row is named failed,
  not silently dropped from history. Version strings, core
  names and protocol ids render `<bdi dir="ltr">` tabular.

### 19.3 Disabled-reason taxonomy (visible reason, always)

Every disabled control stays visible, is skipped by Tab, and
carries visible reason text next to/under it (never tooltip-only,
never title-only), wired with `aria-describedby`. Registered
copy today: cores `state.cores.disabled.*` نصب در دسترس نیست /
"Install unavailable" + نسخهٔ قابل نصبی برای این پلتفرم پیدا نشد.
 / "No installable release was found for this platform.";
benchmark `state.benchmark.disabled.*` اجرای بنچمارک در دسترس
نیست / "Benchmark unavailable" + تا وقتی ایجنت متصلی نباشد،
بنچمارک اجرا نمی‌شود. / "A benchmark needs at least one
connected agent."

| Case | Affected | Reason shown |
|---|---|---|
| core: no installable release | Install on that card | registered cores reason above |
| core: installing/updating | that card's install/update/remove actions | registered pending description (§19.2) as the visible reason |
| core: checker-fail | actions Backend forbids until re-verified | **gap:** proposed `state.cores.disabled.checker_fail` — FA/EN by UI/UX text, manager approval before it joins the 69; not counted, no synonym/hardcoded/borrowed copy until approved |
| core: update while tunnels use it | update/remove | **gap:** proposed `state.cores.disabled.in_use`, same approval route; only if Backend really forbids it — otherwise the action stays enabled |
| benchmark: no connected agent | Run | registered benchmark reason above |
| benchmark: run in flight | Run (second run) + wizard inputs that would change the running pair | **gap:** proposed `state.benchmark.disabled.running`, same route; pending text (§19.2) stays visible meanwhile |
| benchmark: wizard selection incomplete | Run | visible reason under wizard footer naming the missing choice; Run is not pre-disabled without that reason |
| in-flight (either) | the acting control only | progress text on the control; card/row height unchanged, others interactive |
| pager ends | prev/next | visibly disabled + unfocusable, no reason line needed |

A disabled action is never hidden and never rendered as enabled;
until a proposed key is approved Frontend wires nothing for that
row — the gap is reported, not papered over. Cancel/stop for an
install or run exists only if real Backend semantics exist —
otherwise not shown at all, never a disabled placeholder.

### 19.4 Form contract (install/update + benchmark wizard)

Install/update confirm and any core settings form, and the
benchmark wizard (pair/protocol selection → run), are shared
`.ent-modal`/wizard + §2.5 form; no section-specific dialect.
Validation text only from `form.*` 16 (§14.1.4):
`form.error.required` {field} اجباری است. / "{field} is
required.", `form.error.choice` for agent/protocol card groups,
`form.error.range`/`min_value`/`max_value` for any numeric run
parameter (never silent clamp), `form.summary.title` +
`form.error.server` ذخیره‌سازی ناموفق بود. مقادیر شما حفظ شده
است؛ دوباره تلاش کنید. / "Saving failed. Your values are kept;
try again." on server/network failure with selection preserved.
Inline error under the field/group, `aria-invalid` +
`aria-describedby`, focus to first error; toast only for
server/network. Submit = spinner + `form.pending.saving` در حال
ذخیره‌سازی… / "Saving…" (run start uses the §19.2 pending copy,
not saving copy), fields disabled in flight, double-submit
starts exactly one install/run. Install/update confirm names the
core + from/to version; remove confirm names the core +
consequence (tunnels using it); destructive button never
default focus; failed remove restores the card with inline
error. A benchmark suggestion/recommendation chip, where shown,
never pre-fills or locks the wizard selection (§18.4 rule).

### 19.5 Keyboard + screen-reader contract per state

- One `<h1>` per section; cores cards in DOM order with named
  actions ("Install <core>", "Update <core>"); benchmark results
  table captioned/`aria-label` in active language,
  `<th scope="col">`, row values as text (unmeasured read as
  سنجش‌نشده/"Unmeasured", never "0"); wizard selectable cards
  `aria-pressed`/radio semantics, DOM order = visual order in
  FA and EN, visible focus ring at every stop.
- Announcements: loading-first and pending (installing/running)
  via `aria-live="polite"` with §19.2 titles, once per
  transition; per-surface error `role="alert"` once on entry,
  not per Retry; install/run completion or failure announced
  once with the entity named, not per poll; refresh/stale/poll
  silent unless the state changes; Retry success announced
  politely, focus stays on the region heading/caption — never
  dropped to `<body>`.
- Empty CTA / Clear filters reachable by Tab in DOM order;
  after clearing, focus moves to the search input with rows
  restored. Modal/wizard focus trap + restore to invoker,
  Escape closes (not mid-flight install/run start). Disabled
  controls skipped by Tab, reason in reading order. FA mirrors
  chrome via logical properties; version/protocol strings stay
  LTR. Contrast ≥4.5:1, min font 12px, touch ≥44px coarse,
  `prefers-reduced-motion`: no shimmer beyond a static progress
  label, no animated ranking bars.

### 19.6 Visual-acceptance criteria per state (pass only with real QA-accepted evidence)

1. Populated 1440/1024/768/375 FA dark + 1440/375 EN, light
   populated, both sections: fixed order, dot+word per status
   incl. not-installed/update-available (cores) and
   measured/unmeasured/failed rows (benchmark), no raw backend
   string, no horizontal scroll, stacked cards `data-label`
   every cell, 768 column drop loses no data.
2. Empty vs filtered-empty shots distinct in both sections:
   empty has Install core / Run benchmark and no Clear filters;
   filtered-empty (where a filter exists) has Clear filters and
   no install/run CTA; §19.2 copy verbatim FA + EN.
3. Error: forced engines failure = `#engList` per-surface error
   + Retry, shell/sibling surfaces usable; forced pair failure
   with topologies succeeding = `#benchWizard` error + working
   `benchwiz` Retry recovering without reload (recorded, not
   screenshot alone), partial topology data kept, no fake
   results; stale variants keep data marked
   `state.shared.partial.*`; offline shot uses shared offline
   copy, not section error copy.
4. Loading/pending: `.eng-skel`/`.ent-skel`→data 0px shift
   measured; refresh keeps data (no skeleton flash); installing
   card = pending badge + §19.2 text with only that card
   disabled; running benchmark = pending text, previous results
   still visible marked previous, no invented progress %;
   in-flight action disables only itself, height unchanged.
5. Disabled: no-release install and no-agent run visible
   disabled + visible registered reason FA/EN; Tab walk skips
   them while the reason is read; checker-fail/in-use/running
   reasons pass only after their proposed keys are approved and
   registered — until then recorded gaps, not passes.
6. Form/keyboard/SR recorded walk: install/update/remove and
   wizard run keyboard-only with visible focus; missing choice
   shows `form.*` inline error + focus to first error; double
   submit = one install/run; announcements once per transition;
   zero critical axe-equivalent violations populated + empty +
   error in both sections.

Phase 2 starts only on manager order after phase-1 backlog
(visual sign-off 23/109, Iran test server) closes. This section
passes nothing by itself.

## 20. TW-UIUX-22 acceptance-readiness audit of the 59 (owner + exact TW-UIUX-09 evidence) (2027-01-02, UI/UX Lead, UI/UX)

Scope: audit of the section 13 checklist (TW-UIUX-14/15) so that
TW-UIUX-09 can judge each of the 59 criteria without guessing:
for every criterion, the corresponding official shot(s) from the
109 matrix (section 11), the fix owner restricted to Frontend #1,
Frontend #2 or UI/UX, and the exact evidence required for
acceptance. Backend/QA seed (S1-S6+S8), DevOps rerun and QA
per-shot verdict are prerequisites named inside the evidence
column, not fix owners here. Live `dev` rechecked 2027-01-02:
`9d980da`; this PR head at audit `582d0fe`, base `dev`, updated
in place, no new PR (stop/duplicate rule), PRs only to `dev`,
never `main`. **No visual sign-off is given**: QA-accepted
screenshots remain 23/109 (TW-QA-151), criteria remain
7 pass / 41 partial / 11 fail, and coverage classes remain
A 8 / B 41 / C 10 = 59. A criterion passes at TW-UIUX-09 only
when its named evidence below exists and QA has accepted the
named shots on the rerun; an accepted shot never covers a
class-C (UNMAPPED) criterion. Denominators separate, never
summed: 59, 109, `state.*` 69, `badge.*` 15, `form.*` 16.
Green CI alone is not merge-ready; QA verdict + manager order
required, manager does not merge, merge by CEO Muse.

Shot shorthand as in section 13.1: P10 populated variants, E2
empty, Err2 error, L2 loading, named specials written out.
**UNMAPPED** = no shot in the 109 can judge the criterion
(class C, 10 criteria: 3.1.2, 3.3.5, 3.4.4, 3.5.3, 3.5.5,
3.5.6, 3.6.2, 4.3.2, 4.5.2, 4.6.2); two of them (4.3.2 tunnels
modal, 4.5.2 benchmark running/cancel/consent) are matrix gaps
that only a manager order can add to the denominator.

| Criterion | Verdict | Official shot(s) in 109 | Class | Fix owner | Exact evidence required at TW-UIUX-09 |
|---|---|---|---|---|---|
| 3.1.1 tokens, no h-scroll | partial | dashboard P10+E2+Err2+L2 | B | Frontend #1 | Seeded dashboard P10 accepted + DOM: scrollWidth<=clientWidth at 375/768/1024/1440, token audit of dashboard CSS |
| 3.1.2 spacing tokens only | partial | **UNMAPPED** — none | C | Frontend #1 | UNMAPPED: code audit listing every dashboard spacing declaration resolving to a token (no literal px), QA spot-check |
| 3.1.3 one H1, H4 titles, ≥12px | partial | dashboard P10+E2+Err2 | B | Frontend #1 | Seeded P10 accepted + DOM count exactly one h1, widget titles h4, computed font-size >=12px |
| 3.1.4 KPI row 4/2×2/1 | pass | dashboard P10 (1440/768/375) | A | Frontend #1 | Seeded P10 at 1440/768/375 accepted showing 4 / 2x2 / 1 KPI layout with real seeded values (seed S1/S3/S6 prerequisite) |
| 3.1.5 chart height/axis/series/legend | pass | dashboard P10, chart-empty, chart-error | B | Frontend #1 | Seeded P10 + chart-empty + chart-error accepted; seeded 24h series, axis/legend labels, Q5 title exact FA/EN (G4 fix prerequisite) |
| 3.2.1 KPI anatomy, tabular, unit once | partial | dashboard P10 | B | Frontend #1 | Seeded P10 accepted + DOM/text check: KPI value tabular-nums, unit rendered once per KPI |
| 3.2.2 badge dot+text, colour discipline | partial | dashboard P10 | B | Frontend #1 | Seeded P10 accepted with badge dot+text using exact badge.* registry texts (wiring 15/15 proven in code), colour not sole signal |
| 3.2.3 chart empty range-aware | pass | chart-empty, dashboard E2 | B | Frontend #1 | chart-empty accepted (range-aware copy for selected range) + E2; E2 alone does not pass it |
| 3.2.4 loading skeletons final height | partial | dashboard L2 | A | Frontend #1 | L2 accepted with visible skeleton at final widget height (hold+rerun), no blank/short placeholder |
| 3.3.1 first-load skeleton, no shift | partial | dashboard L2 | B | Frontend #1 | L2 accepted + recorded load sequence / CLS measure 0 shift skeleton->data |
| 3.3.2 empty per-widget CTA | partial | dashboard E2 | A | Frontend #1 | E2 accepted + per-widget empty states each with its own CTA (not banner only), DOM check per widget |
| 3.3.3 API error per-widget + Retry | partial | dashboard Err2 | A | Frontend #1 | Err2 accepted + per-widget error with working Retry recorded; stale KPI under banner marked partial |
| 3.3.4 zero vs empty vs pending distinct | pass | dashboard E2+Err2+L2+P10 | B | Frontend #1 | E2+Err2+L2+seeded P10 all accepted, zero vs empty vs pending visibly/textually distinct, no N/A-as-zero |
| 3.3.5 loading buttons §2.1 | partial | **UNMAPPED** — none (no dashboard button-loading shot) | C | Frontend #1 | UNMAPPED: interaction recording of dashboard button loading (aria-busy, disabled, height kept) + code proof setBtnLoading not shadowed |
| 3.4.1 RTL logical properties | partial | dashboard fa shots (P10/E2/Err2) | B | Frontend #1 | fa P10/E2/Err2 accepted + code audit: logical properties only in dashboard CSS (no left/right literals) |
| 3.4.2 directional icons mirror | partial | dashboard fa vs en P10, E2, Err2 | B | Frontend #1 | fa vs en P10 pair accepted, directional icons mirrored, non-directional unchanged |
| 3.4.3 numbers/IPs `<bdi>` tabular | partial | dashboard P10 | B | Frontend #1 | Seeded P10 accepted + DOM: every number/IP wrapped in bdi, tabular-nums, no bidi reordering in fa |
| 3.4.4 icon-only named, name chain | partial | **UNMAPPED** — none | C | Frontend #1 | UNMAPPED: AT/DOM accessible-name list for every icon-only control, name chain documented, QA AT check |
| 3.4.5 ellipsis 375px | partial | dashboard P10 375 variants, E2 375 | A | Frontend #1 | 375 P10 variants accepted with seeded long labels ellipsised, no overflow/clipping of actions |
| 3.5.1 breakpoints + stacked data-label | partial | dashboard P10 375/768/1024/1440 | B | Frontend #1 | P10 at 375/768/1024/1440 accepted + DOM data-label on every stacked cell |
| 3.5.2 touch ≥44 coarse / 32 fine | partial | dashboard P10+E2+Err2 (scale only) | B | Frontend #1 | P10/E2/Err2 accepted + DOM target-size measure >=44px coarse / >=32px fine, range segment fixed from 30px |
| 3.5.3 keyboard, focus, trap/Esc | partial | **UNMAPPED** — none | C | Frontend #1 | UNMAPPED: recorded keyboard-only walk (visible focus, trap in modal/drawer, Esc closes and returns focus), QA pass |
| 3.5.4 contrast ≥4.5 accent pairs | pass | dashboard dark/light P10, E2, Err2 | B | Frontend #1 | Dark+light P10/E2/Err2 accepted + computed contrast ratios >=4.5 for accent pairs from tokens |
| 3.5.5 reduced motion/transparency | partial | **UNMAPPED** — none | C | Frontend #1 | UNMAPPED: media-emulation evidence (prefers-reduced-motion / reduced-transparency) screenshots or recording, QA check |
| 3.5.6 no literals in new CSS/JS | partial | **UNMAPPED** — none | C | Frontend #1 | UNMAPPED: code grep/audit zero colour/spacing literals in new dashboard CSS/JS (11 hex literals removed) |
| 3.6.1 screenshot set dashboard | fail | dashboard 18 | A | Frontend #1 | All dashboard 18 accepted by QA (currently 4/18); P10+L2 seeded rerun + chart specials unblocked |
| 3.6.2 non-passing listed | pass | **UNMAPPED** — none (document) | C | UI/UX | UNMAPPED (document): delta-4 non-passing list + section 13 map + this section 20 kept current by UI/UX |
| 4.1.1 agents ent-tbl, no mtb | partial | agents P10 | B | Frontend #2 (shell Frontend #1) | Seeded agents P10 accepted + DOM: ent-tbl table, no mtb dialect remnants |
| 4.1.2 agents filter bar + pager | fail | agents P10 | B | Frontend #2 | Seeded P10 (12 agents, seed S1 prerequisite) accepted + recorded filter+pager interaction; filtered-empty state shown (no dedicated shot in 109 - named gap) |
| 4.1.3 agents single modal + validation | fail | agents wizard, delete-confirm, drawer 109 | B | Frontend #1 shared modal + Frontend #2 adoption | wizard + delete-confirm + drawer 109 accepted + validation-error evidence with exact form.* texts (wiring 16/16), single modal only |
| 4.1.4 agents states distinct | partial | agents E2+Err2+L2+P10 | B | Frontend #1 + Frontend #2 | E2+Err2+L2+seeded P10 accepted, empty/filtered-empty/error/loading/populated mutually distinct |
| 4.1.5 agents RTL/bdi/ellipsis | partial | agents P10 fa/en, 375 variants | B | Frontend #2 | Seeded fa/en P10 + 375 variants accepted, bdi on IPs/numbers, ellipsis without action loss |
| 4.1.6 agents stacked data-label | fail | agents P10 375 variants | B | Frontend #2 | 375 P10 variants accepted + DOM data-label on every stacked agents cell (currently 0) |
| 4.2.1 topologies list/hero/H1/badge | partial | topologies P10 | B | Frontend #2 | Seeded topologies P10 accepted (seed S2 prerequisite), list/hero/one H1, badge exact badge.* texts |
| 4.2.2 graph height/tokens/controls | fail | topologies P10, graph-selected | B | Frontend #1 + Frontend #2 | P10 + graph-selected accepted (T1 unblocked), graph height/token/controls per contract, no overflow |
| 4.2.3 topologies stepper/cards | partial | topologies wizard, P10 | B | Frontend #2 | wizard all steps + seeded P10 cards accepted (accepted wizard today is step 1/4 only) |
| 4.2.4 topologies empty/error/skeleton | partial | topologies E2+Err2+L2 | B | Frontend #1 + Frontend #2 | E2+Err2+L2 accepted (Err2 T4 unblocked, L2 rerun), skeleton at final height |
| 4.2.5 topologies RTL/bdi | partial | topologies P10 | B | Frontend #2 | Seeded fa/en P10 accepted, graph/list labels bdi-correct, no mirrored-graph breakage |
| 4.2.6 topologies responsive/graph 180 | partial | topologies P10 375/768 | B | Frontend #1 + Frontend #2 | 375/768 P10 accepted, graph height 180 at 375 proven in shot + DOM measure |
| 4.3.1 tunnels ent-tbl, badge ≥12px | fail | tunnels P10 | B | Frontend #1 | Seeded tunnels P10 accepted (seed S3 prerequisite): ent-tbl, badge >=12px exact badge.* texts, real status/weight mix not all unknown/1 |
| 4.3.2 tunnels single modal/form | fail | **UNMAPPED** — none (no tunnels modal shot; row-spinner only) | C | Frontend #1 shared modal + Frontend #2 adoption | UNMAPPED in 109 (no tunnels modal capture): interaction recording of single weight-edit modal + exact form.* validation (16/16); adding a capture needs manager order + new denominator |
| 4.3.3 tunnels disabled with reason | partial | tunnels disabled-reason 375-dark-fa | A | Frontend #1 | disabled-reason 375-dark-fa accepted: disabled control + visible reason (not tooltip-only), aria-describedby (U4 fix) |
| 4.3.4 tunnels states distinct | partial | tunnels E2+Err2+L2+row-spinner+disabled-reason | B | Frontend #1 | E2+Err2+L2+row-spinner+disabled-reason accepted, all states distinct incl. pending row |
| 4.3.5 tunnels RTL/bdi/ellipsis | partial | tunnels P10 | B | Frontend #1 + Frontend #2 | Seeded fa/en P10 + 375 accepted, >=12px labels, bdi, ellipsis; tuNoVitals exact text from registry entry (Frontend #2) |
| 4.3.6 tunnels stacked, single surface | fail | tunnels P10 375 variants | B | Frontend #2 | 375 P10 variants accepted + DOM: single surface (legacy #tunnelsListCard gone), data-label on stacked cells |
| 4.4.1 cores shell/badge/chips | partial | cores P10 | B | Frontend #2 | Seeded cores P10 accepted (fixture S4 prerequisite), shell/badge/chips with exact badge.not_installed / badge.outdated texts shown |
| 4.4.2 cores actions/install guard | partial | cores P10, installing | B | Frontend #1 + Frontend #2 | P10 + installing accepted (C4 unblocked) + recorded install-guard interaction (double-submit = one install) |
| 4.4.3 cores artifact/checker rows | partial | cores P10, checker-fail | B | Frontend #1 + Frontend #2 | P10 + checker-fail accepted (C4 unblocked), artifact/checker rows named per card |
| 4.4.4 cores states/skeletons | partial | cores E2+Err2+L2+installing+checker-fail | B | Frontend #1 + Frontend #2 | E2+Err2+L2+installing+checker-fail accepted, skeleton final height, per-card pending independent |
| 4.4.5 cores RTL/bdi/ellipsis | partial | cores P10 | B | Frontend #2 | Seeded fa/en P10 + 375 accepted, bdi/ellipsis on card labels |
| 4.4.6 cores grid 3/2/1, stacked | partial | cores P10 375/768/1024/1440 | B | Frontend #2 | P10 at 375/768/1024/1440 accepted showing grid 3/2/1 + stacked data-label |
| 4.5.1 benchmark stepper/cards | partial | benchmark P10, results | B | Frontend #1 | P10 + results accepted (B1 unblocked), stepper/cards beyond wizard step 1 |
| 4.5.2 benchmark progress/cancel/consent | partial | **UNMAPPED** — none (no running/cancel/consent shot) | C | Frontend #1 | UNMAPPED in 109 (no running/cancel/consent capture): interaction recording progress/cancel/consent with Backend lifecycle, no invented %/ETA; adding captures needs manager order + new denominator |
| 4.5.3 benchmark four-state results | fail | benchmark results, summary, P10 | B | Frontend #1 | results + summary accepted (B1 unblocked), four-state rows incl. badge.unmeasured exact text, backend data_state rendered, unmeasured never fake zero/ranked |
| 4.5.4 benchmark empty/error/skeleton | partial | benchmark E2+Err2+L2 | B | Frontend #1 | E2+Err2+L2 accepted + partial_error evidence (no dedicated shot - named gap), benchwiz Retry recorded working |
| 4.5.5 benchmark RTL/bdi/ellipsis | partial | benchmark P10 | B | Frontend #1 + Frontend #2 | Seeded fa/en P10 + results labels accepted, bdi/ellipsis |
| 4.5.6 benchmark stacked ≤640 | fail | benchmark P10 375 variants | B | Frontend #1 + Frontend #2 | 375 P10 variants accepted + code proof min-width:620px removed, stacked <=640 with data-label |
| 4.6.1 screenshot set five sections | fail | agents+topologies+tunnels+cores+benchmark 91 | A | Frontend #1 + Frontend #2 | All five-section 91 accepted by QA (currently 19/91); no section signs off alone |
| 4.6.2 non-passing listed | pass | **UNMAPPED** — none (document) | C | UI/UX | UNMAPPED (document): delta-4 non-passing list + section 13 map + this section 20 kept current by UI/UX |

### 20.1 Readiness summary (counts, no movement claimed)

- Ready to judge on already-accepted shots alone: **0/59**.
  The 23 accepted shots (empty x12, error x10, topologies
  wizard x1) are necessary but never sufficient evidence for
  any single criterion above; every row still needs its named
  rerun shot, DOM/code/AT/interaction evidence, or both.
- Blocked on seeded populated/loading rerun (P10/L2/specials
  rejected, failed or blocked): all A/B rows whose accepted
  evidence today is none or E2/Err2 only — prerequisite chain
  Backend/QA seed S1-S6+S8, Frontend #1/#2 fixes per row,
  DevOps full-109 rerun, QA per-shot verdict, then TW-UIUX-09.
- Blocked on non-screenshot evidence only: the 10 UNMAPPED
  class-C rows; owners Frontend #1 (3.1.2, 3.3.5, 3.4.4,
  3.5.3, 3.5.5, 3.5.6, 4.5.2), Frontend #1+#2 (4.3.2), UI/UX
  documents (3.6.2, 4.6.2).
- Text-registry wiring gates inside the evidence: `badge.*`
  0/15 and `form.*` 0/16 today (TW-UIUX-10/15, TW-QA-175);
  rows 3.2.2, 4.1.3, 4.2.1, 4.3.1, 4.3.2, 4.4.1, 4.5.3 cannot
  pass until the exact registry texts are what the shots show.
- Tests for this section: document/count checks only (59 rows
  parsed from section 13.2; A 8 + B 41 + C 10 = 59; verdicts
  7/41/11 unchanged; 10 UNMAPPED rows explicitly marked;
  every row has one fix owner in {Frontend #1, Frontend #2,
  UI/UX} and one exact-evidence cell). No panel, runner or
  local test suite was run; no implementation, wiring or
  criterion movement is claimed.

## 21. TW-UIUX-23 UI/UX-owned fixes for unmapped/inconsistent items + probable-reject list for TW-UIUX-09 (2027-01-02, UI/UX Lead, UI/UX)

Scope: after the section 20 audit, fix only the UI/UX-owned share
of the unmapped/inconsistent items (text, label, `badge.*`/`form.*`,
error/empty-state copy). Frontend #1/#2 share is not touched.
Recorded in this existing PR to `dev` (never `main`, no new PR
under the stop/duplicate rule; head before this section `7bbe561`,
live `dev` rechecked `9d980da`). **No visual sign-off**: QA-accepted
23/109, criteria 7/41/11 unchanged. Denominators separate, never
summed: 59, 109, `state.*` 69, `badge.*` 15, `form.*` 16. Green CI
alone is not merge-ready; QA verdict + manager order required,
manager does not merge, merge by CEO Muse.

### 21.1 UI/UX-owned share — what was inconsistent, what is fixed here

1. **Ten disabled-reason copy gaps had no UI/UX text at all**
   (sections 17.3, 18.3, 19.3 proposed the keys and left FA/EN
   "by UI/UX text"). That is the UI/UX-owned defect; the exact
   texts are now supplied in section 21.2. They are **proposed**:
   each joins the `state.*` registry only after manager approval,
   is **not counted in the 69**, and Frontend wires nothing for
   that row until approval (no synonym/hardcoded/borrowed copy).
   Approval is the manager's, wiring is Frontend's; neither is
   claimed here.
2. **Document criteria 3.6.2 / 4.6.2 (UNMAPPED, UI/UX-owned)**:
   kept current by sections 13, 20 and this section; the
   non-passing list is the 41 partial + 11 fail in section 20,
   each with owner and exact TW-UIUX-09 evidence. No criterion
   is moved.
3. **Text/label inconsistencies from section 13.4**: rechecked,
   no further UI/UX change is correct. QA TW-QA-175 accepted the
   text pack with no UI/UX rejects (comment 8298149110 on #190):
   `state.*` 69 exact FA/EN + single resolver, `badge.*` 15 exact
   FA/EN (section 14.1.3, stale «کهنه» only for `badge.stale_age`,
   «قدیمی» only outdated), `form.*` 16 exact FA/EN, Q5 chart
   title «نرخ ترافیک ایجنت‌ها» / Agent traffic rate, `tuNoVitals`
   approved text. Inventing a rewording now would break the
   accepted single-registry rule. Remaining badge/form defects
   are wiring (0/15, 0/16), owned by Frontend #1/#2, listed in
   section 21.3 — not edited here.
4. **Error/empty-state copy**: registered `state.*` empty/error
   texts per section (sections 17–19) are exact and unchanged;
   the only missing state copy was the disabled-reason set in
   section 21.2.

### 21.2 Exact proposed FA/EN for the ten disabled-reason keys

Style matches the registered reasons (one sentence, state first,
then what to do / when it clears). Title for every row stays
`state.shared.action_unavailable` این اقدام در دسترس نیست /
"Action unavailable" where sections 17–19 already specify it;
the texts below are the description line, shown visibly and
wired with `aria-describedby`, never tooltip/title only.

| Proposed key | FA (exact, proposed) | EN (exact, proposed) |
|---|---|---|
| `state.agents.disabled.pending` | ایجنت هنوز متصل نشده است؛ پس از اولین اتصال دوباره تلاش کنید. | The agent has not connected yet; try again after its first connection. |
| `state.agents.disabled.revoked` | دسترسی این ایجنت لغو شده است؛ فقط حذف آن ممکن است. | This agent's access has been revoked; it can only be deleted. |
| `state.agents.disabled.unknown` | وضعیت اتصال ایجنت نامشخص است؛ پس از مشخص‌شدن وضعیت دوباره تلاش کنید. | The agent's connection status is unknown; try again once the status is known. |
| `state.topologies.disabled.probing` | سنجش پیوندها در جریان است؛ پس از پایان سنجش دوباره تلاش کنید. | Link probing is in progress; try again once probing finishes. |
| `state.tunnels.disabled.pending` | وضعیت تانل در حال تغییر است؛ پس از پایدارشدن وضعیت دوباره تلاش کنید. | The tunnel state is changing; try again once it settles. |
| `state.tunnels.disabled.down` | تانل در دسترس نیست؛ ابتدا علت قطع را برطرف کنید. | The tunnel is unavailable; fix the cause of the outage first. |
| `state.tunnels.disabled.unknown` | وضعیت تانل نامشخص است؛ پس از مشخص‌شدن وضعیت دوباره تلاش کنید. | The tunnel status is unknown; try again once the status is known. |
| `state.cores.disabled.checker_fail` | راستی‌آزمایی این هسته ناموفق بوده است؛ تا تأیید دوباره در دسترس نیست. | This core failed verification; it is unavailable until it is verified again. |
| `state.cores.disabled.in_use` | این هسته در حال استفادهٔ تانل‌هاست؛ ابتدا تانل‌های وابسته را متوقف کنید. | This core is in use by tunnels; stop the dependent tunnels first. |
| `state.benchmark.disabled.running` | بنچمارک در حال اجراست؛ پس از پایان اجرا دوباره تلاش کنید. | A benchmark is running; try again once it finishes. |

Rules that travel with these texts: `state.cores.disabled.in_use`
is used only if Backend really forbids update/remove while in use
(otherwise the action stays enabled, section 19.3); degraded
tunnels keep Edit/Delete present (section 18.3); no text invents
progress, ETA, cancel or stop semantics. If the manager approves
the set, the registry denominator becomes 69 + 10 by that order
only, and Frontend #1/#2 wire each key in its section with QA
verification; until then these rows stay recorded gaps at
TW-UIUX-09, not passes and not Frontend rejects.

### 21.3 Probable rejects at TW-UIUX-09, by owner (prepared, not prejudged)

"Probable" = will reject on today's evidence unless the section 20
exact evidence lands before TW-UIUX-09. Counts overlap where a
criterion is shared; denominators are not summed.

**Frontend #1 (sole or shared)** — dashboard set 3.1.1–3.6.1
except document 3.6.2 (seeded P10/L2 rerun, token/h-scroll/DOM
measures, `badge.*` wiring, skeleton visibility, class-C code/AT
evidence 3.1.2/3.3.5/3.4.4/3.5.3/3.5.5/3.5.6); shared modal/form
4.1.3, 4.3.2 (`form.*` 0/16, no validation-error or tunnels-modal
capture); tunnels 4.3.1 (11px, all-unknown, `badge.*`), 4.3.3
(U4 visible reason), 4.3.4, 4.3.5 shared; benchmark 4.5.1–4.5.4,
4.5.6 shared (B1 results/summary, `badge.unmeasured`, 620px
min-width, UNMAPPED 4.5.2 interaction evidence); shared
4.1.4, 4.2.2, 4.2.4, 4.2.6, 4.4.2–4.4.4, 4.5.5, 4.6.1.

**Frontend #2 (sole or shared)** — agents 4.1.1, 4.1.2 (filter/
pager, seed S1), 4.1.5, 4.1.6 (0 data-label), adoption share of
4.1.3/4.1.4; topologies 4.2.1 (`badge.*`, seed S2), 4.2.3, 4.2.5,
shared 4.2.2/4.2.4/4.2.6; tunnels 4.3.6 (legacy surface +
data-label), adoption share of 4.3.2, shared 4.3.5, `tuNoVitals`
dictionary entry; cores 4.4.1 (`badge.*` exact texts, fixture
S4), 4.4.5, 4.4.6, shared 4.4.2–4.4.4; shared 4.5.5, 4.5.6,
4.6.1.

**UI/UX** — no text reject is expected on the accepted pack
(TW-QA-175); the UI/UX-owned exposure at TW-UIUX-09 is only:
(a) the ten proposed keys above if manager approval has not
landed (recorded gap, section 21.2), (b) keeping 3.6.2/4.6.2
documents current, and (c) the acceptance judgement itself —
sign-off stays withheld until section 20 evidence exists, so
TW-UIUX-09 rejecting today is the correct outcome, not a defect.

**Prerequisites owned by neither Frontend nor UI/UX** (named so
they are not misfiled as Frontend/UI/UX rejects): Backend/QA
seed S1–S6+S8, DevOps full-109 rerun, QA per-shot verdict,
manager approval of the ten proposed keys.

### 21.4 Tests

Document/count checks only: ten proposed keys parsed from
sections 17.3/18.3/19.3 each given exactly one FA and one EN
text; no key counted in the 69; owner lists in section 21.3
derived from the section 20 table (59 rows, verdicts 7/41/11,
A/B/C 8/41/10 unchanged). No panel, runner or local test suite
was run — stated explicitly, because this task is text/document
only and the panel evidence belongs to the rerun. No Frontend
file, wiring or implementation was touched.

## 22. TW-UIUX-24 the 68 rejects split item by item — UI/UX share fixed, owner + acceptance evidence for every remaining item (2027-01-02, UI/UX Lead, UI/UX)

Scope: QA TW-QA-151 on run 52890204999 (taken 91 = accepted 23 +
rejected 68, failed 7, blocked 11; denominator 109;
https://github.com/Dark-modem/quantum-panel/pull/271#issuecomment-8269939846).
This section replaces the §12.2 group summary with an item-by-item
register so TW-UIUX-09 can run without delay once prerequisites land:
every rejected shot (R1–R68), plus the failed (F1–F7) and blocked
(B1–B11) shots that are still remaining, each with its exact owner
and the exact evidence QA must see to accept it. Recorded in place on
existing PR #271 to `dev` (never `main`, no new PR under the
stop/duplicate rule; head before this section `bb253ae`, live `dev`
rechecked `9d980da`). **No visual sign-off**: accepted stays 23/109,
criteria 7/41/11 unchanged; denominators separate, never summed
(109, 59, `state.*` 69, `badge.*` 15, `form.*` 16). Green CI alone is
not merge-ready; QA verdict + manager order required, manager does
not merge, merge by CEO Muse.

### 22.1 UI/UX share of the 68 — fixed, and what is not UI/UX-owned

None of the 68 rejects is a UI/UX implementation defect, and after
§12.1 + §21 none is a UI/UX specification gap either:

1. **Acceptance contracts (§12.1) stand as the binding rule** for
   TW-UIUX-09: dashboard judged on §3-derived totals (12 agents /
   9 tunnels, not the old 4/6 fixture), populated automatic rejects
   (empty state, all-unavailable catalog, 1 topology, wizard step 1,
   all-`unknown`/all-weight-1 tunnels, any 11px text), loading
   passes only with the §9.2 skeleton visible in the PNG itself,
   duplicate-PNG-hash automatic reject. QA judges the rerun against
   these, not against a new interpretation.
2. **Copy share closed (§21)**: `state.*` 69 / `badge.*` 15 /
   `form.*` 16 exact FA/EN accepted by QA TW-QA-175 with no UI/UX
   rejects; the ten disabled-reason texts are supplied (§21.2) and
   wait only on manager approval — they caused none of the 68 and
   are not counted in the 69 until approved. No rewording, synonym
   or hardcoded text is to be introduced by any owner to close a
   row below; wiring uses the exact registry texts only.
3. **UI/UX remaining share is judgement, not production**: final
   visual acceptance on real, QA-accepted screenshots at
   TW-UIUX-09, plus keeping this register current. Sign-off stays
   withheld until the evidence in §22.2–§22.4 exists; a rerun today
   rejecting is the correct outcome, not a UI/UX defect.
4. Everything else in the tables is owned as named: Backend/QA
   seed/fixtures S1–S6 + S8 assertions, Frontend #1/#2
   implementation and wiring, DevOps full-109 rerun, QA per-shot
   verdict. UI/UX does not claim, fake or relabel any of it.

### 22.2 Rejected 68 — item, owner, acceptance evidence

Populated rows are the 10 P10 variants per section (60); loading
rows are the 6 taken-but-rejected loading shots; then wizard and
row-spinner. Every row also requires the duplicate-hash guard
(§12.1.8) and a QA per-shot accept on the rerun PNG.

| # | Shot | Owner | Evidence required for acceptance |
|---|---|---|---|
| R1 | `dashboard-populated-1024-dark-fa.png` | Backend/QA seed S1/S3/S6 + S8 assertions; Frontend #1 `badge.*` wiring; DevOps rerun | Seeded §3 totals in shot (12 agents, 9 tunnels, status mixes), visible 24h chart with peak/zero stretch/gap, exact `badge.*` texts; no "No data yet"/0/N/A; QA per-shot accept |
| R2 | `dashboard-populated-1440-dark-en.png` | Backend/QA seed S1/S3/S6 + S8 assertions; Frontend #1 `badge.*` wiring; DevOps rerun | Seeded §3 totals in shot (12 agents, 9 tunnels, status mixes), visible 24h chart with peak/zero stretch/gap, exact `badge.*` texts; no "No data yet"/0/N/A; QA per-shot accept |
| R3 | `dashboard-populated-1440-dark-fa.png` | Backend/QA seed S1/S3/S6 + S8 assertions; Frontend #1 `badge.*` wiring; DevOps rerun | Seeded §3 totals in shot (12 agents, 9 tunnels, status mixes), visible 24h chart with peak/zero stretch/gap, exact `badge.*` texts; no "No data yet"/0/N/A; QA per-shot accept |
| R4 | `dashboard-populated-1440-light-en.png` | Backend/QA seed S1/S3/S6 + S8 assertions; Frontend #1 `badge.*` wiring; DevOps rerun | Seeded §3 totals in shot (12 agents, 9 tunnels, status mixes), visible 24h chart with peak/zero stretch/gap, exact `badge.*` texts; no "No data yet"/0/N/A; QA per-shot accept |
| R5 | `dashboard-populated-1440-light-fa.png` | Backend/QA seed S1/S3/S6 + S8 assertions; Frontend #1 `badge.*` wiring; DevOps rerun | Seeded §3 totals in shot (12 agents, 9 tunnels, status mixes), visible 24h chart with peak/zero stretch/gap, exact `badge.*` texts; no "No data yet"/0/N/A; QA per-shot accept |
| R6 | `dashboard-populated-375-dark-en.png` | Backend/QA seed S1/S3/S6 + S8 assertions; Frontend #1 `badge.*` wiring; DevOps rerun | Seeded §3 totals in shot (12 agents, 9 tunnels, status mixes), visible 24h chart with peak/zero stretch/gap, exact `badge.*` texts; no "No data yet"/0/N/A; QA per-shot accept |
| R7 | `dashboard-populated-375-dark-fa.png` | Backend/QA seed S1/S3/S6 + S8 assertions; Frontend #1 `badge.*` wiring; DevOps rerun | Seeded §3 totals in shot (12 agents, 9 tunnels, status mixes), visible 24h chart with peak/zero stretch/gap, exact `badge.*` texts; no "No data yet"/0/N/A; QA per-shot accept |
| R8 | `dashboard-populated-375-light-en.png` | Backend/QA seed S1/S3/S6 + S8 assertions; Frontend #1 `badge.*` wiring; DevOps rerun | Seeded §3 totals in shot (12 agents, 9 tunnels, status mixes), visible 24h chart with peak/zero stretch/gap, exact `badge.*` texts; no "No data yet"/0/N/A; QA per-shot accept |
| R9 | `dashboard-populated-375-light-fa.png` | Backend/QA seed S1/S3/S6 + S8 assertions; Frontend #1 `badge.*` wiring; DevOps rerun | Seeded §3 totals in shot (12 agents, 9 tunnels, status mixes), visible 24h chart with peak/zero stretch/gap, exact `badge.*` texts; no "No data yet"/0/N/A; QA per-shot accept |
| R10 | `dashboard-populated-768-dark-fa.png` | Backend/QA seed S1/S3/S6 + S8 assertions; Frontend #1 `badge.*` wiring; DevOps rerun | Seeded §3 totals in shot (12 agents, 9 tunnels, status mixes), visible 24h chart with peak/zero stretch/gap, exact `badge.*` texts; no "No data yet"/0/N/A; QA per-shot accept |
| R11 | `agents-populated-1024-dark-fa.png` | Backend/QA seed S1 + S8 assertions; DevOps rerun | 12 seeded agents, pager page 1 full, §3 status/role mix + long-name truncation visible; empty state absent; QA per-shot accept |
| R12 | `agents-populated-1440-dark-en.png` | Backend/QA seed S1 + S8 assertions; DevOps rerun | 12 seeded agents, pager page 1 full, §3 status/role mix + long-name truncation visible; empty state absent; QA per-shot accept |
| R13 | `agents-populated-1440-dark-fa.png` | Backend/QA seed S1 + S8 assertions; DevOps rerun | 12 seeded agents, pager page 1 full, §3 status/role mix + long-name truncation visible; empty state absent; QA per-shot accept |
| R14 | `agents-populated-1440-light-en.png` | Backend/QA seed S1 + S8 assertions; DevOps rerun | 12 seeded agents, pager page 1 full, §3 status/role mix + long-name truncation visible; empty state absent; QA per-shot accept |
| R15 | `agents-populated-1440-light-fa.png` | Backend/QA seed S1 + S8 assertions; DevOps rerun | 12 seeded agents, pager page 1 full, §3 status/role mix + long-name truncation visible; empty state absent; QA per-shot accept |
| R16 | `agents-populated-375-dark-en.png` | Backend/QA seed S1 + S8 assertions; DevOps rerun | 12 seeded agents, pager page 1 full, §3 status/role mix + long-name truncation visible; empty state absent; QA per-shot accept |
| R17 | `agents-populated-375-dark-fa.png` | Backend/QA seed S1 + S8 assertions; DevOps rerun | 12 seeded agents, pager page 1 full, §3 status/role mix + long-name truncation visible; empty state absent; QA per-shot accept |
| R18 | `agents-populated-375-light-en.png` | Backend/QA seed S1 + S8 assertions; DevOps rerun | 12 seeded agents, pager page 1 full, §3 status/role mix + long-name truncation visible; empty state absent; QA per-shot accept |
| R19 | `agents-populated-375-light-fa.png` | Backend/QA seed S1 + S8 assertions; DevOps rerun | 12 seeded agents, pager page 1 full, §3 status/role mix + long-name truncation visible; empty state absent; QA per-shot accept |
| R20 | `agents-populated-768-dark-fa.png` | Backend/QA seed S1 + S8 assertions; DevOps rerun | 12 seeded agents, pager page 1 full, §3 status/role mix + long-name truncation visible; empty state absent; QA per-shot accept |
| R21 | `topologies-populated-1024-dark-fa.png` | Backend/QA seed S2 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Three §3 topologies (multi-member graph, small, disabled member) with exact `badge.*` texts; not 1 topology/0 with tunnels; QA per-shot accept |
| R22 | `topologies-populated-1440-dark-en.png` | Backend/QA seed S2 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Three §3 topologies (multi-member graph, small, disabled member) with exact `badge.*` texts; not 1 topology/0 with tunnels; QA per-shot accept |
| R23 | `topologies-populated-1440-dark-fa.png` | Backend/QA seed S2 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Three §3 topologies (multi-member graph, small, disabled member) with exact `badge.*` texts; not 1 topology/0 with tunnels; QA per-shot accept |
| R24 | `topologies-populated-1440-light-en.png` | Backend/QA seed S2 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Three §3 topologies (multi-member graph, small, disabled member) with exact `badge.*` texts; not 1 topology/0 with tunnels; QA per-shot accept |
| R25 | `topologies-populated-1440-light-fa.png` | Backend/QA seed S2 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Three §3 topologies (multi-member graph, small, disabled member) with exact `badge.*` texts; not 1 topology/0 with tunnels; QA per-shot accept |
| R26 | `topologies-populated-375-dark-en.png` | Backend/QA seed S2 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Three §3 topologies (multi-member graph, small, disabled member) with exact `badge.*` texts; not 1 topology/0 with tunnels; QA per-shot accept |
| R27 | `topologies-populated-375-dark-fa.png` | Backend/QA seed S2 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Three §3 topologies (multi-member graph, small, disabled member) with exact `badge.*` texts; not 1 topology/0 with tunnels; QA per-shot accept |
| R28 | `topologies-populated-375-light-en.png` | Backend/QA seed S2 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Three §3 topologies (multi-member graph, small, disabled member) with exact `badge.*` texts; not 1 topology/0 with tunnels; QA per-shot accept |
| R29 | `topologies-populated-375-light-fa.png` | Backend/QA seed S2 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Three §3 topologies (multi-member graph, small, disabled member) with exact `badge.*` texts; not 1 topology/0 with tunnels; QA per-shot accept |
| R30 | `topologies-populated-768-dark-fa.png` | Backend/QA seed S2 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Three §3 topologies (multi-member graph, small, disabled member) with exact `badge.*` texts; not 1 topology/0 with tunnels; QA per-shot accept |
| R31 | `tunnels-populated-1024-dark-fa.png` | Frontend #1 (text ≥12px, `badge.*` wiring); Backend/QA seed S3 + S8; DevOps rerun | §3 up/down/disabled mix + weight range, exact `badge.*` texts, every visible text ≥12px (no 11px span); QA per-shot accept |
| R32 | `tunnels-populated-1440-dark-en.png` | Frontend #1 (text ≥12px, `badge.*` wiring); Backend/QA seed S3 + S8; DevOps rerun | §3 up/down/disabled mix + weight range, exact `badge.*` texts, every visible text ≥12px (no 11px span); QA per-shot accept |
| R33 | `tunnels-populated-1440-dark-fa.png` | Frontend #1 (text ≥12px, `badge.*` wiring); Backend/QA seed S3 + S8; DevOps rerun | §3 up/down/disabled mix + weight range, exact `badge.*` texts, every visible text ≥12px (no 11px span); QA per-shot accept |
| R34 | `tunnels-populated-1440-light-en.png` | Frontend #1 (text ≥12px, `badge.*` wiring); Backend/QA seed S3 + S8; DevOps rerun | §3 up/down/disabled mix + weight range, exact `badge.*` texts, every visible text ≥12px (no 11px span); QA per-shot accept |
| R35 | `tunnels-populated-1440-light-fa.png` | Frontend #1 (text ≥12px, `badge.*` wiring); Backend/QA seed S3 + S8; DevOps rerun | §3 up/down/disabled mix + weight range, exact `badge.*` texts, every visible text ≥12px (no 11px span); QA per-shot accept |
| R36 | `tunnels-populated-375-dark-en.png` | Frontend #1 (text ≥12px, `badge.*` wiring); Backend/QA seed S3 + S8; DevOps rerun | §3 up/down/disabled mix + weight range, exact `badge.*` texts, every visible text ≥12px (no 11px span); QA per-shot accept |
| R37 | `tunnels-populated-375-dark-fa.png` | Frontend #1 (text ≥12px, `badge.*` wiring); Backend/QA seed S3 + S8; DevOps rerun | §3 up/down/disabled mix + weight range, exact `badge.*` texts, every visible text ≥12px (no 11px span); QA per-shot accept |
| R38 | `tunnels-populated-375-light-en.png` | Frontend #1 (text ≥12px, `badge.*` wiring); Backend/QA seed S3 + S8; DevOps rerun | §3 up/down/disabled mix + weight range, exact `badge.*` texts, every visible text ≥12px (no 11px span); QA per-shot accept |
| R39 | `tunnels-populated-375-light-fa.png` | Frontend #1 (text ≥12px, `badge.*` wiring); Backend/QA seed S3 + S8; DevOps rerun | §3 up/down/disabled mix + weight range, exact `badge.*` texts, every visible text ≥12px (no 11px span); QA per-shot accept |
| R40 | `tunnels-populated-768-dark-fa.png` | Frontend #1 (text ≥12px, `badge.*` wiring); Backend/QA seed S3 + S8; DevOps rerun | §3 up/down/disabled mix + weight range, exact `badge.*` texts, every visible text ≥12px (no 11px span); QA per-shot accept |
| R41 | `cores-populated-1024-dark-fa.png` | Backend/QA fixture S4 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | All four §3 card states visible (installed-current, update-available, not-installed, no-release), ctunnel first, exact `badge.*` texts; not all-unavailable; QA per-shot accept |
| R42 | `cores-populated-1440-dark-en.png` | Backend/QA fixture S4 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | All four §3 card states visible (installed-current, update-available, not-installed, no-release), ctunnel first, exact `badge.*` texts; not all-unavailable; QA per-shot accept |
| R43 | `cores-populated-1440-dark-fa.png` | Backend/QA fixture S4 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | All four §3 card states visible (installed-current, update-available, not-installed, no-release), ctunnel first, exact `badge.*` texts; not all-unavailable; QA per-shot accept |
| R44 | `cores-populated-1440-light-en.png` | Backend/QA fixture S4 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | All four §3 card states visible (installed-current, update-available, not-installed, no-release), ctunnel first, exact `badge.*` texts; not all-unavailable; QA per-shot accept |
| R45 | `cores-populated-1440-light-fa.png` | Backend/QA fixture S4 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | All four §3 card states visible (installed-current, update-available, not-installed, no-release), ctunnel first, exact `badge.*` texts; not all-unavailable; QA per-shot accept |
| R46 | `cores-populated-375-dark-en.png` | Backend/QA fixture S4 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | All four §3 card states visible (installed-current, update-available, not-installed, no-release), ctunnel first, exact `badge.*` texts; not all-unavailable; QA per-shot accept |
| R47 | `cores-populated-375-dark-fa.png` | Backend/QA fixture S4 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | All four §3 card states visible (installed-current, update-available, not-installed, no-release), ctunnel first, exact `badge.*` texts; not all-unavailable; QA per-shot accept |
| R48 | `cores-populated-375-light-en.png` | Backend/QA fixture S4 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | All four §3 card states visible (installed-current, update-available, not-installed, no-release), ctunnel first, exact `badge.*` texts; not all-unavailable; QA per-shot accept |
| R49 | `cores-populated-375-light-fa.png` | Backend/QA fixture S4 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | All four §3 card states visible (installed-current, update-available, not-installed, no-release), ctunnel first, exact `badge.*` texts; not all-unavailable; QA per-shot accept |
| R50 | `cores-populated-768-dark-fa.png` | Backend/QA fixture S4 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | All four §3 card states visible (installed-current, update-available, not-installed, no-release), ctunnel first, exact `badge.*` texts; not all-unavailable; QA per-shot accept |
| R51 | `benchmark-populated-1024-dark-fa.png` | Backend/QA fixture S5 + S8 assertions; Frontend #1 B1 surface + `badge.unmeasured` wiring; DevOps rerun | §3 history rows visible (measured, unmeasured, pending, error) with exact badge texts; wizard step 1 alone absent as populated evidence; QA per-shot accept |
| R52 | `benchmark-populated-1440-dark-en.png` | Backend/QA fixture S5 + S8 assertions; Frontend #1 B1 surface + `badge.unmeasured` wiring; DevOps rerun | §3 history rows visible (measured, unmeasured, pending, error) with exact badge texts; wizard step 1 alone absent as populated evidence; QA per-shot accept |
| R53 | `benchmark-populated-1440-dark-fa.png` | Backend/QA fixture S5 + S8 assertions; Frontend #1 B1 surface + `badge.unmeasured` wiring; DevOps rerun | §3 history rows visible (measured, unmeasured, pending, error) with exact badge texts; wizard step 1 alone absent as populated evidence; QA per-shot accept |
| R54 | `benchmark-populated-1440-light-en.png` | Backend/QA fixture S5 + S8 assertions; Frontend #1 B1 surface + `badge.unmeasured` wiring; DevOps rerun | §3 history rows visible (measured, unmeasured, pending, error) with exact badge texts; wizard step 1 alone absent as populated evidence; QA per-shot accept |
| R55 | `benchmark-populated-1440-light-fa.png` | Backend/QA fixture S5 + S8 assertions; Frontend #1 B1 surface + `badge.unmeasured` wiring; DevOps rerun | §3 history rows visible (measured, unmeasured, pending, error) with exact badge texts; wizard step 1 alone absent as populated evidence; QA per-shot accept |
| R56 | `benchmark-populated-375-dark-en.png` | Backend/QA fixture S5 + S8 assertions; Frontend #1 B1 surface + `badge.unmeasured` wiring; DevOps rerun | §3 history rows visible (measured, unmeasured, pending, error) with exact badge texts; wizard step 1 alone absent as populated evidence; QA per-shot accept |
| R57 | `benchmark-populated-375-dark-fa.png` | Backend/QA fixture S5 + S8 assertions; Frontend #1 B1 surface + `badge.unmeasured` wiring; DevOps rerun | §3 history rows visible (measured, unmeasured, pending, error) with exact badge texts; wizard step 1 alone absent as populated evidence; QA per-shot accept |
| R58 | `benchmark-populated-375-light-en.png` | Backend/QA fixture S5 + S8 assertions; Frontend #1 B1 surface + `badge.unmeasured` wiring; DevOps rerun | §3 history rows visible (measured, unmeasured, pending, error) with exact badge texts; wizard step 1 alone absent as populated evidence; QA per-shot accept |
| R59 | `benchmark-populated-375-light-fa.png` | Backend/QA fixture S5 + S8 assertions; Frontend #1 B1 surface + `badge.unmeasured` wiring; DevOps rerun | §3 history rows visible (measured, unmeasured, pending, error) with exact badge texts; wizard step 1 alone absent as populated evidence; QA per-shot accept |
| R60 | `benchmark-populated-768-dark-fa.png` | Backend/QA fixture S5 + S8 assertions; Frontend #1 B1 surface + `badge.unmeasured` wiring; DevOps rerun | §3 history rows visible (measured, unmeasured, pending, error) with exact badge texts; wizard step 1 alone absent as populated evidence; QA per-shot accept |
| R61 | `dashboard-loading-1440-dark-fa.png` | Frontend #1 skeleton; DevOps exact-endpoint hold + rerun | Visible `#dashGrid.dash-loading[aria-busy="true"]` skeleton in PNG while exact §9.2 endpoint held; QA accept |
| R62 | `dashboard-loading-375-light-en.png` | Frontend #1 skeleton; DevOps exact-endpoint hold + rerun | Visible `#dashGrid.dash-loading[aria-busy="true"]` skeleton in PNG while exact §9.2 endpoint held; QA accept |
| R63 | `agents-loading-1440-dark-fa.png` | Frontend #1 skeleton; DevOps exact-endpoint hold + rerun | Visible `#tab-magt .ent-skel` in PNG while exact §9.2 endpoint held; QA accept |
| R64 | `tunnels-loading-1440-dark-fa.png` | Frontend #1 skeleton; DevOps exact-endpoint hold + rerun | Visible `#tab-mtun .ent-skel` in PNG while exact §9.2 endpoint held; QA accept |
| R65 | `tunnels-loading-375-light-en.png` | Frontend #1 skeleton; DevOps exact-endpoint hold + rerun | Visible `#tab-mtun .ent-skel` in PNG while exact §9.2 endpoint held; QA accept |
| R66 | `benchmark-loading-1440-dark-fa.png` | Frontend #1 skeleton; DevOps exact-endpoint hold + rerun | Visible `#benchWizard .ent-skel` in PNG while exact §9.2 endpoint held; QA accept |
| R67 | `agents-wizard-1440-dark-fa.png` | Frontend #1 (A1); DevOps runner action | Wizard step 2 captured (not step 1 only) with §3 agent data; QA accept |
| R68 | `tunnels-row-spinner-1440-dark-fa.png` | Frontend #1 row-pending UI; DevOps rerun | §9.1 F9: `tr[data-tu-row][aria-busy="true"] [data-tu-pending] .ent-spinner` visible during held same-weight POST, actions disabled, dimensions stable, text ≥12px, release = one POST, weight unchanged; QA accept |

Rejected subtotal: **68** (60 populated + 6 loading + 1 wizard +
1 row-spinner).

### 22.3 Failed 7 — item, owner, acceptance evidence

| # | Shot | Owner | Evidence required for acceptance |
|---|---|---|---|
| F1 | `agents-loading-375-light-en.png` | Frontend #1 skeleton; DevOps rerun | Shot taken without timeout; visible `#tab-magt .ent-skel` in PNG, exact endpoint held; QA accept |
| F2 | `agents-agent-detail-drawer-1440-dark-fa.png` | Frontend #1 drawer shell + `[data-agd]` trigger; UI/UX text/acceptance; QA verify; DevOps rerun | Item 109: DD1 inline-end drawer open in shot with exact UI/UX texts, no separate page; QA accept |
| F3 | `cores-loading-1440-dark-fa.png` | Frontend #2 `.eng-skel`; DevOps rerun | Shot taken; visible `#engList .eng-skel` in PNG, exact endpoint held; QA accept |
| F4 | `cores-loading-375-light-en.png` | Frontend #2 `.eng-skel`; DevOps rerun | Shot taken; visible `#engList .eng-skel` in PNG, exact endpoint held; QA accept |
| F5 | `topologies-loading-1440-dark-fa.png` | Frontend #2 `.topo-list-skel .ent-skel`; DevOps rerun | Shot taken; visible `#tab-tunnel .topo-list-skel .ent-skel` in PNG, exact endpoint held; QA accept |
| F6 | `topologies-loading-375-light-en.png` | Frontend #2 `.topo-list-skel .ent-skel`; DevOps rerun | Shot taken; visible `#tab-tunnel .topo-list-skel .ent-skel` in PNG, exact endpoint held; QA accept |
| F7 | `benchmark-loading-375-light-en.png` | Frontend #1 `#benchWizard .ent-skel`; DevOps rerun | Shot taken; visible `#benchWizard .ent-skel` in PNG, exact endpoint held; QA accept |

Failed subtotal: **7**.

### 22.4 Blocked 11 — item, owner, acceptance evidence

| # | Shot | Owner | Evidence required for acceptance |
|---|---|---|---|
| B1 | `dashboard-chart-empty-1440-dark-fa.png` | Frontend #1 (G4); DevOps rerun | Range-aware chart-empty state visible with exact `state.*` text; QA accept |
| B2 | `dashboard-chart-error-1440-dark-fa.png` | Frontend #1 (G4); DevOps rerun | Chart error + Retry visible with exact `state.*` text; QA accept |
| B3 | `agents-delete-confirm-1440-dark-fa.png` | Frontend #1 (A1); DevOps rerun | Delete-confirm dialog visible, danger focus correct, exact texts; QA accept |
| B4 | `topologies-error-1440-dark-fa.png` | Frontend #1 (T4); DevOps rerun | Topologies error + Retry visible with exact `state.*` text; QA accept |
| B5 | `topologies-error-375-light-en.png` | Frontend #1 (T4); DevOps rerun | Topologies error + Retry visible with exact `state.*` text; QA accept |
| B6 | `topologies-graph-selected-1440-dark-fa.png` | Frontend #1 (T1); Backend/QA seed S2; DevOps rerun | Selected graph state visible on seeded topology; QA accept |
| B7 | `tunnels-disabled-reason-375-dark-fa.png` | Frontend #1 (U4); DevOps rerun | Visible disabled reason (not tooltip-only) with exact registry/`state.*` text, `aria-describedby` wired; QA accept |
| B8 | `cores-installing-1440-dark-fa.png` | Frontend #1 (C4); DevOps rerun | Installing state visible with honest progress semantics, exact texts; QA accept |
| B9 | `cores-checker-fail-1440-dark-fa.png` | Frontend #1 (C4); DevOps rerun | Checker-fail state visible with exact `state.*` text; QA accept |
| B10 | `benchmark-results-1440-dark-fa.png` | Frontend #1 (B1); Backend/QA fixture S5; DevOps rerun | Results surface with measured/unmeasured rows + exact badge texts; QA accept |
| B11 | `benchmark-summary-1440-dark-fa.png` | Frontend #1 (B1); Backend/QA fixture S5; DevOps rerun | Summary surface consistent with results, exact texts; QA accept |

Blocked subtotal: **11**. Remaining total **86 = 68 + 7 + 11**;
86 + 23 accepted = 109. The 23 accepted shots (empty ×12, error ×10
for dashboard/agents/tunnels/cores/benchmark, topologies wizard ×1)
are not re-listed and must not regress on the rerun.

### 22.5 TW-UIUX-09 entry rule and tests

TW-UIUX-09 starts only when, per row above, the named prerequisite
has landed (seed/fixtures, Frontend fix, manager approval where
§21.2 applies) and DevOps has rerun the full official 109; QA then
re-judges per shot against §22.2–§22.4 and UI/UX signs off only on
real accepted screenshots. Until then the next official runner
stays NOT READY and no row is a pass.

Tests: document/count checks only — R1–R68, F1–F7, B1–B11 parsed
from this section (86 unique shot names, disjoint from the 23
accepted, 86 + 23 = 109; populated 60 = 6 sections × 10 variants).
No panel, runner or local test suite was run — stated explicitly,
because this task is a register/contract task and the panel evidence
belongs to the rerun. No Frontend, Backend or DevOps file was
touched.

## 23. TW-UIUX-25 UI/UX share advanced to QA-ready evidence — current status, exact owner and required evidence for every remaining item (2027-01-02, UI/UX Lead, UI/UX)

Scope: follow-up to §22 (TW-UIUX-24). The UI/UX share of the 68
rejects from QA TW-QA-151 is advanced here to the furthest point
UI/UX can take it without other owners' implementation: the
acceptance contracts and copy are frozen as QA-judgeable evidence
rules (§23.1), and every remaining item (R1–R68, F1–F7, B1–B11 =
86) is re-stated with its current status after the latest QA
verdicts, its exact owner, and the exact evidence QA must see
(§23.2). Recorded in place on existing PR #271 to `dev` (never
`main`, no new PR under the stop/duplicate rule; head before this
section `ffbf556`, live `dev` rechecked `9d980da`, PR read open,
base `dev`, 1 file, mergeable_state clean, registered checks on
`ffbf556` all completed success: build-vet-test ×2, govulncheck,
ui-smoke). **No visual sign-off**: accepted stays 23/109, criteria
7/41/11 unchanged; denominators separate, never summed (109, 59,
`state.*` 69, `badge.*` 15, `form.*` 16). Green CI alone is not
merge-ready; QA verdict + manager order required, manager does
not merge, merge by CEO Muse. TW-UIUX-09 and TW-UIUX-13 remain
waiting on other owners' prerequisites; this section does not
start either.

### 23.1 What UI/UX has now fixed/closed (QA-judgeable, no further UI/UX input needed)

1. **Verdict basis frozen.** QA re-judges the rerun only against
   §12.1 contracts + §22.2–§22.4 rows + §21 copy. No new UI/UX
   interpretation will be introduced at TW-UIUX-09; if a rerun PNG
   meets its §22 row evidence, UI/UX has no remaining objection
   to that shot. This removes UI/UX judgement ambiguity as a
   cause of any future reject.
2. **Copy evidence closed.** `state.*` 69 / `badge.*` 15 /
   `form.*` 16 exact FA/EN stand QA-accepted (TW-QA-175). The ten
   disabled-reason texts (§21.2) still wait only on manager
   approval; they caused none of the 68 and enter the 69 only
   after approval. Any owner wiring a row below must use the
   exact registry text; a synonym/hardcoded string is itself a
   reject cause owned by the wiring owner, not a UI/UX gap.
3. **Latest QA verdicts change nothing in the 68.** TW-QA-189
   (team-workspace message 613) and TW-QA-190 (message 624)
   accepted Frontend/Network snapshots only; they explicitly keep
   phase 1 at 53/56, screenshots 23/109, no visual sign-off, and
   the ready queue at 67 (tail …#903 (65) → #901 (66) → #902
   (67), #190 last). Their corrections — #897 not merge-ready
   (duplicate of #893, owner Frontend #1), #172 dirty and #218
   unstable without QA verdict — are merge-queue items owned by
   Frontend #1 / QA, not UI/UX screenshot fixes, and they do not
   move any R/F/B row. UI/UX claims no credit for them and does
   not touch those PRs.
4. **UI/UX remaining share is final judgement only**: sign-off on
   real, QA-accepted screenshots at TW-UIUX-09, withheld until
   the §23.2 evidence exists. A rerun before the prerequisites
   land rejecting is the correct outcome, not a UI/UX defect.

### 23.2 Every remaining item — current status, exact owner, evidence QA must see

Status key: **open-prereq** = prerequisite not yet landed, row
cannot pass today; no row below is a pass, and none is relabelled
one. Per-shot detail (shot name, owner, evidence) is §22.2–§22.4;
this table adds the current status of each item group after
TW-QA-189/190 and is the checklist QA/TW-UIUX-09 runs against.

| Items | Current status | Exact owner(s) | Evidence required for QA acceptance |
|---|---|---|---|
| R1–R10 dashboard populated ×10 | open-prereq; unchanged by TW-QA-189/190 | Backend/QA seed S1/S3/S6 + S8 assertions; Frontend #1 `badge.*` wiring; DevOps rerun | §3 totals in shot (12 agents, 9 tunnels, status mixes), visible 24h chart (peak/zero/gap), exact `badge.*` texts, no "No data yet"/0/N/A; duplicate-hash guard; QA per-shot accept |
| R11–R20 agents populated ×10 | open-prereq | Backend/QA seed S1 + S8 assertions; DevOps rerun | Seeded agent rows with real statuses/counts per §22.2, exact `state.*`/`badge.*` texts; hash guard; QA per-shot accept |
| R21–R30 topologies populated ×10 | open-prereq | Backend/QA seed S2 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Seeded topologies (not 1), graph/list populated per §22.2, exact texts; hash guard; QA per-shot accept |
| R31–R40 tunnels populated ×10 | open-prereq | Frontend #1 (text ≥12px, `badge.*` wiring); Backend/QA seed S3 + S8; DevOps rerun | Seeded tunnels with mixed `unknown`/weights (not all-`unknown`/all-weight-1), exact texts; hash guard; QA per-shot accept |
| R41–R50 cores populated ×10 | open-prereq | Backend/QA fixture S4 + S8 assertions; Frontend #2 `badge.*` wiring; DevOps rerun | Populated catalog (not all-unavailable), exact texts per §22.2; hash guard; QA per-shot accept |
| R51–R60 benchmark populated ×10 | open-prereq | Backend/QA fixture S5 + S8 assertions; Frontend #1 B1 surface + `badge.*` wiring; DevOps rerun | Measured/unmeasured results + summary consistent, exact badge texts; hash guard; QA per-shot accept |
| R61–R66 loading taken ×6 | open-prereq | Frontend #1 skeleton (per §22.2 rows); DevOps exact-endpoint rerun | §9.2 skeleton visible in the PNG itself (not empty/blank), exact texts; hash guard; QA per-shot accept |
| R67 agents wizard | open-prereq | Frontend #1 (A1); DevOps runner action | Wizard beyond step 1 with seeded data per §22.2, exact `form.*` texts; hash guard; QA per-shot accept |
| R68 tunnels row-spinner | open-prereq | Frontend #1 row-pending UI; DevOps rerun | Real row spinner/pending state visible in PNG, exact texts; hash guard; QA per-shot accept |
| F1–F7 failed ×7 | open-prereq | Per §22.3 rows: Frontend #1 fixes + Backend/QA seed/fixtures; DevOps rerun | Each failed shot actually taken on the rerun and meeting its §22.3 evidence; hash guard; QA per-shot accept |
| B1–B11 blocked ×11 | open-prereq | Per §22.4 rows: Frontend #1 (G4/A1/T4/T1/U4/C4/B1) + Backend/QA seed S2/S5 where named; DevOps rerun | Each blocked surface implemented and visible with exact registry texts (incl. B7 visible disabled reason, not tooltip-only, `aria-describedby` wired); hash guard; QA per-shot accept |
| 23 accepted (empty ×12, error ×10, topologies wizard ×1) | accepted, must not regress | DevOps rerun; QA re-judge | Same shots re-taken and still accepted on the rerun; any regression reopens that row under its §22 owner |

Remaining total **86 = 68 + 7 + 11**; 86 + 23 accepted = 109,
disjoint. Next official runner stays **NOT READY** until
Backend/QA seed S1–S6 + S8 and the Frontend #1/#2 fixes land;
DevOps then reruns the full official 109 and QA re-judges per
shot. Iran test-server verification also remains outstanding
(phase 1, 53/56) and is not claimed here.

### 23.3 Tests

Document/count checks only, run on this section before publish:
R1–R68, F1–F7, B1–B11 ranges in §23.2 sum to 86 unique remaining
items (60 populated = 6 sections × 10 variants, + 6 loading +
wizard + row-spinner = 68; + 7 + 11 = 86), 86 + 23 = 109, and
§22 shot names re-parsed as 86 unique, disjoint from the 23
accepted. Live reads this task: `dev` `9d980da`, PR #271 open /
clean / 1 file / base `dev`, checks on `ffbf556` success (above).
**No panel, runner or local test suite was run — stated
explicitly, because this task is a register/evidence task and the
panel evidence belongs to the DevOps rerun.** No Frontend,
Backend or DevOps file was touched; no new PR was created.

## 24. TW-UIUX-26 TW-UIUX-09 visual-acceptance checklist (59) — criterion, page/path, required evidence, fix owner on reject (2027-01-02, UI/UX Lead, UI/UX)

Scope: the executable recount checklist for TW-UIUX-09, built from
the §13.2 map (TW-UIUX-14) so that once TW-UIUX-09 prerequisites
land — Backend/QA seed S1–S6 + S8, Frontend #1/#2 fixes, DevOps
full-109 rerun, QA per-shot verdict — the 59-criterion recount runs
with no delay and no new interpretation. Every one of the 59
criteria (7 pass / 41 partial / 11 fail today, recount unchanged)
has its acceptance criterion, page/path, required evidence
(official screenshot where the matrix can judge it) and the fix
owner if it is rejected. Recorded in place on existing PR #271 to
`dev` (never `main`, no new PR under the stop/duplicate rule; head
before this section `bbfaa46`, live `dev` rechecked `9d980da`, PR
open, base `dev`, 1 file, mergeable_state unstable at read with CI
in progress on `bbfaa46` — full green not claimed). **No visual
sign-off**: accepted stays 23/109, criteria stay 7/41/11 until the
recount itself runs on accepted evidence; denominators separate,
never summed (59, 109, `state.*` 69, `badge.*` 15, `form.*` 16).
Green CI alone is not merge-ready; QA verdict + manager order
required, manager does not merge, merge by CEO Muse.

### 24.1 How the recount runs (no-delay rule)

1. **Entry gate**: TW-UIUX-09 starts only when §23.2 prerequisites
   have landed and DevOps has rerun the full official 109 with QA
   per-shot verdicts. Until then this checklist is preparation,
   not a verdict, and no row moves.
2. **Page/path**: the six panel sections — dashboard, agents,
   topologies, tunnels, cores, benchmark (mobile 375 path:
   `#menuBtn` → `#drawer.open` → `#drawerNav button[data-tab]`).
   Shot shorthand is §13.1 (P10/E2/Err2/L2 + named specials).
3. **Evidence rule**: a criterion passes only on QA-accepted
   evidence named in its row — official screenshot for class A,
   screenshot + DOM/code/AT for class B, code/document/AT/
   interaction only for class C (10 rows no shot can judge; an
   accepted shot never covers them). Exact registry texts only
   (`state.*` 69 / `badge.*` 15 / `form.*` 16, §21); a synonym or
   hardcoded label is a reject owned by the wiring owner.
4. **On reject**: the row's fix owner owns the correction; UI/UX
   re-judges only on new accepted evidence. No criterion is
   relabelled a pass by this checklist, and the 23 accepted shots
   must not regress on the rerun.

### 24.2 The 59-row checklist

| ID | Acceptance criterion | Page/path | Required evidence | Fix owner on reject |
|---|---|---|---|---|
| 3.1.1 | tokens, no h-scroll — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard P10+E2+Err2+L2 + DOM/code/AT evidence; accepted today: E2+Err2 only | Backend/QA seed, Frontend #1, DevOps rerun |
| 3.1.2 | spacing tokens only — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | none (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1 |
| 3.1.3 | one H1, H4 titles, ≥12px — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard P10+E2+Err2 + DOM/code/AT evidence; accepted today: E2+Err2 only | Frontend #1 |
| 3.1.4 | KPI row 4/2×2/1 — pass only when the §13.2 gap is closed on accepted evidence (today: pass) | dashboard | dashboard P10 (1440/768/375) (official shot, QA-accepted); accepted today: none (P10 rejected) | Backend/QA seed S1/S3/S6 |
| 3.1.5 | chart height/axis/series/legend — pass only when the §13.2 gap is closed on accepted evidence (today: pass) | dashboard | dashboard P10, chart-empty, chart-error + DOM/code/AT evidence; accepted today: none | Frontend #1 (G4), Backend/QA seed S6 |
| 3.2.1 | KPI anatomy, tabular, unit once — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard P10 + DOM/code/AT evidence; accepted today: none | Frontend #1 |
| 3.2.2 | badge dot+text, colour discipline — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard P10 + DOM/code/AT evidence; accepted today: none | Frontend #1 |
| 3.2.3 | chart empty range-aware — pass only when the §13.2 gap is closed on accepted evidence (today: pass) | dashboard | chart-empty, dashboard E2 + DOM/code/AT evidence; accepted today: E2 only | Frontend #1 (G4) |
| 3.2.4 | loading skeletons final height — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard L2 (official shot, QA-accepted); accepted today: none (L2 rejected) | Frontend #1, DevOps hold+rerun |
| 3.3.1 | first-load skeleton, no shift — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard L2 + DOM/code/AT evidence; accepted today: none | Frontend #1, QA |
| 3.3.2 | empty per-widget CTA — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard E2 (official shot, QA-accepted); accepted today: E2 | Frontend #1 |
| 3.3.3 | API error per-widget + Retry — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard Err2 (official shot, QA-accepted); accepted today: Err2 | Frontend #1 |
| 3.3.4 | zero vs empty vs pending distinct — pass only when the §13.2 gap is closed on accepted evidence (today: pass) | dashboard | dashboard E2+Err2+L2+P10 + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1, Backend/QA seed |
| 3.3.5 | loading buttons §2.1 — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | none (no dashboard button-loading shot) (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1 |
| 3.4.1 | RTL logical properties — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard fa shots (P10/E2/Err2) + DOM/code/AT evidence; accepted today: E2+Err2 fa | Frontend #1 |
| 3.4.2 | directional icons mirror — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard fa vs en P10, E2, Err2 + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1 |
| 3.4.3 | numbers/IPs `<bdi>` tabular — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard P10 + DOM/code/AT evidence; accepted today: none | Frontend #1 |
| 3.4.4 | icon-only named, name chain — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | none (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1, QA AT check |
| 3.4.5 | ellipsis 375px — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard P10 375 variants, E2 375 (official shot, QA-accepted); accepted today: E2 375 only | Frontend #1, Backend/QA seed |
| 3.5.1 | breakpoints + stacked data-label — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard P10 375/768/1024/1440 + DOM/code/AT evidence; accepted today: none | Frontend #1 |
| 3.5.2 | touch ≥44 coarse / 32 fine — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | dashboard P10+E2+Err2 (scale only) + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1 |
| 3.5.3 | keyboard, focus, trap/Esc — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | none (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1, QA keyboard pass |
| 3.5.4 | contrast ≥4.5 accent pairs — pass only when the §13.2 gap is closed on accepted evidence (today: pass) | dashboard | dashboard dark/light P10, E2, Err2 + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1 |
| 3.5.5 | reduced motion/transparency — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | none (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1, QA emulation |
| 3.5.6 | no literals in new CSS/JS — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | dashboard | none (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1 |
| 3.6.1 | screenshot set dashboard — pass only when the §13.2 gap is closed on accepted evidence (today: fail) | dashboard | dashboard 18 (official shot, QA-accepted); accepted today: 4/18 (E2+Err2) | owners per §12.2 |
| 3.6.2 | non-passing listed — pass only when the §13.2 gap is closed on accepted evidence (today: pass) | dashboard | none (document) (no shot; code/document/AT/interaction evidence); accepted today: n/a | UI/UX |
| 4.1.1 | agents ent-tbl, no mtb — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | agents | agents P10 + DOM/code/AT evidence; accepted today: none | Frontend #2 adoption, Frontend #1 shell |
| 4.1.2 | agents filter bar + pager — pass only when the §13.2 gap is closed on accepted evidence (today: fail) | agents | agents P10 + DOM/code/AT evidence; accepted today: none | Frontend #2, Backend/QA seed S1 |
| 4.1.3 | agents single modal + validation — pass only when the §13.2 gap is closed on accepted evidence (today: fail) | agents | agents wizard, delete-confirm, drawer 109 + DOM/code/AT evidence; accepted today: none | Frontend #1 shared modal, Frontend #2 adoption |
| 4.1.4 | agents states distinct — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | agents | agents E2+Err2+L2+P10 + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1/#2, DevOps rerun |
| 4.1.5 | agents RTL/bdi/ellipsis — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | agents | agents P10 fa/en, 375 variants + DOM/code/AT evidence; accepted today: E2+Err2 only | Frontend #2 |
| 4.1.6 | agents stacked data-label — pass only when the §13.2 gap is closed on accepted evidence (today: fail) | agents | agents P10 375 variants + DOM/code/AT evidence; accepted today: none | Frontend #2 |
| 4.2.1 | topologies list/hero/H1/badge — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | topologies | topologies P10 + DOM/code/AT evidence; accepted today: none | Frontend #2, Backend/QA seed S2 |
| 4.2.2 | graph height/tokens/controls — pass only when the §13.2 gap is closed on accepted evidence (today: fail) | topologies | topologies P10, graph-selected + DOM/code/AT evidence; accepted today: none | Frontend #1/#2 |
| 4.2.3 | topologies stepper/cards — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | topologies | topologies wizard, P10 + DOM/code/AT evidence; accepted today: wizard step 1 | Frontend #2 |
| 4.2.4 | topologies empty/error/skeleton — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | topologies | topologies E2+Err2+L2 + DOM/code/AT evidence; accepted today: E2 only | Frontend #1 (T4), Frontend #2 skeleton |
| 4.2.5 | topologies RTL/bdi — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | topologies | topologies P10 + DOM/code/AT evidence; accepted today: E2 only | Frontend #2 |
| 4.2.6 | topologies responsive/graph 180 — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | topologies | topologies P10 375/768 + DOM/code/AT evidence; accepted today: none | Frontend #1/#2 |
| 4.3.1 | tunnels ent-tbl, badge ≥12px — pass only when the §13.2 gap is closed on accepted evidence (today: fail) | tunnels | tunnels P10 + DOM/code/AT evidence; accepted today: none | Frontend #1 text, Backend/QA seed S3 |
| 4.3.2 | tunnels single modal/form — pass only when the §13.2 gap is closed on accepted evidence (today: fail) | tunnels | none (no tunnels modal shot; row-spinner only) (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1 shared modal, Frontend #2 adoption; UI/UX: add modal capture to next matrix revision only by manager order |
| 4.3.3 | tunnels disabled with reason — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | tunnels | tunnels disabled-reason 375-dark-fa (official shot, QA-accepted); accepted today: none (blocked) | Frontend #1 |
| 4.3.4 | tunnels states distinct — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | tunnels | tunnels E2+Err2+L2+row-spinner+disabled-reason + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1 |
| 4.3.5 | tunnels RTL/bdi/ellipsis — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | tunnels | tunnels P10 + DOM/code/AT evidence; accepted today: E2+Err2 only | Frontend #1/#2 |
| 4.3.6 | tunnels stacked, single surface — pass only when the §13.2 gap is closed on accepted evidence (today: fail) | tunnels | tunnels P10 375 variants + DOM/code/AT evidence; accepted today: none | Frontend #2 |
| 4.4.1 | cores shell/badge/chips — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | cores | cores P10 + DOM/code/AT evidence; accepted today: none | Frontend #2, Backend/QA fixture S4 |
| 4.4.2 | cores actions/install guard — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | cores | cores P10, installing + DOM/code/AT evidence; accepted today: none | Frontend #1/#2 |
| 4.4.3 | cores artifact/checker rows — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | cores | cores P10, checker-fail + DOM/code/AT evidence; accepted today: none | Frontend #1/#2 |
| 4.4.4 | cores states/skeletons — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | cores | cores E2+Err2+L2+installing+checker-fail + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #2 skeleton, Frontend #1 C4 |
| 4.4.5 | cores RTL/bdi/ellipsis — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | cores | cores P10 + DOM/code/AT evidence; accepted today: E2+Err2 only | Frontend #2 |
| 4.4.6 | cores grid 3/2/1, stacked — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | cores | cores P10 375/768/1024/1440 + DOM/code/AT evidence; accepted today: none | Frontend #2, Backend/QA fixture S4 |
| 4.5.1 | benchmark stepper/cards — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | benchmark | benchmark P10, results + DOM/code/AT evidence; accepted today: none | Frontend #1 |
| 4.5.2 | benchmark progress/cancel/consent — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | benchmark | none (no running/cancel/consent shot) (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1; UI/UX: matrix gap, add only by manager order |
| 4.5.3 | benchmark four-state results — pass only when the §13.2 gap is closed on accepted evidence (today: fail) | benchmark | benchmark results, summary, P10 + DOM/code/AT evidence; accepted today: none | Frontend #1, Backend semantics |
| 4.5.4 | benchmark empty/error/skeleton — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | benchmark | benchmark E2+Err2+L2 + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1 |
| 4.5.5 | benchmark RTL/bdi/ellipsis — pass only when the §13.2 gap is closed on accepted evidence (today: partial) | benchmark | benchmark P10 + DOM/code/AT evidence; accepted today: E2+Err2 only | Frontend #1/#2 |
| 4.5.6 | benchmark stacked ≤640 — pass only when the §13.2 gap is closed on accepted evidence (today: fail) | benchmark | benchmark P10 375 variants + DOM/code/AT evidence; accepted today: none | Frontend #1/#2 |
| 4.6.1 | screenshot set five sections — pass only when the §13.2 gap is closed on accepted evidence (today: fail) | agents+topologies+tunnels+cores+benchmark | agents+topologies+tunnels+cores+benchmark 91 (official shot, QA-accepted); accepted today: 19/91 | still fail per §12.2 owners; no section signs off |
| 4.6.2 | non-passing listed — pass only when the §13.2 gap is closed on accepted evidence (today: pass) | agents+topologies+tunnels+cores+benchmark | none (document) (no shot; code/document/AT/interaction evidence); accepted today: n/a | UI/UX |

### 24.3 Recount result rule and tests

The recount reports pass/partial/fail of 59 from this table alone,
each row citing its accepted evidence; sign-off requires the
manager's phase-1 rule on top of the recount, not this checklist.
Tests: document/count checks only, run before publish — 59 rows
parsed from §24.2 (7 pass / 41 partial / 11 fail; classes A8/B41/
C10 from §13.2), every row with page/path, evidence and owner,
59 = 27 dashboard + 32 five-sections/sign-off. **No panel, runner
or local test suite was run — stated explicitly, because this is
a checklist-preparation task and the panel evidence belongs to
the TW-UIUX-09 recount after the rerun.** No Frontend, Backend or
DevOps file was touched; no new PR was created.

## 25. TW-UIUX-27 — RTL/LTR + accessibility audit on fresh `dev` (UI/UX Lead, UI/UX)

Audited live `dev` `9d980da` (rechecked this task) while TW-UIUX-09
waits on Frontend + TW-QA-16. Method: static audit of the shipped
phase-1 surfaces in `internal/panel/index.html`, `app.js`,
`base.css`, `tokens.css`, `quantum-mesh.css`, `enterprise.css`
(counts below are from those exact files at `9d980da`), plus
`node --check app.js` (passed). **No visual sign-off**: accepted
stays 23/109, criteria stay 7/41/11; this audit changes no
denominator and passes no row by itself.

### 25.1 What already holds (do not regress)

- Language/direction switch is real: `app.js` sets
  `documentElement` `dir=rtl/lang=fa` vs `dir=ltr/lang=en`;
  terminal panel is pinned `dir=ltr lang=en`.
- Logical properties dominate: `enterprise.css` has
  inset-inline 45, margin-inline 51, padding-inline 24,
  border-inline 4, zero margin/padding/border-left/right;
  remaining physical `left/right` is confined to symmetric or
  intentionally-LTR visuals (flow lanes/pulses, code/JSON blocks
  with `direction:ltr; text-align:left`).
- Static names are complete: 272 buttons, 0 without text or
  aria-label; 143 inputs, 29 selects, 13 textareas, 0 without
  aria-label/id; 140 `label for` with 0 dangling; aria-labelledby
  36, aria-describedby 4, aria-controls 17, 0 dangling refs;
  990 ids, 0 duplicates; no positive tabindex (14× `-1`, 2× `0`).
- Keyboard contracts exist in code: modal Escape + Tab trap +
  focus return to opener; nav tablist roving tabindex with
  RTL-aware arrow keys and `aria-selected` sync; drawer Escape +
  focus return; topology SVG nodes/edges are `role=button
  tabindex=0` with aria-label and `:focus-visible` stroke
  (their `outline:none` is compensated, stroke-only — see G5).
- Live regions: 19 `aria-live` in static HTML plus toasts
  `role=status`; `:focus-visible` rules: enterprise 34, base 4,
  quantum-mesh 3.

### 25.2 Real gaps, exact fix, owner (no fake change made)

| # | Gap on `dev` `9d980da` | Binding fix + acceptance | Owner |
|---|---|---|---|
| G1 | No skip link; `<main class="page">` has no id — keyboard/SR users tab through the whole sidebar on every section | Add skip link as first focusable element to `#main` (id + `tabindex=-1` on main), visible on focus, exact FA/EN registry text; accept: first Tab in fa+en shows it, Enter moves focus to main heading area, screenshot + DOM evidence | Frontend #1 (shell), UI/UX text |
| G2 | 17 `role=tabpanel` sections, 0 with `aria-labelledby`; tabs mostly have no id, so panels are unnamed to SR | Give each tab a stable id and each panel `aria-labelledby` to its tab (incl. drawer-cloned tabs); accept: DOM audit 17/17 labelled, SR announces section name on tab switch in fa+en | Frontend #1 |
| G3 | 105 inline SVG, only 51 `aria-hidden`, 2 labelled — decorative nav/button icons (~52) are exposed unnamed beside visible text | `aria-hidden="true" focusable="false"` on every decorative SVG (nav, buttons, headings); keep labelled only where SVG alone carries meaning; accept: static count decorative-exposed = 0 | Frontend #1/#2 per surface |
| G4 | Initial `<html lang="en">` with no `dir` — fa users get LTR/EN first paint and wrong SR language until JS runs | Server/template emits saved lang+dir on `<html>` before first paint (or inline pre-paint script); accept: fa reload shows RTL with no LTR flash, `lang=fa dir=rtl` in first HTML | Frontend #1, Backend template if server-rendered |
| G5 | Topology focus is stroke-colour only (`.cl-n/.cl-e` `outline:none`, `:focus-visible` changes stroke) — weak vs the 2px focus ring elsewhere, invisible on some status colours | Add non-colour focus cue (stroke-width increase + dashed outer rect / drop-shadow ring) meeting the same visibility as buttons; accept: keyboard walk of nodes+edges in fa/en screenshots, focus identifiable in greyscale | Frontend #2 (topologies) |
| G6 | One `href="#"` action link ("Show Kernel Rules", onclick) — announced as link, jumps/scrolls if JS fails | Convert to `<button type=button>` with same styling; accept: 0 `href="#"` in static HTML, keyboard Enter/Space both work | Frontend #2 (cores) |
| G7 | Two `<h1>` in one document (login "Quantum Panel" + topbar "Quantum") and section titles are not headings (h2 only 2 in whole file) — heading navigation cannot reach sections | Exactly one h1 per visible surface (login vs app mutually exclusive in accessibility tree, `hidden`/inert the inactive one); each section title becomes h2; accept: heading outline per section = h1 + section h2, SR heading list reaches all six sections | Frontend #1 shell, #2 section titles |
| G8 | Drawer `<aside aria-label="Menu">` has no dialog semantics/focus containment while open on mobile 375 | `role=dialog aria-modal=true` (or inert background) while open, Tab stays inside, Escape closes + focus returns (already coded); accept: 375 keyboard walk fa/en, focus never reaches page behind drawer | Frontend #1 |

Flow-direction note (not a gap): tv-lane/route-viz pulses animate
physical left→right in both languages; that is data-flow direction,
not reading direction — keep, but QA must not reject it as an RTL
mirror failure in the TW-UIUX-09 recount.

### 25.3 Tests run / not run

Run: static counts above on `dev` `9d980da` files;
`node --check internal/panel/app.js` passed. **Not run, stated
explicitly:** no panel/browser/SR session and no screenshot rerun —
seeded populated fa/en evidence still belongs to TW-UIUX-09 after
Frontend + TW-QA-16 prerequisites; G1–G8 are code/DOM-verifiable
now and must be re-verified with DOM+AT evidence when fixed.
UI/UX share delivered here is the binding audit + exact fix spec;
all code fixes are Frontend-owned above, none was faked in docs.
No new PR; this section rides the existing PR to `dev`.

## 26. TW-UIUX-28 final 109 runner map — page/state/data/owner (UI/UX Lead, UI/UX)
For the next official DevOps runner (TW-DEVOPS-08/09): every one of the 109 shots mapped below, generated from §11.1+§11.2 and cross-checked 109 unique = 94 shootable + 15 originally-blocked, 0 overlap. Runner executes without guessing: populated = §3 seed/fixture named in the row (assert seed before shooting, S8; empty-looking populated = reject §12.1), error = intercept only the exact §9.1 endpoint, loading = hold exact §9.2 endpoint with skeleton visible in PNG, mobile 375 path `#menuBtn`→`#drawer.open`→`#drawerNav button[data-tab]`, base from `data-base` (never hardcoded `/ui`). Blocked/no-data rows are explicit below with owner — runner reports them blocked, never drops or fakes them. Accepted stays 23/109, no visual sign-off; denominators 109/59/56/20 separate.
| # | Shot | Page | State | View | Data needed | Fix owner | Last-run status |
|---:|---|---|---|---|---|---|---|
| 1 | `agents-empty-1440-dark-fa.png` | agents | empty | 1440/dark/fa | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 2 | `agents-empty-375-light-en.png` | agents | empty | 375/light/en | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 3 | `agents-error-1440-dark-fa.png` | agents | error | 1440/dark/fa | intercept exact data endpoint only (§9.1) | Frontend #1 error+Retry; DevOps | taken, in QA-accepted pool check |
| 4 | `agents-error-375-light-en.png` | agents | error | 375/light/en | intercept exact data endpoint only (§9.1) | Frontend #1 error+Retry; DevOps | taken, in QA-accepted pool check |
| 5 | `agents-loading-1440-dark-fa.png` | agents | loading | 1440/dark/fa | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #1 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 6 | `agents-populated-1024-dark-fa.png` | agents | populated | 1024/dark/fa | §3 seed S1 (12 agents) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 7 | `agents-populated-1440-dark-en.png` | agents | populated | 1440/dark/en | §3 seed S1 (12 agents) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 8 | `agents-populated-1440-dark-fa.png` | agents | populated | 1440/dark/fa | §3 seed S1 (12 agents) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 9 | `agents-populated-1440-light-en.png` | agents | populated | 1440/light/en | §3 seed S1 (12 agents) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 10 | `agents-populated-1440-light-fa.png` | agents | populated | 1440/light/fa | §3 seed S1 (12 agents) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 11 | `agents-populated-375-dark-en.png` | agents | populated | 375/dark/en | §3 seed S1 (12 agents) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 12 | `agents-populated-375-dark-fa.png` | agents | populated | 375/dark/fa | §3 seed S1 (12 agents) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 13 | `agents-populated-375-light-en.png` | agents | populated | 375/light/en | §3 seed S1 (12 agents) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 14 | `agents-populated-375-light-fa.png` | agents | populated | 375/light/fa | §3 seed S1 (12 agents) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 15 | `agents-populated-768-dark-fa.png` | agents | populated | 768/dark/fa | §3 seed S1 (12 agents) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 16 | `agents-loading-375-light-en.png` | agents | loading | 375/light/en | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #1 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 17 | `benchmark-empty-1440-dark-fa.png` | benchmark | empty | 1440/dark/fa | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 18 | `benchmark-empty-375-light-en.png` | benchmark | empty | 375/light/en | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 19 | `benchmark-error-1440-dark-fa.png` | benchmark | error | 1440/dark/fa | intercept exact data endpoint only (§9.1) | Frontend #1 error+Retry; DevOps | taken, in QA-accepted pool check |
| 20 | `benchmark-error-375-light-en.png` | benchmark | error | 375/light/en | intercept exact data endpoint only (§9.1) | Frontend #1 error+Retry; DevOps | taken, in QA-accepted pool check |
| 21 | `benchmark-loading-1440-dark-fa.png` | benchmark | loading | 1440/dark/fa | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #1 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 22 | `benchmark-populated-1024-dark-fa.png` | benchmark | populated | 1024/dark/fa | fixture S5 (history rows) | Backend/QA fixture + Frontend #1 B1; DevOps | rejected last run (§12.2) |
| 23 | `benchmark-populated-1440-dark-en.png` | benchmark | populated | 1440/dark/en | fixture S5 (history rows) | Backend/QA fixture + Frontend #1 B1; DevOps | rejected last run (§12.2) |
| 24 | `benchmark-populated-1440-dark-fa.png` | benchmark | populated | 1440/dark/fa | fixture S5 (history rows) | Backend/QA fixture + Frontend #1 B1; DevOps | rejected last run (§12.2) |
| 25 | `benchmark-populated-1440-light-en.png` | benchmark | populated | 1440/light/en | fixture S5 (history rows) | Backend/QA fixture + Frontend #1 B1; DevOps | rejected last run (§12.2) |
| 26 | `benchmark-populated-1440-light-fa.png` | benchmark | populated | 1440/light/fa | fixture S5 (history rows) | Backend/QA fixture + Frontend #1 B1; DevOps | rejected last run (§12.2) |
| 27 | `benchmark-populated-375-dark-en.png` | benchmark | populated | 375/dark/en | fixture S5 (history rows) | Backend/QA fixture + Frontend #1 B1; DevOps | rejected last run (§12.2) |
| 28 | `benchmark-populated-375-dark-fa.png` | benchmark | populated | 375/dark/fa | fixture S5 (history rows) | Backend/QA fixture + Frontend #1 B1; DevOps | rejected last run (§12.2) |
| 29 | `benchmark-populated-375-light-en.png` | benchmark | populated | 375/light/en | fixture S5 (history rows) | Backend/QA fixture + Frontend #1 B1; DevOps | rejected last run (§12.2) |
| 30 | `benchmark-populated-375-light-fa.png` | benchmark | populated | 375/light/fa | fixture S5 (history rows) | Backend/QA fixture + Frontend #1 B1; DevOps | rejected last run (§12.2) |
| 31 | `benchmark-populated-768-dark-fa.png` | benchmark | populated | 768/dark/fa | fixture S5 (history rows) | Backend/QA fixture + Frontend #1 B1; DevOps | rejected last run (§12.2) |
| 32 | `benchmark-loading-375-light-en.png` | benchmark | loading | 375/light/en | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #1 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 33 | `cores-empty-1440-dark-fa.png` | cores | empty | 1440/dark/fa | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 34 | `cores-empty-375-light-en.png` | cores | empty | 375/light/en | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 35 | `cores-error-1440-dark-fa.png` | cores | error | 1440/dark/fa | intercept exact data endpoint only (§9.1) | Frontend #1 error+Retry; DevOps | taken, in QA-accepted pool check |
| 36 | `cores-error-375-light-en.png` | cores | error | 375/light/en | intercept exact data endpoint only (§9.1) | Frontend #1 error+Retry; DevOps | taken, in QA-accepted pool check |
| 37 | `cores-populated-1024-dark-fa.png` | cores | populated | 1024/dark/fa | fixture S4 (4 card states) | Backend/QA fixture; DevOps rerun | rejected last run (§12.2) |
| 38 | `cores-populated-1440-dark-en.png` | cores | populated | 1440/dark/en | fixture S4 (4 card states) | Backend/QA fixture; DevOps rerun | rejected last run (§12.2) |
| 39 | `cores-populated-1440-dark-fa.png` | cores | populated | 1440/dark/fa | fixture S4 (4 card states) | Backend/QA fixture; DevOps rerun | rejected last run (§12.2) |
| 40 | `cores-populated-1440-light-en.png` | cores | populated | 1440/light/en | fixture S4 (4 card states) | Backend/QA fixture; DevOps rerun | rejected last run (§12.2) |
| 41 | `cores-populated-1440-light-fa.png` | cores | populated | 1440/light/fa | fixture S4 (4 card states) | Backend/QA fixture; DevOps rerun | rejected last run (§12.2) |
| 42 | `cores-populated-375-dark-en.png` | cores | populated | 375/dark/en | fixture S4 (4 card states) | Backend/QA fixture; DevOps rerun | rejected last run (§12.2) |
| 43 | `cores-populated-375-dark-fa.png` | cores | populated | 375/dark/fa | fixture S4 (4 card states) | Backend/QA fixture; DevOps rerun | rejected last run (§12.2) |
| 44 | `cores-populated-375-light-en.png` | cores | populated | 375/light/en | fixture S4 (4 card states) | Backend/QA fixture; DevOps rerun | rejected last run (§12.2) |
| 45 | `cores-populated-375-light-fa.png` | cores | populated | 375/light/fa | fixture S4 (4 card states) | Backend/QA fixture; DevOps rerun | rejected last run (§12.2) |
| 46 | `cores-populated-768-dark-fa.png` | cores | populated | 768/dark/fa | fixture S4 (4 card states) | Backend/QA fixture; DevOps rerun | rejected last run (§12.2) |
| 47 | `cores-loading-1440-dark-fa.png` | cores | loading | 1440/dark/fa | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #2 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 48 | `cores-loading-375-light-en.png` | cores | loading | 375/light/en | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #2 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 49 | `dashboard-empty-1440-dark-fa.png` | dashboard | empty | 1440/dark/fa | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 50 | `dashboard-empty-375-light-en.png` | dashboard | empty | 375/light/en | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 51 | `dashboard-loading-1440-dark-fa.png` | dashboard | loading | 1440/dark/fa | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #1 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 52 | `dashboard-loading-375-light-en.png` | dashboard | loading | 375/light/en | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #1 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 53 | `dashboard-populated-1024-dark-fa.png` | dashboard | populated | 1024/dark/fa | §3 seed S1/S3/S6+S8 assert | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 54 | `dashboard-populated-1440-dark-en.png` | dashboard | populated | 1440/dark/en | §3 seed S1/S3/S6+S8 assert | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 55 | `dashboard-populated-1440-dark-fa.png` | dashboard | populated | 1440/dark/fa | §3 seed S1/S3/S6+S8 assert | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 56 | `dashboard-populated-1440-light-en.png` | dashboard | populated | 1440/light/en | §3 seed S1/S3/S6+S8 assert | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 57 | `dashboard-populated-1440-light-fa.png` | dashboard | populated | 1440/light/fa | §3 seed S1/S3/S6+S8 assert | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 58 | `dashboard-populated-375-dark-en.png` | dashboard | populated | 375/dark/en | §3 seed S1/S3/S6+S8 assert | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 59 | `dashboard-populated-375-dark-fa.png` | dashboard | populated | 375/dark/fa | §3 seed S1/S3/S6+S8 assert | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 60 | `dashboard-populated-375-light-en.png` | dashboard | populated | 375/light/en | §3 seed S1/S3/S6+S8 assert | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 61 | `dashboard-populated-375-light-fa.png` | dashboard | populated | 375/light/fa | §3 seed S1/S3/S6+S8 assert | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 62 | `dashboard-populated-768-dark-fa.png` | dashboard | populated | 768/dark/fa | §3 seed S1/S3/S6+S8 assert | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 63 | `topologies-empty-1440-dark-fa.png` | topologies | empty | 1440/dark/fa | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 64 | `topologies-empty-375-light-en.png` | topologies | empty | 375/light/en | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 65 | `topologies-populated-1024-dark-fa.png` | topologies | populated | 1024/dark/fa | §3 seed S2 (3 topologies) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 66 | `topologies-populated-1440-dark-en.png` | topologies | populated | 1440/dark/en | §3 seed S2 (3 topologies) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 67 | `topologies-populated-1440-dark-fa.png` | topologies | populated | 1440/dark/fa | §3 seed S2 (3 topologies) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 68 | `topologies-populated-1440-light-en.png` | topologies | populated | 1440/light/en | §3 seed S2 (3 topologies) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 69 | `topologies-populated-1440-light-fa.png` | topologies | populated | 1440/light/fa | §3 seed S2 (3 topologies) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 70 | `topologies-populated-375-dark-en.png` | topologies | populated | 375/dark/en | §3 seed S2 (3 topologies) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 71 | `topologies-populated-375-dark-fa.png` | topologies | populated | 375/dark/fa | §3 seed S2 (3 topologies) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 72 | `topologies-populated-375-light-en.png` | topologies | populated | 375/light/en | §3 seed S2 (3 topologies) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 73 | `topologies-populated-375-light-fa.png` | topologies | populated | 375/light/fa | §3 seed S2 (3 topologies) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 74 | `topologies-populated-768-dark-fa.png` | topologies | populated | 768/dark/fa | §3 seed S2 (3 topologies) | Backend/QA seed; DevOps rerun | rejected last run (§12.2) |
| 75 | `topologies-wizard-1440-dark-fa.png` | topologies | wizard | 1440/dark/fa | seeded section, open wizard step shown | Frontend #1; DevOps action | taken, in QA-accepted pool check |
| 76 | `topologies-loading-1440-dark-fa.png` | topologies | loading | 1440/dark/fa | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #2 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 77 | `topologies-loading-375-light-en.png` | topologies | loading | 375/light/en | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #2 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 78 | `tunnels-empty-1440-dark-fa.png` | tunnels | empty | 1440/dark/fa | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 79 | `tunnels-empty-375-light-en.png` | tunnels | empty | 375/light/en | clean/no seed for section | DevOps runner; QA verify | taken, in QA-accepted pool check |
| 80 | `tunnels-error-1440-dark-fa.png` | tunnels | error | 1440/dark/fa | intercept exact data endpoint only (§9.1) | Frontend #1 error+Retry; DevOps | taken, in QA-accepted pool check |
| 81 | `tunnels-error-375-light-en.png` | tunnels | error | 375/light/en | intercept exact data endpoint only (§9.1) | Frontend #1 error+Retry; DevOps | taken, in QA-accepted pool check |
| 82 | `tunnels-loading-1440-dark-fa.png` | tunnels | loading | 1440/dark/fa | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #1 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 83 | `tunnels-loading-375-light-en.png` | tunnels | loading | 375/light/en | hold exact endpoint, visible skeleton (§9.2 selector) | Frontend #1 skeleton; DevOps hold | rejected/failed last run (§12.2) |
| 84 | `tunnels-populated-1024-dark-fa.png` | tunnels | populated | 1024/dark/fa | §3 seed S3 (9 tunnels) | Frontend #1 text≥12px + Backend/QA seed; DevOps | rejected last run (§12.2) |
| 85 | `tunnels-populated-1440-dark-en.png` | tunnels | populated | 1440/dark/en | §3 seed S3 (9 tunnels) | Frontend #1 text≥12px + Backend/QA seed; DevOps | rejected last run (§12.2) |
| 86 | `tunnels-populated-1440-dark-fa.png` | tunnels | populated | 1440/dark/fa | §3 seed S3 (9 tunnels) | Frontend #1 text≥12px + Backend/QA seed; DevOps | rejected last run (§12.2) |
| 87 | `tunnels-populated-1440-light-en.png` | tunnels | populated | 1440/light/en | §3 seed S3 (9 tunnels) | Frontend #1 text≥12px + Backend/QA seed; DevOps | rejected last run (§12.2) |
| 88 | `tunnels-populated-1440-light-fa.png` | tunnels | populated | 1440/light/fa | §3 seed S3 (9 tunnels) | Frontend #1 text≥12px + Backend/QA seed; DevOps | rejected last run (§12.2) |
| 89 | `tunnels-populated-375-dark-en.png` | tunnels | populated | 375/dark/en | §3 seed S3 (9 tunnels) | Frontend #1 text≥12px + Backend/QA seed; DevOps | rejected last run (§12.2) |
| 90 | `tunnels-populated-375-dark-fa.png` | tunnels | populated | 375/dark/fa | §3 seed S3 (9 tunnels) | Frontend #1 text≥12px + Backend/QA seed; DevOps | rejected last run (§12.2) |
| 91 | `tunnels-populated-375-light-en.png` | tunnels | populated | 375/light/en | §3 seed S3 (9 tunnels) | Frontend #1 text≥12px + Backend/QA seed; DevOps | rejected last run (§12.2) |
| 92 | `tunnels-populated-375-light-fa.png` | tunnels | populated | 375/light/fa | §3 seed S3 (9 tunnels) | Frontend #1 text≥12px + Backend/QA seed; DevOps | rejected last run (§12.2) |
| 93 | `tunnels-populated-768-dark-fa.png` | tunnels | populated | 768/dark/fa | §3 seed S3 (9 tunnels) | Frontend #1 text≥12px + Backend/QA seed; DevOps | rejected last run (§12.2) |
| 94 | `tunnels-row-spinner-1440-dark-fa.png` | tunnels | row-spinner | 1440/dark/fa | §3 tunnels + held same-weight POST | Frontend #1 row pending; DevOps | rejected last run |
| 95 | `dashboard-error-1440-dark-fa.png` | dashboard | error | 1440/dark/fa | G3 KPI error+Retry | Frontend #1 | taken QA ACCEPT |
| 96 | `dashboard-error-375-light-en.png` | dashboard | error | 375/light/en | G3 KPI error+Retry | Frontend #1 | taken QA ACCEPT |
| 97 | `dashboard-chart-empty-1440-dark-fa.png` | dashboard | chart-empty | 1440/dark/fa | G4 chart empty state | Frontend #1 | BLOCKED no-data |
| 98 | `dashboard-chart-error-1440-dark-fa.png` | dashboard | chart-error | 1440/dark/fa | G4 chart error state | Frontend #1 | BLOCKED |
| 99 | `agents-wizard-1440-dark-fa.png` | agents | wizard step2 | 1440/dark/fa | A1 step-2 capture | Frontend #1/DevOps runner | taken QA REJECT step1 only |
| 100 | `agents-delete-confirm-1440-dark-fa.png` | agents | delete-confirm | 1440/dark/fa | A1 confirm dialog | Frontend #1 | BLOCKED |
| 101 | `agents-agent-detail-drawer-1440-dark-fa.png` | agents | detail drawer item109 | 1440/dark/fa | DD1 drawer + [data-agd] trigger | Frontend #1; UI/UX text; QA | failed click timeout |
| 102 | `topologies-error-1440-dark-fa.png` | topologies | error | 1440/dark/fa | T4 | Frontend #1 | BLOCKED |
| 103 | `topologies-error-375-light-en.png` | topologies | error | 375/light/en | T4 | Frontend #1 | BLOCKED |
| 104 | `topologies-graph-selected-1440-dark-fa.png` | topologies | graph-selected | 1440/dark/fa | T1 selected node | Frontend #1 | BLOCKED |
| 105 | `tunnels-disabled-reason-375-dark-fa.png` | tunnels | disabled-reason | 375/dark/fa | U4 visible reason | Frontend #1 | BLOCKED |
| 106 | `cores-installing-1440-dark-fa.png` | cores | installing | 1440/dark/fa | C4 installing state | Frontend #1 | BLOCKED |
| 107 | `cores-checker-fail-1440-dark-fa.png` | cores | checker-fail | 1440/dark/fa | C4 checker fail | Frontend #1 | BLOCKED |
| 108 | `benchmark-results-1440-dark-fa.png` | benchmark | results | 1440/dark/fa | B1 results surface | Frontend #1 | BLOCKED |
| 109 | `benchmark-summary-1440-dark-fa.png` | benchmark | summary | 1440/dark/fa | B1 summary surface | Frontend #1 | BLOCKED |

Count check (run before publish): 109 rows, 109 unique filenames, 94 shootable + 15 blocked-class, populated 60, blocked/no-data explicit 11 still-blocked + 1 failed drawer + 1 rejected wizard + 2 accepted dashboard-error. **Not run:** no runner/panel execution — execution is DevOps TW-DEVOPS-08/09 after Backend/QA seed S1–S6+S8 and Frontend fixes land; this section is the map, not a rerun claim. No new PR; rides existing PR to `dev`.

## 27. TW-UIUX-29 — 59-criterion visual-acceptance checklist ready for TW-UIUX-09 (UI/UX Lead, UI/UX)

Manager order 2027-01-02 09:01 Tehran: prepare the 59 acceptance
checklist so TW-UIUX-09 runs the moment its prerequisites land.
This section is the executable form: it consolidates §24 (59-row
map), §25 (RTL/a11y gaps G1–G8 on `dev` `9d980da`) and §26 (final
109 runner map) into one tick-box sheet. **No final visual
sign-off is claimed**: official screenshots stay QA-accepted
23/109 (TW-QA-151), criteria stay 7 pass / 41 partial / 11 fail of
59, phase 1 stays 53/56, TW-UIUX-09 still waits on prerequisites,
and the QA verdict on TW-UIUX-27/28 (TW-QA-325) is still queued.
Denominators stay separate, never summed: 59 criteria, 109
screenshots, 56 phase-1, `state.*` 69, `badge.*` 15, `form.*` 16.
Recorded in place on existing PR #271 to `dev` only (never `main`,
no new PR); green CI alone is not merge-ready, QA verdict +
manager order required, manager does not merge (CEO Muse merges).
GitHub API rate limit is in force: no fresh GitHub read was made
for this section beyond the write that publishes it, and no fresh
CI/dev state is claimed — `dev` `9d980da` and head `493d2f2` are
the last verified values from TW-UIUX-27/28, not a new read.

### 27.1 Entry gate — TW-UIUX-09 starts only when all hold

1. Backend/QA seed S1–S6 + S8 assert landed (populated shots are
   really populated; empty-looking populated = reject, §26).
2. Frontend #1/#2 fixes landed, including §25 gaps G1–G8 mapped
   in §27.3 and the §22/§23 reject owners (68 rejected + 7 failed
   + 11 blocked, each with owner; UI/UX share closed, sign-off
   withheld).
3. DevOps reran the full official 109 exactly per §26 (error =
   intercept only the exact §9.1 endpoint, loading = hold §9.2
   endpoint with skeleton visible, mobile 375
   `#menuBtn`→`#drawer.open`→`#drawerNav button[data-tab]`, base
   from `data-base`, never hardcoded `/ui`; blocked rows reported
   blocked, never dropped or faked).
4. QA issued a per-shot verdict on that rerun; the 23 currently
   accepted shots must not regress.
5. Iran test-server check and final sign-off remain separate
   manager-gated steps after the recount, not part of this sheet.

Until 1–4 all hold, every ☐ below stays unticked and no row moves.

### 27.2 Evidence rule per row

Class A (8 rows): official QA-accepted screenshot alone can pass
the row. Class B (41 rows): screenshot **plus** DOM/code/AT
evidence named in the row. Class C (10 rows): no official shot
can judge the row — code/document/AT/interaction evidence only,
and an accepted shot never covers them. Exact registry texts
only (`state.*` 69 / `badge.*` 15 / `form.*` 16, §21); a synonym
or hardcoded label is a reject owned by the wiring owner. On
reject, the row's fix owner owns the correction and UI/UX
re-judges only on new accepted evidence.

**Rows with no screenshot evidence at all (class C, explicit):**
3.1.2, 3.3.5, 3.4.4, 3.5.3, 3.5.5, 3.5.6, 3.6.2, 4.3.2, 4.5.2, 4.6.2 — these 10 must be judged from
code/document/AT/interaction evidence at recount time; today
their accepted-screenshot evidence is none, by design, and they
must not be silently passed from the 23/109 pool.

### 27.3 §25 gaps G1–G8 folded into the 59 (fix owner unchanged)

| Gap | Blocks criterion row(s) | Owner |
|---|---|---|
| G1 no skip link / main has no id | 3.5.3 | Frontend #1 (shell), UI/UX text |
| G2 17 tabpanels unnamed (`aria-labelledby` 0/17) | 3.4.4, 3.5.3 | Frontend #1 |
| G3 ~52 decorative SVG exposed unnamed | 3.4.4 | Frontend #1/#2 per surface |
| G4 initial `<html lang=en>` no `dir` (fa LTR first paint) | 3.4.1 | Frontend #1, Backend template if server-rendered |
| G5 topology focus stroke-colour only | 4.2.2, 3.5.3 | Frontend #2 (topologies) |
| G6 one `href="#"` action link (cores) | 4.4.2 | Frontend #2 (cores) |
| G7 two `<h1>`, section titles not headings | 3.1.3 | Frontend #1 shell, #2 section titles |
| G8 mobile drawer no dialog semantics/containment | 3.5.3, 4.1.3 | Frontend #1 |

Flow-direction note from §25 stands: tv-lane/route-viz pulses are
data-flow direction, not reading direction — QA must not reject
them as an RTL mirror failure in the recount.

### 27.4 The 59-row tick sheet (criterion, evidence from the 109, owner)

| ID | Acceptance criterion (today's status) | Page/path | Required evidence (official 109 shot where named; accepted today) | Fix owner on reject | ☐ pass on accepted evidence |
|---|---|---|---|---|---|
| 3.1.1 | tokens, no h-scroll (today: partial) | dashboard | dashboard P10+E2+Err2+L2 + DOM/code/AT evidence; accepted today: E2+Err2 only | Backend/QA seed, Frontend #1, DevOps rerun | ☐ |
| 3.1.2 | spacing tokens only (today: partial) | dashboard | none (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1 | ☐ |
| 3.1.3 | one H1, H4 titles, ≥12px (today: partial) | dashboard | dashboard P10+E2+Err2 + DOM/code/AT evidence; accepted today: E2+Err2 only | Frontend #1 | ☐ |
| 3.1.4 | KPI row 4/2×2/1 (today: pass) | dashboard | dashboard P10 (1440/768/375) (official shot, QA-accepted); accepted today: none (P10 rejected) | Backend/QA seed S1/S3/S6 | ☐ |
| 3.1.5 | chart height/axis/series/legend (today: pass) | dashboard | dashboard P10, chart-empty, chart-error + DOM/code/AT evidence; accepted today: none | Frontend #1 (G4), Backend/QA seed S6 | ☐ |
| 3.2.1 | KPI anatomy, tabular, unit once (today: partial) | dashboard | dashboard P10 + DOM/code/AT evidence; accepted today: none | Frontend #1 | ☐ |
| 3.2.2 | badge dot+text, colour discipline (today: partial) | dashboard | dashboard P10 + DOM/code/AT evidence; accepted today: none | Frontend #1 | ☐ |
| 3.2.3 | chart empty range-aware (today: pass) | dashboard | chart-empty, dashboard E2 + DOM/code/AT evidence; accepted today: E2 only | Frontend #1 (G4) | ☐ |
| 3.2.4 | loading skeletons final height (today: partial) | dashboard | dashboard L2 (official shot, QA-accepted); accepted today: none (L2 rejected) | Frontend #1, DevOps hold+rerun | ☐ |
| 3.3.1 | first-load skeleton, no shift (today: partial) | dashboard | dashboard L2 + DOM/code/AT evidence; accepted today: none | Frontend #1, QA | ☐ |
| 3.3.2 | empty per-widget CTA (today: partial) | dashboard | dashboard E2 (official shot, QA-accepted); accepted today: E2 | Frontend #1 | ☐ |
| 3.3.3 | API error per-widget + Retry (today: partial) | dashboard | dashboard Err2 (official shot, QA-accepted); accepted today: Err2 | Frontend #1 | ☐ |
| 3.3.4 | zero vs empty vs pending distinct (today: pass) | dashboard | dashboard E2+Err2+L2+P10 + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1, Backend/QA seed | ☐ |
| 3.3.5 | loading buttons §2.1 (today: partial) | dashboard | none (no dashboard button-loading shot) (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1 | ☐ |
| 3.4.1 | RTL logical properties (today: partial) | dashboard | dashboard fa shots (P10/E2/Err2) + DOM/code/AT evidence; accepted today: E2+Err2 fa | Frontend #1 | ☐ |
| 3.4.2 | directional icons mirror (today: partial) | dashboard | dashboard fa vs en P10, E2, Err2 + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1 | ☐ |
| 3.4.3 | numbers/IPs `<bdi>` tabular (today: partial) | dashboard | dashboard P10 + DOM/code/AT evidence; accepted today: none | Frontend #1 | ☐ |
| 3.4.4 | icon-only named, name chain (today: partial) | dashboard | none (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1, QA AT check | ☐ |
| 3.4.5 | ellipsis 375px (today: partial) | dashboard | dashboard P10 375 variants, E2 375 (official shot, QA-accepted); accepted today: E2 375 only | Frontend #1, Backend/QA seed | ☐ |
| 3.5.1 | breakpoints + stacked data-label (today: partial) | dashboard | dashboard P10 375/768/1024/1440 + DOM/code/AT evidence; accepted today: none | Frontend #1 | ☐ |
| 3.5.2 | touch ≥44 coarse / 32 fine (today: partial) | dashboard | dashboard P10+E2+Err2 (scale only) + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1 | ☐ |
| 3.5.3 | keyboard, focus, trap/Esc (today: partial) | dashboard | none (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1, QA keyboard pass | ☐ |
| 3.5.4 | contrast ≥4.5 accent pairs (today: pass) | dashboard | dashboard dark/light P10, E2, Err2 + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1 | ☐ |
| 3.5.5 | reduced motion/transparency (today: partial) | dashboard | none (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1, QA emulation | ☐ |
| 3.5.6 | no literals in new CSS/JS (today: partial) | dashboard | none (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1 | ☐ |
| 3.6.1 | screenshot set dashboard (today: fail) | dashboard | dashboard 18 (official shot, QA-accepted); accepted today: 4/18 (E2+Err2) | owners per §12.2 | ☐ |
| 3.6.2 | non-passing listed (today: pass) | dashboard | none (document) (no shot; code/document/AT/interaction evidence); accepted today: n/a | UI/UX | ☐ |
| 4.1.1 | agents ent-tbl, no mtb (today: partial) | agents | agents P10 + DOM/code/AT evidence; accepted today: none | Frontend #2 adoption, Frontend #1 shell | ☐ |
| 4.1.2 | agents filter bar + pager (today: fail) | agents | agents P10 + DOM/code/AT evidence; accepted today: none | Frontend #2, Backend/QA seed S1 | ☐ |
| 4.1.3 | agents single modal + validation (today: fail) | agents | agents wizard, delete-confirm, drawer 109 + DOM/code/AT evidence; accepted today: none | Frontend #1 shared modal, Frontend #2 adoption | ☐ |
| 4.1.4 | agents states distinct (today: partial) | agents | agents E2+Err2+L2+P10 + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1/#2, DevOps rerun | ☐ |
| 4.1.5 | agents RTL/bdi/ellipsis (today: partial) | agents | agents P10 fa/en, 375 variants + DOM/code/AT evidence; accepted today: E2+Err2 only | Frontend #2 | ☐ |
| 4.1.6 | agents stacked data-label (today: fail) | agents | agents P10 375 variants + DOM/code/AT evidence; accepted today: none | Frontend #2 | ☐ |
| 4.2.1 | topologies list/hero/H1/badge (today: partial) | topologies | topologies P10 + DOM/code/AT evidence; accepted today: none | Frontend #2, Backend/QA seed S2 | ☐ |
| 4.2.2 | graph height/tokens/controls (today: fail) | topologies | topologies P10, graph-selected + DOM/code/AT evidence; accepted today: none | Frontend #1/#2 | ☐ |
| 4.2.3 | topologies stepper/cards (today: partial) | topologies | topologies wizard, P10 + DOM/code/AT evidence; accepted today: wizard step 1 | Frontend #2 | ☐ |
| 4.2.4 | topologies empty/error/skeleton (today: partial) | topologies | topologies E2+Err2+L2 + DOM/code/AT evidence; accepted today: E2 only | Frontend #1 (T4), Frontend #2 skeleton | ☐ |
| 4.2.5 | topologies RTL/bdi (today: partial) | topologies | topologies P10 + DOM/code/AT evidence; accepted today: E2 only | Frontend #2 | ☐ |
| 4.2.6 | topologies responsive/graph 180 (today: partial) | topologies | topologies P10 375/768 + DOM/code/AT evidence; accepted today: none | Frontend #1/#2 | ☐ |
| 4.3.1 | tunnels ent-tbl, badge ≥12px (today: fail) | tunnels | tunnels P10 + DOM/code/AT evidence; accepted today: none | Frontend #1 text, Backend/QA seed S3 | ☐ |
| 4.3.2 | tunnels single modal/form (today: fail) | tunnels | none (no tunnels modal shot; row-spinner only) (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1 shared modal, Frontend #2 adoption; UI/UX: add modal capture to next matrix revision only by manager order | ☐ |
| 4.3.3 | tunnels disabled with reason (today: partial) | tunnels | tunnels disabled-reason 375-dark-fa (official shot, QA-accepted); accepted today: none (blocked) | Frontend #1 | ☐ |
| 4.3.4 | tunnels states distinct (today: partial) | tunnels | tunnels E2+Err2+L2+row-spinner+disabled-reason + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1 | ☐ |
| 4.3.5 | tunnels RTL/bdi/ellipsis (today: partial) | tunnels | tunnels P10 + DOM/code/AT evidence; accepted today: E2+Err2 only | Frontend #1/#2 | ☐ |
| 4.3.6 | tunnels stacked, single surface (today: fail) | tunnels | tunnels P10 375 variants + DOM/code/AT evidence; accepted today: none | Frontend #2 | ☐ |
| 4.4.1 | cores shell/badge/chips (today: partial) | cores | cores P10 + DOM/code/AT evidence; accepted today: none | Frontend #2, Backend/QA fixture S4 | ☐ |
| 4.4.2 | cores actions/install guard (today: partial) | cores | cores P10, installing + DOM/code/AT evidence; accepted today: none | Frontend #1/#2 | ☐ |
| 4.4.3 | cores artifact/checker rows (today: partial) | cores | cores P10, checker-fail + DOM/code/AT evidence; accepted today: none | Frontend #1/#2 | ☐ |
| 4.4.4 | cores states/skeletons (today: partial) | cores | cores E2+Err2+L2+installing+checker-fail + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #2 skeleton, Frontend #1 C4 | ☐ |
| 4.4.5 | cores RTL/bdi/ellipsis (today: partial) | cores | cores P10 + DOM/code/AT evidence; accepted today: E2+Err2 only | Frontend #2 | ☐ |
| 4.4.6 | cores grid 3/2/1, stacked (today: partial) | cores | cores P10 375/768/1024/1440 + DOM/code/AT evidence; accepted today: none | Frontend #2, Backend/QA fixture S4 | ☐ |
| 4.5.1 | benchmark stepper/cards (today: partial) | benchmark | benchmark P10, results + DOM/code/AT evidence; accepted today: none | Frontend #1 | ☐ |
| 4.5.2 | benchmark progress/cancel/consent (today: partial) | benchmark | none (no running/cancel/consent shot) (no shot; code/document/AT/interaction evidence); accepted today: none | Frontend #1; UI/UX: matrix gap, add only by manager order | ☐ |
| 4.5.3 | benchmark four-state results (today: fail) | benchmark | benchmark results, summary, P10 + DOM/code/AT evidence; accepted today: none | Frontend #1, Backend semantics | ☐ |
| 4.5.4 | benchmark empty/error/skeleton (today: partial) | benchmark | benchmark E2+Err2+L2 + DOM/code/AT evidence; accepted today: E2+Err2 | Frontend #1 | ☐ |
| 4.5.5 | benchmark RTL/bdi/ellipsis (today: partial) | benchmark | benchmark P10 + DOM/code/AT evidence; accepted today: E2+Err2 only | Frontend #1/#2 | ☐ |
| 4.5.6 | benchmark stacked ≤640 (today: fail) | benchmark | benchmark P10 375 variants + DOM/code/AT evidence; accepted today: none | Frontend #1/#2 | ☐ |
| 4.6.1 | screenshot set five sections (today: fail) | agents+topologies+tunnels+cores+benchmark | agents+topologies+tunnels+cores+benchmark 91 (official shot, QA-accepted); accepted today: 19/91 | still fail per §12.2 owners; no section signs off | ☐ |
| 4.6.2 | non-passing listed (today: pass) | agents+topologies+tunnels+cores+benchmark | none (document) (no shot; code/document/AT/interaction evidence); accepted today: n/a | UI/UX | ☐ |

### 27.5 Recount result rule and tests

The TW-UIUX-09 recount reports pass/partial/fail of 59 from this
sheet alone, each ticked row citing its QA-accepted evidence;
rows without accepted evidence stay partial/fail and are listed,
never dropped. Sign-off requires the manager's phase-1 rule on
top of the recount plus the Iran test-server check — this sheet
grants neither. Tests run for this section: document/count
checks only — 59 rows parsed and re-emitted (7/41/11 unchanged,
27 dashboard + 32 five-sections/sign-off), 10 class-C no-shot
rows named explicitly, G1–G8 each mapped to a criterion row and
owner, every row carries page/path, required evidence and fix
owner. **Not run, stated explicitly: no panel, browser, SR,
runner or screenshot execution, and no fresh GitHub/CI read
(rate limit; last verified values cited as such above)** —
execution belongs to DevOps/QA/Frontend prerequisites and the
TW-UIUX-09 recount itself. No Frontend, Backend or DevOps file
was touched; no new PR was created.

## 28. TW-UIUX-30 — UI/UX share split from the 68 rejects + blocked, fix-ready list for the next DevOps runner (UI/UX Lead, UI/UX)

Manager order 2027-01-02 09:01 Tehran. Basis: QA TW-QA-151 on
run 52890204999 — taken 91 = accepted 23 + rejected 68, failed 7,
blocked 11, denominator 109; per-shot register §22 (R1–R68,
F1–F7, B1–B11), status §23, runner map §26, 59 tick sheet §27.
**No visual sign-off**: accepted stays 23/109, criteria 7/41/11,
phase 1 53/56; denominators separate, never summed. Recorded in
place on existing PR #271 to `dev` only (never `main`, no new
PR); green CI alone is not merge-ready, QA verdict + manager
order required, manager does not merge (CEO Muse merges). GitHub
API rate limit is in force: no fresh GitHub/CI read is claimed
here — `dev` `9d980da` (TW-UIUX-27/28) is the last verified
value, cited as such, not a new read. Nothing below that is not
done is written as done.

### 28.1 The split — UI/UX share vs other owners

**UI/UX share of the 68 rejects + 7 failed + 11 blocked = 0
implementation defects and 0 specification gaps.** Closed UI/UX
inputs, frozen for the rerun: §12.1 acceptance contracts
(populated automatic rejects, loading only with §9.2 skeleton
visible in the PNG, duplicate-hash guard), §21 copy (`state.*`
69 / `badge.*` 15 / `form.*` 16 exact FA/EN, QA-accepted
TW-QA-175; ten disabled-reason texts supplied, waiting only on
manager approval, counted in no denominator until approved),
§22 per-shot register, §26 runner map, §27 59 tick sheet, §25
G1–G8 binding fix specs. UI/UX remaining share is judgement
only: final visual acceptance at TW-UIUX-09 on real QA-accepted
screenshots, sign-off withheld until then. A synonym/hardcoded
label wired by another owner is that owner's reject, not a UI/UX
gap; UI/UX introduces no new interpretation at recount time.

Everything else is other owners', split in §28.2. UI/UX does not
claim, fake or relabel any of it, and no row is a pass today:
all 86 remaining items are **open-prereq**.

### 28.2 Fix-ready list for DevOps TW-DEVOPS-08/09, by owner

DevOps runs the full official 109 per §26 only after the rows
below land; runner reports blocked rows blocked, never drops or
fakes them. Every row also needs the duplicate-hash guard and a
QA per-shot accept on the rerun PNG; the 23 accepted (empty ×12,
error ×10, topologies wizard ×1) must not regress.

| Items | Fix that must land before the runner | Owner | Evidence QA must see |
|---|---|---|---|
| R1–R10 dashboard populated ×10 | Seed S1/S3/S6 + S8 assert; `badge.*` wiring | Backend/QA; Frontend #1; DevOps rerun | §3 totals (12 agents, 9 tunnels, mixes), 24h chart peak/zero/gap, exact badge texts, no "No data yet"/0/N/A |
| R11–R20 agents populated ×10 | Seed S1 (12 agents, status/role variety, pager) + S8 | Backend/QA; DevOps rerun | Seeded rows, real statuses/counts, exact `state.*`/`badge.*` texts |
| R21–R30 topologies populated ×10 | Seed S2 (3 topologies) + S8; `badge.*` wiring | Backend/QA; Frontend #2; DevOps rerun | Not 1 topology; graph/list populated, exact texts |
| R31–R40 tunnels populated ×10 | Seed S3 (9 tunnels, mixed status/weight) + S8; text ≥12px, `badge.*` wiring | Backend/QA; Frontend #1; DevOps rerun | Not all-`unknown`/all-weight-1; exact texts |
| R41–R50 cores populated ×10 | Fixture S4 (4 card states) + S8; `badge.*` wiring | Backend/QA; Frontend #2; DevOps rerun | Catalog not all-unavailable; exact texts |
| R51–R60 benchmark populated ×10 | Fixture S5 (history) + S8; B1 surface, `badge.*` wiring | Backend/QA; Frontend #1; DevOps rerun | Measured/unmeasured rows, summary consistent, exact badge texts |
| R61–R66 loading ×6 | Skeleton per §9.2 on exact held endpoint | Frontend #1 (cores Frontend #2 per §26); DevOps hold+rerun | Skeleton visible in PNG itself, not blank/empty |
| R67 agents wizard | Wizard beyond step 1 (A1) | Frontend #1; DevOps runner action | Seeded wizard step >1, exact `form.*` texts |
| R68 tunnels row-spinner | Real row-pending UI | Frontend #1; DevOps rerun | Row spinner/pending visible in PNG, exact texts |
| F1–F7 failed ×7 | Per §22.3 rows (Frontend #1 fixes + seed/fixtures) | Frontend #1; Backend/QA; DevOps rerun | Each shot actually taken and meeting its §22.3 evidence |
| B1–B2 dashboard chart ×2 (G4) | Chart empty/error surfaces | Frontend #1; Backend/QA S6; DevOps rerun | Chart states visible, exact texts |
| B3 agents delete-confirm (A1) | Delete-confirm dialog, danger focus | Frontend #1; DevOps rerun | Dialog visible, focus correct, exact texts |
| B4–B5 topologies error ×2 (T4) | Error + Retry surface | Frontend #1; DevOps rerun | Error + Retry, exact `state.*` text |
| B6 topologies graph-selected (T1) | Selected-graph state + seed S2 | Frontend #1; Backend/QA; DevOps rerun | Selected state on seeded topology |
| B7 tunnels disabled-reason (U4) | Visible reason, `aria-describedby` | Frontend #1; DevOps rerun | Reason visible (not tooltip-only), exact registry text |
| B8–B9 cores installing/checker-fail (C4) | Installing + checker-fail states | Frontend #1; DevOps rerun | States visible, honest progress, exact texts |
| B10–B11 benchmark results/summary (B1) | Results/summary surfaces + fixture S5 | Frontend #1; Backend/QA; DevOps rerun | Measured/unmeasured rows, summary consistent, exact texts |
| Item-109 drawer (failed) + §25 G1–G8 | Drawer dialog semantics; skip link, tabpanel labels, decorative SVG, initial lang/dir, topology focus, `href="#"`, headings | Frontend #1/#2 per §27.3; DevOps rerun | Per §25 acceptance (DOM/AT + screenshot), judged in §27 rows |

### 28.3 Runner readiness verdict and tests

**Next official runner: NOT READY** until Backend/QA seed
S1–S6 + S8 and the Frontend #1/#2 fixes above land; then DevOps
reruns the full 109 per §26, QA re-judges per shot against §22,
and UI/UX recounts the 59 on §27 — sign-off and the Iran
test-server check remain separate manager-gated steps, neither
claimed here. Tests run: document/count checks only — §22 rows
re-parsed (R68 + F7 + B11 = 86 unique shot names, disjoint from
the 23 accepted, 86 + 23 = 109; populated 60 = 6 × 10), every
§28.2 row carries owner + required evidence, UI/UX share stated
as 0 with its closed inputs named. **Not run, explicit: no
panel, browser, runner or screenshot execution, and no fresh
GitHub/CI read (rate limit)** — execution belongs to the owners
above and the DevOps rerun. No Frontend, Backend or DevOps file
was touched; no new PR was created.

## 29. TW-UIUX-32 — phase-1 visual-acceptance checklist from the screenshot rejects (UI/UX Lead, UI/UX)

Manager order 2027-01-02. Basis: §28 (TW-UIUX-30) and QA
TW-QA-151 — taken 91 = accepted 23 + rejected 68, failed 7,
blocked 11, denominator 109; phase 1 53/56, criteria 7/41/11,
**no visual sign-off**, Iran test-server check still separate.
Recorded in place on existing PR #271 to `dev` only (never
`main`, no new PR); green CI alone is not merge-ready, QA verdict
+ manager order required, manager does not merge (CEO Muse
merges). Denominators separate, never summed (109 / 59 /
`state.*` 69 / `badge.*` 15 / `form.*` 16). UI/UX share of the
86 remaining shots is 0 implementation defects and 0
specification gaps (§28.1); UI/UX's share is this checklist and
the final judgement at TW-UIUX-09. Nothing below is a pass
today: every row is open-prereq until its fix lands, DevOps
reruns the full official 109 per §26, and QA accepts the rerun
PNG per shot. This section is the tick sheet TW-UIUX-09 runs
with no new interpretation and no delay.

### 29.1 Entry gate and universal pass/fail rules

TW-UIUX-09 starts only when all hold: (a) Backend/QA seed
S1–S6 + S8 assertions landed; (b) Frontend #1/#2 fixes in §28.2
landed; (c) DevOps reran the full 109 per §26 and published the
PNG set with hashes; (d) QA issued a per-shot verdict on the
rerun. Until then the runner stays NOT READY (§28.3) and
sign-off stays withheld.

Every row below also fails automatically, whatever else is
visible, if any of these is observed in the PNG: duplicate PNG
hash with another shot (§12.1.8); text language/direction not
matching the shot variant (FA = RTL, EN = LTR); theme or
viewport not matching the shot name; clipped, overlapped or
truncated-without-ellipsis content; any visible text under
12px; a synonym, hardcoded or reworded label instead of the
exact §21 registry text (`state.*` / `badge.*` / `form.*`); an
empty/error/loading surface standing in for a populated shot;
stale data shown without its stale label. Tick procedure per
shot: record shot name, PNG hash, QA verdict, and ☐ pass /
☐ fail against the row's observable criteria; a fail names the
row's fix owner, never a new UI/UX interpretation.

### 29.2 Checklist — rejected 68 (R1–R68)

| Items | Page / state | PASS — observable in the PNG | FAIL — observable | Fix owner |
|---|---|---|---|---|
| R1–R10 | dashboard / populated ×10 variants | §3 totals: 12 agents, 9 tunnels with status mixes; 24h chart with peak, zero stretch and gap; exact `badge.*` texts | "No data yet", 0 or N/A totals; flat/absent chart; wrong badge text | Backend/QA seed S1/S3/S6+S8; Frontend #1 `badge.*` wiring; DevOps rerun |
| R11–R20 | agents / populated ×10 | 12 seeded agents, pager page 1 full, §3 status/role mix, long-name truncation visible | Empty state; fewer/uniform rows; no pager | Backend/QA seed S1+S8; DevOps rerun |
| R21–R30 | topologies / populated ×10 | 3 topologies (multi-member graph, small, disabled member), exact `badge.*` texts | 1 topology, or 0 with tunnels; wrong badge text | Backend/QA seed S2+S8; Frontend #2 `badge.*` wiring; DevOps rerun |
| R31–R40 | tunnels / populated ×10 | 9 tunnels, up/down/disabled mix and weight range, exact `badge.*` texts, all text ≥12px | All-`unknown` or all-weight-1; any 11px text | Frontend #1 (≥12px, `badge.*`); Backend/QA seed S3+S8; DevOps rerun |
| R41–R50 | cores / populated ×10 | 4 card states (installed-current, update-available, not-installed, no-release), ctunnel first, exact `badge.*` texts | All-unavailable catalog; missing state | Backend/QA fixture S4+S8; Frontend #2 `badge.*` wiring; DevOps rerun |
| R51–R60 | benchmark / populated ×10 | History rows measured + unmeasured + pending + error, exact badge texts incl. `badge.unmeasured` | Wizard step 1 alone as populated evidence; missing row kind | Backend/QA fixture S5+S8; Frontend #1 B1 surface + wiring; DevOps rerun |
| R61–R62 | dashboard / loading ×2 | `#dashGrid.dash-loading[aria-busy="true"]` skeleton visible in the PNG, exact endpoint held | Blank, empty or populated surface; skeleton absent | Frontend #1 skeleton; DevOps hold+rerun |
| R63 | agents / loading | `#tab-magt .ent-skel` visible in the PNG, exact endpoint held | Blank/empty/populated surface | Frontend #1 skeleton; DevOps hold+rerun |
| R64–R65 | tunnels / loading ×2 | `#tab-mtun .ent-skel` visible in the PNG, exact endpoint held | Blank/empty/populated surface | Frontend #1 skeleton; DevOps hold+rerun |
| R66 | benchmark / loading | `#benchWizard .ent-skel` visible in the PNG, exact endpoint held | Blank/empty/populated surface | Frontend #1 skeleton; DevOps hold+rerun |
| R67 | agents / wizard | Wizard step 2 captured with §3 agent data, exact `form.*` texts | Step 1 only | Frontend #1 (A1); DevOps runner action |
| R68 | tunnels / row-spinner | `tr[data-tu-row][aria-busy="true"] [data-tu-pending] .ent-spinner` visible during held same-weight POST; actions disabled, dimensions stable, text ≥12px, release = one POST, weight unchanged | No row pending; layout shift; weight changed | Frontend #1 row-pending UI; DevOps rerun |

Rejected subtotal: **68** = 60 populated + 6 loading + 1 wizard
+ 1 row-spinner.

### 29.3 Checklist — failed 7 (F1–F7) and blocked 11 (B1–B11)

| Items | Page / state | PASS — observable in the PNG | FAIL — observable | Fix owner |
|---|---|---|---|---|
| F1 | agents / loading 375 light EN | Shot taken without timeout; `#tab-magt .ent-skel` visible, exact endpoint held | Timeout/no shot; skeleton absent | Frontend #1 skeleton; DevOps rerun |
| F2 (item 109) | agents / detail drawer | DD1 inline-end drawer open with exact UI/UX texts, no separate page | Drawer absent; separate page; wrong text | Frontend #1 drawer shell + `[data-agd]`; UI/UX text/acceptance; QA verify; DevOps rerun |
| F3–F4 | cores / loading ×2 | Shot taken; `#engList .eng-skel` visible, exact endpoint held | No shot; skeleton absent | Frontend #2 `.eng-skel`; DevOps rerun |
| F5–F6 | topologies / loading ×2 | Shot taken; `#tab-tunnel .topo-list-skel .ent-skel` visible, exact endpoint held | No shot; skeleton absent | Frontend #2 skeleton; DevOps rerun |
| F7 | benchmark / loading 375 light EN | Shot taken; `#benchWizard .ent-skel` visible, exact endpoint held | No shot; skeleton absent | Frontend #1 skeleton; DevOps rerun |
| B1 | dashboard / chart-empty | Range-aware chart-empty state, exact `state.*` text | Chart absent/blank; wrong text | Frontend #1 (G4); Backend/QA S6; DevOps rerun |
| B2 | dashboard / chart-error | Chart error + Retry, exact `state.*` text | No Retry; wrong text | Frontend #1 (G4); DevOps rerun |
| B3 | agents / delete-confirm | Dialog visible, danger focus correct, exact texts | Dialog absent; focus on danger action by default | Frontend #1 (A1); DevOps rerun |
| B4–B5 | topologies / error ×2 | Error + Retry, exact `state.*` text | Blank/empty surface; no Retry | Frontend #1 (T4); DevOps rerun |
| B6 | topologies / graph-selected | Selected graph state on seeded topology | No selection state; unseeded graph | Frontend #1 (T1); Backend/QA seed S2; DevOps rerun |
| B7 | tunnels / disabled-reason | Visible reason (not tooltip-only), exact registry text, `aria-describedby` wired | Tooltip-only or absent reason | Frontend #1 (U4); DevOps rerun |
| B8 | cores / installing | Installing state, honest progress semantics, exact texts | Fake/complete progress; state absent | Frontend #1 (C4); DevOps rerun |
| B9 | cores / checker-fail | Checker-fail state, exact `state.*` text | State absent; wrong text | Frontend #1 (C4); DevOps rerun |
| B10 | benchmark / results | Results surface, measured + unmeasured rows, exact badge texts | Surface absent; missing row kind | Frontend #1 (B1); Backend/QA fixture S5; DevOps rerun |
| B11 | benchmark / summary | Summary consistent with results, exact texts | Summary contradicts results | Frontend #1 (B1); Backend/QA fixture S5; DevOps rerun |

Failed + blocked subtotal: **18** = 7 + 11. Remaining total
**86 = 68 + 7 + 11**; 86 + 23 accepted = 109. The 23 accepted
(empty ×12, error ×10, topologies wizard ×1) are re-checked on
the rerun for regression only: any regression is a fail with
the same universal rules, owner = the owner of the regressed
surface. §25 gaps G1–G8 are judged inside the §27 59 tick
sheet, not double-counted here.

### 29.4 Sign-off rule and tests

UI/UX sign-off is given only when every §29.2–§29.3 row passes
on a real rerun PNG with a QA per-shot accept, the 23 accepted
have not regressed, and the §27 59 recount is recorded;
anything less keeps sign-off withheld and each failing row with
its named owner. The Iran test-server check remains a separate
manager-gated step and is not claimed here. Tests run:
document/count checks only — §29 rows cover R1–R68, F1–F7,
B1–B11 exactly once (68 + 18 = 86; 86 + 23 = 109), every row
carries page/state, observable pass and fail criteria, and a
fix owner. **Not run, explicit: no panel, browser, runner or
screenshot execution, and no fresh CI read** — execution
belongs to the named owners, the DevOps rerun and QA. No
Frontend, Backend or DevOps file was touched; no new PR was
created.

## 30. TW-UIUX-33 — phase-1 visual-acceptance denominator mapped to screenshot evidence (UI/UX Lead, UI/UX)

Manager order 2027-01-02, done locally with no fresh GitHub
read (GitHub API rate limit; old evidence is not presented as
fresh). Basis: QA TW-QA-151 and §26–§29 in this existing PR
#271 to `dev` only (never `main`, no new PR). Phase 1 is
53/56, criteria 7/41/11 of 59, official screenshots accepted
23/109, **no visual sign-off**, Iran test-server check still
separate. Denominators stay separate and are never summed:
109 screenshots / 59 criteria / 56 phase-1 items / `state.*`
69 / `badge.*` 15 / `form.*` 16. Green CI alone is not
merge-ready; QA verdict + manager order required, manager does
not merge (CEO Muse merges).

### 30.1 The denominator, by evidence class

| Class | Count | Items | Fix / next owner |
|---|---:|---|---|
| Accepted (QA per-shot) | 23 | empty ×12, error ×10, topologies wizard ×1 | No fix; regression re-check on rerun, owner = owner of any regressed surface; QA re-verdict |
| Rejected (shot taken, QA reject) | 68 | R1–R68 (§29.2): populated ×60, loading ×6, agents wizard ×1, tunnels row-spinner ×1 | Per §29.2 row: Backend/QA seed/fixtures S1–S6+S8, Frontend #1/#2, DevOps rerun |
| No evidence — failed (no usable shot) | 7 | F1–F7 (§29.3): loading timeouts ×6, agents detail drawer ×1 | Frontend #1/#2 skeletons and DD1 drawer; DevOps rerun; QA verify |
| No evidence — blocked (state not producible) | 11 | B1–B11 (§29.3): chart-empty/error, delete-confirm, topologies error/graph-selected, tunnels disabled-reason, cores installing/checker-fail, benchmark results/summary | Frontend #1 surfaces (G4/T4/T1/U4/C4/B1/A1), Backend/QA seed S2/S5/S6; DevOps rerun |
| **Total** | **109** | 23 + 68 + 7 + 11 | Gap = 86 without accepted evidence |

Taken 91 = 23 accepted + 68 rejected; not taken / no usable
evidence 18 = 7 failed + 11 blocked; 91 + 18 = 109. The gap
to visual sign-off is exactly the 86 in §29.2–§29.3, each row
already carrying page/state, observable pass/fail criteria and
fix owner; UI/UX's share of the 86 is 0 implementation defects
and 0 specification gaps (§28.1) — UI/UX owns this mapping and
the final judgement at TW-UIUX-09, nothing else.

### 30.2 What closes each class

- Accepted 23: stay accepted only if the §26 full-109 rerun
  shows no regression under the §29.1 universal fail rules;
  a regression moves the shot to rejected with the regressed
  surface's owner, and the accepted count drops accordingly —
  it is never carried forward silently.
- Rejected 68: close only when the §29.2 row's fix has landed,
  DevOps reran the full 109, and QA accepts the new PNG per
  shot; a fix without a rerun PNG, or a PNG without a QA
  verdict, leaves the row rejected.
- No-evidence 18: close only when the state is producible
  (seed/fixture/surface landed), the shot is actually taken in
  the rerun, and QA accepts it; until then these 18 are gaps,
  not passes, and must not be read as covered by the 23.
- Sign-off: given only at TW-UIUX-09 when 109/109 are
  QA-accepted on rerun PNGs (86 closed + 23 unregressed) and
  the §27 59-criterion recount is recorded. Anything less
  keeps sign-off withheld with the failing rows' owners named.
  The Iran test-server check remains a separate manager-gated
  step and is not claimed here.

### 30.3 Tests

Tests run: document/count checks only — 23 + 68 + 7 + 11 =
109, 91 taken + 18 no-evidence = 109, gap 86 = 68 + 7 + 11,
every class and item group above carries a fix/next owner, and
the 109/59/56/69/15/16 denominators are stated separately.
**Not run, explicit: no panel, browser, runner or screenshot
execution, no fresh GitHub read and no fresh CI read** (rate
limit; execution belongs to the named owners, the DevOps rerun
and QA). No Frontend, Backend or DevOps file was touched; no
new PR was created.

## 31. TW-UIUX-34 — DD1 agent drawer keyboard / screen-reader acceptance criteria for QA (UI/UX Lead, UI/UX)

Manager order 2027-01-02, prepared locally with no fresh
GitHub read (rate limit; old evidence is not fresh evidence).
DD1 stands: agent detail is an inline-end detail drawer, no
separate page, dialogs only for confirmation/bounded forms;
Frontend #1 owns the drawer shell + agent connection (in
progress as TW-FRONTEND1-19), UI/UX owns text/acceptance, QA
verifies, DevOps reruns shot F2 (item 109). Recorded in place
on existing PR #271 to `dev` only (never `main`, no new PR).
Accepted stays 23/109, criteria 7/41/11, phase 1 53/56, **no
visual sign-off**; green CI alone is not merge-ready, QA
verdict + manager order required, manager does not merge (CEO
Muse merges). Every criterion below is binary: QA records
pass/fail per row with the named evidence; any fail keeps F2
unaccepted and the row with its owner.

### 31.1 Focus

| # | Criterion | PASS (measurable) | FAIL | Owner |
|---|---|---|---|---|
| K1 | Open from row action (click, Enter, Space) | Drawer opens; focus moves into drawer (close button or heading `tabindex="-1"`), never stays on background | Focus lost to `body` or stays behind drawer | Frontend #1 |
| K2 | Tab / Shift+Tab while open | Focus cycles only within drawer; background controls unreachable by keyboard and inert/`aria-hidden` to AT | Tab escapes to page behind | Frontend #1 |
| K3 | Focus visible | Every focusable element shows a visible focus indicator in FA/RTL and EN/LTR, light and dark | Indicator absent, clipped by fixed header/footer, or colour-only below contrast | Frontend #1; UI/UX judge |
| K4 | Close returns focus | Focus returns to the exact invoking row action; if row was removed, to the agents list heading | Focus to `body`, page top, or a different row | Frontend #1 |
| K5 | Scroll containment | Keyboard scrolling inside drawer never scrolls the background page; focused element never hidden under fixed header/footer | Background scrolls; focus obscured | Frontend #1 |

### 31.2 Escape, Back/Forward, close paths

| # | Criterion | PASS | FAIL | Owner |
|---|---|---|---|---|
| K6 | Escape closes | One Escape closes the drawer from any focus position inside it, with K4 focus return; no unsaved-input loss without the bounded confirmation dialog | Escape ignored, needs two presses, or discards input silently | Frontend #1 |
| K7 | Close button + backdrop | Both close with the same focus return; close button has exact registry label in active language | Any close path loses focus or label is synonym/hardcoded | Frontend #1; UI/UX text |
| K8 | Browser Back | Back closes the drawer and restores the agents list state (page, filter, scroll) exactly as before opening; no full reload, no lost filter | Back leaves the panel, reloads, or resets list state | Frontend #1 |
| K9 | Browser Forward | Forward after K8 reopens the same agent's drawer with the same content and K1 focus placement | Forward opens a different agent, empty drawer, or no drawer | Frontend #1 |
| K10 | Deep state honesty | Drawer state is reflected consistently (URL/hash or history entry) so Back/Forward and reload agree; reload never shows a drawer for a deleted/unknown agent — exact `state.*` not-found text instead | Reload/back shows stale or wrong agent, or blank drawer | Frontend #1; UI/UX text |

### 31.3 Screen reader and structure

| # | Criterion | PASS | FAIL | Owner |
|---|---|---|---|---|
| S1 | Dialog semantics (closes §25 G8) | Drawer exposed as labelled dialog/drawer (`role="dialog"` + `aria-modal` or equivalent) with accessible name = agent name + exact registry title, in active language | Unlabelled region, or name in wrong language | Frontend #1; UI/UX text |
| S2 | Announcement on open/close | Opening announces drawer name; closing announces return to agents list; loading inside drawer uses `aria-busy` + polite status with exact `state.*` text, errors use `role="alert"` with exact text | Silent open/close; spinner with no announcement; raw error text | Frontend #1; UI/UX text |
| S3 | Heading and landmark order | Drawer heading is the first heading in DOM order inside drawer; sections use headings, not styled divs; fixed header/footer are not re-announced as page header/footer | Heading order skips/repeats page `h1`; header/footer duplicated in AT | Frontend #1 |
| S4 | Status and badges | Agent status read as exact `badge.*` text, never colour/icon alone; decorative SVG `aria-hidden` (§25 G3) | Status conveyed by colour only; decorative icons announced | Frontend #1; UI/UX text |
| S5 | RTL/LTR | FA: drawer at inline-end (left), reading order and Tab order follow visual order; EN mirrored; Latin identifiers (names, IDs) announced without bidi corruption | Drawer on wrong side; Tab order contradicts visual order; identifiers garbled | Frontend #1; UI/UX judge |

### 31.4 Fixed header/footer and required screenshot evidence

| # | Criterion | PASS | FAIL | Owner |
|---|---|---|---|---|
| V1 | Fixed header | Agent name + status + close stay visible while drawer body scrolls, at 1440 and 375, both languages/themes; header never overlaps body content | Header scrolls away, overlaps, or truncates name without ellipsis | Frontend #1 |
| V2 | Fixed footer | Primary actions stay visible and reachable by Tab in DOM order after body; footer never covers the last body element or a focused control (K5) | Footer covers content/focus; actions scroll away | Frontend #1 |
| V3 | Real screenshot (F2, item 109) | DevOps rerun PNG shows the open DD1 drawer with seeded agent data (§3), exact texts, fixed header/footer visible, in the shot's language/theme/viewport; QA accepts the PNG per shot | No PNG, empty/stale drawer, separate page, or wrong variant — F2 stays failed | DevOps rerun; QA verdict; UI/UX judge |
| V4 | Keyboard evidence | QA records a keyboard-only run (K1–K10) and an SR run (S1–S5) with tool/browser named; screenshot alone never passes K/S rows | K/S rows passed from PNG or code reading only | QA; Frontend #1 fixes |

### 31.5 Tests

Tests run: document/count checks only — 19 criteria
(K1–K10, S1–S5, V1–V4: 10 + 5 + 4 = 19 rows), each
with measurable pass, fail and owner. **Not run, explicit: no
panel, browser, keyboard, screen-reader, runner or screenshot
execution, no fresh GitHub read and no fresh CI read** (rate
limit; execution belongs to Frontend #1, the DevOps rerun and
QA). No Frontend, Backend or DevOps file was touched; no new
PR was created.

## 32. TW-UIUX-36 — hue-202 token contrast/readability audit, light + dark (2027-01-02, UI/UX Lead, UI/UX)

Local audit only, **no fresh GitHub read** (rate limit + manager order; old evidence is not presented as fresh) and **no final visual sign-off** (QA-accepted screenshots stay 23/109, phase 1 53/56). Source: local `tokens.css` snapshot (md5 `22c5be0f519c24b0764547c174784553`, identical in two local copies; not re-read from GitHub, so a later token change would need a re-audit). Ratios computed with the WCAG 2.x relative-luminance formula, rounded to 2dp. Thresholds: normal text ≥4.5:1 (1.4.3), large text/UI boundaries ≥3:1 (1.4.3/1.4.11).

Brand accent hue 202: dark text `--ac: hsl(202 90% 65%)` = `#55bbf6`, dark fill `--ac-fill: hsl(202 88% 38%)` = `#0c78b6`, light text+fill `hsl(202 88% 33%)` = `#0a689e`, `--ac-on: #ffffff`.

### 32.1 Text pairs — all pass ≥4.5:1

| Foreground | Dark bg `#09090b` | Dark s1 `#121214` | Dark s2 `#18181b` | Dark s3 `#222226` | Light bg `#f2f2f2` | Light s1 `#ffffff` | Light s2 `#fafafa` | Light s3 `#f4f4f4` |
|---|---|---|---|---|---|---|---|---|
| `--tx` | 18.10 | 17.02 | 16.12 | 14.42 | 15.83 | 17.72 | 16.97 | 16.11 |
| `--tx2` (primary body) | 15.68 | 14.75 | 13.96 | 12.49 | 13.30 | 14.89 | 14.27 | 13.54 |
| `--mu` (secondary) | 7.76 | 7.30 | 6.91 | 6.18 | 6.90 | 7.73 | 7.41 | 7.03 |
| `--dim` (secondary) | 6.13 | 5.77 | 5.46 | 4.89 | 5.40 | 6.05 | 5.80 | 5.50 |
| `--faint` (captions) | 5.67 | 5.34 | 5.05 | **4.52** | 4.77 | 5.34 | 5.11 | 4.85 |
| `--ac` hue-202 text | 9.33 | 8.77 | 8.31 | 7.43 | 5.38 | 6.03 | 5.77 | 5.48 |

- `--ac` on `--ac-soft` (12% tint over s1): dark 7.20, light 5.06 — pass. `--tx2` on same tint: dark 12.11, light 12.50 — pass.
- White `--ac-on` on `--ac-fill`: dark 4.82, light 6.03 — pass; on `--ac-hover` (fill darkened 12%): dark 5.91, light 7.25 — pass.
- Marginal, watch item (owner: UI/UX token spec, Frontend #1 implements): dark `--faint` on `--s3` = 4.52, only 0.02 above the floor; any surface lightening or font-weight reduction breaks it. Do not place `--faint` text on lighter-than-s3 dark surfaces, glass over bright content, or `--ac-soft` without recomputing. Light `--faint` on bg = 4.77 is the next-tightest.

### 32.2 Below-threshold / forbidden pairs, with fix owner

1. **White on dark text-accent `#55bbf6` = 2.13:1 — forbidden as a fill.** Dark `--ac` is a text/ring colour only; filled controls must use `--ac-fill` (4.82). Risk: `data-acc` presets set `--ac-fill: var(--ac)`, so a preset whose dark accent lightness is ~65% would inherit this failure. Fix owner: Frontend #1 (preset fills need their own darker fill step, like the default hue-202 split), UI/UX acceptance, QA verifies per preset. Not verified locally — preset values were not in the local snapshot, explicitly not executed.
2. **Hairline borders below 3:1 non-text (1.4.11) if they are the sole component boundary:** `--ln` over s1 dark 1.19 / light 1.20; `--ln2` over s1 dark 1.39 / light 1.38; `--ln3` vs s1 dark 1.26 / light 1.27; `--ac-b30` over s1 dark 1.84 / light 1.58. These pass only as decoration where the component is identified by surface contrast, label, or a stronger state border. Fix owner: Frontend #1/#2 wherever an input/card boundary relies on `--ln`/`--ln2`/`--ac-b30` alone (raise to a ≥3:1 boundary token or add surface/label identification); QA checks in screenshots. Focus indication must not rely on these: solid `--ac` ring vs bg/s1 is dark 9.33/8.77, light 5.38/6.03 — pass, keep the solid ring.
3. No other text pair in §32.1 is below 4.5:1; no token value change is required for the default hue-202 theme. Status colours were out of scope for this task (hue-202 + primary/secondary text only) and were not re-audited.

### 32.3 Not executed, explicit

No fresh GitHub read, no live panel, no screenshot, no Iran test server, no preset (`data-acc`) values, no glass/transparency compositing over real content, no status-colour pairs. This section is a computed token audit, not a visual acceptance verdict; QA verdict and real screenshots remain separate.

## 33. TW-UIUX-37 — empty/error/loading spec for the six sections, official 109 runner (2027-01-02, UI/UX Lead, UI/UX)

Local spec only, **no fresh GitHub read** (rate limit + manager order; old evidence is not presented as fresh) and **no final visual sign-off** (QA-accepted screenshots stay 23/109, phase 1 53/56). Denominator here: 6 sections × 3 states = **18 states**, each shot as E2/Err2/L2 (1440-dark-fa + 375-light-en) inside the 109. Current accepted evidence, explicitly: **empty 12/12 accepted, error 10/12 accepted (topologies Err2 blocked, T4), loading 0/12 accepted (6 rejected + 6 failed)** per §13.1/TW-QA-151. A state below with no accepted shot is counted as **without evidence**, never as passed.

Common rules for all 18: copy only through the single `state.*` registry/resolver (SC9, 69 keys; no new hardcoded or parallel synonym text — the FA/EN headlines below are the required registry copy, to be wired, not inlined); icon is decorative (`aria-hidden`) and never the only signal; state region is announced (`role="status"` empty/loading, `role="alert"` error) without stealing focus; no layout shift vs the populated surface (same container, heading and toolbar stay); text ≥12px and contrast per §32; RTL fa / LTR en with logical properties; skeleton shimmer respects `prefers-reduced-motion` (static skeleton); error never shows raw endpoint, stack, token or fake zero/`N/A` data; empty ≠ error ≠ loading ≠ true-zero, visually and in copy.

| # | Section / state | Required copy (FA / EN headline + body rule) | Icon | User action | Acceptance criteria for the official shot | Implementation owner | Evidence today |
|---|---|---|---|---|---|---|---|
| 1 | dashboard empty | «هنوز داده‌ای نیست» / "No data yet" + body: connect first agent to see metrics | `i-dashboard` outline, `--mu` | Primary CTA: افزودن ایجنت / Add agent | Per-widget empty, not banner-only (3.3.2); no `0/12`-style fake totals, no `N/A`; CTA reachable by keyboard; chart area shows chart-empty copy, axes not faked | Frontend #1 | E2 accepted; per-widget CTA still incomplete |
| 2 | dashboard error | «بارگذاری داشبورد ناموفق بود» / "Couldn't load the dashboard" + body: check connection, retry | `i-alert` in `--er`, text not colour-only | Retry button (real handler, refetch) | Error region replaces widgets, stale numbers removed (never shown as fresh); Retry refetches once, then loading state; no raw error text | Frontend #1 | Err2 accepted |
| 3 | dashboard loading | «در حال بارگذاری…» / "Loading…" (sr-only + visible label) | none; skeleton KPI cards + chart block | none; controls disabled with reason | Skeleton visible in PNG (not blank/empty flash), `aria-busy="true"` on region, hash ≠ empty shot; resolves to populated/empty/error exactly once | Frontend #1 | L2 rejected/failed — no evidence |
| 4 | agents empty | «ایجنتی متصل نیست» / "No agents connected" + body: connect your first agent | `i-agent` outline | Primary CTA: اتصال ایجنت / Connect agent (opens wizard) | Empty table shell/headers or centred state, count reads 0 honestly; filtered-empty is a different copy («نتیجه‌ای برای این جستجو نیست») with clear-filter action, not this state | Frontend #2 (table) + #1 (shell) | E2 accepted; filtered-empty has no shot |
| 5 | agents error | «بارگذاری ایجنت‌ها ناموفق بود» / "Couldn't load agents" | `i-alert` `--er` | Retry | No stale rows presented as current; Retry handler real; row actions absent while error | Frontend #1/#2 | Err2 accepted |
| 6 | agents loading | «در حال بارگذاری ایجنت‌ها…» / "Loading agents…" | skeleton table rows | none | Skeleton rows match column layout, `aria-busy`, no empty flash, spinner only if row-pending (separate state) | Frontend #1/#2 | L2 rejected/failed — no evidence |
| 7 | topologies empty | «توپولوژی‌ای ساخته نشده» / "No topologies yet" + body: create the first topology | `i-topology` outline | Primary CTA: ساخت توپولوژی / Create topology (wizard) | Graph canvas area empty-state, no fake nodes/edges; CTA opens wizard | Frontend #1 | E2 accepted |
| 8 | topologies error | «بارگذاری توپولوژی‌ها ناموفق بود» / "Couldn't load topologies" | `i-alert` `--er` | Retry | Managed + legacy endpoints both failing must surface this, not silent empty; Retry refetches both | Frontend #1 (T4 blocker) | Err2 **blocked** — no evidence |
| 9 | topologies loading | «در حال بارگذاری توپولوژی‌ها…» / "Loading topologies…" | skeleton list rows (`.topo-list-skel .ent-skel`) | none | Skeleton list on first load while managed endpoint continues; no empty flash; graph area reserved, no shift | Frontend #1/#2 | L2 failed — no evidence |
| 10 | tunnels empty | «تانلی وجود ندارد» / "No tunnels yet" + body: add a tunnel to a topology | `i-tunnel` outline | Primary CTA: افزودن تانل / Add tunnel | Honest zero count; disabled-reason copy separate from empty (U4); no fake rows | Frontend #1 | E2 accepted |
| 11 | tunnels error | «بارگذاری تانل‌ها ناموفق بود» / "Couldn't load tunnels" | `i-alert` `--er` | Retry | Exact data endpoint intercepted in runner; stale rows removed; Retry real | Frontend #1 | Err2 accepted |
| 12 | tunnels loading | «در حال بارگذاری تانل‌ها…» / "Loading tunnels…" | skeleton rows | none | Section loading ≠ row-spinner (F9, separate shot): whole-list skeleton, `aria-busy`, no empty flash | Frontend #1 | L2 rejected/failed — no evidence |
| 13 | cores empty | «هسته‌ای نصب نشده» / "No cores installed" + body: install a core to start | `i-core` outline | Primary CTA: نصب هسته / Install core | Installing/checker-fail are separate specials, not empty; honest zero | Frontend #2 | E2 accepted |
| 14 | cores error | «بارگذاری هسته‌ها ناموفق بود» / "Couldn't load cores" | `i-alert` `--er` | Retry | No stale core status shown as current; Retry real | Frontend #2 | Err2 accepted |
| 15 | cores loading | «در حال بارگذاری هسته‌ها…» / "Loading cores…" | skeleton cards/rows | none | Skeleton visible in PNG, `aria-busy`, no empty flash | Frontend #2 | L2 rejected/failed — no evidence |
| 16 | benchmark empty | «هنوز بنچمارکی اجرا نشده» / "No benchmark runs yet" + body: run the first benchmark | `i-benchmark` outline | Primary CTA: اجرای بنچمارک / Run benchmark (cost/time confirm first) | Empty history `[]` rendered as empty, never fake zero results; run action gated by confirm | Frontend #1 | E2 accepted |
| 17 | benchmark error | «بارگذاری بنچمارک ناموفق بود» / "Couldn't load benchmark" | `i-alert` `--er` | Retry (real handler — known blocker) | Partial error (`partial_error`) is a distinct state with its own copy, not merged into this one; no fake results | Frontend #1 | Err2 accepted; partial_error has no shot |
| 18 | benchmark loading | «در حال بارگذاری بنچمارک…» / "Loading benchmark…" | skeleton summary + history rows | none | Skeleton visible in PNG, `aria-busy`; running-benchmark progress is a separate state with elapsed time, not this skeleton | Frontend #1 | L2 rejected/failed — no evidence |

Runner/QA acceptance, all 18: shot pair 1440-dark-fa + 375-light-en taken against the seeded/fresh fixtures of §1–§3 (empty before seeding, error by intercepting only the exact data endpoint, loading by holding that endpoint); PNG hash must differ from the same section's other states; DOM assert for `aria-busy`/`role` and registry copy key before capture; QA verdict per shot, green CI alone is not acceptance. Owners: implementation per row, DevOps runner, QA verdict, UI/UX copy/acceptance.

Not executed, explicit: no fresh GitHub read, no live panel, no new screenshot, no Iran test server, no copy wiring verification in code. States without accepted evidence today: loading ×6 sections (12 shots) and topologies error (2 shots) = **7 of 18 states, 14 shots**; empty ×6 and error ×5 are accepted as shots but per-widget/filtered/partial variants above remain unproven. This section is a specification, not a visual acceptance verdict.

## 34. TW-UIUX-39 — narrow-width table density, spacing and typography audit, six sections (2027-01-02, UI/UX Lead, UI/UX)

Method, stated honestly: fresh code read on live `dev`
`9d980dabf4380bc05f26b86867f68f3df13a96a0` (`tokens.css`,
`enterprise.css`, `meshtabs.js`, `app.js`, `index.html` under
`internal/panel/`). No live panel, no new screenshot, no Iran test
server was run for this task; every verdict below is a code verdict,
not a visual one. QA-accepted screenshots stay 23/109, phase 1
53/56, no final visual sign-off (that is TW-UIUX-09). Denominator
of this audit: **6/6 sections**, each judged at narrow width
(375px phone and the ≤640/≤760/≤799px breakpoints the code itself
defines) on row density, spacing, font size/weight, text truncation
and horizontal scroll. Sorting stays banned in all six sections
(fixed order); nothing here reintroduces it.

### 34.1 Shared baseline the six sections inherit

- Tokens: `--ent-tbl-fs: var(--fs-body)` = 13px desktop, **15px at
  ≤640px** (`--fs-body: 0.9375rem` phone bump); header
  `--ent-tbl-head-fs: var(--fs-caption)` = 12px, weight 500;
  cell padding `--ent-tbl-py: 8px` / `--ent-tbl-px: 12px`
  (compact density: py 4px only); code/mono cells 12px;
  project-wide minimum font 12px.
- `table.ent-tbl` cells are `white-space: nowrap` by default and
  `.ent-tbl-wrap` is `overflow: auto; max-height: min(60dvh, 520px)`,
  so any table without a stacking rule scrolls horizontally inside
  its wrap at 375px instead of reflowing. That is contained (the
  page itself does not scroll sideways) but it is not acceptance:
  primary identity/status/action columns must be visible without
  horizontal scrolling at 375px.
- The one shared stacking pattern is `.ent-tbl.ent-stack` at
  ≤640px (thead hidden, rows become blocks, `td::before` shows
  `attr(data-label)` at 12px/700 uppercase, cell padding 3px 0,
  row padding 10px 12px). Today exactly **one** table uses it
  (the error list in `app.js`, 3 `data-label` cells); agents,
  topologies, tunnels and benchmark each rolled their own variant
  or none, which is the root inconsistency this audit closes.
- Truncation rule for every section: identity text (name, key, IP,
  endpoint) truncates with ellipsis + `title`/accessible full value,
  never pushes the row wider; numeric cells keep tabular numerals
  and never truncate; status is dot + text, never colour alone;
  no visible text below 12px anywhere in a table.

### 34.2 Per-section verdicts (6/6)

| # | Section | Narrow behaviour in code today | Verdict | Exact fix required (owner) |
|---|---|---|---|---|
| 1 | dashboard | No `ent-tbl` on the main surface; KPI cards + fleet cards. `.fleet-grid` is `minmax(min(250px,100%),1fr)`, 1 column ≤640px; `.fl-name`/`.fl-ip` ellipsis with `min-width:0` guards; `.fl-stats` fixed 3 columns, 12px labels / 12px values | **Pass in code** (shot still owed) | None for density/type. Keep: 1 column ≤640px, name/IP ellipsis, stats 3-up never wraps to 2+1. Frontend #1 only re-proves it in the 375 populated shot; do not add a table to dashboard |
| 2 | agents | 8 columns (agent, state, last connection, role, version, arch, topologies, actions), plain `ent-tbl`, **no `ent-stack`, no `data-label`** (`meshtabs.js` has 0 `data-label`); nowrap cells in an auto-overflow wrap | **Fail** | Frontend #2: adopt the shared stack at ≤760px — add `ent-stack` (or the §34.3 unified rule) and a `data-label` on every cell from the same i18n keys as the headers (`agentCol`, `stateCol`, `agLastConn`, `agRoleH`, `versionCol`, `archCol`, `agToposH`, `agActs`); identity cell keeps name 15px/650 + secondary ID/IP line 12px ellipsis; actions row keeps ≥44px touch targets and never scrolls off. No column may be dropped at 375px, only stacked |
| 3 | topologies | Custom grid table (`.topo-list-table`, 7 tracks: name, status 150px, tunnels 90px, foreign 1.45fr, iran 1.45fr, 28px, actions 136px; row min-height 76px; 12px base). ≤799px it already stacks: thead hidden, row 1 column, each cell `86px label + 1fr value` via `attr(data-label)`, padding 16px | **Pass in code, two defects** | Frontend #1/#2: (a) header weight 650/uppercase/letter-spacing .07em vs shared header 500 sentence-case — align to §34.3 (RTL already resets spacing/case, LTR does not); (b) 76px row min-height + 16px stacked padding makes a 3-topology list very tall at 375px — stacked row padding 12px, label column 76px, keep 44px action targets. Verify every rendered cell actually carries `data-label`; an unlabelled cell at ≤799px is a reject |
| 4 | tunnels | 9 columns, tightened (`--ent-tbl-px: 8px`, cells wrap, key ellipsis `max-width: min(120px,22vw)` + title, path chip chain nowrap with ellipsis). Custom stack ≤760px: card rows, `td` flex space-between, label from `attr(data-l)` at 12px. But sub-12px text exists: `.mtb-tuside-tx .mtb-muted` 11px, `.mtb-topobadge` 11px (after an 11.5px rule), side name 12.5px | **Partial — fail on type floor** | Frontend #2: raise every table text to ≥12px (muted side line 12px, topology badge 12px, delete the dead 11.5px rule); rename `data-l` to the shared `data-label` so one stacking rule serves all sections (keep the flex card layout, it is better than block stack for 9 fields); stacked label must not shrink (`flex:none` already) and value must `min-width:0` + ellipsis so the path chain cannot overflow 375px; D7/D30 numeric cells keep tabular numerals, max-width 96px wrap rule stays |
| 5 | cores | Card grid, not a table: `.eng-grid` 3 → 2 (≤1240px) → 1 (≤760px) columns, card name 14.5px, gap 12px, actions end-aligned. Detail sub-tables (`ctun-tbl`, `art-tbl`, `chk-tbl`) are plain `ent-tbl` with no stack rule | **Pass for the grid, fail for detail tables** | Frontend #2: grid unchanged except name 14.5px → `--fs-body` token (15px phone / 13px desktop) so cores match table type; detail tables get `ent-stack` + `data-label` on every cell at ≤640px exactly like agents, mono cells stay 12px and wrap (`overflow-wrap:anywhere`) instead of forcing horizontal scroll. Card actions keep ≥44px targets at 375px |
| 6 | benchmark | Two result tables (core benchmarks 9 cols; method history 10 cols) with `.bench-results { min-width: 620px }` inside the scroll wrap — guaranteed horizontal scroll at 375px and at 768px portrait with sidebar; no stack, no `data-label`; note/error cell nowrap | **Fail** | Frontend #1: remove the blanket 620px floor at ≤760px and stack both tables (`ent-stack` + `data-label` per column: Method, Status, Source, Loss, Jitter, RTT, Goodput, Rank, Note / Layer, Transport, IP, Reachability, Latency, Throughput, PMTU, Score, Error); numeric results (loss/jitter/RTT/goodput/score) stay tabular, end-aligned in table mode, start-aligned stacked; Note/Error wraps, never truncates silently; method name is the stacked card title (15px/650). Above 760px the 620px floor may stay only if the wrap shows a visible scroll affordance and the first column stays pinned |

Count: **6/6 sections audited; 1 pass (dashboard), 1 pass with
defects (topologies), 1 partial (tunnels), 3 fail (agents, cores
detail, benchmark)** — all code verdicts on `dev` `9d980dab`, none
of them a screenshot pass.

### 34.3 The one narrow-table standard Frontend #1/#2 implement

1. Breakpoint: stacking at **≤760px** for every inventory table
   (agents, tunnels, benchmark, cores detail); topologies keep
   ≤799px only until their grid is migrated, then join 760px.
   Between 761–1024px tables stay tabular with px padding 8px and
   identity-column ellipsis; no horizontal page scroll at any width.
2. Markup contract: every `td` carries `data-label` with the exact
   header i18n string (same key, FA/EN); no `data-l`, no hardcoded
   label, no unlabelled cell. Stacked label: 12px, weight 700,
   `--dim`, sentence case in FA (uppercase transform LTR-only,
   letter-spacing 0 in RTL).
3. Type: body cell 15px phone / 13px desktop (`--fs-body`), header
   12px/500, identity 15px/650 with 12px secondary line, mono/IP/key
   12px, badge/status text 12px/600. **Nothing below 12px** — a
   grep for `font-size:11` / `11.5px` in table CSS must return 0.
4. Density/spacing: table mode py 8px / px 12px (tunnels px 8px
   allowed), compact py 4px; stacked row padding 12px, field gap
   6px, label-to-value gap 12px; row separators 1px `--ln`, last
   row none; skeleton rows match final stacked height (no layout
   shift between loading and populated at 375px).
5. Truncation: identity/key/IP ellipsis + `title` + accessible
   name with the full value; error/note text wraps; numbers never
   truncate and keep `font-variant-numeric: tabular-nums`;
   status dot + text always together.
6. Touch/actions: every row action ≥44px tall at ≤760px, actions
   visible without horizontal scroll, destructive action keeps its
   danger styling and confirm dialog; focus outline 2px
   `--ent-focus`, never clipped by the wrap.
7. Scroll: horizontal scroll inside `.ent-tbl-wrap` is allowed
   only above 760px for genuinely wide comparison tables, with
   `tabindex="0"`, `role="region"` and a localised `aria-label`
   (already present on agents/tunnels/benchmark wraps — keep it,
   add it where missing); at ≤760px `scrollWidth == clientWidth`
   for every table wrap is the acceptance test.

### 34.4 Acceptance evidence (for QA, per section)

For each of the 6 sections: populated 375px FA dark + EN light
shots from the official 109 runner showing the stacked/card form
with all fields labelled, plus a DOM assert per table
(`data-label` count == cell count, no `font-size < 12px` in table
subtree, wrap `scrollWidth == clientWidth` at 375px). A section is
accepted only when its shot is QA-accepted; this section specifies
the target and claims no pass. Owners: agents/tunnels/cores
Frontend #2, dashboard/benchmark Frontend #1, topologies shared
#1/#2, runner DevOps, verdict QA, copy/acceptance UI/UX. Tests run
for this task: document/count checks only (6/6 sections, column
counts 8/7/9/9/10 read from code, `data-label` census: `app.js` 3,
`meshtabs.js` 0, `index.html` 0). Not run, explicit: live panel,
new screenshots, Iran test server, any code change — specification
only, no new PR, this existing PR to `dev` only, never `main`.

## 35. TW-UIUX-40 — unified status badges for agents/tunnels/cores: semantic colour, FA/EN, RTL/LTR (2027-01-02, UI/UX Lead, UI/UX)

Basis: code read on live `dev` `9d980dab` (`base.css` `.badge`,
`enterprise.css` `.ent-st`/`.topo-state-pill`, `tokens.css` status
tokens) + the binding `badge.*` 15 exact texts (§14) + hue-202
contrast audit (§32). No live panel/screenshot/Iran server run, no
final visual sign-off (23/109, phase 1 53/56). Denominator:
**15/15 `badge.*` states**, each assigned to exactly one semantic
class and to the entities that may show it. Wiring is still 0/15 in
code (labels are hardcoded, not registry-driven) — this section is
the executable spec that closes that, not a claim it is done.

### 35.1 One component, five semantic classes

There is exactly one status-badge component: `.badge` (inline-flex,
gap 6px, padding 3px 10px, radius 999px, 12px/600, line-height 1.6,
1px border, nowrap) with a 6px `currentColor` dot. `.ent-st`
(dot + text, no pill) and `.topo-state-pill` are the same semantics
in other surfaces and must use the same class mapping below; no
fourth badge dialect may be added. Semantic classes and tokens:

| Class | Meaning | Dark text / tint | Light text / tint | Fill (white text) |
|---|---|---|---|---|
| `ok` | healthy, running, completed | `--ok #22c55e` on 12% tint | `--ok #166534` on 12% tint | `--ok-fill #047857` |
| `warn` | degraded, stale, outdated, checking/pending attention | `--wr #eab308` on 12% tint | `--wr #854d0e` on 12% tint | `--wr-fill #a16207` |
| `err` | down, revoked, failed | `--er #f87171` on 12% tint | `--er #b91c1c` on 12% tint | `--er-fill #b91c1c` |
| `info` | neutral identity/info (engine, role, topology name) — never a health state | `--info #38bdf8` on 12% tint | `--info #075985` on 12% tint | `--info-fill #0369a1` |
| `dim` | unknown, unmeasured, not installed, stopped, no tunnels | `--mu #a1a1aa` on `--sunk` | `--mu #52525b` on `--sunk` | none (never filled) |

Contrast, computed WCAG 2.x for this task (text on its own 12%
tint over card `--s1`; white on fill): dark ok 6.86, warn 7.91,
err 5.78, info 7.20; light ok 5.93, warn 5.72, err 5.28, info
6.25; white on ok-fill 5.48, wr-fill 4.92, er-fill 6.47, info-fill
5.93 — **all ≥4.5:1**, consistent with §32 (hue-202 accent is not
a status colour and must never be reused for ok/info states).
Badge borders are the 30–35% mixes (`--ok-badge-b` etc.) and are
decoration only (§32.2): the badge is identified by dot + text,
never by border or colour alone. The ok dot glow
(`box-shadow 0 0 6px 70%`) is dark-theme decoration; it must not
pulse except `.ent-st.on`, which already stops under
`prefers-reduced-motion`.

### 35.2 The 15 states — text, class, where each may appear

| Key | FA | EN | Class | agents | tunnels | cores |
|---|---|---|---|---|---|---|
| `badge.healthy` | سالم | Healthy | `ok` | ● online+fresh | ● up | ● running+current |
| `badge.degraded` | کاهش‌کیفیت | Degraded | `warn` | ● partial/stale-ish | ● loss/latency degraded | ● running with warnings |
| `badge.down` | قطع | Down | `err` | ● offline | ● down | ● failed to start |
| `badge.checking` | در حال بررسی | Checking | `warn` | ● probe in flight | ● health check running | ● install/check running |
| `badge.pending` | در انتظار | Pending | `warn` | ● enrol/apply queued | ● apply queued | ● install queued |
| `badge.running` | در حال اجرا | Running | `ok` | — | — | ● process running |
| `badge.completed` | تکمیل‌شده | Completed | `ok` | — | — | ● install/update finished |
| `badge.stopped` | متوقف | Stopped | `dim` | — | ● administratively disabled | ● stopped by operator |
| `badge.unknown` | نامشخص | Unknown | `dim` | ● no data yet | ● no probe result | ● state unreadable |
| `badge.unmeasured` | سنجش‌نشده | Unmeasured | `dim` | — | ● never probed | — |
| `badge.not_installed` | نصب‌نشده | Not installed | `dim` | — | — | ● core absent |
| `badge.outdated` | قدیمی | Outdated | `warn` | ● agent version behind | — | ● core version behind |
| `badge.stale_age` | کهنه · {age} | Stale · {age} | `warn` | ● last-seen too old | ● probe result too old | — |
| `badge.revoked` | باطل‌شده | Revoked | `err` | ● credential revoked | — | — |
| `badge.no_tunnels` | بدون تانل | No tunnels | `dim` | ● agent in no topology | — | — |

Rules that bind Frontend #1/#2: (1) `stopped`/disabled is `dim`,
never `err` — an operator action is not a failure; the disabled
reason text (U4) sits beside the badge, not inside it. (2)
`unknown`/`unmeasured` are `dim`, never `warn` — absence of data
must not look like degradation, and a section full of `unknown`
is a seed/data failure, not a badge pass. (3) `checking`/`pending`
are `warn` with a static dot (spinner only in the row-action area,
§33 loading rules); they must resolve to a terminal badge, never
persist. (4) «کهنه» is only `badge.stale_age` with a real age;
«قدیمی» is only version lag. (5) Engine/role/topology identity
chips stay `info`/`dim` and never borrow ok/warn/err.

### 35.3 RTL/LTR and layout behaviour

- Dot is inline-start (flex order, no physical left/right); in RTL
  the dot sits right of the text automatically — no transform, no
  mirrored icon. Badge text is one registry string; `{age}` and any
  number render in `<bdi>`/tabular numerals so FA text with Latin
  digits never reorders (e.g. «کهنه · 5m»).
- FA labels: no uppercase transform, letter-spacing 0; EN labels:
  sentence case as tabled, no uppercase. Font 12px/600 both
  languages — badge text below 12px is a reject (tunnels 11px
  spans, §34, must rise to 12px).
- Badges never wrap internally (`nowrap`) and never truncate; if
  space is short the row stacks (§34) instead of shrinking the
  badge. In stacked/card mode the badge aligns inline-start.
- A badge is not a button: if it is clickable (topology name chip)
  it is a real `<button>` with ≥44px touch height at ≤760px,
  focus ring 2px `--ent-focus`; status badges themselves are
  non-interactive text with the state also in the row's accessible
  name, so screen readers never rely on colour.

### 35.4 Implementation contract + acceptance

Frontend #2 (agents/tunnels/cores lists) and Frontend #1 (shell,
dashboard reuse): render every status through one helper that maps
state → `badge.*` key + semantic class from §35.2; delete hardcoded
status strings; a grep for status text outside the registry must
return 0, and `badge.*` wiring goes 0/15 → 15/15. No new colour
literals: only the tokens in §35.1. Acceptance per entity: populated
375px FA dark + EN light and 1440px shots from the official 109
runner showing at least ok + warn + err + dim badges with exact
registry text (seed must produce the mix; all-unknown is a reject),
plus DOM assert badge font-size ≥12px and class ∈
{ok,warn,err,info,dim}. QA verdict separate; this section claims
no visual pass. Tests run: contrast computation (13 pairs above,
all ≥4.5:1) and code census only. Not run, explicit: live panel,
screenshots, Iran test server, code change. No new PR; this
existing PR to `dev` only, never `main`.

## 36. TW-UIUX-41 — unified empty states, six sections: no-data vs filter-no-result (2027-01-02, UI/UX Lead, UI/UX)

Local spec only, **no fresh GitHub read** (rate limit + manager order;
basis is the local code snapshot from TW-UIUX-39: `stateEmpty()` /
`.ent-empty` / `STATE_COPY` 69 keys, §15/§18/§19 exact copy, §33
empty/error/loading). Old evidence is not presented as fresh and
**no final visual sign-off** is claimed (QA-accepted screenshots stay
23/109, phase 1 53/56). Denominator, explicit: **6 sections**
(dashboard, agents, topologies, tunnels, cores, benchmark) ×
**2 empty kinds** = **12 empty states**; the filter-no-result kind
applies to the 5 list sections (agents, topologies, tunnels, cores,
benchmark — cores/benchmark only where a filter/search control
exists) and dashboard instead has the distinct chart range-empty
(§33, G4), so the executable count is **6 no-data + 5
filter-no-result + 1 chart range-empty = 12**. Empty ≠ error ≠
loading ≠ true-zero ≠ partial, in copy and visually.

### 36.1 The one component and the two kinds

Exactly one empty component exists: `.ent-empty` (1.5px dashed
`--ln2` border, `--r-md`, padding `--sp-6 --sp-4`, centred grid,
`--sunk` background; compact `.ent-empty-sm` 16px 12px for
in-card/widget use), rendered only through `stateEmpty({copyKey,
actionKey, actionLabel, compact})` / `entEmpty()` with copy only
from the single `state.*` registry via `stateCopy()` (SC9; no
hardcoded or parallel synonym text — the hardcoded empties still in
code, e.g. logs/errors/traffic-range strings, are defects to migrate
to registry keys, not a second dialect). Structure, fixed order:
icon tile → title `<b>` (`--tx`, `--fs-h4`) → description
(`--dim`, max 46ch) → at most one action button
(`.quantum-btn-secondary.u-btn-30`, `data-state-action`). Region is
`role="status"`, never steals focus, announced once per state
change; poll/refresh never re-announces an unchanged empty. RTL fa /
LTR en with logical properties; title/description ≥12px, contrast
per §32; no layout shift vs the populated surface (same container,
heading and toolbar stay visible).

The kind is decided **only by the unfiltered total**, never by the
filtered count alone:

- **No-data (`empty`)**: unfiltered total = 0. The section has
  nothing yet; the one action is the section's create/connect CTA
  (same label and destination as the header CTA — one entry, never
  two competing buttons). Icon: the shared inbox outline
  (`ST_ICO_EMPTY`, 22px stroke 1.6 in the 38px `--s2`/`--ln` tile,
  `--mu`, `aria-hidden="true"`) — identical in all six sections;
  per-section icon variants are not added, the title carries the
  section identity. Count reads honestly 0; no fake totals, no
  `N/A`, no placeholder rows/nodes/results.
- **Filter-no-result (`no_results`)**: unfiltered total > 0 and
  filtered count = 0. Copy is always the shared
  `state.shared.no_results.*`, never the section empty copy, and the
  one action is always Clear filters
  (`state.shared.clear_filters`), which resets search + all filters
  in place, preserves page/scroll, and restores the populated list
  without reload. **No create/connect CTA inside this state.** Icon:
  magnifier-with-× outline in the same tile/`--mu` treatment
  (decorative, `aria-hidden`), visually distinct from the inbox so
  the two kinds are told apart before reading; where the current
  `entEmpty()` still shows the inbox icon for filtered agents, that
  is the wiring gap to close. The active filter/search controls stay
  visible above the state so the user sees why the list is empty.
- A section with total > 0 and filtered > 0 shows data, never an
  empty block; a fetch failure shows error (`role="alert"`, Retry),
  never either empty kind; first load shows skeleton, never an
  empty flash.

### 36.2 The 12 states — exact copy, icon, next user action

| # | Section / kind | Registry keys + exact FA / EN | Icon | Next user action (one) | Owner |
|---|---|---|---|---|---|
| 1 | dashboard no-data | `state.dashboard.empty.*` هنوز داده‌ای نیست / "No data yet" + ترافیک و وضعیت پس از اتصال اولین ایجنت اینجا نمایش داده می‌شود. / "Traffic and status will appear here once the first agent connects." | inbox | افزودن ایجنت / Add agent (`state.shared.add_agent`, `data-state-action="addagent"`); per-widget compact empty, not banner-only (3.3.2), chart area chart-empty, axes not faked | Frontend #1 |
| 2 | dashboard chart range-empty | range-aware chart copy (G4): no traffic in selected range ≠ no-data; never "No data yet" over a populated panel | inbox, compact | Change time range (range control stays); no Add-agent CTA | Frontend #1 |
| 3 | agents no-data | `state.agents.empty.*` هنوز ایجنتی نیست / "No agents yet" + اولین ایجنت را اضافه کنید تا اتصال و ترافیک آن را ببینید. / "Add your first agent to see its connection and traffic." | inbox | افزودن ایجنت / Add agent (opens wizard) | Frontend #2 table + #1 shell |
| 4 | agents filter-no-result | `state.shared.no_results.*` نتیجه‌ای پیدا نشد / "No results found" + جستجو یا فیلترها را تغییر دهید تا موارد بیشتری ببینید. / "Try a different search or clear the filters to see more." | magnifier-× | پاک‌کردن فیلترها / Clear filters; no Add-agent CTA | Frontend #2 |
| 5 | topologies no-data | `state.topologies.empty.*` هنوز توپولوژی‌ای نیست / "No topologies yet" + با افزودن ایجنت‌ها، نقشهٔ اتصال‌ها اینجا ساخته می‌شود. / "The connection map will be built here once agents are added." | inbox | افزودن ایجنت / Add agent (built from agents; no Create-topology CTA in empty, §18.2); no fake nodes/edges | Frontend #1 |
| 6 | topologies filter-no-result | `state.shared.no_results.*` (same exact text as #4) | magnifier-× | Clear filters; graph selection/zoom preserved | Frontend #1/#2 |
| 7 | tunnels no-data | `state.tunnels.empty.*` هنوز تانلی نیست / "No tunnels yet" + اولین تانل را بسازید تا مسیر ترافیک مشخص شود. / "Create your first tunnel to route traffic." | inbox | ساخت تانل / Create tunnel (`state.tunnels.empty.action`, same label as header CTA); disabled-reason (U4) is separate from empty | Frontend #1 |
| 8 | tunnels filter-no-result | `state.shared.no_results.*` (same exact text as #4) | magnifier-× | Clear filters; no Create-tunnel CTA | Frontend #1 |
| 9 | cores no-data | `state.cores.empty.*` هنوز کوری نصب نشده است / "No cores installed yet" + یک کور نصب کنید تا تانل‌ها بتوانند اجرا شوند. / "Install a core so tunnels can run." | inbox | نصب کور / Install core (`state.cores.empty.action`); installing/checker-fail are separate specials, not empty | Frontend #2 |
| 10 | cores filter-no-result | `state.shared.no_results.*` (same exact text as #4), only where a filter exists | magnifier-× | Clear filters; no Install-core CTA | Frontend #2 |
| 11 | benchmark no-data | `state.benchmark.empty.*` هنوز نتیجهٔ بنچمارکی نیست / "No benchmark results yet" + بنچمارک را اجرا کنید تا پروتکل‌ها مقایسه شوند. / "Run a benchmark to compare protocols." | inbox | اجرای بنچمارک / Run benchmark (`state.benchmark.empty.action`, same label as wizard run control; cost/time confirm first); empty history `[]` never rendered as fake zero results | Frontend #1 |
| 12 | benchmark filter-no-result | `state.shared.no_results.*` (same exact text as #4), only where a filter exists | magnifier-× | Clear filters; no Run-benchmark CTA; `partial_error` stays a distinct state | Frontend #1 |

### 36.3 Wiring contract and acceptance

Current wiring in the local snapshot, counted honestly: dashboard
no-data wired compact via `stateEmpty({copyKey:
'state.dashboard.empty', actionKey: 'addagent'})` (banner-level;
per-widget still incomplete), agents no-data + filter-no-result
wired via `entEmpty()` in the table (filtered icon still inbox —
gap), topologies/tunnels/cores/benchmark empty copy defined in the
69-key registry with section wiring still to verify in code. This
section is the executable spec that closes that, not a claim it is
done. Frontend #1/#2 implement per row: decide kind from unfiltered
total in the loader, render only through `stateEmpty`/`entEmpty`
with `copyKey`, one action with `data-state-action`, delete
hardcoded empty strings outside the registry (grep = 0), no new
icon dialect beyond inbox vs magnifier-×. Acceptance per state:
1440-dark-fa + 375-light-en shots in the official 109 (empty E2
already accepted 12/12 as shots; filter-no-result has no shot yet
and is **without evidence**, never passed), DOM assert for
`role="status"`, registry key, icon kind and exactly one action,
keyboard reachability of the action, Clear filters restoring the
populated list in place. QA verdict per shot is separate; green CI
alone is not acceptance; merge with CEO Muse, PRs only to `dev`.

Not executed, explicit: no fresh GitHub read, no live panel, no new
screenshot, no Iran test server, no code change, no copy-wiring
verification beyond the local snapshot. Specification only, not a
visual acceptance verdict.

## 37. TW-UIUX-42 — unified loading skeletons + error display, six sections, official 109 (2027-01-02, UI/UX Lead, UI/UX)

Local spec only, **no fresh GitHub read** (rate limit + manager order;
basis is the local TW-UIUX-39 code snapshot: `.ent-skel`/`skel()`,
`.dash-loading`, `stateError()`/`entError()`, `STATE_COPY` 69 keys,
§15/§18/§19/§33). Old evidence is not presented as fresh and **no
final visual sign-off** is claimed (QA-accepted screenshots stay
23/109, phase 1 53/56). Denominator, explicit: **6 sections**
(dashboard, agents, topologies, tunnels, cores, benchmark) ×
**2 states** (loading skeleton, error) = **12 states**, shot as
L2 + Err2 (1440-dark-fa + 375-light-en) = **24 of the official
109**. Evidence today, counted honestly per §33/TW-QA-151: **error
10/12 shots accepted** (topologies Err2 blocked, T4), **loading
0/12 accepted** (6 rejected + 6 failed) — every loading state below
is **without accepted evidence**, never passed. Loading ≠ empty
(§36) ≠ error ≠ pending/refresh-over-data ≠ row-spinner.

### 37.1 One skeleton system, fixed dimensions, 0px shift

Exactly one skeleton primitive: `.ent-skel` (background `--sunk`,
radius `--r-sm`, min-height 14px, shimmer `::after` gradient
transparent → `color-mix(--tx 9%)` → transparent, `entShimmer`
1.4s ease-in-out infinite), composed only through `skel(n)` (n bars
of 14px, grid gap 8px) or the dashboard in-place variant
`.dash-loading` (value/label blocks masked at their final size,
chart block `--sunk` at final chart height 240px, 180px ≤640px).
No second skeleton dialect, no spinner-as-page-loading (`.ent-spinner`
16px is row/form pending only), no blank page, no empty-state flash
before data resolves. Rules for all six sections:

- **Same box as populated**: skeleton occupies the exact container,
  grid, column widths and block heights the populated surface will
  use; heading, toolbar, search/filter controls stay rendered and
  usable-looking (disabled only with visible reason). Swap to
  populated/empty/error moves no element: **0px layout shift**,
  asserted by comparing container height before/after in the runner.
- **Bar count is fixed per section** (table in §37.3), never
  data-dependent: it must not leak or invent a row count. Table
  sections render skeleton rows at real row height/cell inset
  (`.topo-list-skel` pattern: cell padding `--ent-tbl-py/px`, bar
  14px full cell width).
- **First load only**: refresh/poll over shown data keeps the data
  and uses the pending copy (`state.<section>.pending.*`) + stale
  marking, never a skeleton flash; a section never re-skeletons on
  a timer.
- **Announcement**: region `aria-busy="true"` while loading (removed
  on settle, win or lose), `role="status"` with the section loading
  title as `aria-label` and description sr-only, announced once;
  skeleton bars themselves `aria-hidden`. Focus/scroll never move.
- **RTL/LTR**: bars and grid use logical properties; shimmer travels
  inline-start → inline-end, so in RTL (`dir="rtl"`, fa) the
  `entShimmer` direction is mirrored (`[dir="rtl"] .ent-skel::after`
  reversed keyframe) — a left-to-right shimmer in the fa shot is a
  reject. Text alignment follows direction; no `transform` hacks on
  text.
- **Light/dark**: tokens only (`--sunk` bar, 9% `--tx` shimmer) —
  the same rule resolves in both themes, no new colour literals, no
  pure-white/black bars; skeleton must remain visible against card
  `--s1` in the 375-light-en shot and not glow in 1440-dark-fa.
- **Reduced motion**: `prefers-reduced-motion: reduce` stops
  shimmer and spinner (already in CSS) leaving a static skeleton —
  still a valid, distinguishable loading shot.

### 37.2 One error display, aligned with the API error contract

Exactly one error component: `.ent-empty.ent-error` (`role="alert"`,
border `--er-badge-b`, background `--er-soft`, alert icon tile
`--er`, title `--er`, description `--dim`, optional detail line
`.ent-err-text`, one Retry button) via `stateError()`/`entError()`.
Copy only from the single `state.*` registry (SC9). The display
contract, mapped to what the API layer actually surfaces
(`err.net`, `err.status`, `err.ui.title.{fa,en}`, `err.message`):

| API outcome | Shown copy key | Detail line | Action |
|---|---|---|---|
| Panel unreachable / network failure (`err.net`, offline, `TypeError`) | `state.shared.offline.*` «شما آفلاین هستید» / "You're offline" + «پنل در دسترس نیست؛ اتصال را بررسی و دوباره تلاش کنید.» / "The panel is unreachable — check your connection and retry." | none | Retry |
| Session expired (HTTP 401) | section error title + session-expired description (existing `expired` text) | none | Retry → re-auth flow, never a silent empty |
| Reachable panel, section fetch failed (first load) | `state.<section>.error.*` exact text §37.3 | only `err.ui.title` in active language if present | Retry refetches that surface only |
| Refresh failed over shown data | `state.shared.partial.*` «برخی داده‌ها بارگذاری نشد» / "Some data could not be loaded" + «آنچه نمایش داده می‌شود ممکن است ناقص یا قدیمی باشد.» / "What's shown may be incomplete or out of date."; stale values stay, marked stale, never presented as fresh | only `err.ui.title` if present | Retry |
| Any other failure | section error copy | sanitized first line only, ≤200 chars | Retry |

Hard rules: raw endpoint, HTTP code, stack, token, raw backend JSON
and fake zero/`N/A` data are **never** shown; the detail line is the
API's user-facing `ui.title` (fa/en by active language) or nothing —
`err.message` free text is a fallback to migrate away from, capped
at first line/200 chars and escaped. Error is per-surface: shell,
heading, toolbar and sibling cards stay usable; no page banner
duplicate, no stacked banners, no toast duplicate of the same error.
Retry is a real handler (`data-state-action`/`data-mtb-retry`) that
refetches only that surface, preserves search/filter/page/scroll/
selection/zoom, sets `aria-busy` in flight, and recovers in place
without reload; a Retry that does nothing is a defect, not a state
(benchmark handler is the known blocker). Repeated failure keeps the
same single block. RTL fa / LTR en: icon tile inline-start, text
start-aligned, Retry after description; light/dark via `--er`/
`--er-soft`/`--er-badge-b` tokens only, title+icon+text together —
never colour alone (§32/§35).

### 37.3 The 12 states — skeleton shape, exact copy, owner, evidence

| # | Section / state | Skeleton shape (fixed) / error copy (FA / EN) | Owner | Evidence today |
|---|---|---|---|---|
| 1 | dashboard loading | `.dash-loading` in place: KPI value/label blocks masked at final size + chart block 240px (180px ≤640px); `state.dashboard.loading.*` «در حال بارگذاری داشبورد…» / "Loading dashboard…" + «در حال دریافت آخرین وضعیت سرور و ایجنت‌ها.» / "Fetching the latest server and agent status." | Frontend #1 | L2 rejected/failed — no evidence |
| 2 | dashboard error | `state.dashboard.error.*` «بارگذاری داشبورد ناموفق بود» / "Could not load the dashboard" + «دادهٔ تازه دریافت نشد؛ مقادیر نمایش‌داده‌شده ممکن است کهنه باشند.» / "Fresh data could not be loaded; shown values may be stale." Per-widget error + Retry (3.3.3); stale KPI under banner marked partial, never fresh | Frontend #1 | Err2 accepted; per-widget part unproven by shot alone |
| 3 | agents loading | Skeleton table rows at real row height/column widths, `skel(3)` minimum in table body; `state.agents.loading.*` «در حال بارگذاری ایجنت‌ها…» / "Loading agents…" + «در حال دریافت وضعیت ایجنت‌ها.» / "Fetching agent status." | Frontend #2 + #1 shell | L2 rejected/failed — no evidence |
| 4 | agents error | `state.agents.error.*` «بارگذاری ایجنت‌ها ناموفق بود» / "Could not load agents" + «فهرست ایجنت‌ها دریافت نشد.» / "The agent list could not be loaded." No stale rows as current | Frontend #1/#2 | Err2 accepted |
| 5 | topologies loading | Skeleton list rows (`.topo-list-skel .ent-skel`, 14px bars, cell inset) + graph area reserved 240/200/180px by width; `state.topologies.loading.*` «در حال بارگذاری توپولوژی…» / "Loading topology…" + «در حال دریافت گره‌ها و لینک‌ها.» / "Fetching nodes and links." Managed endpoint continuing must not flash empty | Frontend #1/#2 | L2 failed — no evidence |
| 6 | topologies error | `state.topologies.error.*` «بارگذاری توپولوژی ناموفق بود» / "Could not load the topology" + «نقشهٔ اتصال‌ها دریافت نشد.» / "The connection map could not be loaded." Both managed + legacy failing must surface this, not silent empty; Retry refetches both | Frontend #1 (T4) | Err2 **blocked** — no evidence |
| 7 | tunnels loading | Skeleton rows `skel(5–6)` at row height; whole-list loading ≠ row-spinner (F9 separate); `state.tunnels.loading.*` «در حال بارگذاری تانل‌ها…» / "Loading tunnels…" + «در حال دریافت وضعیت تانل‌ها.» / "Fetching tunnel status." | Frontend #1 | L2 rejected/failed — no evidence |
| 8 | tunnels error | `state.tunnels.error.*` «بارگذاری تانل‌ها ناموفق بود» / "Could not load tunnels" + «فهرست تانل‌ها دریافت نشد.» / "The tunnel list could not be loaded." | Frontend #1 | Err2 accepted |
| 9 | cores loading | Skeleton cards/rows at card height; `state.cores.loading.*` «در حال بارگذاری کورها…» / "Loading cores…" + «در حال دریافت نسخه و وضعیت کورها.» / "Fetching core versions and status." | Frontend #2 | L2 rejected/failed — no evidence |
| 10 | cores error | `state.cores.error.*` «بارگذاری کورها ناموفق بود» / "Could not load cores" + «وضعیت کورها دریافت نشد.» / "Core status could not be loaded." in `#engList .ent-error[role="alert"]`, Retry `data-state-action="cores"` | Frontend #2 | Err2 accepted |
| 11 | benchmark loading | Skeleton summary block + history rows; running-benchmark progress (elapsed time) is a separate pending state, not this skeleton; `state.benchmark.loading.*` «در حال بارگذاری نتایج…» / "Loading results…" + «در حال دریافت آخرین نتایج بنچمارک.» / "Fetching the latest benchmark results." | Frontend #1 | L2 rejected/failed — no evidence |
| 12 | benchmark error | `state.benchmark.error.*` «بارگذاری بنچمارک ناموفق بود» / "Could not load benchmark results" + «نتایج بنچمارک دریافت نشد.» / "Benchmark results could not be loaded." in `#benchWizard .ent-error[role="alert"]`, Retry `data-state-action="benchwiz"` with real handler; `partial_error` distinct, not merged | Frontend #1 | Err2 accepted; partial_error no shot |

### 37.4 Runner/QA acceptance for the 24 shots

Loading shot: hold only the section's exact data endpoint, assert
DOM `aria-busy="true"` + `.ent-skel`/`.dash-loading` present +
registry loading copy before capture; PNG must show skeleton (not
blank, not empty, hash ≠ same section's empty/error shots), shimmer
direction correct for fa RTL, container height equal to populated
(0px shift on release). Error shot: intercept only the exact data
endpoint with the fixture error, assert `role="alert"` + exact
registry title/description + Retry present, no raw endpoint/code/
stack text in DOM, then click Retry with the endpoint restored and
assert in-place recovery without reload. QA verdict per shot is
separate; green CI alone is not acceptance; implementation owners
per row, DevOps runner, QA verdict, UI/UX copy/acceptance; merge
with CEO Muse, PRs only to `dev`, never `main`.

Not executed, explicit: no fresh GitHub read, no live panel, no new
screenshot, no Iran test server, no code change, no wiring
verification beyond the local snapshot. Specification only, not a
visual acceptance verdict.

## 38. TW-UIUX-44 — unified focus-visible / hover / active for controls, six sections (2027-01-02, UI/UX Lead, UI/UX)

Local spec only, **no fresh GitHub read** (rate limit + manager order;
basis is the local TW-UIUX-39 code snapshot: `base.css`,
`enterprise.css`, `quantum-mesh.css`, `tokens.css`, §25 G1–G8, §31,
§36/§37). Old evidence is not presented as fresh and **no final
visual sign-off** is claimed (QA-accepted screenshots stay 23/109,
phase 1 53/56). Denominator, explicit: **6 sections** (dashboard,
agents, topologies, tunnels, cores, benchmark) × **3 interaction
states** (`:focus-visible`, `:hover`, `:active`) = **18 section-state
cells**, over 4 control families (buttons incl. primary/danger/icon;
inputs/select/textarea/search; links/tabs/segmented/row-actions;
clickable rows/cards/graph nodes). Contrast denominator: **8 pairs**
(focus ring × `--bg/--s1/--s2/--s3` × light/dark), computed locally
from token values, not measured in a browser.

### 38.1 One focus system (keyboard), all six sections

Exactly one focus indicator: `outline: 2px solid var(--ent-focus)`
(`--ent-focus: var(--ac)`, hue 202) with `outline-offset: 2px`
(1px for input/select/textarea, −2px only for full-bleed rows/table
headers where an outside ring would be clipped: `.ent-tbl
th[data-sort]`, `.topo-list-row`). Rules, binding for Frontend #1/#2:

- **`:focus-visible` only, never bare `:focus` styling that removes
  the ring.** Mouse/touch activation must not leave a persistent ring;
  keyboard Tab/Shift-Tab, arrow-key roving focus (§31 drawer, tabs,
  segmented, graph) must always show it. Programmatic focus after a
  dialog/drawer opens or closes (§31 K-criteria) counts as keyboard
  focus and shows the ring.
- **Never `outline: none/0` without an equal replacement.** Snapshot
  audit: 41 `:focus-visible` mentions (base 4, enterprise 34,
  quantum-mesh 3), exactly **2 `outline: none`** — SVG `.cl-n` and
  `.cl-e[data-sel]` (cores graph) — both replaced by accent stroke on
  `:focus-visible` (`.cl-n:focus-visible > .cl-n-bg`,
  `.cl-e[data-sel]:focus-visible .cl-e-line`), which is the approved
  pattern for SVG: stroke `--ac`, width ≥2px equivalent, plus the
  selected state must differ from focus (selection = fill/badge,
  focus = stroke) so the two are never confused.
- **Ring is outline, not shadow-only** (forced-colors/high-contrast
  suppresses shadows; already the stated rationale in `base.css`).
  The input focus shadow (`0 0 0 3px color-mix(--ac 18%)`,
  `.quantum-input:focus`) is an addition, never the sole indicator;
  `.eng-search input:focus` / `.ctun-search input:focus` border-only
  changes must keep the global outline on top.
- **Ring never clipped**: scroll containers (`.ent-tbl-wrap`,
  drawer, modal, topology/cores map scroll) keep ≥2px inset or use
  the −2px inside variant; a half-cut ring in the 375 shot is a
  reject. Focus order = visual order in both directions (see §38.4).
- **Disabled ≠ focusable-looking**: `:disabled`/`[aria-disabled]`
  controls take no ring, no hover, no active (already gated with
  `:not(:disabled, [aria-disabled="true"])` on buttons — extend the
  same gate to links/row-actions/segmented), keep the visible
  disabled reason (§17.3/§18.3/§19.3 taxonomy), `cursor: not-allowed`
  only where the control is actually inert.

### 38.2 Focus-ring contrast, computed (light/dark)

`--ac` dark = hsl(202 90% 65%), light = hsl(202 88% 33%). Ring
contrast vs adjacent surface (WCAG non-text minimum 3:1):

| Theme | vs `--bg` | vs `--s1` | vs `--s2` | vs `--s3` |
|---|---|---|---|---|
| Dark | 9.31 | 8.75 | 8.29 | 7.42 |
| Light | 5.38 | 6.02 | 5.77 | 5.48 |

**8/8 pairs ≥ 3:1** — the ring passes on every surface in both
themes with margin. Two binding cautions: (1) on an accent-filled
primary button the ring colour equals the fill (dark 1.00, light
1.26 vs `--ac-fill`), so the 2px offset gap showing the page surface
is load-bearing — offset must never collapse to 0 on primary/danger
filled buttons, and the gap must not be filled by a hover shadow;
(2) accent presets (`data-acc`, §32) re-derive `--ac`, so any preset
whose ring drops below 3:1 on `--s3` in either theme is rejected at
preset level, not patched per section.

### 38.3 One hover / active system, all six sections

Snapshot audit: 151 `:hover` mentions, only **3 `:active`** rules
(global button `scale(0.97)`, terminal keys `translateY(1px)` ×2),
hover gated behind `@media (hover: hover)` in only 9 places. Spec:

- **Hover = surface/border step, never colour-only meaning.**
  Default button/row-action: background one surface step
  (`--s2`→`--sunk`/`--s3`), border `--ln`→`--ln2`; primary:
  `--ac-fill`→`--ac-btn-dark`; danger: error tint 10%→20%; table
  row: `--s2` (dark) / `--s3` (light) on `tr:hover` **and**
  `tr:focus-within` identically, so keyboard and mouse users see the
  same row emphasis; icon/row actions: `--ac` text on `--ac-soft`.
  Hover must not move layout (no size/padding/border-width change),
  must not reveal the only copy of an action (touch has no hover —
  row actions stay reachable/visible at 375, §34), and must not be
  the sole signal of clickability (cursor + affordance at rest).
- **Gate hover to real hover devices**: wrap section hover rules in
  `@media (hover: hover)` (the `.mtb-act` pattern) so a tap on
  375-light-en does not leave a stuck hover state in the shot or in
  use; `:active` gives the touch feedback instead.
- **Active = pressed, immediate, reversible**: buttons
  `transform: scale(0.97)` (existing global rule), inputs/segmented/
  tabs: background one step darker than hover (`--s3`/`--ac-soft`
  deepened) with no transform on text-bearing fields; graph nodes:
  stroke `--ac` at full opacity. Active applies only while pressed,
  never persists as a fake "selected" state — selected/current
  (tab, segmented, nav, graph selection) uses its own persistent
  token (`aria-selected`/`aria-current` + fill), visually distinct
  from both hover and active. Pending/loading buttons (§37) show
  spinner + `aria-busy` and take no hover/active response.
- **Motion**: state transitions ≤200ms on background/border/colour
  only; `transition: all` (base button, 2 token rules) is narrowed
  to those properties so focus-ring appearance is instant, never
  animated in. `prefers-reduced-motion: reduce` already zeroes
  transitions/animations globally — scale/translate active feedback
  becomes colour-only under it, still distinguishable.

### 38.4 RTL/LTR

Ring, offset and hover/active surfaces are direction-neutral by
construction (outline, background) — no mirrored variant needed and
none may be added. What must mirror: focus **order** follows the
inline direction (first Tab target is inline-start in fa RTL),
roving-focus arrow keys invert (ArrowLeft = next in RTL for
tabs/segmented/graph, §25/§31), and any directional hover cue
(chevron shift, drawer edge highlight) flips with `dir`. Latin
identifiers inside fa controls (agent names, IPs, versions) keep
`dir="ltr"` islands (§25) and the ring wraps the whole control, not
the island. A ring/hover that only works in one direction is a
reject in the other direction's shot.

### 38.5 Per-section cells (18) — controls and owner

| # | Section | Focus-visible must cover | Hover/active notes | Owner |
|---|---|---|---|---|
| 1 | dashboard | range/segmented, chart legend toggles, KPI card links, refresh | KPI hover = surface step only, no lift/shadow growth | Frontend #1 |
| 2 | agents | search, filter segmented, row actions, add wizard fields, DD1 drawer controls (§31) | row hover = focus-within row; drawer close ring unclipped | Frontend #1 |
| 3 | topologies | list rows (−2px ring), graph nodes/edges (stroke pattern), wizard fields | node hover brightens, focus stroke distinct from selected fill | Frontend #1 |
| 4 | tunnels | search/select (border+outline), row actions, edit dialog fields, weight input | disabled-reason controls: no hover/active (§18.3) | Frontend #1 |
| 5 | cores | card actions, `.cl-n`/`.cl-e` SVG focus stroke, search | SVG hover stroke = focus stroke; selected ≠ focused | Frontend #2 |
| 6 | benchmark | wizard steps, run/cancel, history rows, Retry (§37 blocker) | running state: no hover/active on disabled run; cancel danger hover tint | Frontend #1 |

Each cell passes only with: keyboard-only traversal reaching every
control with a visible unclipped ring in fa-RTL dark and en-LTR
light, hover gated to `(hover: hover)`, active feedback on press,
disabled controls inert in all three states, and QA evidence (DOM
`:focus-visible` assert + PNG), not code reading alone.

### 38.6 QA acceptance

Runner/QA: Tab through each section at 1440-dark-fa and 375-light-en
(375: keyboard via external/emu, hover absent — assert no stuck
hover after tap), assert computed outline `2px solid` + offset on
the focused control (SVG: accent stroke), screenshot one focused
primary button (offset gap visible), one focused input, one focused
graph node per applicable section; contrast pairs §38.2 re-derived
if tokens/presets change. QA verdict separate; green CI alone is not
acceptance; implementation Frontend #1/#2 per row, DevOps runner,
QA verdict, UI/UX acceptance; merge with CEO Muse, PRs only to
`dev`, never `main`.

Not executed, explicit: no fresh GitHub read, no live panel, no
browser/keyboard run, no new screenshot, no Iran test server, no
code change. Contrast is computed from local token values, not
measured on rendered pixels. Specification only, not a visual
acceptance verdict.

## 39. TW-UIUX-45 — numbers, dates, percent and units consistency, six sections, fa-RTL/en-LTR (2027-01-02, UI/UX Lead, UI/UX)

Local audit/spec only, **no fresh GitHub read** (rate limit + manager
order; basis is the local TW-UIUX-39 code snapshot `app.js` +
`meshtabs.js`, §25, §34, §38). Old evidence is not presented as fresh
and **no final visual sign-off** is claimed (QA-accepted screenshots
stay 23/109, phase 1 53/56). Denominator, explicit: **6 sections**
(dashboard, agents, topologies, tunnels, cores, benchmark) × **5
value kinds** (count/integer, decimal/percent, bytes/rate,
date/time, duration/relative) × **2 locales** (fa-RTL, en-LTR) =
**60 cells**, all governed by the one registry in §39.2 — no section
formats a value its own way.

### 39.1 Audit findings in the snapshot (counts, not impressions)

- **Locale-less formatting: 9 call sites in `app.js`** use the
  browser/host locale instead of the UI language
  (`toLocaleTimeString()` ×4 incl. dashboard checked-at and
  watchdog saved/done, `toLocaleDateString()` ×3, bare
  `toLocaleString()` ×2 for conntrack/packets). On an en host the fa
  shot shows Gregorian/Latin dates; on a fa host the en shot shows
  Jalali — the official 109 shots become host-dependent. `meshtabs.js`
  is consistent (`isFa() ? 'fa-IR' : 'en-US'`, 8 sites) and is the
  pattern to keep. 3 further sites pass `document.documentElement.lang`
  (correct source, keep).
- **Two calendars inside en**: `meshtabs fmtDate` renders en as
  `en-US-u-ca-persian-nu-latn` (Jalali, Latin digits, Asia/Tehran)
  while every other en date is Gregorian `en-US`. Same panel, two
  en calendars — a user cannot tell which is shown. Per §3/Q4 the
  calendar follows the dashboard verdict, never host defaults:
  **fa = Jalali (`fa-IR`), en = Gregorian (`en-US`)** everywhere,
  billing month excepted only where explicitly labelled Jalali.
- **Timezone**: only `fmtDate` pins `Asia/Tehran`; all other
  date/time rendering uses the viewer's browser timezone silently.
  Spec: absolute timestamps render in the panel timezone with the
  zone shown once per surface (header/footer), never mixed per cell.
- **Four byte formatters, three precisions**: `formatBytes`
  (B–GB only, `parseFloat(toFixed(1))` — ≥1 TB overflows the unit
  list), `fmtGB`/`fmtRate` (B–TB, 1 decimal), `fmtTot` (MB floor,
  GB integer ≥100, TB), `meshtabs bytes` (0 decimals ≥100). Same
  value, different text per section. All divide by 1024 but label
  KB/MB/GB — keep the established labels (do not rename to KiB in
  phase 1), one precision rule (§39.2).
- **Digits**: 101 `toFixed` sites emit Latin digits in both
  languages; Persian digits appear only inside `fa-IR` dates.
  Percent is ASCII `%` in both languages (0 uses of `٪`), durations
  are Latin `d/h/m` in both. Mixed digit systems inside one fa
  screen (Jalali date in Persian digits beside Latin-digit counts)
  is the current state — §39.2 fixes one rule per value kind.
- **Missing-value rendering is mostly right**: `—` for
  null/NaN in `bytes/num/pct/dur/fmtDate/ago`; keep it, and never
  render `0`, `NaN`, `Invalid Date` or ISO strings as a fallback
  (`fmtDate` catch returns `toISOString()` — replace with `—`).

### 39.2 One formatting registry (binding, Frontend #1/#2)

Exactly one module, keyed by UI language only (`currentLang` /
`isFa()`), never host locale; sections call it, never
`toLocale*`/`toFixed` directly (grep gate in QA, §39.4):

| Kind | fa-RTL | en-LTR | Precision / rule |
|---|---|---|---|
| Count/integer | `fa-IR` grouping, Persian digits | `en-US` grouping | 0 decimals; ≥10,000 grouped both |
| Decimal | `fa-IR` decimal separator `٫` | `.` | 1 decimal default, 2 only latency ms |
| Percent | Persian digits + `٪` before-number placement per fa convention, value LTR-island | `42.5%` | 1 decimal; 0/100 exact, never `100.0%` |
| Bytes | Latin-digit value + unit, LTR island (`1.5 GB`) | same | 1024-based, B/KB/MB/GB/TB; 0 dec ≥100 or B, else 1 dec; `0 B` only for true zero, `—` for unknown |
| Rate | same island, `KB/s` etc. | same | as bytes; ping `ms` integer, loss as percent |
| Date | Jalali `fa-IR`, medium | Gregorian `en-US`, medium | panel timezone, zone labelled once per surface |
| Time | `fa-IR` HH:MM 24h | `en-US` HH:MM 24h | seconds only live/checked-at stamps |
| Duration | registry words (روز/ساعت/دقیقه) | `d/h/m` | two largest units max (`2d 3h`) |
| Relative | `Intl.RelativeTimeFormat('fa')` | `('en')` | `numeric:'auto'`; absolute date in title/tooltip |

Rationale for the digit split: counts/percent/dates are prose and
follow the language; bytes/rate/IP/port/version are technical
identifiers and stay Latin-digit LTR islands in both languages
(§25, §38.4) so values compare across screenshots. A value is never
half-converted. Numbers inside registry copy (`state.*`, SC9) are
formatted by this registry and interpolated, never baked into the
copy strings.

### 39.3 Per-section cells (60) — what must use the registry

| Section | Counts | Decimal/% | Bytes/rate | Date/time | Duration/relative | Owner |
|---|---|---|---|---|---|---|
| dashboard | agent/tunnel totals | CPU/mem % | traffic totals + rate | checked-at (fix locale-less), chart axis/tooltip | uptime, range labels | Frontend #1 |
| agents | fleet counts, packets, conntrack (fix bare `toLocaleString`) | load %, loss % | per-agent traffic | last-seen, cert expiry (`limDate`) | ago, uptime | Frontend #1 |
| topologies | node/link counts | health % | link rate | snapshot time | ago | Frontend #1 |
| tunnels | tunnel counts, port | weight, loss % | up/down totals + rate, chart tooltip bytes | created, last handshake | handshake ago, duration | Frontend #1 |
| cores | core counts, conntrack | CPU/mem % | download size, traffic | release date (fix calendar), published-at | ago | Frontend #2 |
| benchmark | run counts | score, improvement % | throughput MB/s | run date/time | elapsed (`Intl` unit second — keep, via registry) | Frontend #1 |

Each of the 60 cells passes only when the same underlying value
renders identically in every section that shows it, in fa-RTL
1440-dark and en-LTR 375 shots, with no host-locale dependence
(runner host locale deliberately opposite to UI language in one
pass to prove it).

### 39.4 QA acceptance

Static gate: grep for `toLocaleString()`, `toLocaleDateString()`,
`toLocaleTimeString()` with empty/locale-less args and for direct
`toFixed` outside the registry = 0. DOM/PNG: seed one known value
per kind (count 12,345; 42.5%; 1.5 GB; fixed timestamp; 2d 3h) and
assert exact rendered text in both locales; calendar assert (fa
Jalali, en Gregorian, same instant); timezone label present once
per surface. QA verdict separate; green CI alone is not acceptance;
implementation Frontend #1/#2 per row, DevOps runner, QA verdict,
UI/UX acceptance; merge with CEO Muse, PRs only to `dev`, never
`main`.

Not executed, explicit: no fresh GitHub read, no live panel, no
browser run, no new screenshot, no Iran test server, no code
change. Audit is static over the local snapshot; rendered output
not verified. Specification only, not a visual acceptance verdict.
