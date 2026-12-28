# Feedback, toast and notification standard (phase 2)

Owner: Quantum UI Lead — UI/UX. Scope: how the panel tells the user that
something succeeded, failed, needs attention, or is still running — toasts,
inline banners/alerts, operation confirmation, and the boundary with state
blocks, form errors and dialogs. Applies to the six sections: `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, `benchmark`.

Evidence base: `dev` at `e98ca31`, read live from the repository. All
`file:line` citations are `internal/panel/` paths at that commit. This is a
design contract, not an implementation; no behaviour below is claimed to
exist until Frontend ships it and QA verifies it.

Related standards (already merged, this doc does not restate them):
state copy (#77), form and validation (#118), accessibility (#106),
motion (#113), iconography (#97), modal and dialog (#122, open),
navigation shell (#132, open).

## 1. Audit — what exists today

### 1.1 Two toast systems, plus a legacy fallback

- **Enterprise toast** is the main system. Entry points `toast`, `toastOk`,
  `toastErr`, `toastWarn` (`app.js:21-24`) funnel into `toastMsg`
  (`app.js:26-63`). Call volume across `app.js`, `meshtabs.js`,
  `topology.js`: `toastOk(` 128, `toastErr(` 151, `toastWarn(` 40.
- **Mesh-tab toast** is a second, independent system: `mtbToast`
  (`meshtabs.js:2947-2973`), 31 call sites, used by the injected
  agents/tunnels surfaces. It builds its own container (`.mtb-toasts`,
  `meshtabs.js:2949-2951`), its own markup and its own timer.
- **Legacy fallback**: if `#entToasts` is missing, `toastMsg` writes into
  the old single `#toast` div (`app.js:28-31`, element at
  `index.html:3514`) for 2.5 s. A third, dead-ish path that still ships.
- A fourth, purely visual dialect survives in CSS: `#toasts` / `.toast`
  (`quantum-mesh.css:178-192`), bottom-inline-end, with no JS producer
  found in the audited files. Two placements therefore exist on paper
  (top-inline-start vs bottom-inline-end) even though only one is live.

### 1.2 Enterprise toast behaviour today

- Kinds: `info`, `ok`, `err`, `warn` (`app.js:21-24`), each with an inline
  SVG icon (`app.js:46-51`); title in `<b>`, optional sub-line in `<small>`
  (`app.js:40-43`); a `title\nsub` string is split automatically
  (`app.js:33-37`).
- Lifetime: `err` 5000 ms, everything else 2800 ms (`app.js:38`). A life
  bar drains over the lifetime (`app.js:55`, `enterprise.css:138-141`).
- Dismiss: a `×` button with a localised `aria-label` (`app.js:56-57`),
  fade-out 300 ms (`app.js:54`). No action button (no Undo/Retry/View).
- Queue: appends to `#entToasts`; while more than 4 children, the oldest
  is removed immediately (`app.js:60-61`) — no queue, no coalescing, an
  evicted toast simply vanishes, possibly unread.
- Placement: fixed, top, `inset-inline-start: 16px`, width token
  `--ent-toast-w`, z-index 130 (`enterprise.css:112`). Logical properties
  are used, so FA RTL mirrors correctly.
- Live region: the container is `role="status" aria-live="polite"`
  (`index.html:3515`) **and** each toast sets `role="alert"` for errors,
  `role="status"` otherwise (`app.js:40`). Nested live semantics: an
  assertive `alert` inside a polite region is announced inconsistently
  across screen readers; this needs one owner (see §4.4).
- Reduced motion: toast and life-bar animation are disabled
  (`enterprise.css:142`), but the toast still auto-dismisses on the same
  timer — motion is reduced, reading time is not extended.
- No pause on hover or focus: the `setTimeout(dismiss, life)`
  (`app.js:62`) runs regardless of pointer or keyboard focus on the `×`.
  A keyboard user tabbing to dismiss can have the toast removed under
  focus, dropping focus to `body`.

### 1.3 Mesh-tab toast behaviour today

- Kinds: only `err` vs default-ok (`meshtabs.js:2953-2955`); no warn/info.
- Lifetime: fixed 3000 ms for every kind, errors included
  (`meshtabs.js:2972`) — shorter than the enterprise error lifetime.
- Dismiss `×` exists (`meshtabs.js:2957,2971`) but its `aria-label` is the
  literal character `×`, not a localised "Dismiss".
- **No live region at all**: no `role`, no `aria-live` on container or
  toast (`meshtabs.js:2948-2960`). Success and error feedback in the
  agents/tunnels injected surfaces is invisible to screen readers.
- No queue cap and no dedup: every call appends (`meshtabs.js:2960`).

### 1.4 Dedup and rate limiting — only for background errors

- `reportErr` (`app.js:68-79`) is the one disciplined path: same
  context+message at most once per 30 s, any error toast at most once per
  4 s, session/expired errors suppressed, message truncated to the first
  line / 160 chars (`app.js:78`). 25 call sites.
- Direct `toastErr(` calls (151) bypass all of that: a failing loop or a
  double-click can stack identical errors until the 4-child eviction
  silently drops the oldest.

### 1.5 Raw backend error text reaches the user

- `e.message` is passed straight into toasts throughout: 145 occurrences
  in `app.js`, 18 in `topology.js`, 4 in `meshtabs.js` (grep count,
  includes non-toast uses; toast examples: `app.js:1570`, `app.js:2558`,
  `topology.js:317`, `topology.js:1651`).
- Mesh surfaces also render `e.body.error || e.body.message ||
  e.body.detail` and bare `'HTTP ' + status` (`meshtabs.js:1853`,
  `meshtabs.js:2705`, `meshtabs.js:3618`), and one hard-coded English
  string `'no token in response'` (`meshtabs.js:2681`).
- This contradicts the form-validation standard (#118): server errors are
  mapped to localised copy, raw backend text is never rendered. Toasts are
  currently the biggest leak of that rule. A deliberate exception exists
  and is documented in code: `E-MATRIX-10` surfaces its message as-is
  because it carries the fix (`topology.js:2320-2322`, `2380-2382`) —
  that is a Backend-owned, user-facing message, not raw leakage; the
  contract below keeps exactly this class of exception and no other.

### 1.6 Banners and inline alerts

- `.banner` / `.banner.err` (`quantum-mesh.css:124-132`): warn/err inline
  banner, `display:none` until shown. No `role` in the CSS contract.
- Resource banner `#rscBanner` is `role="alert"` (`index.html:1764`),
  toggled by tunnel state (`topology.js:1339`).
- Tunnels down-warning `.tu-downwarn` is `role="alert"`
  (`meshtabs.js:1684-1685`), styled inline (`meshtabs.js:758`).
- Error state blocks `.ent-empty.ent-error` carry `role="alert"`
  (`meshtabs.js:443`, `meshtabs.js:1263`, `meshtabs.js:2012`,
  `topology.js:273`); empty blocks use `role="status"`
  (`app.js:104-108` via `stateEmpty`). Topology deliberately keeps an
  unchanged banner untouched across repaints so a retry under the pointer
  is not reset (`topology.js:290`) — correct behaviour, worth codifying.
- So "banner", "down-warning" and "error state block" are three dialects
  for persistent inline feedback, with inconsistent live-region use.

### 1.7 Operation confirmation today

- Confirmation before destructive/irreversible actions is `entConfirm`
  (`app.js:252`), 47 call sites — that belongs to the modal standard
  (#122); this doc only fixes the boundary (§3.3).
- Confirmation *after* an operation is the `ok` toast (128 `toastOk`
  sites), typically title = outcome, sub = object name, e.g.
  `toastOk(tr('', 'Tunnel removed'), name)` (`app.js:1604`),
  `toastOk(tr('', 'Topology saved'))` (`topology.js:1650`).
- Partial success exists but is ad hoc: `toastWarn` with a joined failure
  list (`topology.js:314`, `topology.js:2824-2829`), warnings joined with
  `\n` (`topology.js:2829`). No shared partial-success pattern.
- Long-running operations have no standard pending feedback: one
  `role="status" aria-live="polite"` install strip (`app.js:1973`), one
  update status line `role="status"` (`meshtabs.js:3421`), spinners in
  buttons elsewhere. Nothing ties pending → success/failure together.

### 1.8 Copy and language

- Enterprise titles mostly go through `tr()` (FA/EN), but hard-coded
  English remains: `'copy failed'` (`app.js:1869`), `'Bundle Copied!'`
  (`app.js:3903`), `'password too short'` (`app.js:4771`),
  `'token lookup failed'` (`app.js:1614`) and similar settings toasts.
- Mesh toasts use `L()` keys (FA/EN) — good — except the raw-text paths
  in §1.5.

## 2. Principles

1. **One feedback system.** One toast shell, one banner shell, one error
   mapping. Dialects (`.mtb-toast`, `#toast`, `#toasts`/`.toast`,
   `.tu-downwarn`) are migration debt, not options.
2. **Feedback matches consequence.** Transient confirmation → toast.
   Persistent condition the user must act on → inline banner in place.
   Field problem → inline field error (#118), never a toast alone.
   Destructive decision → dialog (#122), never a toast with a button as
   the only guard.
3. **Never raw backend text.** Every server failure is mapped to
   localised copy with a stable code; detail goes to console/logs.
   Backend-owned user-facing messages (the `E-MATRIX-10` class) are the
   single named exception and must be allow-listed by code.
4. **Announced once, politely by default.** Screen-reader announcement is
   part of the component, not an afterthought; assertive is reserved for
   errors that block the user's current task.
5. **Nothing important only in a toast.** If losing the message loses
   information (a token shown once, a partial failure list, a required
   next step), it also lives somewhere persistent (dialog, banner, or the
   section's state copy from #77).

## 3. Contract — types and when to use each

### 3.1 Toast kinds (final set)

| Kind | Meaning | Example | Live |
|---|---|---|---|
| `ok` | Operation completed | "Tunnel removed" + name | polite |
| `info` | Neutral fact, no action | "Bundle copied" | polite |
| `warn` | Completed with caveat / partial success / precondition missing | "Some tunnels did not change state" | polite |
| `err` | Operation failed; user may retry | "Topology save failed" + mapped reason | assertive |

No other kinds. `warn` is not "soft error": if the operation did not
happen, it is `err`; if it happened with losses, it is `warn` and names
what was lost.

### 3.2 Banner kinds

| Kind | Meaning | Lifetime |
|---|---|---|
| `warn` banner | Persistent degraded condition (e.g. tunnels down) | Until condition clears |
| `err` banner | Section data could not load / is stale | Until successful reload |
| `info` banner | Persistent guidance tied to the section | Until dismissed or condition clears |

Banners live **in the section**, above the affected content, never
floating. The `.ent-empty.ent-error` block remains the full-area variant
when there is no content to show at all (state copy #77); a banner is for
when content exists but is degraded.

### 3.3 Boundaries

- **Form errors**: inline per #118; a toast may summarise ("Fix 3 fields")
  but never replaces field errors or the error summary/focus move.
- **Confirmation dialogs**: `entConfirm` per #122 for destructive or
  irreversible actions; the toast afterwards confirms outcome only.
- **State blocks**: empty/loading/error per #77; a background refresh
  failure over existing data is a banner + `reportErr` toast, not a
  full-area error replacing good data.
- **Notifications/alerts history** (dashboard alerts, `meshtabs.js:313`):
  product data, not feedback chrome; out of scope here.

## 4. Toast contract

### 4.1 Anatomy

Icon (24-grid, stroke 1.9 per #97; status set ok/err/warn/info) + title
(one line, outcome first) + optional sub-line (object name, mapped reason,
or next step — max two lines) + optional single action + dismiss `×`.
Title and sub are text, never HTML. Colour is never the only signal:
icon shape + title wording carry the kind (a11y #106).

### 4.2 Placement and stacking

- Fixed, top, `inset-inline-start: 16px` (right in FA RTL, left in EN),
  width `--ent-toast-w`, above content, below modal scrim. This keeps the
  current enterprise placement (`enterprise.css:112`); the bottom
  `#toasts` dialect is retired.
- Max **3 visible**; further toasts queue (FIFO) instead of evicting.
  Errors pre-empt queued `ok`/`info` (dropped, since their information is
  also visible in the section state). Nothing already visible is removed
  to make room.
- On ≤640 px (responsive standard #109) toasts span the inline width with
  12 px margins and never cover the section's primary action bar; stack
  remains top-anchored.

### 4.3 Duration and behaviour

| Kind | Auto-dismiss | Notes |
|---|---|---|
| `ok` / `info` | 4000 ms | Up from 2800 ms; FA titles need the reading time |
| `warn` | 6000 ms | Caveat must be readable |
| `err` | **No auto-dismiss** | Stays until dismissed or superseded; it is the only record of failure |
| Any with action | **No auto-dismiss** | Undo/Retry must remain reachable |

- Timer **pauses on hover and on focus-within**, resumes on leave/blur.
- Dismiss `×` always present, localised label ("Dismiss" / «بستن»),
  ≥32 px touch target (a11y #106), visible focus ring.
- Optional single action (`Undo`, `Retry`, `View`) as a text button;
  activating it dismisses the toast. No multi-action toasts.
- Life bar may remain for auto-dismissing kinds only; it must pause with
  the timer and disappear under reduced motion (motion #113). It is
  decorative (`aria-hidden`).
- Enter/exit motion per #113 tokens; reduced motion = fade only, and
  auto-dismiss durations above still apply (they are reading time, not
  motion).

### 4.4 Accessibility

- **One live-region owner**: two visually-hidden live regions in the
  shell — polite (`role="status"`) and assertive (`role="alert"`) —
  and toasts themselves carry **no** `role`. This removes today's nested
  polite-container/assertive-child conflict (§1.2) and gives the mesh
  surfaces announcement for free once migrated (§1.3).
- `ok`/`info`/`warn` → polite; `err` → assertive, **only** when it
  results from the user's current action. Background/polling failures go
  through `reportErr` rate limiting and are polite (or banner-only) —
  assertive is never used for things the user did not just do.
- Toasts **never steal focus**. The dismiss/action buttons are reachable
  by tab in DOM order after the invoking control's region; focus is never
  moved into or out of a toast programmatically. If a focused toast is
  dismissed by timer (paused-on-focus makes this rare), focus returns to
  the element that had it before the toast appeared — never to `body`
  silently; QA verifies.
- Announcement text = title + sub, once. Identical consecutive messages
  are coalesced (§4.5) so they are not re-announced.
- Contrast and focus visibility per #106; kind colours are tokens
  (`--ok`, `--er`, `--wr`, `--info`), no literals.

### 4.5 Queue, dedup, rate limiting

- The `reportErr` discipline (`app.js:68-79`) becomes the system rule,
  applied inside the single toast shell so direct calls inherit it:
  identical kind+title+sub within 30 s coalesces into the visible toast
  (with a count suffix if it repeats, e.g. "×3"); background error toasts
  at most once per 4 s.
- User-initiated results are never rate-limited away: if the user clicks
  Save three times, each outcome is shown (coalesced if identical).
- Session-expired errors never toast; the login surface owns them
  (keep `app.js:71` behaviour).

### 4.6 Copy

- Title: outcome in past tense, localised FA/EN, no trailing period
  ("Topology saved" / «توپولوژی ذخیره شد»). Sub: object name or mapped
  reason. No hard-coded English (§1.8 list is migration input).
- Server errors: map by stable code to `form.*`-style keys (extend the
  #118 key family with `feedback.*`); unknown code → generic localised
  "Request failed" + code in sub-line, raw message to console only.
  Allow-listed Backend user-facing messages (today: `E-MATRIX-10`) render
  as title, by code, documented in the mapping table.
- Numbers, names and codes inside FA copy use bidi isolation; the toast
  container inherits `dir` from the document.

## 5. Banner contract

- One shell: icon + title + optional body + optional single action
  (Retry / View) + optional dismiss (only `info` banners are dismissible;
  `warn`/`err` condition banners clear with the condition).
- `role="alert"` only when the banner appears in response to a user
  action or a load failure of the section being viewed; banners present
  on first render are plain regions with a heading, announced by
  navigation, not by live region. A banner that changes content in place
  updates text without re-alerting unless severity escalates.
- Repaints must not reset a banner the user is interacting with
  (codifying `topology.js:290`): unchanged banner DOM is left alone.
- `.tu-downwarn` and `.banner` merge into this shell; `#rscBanner`
  adopts it. State blocks (#77) are unchanged.

## 6. Pending and long-running operations

- Operation > ~1 s: pending state on the invoking control (spinner +
  `aria-busy`, per #118) and, for section-level jobs, an inline
  `role="status"` strip in the section (generalising `app.js:1973`).
- Completion replaces pending with exactly one outcome toast (`ok` /
  `warn` partial / `err`); never both a strip and a toast saying the same
  thing after completion.
- Partial success is always `warn`, title states the split
  ("3 of 5 tunnels connected"), sub or action opens the detail; the full
  failure list lives in the section (banner or result dialog), not only
  in the toast (principle 5).

## 7. Six-section mapping

| Section | Toast use | Banner use | Notes |
|---|---|---|---|
| `dashboard` | Copy/save confirmations, background refresh failure via `reportErr` (polite) | Data stale / feed error over existing widgets | No assertive from polling |
| `agents` | Add/edit/delete outcome, update started/finished, partial group update `warn` | Agent feed error; down agents summary | Migrates off `mtbToast`; validation stays inline (#118) |
| `topologies` | Save/delete/connect outcome, partial tunnel state `warn`, creation notes | Mesh/list load failure, unchanged-banner rule | `E-MATRIX-10` allow-list lives here |
| `tunnels` | Create/edit/delete outcome, weight saved | Down-warning banner (`.tu-downwarn` → banner shell) | Migrates off `mtbToast`; raw `e.body.*` removed |
| `cores` | Install/remove outcome (one-by-one, ctunnel pinned — cores spec), checker result | Cores feed error (`meshtabs.js:2012` pattern) | Long install = pending strip + outcome toast |
| `benchmark` | Run started/finished/failed; corrupt report is `err` state, not empty (per #126 direction) | Stale results banner with run timestamp (D3) | No fake-zero; pending ≠ failure |

## 8. Migration — owner and order

Frontend #1 owns the shell; Frontend #2 owns section adoption (same split
as component/modal standards). UI/UX owns this contract and visual
acceptance; QA verifies announcement behaviour.

1. **Shell (Frontend #1)**: single toast component with kinds, queue,
   dedup, pause-on-hover/focus, action slot, two live regions; banner
   shell; `feedback.*` copy keys FA/EN; error-mapping table with
   allow-list. `toastOk/Err/Warn` keep their signatures over the new
   shell so call sites do not churn.
2. **Kill the dialects (Frontend #1)**: `mtbToast` reimplemented as a
   shim over the shell, then removed; legacy `#toast` fallback and
   `#toasts`/`.toast` CSS deleted; `.tu-downwarn`/`.banner` folded into
   the banner shell.
3. **Raw-text sweep (Frontend #2, by section)**: replace `e.message` /
   `e.body.*` / `'HTTP ' + status` toast arguments with mapped copy,
   agents + tunnels first (mesh surfaces), then topologies, cores,
   benchmark, dashboard. Hard-coded English titles (§1.8) localised in
   the same pass.
4. **Adoption (Frontend #2)**: partial-success pattern, pending strips,
   banner adoption per §7; each section verified against §9 before the
   next.
5. **Cleanup (rule 10)**: dead CSS/JS removed in the same PRs, not
   deferred; no new dialect may be introduced to finish a section.

## 9. Acceptance criteria

- One toast shell and one banner shell in the codebase; grep for
  `mtbToast`, `#toasts`, `.tu-downwarn` returns nothing outside history.
- Every toast announced exactly once; `err` from user action assertive,
  background failures polite; verified with a screen reader (QA), FA and
  EN.
- Error toasts persist until dismissed; ok/info 4 s, warn 6 s; timer
  pauses on hover and focus; focus never stolen and never lost to `body`.
- Max 3 visible, FIFO queue, identical messages coalesce; a burst of 10
  background errors produces at most one toast per 4 s.
- No raw backend text in any toast/banner (grep for `e.message` in toast
  arguments = 0, allow-listed codes excepted and documented).
- RTL: placement, icon, life bar and dismiss mirror correctly in FA;
  EN LTR unchanged. ≤640 px layout per §4.2.
- Reduced motion: no slide/life-bar animation; durations unchanged.

## 10. Explicit real-test needs (not claimed here)

- Screen-reader announcement (NVDA/JAWS + VoiceOver, FA and EN) for the
  two-live-region design — behaviour differs by AT and must be observed,
  not assumed.
- Keyboard-only pass: reaching dismiss/action, focus return after
  timeout-dismiss, no focus theft during bursts.
- Real burst/queue behaviour under polling failure (dashboard) and
  partial-failure flows (topologies, agents group update).
- Screenshot set per the screenshot pack (#71/#74) once implemented:
  each kind, FA/EN, 1440/375, light/dark — zero screenshots exist today,
  so no visual sign-off is claimed by this doc.
- Backend confirmation of the error-code list for the mapping table and
  of which codes are user-facing allow-list entries beyond `E-MATRIX-10`.

## 11. Open items for manager/Backend verdict

- Error-code catalogue ownership: Backend to publish stable codes for the
  `feedback.*` mapping; until then unknown codes use the generic copy.
- Whether `Undo` actions are in scope for phase 2 (contract supports one
  action; no section currently offers undo).
- Notification centre / history UI: explicitly out of scope; dashboard
  alerts history already exists as product data.
