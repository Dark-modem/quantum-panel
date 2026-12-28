# Empty / Error / No-Result State Standard (Phase 2)

Owner: Quantum UI Lead — UI/UX. Scope: the visual standard for empty,
no-result, error, offline/unreachable, and partial-failure states in the
six sections — dashboard, agents, topologies, tunnels, cores, benchmark.
This document is the final design contract; it changes no code. Frontend #1
owns the shared shell implementation, Frontend #2 owns section adoption.

Copy is **not** redefined here. All section empty/error wording and keys come
from `docs/design/state-copy-fa-en.md` (PR #77) and are referenced by key.
This standard adds copy only where #77 has none (no-result, offline,
partial-failure shared strings, §5.3), and never contradicts #77.

Evidence base: `dev` at `e98ca31`. All `file:line` citations are against
`internal/panel/` at that commit. No device, browser, screenshot, or
assistive-technology test was run for this document; §10 lists what still
needs real testing. No compliance claim is made.

## 1. Audit summary

### 1.1 What already works (keep)

- One shell class exists and is token-based: `.ent-empty` — dashed
  `1.5px` border in `--ln2`, `--r-md` radius, `--sp-6/--sp-4` padding,
  centred grid, `--sunk` background, `--dim` text at `--fs-body`
  (`enterprise.css:145`–`149`). Title is `--tx` at `--fs-h4`
  (`enterprise.css:150`); description is capped at `46ch`
  (`enterprise.css:238`); compact variant `.ent-empty-sm`
  (`enterprise.css:240`); small-screen padding step at 480px
  (`enterprise.css:246`); light-theme background adjustment
  (`enterprise.css:205`).
- Error is a modifier of the same shell, not a second component:
  `.ent-empty.ent-error` swaps border/background/icon/title to the error
  tokens (`enterprise.css:241`–`243`). This is the correct model and is
  kept as the contract in §3.
- Icon slot is standardised in CSS: 38×38px tile, `--r-md`, `--s2`
  background, 1px `--ln` border, `--mu` colour, 22px glyph
  (`enterprise.css:151`–`155`), always `aria-hidden="true"` in the helpers.
- Two shared helpers exist in `app.js`: `stateEmpty({title,msg,icon,
  actionKey,actionLabel,compact})` with `role="status"` (`app.js:103`–`108`)
  and `stateError(msg,actionKey,compact)` with `role="alert"`, generic title
  key `state_error_title`, first-line detail truncated to 200 chars, and an
  optional Retry button (`app.js:109`–`115`). Retry dispatch is centralised:
  `STATE_ACTIONS` map + one delegated click listener (`app.js:133`–`159`).
- Correct state discrimination already exists in places and is the model
  for §2: cores distinguishes loading / failed read / empty catalog /
  search miss in one render path (`app.js:13575`–`13585`), keeps the stale
  list under an error banner when a refresh fails over cache
  (`app.js:13583`–`13585`), and shows a separate partial note when some
  agents' install status could not be read (`app.js:13442`–`13444`).
  Dashboard keeps old values labelled by an error banner above the grid
  (`app.js:3539`, host `index.html:1584`–`1585`). Tunnels distinguishes
  "rows exist but filter matches none" from "no rows at all"
  (`meshtabs.js:1424`) and has a true partial-failure banner: some topology
  tunnel lists failed, the rest render (`meshtabs.js:337`–`338`,
  `meshtabs.js:1411`). Benchmark keeps streaming rows under a polling-error
  banner instead of replacing them (`app.js:10467`–`10471`).
- No-result with a recovery action exists once and is the model: benchmark
  method table, `role="status"`, title + **Clear filters** button inside the
  state (`app.js:13989`–`13990`, toolbar clear at `app.js:13966`).
- Meshtabs error helper already maps failure causes to honest copy:
  401 → session-expired, network → panel-unreachable, structured backend
  `ui.title` FA/EN, else message (`meshtabs.js:435`–`455`), with dictionary
  strings at `meshtabs.js:332`–`338`.

### 1.2 Gaps (fix under this contract)

