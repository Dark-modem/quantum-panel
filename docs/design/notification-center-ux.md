# Notification center UX — Quantum UI Lead, UI/UX

Status: design specification and live-code re-audit on `dev`
`4c782e9` (2026-12-28). Docs only; no panel code changes in this PR.
Open/pending PRs receive no credit; only merged `dev` code is counted.
Screenshots: **0/108 taken, no visual sign-off claimed.**

Related merged standards: [feedback/toast](feedback-toast-standard.md),
[state copy](state-copy-fa-en.md),
[empty/error state](empty-error-state-standard.md),
[status/badge](status-badge-standard.md).

## 1. What exists today (evidence)

- A real bell inbox ships. The header bell
  (`internal/panel/index.html:1545`) opens a popover with two lists:
  "Key notes" (open alerts, first 4, `internal/panel/app.js:12283`)
  and "Notifications" (the inbox, `internal/panel/app.js:12300`).
  The inbox is backed by `GET /api/mesh/alerts/inbox` with cursor
  pagination, per-message mark-read and delete
  (`internal/panel/bell_inbox.go:28`, `internal/panel/bell_inbox.go:46`,
  routes at `internal/panel/meshalerts_api.go:22`), an unread count
  rendered as a badge capped at `9+`
  (`internal/panel/app.js:12304`), read/unread text per message, a
  10-second poll with a sequence guard, and focus restoration after
  re-render (`internal/panel/app.js:12320`). Delete is confirmed and
  the confirm copy honestly states active alerts are not changed
  (`internal/panel/app.js:12351`). There is **no mark-all-read**
  anywhere in the UI or API.
- The unread badge is visual only: the bell button's accessible name
  is the static "Notifications" (`internal/panel/index.html:1546`)
  and never includes the unread count or a critical state. On inbox
  load failure the badge is hidden (`internal/panel/app.js:12304`),
  so "unknown" and "zero unread" look identical.
- Open alerts and unread notifications are conflated on one badge:
  the badge turns critical-red when any open alert is `crit`
  (`internal/panel/app.js:12285`) while its number counts unread
  inbox messages. One element carries two meanings.
- Severity is colour-only in both lists: an 8px dot
  (`internal/panel/enterprise.css:3380`) with no severity text, shape
  or icon. Recovery, crit, warn and info differ only by dot colour
  (`internal/panel/app.js:12313`).
- The Alerts tab is a third surface: open alerts and the latest 30
  history rows as tables (`internal/panel/meshtabs.js:3741`), with
  rule thresholds shown as hints. History rows have no read state,
  no link back to the inbox message, and the 30-row cap is silent.
- Two toast systems ship (`.ent-toast`,
  `internal/panel/app.js:26`; `.mtb-toast`,
  `internal/panel/meshtabs.js:2950`) plus a legacy fallback. Error
  toasts auto-dismiss after 5s (`internal/panel/app.js:38`), toasts
  carry no action and no persistence, and raw backend error text
  still reaches toast bodies. Dedup/rate-limiting exists only for
  background errors (`internal/panel/app.js:70`).
- Banners are per-feature dialects (for example the tunnel
  recommendation banner, `internal/panel/index.html:1764`), not one
  banner shell; a dismissed or stale banner has no shared contract.
- External delivery is real and must not be re-invented: Telegram
  and generic webhook notifiers with sealed secrets
  (`internal/panel/meshalerts_notify.go:1`), a test-send endpoint
  (`internal/panel/meshalerts_api.go:116`), and a second, older
  link-alert config with its own webhook/Telegram switches
  (`internal/panel/alerts.go:17`). **No other channel (email, SMS,
  push, Slack, …) exists in merged code, and none may be promised
  in UI copy without Backend evidence.** Delivery success/failure
  is logged server-side; the UI shows no per-channel delivery state.
- Copy is not on the single system: inbox strings are hardcoded
  `tr('', …)` phrases and `state.*` keys from the state-copy
  standard are effectively unwired in `app.js`/`meshtabs.js`.
  Manager verdict SC9 (2026-12-28) stands: the 62 approved
  `state.*` keys and exact FA/EN text are the single source for
  state text; no parallel system, synonymous key or new hardcoded
  text; `tuNoVitals` is added with its approved text; the 29 dead
  keys are removed only after proof of no consumption, with tests.
