# Permission and role UX

Owner: Quantum UI Lead — UI/UX
Status: design specification and live-code audit; no implementation claimed
Baseline: live `dev` `4c782e9` (2026-12-28)
Screenshots: **0/109 taken (94 shootable / 15 blocked / 0 taken); no visual sign-off**

## 1. Scope and non-invention rule

This specification covers how the six panel sections — dashboard, agents,
topologies, tunnels, cores and benchmark — present permission, role,
read-only, disabled, hidden, danger-confirmation and session-expiry states.

**No role is invented here.** The live panel evidence shows one panel login,
panel-access settings, an idle-session timeout and TOTP setup; it does not
show a multi-user role model, a capability payload, or per-section grants:

- Panel access settings are username, port, address path and current-password
  confirmation (`internal/panel/index.html:3342`).
- Session idle timeout is a single panel-wide setting, `0 = off` or 5–1440
  minutes (`internal/panel/index.html:3350`).
- A 401 from the API immediately shows the login screen and throws
  `session expired` (`internal/panel/app.js:222`); the multipart twin does the
  same (`internal/panel/app.js:14221`).
- The only permission wording in the shell is the GitHub token's required
  `Contents — Read-only` scope (`internal/panel/index.html:3215`), which is a
  release-token scope, not a panel role.
- `403` appears only in update-token health wording
  (`internal/panel/app.js:4941`), never as a panel-action denial state.

Therefore every role, capability name, grant matrix and denial reason in this
document is conditional: **Backend must first publish the real model** (who
exists, what each grant allows, which actions are read-only, and the denial
error contract). Until that evidence exists, Frontend must not fabricate
roles, hide actions on a guessed grant, or label a user with an invented
role. UI/UX owns presentation and acceptance; Backend owns the model and its
evidence; Frontend #1/#2 own implementation in their sections; QA verifies.

## 2. Audit matrix — 6 sections × 8 checks = 48

Checks: (1) real Backend capability source consumed, (2) disabled-vs-hidden
rule applied consistently, (3) denial reason shown in approved copy,
(4) danger confirmation focuses Cancel, (5) session expiry preserves context
and explains itself, (6) 403 denial state distinct from 401/offline,
(7) read-only state explicit and non-editable, (8) keyboard/AT announcement
of permission state.

| Section | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Row |
|---|---|---|---|---|---|---|---|---|---|
| Dashboard | fail | partial | fail | partial | partial | fail | partial | fail | 0/4/4 |
| Agents | fail | partial | fail | fail | partial | fail | partial | fail | 0/3/5 |
| Topologies | fail | partial | fail | fail | partial | fail | partial | fail | 0/3/5 |
| Tunnels | fail | partial | fail | fail | partial | fail | partial | partial | 0/4/4 |
| Cores | fail | partial | fail | fail | partial | fail | partial | fail | 0/3/5 |
| Benchmark | fail | partial | fail | partial | partial | fail | partial | fail | 0/4/4 |

**Tally: 0 pass / 21 partial / 27 fail of 48.**

Evidence behind the tally:

- Check 1 fails everywhere: no capability/role payload is consumed by
  `app.js` or `meshtabs.js`; `permission` occurs only for the GitHub token
  scope above.
- Check 2 is partial: `disabled` (214 uses in `app.js`, 48 in
  `meshtabs.js`) and `hidden` (446 / 180 uses) both ship heavily with no
  permission rule deciding between them; `aria-disabled` is rare (1 use in
  `index.html`, 2 in `enterprise.css`, 5 in `base.css`).
- Check 3 fails: denial copy does not exist; raw Backend text can still reach
  the user through error paths, against the single-copy-system verdict
  (SC9: the 69 approved `state.*` keys — 62 + 7 shared, 0/69 wired —
  are the only state-text source; `badge.*` 15 keys and `form.*` 16 keys
  are separate namespaces in the same single registry, outside the 69
  count, form implementation 0/16).
- Check 4 fails where danger actions exist: `entConfirm` focuses the Yes
  button (`internal/panel/app.js:260`, `$('entModalYes').focus()`), the known
  P0. Tunnel delete and engine uninstall both route through it
  (`internal/panel/meshtabs.js:1877`, `internal/panel/meshtabs.js:4069`).
  Dashboard/benchmark are partial only because they expose fewer danger
  actions, not because focus is safe.
- Check 5 is partial: 401 handling exists and is consistent, but it swaps to
  the login screen with no explanation, no preserved route/form state, and
  no return-to-context after re-login. One surface deliberately softens
  transient 401s to avoid wiping the panel (`internal/panel/app.js:9011`),
  proving the shell behaviour is not uniform.