- **Three helper dialects for one shell.** `app.js` `stateEmpty/stateError`
  (`app.js:103`–`115`), `meshtabs.js` `entEmpty/entError`
  (`meshtabs.js:432`–`455`, title-only empty, no description, no
  `role="status"`), and hand-rolled blocks in `topology.js`
  (`topology.js:271`–`287`) and inline template strings across `app.js`
  (37 `ent-empty` occurrences, only 8 via `stateEmpty(`). Same visual,
  three contracts. §8 stage 1 unifies on one helper.
- **A second, weaker empty shell.** `.eng-empty` is padding + centred bold
  text only — no icon, no description slot, no role, hard-coded `30px`/`14px`
  (`enterprise.css:2044`–`2045`), used for cores empty/no-result
  (`app.js:13581`), artifacts (`app.js:14277`), checker (`app.js:14941`).
  Retire it into `.ent-empty` (§8).
- **Dead Retry buttons.** Benchmark wizard errors render Retry with action
  keys `benchwiz` / `bwmem` / `bweng` (`app.js:9945`, `app.js:10045`,
  `app.js:10083`) that do not exist in `STATE_ACTIONS`
  (`app.js:133`–`145`); the delegated listener silently does nothing
  (`app.js:155`–`159`). A visible Retry that does nothing is worse than no
  Retry. Contract §4.3 forbids it; fix is stage 1.
- **No-result is inconsistent.** Agents/tunnels show title-only
  `entEmpty` inside the table with no Clear-filters action in the state
  (`meshtabs.js:1424`, `meshtabs.js:2855`; clear exists only as a toolbar
  × at `meshtabs.js:2840`), topologies shows title + hint text but no
  button (`topology.js:1486`), cores conflates no-result and empty in one
  `.eng-empty` line distinguished only by wording (`app.js:13581`), and
  only benchmark offers Clear filters in-state (`app.js:13989`–`13990`).
- **Empty states without the primary CTA.** #77 requires an action on every
  section empty state, but agents empty (`meshtabs.js:2811`), tunnels empty
  (`meshtabs.js:1424`), topologies no-result (`topology.js:1486`), cores
  empty (`app.js:13581`), and benchmark results empty (`app.js:10493`)
  render title (sometimes + description) with no button in the state block.
- **Icon drift.** Helper icons are 24-grid but stroke `1.6`
  (`app.js:100`–`101`) against the iconography standard's `1.9`;
  meshtabs icons omit `stroke-width` entirely (default `1`,
  `meshtabs.js:430`–`431`) and use a different empty glyph (circle-minus
  vs inbox); topology's error icon omits stroke attributes
  (`topology.js:264`). One state icon set, §3.3.
- **Title is not a heading.** Every helper renders the title as `<b>`
  (`app.js:105`, `meshtabs.js:433`, `topology.js:275`). Screen-reader users
  get no heading landmark for the state. §7 requires a real heading level.
- **Raw backend text in the description slot.** `stateError` prints the
  first line of `e.message` (`app.js:112`), and call sites pass raw
  `e.message` (`app.js:3539`, `app.js:13134`, `app.js:10045`). #77 rules
  say error copy never exposes raw codes in title/description; the
  meshtabs cause-mapping (`meshtabs.js:437`–`441`) is the correct model.
- **Offline has copy but no state.** `netDown` exists
  (`meshtabs.js:335`) and is used as error detail, but there is no
  `navigator.onLine` / `online`–`offline` listener anywhere in
  `app.js`/`meshtabs.js`/`index.html` (0 occurrences), so a dropped
  connection is indistinguishable from a server error and never
  auto-recovers in the UI. §2.4 defines the offline state; wiring the
  listener is Frontend #1 stage 3 (behaviour, not just paint).
- **Partial-failure has no shared visual.** It exists as three ad-hoc
  banners: tunnels incomplete list (`meshtabs.js:1411`, full error shell
  in a card), cores unknown-agents note (error shell, no icon, no Retry,
  `app.js:13443`), benchmark polling error (`.ctb-pollerr` plain div,
  `app.js:10468`). §2.5/§3.4 define one partial variant.