- Both known P0s touch this surface: `entConfirm` focuses the
  danger button (`internal/panel/app.js:260`), which the inbox
  delete confirm inherits; `setBtnLoading` is shadowed
  (`internal/panel/app.js:117` vs `internal/panel/app.js:1542`),
  so busy state on notification actions cannot rely on it.

## 2. Principles

1. **One centre, named kinds.** Open alerts (a live condition),
   inbox notifications (a delivered message with read state) and
   toasts (transient feedback) are three kinds. The UI labels each
   kind and never merges them into one unlabelled stream or badge.
2. **Unread is a fact, not a colour.** Unread count, read state and
   severity are text (and shape/icon), never colour alone; the
   accessible name of the bell carries the unread count.
3. **Unknown is not zero.** A failed inbox load shows an explicit
   unknown state with retry; it never renders as "no notifications"
   or a hidden badge implying zero.
4. **No invented channels or thresholds.** Only Telegram and
   webhook delivery may be shown, exactly as configured; retention,
   expiry and escalation wording requires Backend evidence first.
5. **Every notification is actionable or honestly inert.** A
   message either deep-links to its target section or states why
   no action exists; deleting a message never implies resolving
   the underlying alert.
6. **One copy system (SC9).** All state text comes from the 62
   approved `state.*` keys; raw backend text never reaches the
   user; FA/EN parity with `<bdi>` around Latin technical values.

## 3. Contract

### 3.1 Bell and badge

- The bell button's accessible name includes state: "Notifications"
  plus, when known and non-zero, the unread count; when the inbox
  failed to load, an explicit unknown wording. The visual badge
  shows the exact count up to the agreed cap and is `aria-hidden`
  decoration once the name carries the number.
- Critical open alerts get their own indicator, separate from the
  unread badge; one element never carries both meanings.
- Polling keeps the sequence guard and visibility pause; a poll
  failure keeps the last known count labelled stale, it does not
  silently clear it.

### 3.2 Inbox list

- Each message shows severity as icon + text, title, target,
  timestamp (FA Jalali / EN Gregorian, explicit locale), and
  read/unread text. Unread messages are distinguishable without
  colour (weight + marker + text).
- Actions: mark read, delete (danger confirm, focus on Cancel —
  blocked on the `entConfirm` P0), and deep link to the target
  section where a real target exists. **Mark-all-read** is added
  only with a Backend endpoint and audit logging equal to the
  per-message action; until then the UI does not fake it by
  looping client-side deletes/reads.
- Pagination keeps newest/older cursor behaviour; the list states
  when older messages exist and never silently truncates.
- Five states per the empty/error standard: loading skeleton,
  empty ("no notifications yet" from `state.*`), error with retry
  of the exact failed page, partial (list shown, count unknown),
  and stale (last known list with timestamp).

### 3.3 Open alerts ("Key notes")

- The open-alert list states its cap ("showing 4 of N") with a link
  to the Alerts tab; rows deep-link to the alert target. Open
  alerts have no read state and the UI never implies one.
- "No open alerts" is shown only when the fetch succeeded and
  monitoring is enabled; monitoring-off and load-failure are
  distinct states, matching the dashboard health card contract.

### 3.4 Toasts and banners

- One toast shell and one banner shell per the feedback/toast
  standard: error/action toasts do not auto-dismiss, ok/info and
  warn follow the standard durations, hover/focus pauses, maximum
  stack with FIFO and coalescing of repeats, two live regions
  (polite/assertive) without double announcement.
- A toast that reports a persistent condition (alert fired,
  delivery failed) also lands in the inbox; the toast is the
  transient echo, the inbox is the record. Toasts never are the
  only copy of a notification.
- Banners are reserved for section-level conditions that persist
  until resolved or dismissed with a recorded dismissal; a banner
  never duplicates an inbox message verbatim without linking it.

### 3.5 External channels

- Settings show exactly the configured channels (Telegram,
  webhook) with masked secrets, a test-send with honest
  sent/failed/no-notifier outcomes, and the last delivery result
  only if Backend exposes it — otherwise no delivery claim.
