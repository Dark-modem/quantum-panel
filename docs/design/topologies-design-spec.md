# Quantum Panel — Topologies Design Spec (Phase 2)

Status: normative UI/UX specification for the topologies section.
Base: upstream `dev` `f44a535` at authoring; re-verify before
implementation starts. This spec consolidates — and does not
repeat — [`phase1-acceptance.md`](./phase1-acceptance.md) §4.2,
P0 decision 2 in [`phase1-p0-decisions.md`](./phase1-p0-decisions.md)
(#60, graph fixed-height + token colors), P0 decision 3 (#60,
one tunnels list; detail sub-list read-only), P1 T2–T4 (#63),
gaps T1–T4 in [`sections-gap-review.md`](./sections-gap-review.md),
fix-queue items F03/F14 in
[`frontend-fix-queue.md`](./frontend-fix-queue.md) (#75), and
state copy in [`state-copy-fa-en.md`](./state-copy-fa-en.md)
(#77), status vocabulary in
[`status-badge-standard.md`](./status-badge-standard.md) (#139,
§4/§7), and D2/D6/D7/D8 verdicts in
[`open-design-decisions.md`](./open-design-decisions.md) (#95,
senior-manager verdicts 2026-12-28). Where this spec and an earlier decision conflict, the
earlier decision wins and this file is corrected. Docs only: no
code or token change is claimed. UI/UX owns acceptance;
Frontend #2 owns implementation (F03/F14 owners per #75).

Conventions: sizes/tokens are acceptance §1–§2 values;
"Acceptance" lines are measurable and each maps to a screenshot
in the #71 matrix (`topologies-<state>-<width>-<theme>-<lang>.png`)
or a grep/keyboard test. Copy keys are #77 keys; literal FA/EN
strings live there, not duplicated here.

## 1. List and detail layout

Two surfaces in one section. List: page header (one `<h1>`
24px, topology count as sub-caption, primary Create CTA at
inline-end), shared §2.2 table card (`.ent-tbl`), pager.
Detail: back action, detail header (one `<h1>` 24px, status
badge dot + text, §2.1 actions), hero stats (§2), graph card
(§3), members card (§4), related-tunnels sub-list card (§4).
No third surface; create/edit is the wizard (§5), delete is a
confirm (§5). Shell width/padding/gaps follow P1 G5; card
radius `--r-lg`; section spacing `--sp-4` multiples only.

- List columns, in order: status, name, members, tunnels,
  health, updated, actions. Status display vocabulary is fixed
  (status-badge standard §4/§7): **Active/فعال** (`ok`),
  **Degraded/افت‌کرده** (`warn`), **Down/قطع** (`err`),
  **Unknown/نامشخص** (`dim`, hollow dot), and
  **No tunnels/بدون تونل** (`dim`) when the topology has none.
  The same words appear in the detail header badge; raw backend
  strings are never rendered. Numeric columns end-aligned with
  tabular numerals; name start-aligned in `<bdi>` with ellipsis
  truncation + `title`; minimum font-size 12px everywhere.
- Row click/tap opens detail; row actions (edit, delete) are
  §2.1 icon buttons with accessible names and do not trigger
  row navigation. Unavailable actions stay visible, disabled,
  with visible reason text (P2 U4 pattern).
- Detail header actions: primary Edit, secondary/ghost Delete
  (danger variant in confirm only), back is a ghost button
  with a direction-mirroring icon (§7).
- Acceptance: exactly one `<h1>` per surface; grep for a
  section list dialect (`.mtb-`, `.topo-list`) = 0; screenshots
  `topologies-populated-1440-dark-fa.png` and detail 1440 show
  header → table and header → stats → graph → members →
  tunnels with `--sp-4` rhythm and no color-only status.

## 2. Hero stats

Shared §2.3 KPI/stat component per P1 T2 — no `.topo-hero` /
`.mtb-agstatbig` markup, no 10/18px off-grid gaps. Stats:
members, tunnels, active links, degraded/down links; label,
tabular value, sub-caption; equal heights in a row, gap
`--sp-4`; card titles `--fs-h4`. Health values carry dot +
text in the §1 vocabulary (Active `ok` / Degraded `warn` /
Down `err` / Unknown `dim`), never color alone. Non-interactive stats have no hover.

- Acceptance: grep `.topo-hero` = 0 and `.mtb-agstatbig` = 0;
  detail screenshots 1440/768/375 show equal-height stats,
  2×2 at 768, stacked pairs at 375, values tabular ≥12px.

## 3. Graph

Layout is force-directed with collision spacing (D6(a),
#95 verdict 2026-12-28) — no layered/tiered layout, as mesh
topologies have no natural tiers. Any node cap or
clustering threshold is set only from a large-topology
fixture with Frontend #2 evidence, not assumed here; no
large-graph acceptance is claimed until that fixture passes.

The #60 decision 2 contract, referenced not re-decided:
fixed-height block (240px ≥768px, 200px 641–767px, 180px
≤640px), final height in every state, internal pan/zoom only,
page never scrolls sideways; token colors only (`--sc1`,
`--sc2`, `--ok`/`--wr`/`--er`, selection ring `--ac` 2px +
check/label, labels `--tx2`/`--mu` ≥12px, grid `--ln`,
surface `--s1` on `--bg`); flag artwork is the only hex
exemption; legend is dot + label in every populated state.
Controls: §2.1 icon buttons Zoom in / Zoom out / Fit with
accessible names in the active language, scale clamped
0.5×–2×, Fit restores the whole topology; Ctrl/⌘+wheel zooms,
plain wheel scrolls the page, pinch zooms, one-finger drag
pans only after a movement threshold. Node click/tap selects
and shows the node label + status text; selection is never
color alone.

- Acceptance: F03 lines pass — screenshots populated
  1440/375 dark FA and graph-selected 1440 show contract
  height, no horizontal scrollbar, legend dot + label; grep
  hex in `topology.js` outside flag artwork = 0 and
  `.topo-map-scroll` = 0; computed node/link colors equal
  token values in both themes.

## 4. Members and related tunnels

Members card: shared §2.2 table (status, name, role, location,
last seen) or stacked cards ≤640px with `data-label` on every
cell (P1 A3 pattern); member names/IPs in `<bdi>`, status dot
+ text in the agents vocabulary (Online/Offline/Unknown/
Revoked, status-badge standard §7), not the topology words. Members are read-only here — add/remove membership is
the wizard/edit flow (§5), not inline row editing. Related
tunnels: read-only sub-list card per #60 decision 3 showing
count + top rows (name, endpoints, status badge in the
tunnels vocabulary Active/Degraded/Down/Checking (§7 of the
status-badge standard), weight —
read-only here; weights are edited in the wizard only, never
inline in detail or on the graph edge, D7(a)) and
one "View all tunnels" action opening `#tab-mtun` filtered to
this topology; the legacy `#tunnelsListCard` div list is
deleted, not restyled. Empty sub-list keeps detail header and
stats rendered (§6).

- Acceptance: grep `#tunnelsListCard` = 0; detail screenshot
  1440 shows members + tunnels cards with shared table
  metrics; "View all tunnels" lands on the tunnels table with
  the topology filter visibly applied; stacked 375 shows
  `data-label` on every cell and no horizontal page scroll.

## 5. Create / edit / delete flow

Create and edit use the shared wizard pattern per P1 T3: one
stepper (step dots/labels from tokens, current step `--ac`,
completed step check + label), shared selectable cards
(selected = `--ac` border 2px + check icon +
`aria-pressed`/radio semantics, distinguishable without
color), shared §2.6 dropdowns (country picker included), no
`.tu-cards`/`.tu-pick-ok`/`.topo-dd-*` dialects. Steps:
identity (name, description), members (selectable agent
cards), links (pairing/weights), review. No topology
templates or presets in phase 2 — create always starts from
the blank wizard (D8(a)); no preset content is invented here. Back/Next labels are
identical across steps in each language; Next is disabled
until the step is valid, with the reason visible as §2.5
hint/error text under the footer. Validation is inline §2.5
(P2 A4 pattern): `--er` border + 12px message,
`aria-invalid`/`aria-describedby`, focus to first error;
toast only for server/network failure, values preserved.
Submit shows §2.1 loading, fields disabled in flight,
double-submit impossible; failure shows an error banner at
the top of the wizard body. Edit opens the same wizard
prefilled at step 1; changing members never clears identity
values. Delete is a danger-variant `.ent-modal` confirm
naming the topology in the active language, destructive
button is not the default focus, and states the member/tunnel
consequence count before confirming.

- Acceptance: F14 wizard lines pass — grep `.tu-cards` = 0
  and `.topo-dd-` = 0; keyboard-only create completion with
  focus trap and restore to invoker; grayscale screenshot of
  a selected card is distinguishable by border + check;
  invalid-step screenshot shows the visible Next reason;
  delete-confirm screenshots FA/EN contain the topology name
  and counts; double-click Create creates one topology.

## 6. States

Copy is #77 `state.topologies.*` verbatim; this section fixes
only placement and behavior. Errors are per-card per P1 T4 —
list, detail, graph, members and tunnels cards fail and retry
independently; page banner `#topologyError` is deleted; a
failed graph never blanks the page.

| State | Placement / behavior | Copy keys |
|---|---|---|
| empty | List card replaced by empty pattern; CTA is `state.shared.add_agent` per #77 (topologies are built from agents); detail with no tunnels: empty pattern inside tunnels card, header/stats/graph stay | `state.topologies.empty.*`, `state.shared.add_agent` |
| error | Per-card `.ent-empty.ent-error` with Retry refetching only that card; other cards stay usable; stale content, if any, stays visible and marked stale | `state.topologies.error.*`, `state.shared.retry` |
| loading | Skeleton rows/stats/graph block at final heights (§3); no layout shift when data lands | `state.topologies.loading.*` (aria-live) |
| pending | Link-probing state: graph and health stats show the **Checking…/در حال بررسی…** `info` badge while links are measured; nodes/links render, values update in place without height change. Backend owns the pending→degraded/down transition; the UI sets no threshold and only renders API state (D2) | `state.topologies.pending.*` |
| disabled | Graph controls visible disabled with visible reason until a node exists; focus skips disabled controls | `state.topologies.disabled.*` |

- Acceptance: empty vs error vs loading screenshots are
  visually distinct at 1440 dark FA; forced graph failure
  shows per-card error + Retry with list/detail intact and
  Retry refetches only the graph; skeleton-to-data swap moves
  no element by more than 0px; pending screenshot shows the
  Checking `info` badge + text, not a spinner alone; unknown
  topology renders Unknown `dim`; grep
  `#topologyError` = 0.

## 7. FA RTL / EN

Logical properties throughout (acceptance §3.4 / P1 G13):
list/detail column order, header actions, pager and wizard
footer mirror in RTL; direction icons mirror, status dots,
flags and the graph canvas do not — graph node coordinates
are data, not layout, and node labels stay readable in both
directions with names/IPs in `<bdi>` LTR. No `direction:ltr`
scroll hack remains (#60). Every label resolves through #77 /
existing i18n keys, one name per concept per language; dates
follow Q4 explicitly: FA Jalali, EN Gregorian, always with
explicit locale, absolute value in `title`; a stored calendar
preference does not override Q4 in the current phase.

- Acceptance: FA and EN screenshots at 1440/375 show mirrored
  chrome with zero clipped or reordered values and identical
  graph geometry; grep for physical `left:`/`right:` in
  topologies CSS = 0; long FA and EN topology names truncate
  identically.

## 8. Responsive viewports

| Width | Layout |
|---|---|
| 1440 | List full table; detail stats one row, graph 240px full width, members/tunnels stacked cards full width |
| 1024 | List full table; stats one row, graph 240px, wizard selectable cards 3-up |
| 768 | List keeps status/name/members/health/actions (tunnels + updated move to name secondary line); stats 2×2; graph 240px; wizard cards 2-up |
| 375 | Stacked cards for list/members/tunnels, stats stacked pairs, graph 180px single column, wizard cards 1-up, modal full-height sheet per P2 G15 |

Breakpoints are the shared 1024/768/640 set (P1 G5/G6); no
section-private breakpoint. Touch targets ≥44px on coarse
pointers at every width (P2 G18), graph controls included.

- Acceptance: screenshots populated at 1440/1024/768/375, FA
  dark, show the table above with no horizontal page scroll
  at any width; column drop at 768 loses no data (secondary
  line carries tunnels + updated).

## 9. Accessibility — including graph keyboard access

- Landmarks/headings: one `<h1>` per surface, tables have a
  caption or `aria-label` in the active language, column
  headers are `<th scope="col">`.
- Graph region is focusable with a visible `--ac` focus ring
  and an accessible name + instructions in the active
  language; arrow keys pan the viewport, `+`/`-` zoom,
  `0` fits (same clamp as §3 buttons). Tab reaches nodes in
  DOM order with labels (keep `topology.js` behavior);
  Enter/Space selects the focused node; selection announces
  name + status via `aria-live` polite. Escape returns focus
  to the graph region. A visually-hidden text summary (node
  count, link count, health counts) precedes the graph for
  screen readers, updated on data change.
- Focus: visible ring on every interactive element; wizard/
  modal focus trap + restore (§5); focus order follows visual
  order in both directions; disabled controls are skipped.
- Names/labels: every icon-only action, graph control and
  pager button has an accessible name in the active language;
  form fields use §2.5 label + hint/error association;
  selectable cards expose pressed/radio state (§5).
- Status, selection and validation are never color-only.
  Contrast meets acceptance §1 (text pairs ≥4.5:1, sky-blue
  hue 202 tokens); graph labels ≥12px in both themes.
- Live regions: loading/pending announcements via `aria-live`
  polite using #77 titles; per-card error uses `role="alert"`
  once, not on every retry. Motion: skeleton shimmer, graph
  pan/zoom transitions and modal transitions respect
  `prefers-reduced-motion` (instant pan/zoom, no shimmer).
- Acceptance: keyboard-only completion of list → detail →
  graph pan/zoom/select → create/edit/delete; screen-reader
  pass names every control and node and reads the graph
  summary; axe-equivalent check reports zero critical
  violations on populated and empty states; focus ring
  visible in graph-selected screenshot.

## 10. Resolved decisions (D1–D12 alignment)

Former open items are closed by the #95 senior-manager
verdicts (2026-12-28); none remains open here:

1. Graph layout — **closed, D6(a):** force-directed (§3);
   any node cap comes from a large-topology fixture, not an
   assumed value, and large-graph acceptance waits for it.
2. Link weight editing — **closed, D7(a):** wizard-only;
   read-only in detail, no inline or graph-edge editing
   (§4, §5).
3. Pending threshold — **closed, D2(c):** Backend owns the
   pending transition; no UI threshold (§6). Any backend-side
   value is Backend's to define; none is invented here.
4. Templates/presets — **closed, D8(a):** none in phase 2
   (§5).
5. Stale content stays visible and marked stale on error
   (§6), never silently suppressed; D3's benchmark-freshness
   limit does not set a topologies value and none is invented
   here.

## 11. Sign-off

Implementation is accepted when F03 and F14 acceptance lines
in #75 pass, the §6 state screenshots and §8 viewport set
are captured per the #71 matrix, and UI/UX signs the
topologies row of the §4.6 sign-off. Until then topologies
remains 0 pass / 5 partial / 1 fail per the visual-review
delta, and no screenshot or pass is claimed by this document.
