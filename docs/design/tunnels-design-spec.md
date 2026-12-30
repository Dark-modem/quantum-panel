# Quantum Panel — Tunnels Design Spec (Phase 2)

Status: normative UI/UX specification for the tunnels section.
Base: upstream `dev` `f44a535` at authoring; re-verify before
implementation starts. This spec consolidates — and does not
repeat — [`phase1-acceptance.md`](./phase1-acceptance.md) §4.3,
P0 decision 3 in [`phase1-p0-decisions.md`](./phase1-p0-decisions.md)
(#60, one tunnels list surface), P1 U2–U3 (#63), P2 U4 (#66),
gaps U1–U4 in
[`sections-gap-review.md`](./sections-gap-review.md), fix-queue
items F02/F08/F23 in
[`frontend-fix-queue.md`](./frontend-fix-queue.md) (#75),
state copy in [`state-copy-fa-en.md`](./state-copy-fa-en.md)
(#77), status vocabulary in
[`status-badge-standard.md`](./status-badge-standard.md) (#139,
§4/§7), and the D1–D12 verdicts in
[`open-design-decisions.md`](./open-design-decisions.md) (#95;
D1, D2, D3, D9, D10 applied here). Where this spec and an
earlier decision wins and this file is corrected. Docs only: no
code or token change is claimed. UI/UX owns acceptance; Frontend
#1 owns implementation (F02/F08/F23 owners per #75).

Conventions: sizes/tokens are acceptance §1–§2 values;
"Acceptance" lines are measurable and each maps to a screenshot
in the #71 matrix (`tunnels-<state>-<width>-<theme>-<lang>.png`)
or a grep/keyboard test. Copy keys are #77 keys; literal FA/EN
strings live there, not duplicated here.

## 1. Page layout — one list surface

One list surface, top to bottom: page header (one `<h1>` 24px,
tunnel count as sub-caption, primary CTA at inline-end), filter
bar (§3), table card (§2), pager. The runtime table tab
`#tab-mtun` is the only tunnels list (P0 decision 3 / F02). The
legacy div list `#tunnelsListCard` is deleted, not aligned; the
topology detail keeps a read-only tunnel sub-list card (count +
top rows) with one "View all tunnels" action that opens this
page filtered to that topology — no create button, no row
actions, no second dialect there. Shell width/padding/gaps
follow P1 G5; card radius `--r-lg`; section spacing `--sp-4`
multiples only, no off-grid values.

- Header CTA: primary §2.1 button at full control height
  (`--ctl-h`), label `state.tunnels.empty.action` («ساخت تانل» /
  "Create tunnel") — the one create entry in the panel, also the
  empty-state CTA. The legacy `.u-btn-30` button dies with its
  surface.
- Deep link: "View all tunnels" lands here with the topology
  filter applied and Clear filters visible (§2.6); the applied
  filter is removable in one action and the URL reflects it.
- Acceptance: exactly one `<h1>`; grep `tunnelsListCard` = 0 and
  exactly one create-tunnel CTA in the panel; screenshot
  `tunnels-populated-1440-dark-fa.png` shows header → filters →
  table → pager; filtered landing screenshot shows the topology
  chip + Clear filters.

## 2. Unified table — nine columns

Shared §2.2 table (`.ent-tbl` in `.ent-tbl-wrap`), no
`.mtb-tun-tbl` overrides, no `.mtb-act` dialect (P1 U2 / F08).
Columns, in order, exactly as P0 decision 3:

| # | Column | Content | Alignment |
|---|---|---|---|
| 1 | Name | Mono key/name, `<bdi dir="ltr">`, row-open action | Start |
| 2 | Topology | Neutral category-chip link to topology detail (not a status badge) | Start |
| 3 | Path | Local → remote side chips with directional icon (mirrors in RTL) | Start |
| 4 | Engine | Engine name + logo category chip (`dim`, never status colours) | Start |
| 5 | Weight | Tabular numeral, share % in title/hint | End (`.num`) |
| 6 | State | Badge dot + text: Active / Degraded / Down / Stopped / Unknown, status-badge standard §4/§7 | Start |
| 7 | Traffic 7d ↓/↑ | Tabular numerals with unit | End (`.num`) |
| 8 | Traffic 30d ↓/↑ | Tabular numerals with unit | End (`.num`) |
| 9 | Actions | View, Edit weight, Delete (§4) | End |

Header is 12px/500 `--mu` text (§2.2); icon-plus-label headers
and centered numeric headers do not exist. Badges are ≥12px
dot + text, never color alone. Display vocabulary is fixed:
**Active/فعال** (`ok`), **Degraded/افت‌کرده** (`warn`),
**Down/قطع** (`err`), **Stopped/متوقف‌شده** (`dim`, hollow
dot), **Unknown/نامشخص** (`dim`, hollow dot), and while
connecting **Checking…/در حال بررسی…** (`info`, §5). No other
status word is shown in this section. Token
colours only, no hex literals in tunnels CSS/JS. Numeric alignment is logical `text-align:end`;
row height, header style and cell padding are §2.2 exact;
minimum font-size 12px everywhere in the section. Pending,
zero and missing cells stay distinct: skeleton bar / `0` / dim
`—` (`.mtb-pending` opacity pattern deleted, P1 U3).

- Order: fixed API order, unchanged by filtering. No column
  sorting in the current phase — in tunnels or any of the six
  sections (manager sorting verdict, 2026-12-29; table and
  toolbar standards carry no exception, `i-sort` is not used).
  Frontend does not implement sorting from this spec; a future
  review needs real-need evidence and a fresh verdict.
- Acceptance: grep `mtb-tun-tbl` = 0, `mtb-act` = 0,
  `mtb-pending` = 0; computed badge font-size ≥12px; FA and EN
  populated screenshots show the nine columns in order with
  logical alignment mirrored, no horizontal page scroll.

## 3. Filter and search

Filter bar (§2.6 pattern, shared dropdown — never `.mtb-cdd`):
search input, topology filter, state filter, Clear filters.

- Search: matches name and path sides, case-insensitive,
  debounced; the input keeps focus while results update and the
  result count is announced (§8).
- Topology filter: single-select list of topologies plus "All
  topologies"; settable from the topology-detail deep link (§1)
  and shown as a removable chip when active.
- State filter: multi-select over the five state values
  (Active / Degraded / Down / Stopped / Unknown) with the
  same dot + text as the table badge; no state selected = all.
- Filters compose (search AND topology AND state); Clear
  filters resets all three in one action and is visible only
  while any filter is active. Filter state survives pager
  navigation and is reflected in the URL.
- Filtered-empty is its own state (§5), never the empty state.
- Acceptance: applying topology + state + search yields only
  rows matching all three; Clear filters restores the full
  list; filtered-empty screenshot
  `tunnels-filtered-empty-1440-dark-fa.png` shows the distinct
  message + Clear filters, with no create CTA.

## 4. Create, edit weight, delete, row actions

All dialogs are `.ent-modal` + §2.5 form (P0 decisions 1 and 3
/ F01); no `.mtb-modal` user remains in this section. Inline
validation per P2 A4 pattern: error under the field,
`aria-invalid` + `aria-describedby`, focus to first error, toast
only for server/network failure. Submit shows §2.1 loading,
fields disabled in flight, double-submit impossible; submit
failure is an error banner at the top of the modal body with
values preserved.

### 4.1 Create tunnel — benchmark recommends, user decides

Create opens the single §2.4 modal (640px multi-field modifier)
from the header CTA or empty-state CTA. Fields: name (required,
`maxlength=120`), topology (selectable cards, radio semantics),
path sides (local/remote agents from the chosen topology),
engine (selectable cards), weight (number, same rules as §4.2).

- Benchmark is a recommender, not an auto-decider: when a
  benchmark result exists for the chosen path/engine, the modal
  shows it as a hint chip ("Benchmark suggests …" with the
  measured value and run age) next to the engine/weight fields.
  The suggestion never pre-fills, overwrites, or locks a field;
  an explicit "Apply suggestion" secondary action copies it in,
  and the user can still edit every value before submit. No
  benchmark data = no chip, no placeholder, no fake zero (P0
  decision 4 unmeasured rule).
- Freshness (D3): an old run is never suppressed for age alone;
  past the freshness limit the chip carries the **Stale ·
  {age}/کهنه · {age}** `dim` badge (clock icon) plus the run
  timestamp/age. The exact age limit comes
  only from Backend/QA evidence — no value is invented here —
  and the run timestamp is required in the payload; without it
  no chip is shown.
- Changing topology re-scopes path-side options and clears only
  fields that no longer apply; the name is never cleared.
- Acceptance: with benchmark data present, opening create shows
  the suggestion chip and empty/default field values (nothing
  auto-applied); Apply suggestion fills exactly the suggested
  fields; submit without touching the suggestion creates the
  tunnel with the user's values. Screenshot
  `tunnels-create-1440-dark-fa.png` shows chip + unmodified
  fields; double-click submit creates one tunnel.

### 4.2 Edit weight and view

- View: row-open (name action or View icon) opens a read-only
  `.ent-modal` summary: all nine column values, created/updated
  timestamps, and the same Edit weight / Delete actions as the
  row. No second detail page.
- Edit weight: `.ent-modal` with the tunnel name in the title,
  current weight, new-weight number input with share-% preview
  updating live, and the benchmark hint rule of §4.1 if a
  suggestion exists. Out-of-range is an inline §2.5 error, never
  a silent clamp.
- Acceptance: weight edit updates the row in place without list
  reload or layout shift; invalid weight shows inline error with
  focus on the field; view dialog values match the row exactly.

### 4.3 Delete and disabled actions (U4 / F23)

- Delete: danger-variant confirm naming the tunnel in the
  active language; confirm button is the danger primary, ghost
  Cancel first (footer order mirrors in RTL). Failed delete
  returns the row to its prior state with inline error (P1 U3).
- Row actions are §2.1 icon buttons, 32px fine pointer / ≥44px
  coarse, named in the active language; an overflow menu appears
  only if a fourth action is added (P0 decision 3).
- Start/stop (D9): only in the row overflow menu, and only if
  real Backend start/stop semantics exist; otherwise the
  actions are not shown at all — never a disabled placeholder
  for a capability that does not exist. When shown they follow
  the U4 disabled-reason rule below.
- No bulk actions in phase 2 (D1): no multi-select
  delete/weight, no selection column or selection bar.
- Disabled actions stay visible and disabled, never hidden and
  never a silent no-op (P2 U4): reduced-opacity §2.1 style, no
  hover, reason as visible 12px `--dim` hint text in the
  overflow popover under the action — not tooltip-only — using
  `state.shared.action_unavailable` plus the specific reason,
  e.g. `state.tunnels.disabled.description` («تونل متوقف است؛
  ابتدا آن را شروع کنید.» / "The tunnel is stopped; start it
  first."). Keyboard focus skips disabled actions; the reason
  remains readable in the popover.
- Row action in flight: inline spinner in the action cell, row
  height unchanged, other rows stay interactive.
- Acceptance: delete confirm screenshot FA/EN contains the
  tunnel name; disabled action screenshot
  `tunnels-disabled-reason-375-dark-fa.png` shows the action
  visible, disabled, with the reason text; keyboard-only pass
  never lands focus on a disabled action.

## 5. States

Copy is #77 `state.tunnels.*` keys; rendering follows §2.2/§4.3
and P1 U3. Four list states are mutually exclusive and visually
distinct:

- Loading: skeleton rows at final table height,
  `state.tunnels.loading.*` announced; header and filter bar
  render immediately and stay usable.
- Empty (no tunnels exist): `.ent-empty` with
  `state.tunnels.empty.*` and the create CTA (§1 label).
- Filtered-empty (tunnels exist, filters match none): distinct
  message + Clear filters (§3), no create CTA.
- Error: per-card `.ent-empty.ent-error` with
  `state.tunnels.error.*` and Retry (`state.shared.retry`); the
  header/filter bar stay usable and a failed list never blanks
  the page. Retry re-fetches without a page reload.
- Pending (row-level): Backend owns the pending transition; the
  UI sets no pending threshold or escalation timer (D2). A
  connecting tunnel shows the **Checking…/در حال بررسی…**
  `info` badge with `state.tunnels.pending.*` as its accessible
  description; pending cells are skeleton bars, distinct from
  zero (`0`) and missing (dim `—`) per §2.
- Disabled: §4.3, copy `state.tunnels.disabled.*` +
  `state.shared.action_unavailable`.
- Acceptance: screenshots `tunnels-empty-1440-dark-fa.png`,
  `tunnels-error-1440-dark-fa.png`,
  `tunnels-loading-1440-dark-fa.png` and filtered-empty (§3)
  are pairwise distinguishable at a glance; forced list failure
  shows error + Retry with the page intact; pending, zero and
  missing cells appear side by side distinctly in one populated
  screenshot or fixture.

## 6. FA RTL / EN

- Full mirroring via logical properties: column order, filter
  bar, footer button order (ghost first, primary last), pager
  and the path directional icon mirror in RTL; no physical
  `left`/`right` rules in tunnels CSS.
- Names, keys, engine ids and numerals render in
  `<bdi dir="ltr">` with tabular figures; traffic units and
  share % use the active language's formatting.
- All copy from #77 keys in the active language, including
  aria-labels, badge text, disabled reasons and confirm
  dialogs; no mixed-language strings, no duplicate names for
  one action.
- Acceptance: `tunnels-populated-1440-dark-fa.png` vs
  `tunnels-populated-1440-light-en.png` mirror exactly; grep
  physical `margin-left|margin-right|text-align:left|right` in
  tunnels CSS = 0; screen-reader names match the visible
  language in both.

## 7. Responsive viewports

| Viewport | Layout |
|---|---|
| 1440px | Full nine-column table, filter bar on one row |
| 1024px | Full table; filter bar wraps to two rows, table card full width |
| 768px | Table keeps all columns; traffic columns may shrink, no page horizontal scroll |
| 375px (≤640px) | Stacked card mode: every cell carries `data-label`, state badge and primary action visible without expanding |

- Stacked mode (≤640px) is the shared §2.2 pattern: label/value
  rows in column order, actions row last, disabled reason still
  visible (§4.3); the page never scrolls horizontally at 375px.
- Create/edit modals follow §2.4/G15 at every viewport: 520px /
  640px width capped by viewport, body-only scroll, fixed
  header/footer.
- Acceptance: screenshots at 1440/1024/768/375px (dark FA core
  set, light EN sample per #71 matrix) show no horizontal page
  scrollbar; 375px stacked screenshot shows `data-label` on
  every cell with badge + primary action visible unexpanded.

## 8. Accessibility

- Table semantics: real `<table>` with `<th scope="col">`,
  no `aria-sort` (no sorting in the current phase), caption or
  `aria-label`
  naming the list; stacked mode keeps the same DOM semantics.
- Every icon action has an accessible name in the active
  language including the tunnel name (e.g. "Delete tunnel
  «name»"); focus-visible ring is the shared §2.1 ring, never
  removed.
- Filter changes and list-state changes announce via a polite
  live region: result count, empty/filtered-empty, error, and
  Checking → Active transitions; loading sets `aria-busy` on
  the table card.
- Modals: focus trap, Escape closes, focus restored to the
  invoker (G15); validation errors are programmatically
  associated (§4) and focus moves to the first error.
- Touch targets: row actions and filter controls ≥44px on
  coarse pointers (P2 G18), 32px fine pointer, without visual
  size change.
- Acceptance: keyboard-only completion of filter → create →
  edit weight → delete; live-region announcements verified for
  filter and error; coarse-pointer target check ≥44px on row
  actions; focus visible in every screenshot state.

## 9. Resolved items (D1–D12, #95)

All former open items are decided; conditions stay explicit:

- Start/stop (D9): overflow menu only, only with real Backend
  semantics; otherwise not shown (§4.3).
- Benchmark freshness (D3): stale style, never suppression;
  exact age limit only from Backend/QA evidence, run timestamp
  required in the payload (§4.1).
- Bulk actions (D1): none in phase 2 (§4.3).
- Traffic windows (D10): fixed 7d/30d columns (P0 decision 3);
  no user-selectable window.
- Pending (D2): Backend owns the transition; no UI threshold
  (§5).

## 10. Sign-off

Sign-off follows §4.6 and the #71 screenshot matrix: populated,
empty, filtered-empty, error, loading, create (with and without
benchmark chip), delete confirm and disabled-reason shots in
the core set (1440/375px, dark/light, FA/EN), plus the §7
viewport samples. UI/UX signs off only when F02, F08 and F23
acceptance lines above pass on the same `dev` build; the §9
conditions (Backend semantics/evidence) gate only the actions
they name, not sign-off of the decided scope.
