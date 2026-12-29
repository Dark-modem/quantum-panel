# Error recovery UX — Quantum UI Lead, UI/UX

Status: specification and live-code audit on `dev` `4c782e9` (2026-12-28),
aligned 2026-12-29 to the DD1, SC9 and screenshot-denominator verdicts.
Pending PRs receive no credit. Screenshots taken: **0/109** (94 shootable /
15 blocked / 0 taken); no visual sign-off, device, assistive-technology
or compliance claim is made. Naming contract: the mobile navigation
surface is always the **nav drawer** and the DD1 surface is always the
**agent detail drawer**; bare "drawer" is not used where it could mean
either surface.
This document consolidates recovery behaviour; it does not replace the
empty/error (#154), feedback/toast (#135), loading (#146), modal (#122),
form (#118) or state-copy (#77) standards.

## 1. Principles

1. **Never lose good data to a failed refresh.** Keep last-good content
   visible, mark it stale/partial, and offer Retry. Never present stale
   values as fresh and never replace partial data with a full error.
2. **Retry re-runs exactly what failed**, in place, preserving filters,
   scroll, selection and form input. A visible Retry that does nothing is
   forbidden. Retry is idempotent-safe: reads may auto-retry; mutations
   never auto-retry without Backend idempotency evidence.
3. **One copy system (SC9 verdict, 2026-12-28; denominator verdict
   2026-12-29).** The **69 approved `state.*` keys** (the 62 keys of #77
   plus the 7 approved shared keys) and their exact FA/EN text are the
   single source for state text; implementation is **0/69 wired**.
   `badge.*` (15 keys) and `form.*` (16 keys, 0/16 wired) are separate
   namespaces in the same single registry and are never counted inside
   the 69. No parallel system, synonymous key or new hardcoded state
   text. `tuNoVitals` is added with the approved #200 text; the 29 dead
   keys are removed only after proof of no consumption, with tests.
   Raw Backend text never reaches the user; map error codes to approved
   copy, keep detail in logs/diagnostics.
4. **No invented thresholds.** Stale/pending limits and last-success
   timestamps come from Backend/QA evidence (D2/D3/D12, Q1). The UI shows
   the timestamp it is given; it does not fabricate a limit.
5. **Recovery is announced, not silent.** Error = `role="alert"` once;
   partial/stale = polite status; success after failure clears the banner
   and announces recovery once. Toasts never carry the only recovery path.
6. **Destructive recovery is explicit.** Undo/rollback exists only where
   Backend semantics are real; confirmation focus starts on Cancel, never
   on the danger action.

## 2. Live evidence (merged `dev` only)

- Poller backoff is real: exponential, capped at 60 s, paused while hidden,
  resumed on visibility (`internal/panel/app.js:82`–`97`). Error toasts are
  deduplicated/rate-limited (`app.js:63`–`79`) but still surface raw
  `err.message` text (`app.js:78`), and `stateError` renders raw message
  text (`app.js:109`–`115`) — both violate principle 3.
- Retry dispatch is centralised (`app.js:132`–`159`) with real loaders, but
  benchmark Retry has been recorded dead in #154 and no contract test
  proves every `data-state-action` resolves.
- Tunnels partial failure is the strongest pattern: a failed topology read
  stays a failed read, never "no tunnels" (`internal/panel/meshtabs.js:923`–`940`),
  and an incomplete-list banner renders above usable rows
  (`meshtabs.js:1411`, copy `meshtabs.js:337`–`338`). Tunnel detail silently
  substitutes empty servers on failure (`meshtabs.js:1473`) — partial data
  presented without a partial marker.
- Offline has copy but no state: no `navigator.onLine` / online–offline
  listener exists in the panel code, so offline is indistinguishable from
  a generic failure and recovery is not announced.
- No request timeout/abort: `AbortController` occurs 0 times in
  `app.js`/`meshtabs.js`/`index.html`; a hung request has no recovery path
  except reload. Session expiry (401) correctly routes to login
  (`app.js:223`–`226`) and must stay distinct from offline.
- Confirmation P0 stands: `entConfirm` focuses the danger button
  (`app.js:260`). Button-loading P0 stands: `setBtnLoading` at
  `app.js:117` is shadowed by `app.js:1542`, so `aria-busy` is dead.
- Rollback/undo is narrow and real where it exists: two-step peer removal
  with 5 s Undo (`app.js:1574`–`1593`), automatic panel-update rollback
  notice (`app.js:5086`–`5090`), netopt apply/rollback behind explicit
  confirmation (`index.html:3288`–`3290`). There is no general undo for
  agent/tunnel/core mutations, and none may be promised without Backend
  semantics (D9/D11).
- Copy: 0 of the 69 approved `state.*` keys are wired into code; three copy
  systems ship. This is the SC9 migration, not a new-copy task.

## 3. Recovery matrix — 6 sections × 8 checks = 48

Checks: R retry works · O offline state · S stale marking · P partial
failure · U undo/rollback honesty · C confirmation safety · K #77/SC9 copy
· A announcement/focus. ✓ pass · ◐ partial · ✗ fail.

| Section | R | O | S | P | U | C | K | A |
|---|---|---|---|---|---|---|---|---|
| dashboard | ◐ | ✗ | ◐ | ◐ | ✗ | ✗ | ✗ | ◐ |
| agents | ◐ | ✗ | ◐ | ◐ | ✗ | ✗ | ✗ | ◐ |
| topologies | ◐ | ✗ | ◐ | ◐ | ✗ | ✗ | ✗ | ◐ |
| tunnels | ✓ | ✗ | ◐ | ✓ | ◐ | ✗ | ✗ | ◐ |
| cores | ◐ | ✗ | ◐ | ◐ | ◐ | ✗ | ✗ | ◐ |
| benchmark | ✗ | ✗ | ◐ | ◐ | ✗ | ✗ | ✗ | ◐ |

**Tally: 2 pass / 23 partial / 23 fail of 48.** Offline, confirmation
focus and SC9 copy fail in all six sections; they are shell-level fixes,
not six section fixes.

### 3.1 Agent detail drawer error/partial submatrix (manager verdict 2026-12-29)

Error and partial behaviour inside the agent detail drawer is scored in
this separate submatrix with only the truly applicable checks, explicit
denominator **7**, tally **0 pass / 4 partial / 3 fail of 7**. It is
never summed with the main **48** or with the ER1–ER10 queue, and no
combined total is announced. Text comes only from the SC9 single copy
registry (69 `state.*` keys, 0/69 wired; `badge.*` and `form.*` are
separate namespaces in that registry, outside the 69 count); no
parallel or synonym text and no Backend behaviour, stale limit,
idempotency or undo semantics is invented here.

| Check | Score | Evidence today |
|---|---|---|
| R retry in place, drawer and agents-list context preserved | ◐ partial | Central retry dispatch exists for sections; the agent detail drawer is not implemented on merged `dev`, so retry inside it is unmeasured |
| O offline / unreachable state inside the agent detail drawer | ✗ fail | No online/offline listener exists; offline is indistinguishable from a generic failure |
| S stale marking with Backend last-success timestamp | ◐ partial | Stale pattern exists at section level; no stale marker or timestamp is defined or measured inside the agent detail drawer |
| P partial failure of the engine and tunnels-relations feeds | ◐ partial | Tunnels partial pattern exists, but silent empty substitution still occurs and no partial marker covers the agent detail drawer feeds |
| C confirmation safety over the agent detail drawer | ✗ fail | `entConfirm` P0: initial focus is the danger button (`app.js:260`) |
| K SC9 single-registry copy | ✗ fail | 0/69 `state.*` keys wired; raw Backend text still reaches the user |
| A announcement and focus on error, partial and recovery | ◐ partial | Toast/live-region patterns exist; alert-once, polite partial and focus return inside the agent detail drawer are unmeasured |

Excluded with reason, not scored to fill the matrix: **U undo/rollback
honesty** — no undo or rollback surface is defined inside the agent
detail drawer, and undo honesty for mutations is already scored in the
main matrix and ER9 against Backend semantics; scoring it here would
double-count the same Backend decision. If Backend defines a real
agent detail drawer undo, U returns only with a fresh verdict and an
explicit new denominator. The Agents row may not pass until all seven
checks pass with merged Frontend #1 implementation, QA verification
and the real defined agent detail drawer screenshot
`agents-agent-detail-drawer-1440-dark-fa.png`, counted once inside the
109 (0/109, no sign-off). Fixes ride ER1–ER10; no new queue denominator
is created.

## 4. Specification

### 4.1 Retry
- Every error/partial surface offers exactly one primary recovery action:
  Retry (`state.shared.retry`), re-running the failed loader only.
- While retrying: pending state on the button (real `aria-busy` after the
  P0 fix), content stays, no layout shift, double-submit impossible.
- Manual retry resets poller backoff; automatic poll retry keeps the
  existing capped backoff. Mutations retry only on explicit user action
  unless Backend proves idempotency for that endpoint.
- Contract test: every rendered Retry/`data-state-action` resolves to a
  live loader; a dead Retry fails CI.

### 4.2 Offline / unreachable
- One shell-level offline state driven by online/offline events plus
  failed-request evidence; copy from #77/#154 shared offline strings via
  the SC9 single system. 401 remains session-expired, never offline.
- On reconnect: announce recovery once, refresh visible section, clear
  stale markers only after fresh data actually arrives.

### 4.3 Stale
- Last-good values stay with a stale marker and the Backend last-success
  timestamp (Q1). No UI-invented stale threshold (D3/D12). Stale styling
  never greys out series identity; text + shape, not colour alone.

### 4.4 Partial failure
- One `.ent-partial` variant (#154): compact warning banner above usable
  content naming what is missing, with Retry. Silent empty substitution
  (e.g. tunnel-detail servers) is forbidden: missing feed = partial marker.
- Counts/totals derived from partial data are labelled incomplete; never
  show a partial total as a complete total.

### 4.5 Rollback / undo
- Undo only where Backend can really undo; label the window honestly
  (existing 5 s peer-removal pattern). No fake undo toast.
- Rollback surfaces state what was restored, to which version/state, and
  where to look next (existing update-rollback notice pattern).
- Destructive actions without undo keep danger confirmation (D11:
  non-ctunnel uninstall only, ctunnel excluded) with focus on Cancel.

### 4.6 Confirmation
- `entConfirm` is the sole confirm; danger tiers per #122; initial focus
  Cancel; Escape/backdrop = cancel; typed-name confirmation only for
  irreversible high-blast-radius actions (existing agent-delete pattern).
- Confirmation copy states consequence and reversibility in approved
  FA/EN text; no raw Backend text.

### 4.7 Timeout and hung requests
- Backend/Frontend agree a request timeout with evidence; on timeout the
  surface enters error/partial with Retry, input preserved. The exact
  value is not invented here — owner Backend + Frontend #1, QA verifies.

## 5. Fix queue

| ID | Item | Owner |
|---|---|---|
| ER1 | P0: `entConfirm` initial focus Cancel (`app.js:260`) | Frontend #1 |
| ER2 | P0: unshadow `setBtnLoading`, restore `aria-busy` | Frontend #1 |
| ER3 | SC9: wire 69 approved `state.*` keys (0/69 today; `badge.*` 15 and `form.*` 16 are separate namespaces in the same registry, outside the 69), add `tuNoVitals` (#200), remove 29 dead keys after proof + tests; map raw errors to approved copy | Frontend #1/#2, UI/UX text+acceptance |
| ER4 | Shell offline state + reconnect announcement | Frontend #1 |
| ER5 | `.ent-partial` everywhere; remove silent empty substitution | Frontend #1/#2 |
| ER6 | Retry contract test; fix dead benchmark Retry | Frontend #2 + QA |
| ER7 | Stale marker + Backend last-success timestamp (no invented limit) | Backend + Frontend #1/#2 |
| ER8 | Request timeout/abort with agreed evidence value | Backend + Frontend #1 |
| ER9 | Undo/rollback honesty audit per mutation (D9/D11 semantics) | Backend + UI/UX |
| ER10 | Recovery announcement/focus QA pass (alert once, polite partial, focus return) | QA |

## 6. Acceptance

- Matrix re-measured on merged code only; target denominator stays 48,
  and the agent detail drawer submatrix denominator stays 7, never
  summed with 48 or ER1–ER10.
- Screenshots 0/109 (94 shootable / 15 blocked / 0 taken) until the
  pinned run executes; recovery states are part of the 109, not a
  substitute for it. No sign-off before evidence, and no check passes
  on text, an open PR or green CI alone — only on merged execution
  plus QA evidence.
- Owners: UI/UX owns this spec, copy and acceptance; Frontend #1 shell
  and own sections, Frontend #2 own sections; Backend owns timestamps,
  idempotency, timeout and undo semantics; QA verifies only.
