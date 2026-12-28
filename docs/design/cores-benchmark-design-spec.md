# Quantum Panel — Cores + Benchmark Design Spec (Phase 2)

Status: normative UI/UX specification for the cores and benchmark
sections. Base: upstream `dev` `f44a535` at authoring; re-verify
before implementation starts. This spec consolidates — and does
not repeat — [`phase1-acceptance.md`](./phase1-acceptance.md)
§4.4–§4.5, P0 decision 4 in
[`phase1-p0-decisions.md`](./phase1-p0-decisions.md) (#60,
benchmark four-state rows, no horizontal scroll), P1 C1–C3/B2–B3
(#63), P2 C4/B4 (#66), gaps C1–C4/B1–B4 in
[`sections-gap-review.md`](./sections-gap-review.md), fix-queue
items F04/F15/F16/F22 in
[`frontend-fix-queue.md`](./frontend-fix-queue.md) (#75), state
copy in [`state-copy-fa-en.md`](./state-copy-fa-en.md) (#77),
status vocabulary in
[`status-badge-standard.md`](./status-badge-standard.md) (#139,
§4/§7), and the D1–D12 verdicts in
[`open-design-decisions.md`](./open-design-decisions.md) (#95;
D1, D2, D3, D11, D12 applied here).
Where this spec and an earlier decision conflict, the earlier
decision wins and this file is corrected. Docs only: no code or
token change is claimed. UI/UX owns acceptance; Frontend #1 owns
implementation (owners per #75).

Conventions: sizes/tokens are acceptance §1–§2 values;
"Acceptance" lines are measurable and each maps to a screenshot
in the #71 matrix (`cores-<state>-<width>-<theme>-<lang>.png`,
`benchmark-<state>-<width>-<theme>-<lang>.png`) or a
grep/keyboard test. Copy keys are #77 keys; literal FA/EN strings
live there, not duplicated here.

## 1. Cores — page layout, list and detail

One surface, top to bottom: page header (one `<h1>` 24px, core
count + running count as sub-caption), filter/search bar (§3),
card grid (§2), then the artifact and checker sub-lists (§4) as
their own cards. There is no second cores surface: the mesh tab
card dialect `.mtb-eng-card` is retired onto the shared card
(P1 C1 / F15), same as `.eng-card`.

- Grid: shared card shell, padding `--sp-4`, radius `--r-md`;
  3/2/1 columns at 1440/768/375, equal heights per row (C1).
  Section spacing `--sp-4` multiples only.
- Card content, fixed order: core name (16px, truncates with
  ellipsis, full name in `title`), status badge (§2), version
  line (installed version + available version when newer, tabular
  in `<bdi>`), health line (§2), action row (§5). No card shows
  a metric another card hides; missing values render `—`, never
  `0` or blank.
- Detail: selecting a card's Manage action opens the unified
  modal (#60 decision 1) with the same fields plus artifact and
  checker summaries for that core; no separate detail page, no
  second modal dialect.
- Acceptance: exactly one `<h1>`; grep `.eng-card`, `.eng-act`,
  `.mtb-eng-card` = 0; screenshot
  `cores-populated-1440-dark-fa.png` shows header → filters →
  grid → sub-lists; card heights equal per row at 1440/768/375.

## 2. Cores — status, health, ctunnel first

Status is one shared mapping in code (P1 C2 / F15), used by
card, detail and filter chips alike; text is always present and
states are distinguishable without color. Gold/purple never
encode status. Display vocabulary is the status-badge
standard §4/§7 wording; no other status word is shown in
this section.

| State | Badge | Meaning |
|---|---|---|
| `running` | `ok` dot + Running/در حال اجرا | Installed and running |
| `stopped` | `dim` hollow dot + Stopped/متوقف‌شده | Installed, not running (incl. was running, now stopped) |
| `not-installed` | `dim` hollow dot + Not installed/نصب نشده | No binary present |
| `unknown` | `dim` hollow dot + Unknown/نامشخص | State not yet read / no verdict yet (≠ not installed) |

Two further badges may follow the state badge, in fixed order
(status-badge standard §3.1/§6): **Outdated/قدیمی** (`warn`)
when the installed version is behind the latest, and
**Stale · {age}/کهنه · {age}** (`dim`, clock icon) for an aged
health value once the D12 limit exists. Release state
(Available / In repo / None) is a category fact shown as
icon + text, never a status colour.

- Health line: one line per card — last check result + relative
  time («۵ دقیقه پیش» / "5 min ago") when a check exists;
  `—` with the not-run copy when none. A failed health check
  shows the **Failed/ناموفق** `err` badge + plain-language
  cause; raw codes only
  in the expandable detail, never in `title` (C3 rule).
- Cadence and staleness (D12): health checks run on a fixed
  cadence and a result past the staleness limit carries the
  Stale · {age} `dim` badge (never hidden). Cadence and threshold
  values come only from Backend evidence — no value is
  invented here.
- Order: **ctunnel is always first** — pinned as the first card
  in every filter/search result that includes it, in both
  languages and at every width. Remaining cores follow in stable
  name order; installing or updating a core never reorders the
  grid under the user.
- Incremental addition: cores are added one at a time. The
  empty state offers installing ctunnel first
  (`state.cores.empty.action`); after ctunnel, each further core
  is an individual Install action on its own card. There is no
  "install all" bulk action (D1: no bulk actions in phase 2 —
  no install/update several, no run-all methods) and no wizard
  that forces installing
  cores the user did not choose; a not-installed core stays a
  normal card, not an error.
- Acceptance: all-four-states screenshot dark/light passes a
  grayscale check; ctunnel is card #1 in populated, filtered and
  search screenshots FA/EN; empty-state screenshot shows the
  ctunnel-first CTA; grep shows one status-mapping table, not
  per-surface rendering.

## 3. Cores — filter and search

Shared §2.6 pattern: status filter chips (All + the four §2
states) and search with clear button, replacing the bare
`.eng-search` input (C3). Selected chip = `--ac` border + `--ac`
text (C2); chips are real buttons with `aria-pressed`.

- Filter + search combine (AND); result count is announced and
  shown as sub-caption. Filtered-empty is its own state (§6),
  distinct from the no-cores empty state, with Clear filters.
- Search matches core name only, case-insensitive, live as typed
  with the same debounce as other sections; clearing restores
  the full grid with ctunnel first again.
- Acceptance: chip row + search screenshot; filtered-empty
  screenshot shows Clear filters and no Install CTA; keyboard
  walk reaches chips and search in visual order.

## 4. Cores — artifact and checker sub-lists

Shared §2.2 table/rows with header metrics, stacked `data-label`
≤640px (P1 C3 / F15); no div rows, no inline Retry blocks.

- Artifacts: name, core, version, size (tabular `<bdi>`),
  status badge from the §2 mapping. Search per §3 pattern.
- Checker: not-run = empty pattern + Run CTA, visibly distinct
  from all-passed = **Completed/تکمیل‌شده** `ok` badge summary;
  failed = **Failed/ناموفق** `err` badge
  + plain-language failing check FA/EN, raw codes only in
  expandable detail; load error = `.ent-empty.ent-error` +
  Retry.
- Acceptance: artifact + checker screenshots incl. not-run,
  failed check, load error with Retry; stacked 375px screenshot
  shows `data-label` on every cell; no raw code in any `title`.

## 5. Cores — actions and disabled reason

§2.1 button variants only. Per state: not-installed → Install
(primary); stopped → Start + Update when a newer
version exists; running → Stop + Update when available; every
card → Manage. Uninstall (D11) is offered for non-ctunnel
cores only, with danger confirmation in the unified modal,
and only after Backend removal semantics are clear; ctunnel
is excluded and never shows an uninstall action. Until those
semantics exist, no uninstall action is shown.

- Install/update loading (P2 C4 / F22): spinner 16px + progress
  text in the active language, the button and sibling card
  actions disabled while running, card height identical
  before/during/after, double-click installs once. Failed
  install returns the card to its prior state with a per-card
  error + Retry (`state.cores.pending.*` copy while running).
- Disabled with visible reason (U4 rule, C4): an unavailable
  action stays visible and disabled, never hidden, never a
  silent no-op, never `title`-only. Reason is visible 12px
  `--dim` hint text under the button in the active language —
  no release for this platform uses
  `state.cores.disabled.title` / `.description`. Keyboard focus
  skips disabled actions; the reason stays readable.
- Acceptance: installing + failed-install screenshots FA/EN;
  double-click triggers one install; card height unchanged
  across states; no-release screenshot shows disabled Install +
  visible reason; no action hidden for state reasons in any
  state screenshot.

## 6. Cores — states

State copy keys are #77 `state.cores.*`; strings live there.

| State | Rendering | Key |
|---|---|---|
| empty | Empty pattern + ctunnel-first Install CTA (§2) | `state.cores.empty.*` |
| filtered-empty | Empty pattern + Clear filters, no Install CTA | shared filtered-empty |
| error | `.ent-empty.ent-error` + Retry; grid not half-rendered | `state.cores.error.*` |
| loading | `.ent-skel` cards at final height, count = expected grid | `state.cores.loading.*` |
| pending | Per-card install/update progress (§5), siblings disabled | `state.cores.pending.*` |
| disabled | Visible disabled action + reason hint (§5) | `state.cores.disabled.*` |

- Acceptance: one screenshot per state at 1440 dark FA + 375
  light EN; loading → populated shows no reflow; error Retry
  re-fetches without page reload.

## 7. Benchmark — layout and run flow

One surface: page header (one `<h1>`, last-run time as
sub-caption), wizard card, results card, history card. The
wizard is the shared stepper + selectable-card pattern (P1 B2 /
F16, T3 rules); `.pbw-steps`/`.pbw-card`/`.pbw-hint` are
retired. History card is never hidden when empty (B3).

- Stepper fits 375px without horizontal scroll (compact labels
  ≤640px); progress = `--ac` fill on `--s2` track, tabular %
  and phase named in text; Cancel = §2.1 secondary, disabled
  only while cancel is in flight.
- Consent text is body size ≥12px `--mu`, never fine print.
  Hints split: help = `--mu` 12px; status = state pattern;
  unavailable measurement = P0 unmeasured state, not a hint.
- Summary restates choices with the exact step labels of the
  active language — same strings, no paraphrase, no mixed
  language (P2 B4). At 375px summary lines ellipsis instead of
  wrapping mid-value.
- Acceptance: wizard + running screenshots; grep `.pbw-` = 0;
  375px stepper no scroll; summary FA/EN matches step labels
  word for word; cancel disabled only in flight.

## 8. Benchmark — four-state results, ranking, recommendation

Every results row carries an explicit state; state is data, not
copy (P0 decision 4 / F04). The four states — `measured`,
`unmeasured`, `pending`, `error` — display in the status-badge
standard §4/§7 vocabulary: **Measured** (`ok`),
**Not measured/اندازه‌گیری نشده** (`dim`, hollow dot),
**Pending/در انتظار** (`info`), **Error/خطا** (`err`); a run
itself reads **Running/در حال اجرا** (`info`), then
**Completed/تکمیل‌شده** (`ok`), **Failed/ناموفق** (`err`), or
**Stopped/متوقف‌شده** (`dim`). They render exactly as decided
in P0 decision 4: rank among measured only, best = badge + "Best" label,
unmeasured/pending/error show no rank and no fake zero (`—` or
skeleton per state), non-measured rows sort after measured in
method order, and the caption "Unmeasured methods are not
ranked" stays under the table. History rows use the same four
states. Partial results on run/poll error stay visible with a
**Degraded/افت‌کرده** (`warn`) partial-results note — not a
second status badge — plus inline error + Retry/re-run (B3).

- Columns ≥1024px: Method, Status, Source, Loss, Jitter, RTT,
  Goodput, Rank, Note. 641–1023px: same table, Note wraps,
  Source truncates, numerics tabular end-aligned. ≤640px:
  stacked cards, `data-label` every cell, Method + Status badge
  + Rank as header line. `.ent-tbl.bench-results
  { min-width:620px }` is deleted; no horizontal scroll at
  375px in either language.
- Recommendation, not auto-decision: the best measured method
  may be surfaced as a suggestion chip where a protocol is
  chosen (tunnels spec §4.1), but benchmark itself never
  applies a result, never pre-fills or locks a choice, and
  never recommends from unmeasured/pending/error rows. With no
  measured row there is no recommendation and no "best".
- Freshness (D3): a measured row past the freshness limit
  keeps its rank and value with the **Stale · {age}/کهنه ·
  {age}** `dim` badge (clock icon) plus run
  timestamp — never suppressed for age alone. The exact age
  limit comes only from Backend/QA evidence (no invented
  value) and the run timestamp is required in the payload.
- Pending (D2): Backend owns the pending transition for core
  installs and benchmark runs; the UI sets no pending
  threshold or stuck-warning timer.
- Acceptance: results screenshot with all four row states;
  unmeasured row shows no rank and no `0`; 375px stacked
  screenshot, no h-scroll FA/EN; grep `min-width:620px` = 0;
  failed-run screenshot keeps partial rows with the Degraded
  partial-results note.

## 9. Benchmark — states

State copy keys are #77 `state.benchmark.*`.

| State | Rendering | Key |
|---|---|---|
| empty | No-history empty pattern + Run CTA; pre-run results empty pattern | `state.benchmark.empty.*` |
| error | Inline error + Retry, partial results kept and labeled | `state.benchmark.error.*` |
| loading | Skeleton rows at final height | `state.benchmark.loading.*` |
| pending | Running progress (§7) + pending rows (§8) | `state.benchmark.pending.*` |
| disabled | Run visible disabled + visible reason (no connected agent) | `state.benchmark.disabled.*` |

- Disabled follows the §5 rule: visible, reason as hint text,
  never hidden or `title`-only.
- Acceptance: no-history, pre-run, failed-run-with-partial and
  disabled screenshots; history card present in every state.

## 10. FA RTL / EN

Logical properties only; no physical left/right in either
section. Stepper mirrors logically in RTL — step order,
progress direction and scroll follow inline direction (B4).
Core/method names, versions, rates and latencies render tabular
inside `<bdi>`; numerals never break mid-value. Badge text,
reasons, progress text and summary use the active language
only; the §2/§8 state names have one FA and one EN form used
identically in card, table, summary and history.

- Acceptance: FA + EN screenshot pair per section at 1440 and
  375; RTL stepper order equals step sequence; grep finds no
  physical `left:`/`right:` in section CSS; no mixed-language
  summary or badge.

## 11. Responsive viewports

| Width | Cores | Benchmark |
|---|---|---|
| 1440 | Grid 3 cols, sub-lists full table | Full results table, wizard horizontal |
| 1024 | Grid 2–3 cols per shell, equal heights | Full table, Note wraps |
| 768 | Grid 2 cols, chips wrap | Table, Source truncates, numerics tabular |
| 375 | Grid 1 col, stacked sub-lists, no h-scroll | Stacked result cards, compact stepper, no h-scroll |

- Acceptance: populated screenshot at each width, both
  sections, FA dark; no horizontal scroll at any width;
  touch targets ≥44px on coarse pointers.

## 12. Accessibility

- One `<h1>` per section; heading order never skips; cards are
  not clickable divs — actions are real buttons, chips and
  selectable cards are buttons with `aria-pressed`.
- Status and row state are dot + text, never color alone;
  grayscale screenshots remain distinguishable (§2, §8).
- Progress and pending state announced via `aria-live` polite;
  install/run completion and failure announced once, not per
  poll tick. Disabled actions skipped by keyboard, reason
  still readable (§5).
- Focus-visible ring on every interactive element; modal focus
  trap + return focus per unified modal; `prefers-reduced-motion`
  makes spinners/skeletons static.
- Acceptance: keyboard-only walk of both sections (filter,
  install, wizard, cancel, retry) with visible focus; screen
  reader pass announces state changes; reduced-motion
  screenshot shows static pending indicators.

## 13. Resolved items (D1–D12, #95)

All former open items are decided; conditions stay explicit:

- Uninstall (D11): non-ctunnel cores only, danger confirmation,
  only after Backend removal semantics; ctunnel excluded (§5).
- Health cadence/staleness (D12): fixed cadence + visible stale
  style; values only from Backend evidence (§2).
- Benchmark freshness (D3): stale style, never suppression;
  exact limit only from Backend/QA evidence, run timestamp
  required (§8).
- Bulk actions (D1): none in phase 2 (§2).
- Pending (D2): Backend owns the transition; no UI threshold
  (§8).

## 14. Sign-off

Sign-off per section = populated + empty + error + loading +
pending + disabled screenshots (A+B+C sets of the #71 matrix)
passing §1–§12 acceptance, plus grep checks named above. This
spec changes no code; implementation PRs cite the section and
acceptance line they satisfy.
