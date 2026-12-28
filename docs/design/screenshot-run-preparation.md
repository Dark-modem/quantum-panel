# Screenshot run preparation and blockers — phase 2

Preparation audit for the first real screenshot run, by Quantum UI
Lead — UI/UX. Inputs: [screenshot-execution-pack.md](./screenshot-execution-pack.md)
(#71, matrix and pass criteria) and `tests/ui_screenshots.py` (#74,
the runner), both re-read on `dev` `4208e0c`, plus the current panel
code (`internal/panel/index.html`, `app.js`, `meshtabs.js`).

**Real screenshots taken: 0/109. No visual sign-off is claimed.**
This document prepares the run; it does not execute it. Execution
needs a Docker host (owner: DevOps/QA, §5) — this workspace has no
Docker, no Go and no Playwright, and nothing was installed or pulled
for this audit.

## 1. Denominator and readiness

Defined matrix (pack §1): **109 = A48 + B36 + C12 + D12 + E1**
(E = the defined agents agent-detail drawer shot
`agents-agent-detail-drawer-1440-dark-fa.png`, blocked until
Frontend #1 implements the DD1 drawer; X41 passes only with that
real shot, Frontend #1 implementation and QA verification).

- A core: populated × {1440, 375} × {dark, light} × {fa-RTL, en} = 48
- B states: {empty, error, loading} × {1440-dark-fa, 375-light-en} = 36
- C extras: 2 section-specific states × 6 sections = 12
- D sampled: populated × {1024, 768} × dark × fa = 12 (release only)
- E drawer: agents agent-detail drawer × 1440-dark-fa = 1 (blocked)

Readiness as encoded in the runner today (`BLOCKED` map,
`tests/ui_screenshots.py:84-97`; verified by `--dry-run`):

| Tier | Defined | Blocked (reported, not shot) | Shootable by script | Taken |
|---|---|---|---|---|
| A | 48 | 0 | 48 | 0 |
| B | 36 | 4 | 32 | 0 |
| C | 12 | 10 | 2 | 0 |
| D | 12 | 0 | 12 | 0 |
| E | 1 | 1 | 0 | 0 |
| **Total** | **109** | **15** | **94** | **0** |

Per section (18 defined each = A8 + B6 + C2 + D2; agents 19 with E):

| Section | Blocked | Shootable | Blocked shots (blocker) |
|---|---|---|---|
| dashboard | 4 | 14 | error ×2 (G3), chart-empty, chart-error (G4) |
| agents | 3 | 16 | wizard, delete-confirm (A1), agent-detail-drawer (DD1 not implemented) |
| topologies | 3 | 15 | error ×2 (T4), graph-selected (T1) |
| tunnels | 1 | 17 | disabled-reason (U4) |
| cores | 2 | 16 | installing, checker-fail (C4 verification) |
| benchmark | 2 | 16 | results, summary (B1) |
| **Total** | **15** | **94** | |

"Shootable" means only that the script will attempt the shot and
report taken/failed honestly. It is **not** a pass prediction: the
visual criteria stand at 7 pass / 41 partial / 11 fail of 59
([visual-review-delta-2.md](./visual-review-delta-2.md), #152) and
the RTL/theme review at 12/35/1 of 48 section-checks (PR #184,
pending). Blocked entries must stay in the report with blocker and
owner until the fixing PR lands; silently dropping them fails
acceptance (pack §4).

P0 evidence (danger-button initial focus, `setBtnLoading` shadow /
dead `aria-busy`) is keyboard, grep and screen-reader evidence,
not a screenshot; the undefined dashboard button-loading row is
removed and no such shot exists in the matrix.

## 2. Script audit vs current panel code (dev 4208e0c)

Verified against live panel files; line numbers are `dev` at audit
time.

Sound, no change needed before first run:

- Section tabs: `SECTIONS` (`ui_screenshots.py:47-54`) maps to
  `dashboard`, `magt`, `tunnel`, `mtun`, `cores`, `benchmark`.
  `dashboard`/`tunnel`/`cores`/`benchmark` exist as `data-tab` in
  `index.html`; `magt`/`mtun` nav buttons are injected by
  `meshtabs.js:9-10,41` (class `nav-item`, cloned into the mobile
  drawer). `open_section` clicks `button[data-tab="…"]`
  (`ui_screenshots.py:216-219`) — first match is the sidebar button.
- Login selectors `#u`, `#p`, `#loginBtn`, `#app`
  (`ui_screenshots.py:272-276`) exist: `index.html:1474,1481,1489,1495`.
- Theme/language init keys match the bootstrap: script sets
  `gre_theme` and `quantum_lang` (`ui_screenshots.py:228-230`);
  panel reads them pre-paint (`index.html:31,48`). Default language
  is `en` (`index.html:48`), so the explicit init script is load
  bearing — keep it.
- Seed endpoints pattern matches the panel's own calls:
  `/ui/api/mesh/…` with `gre_csrf` cookie → `X-CSRF-Token` header
  (`ui_screenshots.py:144-156`); panel uses `api('/api/mesh/…')`
  (`app.js:9879`) and the same CSRF cookie (`meshtabs.js:17-20,50-53`).
- Error/loading fixtures intercept `**/ui/api/**`
  (`ui_screenshots.py:238-246`) — real failure/delay, no DOM edits,
  per pack §2. Empty shots run before seeding on the fresh panel
  (`ui_screenshots.py:279-282`).
- Machine checks per shot (`ui_screenshots.py:186-210`): no
  horizontal scroll, `dir` matches language, no visible text <12px.
  These are pack §4 criteria 1/4/6 only; criteria 2/3/5/7 stay
  human/QA checks and the report says so.

Gaps and risks to fix or accept explicitly before sign-off:

1. **Seed fixture is thinner than pack §2.** Script seeds 3
   datacenters, 4 servers, 1 generated topology
   (`ui_screenshots.py:158-182`). Pack §2 asks for 12 agents (pager),
   3 topologies, 9 tunnels, mixed statuses/weights, 24h chart data.
   Cores (installed/update/not-installed) and benchmark
   (measured/unmeasured/pending/error rows) are not seeded at all,
   so their A "populated" shots may show near-empty states. Owner:
   UI/UX + Backend/QA to extend seed, or manager accepts thinner
   baseline with the difference recorded per shot.
2. **C extras mostly unimplemented.** Only 2 of 12 extras have a
   UI action (`ui_screenshots.py:213-216`: topologies wizard,
   tunnels row-spinner); the other 10 are exactly the blocked set.
   Unblocking a C shot requires both the Frontend fix and a real
   action in `EXTRA_ACTIONS`; a missing control is reported
   `failed` with owner UI/UX (`ui_screenshots.py:220-226`), never
   faked.
3. **Default credentials in script.** `PANEL_USER`/`PANEL_PASS`
   default to a hard-coded local pair (`ui_screenshots.py:42-43`).
   Acceptable only against a throwaway localhost panel; the runbook
   (§4) requires env override and a disposable data dir. Never point
   `PANEL_BASE` at production.
4. **Loading shots click during delay.** Loading flow waits 1200ms,
   clicks the section tab, waits 800ms (`ui_screenshots.py:249-253`)
   while every API response is delayed 4s. Injected tabs
   (`magt`/`mtun`) render from `meshtabs.js` without API, so the
   click should land; if a section's skeleton needs its first fetch
   to mount, the shot degrades to `failed`, reported honestly.
5. **Fixed clock not implemented.** Pack §3 asks for fixed
   clock/locale; script sets locale and reduced motion
   (`ui_screenshots.py:223-227`) but not a fixed clock, so
   timestamps/uptimes will differ between runs and criterion 7
   (diff vs previous accepted shot) needs human judgement on those
   regions.
6. **Auth state reuse.** One login, `storage_state` reused for all
   contexts (`ui_screenshots.py:268-277`). Error interception also
   covers any session-refresh call; if the panel logs out on API
   500, error shots show login instead of the section error — QA to
   confirm on first run and record per section.

Local checks actually run for this audit (no panel, no browser):
`py_compile` ok; `--self-test` ok (A48/B36/C12/D12, 108 unique
names, blocked=14); `--dry-run` lists 108 with 14 blocked — the
runner still encodes the old 108 and must add the blocked drawer
shot (109 defined, 15 blocked) before the first run counts
against the official denominator;
`--help` ok. Playwright import happens only inside `run()`
(`ui_screenshots.py:261`), so these checks need no installation.

## 3. Seed data spec per section/state

Target fixture (pack §2), ASCII-stable names so FA shots test bidi
wrapping of Latin identifiers:

| Section | Populated seed needed | Empty | Error | Loading |
|---|---|---|---|---|
| dashboard | agents + tunnels up, 24h traffic points | fresh panel | API 500 intercept | API delay intercept |
| agents | 12 agents, mixed status/role, pager p1 | fresh panel | intercept | intercept |
| topologies | 3 topologies, graph + members + tunnels | fresh panel | intercept | intercept |
| tunnels | 9 tunnels, mixed status, weights | fresh panel | intercept | intercept |
| cores | installed, update-available, not-installed, no-release cards | fresh panel | intercept | intercept |
| benchmark | history with measured/unmeasured/pending/error rows | fresh panel | intercept | intercept |

Current script covers datacenters/servers/topology generation only
(gap 1 above). Extending seed to cores/benchmark/agent statuses
needs Backend/QA confirmation of safe fixture endpoints; UI/UX does
not invent API payloads.

## 4. Runbook for the Docker host owner (DevOps/QA)

Prerequisites, all owned outside UI/UX:

- Docker host with registry access to the pinned official image
  `mcr.microsoft.com/playwright/python:v1.49.0-jammy` at digest
  `sha256:70c06141ac9041eedef4a68387ea978ceb090c37bd5b66583353b7fe17b9f3d7`
  (verified against Microsoft's registry in #71; pull by digest,
  never a floating tag).
- Panel binary built from the exact `dev` commit under test,
  running on localhost only, fresh disposable data directory,
  reachable at `http://127.0.0.1:8000/ui` (script default
  `PANEL_BASE`, `ui_screenshots.py:41`). Build/run commands are
  DevOps-owned; record the commit SHA with the report.
- Throwaway admin credentials passed via environment, matching the
  fresh panel's first-run setup.

Run (from repo root on the Docker host):

```sh
export PANEL_USER=<throwaway-admin> PANEL_PASS=<throwaway-pass>
mkdir -p shots
docker run --rm --network host \
  -e PANEL_BASE=http://127.0.0.1:8000/ui \
  -e PANEL_USER -e PANEL_PASS -e SHOTS_DIR=/shots \
  -v "$PWD/tests:/work:ro" -v "$PWD/shots:/shots" \
  mcr.microsoft.com/playwright/python:v1.49.0-jammy@sha256:70c06141ac9041eedef4a68387ea978ceb090c37bd5b66583353b7fe17b9f3d7 \
  python /work/ui_screenshots.py --include-d
```

Default without `--include-d` is A+B+C+E = 97 defined (82 shootable
today); `--include-d` gives the full 109 (94 shootable, 15 blocked). Exit code
is non-zero if any attempted shot failed; blocked shots are listed,
not failures of the run. Output: PNGs named
`<section>-<state>-<width>-<theme>-<lang>.png` plus
`screenshots-report.json` in `shots/`. Images are **not committed**
to the repo; attach the report and the shot set to the QA verdict /
fixing PR instead.

Order inside the run is fixed by the script: empty (fresh) → seed →
populated/extras → error → loading. Do not re-run against the same
data dir for a second baseline; start fresh so empty stays empty.

## 5. Blockers, owners, next steps

| # | Blocker | Owner | Next step |
|---|---|---|---|
| 1 | No Docker host + pinned Playwright run yet; 0/109 taken | DevOps/QA | Provision host, run §4 on recorded dev SHA, return report + shots |
| 2 | 15 blocked shots (G3/G4/A1/T1/T4/U4/C4/B1/DD1 drawer) | Frontend #1 | Land fixes per fix queue (PR #176, pending); unblock in script in same PR |
| 3 | Seed thinner than pack §2; cores/benchmark unseeded | UI/UX + Backend/QA | Confirm fixture endpoints, extend `seed()`; or manager accepts thinner baseline on record |
| 4 | C-extra actions missing for 10 extras | UI/UX | Add real `EXTRA_ACTIONS` as each blocker lands |
| 5 | Fixed clock absent; diff criterion 7 partially manual | UI/UX/QA | Decide clock freeze vs masked regions before release D run |
| 6 | Error-intercept may trip session logout (gap 6) | QA | Confirm on first run per section; adjust intercept scope if needed |

## 6. Pass criteria and sign-off linkage

A shot passes only under pack §4 (no h-scroll; sky-blue tokens
`#0c78b6` dark / `#0a689e` light; state honesty empty≠error≠loading
with Retry/skeleton; FA RTL mirroring + `<bdi>` isolation; disabled
with reason; text ≥12px, targets ≥44px at 375; intentional diff
only). Script machine-checks criteria 1/4/6; QA/UI-UX check
2/3/5/7 on the images.

Section sign-off = its A+B+C 16 shots pass (agents 17 with the
drawer shot; pack §1), judged
against: the 59 visual criteria (#82/#152, currently 7/41/11),
dashboard acceptance A1–A24 (PR #188, pending, none passed yet),
and the RTL/theme findings R1–R18 (PR #184, pending). No section
signs off from script output alone, and no sign-off exists today:
0 shots, criteria unchanged. Failed shots loop to Frontend #1/#2
with shot name + criterion number; manager gives final
verdict/order; merging stays with the employer's Muse.

## 7. Risks

- First run will likely surface selector/timing failures (gap 4/6);
  budget one fix iteration of the script before treating counts as
  baseline. Failures are reported per shot, never hidden.
- Thinner seed (gap 1) can make "populated" shots pass vacuously
  for cores/benchmark; sign-off must wait for the seed decision.
- Blocked-set drift: if Frontend fixes land without updating
  `BLOCKED`, shots stay unshot and readiness is understated; the
  fixing PR must update the map (blocker 2).
- Credential hygiene: default password in script + `--network host`
  means the host must be trusted and the panel disposable; shots
  must contain no real hostnames/tokens (pack §3).
