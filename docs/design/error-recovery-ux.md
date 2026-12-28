# Error recovery UX — Quantum UI Lead, UI/UX

Status: specification and live-code audit on `dev` `4c782e9` (2026-12-28).
Pending PRs receive no credit. Screenshots taken: **0/108**; no visual
sign-off, device, assistive-technology or compliance claim is made.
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
3. **One copy system (SC9 verdict, 2026-12-28).** The 62 approved
   `state.*` keys and exact FA/EN text of #77 are the single source for
   state text. No parallel system, synonymous key or new hardcoded state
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
- Copy: 0 of the 62 #77 `state.*` keys are wired into code; three copy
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
| ER3 | SC9: wire 62 #77 keys, add `tuNoVitals` (#200), remove 29 dead keys after proof + tests; map raw errors to approved copy | Frontend #1/#2, UI/UX text+acceptance |
| ER4 | Shell offline state + reconnect announcement | Frontend #1 |
| ER5 | `.ent-partial` everywhere; remove silent empty substitution | Frontend #1/#2 |
| ER6 | Retry contract test; fix dead benchmark Retry | Frontend #2 + QA |
| ER7 | Stale marker + Backend last-success timestamp (no invented limit) | Backend + Frontend #1/#2 |
| ER8 | Request timeout/abort with agreed evidence value | Backend + Frontend #1 |
| ER9 | Undo/rollback honesty audit per mutation (D9/D11 semantics) | Backend + UI/UX |
| ER10 | Recovery announcement/focus QA pass (alert once, polite partial, focus return) | QA |

## 6. Acceptance

- Matrix re-measured on merged code only; target denominator stays 48.
- Screenshots 0/108 until the pinned run executes; recovery states are
  part of the 108, not a substitute for it. No sign-off before evidence.
- Owners: UI/UX owns this spec, copy and acceptance; Frontend #1 shell
  and own sections, Frontend #2 own sections; Backend owns timestamps,
  idempotency, timeout and undo semantics; QA verifies only.
