# Status and Badge Standard (Phase 2)

Owner: Quantum UI Lead — UI/UX. Scope: every status, health, and badge
indicator in the six sections — dashboard, agents, topologies, tunnels,
cores, benchmark. This document is the final design contract; it changes no
code. Frontend #1 owns the shared shell, Frontend #2 owns section adoption.
It builds on the merged phase-2 standards: iconography, typography/spacing,
accessibility, component contract, responsive layout, motion, chart/graph,
table, and the state copy in `state-copy-fa-en.md` (#77).

Evidence base: `dev` at `e98ca31`. All `file:line` citations are against
`internal/panel/` at that commit. No device, browser, or assistive-technology
test was run for this document; §11 lists what still needs real testing. No
compliance claim is made.

**Threshold rule (binding):** this standard invents no pending, stale, or
health-cadence threshold. Per the decided open decisions
(`open-design-decisions.md`, #95): D2 — Backend owns the pending transition,
the UI sets no threshold; D3 — benchmark freshness uses a stale *style*, the
exact limit comes only from Backend/QA evidence and the run timestamp is
required; D12 — cores health uses a fixed cadence plus stale style, values
from Backend evidence. Wherever this document says "stale" or "pending", the
*style and copy* are specified here and the *number* is an explicit
Backend/QA dependency (§10).

## 1. Audit summary

### 1.1 What already works (keep)

- A real token layer for status colour. Dark: `--ok #22c55e`,
  `--wr #eab308`, `--er #f87171`, `--info #38bdf8` (`tokens.css:105`–`108`);
  light equivalents are darker text-safe steps (`tokens.css:270`–`275`).
  Soft tints and badge borders are derived, not hand-picked: `--ok-soft` …
  `--info-soft` at 12% (`tokens.css:97`–`100`), `--ok-badge-b` …
  `--info-badge-b` (`tokens.css:143`–`146`). Solid fills carrying white text
  exist for filled use: `--ok-fill`, `--wr-fill`, `--er-fill`, `--info-fill`
  (`tokens.css:110`–`113`).
- One good badge component exists: `.badge` (`base.css:18`–`26`) —
  inline-flex, dot + text, `999px` radius, `--fs-small` 600, five variants
  `ok/err/warn/info/dim`, token tint + token text + token border. Its own
  comment states the intent: "one component for Online/Offline/Up/Down
  pills" (`base.css:17`). Usage is broad: 81 `badge` class sites in
  `app.js`, 28 in `meshtabs.js`, 41 in `index.html`; variant counts across
  the four UI files: `dim` 26, `warn` 17, `info` 17, `ok` 16, `err` 10.
- Health mapping is already centralised in places and never colour-only in
  the best examples: tunnel badge renders dot + translated text with
  `aria-hidden` on the dot (`tunnel_overview.js:119`, used at `:128`);
  topology state pill renders `<i aria-hidden>` + label
  (`topology.js:1477`); fleet health maps `healthy/degraded/down` to
  `ok/warn/err` in one place (`app.js:9164`, colours `app.js:9101`).
- Benchmark per-item vocabulary is honest and documented in code:
  Completed / Failed / Stopped / Pending, "mapped from the two runners'
  real rows, nothing invented" (`app.js:10183`–`10192`), with phases
  preparing / measuring / cleanup-pending (`app.js:10195`). Unmeasured is
  copy, not a fake zero: "Not measured" (`app.js:8356`, `8396`), "Unmeasured
  methods are not ranked" (`app.js:1023`) — consistent with the four-state
  benchmark contract (measured / unmeasured / pending / error).
- Cores distinguishes unknown from not-installed in copy: "an agent whose
  page was not read is named as unknown: it is not one of the 'not
  installed'" (`app.js:13493` comment, rendering above `coresEngineCard`),
  and release state is icon + text, not colour alone (`app.js:13510`–
  `13514`).
- Agents vocabulary is bilingual at source: `st_online/st_offline/
  st_unknown/st_revoked` FA/EN pairs (`meshtabs.js:212`–`213`), and a single
  kind map `STATE_KIND` (`meshtabs.js:410`).

### 1.2 Defects (fix by adopting §3–§9)

1. **Three badge dialects, one job.** `.badge` (`base.css:18`), `.pill`
   (`quantum-mesh.css:114`–`122`, smaller `--fs-caption`, padding `1px 9px`,
   no border, no dot, variant named `down` instead of `err`), and
   `.topo-state-pill` (`enterprise.css:1323`–`1328`, `st-ok/st-down/
   st-unknown/st-none`, 45% border mix instead of the badge-border tokens).
   Same five meanings, three geometries, three variant vocabularies
   (`err` vs `down` vs `st-down`).
2. **A fourth, dot-only dialect.** `.status-indicator` with
   `active/offline/ok/warn` (`index.html:173`–`178`, `793`–`795`), bare
   `.dot` + `.up/.down` (`index.html:183`–`184`), `.ns-dot` with
   `data-lvl` (`index.html:798`–`799`), `.eng-art-feed .dot`
   (`enterprise.css:2094`–`2095`), `.ctb-running .dot`
   (`enterprise.css:2698`). Dot sizes scatter: 6px (`base.css:20`), 7px
   (`index.html:174`, `enterprise.css:1325`, `2094`), 8px
   (`index.html:183`, `798`).
3. **Variant meaning drifts.** `active` is `--info` blue in
   `.status-indicator.active` (`index.html:176`) but `ok` green in tunnel
   badges (`app.js:1820` maps ok→"active"); topology `unknown` is warning
   yellow (`enterprise.css:1328`) while agents `unknown` is neutral
   (`meshtabs.js:212`, badge `dim` at `topology.js:985` for offline).
   Warning yellow therefore means both "degraded, act" and "we don't know".
4. **Non-status badges borrow status colours.** Protocol/identity tags use
   `badge info/dim/warn` (`app.js:1726`–`1727`, `1805`–`1806`, `2170`),
   plus ad-hoc `u-pill-sky/u-pill-violet` (`base.css:186`–`187`) and
   `badge-exp/badge-cat/badge-repo/badge-upl` one-offs. A reader cannot tell
   "this is a state" from "this is a category".
5. **Raw status text leaks.** `topology.js:985` renders `a.status` verbatim
   (`online`/`offline` untranslated, `—` fallback) inside a badge, bypassing
   the FA/EN copy layer that `meshtabs.js:212` already provides.
6. **Pulse is ungoverned.** At least five infinite status animations:
   `pulse 2s` (`index.html:511`–`512`), `lsBeat 2.4s` (`index.html:144`),
   `liveDotPulse 2s` (`index.html:387`), `ctbBeat 1.2s`
   (`enterprise.css:2698`), `docPulseAnim 1.4s` (`index.html:891`).
   `quantum-mesh.css` and `tokens.css` contain no `prefers-reduced-motion`
   rule at all (0 matches; `enterprise.css` has 15, `index.html` 6).
7. **No stale style exists.** "Stale" in code means outdated core version
   (`coresStale`, `app.js:13427`; "{n} outdated" `app.js:13530`) or a stale
   release selection (`app.js:4809`) — there is no visual treatment for
   "this health/benchmark value is old", which D3/D12 require. Traffic
   history greying exists as a one-off (`index.html:487` comment,
   `app.js:2858`).
8. **Health words multiply.** JS string census across the four UI files:
   `ok` 201, `warn` 123, `down` 79, `healthy` 26, `up` 24, `online` 23,
   `active` 19, `unknown` 17, `offline` 14, `degraded` 13, `running` 11,
   `stopped` 10, `installed` 9, `failed` 9, `error` 8, `checking` 5,
   `pending` 2. Several are the same state with different names per section
   (online = up = active = healthy), and `checking` (tunnel link,
   `tunnel_overview.js:104`) has no badge treatment of its own.
9. **Live regions are inconsistent.** Some running states announce
   (`role="status"` at `app.js:10428`, `10476`), most badge changes are
   silent DOM swaps; there is no rule for when a status change is announced
   vs. left for the user to read.

## 2. Principles

1. **Text is the status; colour is decoration.** Every status indicator
   carries a visible FA/EN text label. Colour, dot, and icon only reinforce.
   A greyscale screenshot must remain fully readable.
2. **One component, one vocabulary.** §3 defines the only badge; §4 defines
   the only status words. Section code maps its domain state onto §4, never
   invents a variant.
3. **Unknown is neutral, never warning.** "We don't know yet" (pending,
   checking, unknown, unmeasured) is `dim`/`info`, not yellow. Yellow is
   reserved for a known degraded state that wants attention.
4. **No invented numbers.** Pending/stale/cadence thresholds come from
   Backend/QA evidence (D2/D3/D12). Until then the UI shows age/timestamp
   and the neutral style, never a guessed cutoff.
5. **Category ≠ state.** Protocol, role, version, and tier tags are neutral
   chips (§3.4), never status colours.
6. **Motion means "live", once.** One pulse, only for a genuinely live/
   running indicator, always with a reduced-motion substitute (§8).

## 3. The badge component (contract)

### 3.1 Anatomy and geometry

The single component is `.badge` as it exists at `base.css:18`–`26`,
formalised:

- Inline-flex, `gap: 6px`, `padding: 3px 10px`, `border-radius: 999px`,
  `border: 1px solid`, `white-space: nowrap`, font `--fs-small` (12px
  floor, typography standard), weight 600, `line-height: 1.6`,
  tabular numerals (`tokens.css:163` already includes `.badge`).
- Optional leading dot: **6px** circle, `background: currentColor`,
  `aria-hidden="true"`. 6px is the only dot size inside a badge; the 7px/8px
  variants (§1.2-2) retire. The `ok` dot glow
  (`base.css:22`) is removed — glow is not a non-colour cue and blurs at
  small size; shape/text carry the meaning (§5).
- Optional leading icon instead of dot, only from the iconography standard's
  status set, 14px, stroke 1.9, `currentColor`, `aria-hidden="true"`.
  Dot and icon never appear together.
- Height is content-driven (≈24px); a badge is never a touch target. If a
  status must be tappable (filter, drill-down), it becomes a button/chip
  under the component contract with the 32px touch floor — the badge itself
  stays non-interactive, no `cursor:pointer`, no hover state.
- Placement: inline after the entity name (card head, table status cell,
  detail head), never floating over content, never the sole content of a
  cell without its text label. In tables it sits in the status column
  defined by the table standard; in stacked ≤640 cards it follows the name
  row. One badge per state dimension; an entity with two dimensions (e.g.
  core installed + outdated) shows two badges in fixed order: state first,
  freshness second.

### 3.2 Variants (the only five)

| Variant | Meaning | Text | Background | Border |
|---|---|---|---|---|
| `ok` | known good: online, healthy, active, completed, measured | `--ok` | `--ok-soft` | `--ok-badge-b` |
| `warn` | known degraded, attention wanted | `--wr` | `--wr-soft` | `--wr-badge-b` |
| `err` | known bad: down, offline-by-fault, failed, error | `--er` | `--er-soft` | `--er-badge-b` |
| `info` | in progress / informational live state: checking, pending-run, updating | `--info` | `--info-soft` | `--info-badge-b` |
| `dim` | neutral: unknown, unmeasured, not installed, stopped, no data, stale | `--mu` | `--sunk` | `--ln` |

Token values are `tokens.css:97`–`113`, `143`–`146`, light steps
`tokens.css:270`–`275`. No literal hex, no `color-mix` percentages invented
at call sites (the 45% mixes at `enterprise.css:1326`–`1328` retire in
favour of the badge-border tokens). `--orange`/`--gold`/`--sc` are not
status colours: gold is the premium tier (`tokens.css:115`–`118`), violet
`--sc` is a chart/badge series colour (`tokens.css:9`, `234`) — neither may
encode health.

Filled badges (solid `--ok-fill` etc. with white text) are **not** used for
status in lists/cards; solid fills stay reserved for the primary action and
for chart series. Status is always the soft tint form above, so a screen
full of badges does not shout.

### 3.3 Retired dialects

- `.pill` (`quantum-mesh.css:114`–`122`) → `.badge`; `pill down` →
  `badge err`. The mesh port-list tabular rule (`quantum-mesh.css:295`)
  moves to `.badge` (already tabular, `tokens.css:163`).
- `.topo-state-pill` (`enterprise.css:1323`–`1328`, `1717`) → `.badge`;
  `st-ok→ok`, `st-down→err`, `st-none→dim`, and **`st-unknown` (yellow) →
  `dim`** per principle 3. The `<i>` dot becomes the standard 6px dot.
- `.status-indicator` (`index.html:173`–`178`, `793`–`795`) → `.badge`;
  `active` (blue) → `ok` when it means healthy-active, `info` only while
  genuinely connecting/checking. Bare `.dot`/`.up`/`.down`
  (`index.html:183`–`184`), `.ns-dot` (`index.html:798`), `.eng-art-feed
  .dot`, `.ctb-running .dot` → badge with text, or, where space truly
  forbids text (graph node, §7 topologies), the dot-only exception in §5.3.
- `u-pill-sky/u-pill-violet` (`base.css:186`–`187`) and one-off
  `badge-exp/cat/repo/upl` → neutral chip (§3.4) or deleted.

### 3.4 Category chips (not status)

Protocol (`SSH + FRP`, `app.js:1726`), transport (`app.js:1806`), role
(`app.js:1727`), engine name (`app.js:2170`), version (`eng-verchip`,
`app.js:13541` area) are **chips**: same geometry as the badge, always
`dim` colours (`--mu` on `--sunk`, `--ln` border), no dot, no icon, text
may be `data-no-i18n` for proper nouns (protocol/engine names) and
`<bdi dir="ltr">` for versions. A chip never turns green/red. If a category
also has a state (FRP link down), that is a separate status badge beside
the chip — the current `badge warn` for "FRP" (`app.js:1805`) is exactly
the confusion this removes.

## 4. Status vocabulary (the only words)

Domain states map onto these display states. FA labels are the contract;
EN is the source string. Copy keys follow the SC9 single-registry rule: state copy uses the
69 `state.*` keys, badge labels use the separate `badge.*`
namespace in the same registry (§9.3); new keys must be added to
both locales in the same PR that first uses them, with no parallel
or synonym copy system.

| Display state | EN | FA | Variant | Used for |
|---|---|---|---|---|
| healthy | Healthy / Online / Active* | سالم / آنلاین / فعال | `ok` | agent online, tunnel healthy, topology active, core running |
| degraded | Degraded | افت‌کرده | `warn` | health_state degraded, partial fleet |
| down | Down / Offline* | قطع / آفلاین | `err` | tunnel down, agent offline-by-fault, topology down |
| error | Error / Failed | خطا / ناموفق | `err` | benchmark failed, load error state (#77) |
| checking | Checking… | در حال بررسی… | `info` | link checking, health probe in flight |
| pending | Pending | در انتظار | `info` | benchmark pending, queued job (D2: Backend owns transition) |
| running | Running / Measuring… | در حال اجرا / در حال اندازه‌گیری… | `info` + pulse | live benchmark run, install/update in progress |
| completed | Completed | تکمیل‌شده | `ok` | benchmark completed (`app.js:10187`) |
| stopped | Stopped | متوقف‌شده | `dim` | benchmark stopped (`app.js:10190`), core stopped |
| unknown | Unknown | نامشخص | `dim` | unread agent, unknown health, no verdict yet |
| unmeasured | Not measured | اندازه‌گیری نشده | `dim` | benchmark unmeasured, no fake zero/rank |
| not-installed | Not installed | نصب نشده | `dim` | core not installed (≠ unknown, §1.1) |
| outdated | Outdated | قدیمی | `warn` | core version behind latest (`app.js:13530`) |
| stale | Stale · {age} | کهنه · {age} | `dim` + clock icon | health/benchmark value older than Backend/QA limit (D3/D12) |
| revoked | Revoked | باطل‌شده | `err` | agent revoked (`meshtabs.js:213`) |
| no-data | No tunnels / No data | بدون تونل / بدون داده | `dim` | topology with no tunnels (`topology.js:1181`) |

\* One word per section, fixed: agents say **Online/Offline**
(`meshtabs.js:212`–`213`), tunnels/topologies say **Active/Degraded/Down**
(`app.js:1820`, `topology.js:1181`), dashboard fleet says
**Healthy/Degraded/Down** (`app.js:1099`–`1100`). The variant mapping is
identical; only the noun differs, and it never changes within a section.
`up` as a display word retires (code-internal only). Raw backend strings
are never rendered (`topology.js:985` fix): every state passes through the
copy layer, unknown values fall back to **Unknown** `dim`, never to the raw
string and never to `err`.

### 4.1 Aggregation rule

A summary badge (fleet, topology, dashboard health) shows the **worst**
child state by severity `err > warn > info > dim > ok`, with the count in
text where space allows ("{n} of {t} healthy", `app.js:1113` pattern).
All-unknown aggregates to Unknown `dim`, not Degraded. Empty aggregates to
the no-data badge, not `ok`. This formalises `app.js:9145` and
`topology.js:720`–`722` behaviour and removes the topology yellow-unknown.

## 5. Non-colour cues and accessibility

### 5.1 Every status, three channels

1. **Text label** — always (§2.1), FA in RTL, EN in LTR, from §4.
2. **Shape/icon** — dot is filled circle for `ok/warn/err/info`; `dim`
   states use a **hollow** dot (1.5px `currentColor` ring, transparent
   centre) so unknown/unmeasured/stopped differ by shape, not only hue.
   `stale` uses the clock icon instead of a dot; `error/failed` may use the
   alert icon from the iconography set; `checking/pending/running` may use
   the spinner only while work is actually in flight (motion standard).
3. **Colour** — §3.2 tokens. Text-on-tint pairs are the token pairs already
   specified ≥4.5:1 in both themes (`tokens.css:107` comment, light
   `tokens.css:269` comment; accessibility standard §contrast). No new pair
   may be introduced without a measured ratio recorded in the PR.

### 5.2 Semantics

- The dot/icon is `aria-hidden="true"` (pattern already correct at
  `tunnel_overview.js:119`, `topology.js:1477`); the text label is the
  accessible name. No `title=` as the only explanation (accessibility
  standard: `title` is not a name).
- A badge is plain text by default — no `role`, not focusable. Where a
  status *change* must be announced (a run completing, a tunnel dropping
  while the user watches that section), the section owns one polite live
  region (`role="status"`, pattern at `app.js:10428`) and announces the
  §4 label + entity name; polling refreshes that change nothing announce
  nothing, and background sections never announce. `aria-live="assertive"`
  is not used for status.
- Status is never conveyed by position or order alone; sorted/grouped
  lists keep the badge on every row.
- Forced-colors mode: badge border and text use `CanvasText`-safe tokens —
  the 1px border (§3.1) is what survives forced colours, which is why the
  borderless `.pill` retires. (Verification is a real-test item, §11.)

### 5.3 Dot-only exception

Only inside the topology graph and dashboard fleet ring, where a text label
per node is impossible, a dot may stand alone **if** the node/segment has
an accessible name carrying the §4 word (pattern: `role="img"` +
`aria-label`, `app.js:1666`, `11141`) and a text legend/summary beside the
graphic repeats the counts. Dot-only in tables, cards, or lists is
forbidden.

## 6. Freshness, pending, and stale (D2/D3/D12)

- **Pending/checking** (`info`): shown from the moment work is queued until
  Backend reports the transition (D2). The UI sets no timeout that flips
  pending→error on its own; if Backend reports failure, the badge becomes
  Error/Failed with the #77 error copy and a retry action where the section
  spec defines one.
- **Age is always shown** where a value can age: benchmark result carries
  its run timestamp (D3 requirement), core health carries last-checked time
  (D12). Format per typography standard (FA numerals in FA, tabular, unit
  attached); relative age ("۵ دقیقه پیش" / "5 min ago") plus exact time in
  the detail view.
- **Stale style**: once Backend/QA evidence sets the limit (D3 benchmark,
  D12 cores), a value past it keeps its last known state badge **and**
  gains the stale treatment: `dim` stale badge with clock icon + age
  (§4), value text de-emphasised to `--mu`, never hidden, never silently
  re-ranked or suppressed (D3 decided: style, not suppression). Until the
  limit exists, show age only — no stale badge, no guessed cutoff, no
  greying by an invented number. The traffic-history greying
  (`app.js:2858`) is grandfathered as chart behaviour under the
  chart/graph standard, not a precedent for badges.
- **Outdated** (core version, `app.js:13427`) is a version fact, not
  freshness: `warn` badge "{n} outdated" stays, distinct from stale.

## 7. Six-section mapping

| Section | States shown | Badge placement | Notes |
|---|---|---|---|
| dashboard | fleet Healthy/Degraded/Down + counts; per-tunnel Active/Degraded/Down | health card head; tunnel rows | aggregation §4.1; ring segments dot-only exception §5.3 with aria summary (`app.js:1113`) |
| agents | Online/Offline/Unknown/Revoked | table status column; detail head | copy from `meshtabs.js:212`; offline-by-fault `err`, never-read `dim` Unknown |
| topologies | Active/Degraded/Down/Unknown/No tunnels | list state cell (`topology.js:1477`); detail head pill → badge | unknown `dim` (was yellow); member agents use agents vocabulary |
| tunnels | Active/Degraded/Down/Checking; benchmark recommender chip is category, not status | unified table status column; overview head (`tunnel_overview.js:128`) | checking `info` (`tunnel_overview.js:104`); stale benchmark → §6 |
| cores | Running/Stopped/Not installed/Unknown; Outdated; release Available/In repo/None | card name row + foot status (`app.js:13541` area) | ctunnel pinned first (cores spec); unknown ≠ not-installed; health stale → §6 (D12) |
| benchmark | Completed/Failed/Stopped/Pending; Measured/Unmeasured/Error per method | run rows; method cards | four-state contract; unmeasured `dim`, no rank, no fake zero; run timestamp + stale → §6 (D3) |

## 8. Motion

- One pulse: opacity 1→0.45, 2s ease-in-out infinite (the existing
  `index.html:511`–`512` keyframes become the only status pulse; `lsBeat`,
  `liveDotPulse`, `ctbBeat`, `docPulseAnim` retire into it).
- Pulse only on `info` running/checking dots and the dashboard live
  indicator — never on `ok` (healthy is steady), never on `err`.
- `prefers-reduced-motion`: pulse and spinner become static (dot stays,
  text unchanged); the rule ships in the badge shell so sections cannot
  forget it. This closes the `quantum-mesh.css`/`tokens.css` gap (§1.2-6)
  for status at least.

## 9. RTL, copy, and i18n

### 9.1 Direction

Badge internal order is dot/icon → label in reading order; use flex with
logical properties only (no `margin-left` hacks — the bare `.dot`'s
`margin-inline-end` at `index.html:183` is the correct pattern). FA labels
never carry negative letter-spacing (typography standard). Numbers/ages
inside a badge follow FA numeral rules; versions and protocol names stay
LTR via `<bdi>`.

### 9.2 Label length

Labels are one or two words (§4). Detail ("why degraded", reasons list
`app.js:3656`) goes in the row/detail text or tooltip supplement, never
inside the badge. A badge never wraps (`white-space:nowrap`); if the FA
label cannot fit the cell, the cell layout changes (table standard stacked
card), the label does not truncate.

### 9.3 Copy keys

Reuse #77 state keys where they exist. Per the SC9 disposition
(manager verdict, 2026-12-29; recorded in #272), badge label keys live
in the same single copy registry as the #77 keys — one registry, no
parallel system — but under a separate `badge.*` namespace, never in
the `state.*` namespace, so the `state.*` denominator stays 69
(62 original #77 keys plus the 7 approved shared keys, recorded in
#817) and badge keys are never counted inside it.
The 15 badge keys this standard requires, added FA+EN together by the
first adopting PR with UI/UX owning the exact text: `badge.healthy`,
`badge.degraded`, `badge.down`, `badge.checking`, `badge.pending`,
`badge.running`, `badge.completed`, `badge.stopped`, `badge.unknown`,
`badge.unmeasured`, `badge.not_installed`, `badge.outdated`,
`badge.stale_age` ("Stale · {age}" / "کهنه · {age}"), `badge.revoked`,
`badge.no_tunnels`. Existing section keys (`st_online` etc.,
`meshtabs.js:212`) migrate onto these names during adoption; no key is
renamed in a PR that does not also update both locales, and no badge
key may be added under `state.*`.

## 10. Dependencies and open items (explicit)

1. **D2** — Backend pending-transition semantics (agents/topologies/
   benchmark): which backend states map to Pending vs Checking vs Error.
   UI style is ready (§4/§6); mapping table needs Backend confirmation.
2. **D3** — benchmark freshness limit from Backend/QA evidence; run
   timestamp must be present in the payload for every result (verify
   against Backend #2 payload contract work). No stale badge until both.
3. **D12** — cores health cadence + staleness limit from Backend evidence;
   last-checked timestamp in payload.
4. Icon set: clock and alert icons must exist in the iconography standard's
   status set at 14px/1.9 before stale/error icon use; dot-only form is the
   interim.
5. Aggregation counts (§4.1) need the payloads to expose healthy/total
   consistently (dashboard already does, `app.js:9144`).

## 11. Real-test needs (not done here)

- Agent detail drawer header badge scoring (manager verdict
  2026-12-29): scored in the separate submatrix in the status-badge
  re-audit (#264 §3.1), denominator **7**, tally **0 pass /
  6 partial / 1 fail of 7**, never summed with the status main 48
  or the migration denominator 5. Header badge text comes only from
  this SC9 single registry under `badge.*`; the stale word is only
  «کهنه» (`badge.stale_age`), no parallel or synonym text. B5
  category ≠ state is excluded there with reason. Agents may not
  pass until all seven checks pass with merged Frontend #1
  implementation, QA verification and the real defined agent detail
  drawer screenshot (0/109, no sign-off).
- Screenshot pack (109-shot plan, 0/109 taken, #71/#74) once Frontend adoption lands:
  every §4 state × dark/light × FA/EN at 1440/375, greyscale pass to prove
  principle 1.
- Screen-reader pass (QA): badge text read in context, live-region
  announcements on run completion/tunnel drop, no announcement spam on
  poll.
- Forced-colors and 200% zoom check of badge border/text.
- Contrast measurement of the five variant pairs in both themes recorded
  in the adopting PR (token comments claim ≥4.5:1; verify, don't repeat).
- Reduced-motion check: pulse/spinner static, state still readable.

## 12. Migration (owner and order)

Frontend #1 (shell), then Frontend #2 (adoption), per component contract:

1. **#1** — formalise `.badge` in the shared stylesheet: hollow `dim` dot,
   remove `ok` glow, add stale/clock slot, reduced-motion rule, forced-
   colours border. Delete `.pill` and `.topo-state-pill` definitions only
   after step 3.
2. **#1** — dashboard + agents pilot: fleet/tunnel badges, agents status
   column onto §4 copy keys; raw-string render fix (`topology.js:985`
   pattern) included wherever touched.
3. **#2** — topologies + tunnels: state pill → badge (unknown `dim`),
   checking `info`, category chips split from status (`app.js:1805`).
4. **#2** — cores + benchmark: outdated/stale slots (§6, age shown, stale
   badge gated on D3/D12 evidence), unmeasured/pending per §4.
5. **#1+#2** — delete retired dialects (`.pill`, `.topo-state-pill`,
   `.status-indicator`, bare `.dot/.up/.down`, extra pulses), grep-clean
   proof in the PR, rule-10 cleanup.

Each step is its own small PR to `dev`; a step is done only when its
section shows no retired dialect and the §11 screenshot subset for that
section exists or is explicitly deferred by the senior manager.
