# Quantum Panel — Agents Design Spec (Phase 2)

Status: normative UI/UX specification for the agents section.
Base: upstream `dev` `f44a535` at authoring; re-verify before
implementation starts. This spec consolidates — and does not
repeat — [`phase1-acceptance.md`](./phase1-acceptance.md) §4.1,
P0 decision 1 in [`phase1-p0-decisions.md`](./phase1-p0-decisions.md)
(#60, one Add-agent flow / one modal system), P1 A2–A3 (#63),
P2 A4 (#66), gaps A1–A4 in
[`sections-gap-review.md`](./sections-gap-review.md), fix-queue
items F01/F07/F09 in
[`frontend-fix-queue.md`](./frontend-fix-queue.md) (#75), and
state copy in [`state-copy-fa-en.md`](./state-copy-fa-en.md)
(#77), status vocabulary in
[`status-badge-standard.md`](./status-badge-standard.md) (#139,
§4/§7), and D1/D2/D4/D5 verdicts in
[`open-design-decisions.md`](./open-design-decisions.md) (#95,
senior-manager verdicts 2026-12-28). Where this spec and an earlier decision conflict, the
earlier decision wins and this file is corrected. Docs only: no
code or token change is claimed. UI/UX owns acceptance; Frontend
#1 owns implementation (F01/F07/F09 owners per #75).

Conventions: sizes/tokens are acceptance §1–§2 values; "Acceptance"
lines are measurable and each maps to a screenshot in the #71
matrix (`agents-<state>-<width>-<theme>-<lang>.png`) or a grep/
keyboard test. Copy keys are #77 keys; literal FA/EN strings live
there, not duplicated here.

## 1. Page layout

One list surface, top to bottom: page header (one `<h1>` 24px,
agent count as sub-caption, primary CTA at inline-end), optional
KPI strip, filter bar (§3), table card (§2), pager. No second
list, card grid, or detail page on this page; agent detail opens
in the inline-end detail drawer (D5 as amended by the DD1 verdict,
2026-12-28), with no agent detail page, dialog-only detail, or
expandable row detail. Frontend #1 owns both the drawer shell and
the agent-detail connection; UI/UX owns text and acceptance; QA
verifies. Shell width/padding/gaps follow
P1 G5; card radius `--r-lg`; section spacing `--sp-4` multiples
only, no off-grid values.

- Header CTA: primary §2.1 button, label `state.shared.add_agent`
  («افزودن ایجنت» / "Add agent") — the one name from #60, also
  used as dialog title and empty-state CTA.
- KPI strip (only if data exists): shared §2.3 stat cards, equal
  heights, tabular values; the agents KPI card is one focusable
  element with an accessible name and `--ac-b30` border hover
  only (P2 G16); non-interactive KPIs have no hover.
- Acceptance: exactly one `<h1>`; one primary CTA in header;
  grep for a second agents list container = 0; screenshot
  `agents-populated-1440-dark-fa.png` shows header → filters →
  table → pager with `--sp-4` rhythm.

## 2. Table and stacked cards

Shared §2.2 table (`.ent-tbl` in `.ent-tbl-wrap`), no `.mtb-*`
overrides (P1 A2 / F07). Columns, in order: status, name, role,
location (country/datacenter), version, last seen, actions.
Numeric/version/last-seen columns end-aligned with tabular
numerals; name start-aligned. Row order is fixed — status,
then name — with no sortable columns or sort controls (D4).
No bulk actions in phase 2: no multi-select checkbox column,
selection bar, or bulk delete/restart; actions are single-row
only (D1). Row height, header style and cell
padding are §2.2 exact; minimum font-size 12px everywhere in the
section.

- Status: the one `.badge` component (status-badge standard
  §3), dot + text label, never color alone. Display vocabulary
  is fixed (§4/§7): **Online/آنلاین** (`ok`), **Offline/آفلاین**
  (`err`), **Pending/در انتظار** (`info`), **Unknown/نامشخص**
  (`dim`, hollow dot), **Revoked/باطل‌شده** (`err`). No other
  status word is shown in this section; unknown backend values
  fall back to Unknown `dim`, never the raw string. Token
  colours only, no hex literals in agents CSS/JS.
- Name cell: name in `<bdi>`, ellipsis truncation with `title`
  for the full value; secondary line (IP/host) 12px `--dim`,
  LTR in `<bdi dir="ltr">`.
- Row actions: §2.1 icon buttons (32px fine pointer, ≥44px
  coarse), each with an accessible name in the active language;
  edit and delete always present; state-unavailable actions stay
  visible, disabled, with visible reason text (P2 U4 pattern,
  copy `state.shared.action_unavailable` +
  `state.agents.disabled.description`).
- Stacked mode ≤640px (P1 A3 / F09): each row becomes a card,
  every cell carries `data-label` in the active language, status
  badge stays in the card header line, actions in a footer row;
  no horizontal page scroll at 375px.
- Acceptance: grep `.mtb-cdd` = 0 and `.mtb-` in agents markup
  = 0; font-size <12px in agents CSS = 0; every `<td>` has
  `data-label`; screenshots populated 1440 and 375, FA/EN,
  dark/light, show no overflow and no color-only status.

## 3. Filter and search

Shared §2.6 filter bar, one pattern: search input (name/IP/host),
status dropdown, role dropdown, Clear filters ghost button.
Dropdowns are the shared §2.6 component, not `.mtb-cdd`. Search
is debounced, filters combine with AND, and the active filter
set is reflected in the result count sub-caption. Clearing
restores the unfiltered list and page 1. Filter state survives
pagination; changing any filter resets to page 1.

- Pager: §2.1 ghost/compact buttons, current page marked with
  `--ac` text/border, prev/next at the ends visibly disabled
  and unfocusable (acceptance §4.1).
- Filtered-empty is distinct from empty (§5): filtered-empty
  shows the §2.2 filtered-empty pattern with Clear filters as
  the action, never the Add-agent CTA.
- Acceptance: keyboard-only filter + pager walk completes with
  visible focus at every stop; disabled pager ends are skipped
  by Tab; filtered-empty screenshot 375 light EN shows Clear
  filters and no Add-agent CTA; search matches name and IP.

## 4. Add / edit / delete — unified modal

All three flows use the single `.ent-modal` system per #60
decision 1 (640px wizard modifier for add, 520px for edit/
delete, P2 G15 dimensions/close button). `.mtb-modal` is
deleted, not restyled (F01). Field set, steps, expiry presets
(default 30, chips 7/30/90/365), result step and button order
are exactly #60; they are not re-decided here.

- Validation: P2 A4 inline §2.5 — Next stays enabled, invalid
  fields get `--er` border + 12px message replacing the hint,
  `aria-invalid`/`aria-describedby`, focus to first error;
  toast only for server/network failure, values preserved.
- Submit: §2.1 loading (16px spinner + progress text), fields
  disabled in flight, double-submit impossible; failure shows
  an error banner at the top of the modal body.
- Edit: same form fields prefilled, single step, primary label
  Save; role change never clears name/location values.
- Delete: danger-variant confirm naming the agent in the active
  language («حذف ایجنت «نام»؟» / "Delete agent “name”?"),
  destructive button is not the default focus.
- Result step: enrollment code and commands in readonly mono
  `<bdi dir="ltr">` blocks, each with its own Copy secondary
  button and the "shown only once" warning above the code (#60).
- Acceptance: grep `mtb-modal` = 0 and `mtbAgentModal` = 0;
  keyboard-only add completion with focus trap and restore to
  invoker; invalid-advance screenshot shows inline errors with
  focus on the first; double-click Create mints one code;
  delete-confirm screenshots FA/EN contain the agent name.

## 5. States

Copy is #77 `state.agents.*` verbatim; this section fixes only
placement and behavior. Shell and filter bar stay usable in
every state except first-load loading.

| State | Placement / behavior | Copy keys |
|---|---|---|
| empty | Table card body replaced by empty pattern; Add-agent CTA opens §4 | `state.agents.empty.*`, `state.shared.add_agent` |
| filtered-empty | §2.2 pattern inside table card; Clear filters action | §3 above |
| error | Per-card error in table card, Retry refetches list only; stale rows, if any, stay visible and marked stale | `state.agents.error.*`, `state.shared.retry` |
| loading | Skeleton rows at final row height, count = page size; no layout shift when data lands | `state.agents.loading.*` (aria-live) |
| pending | Row-level: newly created agent shows the **Pending/در انتظار** `info` badge + provisioning text until first connection; other rows unaffected. Backend owns the pending→error transition; the UI sets no timeout/threshold and only renders API state (D2) | `state.agents.pending.*` |
| disabled | Row action visible disabled with visible reason; focus skips it | `state.shared.action_unavailable`, `state.agents.disabled.description` |

- Acceptance: empty vs filtered-empty vs error screenshots are
  visually distinct at 1440 dark FA; skeleton-to-data swap
  moves no element by more than 0px (row height identical);
  error Retry recovers without page reload; pending row shows
  the Pending `info` badge + text, not a spinner alone, and
  Unknown renders `dim` (hollow dot), never `warn`.

## 6. FA RTL / EN

Logical properties throughout (acceptance §3.4 / P1 G13): table
column order, filter order, pager direction and modal footer
mirror in RTL; icons that imply direction mirror, status dots
and logos do not. Agent names, IPs, hostnames, versions and
enrollment values render LTR in `<bdi>` with tabular numerals.
Dates follow Q4 explicitly: FA Jalali, EN Gregorian, always with
explicit locale; a stored calendar preference does not override
Q4 in the current phase. Relative "last seen" text is
localized, the absolute value is in `title`. No string is
hard-coded in markup — every label resolves through the #77 /
existing i18n keys, one name per concept per language.

- Acceptance: FA and EN screenshots at 1440/375 show mirrored
  layout with zero clipped or reordered values; grep for
  physical `left:`/`right:` in agents CSS = 0 (logical
  properties only); long FA and EN names truncate identically.

## 7. Responsive viewports

| Width | Layout |
|---|---|
| 1440 | Full table, KPI strip in one row, filter bar one line |
| 1024 | Full table (all columns), KPI strip wraps 2×2 if present, filter bar one line |
| 768 | Table keeps status/name/role/last-seen/actions; location and version move to the name cell secondary line; filter bar wraps to two lines |
| 375 | Stacked cards (§2), filter bar stacked, primary CTA full-width reachable without horizontal scroll, modal full-height sheet per G15 |

Breakpoints are the shared 1024/768/640 set (P1 G5/G6); no
section-private breakpoint. Touch targets ≥44px on coarse
pointers at every width (P2 G18).

- Acceptance: screenshots populated at 1440/1024/768/375, FA
  dark, show the table above with no horizontal page scroll at
  any width; column drop at 768 loses no data (secondary line
  carries location + version).

## 8. Accessibility

- Landmarks/headings: one `<h1>`, table has a caption or
  `aria-label` in the active language, column headers are
  `<th scope="col">`; there are no sortable headers (D4), so
  no `aria-sort` is rendered.
- Focus: visible `--ac` focus ring on every interactive
  element; modal focus trap + restore (§4); focus order follows
  visual order in both directions.
- Names/labels: every icon-only action, filter control and
  pager button has an accessible name in the active language;
  form fields use §2.5 label + hint/error association.
- Status and validation are never color-only (dot + text;
  border + message). Contrast meets acceptance §1 (text pairs
  ≥4.5:1, sky-blue hue 202 tokens).
- Live regions: loading/pending announcements via `aria-live`
  polite using #77 loading/pending titles; error banner uses
  `role="alert"` once, not on every retry.
- Motion: skeleton shimmer and modal transitions respect
  `prefers-reduced-motion`.
- Acceptance: keyboard-only completion of filter, pager, add,
  edit and delete; screen-reader pass names every action;
  axe-equivalent check reports zero critical violations on
  populated and empty states; focus ring visible in screenshots.

## 9. Resolved decisions (D1–D12 alignment)

Former open items are closed by the #95 senior-manager
verdicts (2026-12-28); none remains open here:

1. Bulk actions — **closed, D1(a):** no bulk actions in
   phase 2 (§2); revisit only after sign-off by new verdict.
2. Sortable columns — **closed, D4(a):** fixed order
   (status, then name), no sorting (§2, §8).
3. Agent detail surface — **closed, D5 as amended (DD1 option B,
   2026-12-28):** inline-end detail drawer, no detail page and no
   dialog-only detail (§1, §4). Frontend #1 owns the drawer shell
   and agent connection; UI/UX owns text/acceptance; QA verifies.
4. Pending timeout — **closed, D2(c):** Backend owns the
   pending transition; no UI threshold (§5). Any backend-side
   value is Backend's to define; none is invented here.
5. D3 (benchmark freshness) does not apply to agents; the
   §5 stale-row marking on error stands as written, with no
   age limit set by this spec.

## 10. Sign-off

Implementation is accepted when F01, F07 and F09 acceptance
lines in #75 pass, the §5 state screenshots and §7 viewport
set are captured per the #71 matrix, and UI/UX signs the
agents row of the §4.6 sign-off. Until then agents remains
0 pass / 3 partial / 3 fail per the visual-review delta, and
no screenshot or pass is claimed by this document.