- The two existing configs (mesh alerts and link alerts) are
  presented as one settings surface or explicitly labelled as two
  scopes; the UI never implies one switch controls both.
- Channel copy names no channel that merged code does not deliver.

### 3.6 Accessibility, RTL, theme, responsive

- The popover is a labelled region with `aria-expanded`/
  `aria-controls` (already present), Escape closes and returns
  focus to the bell, outside click closes, and focus is never
  lost on re-render (already guarded). On mobile it is a
  full-width sheet with 44px targets (already in CSS); forced-
  colors mode gets system-colour borders/dots — currently zero
  `forced-colors` rules ship, so this is new work, not a claim.
- Logical properties only (`inset-inline-*` already used for the
  badge/panel); timestamps and counts follow the FA/EN rules in
  §3.2; severity colours come from status tokens in both themes.

## 4. Matrix — 6 surfaces × 8 checks = 48

Checks: C1 single labelled source of truth · C2 unread/read state
honest · C3 severity not colour-only · C4 five states + SC9 copy ·
C5 keyboard/focus · C6 dedup/no-spam · C7 actionable/deep link ·
C8 RTL/theme/responsive/forced-colors.

| Surface | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Bell inbox popover | partial | partial | partial | partial | partial | partial | partial | partial |
| Open alerts (Key notes) | partial | fail | partial | partial | fail | partial | fail | partial |
| Alerts tab open+history | partial | fail | partial | partial | partial | partial | fail | partial |
| Toasts (ent + mtb) | partial | fail | partial | partial | partial | partial | fail | partial |
| Banners / inline alerts | partial | fail | partial | partial | partial | partial | partial | partial |
| External channels (Telegram/webhook) | partial | fail | partial | partial | partial | partial | partial | partial |

**Tally: 0 pass / 39 partial / 9 fail of 48.** The inbox is the
strongest surface (real pagination, read/delete, poll guard) and
still partial everywhere: badge semantics, colour-only severity,
unwired `state.*` copy and no mark-all/deep link hold it back.
No surface passes any check outright; no compliance or sign-off
is claimed. Screenshots remain **0/108**.

## 5. Fix queue

| ID | Item | Owner |
|---|---|---|
| NC1 | Split unread badge from critical-open indicator; bell accessible name carries unread/unknown state | Frontend #1 |
| NC2 | Severity icon + text in inbox, Key notes and Alerts tab; unread marker beyond colour | Frontend #1 |
| NC3 | Unknown/stale inbox state with retry; never hidden-badge-as-zero | Frontend #1 |
| NC4 | Mark-all-read endpoint + audit + UI, or explicit no-fake statement until Backend ships it | Backend, then Frontend #1 |
| NC5 | Deep links from inbox/Key-notes rows to target sections; "showing 4 of N" cap honesty | Frontend #1/#2 |
| NC6 | Wire inbox/alerts state text to the 62 `state.*` keys (SC9); `tuNoVitals` approved text; dead-key removal only after proof + tests | Frontend #1/#2, UI/UX text |
| NC7 | One toast + one banner shell per feedback standard; persistent conditions also land in inbox | Frontend #1 |
| NC8 | External-channel settings: one labelled surface, masked secrets, honest test/delivery state, no invented channels | Backend evidence, Frontend #2 |
| NC9 | `entConfirm` danger-focus P0 fix (delete confirm inherits it); `setBtnLoading` shadow P0 for busy states | Frontend #1 |
| NC10 | Forced-colors rules, RTL/theme/responsive proof, keyboard walk of popover; QA evidence per gate | Frontend #1, QA |

## 6. Acceptance

- Matrix re-measured on merged code only; a check passes only with
  file:line evidence plus QA execution where the check is
  behavioural (keyboard, AT, forced-colors, device).
- Screenshots 0/108 today; notification surfaces join the 108-shot
  pack only through the seed/fixture spec, never with fake data.
- No channel, retention, expiry or delivery claim ships without
  Backend evidence; UI/UX owns text and acceptance, Frontend #1/#2
  own implementation in their sections, QA verifies.