- Check 6 fails: no 403 panel-denial state exists; a denied action would
  surface as a generic error.
- Check 7 is partial: `readonly` fields exist (12 in `index.html`, 9 in
  `app.js`) for secrets/links, but there is no read-only *mode* presentation
  for a section or record.
- Check 8 fails/partial: disabled controls are mostly native `disabled`
  (removed from tab order, no reason announced); tunnels are partial only
  because their error surface uses `role="alert"` with a localized expired
  message (`internal/panel/meshtabs.js:437`).

### 2.1 Agent detail drawer permission/role submatrix (manager verdict 2026-12-29)

Naming is explicit throughout: the mobile navigation surface is the
**nav drawer**; the DD1 surface is the **agent detail drawer**; the bare
word "drawer" is not used where it could mean either. Permission/role
state inside the agent detail drawer is scored separately below, with
only the truly applicable checks from §2. Denominator **7**, tally
**0 pass / 3 partial / 4 fail of 7**, never summed with the main **48**
or the PR1–PR10 queue, and no combined total is announced. No role,
grant, capability name or denial reason is invented: every check stays
conditional on the real Backend model (PR1); if Backend explicitly
confirms a single-operator model, this disposition closes on that
evidence instead of shipping invented role UI.

| Check | Score | Evidence / gap |
|---|---|---|
| 1 capability source consumed in drawer | fail | no capability/role payload exists to consume (§1) |
| 2 hide/disable-with-reason on drawer actions | partial | disabled/hidden mechanisms ship, no permission rule decides between them |
| 3 denial reason in approved copy | fail | no denial copy; text only from SC9 single registry (69 `state.*`, 0/69 wired) |
| 5 session expiry preserves drawer context | partial | 401 handling exists, but no preserved drawer route/state or return after re-login |
| 6 403 denial in place, drawer stays open | fail | no 403 panel-denial state; a denial would surface as a generic error |
| 7 read-only agent record presentation | partial | `readonly` fields exist, no read-only record mode or badge |
| 8 keyboard/AT announcement of permission state | fail | native `disabled` removes controls from tab order with no reason announced |

Check 4 (danger-confirmation initial focus) is excluded with reason and
gets no filler score: confirmation/bounded-form dialog over the agent
detail drawer is scored once in the modal/dialog submatrix (#260 §5.1,
denominator 8, 0 pass / 6 partial / 2 fail), whose C4 already scores
initial focus on that stacked surface; scoring it again here would
recount the same `entConfirm` P0 evidence. The permission rule itself
stands in §4: a confirmation is never the permission check. Overlap is
explicit and nothing is recounted: #260 scores the stacked dialog
shell/focus/layering, this submatrix scores only the permission/role
state of the drawer surface beneath it.

Agents may not pass until all seven checks pass with merged Frontend #1
implementation, QA verification and the real defined agent detail
drawer screenshot `agents-agent-detail-drawer-1440-dark-fa.png`
(counted once inside the 109; 0/109, no sign-off). Text, an open PR or
green CI passes no check. Both P0s (`entConfirm` danger focus,
`setBtnLoading` shadowing) close only with merged execution plus QA
evidence. Fixes ride PR1–PR10; no new queue denominator is created.


## 3. Disabled vs hidden — the rule

Once Backend publishes grants, apply exactly one rule per action:

1. **Hide** an action only when the user can never perform it in this
   deployment *and* its existence is not needed to understand the screen
   (e.g. a whole section the grant excludes). Hidden means removed from DOM
   order, navigation and command palette — not `display:none` on a focusable
   element, and never a hidden-but-clickable control.
2. **Disable with a reason** when the action is normally available but is
   currently unavailable (missing prerequisite, in-flight operation, stale
   data, or a grant that can be requested/changed). Disabled state must:
   - use `aria-disabled="true"` with the control kept focusable when a reason
     exists, so keyboard/AT users can discover why; native `disabled` only
     when no reason needs announcing (e.g. during its own submit);
   - expose the reason in approved copy via `aria-describedby` and a visible
     hint or tooltip reachable by keyboard, not hover-only;
   - never rely on colour/opacity alone (token colour + text + shape, per
     the status/badge standard).
3. **Never** disable silently, never hide a danger action to imply safety,
   and never show an enabled action that deterministically fails with a
   denial. If Backend cannot tell the UI in advance, the action stays enabled
   and the 403 state in §5 handles the outcome honestly.
4. Read-only records: fields render as text or `readonly` inputs with a
   visible read-only badge; save/apply bars disappear rather than disabling;
   copy/export actions that Backend permits remain enabled.

## 4. Danger confirmation

