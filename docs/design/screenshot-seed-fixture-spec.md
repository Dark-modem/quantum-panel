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
