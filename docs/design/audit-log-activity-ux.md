# Audit log and activity UX — Quantum UI Lead, UI/UX

Status: design specification and live-code re-audit on `dev`
`4c782e9` (2026-12-28). Docs only; no panel code changes in this PR.
Open/pending PRs receive no credit; only merged `dev` code is counted.
Screenshots: **0/108 taken, no visual sign-off claimed.**

Related merged standards: [state copy](state-copy-fa-en.md),
[empty/error state](empty-error-state-standard.md),
[search/filter/toolbar](search-filter-toolbar-standard.md),
[table](table-standard.md).

## 1. What exists today (evidence)

- A real security audit log exists in the backend. Every
  state-changing API call is recorded (method, path, status, never the
  body) and `GET /api/audit?n=&q=` returns newest-first entries with
  secrets redacted server-side (`internal/panel/audit.go:11`,
  `internal/panel/audit.go:104`).
- Rotation is size-based in code (rotate at 2 MiB, keep 3 files,
  `internal/panel/audit.go:14`). **No time-based retention is stated
  anywhere in the UI, and none may be invented**: how far back a user
  can actually see depends on write volume. Any retention wording in
  the UI requires Backend evidence first (see AL1).
- The dashboard fetches `/api/audit?n=4` but renders only the first
  entry, truncated to 140 characters (`internal/panel/app.js:3146`),
  into an element id (`fleetEvents`) that does not exist in
  `internal/panel/index.html` — the activity render is dead code.
  The `dash_events` / `dash_events_empty` copy keys exist
  (`internal/panel/app.js:802`) but reach no visible surface.
- Three other event surfaces ship with different shapes: Watchdog
  Event Log (last 10, time + detail, `internal/panel/index.html:2942`,
  rendered at `internal/panel/app.js:7807`), Panel errors (table,
  filter, refresh, `internal/panel/index.html:2568`, loaded at
  `internal/panel/app.js:4681`), and journal logs (service segment,
  search, level, line count, `internal/panel/index.html:2546`).
  Alerts history is a fourth dialect (latest 30, table,
  `internal/panel/meshtabs.js:3741`).
- The only export pattern in the panel is billing CSV
  (`internal/panel/meshtabs.js:3793`): authenticated fetch, blob
  download, success/failure message. There is no audit/activity
  export.
- Terminal commands are audit-logged with secrets redacted and the UI
  points users to "Logs → Panel errors"
  (`internal/panel/index.html:3485`), but Panel errors shows failed
  actions, not the audit trail — the pointer does not match the
  destination.

## 2. Principles

1. **One timeline, named sources.** Audit, watchdog, panel errors,
   alerts and journal lines are different records; the UI must label
   the source of every entry and never merge them into an unlabelled
   stream that implies one record type.
2. **Structured entry, raw line on demand.** An entry shows time,
   actor, action, target and outcome as fields. The raw log line is
   available in a detail expansion, escaped, never as the primary
   rendering and never truncated silently (no 140-character slice).
3. **Privacy by default.** Secrets are redacted server-side before
   the UI sees an entry; the UI additionally never renders tokens,
   passwords or full IPs beyond what Backend publishes as a field.
   Copy and export carry the same redaction as the screen.
4. **No invented retention.** The UI states only what Backend
   evidences: rotation policy, oldest available entry, and whether
   older entries exist beyond the current page. No "last 30 days"
   style claim without that evidence.
5. **One copy system (SC9).** All empty/loading/error/filtered copy
   uses the approved `state.*` keys and exact FA/EN text of the
   state-copy standard as the single source; no parallel system,
   synonymous key or new hardcoded text. `tuNoVitals` uses the
   approved dashboard copy-pack text.
6. **Export is an audited action.** Exporting the audit log is itself
   recorded in the audit log, requires the same authentication as
   viewing, and exports exactly the filtered set the user sees —
   never a silent superset.

## 3. Timeline specification

- Dedicated Audit view reachable from Logs, plus a dashboard
  activity card showing the latest entries (real element, latest
  first) linking into the full view with the same filter applied.
- Order is newest first, matching the API; the order is stated in
  the UI and is not user-sortable into a misleading sequence
  (consistent with fixed-order decision D4 where it applies).
- Each row: time (explicit locale; FA Jalali / EN Gregorian per Q4,
  technical values in `<bdi>`), actor, action, target, outcome badge
  (status-badge standard: token colour + text + shape, never colour
  alone). Row expansion shows the full redacted raw line and fields.