- **Retry button below touch floor.** State actions use
  `quantum-btn-secondary u-btn-xs` (`app.js:106`, `meshtabs.js:447`);
  `.u-btn-xs` is `4px 10px` padding at 12px (`base.css:154`) — under the
  32px touch floor from the accessibility standard. §4.3 sets the size.
- **Placement drift.** The same state appears as full-page block,
  in-table `colspan` row (agents `meshtabs.js:2855`, tunnels
  `meshtabs.js:1424`, topologies `topology.js:1486`, benchmark
  `app.js:13989`), banner above stale content (dashboard `app.js:3539`,
  cores `app.js:13584`), and card-wrapped banner (tunnels partial
  `meshtabs.js:1411`) with no rule for which. §4.4 fixes placement per
  state and surface.

## 2. State taxonomy (the five states, and their boundaries)

Every surface in the six sections is in exactly one of these states per
data region. Loading, pending, and disabled are **not** redefined here:
loading/pending follow the loading-skeleton standard and #77 loading/
pending keys; disabled follows #77 disabled keys and the P2 visible-reason
rule. This standard owns the five below.

### 2.1 Empty (first-run / genuinely nothing)

Data loaded successfully and there is nothing to show because nothing
exists yet. Copy: #77 `state.<section>.empty.*`. Always offers the
section's primary creation action (§6). Never shown while loading, never
shown on error, never shown when a filter is active (that is §2.2).

### 2.2 No-result (search/filter matched nothing)

Data exists (or may exist) but the current search/filter excludes all of
it. Distinct from empty in copy, icon, and action: the recovery is
**Clear search/filters**, never the creation CTA. If the underlying list
is also empty, empty (§2.1) wins. The active query/filter stays visible in
the toolbar; the state does not repeat it verbatim.

### 2.3 Error (load failed, nothing to show)

The region's data could not be loaded and there is no usable cached copy.
Copy: #77 `state.<section>.error.*` + `state.shared.retry`. Always offers
Retry that re-runs the exact loader that failed. Detail slot carries the
mapped cause (§5.2), never raw backend text.

### 2.4 Offline / unreachable

The panel itself cannot be reached (network failure, `navigator.onLine`
false, or fetch network error — the existing `err.net` case,
`meshtabs.js:438`). Visually the error shell with the offline icon (§3.3)
and shared offline copy (§5.3); it is a cause of §2.3/§2.5, not a sixth
layout. When connectivity returns, the region auto-retries once; manual
Retry remains available. Session-expired (401) is **not** offline: it
keeps its own copy (`meshtabs.js:334`) and a Reload action, not Retry.

### 2.5 Partial failure / stale (some data, some missing)

Part of the region loaded, or a refresh failed over a cached copy. The
loaded content stays visible and usable; a compact partial banner sits
above it naming what is missing/stale, with Retry. Never replace good
content with a full error state, never silently present stale values as
fresh (dashboard model, `app.js:3539`; cores model, `app.js:13583`).
Benchmark unmeasured/pending rows are not partial failure — they are the
four-state result model from the cores-benchmark spec and keep their own
presentation; only a failed feed/poll is partial here.

## 3. Shell contract

### 3.1 Anatomy (one shell, all five states)

```
.ent-empty[.ent-error|.ent-partial][.ent-empty-sm]
  .ent-empty-ic   icon tile, aria-hidden
  h3/h4           title (real heading, §7)
  p               description, max 46ch (existing cap, enterprise.css:238)
  [detail]        mapped cause / missing-part note, .ent-err-text
  .state-actions  0–2 buttons (§4.3)
```

- Keep the existing token shell (`enterprise.css:145`–`155`,
  `enterprise.css:238`–`246`): dashed `--ln2` border, `--r-md`,
  `--sp-6/--sp-4` padding, `--sunk` background, centred grid, `--sp-2`
  gap. No new colours, radii, or spacing values; tokens only.
- Compact `.ent-empty-sm` (`enterprise.css:240`) is for in-card,
  in-table, and banner placements; full size is for page/section-level
  empty and error. Compact keeps icon + title + action; description may
  be omitted only in-table (§4.4).
- Title `--fs-h4` / `--tx` (existing, `enterprise.css:150`); description
  `--fs-body` / `--dim`; detail `--fs-small`. Floor 12px everywhere
  (typography standard). No half-pixel sizes.
