# Realtime and live-update UX — Quantum UI Lead, UI/UX

Status: specification and live-code audit. No code change, no implementation
claim, no visual sign-off. Screenshots **0/108**. Evidence read from live
`dev` `4c782e9`; open/pending PRs received no credit.

Related merged standards: [loading/skeleton](loading-skeleton-standard.md),
[empty/error state](empty-error-state-standard.md),
[feedback/toast](feedback-toast-standard.md),
[accessibility](accessibility-standard.md),
[state copy FA/EN](state-copy-fa-en.md),
[dashboard spec](dashboard-spec.md),
[open design decisions](open-design-decisions.md),
[motion](motion-standard.md).

## 1. What ships today (evidence)

Live update is real but fragmented: one good poller primitive, several raw
intervals beside it, and no shared freshness label.

1. **A good poller exists** — `makePoller` (`app.js:82-97`) skips ticks while
   the tab is hidden, backs off exponentially after failures (cap 60 s),
   prevents overlapping runs, and re-runs immediately on
   `visibilitychange` return. It drives the legacy refresh (15 s,
   `app.js:8913`), dashboard chart refresh (5 s, `app.js:8915`), the Live
   Activity Stream (3 s, `app.js:9037`), tunnel fleet (10 s,
   `app.js:9180`), dial route (15 s, `app.js:9208`) and rescue (20 s,
   `app.js:9339`). These cadences are code facts; this spec invents no
   replacement cadence.
2. **Raw intervals bypass it** — the main dashboard poll
   (`setInterval(refreshAll, 10000)`, `app.js:12707`), connection sampling
   (5 s, `app.js:12708`) and traffic history (60 s, `app.js:12709`) run
   with no hidden-tab guard, no backoff and no overlap protection.
   `refreshAll` failure is silent: last good values stay on screen
   unlabelled (`app.js:12462`), so stale data presents as live. The bell
   poll (10 s, `app.js:12702`) does guard on `document.hidden` and resumes
   on visibility return (`app.js:12700-12703`) — proof the pattern is
   known, just not universal.
3. **Topologies poll defensively but blindly** — a raw 15 s interval
   (`topology.js:3128-3132`) skips hidden tabs, inactive sections, busy
   state and open menus, which protects interaction; but there is no
   failure backoff, no resume-on-return tick, and no freshness label, so a
   failing reload looks identical to a quiet healthy one.
4. **Agents, tunnels (mesh view) and cores do not poll at all** —
   `meshtabs.js` contains zero `setInterval` calls; agent/tunnel lists load
   on navigation or manual action, and cores load on tab entry
   (`app.js:419`, `app.js:14252-14253`). Agent rows do show last-seen age
   (`meshtabs.js:2838`, `meshtabs.js:3022`), the panel's only per-entity
   freshness signal. Cores health has no timestamp and no stale style,
   although D12(b) already decided fixed cadence + visible stale style
   with values from Backend evidence
   ([open design decisions](open-design-decisions.md) §D12).
5. **Benchmark streaming is the strongest failure UX** — the method board
   polls every 2 s while running and retries every 3 s after a polling
   error, keeping streamed rows under a visible retry banner
   (`app.js:10410-10421`, `app.js:10467-10468`). But it never pauses for a
   hidden tab, the banner prints the raw backend error text, and the
   running banner is re-rendered as `role="status"` on every poll
   (`app.js:10476-10479`), risking repeated announcements.
6. **"Live/Paused" badges exist in two places only** — the dashboard chart
   badge (`index.html:1651`, toggled at `app.js:3305-3312` and
   `app.js:8916-8924`) and the Live Activity Stream badge
   (`index.html:3494`, `app.js:8966-8971`, hover-pause at
   `app.js:9028-9029`, `aria-live="off"` log at `index.html:3504`). Both
   are indicators, not controls: the user cannot pause or resume any
   section's updates, and no section shows "last updated".
7. **No freshness timestamp reaches the UI** — the dashboard spec already
   records this gap and the Q1 verdict: per-source Backend last-success
   timestamp, stale limit only from QA evidence, UI/UX invents no
   threshold ([dashboard spec](dashboard-spec.md) §10 Q1; D3(c)/D12(b)).
   Until that payload exists, every "live" surface is an unlabelled claim.
8. **Copy is not on the single system** — zero of the 62 approved
   `state.*` keys from [state copy FA/EN](state-copy-fa-en.md) are wired
   into code, and `tuNoVitals` still renders as a raw key
   (`meshtabs.js:1756`). Per the SC9 manager verdict (2026-12-28): one
   copy system only, the 62 keys with exact FA/EN text are the sole
   source for state text, no parallel system, synonymous key or new
   hardcoded text; implementation wires the same 62 keys, adds
   `tuNoVitals` with the approved #200 text, and removes the 29 dead keys
   only after proof of no consumption, with tests.

Both P0s stand and gate this work: `entConfirm` focuses the danger button
(`app.js:260`) and `setBtnLoading` is shadowed (`app.js:117` vs
`app.js:1542`), leaving `aria-busy` dead.

## 2. One live-update model

Every live surface declares the same contract; sections differ only in
data, never in dialect:

| Element | Rule |
|---|---|
| Cadence | Whatever Backend/QA evidence supports per source (D3/D12/Q1); UI/UX sets no number and no surface claims a cadence it does not run |
| Poller | `makePoller` (or its successor) is the only timer: hidden/inactive pause, overlap guard, failure backoff, immediate resume tick |
| Freshness | Per-source last-success timestamp from Backend, rendered as age; stale style past the QA-evidenced limit, never suppression |
| Failure | Keep last good values, label them stale, one quiet retry affordance; never blank, never silent, never raw backend text |
| User control | Pause/resume per section plus manual refresh; paused state is visible and survives re-render |
| Announcement | `aria-live` announces state transitions only (live→stale, stale→live, run finished), never per-poll values |