- Pagination is cursor/page based from Backend; the UI shows
  "showing X of Y" only when Backend provides a total, otherwise
  "showing X" with a Load more action. Client-side slicing of a
  fixed fetch (today's `n=4`, `n=50`, 30) is not pagination.
- Live updates: new entries are announced politely and prepended
  only on user action or with a visible "new entries" affordance;
  the list never reorders under keyboard focus or while reading.

## 4. Filter and search specification

- One toolbar (search/filter standard): text search mapped to the
  API `q` parameter, source filter, outcome filter, actor filter
  and time range — each only where Backend supports it as a query;
  unsupported filters are not faked client-side over one page.
- Active filters are visible as removable chips with a result count
  in a polite live region; clearing restores the unfiltered timeline.
- Filtered-empty is a distinct state from truly-empty, using
  `state.*` copy, with a Clear filters action.
- Filter state is reflected in the URL hash so a view is shareable
  and survives reload, consistent with existing tab hash behaviour.

## 5. Export specification

- Export follows the billing CSV pattern (authenticated fetch, blob
  download, success/failure feedback) extended with: format choice
  only if Backend offers it, filename containing source and date
  range, and a pre-export summary (entry count, range, filters).
- Export contains the redacted structured fields, not raw unredacted
  lines. If Backend cannot guarantee redaction in export, export
  does not ship.
- Failure uses error-recovery copy with Retry of the same export;
  no partial file is presented as complete.

## 6. States

All five states per surface, `state.*` copy only: loading skeleton
matching row shape; empty (no entries recorded yet); filtered-empty;
error with Retry of the exact failed load (no dead Retry, no raw
Backend text); partial/stale with Backend timestamp and stale
styling per D3/D12 — no invented staleness threshold. Permission
denial (403) is distinct from session expiry (401) and offline.

## 7. Accessibility

Timeline is a table or list with proper headers/labels, keyboard
reachable expansion, visible focus, outcome never colour-alone,
forced-colors safe badges, reduced-motion respected for prepend
animation, and result counts announced. No compliance claim is made
here; QA execution is required.

## 8. Matrix — 6 surfaces × 8 checks = 48

Checks: (1) timeline/order, (2) filter/search, (3) detail/expansion,
(4) export, (5) privacy/redaction, (6) states/SC9 copy,
(7) keyboard/a11y, (8) retention honesty.

| Surface | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Dashboard activity | fail | fail | fail | fail | partial | fail | fail | fail |
| Watchdog event log | partial | fail | partial | fail | partial | partial | partial | fail |
| Panel errors | partial | partial | partial | fail | partial | partial | partial | fail |
| Journal logs | partial | partial | partial | fail | partial | partial | partial | partial |
| Alerts history | partial | fail | partial | fail | partial | partial | partial | fail |
| Billing CSV (export pattern) | partial | partial | fail | partial | partial | partial | partial | fail |

Tally: **0 pass / 30 partial / 18 fail of 48.**
Dashboard activity fails because the render target does not exist
and only one truncated entry would show. No surface passes export
for audit data, retention honesty, or SC9 copy today.

## 9. Fix queue

| ID | Item | Owner |
|---|---|---|
| AL1 | Publish structured audit fields, total/cursor, oldest-available and retention evidence; no UI retention claim before this | Backend |
| AL2 | Dedicated Audit view: timeline, source labels, row expansion with full redacted line | Frontend #1 |
| AL3 | Fix or remove dead dashboard activity render; real card linking to Audit view | Frontend #1 |
| AL4 | Toolbar filters mapped to Backend queries, chips, counts, URL hash state | Frontend #1 |
| AL5 | Export with redaction guarantee, summary, audited export action, Retry | Backend + Frontend #1 |
| AL6 | Five states with `state.*` copy only (SC9); filtered-empty distinct | Frontend #1/#2 |
| AL7 | Correct terminal hint destination to the Audit view | Frontend #2 |
| AL8 | Unify watchdog/alerts/panel-error entry shape with timeline fields | Frontend #2 |
| AL9 | Keyboard, focus, live-region and forced-colors acceptance | QA |
| AL10 | Screenshot evidence for timeline/filter/export states within the 108 pack | QA + UI/UX |

UI/UX owns text and acceptance; Frontend #1/#2 own implementation in
their sections; Backend owns fields, redaction and retention
evidence; QA only verifies. Quality first, speed second; all 10 team
rules stand. Screenshots remain **0/108** and no sign-off is claimed.