- The shell never sets its own width: it fills its region. In-table it
  spans the full `colspan`; the table header stays visible above it
  (existing behaviour, e.g. `meshtabs.js:1424`) so column context is not
  lost — except page-level empty (§2.1) where the whole table is replaced
  by the state and no header renders (agents model, `meshtabs.js:2811`,
  but with CTA added per §6).

### 3.2 Variants

| State | Class | Border/background | Icon colour | Title colour |
|---|---|---|---|---|
| Empty | `.ent-empty` | dashed `--ln2` / `--sunk` | `--mu` | `--tx` |
| No-result | `.ent-empty` | dashed `--ln2` / `--sunk` | `--mu` | `--tx` |
| Error | `.ent-empty.ent-error` | `--er-badge-b` / `--er-soft` | `--er` | `--er` |
| Offline | `.ent-empty.ent-error` | as error | `--er` | `--er` |
| Partial | `.ent-empty.ent-partial.ent-empty-sm` | `--wr` border tint / `--wr` soft tint | `--wr` | `--tx` |

Error row is existing CSS (`enterprise.css:241`–`243`), unchanged.
`.ent-partial` is the one new variant: warning tokens only, solid (not
dashed) border to read as a banner over live content, title stays `--tx`
because content below is still valid. Colour is never the only signal:
icon + title text differ per state (§3.3, §5).

### 3.3 Icons (one set, iconography standard)

24-grid, stroke `1.9`, `currentColor`, 22px glyph in the existing 38px
tile, `aria-hidden="true"`, no fill. Exactly one glyph per state, drawn
in-repo (no external set, per iconography standard):

- Empty: inbox (existing `ST_ICO_EMPTY` path, `app.js:100`, re-stroked
  to 1.9). The meshtabs circle-minus (`meshtabs.js:430`) is retired.
- No-result: magnifier with × / empty result — distinct from empty so
  search-miss never reads as first-run.
- Error: warning triangle (existing `ST_ICO_ERR` path, `app.js:101`,
  re-stroked to 1.9; meshtabs/topology variants retired).
- Offline: cloud-off / wifi-off.
- Partial: warning triangle outline in `--wr` (same glyph as error,
  warning colour + different title carries the distinction), or
  half-filled circle if drawn; one choice, used everywhere.

Section-specific empty icons (e.g. dashboard setup bolt, `app.js:1782`)
are allowed only as a substitution in the same tile at the same size/
stroke; the state must still read correctly if the icon is removed.

### 3.4 Hierarchy

Icon → title → description → detail → actions, always in that order,
centred, single column. Title is one short line; description one sentence
(#77 copy already fits); detail (cause/missing part) is visually
subordinate (`--fs-small`, `--er`/`--dim`) and never longer than the
description. No illustration, no oversized glyph, no second heading.

## 4. Behaviour contract

### 4.1 When each state may appear

- Empty only after a successful load returning zero items with no active
  search/filter. No-result only when items exist (or total > 0) and the
  filtered set is zero. Error only when load failed and no cache.
  Partial whenever cache/partial data renders under a failure. Offline
  replaces the error detail, not the layout.
- A refresh over visible content never flashes empty/error: content stays,
  pending indicator shows (loading standard), failure degrades to
  partial (§2.5), success clears the banner. Repaints must not reset a
  Retry under the pointer (topology model, `topology.js:289`–`294`).
- States are per data region, not per page: a dashboard chart error
  (`app.js:13134`) does not blank the stat cards; a cores detail error
  does not blank the grid.

### 4.2 CTA rules

- Empty: exactly one primary CTA = the section's creation action from
  #77 (`state.shared.add_agent`, `state.tunnels.empty.action`,
  `state.cores.empty.action`, `state.benchmark.empty.action`). It opens
  the same flow as the section header CTA. No secondary action.
- No-result: exactly one action, **Clear search/filters** (§5.3 key),
  which resets query + all filters and restores the full list. Never the
  creation CTA.
- Error/offline: exactly one action, **Retry** (`state.shared.retry`),
  re-running the failed loader. Session-expired: Reload instead.