- One confirmation shell (`.ent-modal`); initial focus on **Cancel** for
  every destructive tier — fixing the `app.js:260` P0 is a precondition for
  any permission work that adds confirmations.
- The dialog names the object, the consequence and reversibility in approved
  FA/EN copy; the confirm button repeats the verb (`Delete tunnel`), never a
  bare `Yes`. Escape and backdrop resolve as Cancel.
- Permission-gated danger actions follow §3: hidden only if never grantable,
  otherwise disabled-with-reason; a confirmation is never the permission
  check itself. Re-authentication (current password / TOTP) is required only
  where Backend evidence says so — the existing current-password confirm for
  panel-access changes (`index.html:3346`) is the pattern, not a licence to
  add password prompts elsewhere.
- D9/D11 stand: start/stop and uninstall appear only with real Backend
  semantics; ctunnel is excluded from uninstall; no bulk actions (D1).

## 5. Session expiry and denial states

- **401 (session expired):** preserve the current route, scroll, filters and
  unsaved form values in memory; show the login screen with one approved
  explanation line (session expired — sign in to continue where you left
  off); after successful re-login return to the preserved context. Never
  replay a mutating request automatically after re-login; the user re-issues
  it. Transient-401 softening (`app.js:9011`) must be reconciled into this
  one shell behaviour, not kept as a per-surface exception.
- **403 (authenticated but not permitted):** stay in context; show the
  denial inline at the action (banner/toast per feedback standard, error
  tier, no auto-dismiss) with the approved reason and, only if Backend
  provides one, the request-access path. Never bounce a 403 to login, never
  show raw Backend text, and map denial codes through the single copy system
  (SC9: 69 `state.*` keys, 0/69 wired, `tuNoVitals` with approved text,
  dead keys removed only after proof and tests; `badge.*`/`form.*` are
  separate namespaces in the same registry, outside the 69 count). Any
  new permission/session key enters that same registry only with an
  explicit verdict and clear denominator, never inside the 69 count and
  never as parallel/synonym or hardcoded text.
- **Offline / 5xx** remain distinct states per the error-recovery spec;
  permission copy must not be reused for connectivity failures.
- Idle timeout: warn before sign-out only if Backend exposes remaining time;
  do not invent a countdown or threshold. The 0 = off setting stays explicit
  in settings copy.

## 6. Copy and i18n

All permission/session text comes from the single approved copy system
(SC9). New strings are proposed by UI/UX as FA/EN pairs with `<bdi>` around
Latin technical values (Q4), added as keys — never hardcoded, never a
parallel system, never a synonymous key. Role names, if Backend creates
roles, are displayed exactly as Backend defines them; UI/UX does not coin
role labels.

## 7. Fix queue

| ID | Item | Owner |
|---|---|---|
| PR1 | Publish real role/capability model + denial error contract, or confirm single-operator model explicitly | Backend |
| PR2 | Fix `entConfirm` focus to Cancel (P0, `app.js:260`) | Frontend #1 |
| PR3 | Shell 401 handling: explanation, context preservation, return after login; reconcile `app.js:9011` exception | Frontend #1 |
| PR4 | 403 denial state distinct from 401/offline, mapped copy, no raw text | Frontend #1 + Backend |
| PR5 | Disabled-with-reason pattern (`aria-disabled`, describedby, keyboard hint) in component contract | Frontend #1 |
| PR6 | Apply §3 hide/disable rule per section once PR1 lands | Frontend #1/#2 |
| PR7 | Read-only record/section presentation with badge | Frontend #2 |
| PR8 | Permission/session FA/EN copy keys via single system (SC9) | UI/UX text, Frontend #1/#2 wiring |
| PR9 | Keyboard/AT pass: focus order, announcements, forced-colors for disabled/denied | QA + Frontend #1 |
| PR10 | Screenshot + acceptance evidence for login-return, denial and read-only states | QA |

## 8. Acceptance

- Denominator: the 48-cell matrix above, re-measured after PR1–PR9; no cell
  passes on pending PRs or green CI alone. The §2.1 agent detail drawer
  submatrix (denominator 7, 0/3/4) is reported separately and never
  summed with 48 or PR1–PR10; overlap with #260 §5.1 is explicit there.
- Evidence per cell: code reference, keyboard walkthrough, AT announcement
  check, RTL + both themes, and screenshots from the 109-shot pack
  (currently **0/109**, 94 shootable / 15 blocked; no sign-off claimed).
- Blockers stated honestly: without PR1, checks 1, 3 and 6 cannot pass and
  no role UI may ship; the `entConfirm` P0 blocks check 4.
- Quality first, speed second; all 10 team rules stand.