Rules:

- **No raw `setInterval` for data.** A timer that fetches must go through
  the shared poller so pause/backoff/resume behaviour is identical
  everywhere. Animation loops are exempt; data fetches are not.
- **Stale is a label, not a disappearance** (D3(c)/D12(b)): values stay,
  gain the stale style and their age, and lose any "live" badge. Unknown
  age renders as unknown, never as fresh and never as zero.
- **Pause is a user right, not only a browser state.** Reading, comparing
  or screenshotting must not fight re-render: pause freezes values,
  keeps scroll/focus/selection, and shows "paused" with the frozen age.
  Hover-pause (activity stream) is a supplement, not the control.
- **Resume is immediate and honest.** Returning to a hidden tab or
  unpausing triggers one fetch at once; until it succeeds the surface
  still shows its old age, not a spinner over readable data
  ([loading/skeleton](loading-skeleton-standard.md): poll never blanks).
- **Backoff is visible in aggregate.** Repeated failure escalates from
  quiet stale label to the partial-failure banner
  ([empty/error state](empty-error-state-standard.md) §2.5) with Retry;
  it never escalates to per-poll toasts
  ([feedback/toast](feedback-toast-standard.md)).
- **Interaction wins over refresh.** An open menu, dialog, inline edit or
  text selection defers re-render of that region (the topology menu guard
  at `topology.js:3130` is the seed pattern); deferred updates apply on
  close and the age label keeps counting meanwhile.
- **Reduced motion and forced colors** apply to live badges, pulses and
  value-change flashes: no pulsing dot is the only carrier of "live"
  ([motion](motion-standard.md), [accessibility](accessibility-standard.md)).

## 3. Section application

- **Dashboard** — migrate `refreshAll`/`sampleConns`/`loadMtr` onto the
  shared poller; per-card age from the Q1 last-success timestamps; the
  chart Live/Paused badge becomes the section pause control.
- **Agents** — list freshness from last-seen age (already rendered) plus
  a section age; polling cadence only from Backend evidence, otherwise
  an honest manual-refresh + age label, never a fake "live" claim.
- **Topologies** — keep the interaction guards, add backoff, resume tick
  and age label; graph re-render must preserve pan/zoom/selection.
- **Tunnels** — fleet/dial pollers are the reference; the mesh tunnel
  list joins the same contract instead of loading only on navigation.
- **Cores** — D12(b) as decided: fixed health-check cadence and stale
  style, both values from Backend evidence; ctunnel stays first pinned.
- **Benchmark** — keep streamed rows + retry banner; add hidden-tab
  pause, remove raw error text, announce only run start/finish/failure.

## 4. Matrix (6 sections × 8 checks = 48)

Checks: C1 cadence declared from evidence · C2 hidden/inactive pause ·
C3 immediate resume · C4 failure backoff + keep last good · C5 stale
timestamp/age label · C6 user pause/refresh control · C7 `aria-live`
transition-only · C8 single copy system (SC9).

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | ◐ | ◐ | ◐ | ◐ | ✗ | ◐ | ◐ | ✗ |
| agents | ◐ | ✗ | ✗ | ◐ | ◐ | ✗ | ◐ | ✗ |
| topologies | ◐ | ● | ◐ | ◐ | ✗ | ◐ | ◐ | ✗ |
| tunnels | ◐ | ◐ | ◐ | ◐ | ✗ | ◐ | ◐ | ✗ |
| cores | ✗ | ✗ | ✗ | ◐ | ✗ | ◐ | ◐ | ✗ |
| benchmark | ◐ | ✗ | ✗ | ◐ | ◐ | ✗ | ◐ | ✗ |

**Tally: 1 pass / 28 partial / 19 fail of 48.** C8 fails everywhere (zero
`state.*` keys wired); C5 passes nowhere (no last-success timestamp in
any payload). The single pass is topologies C2 (hidden/inactive/busy/menu
guards). Screenshots **0/108**; no sign-off, no compliance claim.

## 5. Fix queue

| ID | Item | Owner |
|---|---|---|
| RT1 | Backend last-success timestamp per source + cadence/stale-limit evidence (D3/D12/Q1); no UI-invented numbers | Backend |
| RT2 | Migrate raw dashboard intervals (`app.js:12707-12709`) onto the shared poller | Frontend #1 |
| RT3 | Topology interval onto the shared poller, keeping interaction guards | Frontend #2 |
| RT4 | Freshness age + stale style component, one per section header | Frontend #1, UI/UX text/acceptance |
| RT5 | Section pause/resume + manual refresh control, state survives re-render | Frontend #1/#2 |
| RT6 | Silent-failure exits: stale label + partial banner, no raw backend text (incl. benchmark banner) | Frontend #1/#2 |
| RT7 | Agents/tunnels/cores join the contract: evidenced cadence or honest manual refresh + age | Frontend #2, Backend evidence |
| RT8 | `aria-live` transition-only announcements; remove per-poll `role="status"` re-render | Frontend #1 |
| RT9 | Wire the 62 `state.*` keys (SC9), `tuNoVitals` #200 text, dead-key removal only after proof + tests | Frontend #1/#2, UI/UX text/acceptance |
| RT10 | QA execution: hidden-tab, resume, failure/backoff, pause, stale-age and AT announcement evidence | QA |

Dependency: no hard dependency; independent docs. Preferably merged
before the Frontend live-update wave so RT2/RT4/RT5 are in scope from the
start, and placed after fresh verdict in its exact place; the design
index stays last. Acceptance requires executed evidence per gate, never
green CI alone.