- Partial: Retry only, compact. Dismiss (×) is allowed only if the
  banner reappears on next failed refresh; default is no dismiss.
- Every rendered action must be wired. An action key with no handler
  (the `benchwiz/bwmem/bweng` defect, §1.2) is a release-blocking bug;
  the helper must not render a button it cannot dispatch.

### 4.3 Button presentation

State actions use the shared button component: primary for empty CTA,
secondary for Retry/Clear. Minimum height 32px touch floor
(accessibility standard) — `u-btn-xs` (`base.css:154`) is not used in
state blocks. While Retry is in flight the button shows pending
(`aria-busy`, disabled, width preserved — existing `setBtnLoading`,
`app.js:116`–`120`) and the state stays until the loader resolves.

### 4.4 Placement

| Surface | Empty | No-result | Error | Partial |
|---|---|---|---|---|
| Section page (list) | full-size, replaces table | compact, in-table row | full-size, replaces table | compact banner above table |
| Card / chart / detail region | compact, fills region | compact, fills region | compact, fills region | compact banner at region top |
| Modal / picker list | compact, fills list area | compact + Clear | compact + Retry | compact banner above list |
| Dashboard (multi-region) | per-region compact; page-level only for first-run onboarding | n/a | banner above grid, values kept (existing) | banner above affected region |

Chart regions keep the chart's min-height so layout does not collapse
(existing `#mtrChart .ent-empty` rule, `enterprise.css:518`–`519`, is the
model: 240px desktop / 180px ≤640px, generalised per chart contract).

## 5. Copy rules

### 5.1 #77 is the source

Section empty/error title, description, and action strings are used
verbatim from `state-copy-fa-en.md` by key (`state.<section>.empty.*`,
`state.<section>.error.*`, `state.shared.retry`,
`state.shared.add_agent`). No paraphrase per surface, no duplicate
hard-coded strings. Where current code hard-codes a different string for
the same state (e.g. agents `agNone` "No agents connected yet",
`meshtabs.js:135`, vs #77 `state.agents.empty.title` "No agents yet";
tunnels `tunnelsEmpty`, `meshtabs.js:284`), migration replaces it with
the #77 key — #77 wins, code changes, copy does not fork.

### 5.2 Error detail (cause mapping)

