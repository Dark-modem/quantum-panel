# Quantum Panel — Loading, Skeleton and Progress Standard (Phase 2)

Status: standard only, no implementation claim. Audited on
upstream `dev` `e98ca31` by scripted scan of the panel UI
files (`index.html`, `app.js`, `meshtabs.js`, `topology.js`,
`enterprise.css`, `base.css`, `tokens.css`,
`quantum-mesh.css`, `i18n-fa.js`) fetched at that ref; every
count below is reproducible from that scan and carries
`file:line` evidence. Copy references the state-copy standard
(`state-copy-fa-en.md`, #77), motion references the motion
standard (#113), pending-button behaviour references the
form-validation standard (#118), table loading references the
table standard (#120), and dialog pending references the
modal standard (#122, open when this was authored). Nothing
here was device- or screen-reader-tested: §10 lists what
still needs real observation.

## 1. Audit — what loads today

| Measure | Count | Evidence |
|---|---|---|
| `skel(` helper call sites | 18 | 11 `app.js`, 6 `meshtabs.js`, 1 `topology.js:1488` |
| `skel()` helper definitions | 2 (duplicate) | `app.js:303`, `meshtabs.js:425` |
| Skeleton CSS systems | 5 | `.ent-skel`, `.dash-loading`, `.eng-skel`/`.art-skel`, `.topo-list-skel`, `.skeleton` |
| `.ent-spinner` uses | 19 | 16 `app.js`, 3 `topology.js`, 0 `meshtabs.js` |
| Spin keyframe systems | 4 | `entSpin` ×2, `dashSpin`, `mtbSpin` |
| `aria-busy` in markup/JS | 7 | 1 `index.html`, 6 `app.js` |
| `role="progressbar"` | 1 | `meshtabs.js:3201` |
| `setBtnLoading` definitions | 2 (shadowing) | `app.js:117`, `app.js:1542` |
| Display-delay timers for loading UI | 0 found | no show-delay before any skeleton/spinner |
| Minimum-display timers | 1 ad hoc | refresh spin cleared after 600 ms, `app.js:13022` |

The pieces are individually reasonable; the defect is that
there is no single contract deciding *which* indicator a
given wait gets, *when* it appears, and *what* assistive
technology is told. The same wait is a skeleton in one
section, a spinner-plus-text in another, and silent in a
third.

### 1.1 Skeletons — five systems, two helpers

- The shared primitive is sound: `.ent-skel` is a token
  surface (`--sunk`, `--r-sm`, `min-height:14px`) with a
  1.4 s shimmer (`enterprise.css:156-162`), and reduced
  motion stops the shimmer (`enterprise.css:169`).
- But `skel(n)` is defined twice with identical bodies
  (`app.js:303-307`, `meshtabs.js:425-429`), and
  `topology.js:1488` calls a third, implicit global it does
  not define. Every call site renders the same generic
  stack of 14 px bars (`skel(2)`…`skel(6)`), whatever the
  final layout is — a table, a card grid and a log pane all
  get identical bars, so the placeholder does not reserve
  the final geometry.
- The dashboard is the one correct model: `.dash-loading`
  masks the real KPI/chart geometry at final size, never
  `—` placeholders (`enterprise.css:494-512`), the grid
  starts `aria-busy="true"` (`index.html:1585`), and all
  three load paths (status error, success, error) clear
  class and `aria-busy` (`app.js:2468`, `app.js:3168`,
  `app.js:3539`). Source-contract tests pin this
  (`dashboard_skeleton_ui.test.cjs`).
- Cores has its own card-shaped skeleton (`.eng-skel`,
  `.art-skel`, `enterprise.css:2046-2051`, `2113-2114`;
  built at `app.js:13465`, `14246`, `14922`) — closer to
  final geometry, but a separate dialect with literal
  sizes (44 px logo, 11 px lines) and no shimmer of its
  own, so it reads as static grey blocks next to shimmering
  `.ent-skel` elsewhere.
- Topologies wraps the generic bars in a table row
  (`.topo-list-skel`, `enterprise.css:1352-1354`,
  `topology.js:1488`) — one row of two bars for a
  seven-column table, so the table grows when data lands.
- `quantum-mesh.css:213-218` still ships a fifth system,
  `.skeleton` (1.1 s background-position shimmer), with no
  `class="…skeleton…"` use in the four audited JS/HTML
  files: dead CSS that still costs review attention.
- Seven static `.ent-skel` bars are baked into
  `index.html` (e.g. `index.html:1967`, `2530`, `3135`),
  so first paint already shows them; if the owning script
  fails before replacing them, they shimmer forever with
  no error state and no timeout.

### 1.2 Spinners and operation pending

- `.ent-spinner` is one 16 px token ring, 0.8 s linear
  (`enterprise.css:163-168`), reduced-motion safe
  (`enterprise.css:169`). Around it, three more spin
  systems duplicate the same motion: a second `@keyframes
  entSpin` (`enterprise.css:2719`), `.dash-refresh.spin`
  (`enterprise.css:2728-2729`) and `.mtb-act-busy`
  (`enterprise.css:2759`), each 0.8 s.
- The shared pending-button helper is broken by shadowing,
  already recorded in #82/#118 and still true on `e98ca31`:
  `setBtnLoading(btn, on)` at `app.js:117-121` (fixed
  min-width, `aria-busy`, CSS spinner via
  `.quantum-btn[aria-busy="true"]::before`,
  `enterprise.css:2718`) is overwritten by
  `setBtnLoading(btn, isLoading, loadingText)` at
  `app.js:1542-1556`, which swaps in an `.ent-spinner`
  plus text and never sets `aria-busy`. The
  `aria-busy` CSS path is therefore dead, and the
  source-contract test that pins it
  (`shared_states_ui.test.cjs`) passes against code that
  never runs.
- Because the live helper replaces the label, button width
  changes mid-operation (the dead helper's min-width guard
  was the fix), and the pending label is ad-hoc English at
  most call sites (`'Saving…'`, `app.js:9688`;
  `'Working…'` fallback, `app.js:1548`), translated only
  where the caller remembered `tr()`.
- `is-loading` is added/removed (`app.js:1547`, `1551`)
  but has no CSS rule anywhere: a class that means nothing.
- Outside the helper, pending is hand-rolled per action:
  spinner-plus-verb injected into buttons
  (`app.js:1601`, `2503`, `3942`, `4374`, `6272`, `9688`,
  `10706`; `topology.js:2243`, `2346`, `2778`), a
  spinner-only body swap (`app.js:6395`), and step lists
  where the running step gets a bare spinner
  (`app.js:6542`). None sets `aria-busy`; the one
  `role="status"` pending region found is the package
  install notice (`app.js:1973`).

### 1.3 Progress — determinate only where the backend counts

- Exactly one true progressbar exists: engine install on
  the agent detail drawer (DD1 inline-end drawer;
  decision, not an implementation claim), `role="progressbar"` with
  `aria-valuemin/max/now` and a visible percent
  (`meshtabs.js:3201-3203`). This is the correct pattern.
- Two look-alikes are not progressbars: the cores
  installed-count bar is `role="img"` with a label and a
  width-% fill (`app.js:13541`, `enterprise.css:2024-2025`)
  — acceptable as a static meter, but it animates width
  (`.3s ease`) like live progress; the speed-test running
  line shows spinner plus a bare `{progress}%` text with
  no progressbar semantics (`app.js:6847`).
- Benchmark running state is phase text plus generic
  skeleton bars (`app.js:10192-10207` phase line,
  `10233` `skel(2)` while running) with a completed count
  (`app.js:10229`) but no determinate bar — correctly, no
  percentage is invented; the phase names
  (`preparing`/`measure`/`cleanup_pending`) come from the
  backend view.
- Wizard step progress (topology create) is text
  "Step {x} of {n}" plus dots/ring (`topology.js:1977`,
  `2619`; `index.html:3722`, `3738`) — navigation
  position, not loading progress, and must not be styled
  as the latter.

### 1.4 First load vs refresh

- First-load-only skeleton is implemented exactly twice:
  dashboard (`.dash-loading` until first poll resolves)
  and topologies (`topologyLoading && !topologyLoadedOnce`,
  `topology.js:117`, `1487`). The agent detail drawer (DD1) has the refresh
  half: in-place actions re-render with `keepBody` so no
  skeleton flashes and scroll is restored
  (`meshtabs.js:3013`, `3273`).
- Everywhere else, refresh and first load are
  indistinguishable: list bodies are replaced by `skel(n)`
  on each load (tunnels `meshtabs.js:918`, `1470`; agents
  `2281`), discarding readable stale data for bars, and
  the 10 s poll (`app.js:13266`) re-renders under the
  operator. Dashboard error handling keeps old values
  labelled by the banner (`app.js:3539`) — the model the
  other sections lack.
- No display delay exists anywhere: a 50 ms response and a
  5 s response both flash a skeleton/spinner, and the only
  minimum-display behaviour is the dashboard refresh icon
  spinning a fixed 600 ms after completion
  (`app.js:13022`), which reports motion after the work
  already finished.

### 1.5 Layout shift

- Reserved geometry exists only on the dashboard (KPI
  `min-height:1.1em`, chart 240/180 px,
  `enterprise.css:498-511`) and partially in cores cards.
  Generic `skel(n)` bars reserve 14 px rows plus 8 px gaps
  regardless of final content; table skeletons reserve one
  row; button labels change width when pending starts.
  Shift is therefore structural outside the dashboard, not
  incidental.

## 2. Contract — which indicator for which wait

One decision table governs every wait in the six sections.
No section invents its own indicator.

| Wait | Indicator | Never |
|---|---|---|
| First load, layout known | Skeleton at final geometry (§3) | `—`, `0`, empty card |
| First load, layout unknown (detail pane) | Skeleton rows in the pane + section title visible | Full-page spinner |
| Refresh / poll with data on screen | Keep data; subtle pending affordance on the refresh control only | Replacing data with skeleton |
| Refresh with no data yet | Same as first load | Empty state |
| User-triggered operation (save/apply/delete…) | Pending button (§5); dialog stays open per #122 | Skeleton over the form |
| Long operation with backend count/percent | Determinate progressbar (§6) | Invented percent |
| Long operation without count | Phase/status text + spinner; elapsed only if backend supplies it | Fake progress bar |
| Background job the user can leave (install, benchmark) | Persistent status in its card/section + completion feedback (#135) | Blocking modal spinner |

Loading, pending, empty and error remain four distinct
states with the #77 copy; a loading region never renders
empty-state copy, and an error never leaves a skeleton
running (§8).

## 3. Skeleton contract

- One primitive: `.ent-skel` (token surface, `--r-sm`,
  shimmer 1.4 s). `.skeleton` (`quantum-mesh.css`) is
  retired; `.eng-skel`/`.art-skel`/`.topo-list-skel`
  become compositions of `.ent-skel` blocks, not separate
  dialects. One `skel()` helper, owned by Frontend #1;
  the `meshtabs.js` duplicate and the implicit
  `topology.js` global are removed.
- Skeleton mirrors final geometry: same grid, same card
  count as the expected first page (or the section's
  defined placeholder count where the count is unknown),
  text lines at the final line-height, table skeletons as
  full-width rows matching column count and row height
  (#120), chart skeletons at final chart height per
  breakpoint (the dashboard 240/180 px pattern
  generalised). The generic identical-bars stack is
  allowed only inside detail panes whose layout is truly
  unknown, and even there line widths vary like text.
- Skeleton blocks are decorative: `aria-hidden="true"` on
  the skeleton container, no focusable elements inside,
  `pointer-events:none`. The region, not the bars,
  carries the loading semantics (§7).
- Static skeletons baked into `index.html` must be owned
  by a script path that replaces them on success *and* on
  error; a skeleton with no error exit is a defect.

## 4. Display timing — no invented numbers

This standard deliberately sets **no millisecond values**
for show-delay or minimum-display: the audit found no
existing delay to cite (only the ad-hoc 600 ms refresh
spin, `app.js:13022`, which this standard retires rather
than generalises), and inventing thresholds without
latency evidence would be fiction. The contract is
behavioural; the numbers are evidence to be supplied:

- Fast responses must not flash a skeleton/spinner: a
  show-delay applies to first-load skeletons and pending
  buttons alike. **Value: Backend/QA evidence needed** —
  measured p50/p95 of the section list/detail endpoints
  on a representative install, then one shared token
  (e.g. `--load-delay`) set from that evidence.
- Once shown, an indicator must not strobe: a
  minimum-display applies before swapping to content.
  **Value: QA evidence needed** — observed flicker on
  real hardware at the chosen show-delay.
- Refresh/poll never shows a skeleton over existing data
  at any latency (§2); this needs no threshold.
- Poll cadences already in code (10 s refresh
  `app.js:13266`, 2 s benchmark/ctunnel polls
  `app.js:9795`, `10416`) are backend-load decisions, not
  display timing; changing them is Backend/QA scope, and
  the UI must stay truthful at whatever cadence exists —
  stale data is labelled stale (#77 pending copy), never
  silently presented as live.
- Long waits escalate copy, not animation: if a wait
  outlasts the section's normal envelope, show the #77
  pending description ("this may take a moment" class).
  **Envelope per section: Backend/QA evidence needed**;
  no timeout is invented here, and no client-side timeout
  may declare failure the backend has not declared.

## 5. Operation pending (buttons, dialogs, rows)

- One helper, un-shadowed: the `app.js:117` contract
  (fixed min-width so the button does not resize,
  `aria-busy="true"`, disabled, CSS spinner
  `enterprise.css:2718`) merged with the `app.js:1542`
  pending label, translated via the #77/#118 keys.
  Frontend #1 owns the merge; the dead path and the
  meaningless `is-loading` class are removed, and
  `shared_states_ui.test.cjs` is updated to pin the live
  path, not the dead one.
- Pending disables only the triggering control and any
  control that would conflict with the operation; the
  rest of the page stays usable unless #122 says the
  dialog is modal-pending. Double-submit is impossible:
  the control is disabled before the request fires.
- The pending label is a verb in progress form
  («در حال ذخیره…» / "Saving…") from the shared keys,
  never raw English at the call site, never a bare
  spinner with no text on a text button.
- Row actions pending: spinner replaces the row action's
  icon at the same size; the row does not collapse, and
  other rows stay actionable (#120).
- Pending always resolves: success, error (#118 inline /
  #135 feedback) and cancellation all clear `aria-busy`
  and re-enable, in a `finally`-equivalent path. A button
  left spinning after its request settled is a defect.

## 6. Progress contract

- Determinate progress only from a real backend count or
  percent (the `meshtabs.js:3201` pattern is the
  reference): `role="progressbar"`, `aria-valuemin="0"`,
  `aria-valuemax="100"`, `aria-valuenow` updated with the
  value, an accessible name naming the operation, and
  the same percent visible as text. Fill uses `--ac`,
  height/radius from tokens, width transition per #113;
  RTL fills from inline-start.
- The speed-test percent (`app.js:6847`) gains the same
  progressbar semantics or drops the percent; a bare
  number with a spinner is not a state.
- Static meters (installed-count, `app.js:13541`) keep
  `role="img"` + label and do not animate width on poll;
  they are data, not progress.
- Indeterminate long operations show phase text from the
  backend (benchmark `preparing`/`measure`/
  `cleanup_pending` pattern, `app.js:10194`) plus the
  completed count where one exists. No percentage, no
  animated bar implying one, no skeleton bars as filler
  under a running job (retires `app.js:10233` `skel(2)`).
- Progress that the user can walk away from (install,
  benchmark) persists in its section/card and reports
  completion through feedback (#135), not by holding a
  dialog open.

## 7. Accessibility

- The loading region carries `aria-busy="true"` while
  loading and `aria-busy="false"` (or removal) on settle,
  on success and error alike — the dashboard pattern
  (`index.html:1585`, `app.js:2468`/`3168`/`3539`)
  generalised to every section region and table (#120).
  Today only the dashboard does this; that is the gap.
- One polite live announcement per load cycle: the #77
  loading title on start (only when the skeleton actually
  displays, §4 — fast loads announce nothing), and
  content itself on arrival; no per-poll announcements,
  no assertive interruption for refresh. Errors use the
  #77 error state with `role="alert"` only for
  user-triggered failures, per #106/#118.
- Spinners are decorative (`aria-hidden="true"`) whenever
  adjacent text names the operation; a spinner-only
  control gets an accessible name naming the pending
  operation.
- Focus never moves because loading finished, except the
  #122 dialog rules; skeleton-to-content swap preserves
  scroll position (the `keepBody` behaviour,
  `meshtabs.js:3273`, generalised).
- Reduced motion: shimmer and spin stop, the static
  skeleton/spinner shape and all text remain
  (`enterprise.css:169`, `2720` pattern; #106/#113).
  Loading must be fully understandable with zero
  animation — motion is never the only signal.
- Skeleton surfaces keep text contrast duties out of
  scope (no text on them), but the pending/phase text
  meets #106 contrast in both themes.

## 8. Error, empty and stale exits

- Every loading state has three exits wired before it
  ships: content, empty (#77), error (#77 + Retry).
  Skeleton-forever (static bars whose script died,
  §1.1) is treated as a bug class with a test.
- Refresh failure keeps last good data visible, labelled
  by the error/stale banner (dashboard `app.js:3539`
  model); first-load failure shows the error state, not
  an empty state and not a skeleton.
- Pending operation failure returns the control to its
  idle label and surfaces the error inline/feedback
  (#118/#135); it never leaves the verb spinning.

## 9. Six-section mapping

| Section | First load | Refresh | Operation pending / progress |
|---|---|---|---|
| dashboard | `.dash-loading` final-geometry skeleton (reference implementation) | Keep values; refresh icon spins only while in flight (retire fixed 600 ms) | Range/filter change: chart-region `aria-busy`, values stay |
| agents | Card/table skeleton at final geometry; detail pane skeleton rows | `keepBody` re-render, no skeleton over data | Provisioning = #77 pending; engine install = determinate progressbar (reference, `meshtabs.js:3201`) |
| topologies | Table-row skeletons matching 7 columns, first load only (`topologyLoadedOnce` pattern kept) | Rows stay; stale labelled | Link probing = #77 pending phase text; wizard steps are navigation, not progress |
| tunnels | Unified-table skeleton rows (#89/#120), first load only | Rows stay; traffic cells update in place | Connecting = #77 pending; row actions pending per §5 |
| cores | Card skeleton composed of `.ent-skel` (ctunnel first, pinned, per #93) | Cards stay; health stale labelled | Install one-by-one determinate where backend counts, else phase text; artifact list skeleton rows |
| benchmark | Four-state surface (#93): unmeasured is not loading | Results stay; running state overlays phase + completed count | Running = phase text + count, no invented percent, no filler skeleton; measured/unmeasured/pending/error stay distinct |

FA RTL / EN LTR: skeleton line widths and progress fill
follow inline direction; pending verbs and phase text come
from the #77 keys in both languages; percent and counts
use the typography standard's numeral rules (#102) and are
never mirrored. `Loading…` / «در حال بارگذاری…»
(`app.js:779`, `i18n-fa.js:722`) remains the shared generic
string; section copy overrides it per #77.

### 9.1 Agent detail drawer loading/feedback scoring

Manager verdict 2026-12-29: loading and feedback inside the agent
detail drawer are scored in the separate submatrix in the
loading/feedback re-audit (#262 §2.1), denominator **8**, tally
**0 pass / 4 partial / 4 fail of 8**, **never summed with the main
48 or the acceptance denominator 20**. All eight checks L1–L3,
F1–F3 and E1–E2 truly apply; none is excluded or scored to fill the
matrix. Skeleton, stale («کهنه» only) and error behaviour follow
this standard and the empty/error standard; text comes only from
the SC9 single copy registry, and any `feedback.*` keys are a
separate namespace in that registry, never counted inside the 69
`state.*` keys, with no parallel or synonym text. No display
timing, stale limit or Backend behaviour is invented. Agents may
not pass until all eight checks pass with merged Frontend #1
implementation, QA verification and the real defined agent detail
drawer screenshot (0/109, no sign-off). The `setBtnLoading` P0
closes only with the merged fix plus QA evidence.

## 10. Migration and real-test needs

Migration, in order:

1. Frontend #1: un-shadow `setBtnLoading` into the single
   §5 helper; delete `is-loading`, `.skeleton`, duplicate
   `skel()` and duplicate spin keyframes; ship the shared
   region-`aria-busy` + skeleton composition primitives.
   Pilot: agents (it already has `keepBody` and the
   reference progressbar).
2. Frontend #1: dashboard refresh-spin truthfulness
   (spin only in flight); benchmark running state without
   filler skeleton.
3. Frontend #2: section adoption — tunnels and
   topologies table skeletons at final geometry,
   first-load-only; cores skeleton recomposed from
   `.ent-skel`; static `index.html` bars given error
   exits.
4. Backend/QA: endpoint latency evidence for the §4
   show-delay/minimum-display tokens and per-section
   long-wait envelopes; only then are numbers set, as
   tokens, in one place.
5. QA: source-contract tests updated to pin live paths
   (the `shared_states_ui.test.cjs` lesson: a test that
   passes against dead code is worse than no test).

Explicit real-test needs (none claimed here): screenshot
pack loading shots (delayed-response fixtures, #71/#74)
for all six sections at 1440/375, FA RTL and EN, both
themes; layout-shift measurement skeleton→content per
section; screen-reader pass over `aria-busy` regions and
the progressbar (NVDA/JAWS + VoiceOver); reduced-motion
visual check; slow-network (throttled) first load and
refresh to validate §4 once thresholds exist; error-exit
drill killing the data endpoint mid-load per section.

## 11. Open items

- §4 numeric thresholds (show-delay, minimum-display,
  long-wait envelopes): Backend/QA evidence, then token.
- Whether benchmark backend can supply a real completed/
  total for a determinate bar: Backend verdict; until
  then phase text + count only.
- Whether engine-install percent is monotonic and
  truthful end-to-end: QA verification against a real
  install; if it jumps or stalls at a fake value, it
  drops to phase text per §6.