Detail slot shows the mapped cause only, following the meshtabs model
(`meshtabs.js:437`–`441`): network → offline copy; 401 → session-expired;
structured backend `ui.title` (FA/EN) when present; otherwise the #77
error description alone with no detail line. Raw `e.message`, HTTP
status text, and error codes never render in the state block (#77 rule);
codes belong in logs/details surfaces.

### 5.3 Shared no-result / offline / partial copy (SC9, approved)

Per SC9 (manager verdicts 2026-12-28 and 2026-12-29; recorded in
#272), there is one copy system only. The 7 shared keys below were
approved into the same single registry on 2026-12-29 after the
non-synonym proof in #272, so the denominator is **69 `state.*`
keys** (62 #77 + 7 shared), 0/69 wired at last audit, plus
`tuNoVitals` (#200 text). No synonym title is retained: pre-existing
specific titles (`tunnelsPartial`, `agNoMatch`, `tuNoMatch`, cores
unknown-agents note) retire onto these keys during migration, not
kept as parallel wording. Numbers/identifiers inside copy use
`<bdi>` (#77 rule). No hardcoded substitute ships; no pass until
real wiring + QA verification.

| Key | فارسی | English |
|---|---|---|
| `state.shared.no_results.title` | نتیجه‌ای پیدا نشد | No results found |
| `state.shared.no_results.description` | جستجو یا فیلترها را تغییر دهید تا موارد بیشتری ببینید. | Try a different search or clear the filters to see more. |
| `state.shared.clear_filters` | پاک‌کردن فیلترها | Clear filters |
| `state.shared.offline.title` | اتصال برقرار نیست | You're offline |
| `state.shared.offline.description` | پنل در دسترس نیست — اتصال را بررسی کنید و دوباره تلاش کنید. | The panel is unreachable — check your connection and retry. |
| `state.shared.partial.title` | بخشی از داده‌ها بارگیری نشد | Some data could not be loaded |
| `state.shared.partial.description` | موارد نمایش‌داده‌شده ممکن است کامل یا به‌روز نباشند. | What's shown may be incomplete or out of date. |

## 6. Six-section mapping

| Section | Empty (CTA) | No-result | Error / partial notes |
|---|---|---|---|
| dashboard | `state.dashboard.empty.*` + Add agent; first-run onboarding variant may keep Setup CTA (`app.js:1782`) | n/a (no search) | error = banner above grid, stale values kept (`app.js:3539`); chart region error compact + Retry (`app.js:13134`); chart no-data compact (`app.js:13040`) |
| agents | `state.agents.empty.*` + Add agent (add CTA; today title-only `meshtabs.js:2811`) | in-table compact + Clear (today title-only `meshtabs.js:2855`) | list error full + Retry (`meshtabs.js:2289`); detail error compact + Retry (`meshtabs.js:3263`) |
| topologies | `state.topologies.empty.*` + Add agent | in-table compact + Clear (today hint-only `topology.js:1486`) | stacked partial banners already correct in spirit (`topology.js:271`–`287`) → `.ent-partial` when list renders, `.ent-error` when nothing renders |
| tunnels | `state.tunnels.empty.*` + Create tunnel (add CTA; today title-only `meshtabs.js:1424`) | in-table compact + Clear (`meshtabs.js:1424` branch) | list error + Retry (`meshtabs.js:939`); partial incomplete-list banner (`meshtabs.js:1411`) → `.ent-partial`; cores-feed error in wizard (`meshtabs.js:2012`) keeps Retry |
| cores | `state.cores.empty.*` + Install core (replace `.eng-empty`, `app.js:13581`) | compact + Clear, distinct from empty (today conflated `app.js:13581`) | grid error + Retry (`app.js:13436`–`13441`); refresh-over-cache partial (`app.js:13584`); unknown-agents partial (`app.js:13443`) gains icon + Retry |
| benchmark | `state.benchmark.empty.*` + Run benchmark; method-results empty keeps description + adds action (`app.js:10493`) | in-table compact + Clear (already correct, `app.js:13989`–`13990`) | feed error + working Retry (fix dead keys `app.js:9945`/`10045`/`10083`); polling partial banner (`app.js:10468`) → `.ent-partial`; unmeasured ≠ error (§2.5) |

## 7. Accessibility, FA RTL / EN

- Roles: empty/no-result `role="status"`; error/offline `role="alert"`;
  partial `role="status"` with `aria-live="polite"` (content remains
  usable; assertive interruption is reserved for total failure). The
  meshtabs empty helper's missing role (`meshtabs.js:433`) is fixed by
  unification. A state that appears on page load is not announced twice:
  render once, do not re-insert identical HTML on repaint
  (`topology.js:292` model).
- Title is a real heading (`h3` in section/card, `h4` in compact/modal),
  replacing `<b>` (§1.2). Heading order follows the page outline; the
  state never introduces an `h1/h2`.
- Icon tile `aria-hidden="true"` (existing); state meaning is in text,
  never colour/icon alone. Error title `--er` on `--er-soft` and partial
  `--wr` accents must meet 4.5:1 text contrast in both themes
  (accessibility standard; verify in real test, §10).
- Actions are real `<button type="button">`, keyboard reachable, visible
  focus (global `:focus-visible`), ≥32px height (§4.3). Focus is never
  moved to the state on appearance; after Retry succeeds, focus returns
  to the region heading or stays on the (now removed) button's logical
  successor — never lost to `<body>` without a landing spot.
- RTL: shell is direction-agnostic (centred grid, logical properties);
  no physical left/right in state CSS. FA copy from #77/§5.3 verbatim,
  RTL-first; EN keeps LTR punctuation. Retry/Clear icons, if any, mirror
  in RTL per iconography standard; state glyphs (inbox/triangle/cloud)
  do not mirror. Identifiers/numbers in copy wrapped in `<bdi>`.
- Reduced motion: state appearance has no entrance animation beyond the
  motion standard's fade; no pulsing error states. Skeleton→state
  transition follows the loading standard.

## 8. Migration (owner + order)

Frontend #1 (shell), then Frontend #2 (adoption). Each stage is its own
PR to `dev`; no stage changes copy beyond §5.

1. **Frontend #1 — unify helper + fix dead Retry.** One
   `stateBlock({kind,title,description,detail,action})` behind
   `stateEmpty/stateError`; meshtabs `entEmpty/entError` and topology
   hand-rolled blocks delegate to it; cause mapping (§5.2) moves into the
   helper; `benchwiz/bwmem/bweng` wired or removed (§1.2); icon set
   re-stroked to 1.9 (§3.3); heading element (§7); 32px actions (§4.3);
   `.ent-partial` variant (§3.2).
2. **Frontend #1 — retire `.eng-empty`.** Cores/artifacts/checker call
   sites (`app.js:13581`, `app.js:14277`, `app.js:14941`) move to the
   shell; `.eng-empty` CSS deleted.
3. **Frontend #1 — offline wiring.** `online`/`offline` listeners +
   network-error mapping to §2.4, auto-retry once on reconnect,
   session-expired Reload action.
4. **Frontend #2 — section adoption, pilot agents.** Agents empty CTA,
   no-result Clear, #77 keys wired (`state.agents.*`), then tunnels,
   topologies, cores, benchmark, dashboard regions per §6 table.
   Hard-coded duplicates (§5.1) removed as each section lands.
5. **Frontend #2 — partial conversion.** Tunnels/cores/benchmark/topology
   banners (§1.2) to `.ent-partial`; verify stale content never renders
   without its banner.
6. **QA verification** against §9 with the screenshot pack states
   (empty/error per section) plus no-result/offline/partial shots added
   to the pack; FA RTL + EN, 1440/375, both themes.

## 9. Acceptance criteria

- [ ] One helper renders all five states; no hand-rolled `.ent-empty`
      template strings remain in the six sections; `.eng-empty` deleted.
- [ ] Every section empty state shows #77 title/description + its primary
      CTA; every no-result shows Clear filters; every error/offline/
      partial shows a working Retry (clicked in test, loader re-runs).
- [ ] No raw backend message/code in any state block; cause mapping
      (§5.2) demonstrable for network, 401, structured, and unknown.
- [ ] Partial failure never blanks loaded content and never shows stale
      content without the partial banner.
- [ ] Icons: one glyph per state, 24-grid, stroke 1.9, 22px in 38px tile.
- [ ] Roles/headings/focus per §7; actions ≥32px; keyboard-only path
      reaches and activates every state action.
- [ ] FA (RTL) and EN render the same hierarchy; copy matches #77/§5.3
      verbatim by key, no duplicates.
- [ ] Layout holds at 1440/1024/768/375 with no page horizontal scroll;
      in-table states span full width under a visible header.

## 10. Real-test needs (explicit, not yet done)

- No screenshots exist yet for these states (screenshot pack run is
  still pending a Docker host); visual sign-off needs empty/no-result/
  error/offline/partial shots per section, FA + EN, both themes,
  1440 + 375.
- Offline behaviour (listener, auto-retry, banner clearing) needs a real
  browser test with network toggling; not verified by this document.
- Screen-reader announcement of `role="status"` vs `role="alert"` on
  state transitions, and focus landing after Retry, need AT testing
  (QA-owned); no compliance claim is made here.
- Contrast of `--er` title on `--er-soft` and the new `.ent-partial`
  `--wr` treatment must be measured in both themes on rendered pixels,
  not only token math.
- Retry wiring for every action key needs an automated check (render →
  click → loader called) so dead-Retry defects (§1.2) cannot regress.

## 11. Open items

- Partial banner dismissibility (§4.2 default: none) — confirm with
  product if banners over long-lived stale data become noise.
- Whether dashboard first-run keeps the Setup CTA or moves to #77
  Add agent (§6) — UI/UX recommendation: keep Setup for true first-run,
  Add agent thereafter; needs manager verdict if contested.
- Exact no-result/partial glyph choice (§3.3) to be drawn in-repo by
  Frontend #1 under the iconography standard; UI/UX reviews the glyphs,
  not a new decision.
