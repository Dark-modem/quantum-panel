# Terminal console UX

**Owner:** Quantum UI Lead — UI/UX
**Status:** specification and live-code audit; no implementation, device, assistive-technology, or visual sign-off claim
**Evidence base:** merged `dev` `4c782e9`; open pull requests receive no credit
**Screenshots:** 0/108 taken

## 1. Scope and safety boundary

The terminal is not an ordinary text field. It is a single root shell on the
panel server, hidden until explicitly enabled, protected by password re-entry
and the 2FA code when 2FA is on, optionally restricted by an IP allowlist, and
audit-logged with secret redaction (`internal/panel/index.html:3385`,
`internal/panel/index.html:3769`, `internal/panel/termguard.go:14`,
`internal/panel/terminal.go:5`). The UX must therefore make four facts visible
before input is accepted: **root**, **this server**, **single session**, and
**audited**. It must never present the shell as a harmless log viewer or as a
general command runner with invented sandboxing, rollback, or undo.

This specification covers enabling, re-authentication, disconnected and
connecting states, the connected shell, search/copy/mobile keys, quick
commands, kill/disable, idle and absolute expiry, panel-session expiry, and
error recovery. Backend remains owner of shell semantics, ticket and allowlist
rules, audit redaction, and every timeout value. Frontend #1 owns the shell
chrome and focus contract; Frontend #2 owns section adoption where the terminal
is reached from other surfaces. UI/UX owns wording and acceptance. QA verifies;
QA does not invent a timeout or a danger rule.

## 2. Live evidence

What already ships and must be preserved:

- The nav entry and tab stay hidden while the feature is disabled; Settings
  exposes enable/disable, current busy state, and the IP allowlist
  (`internal/panel/index.html:1526`, `internal/panel/app.js:5625`).
- Enabling and killing ask for confirmation, and disabling an active shell
  asks before disconnecting (`internal/panel/app.js:5640`,
  `internal/panel/app.js:5737`). The confirmation copy states root shell,
  single shell, 10-minute idle kill, and audit logging
  (`internal/panel/app.js:5643`).
- Connect re-authenticates with password plus 2FA when enabled and exchanges it
  for a one-time 60-second ticket bound to session and IP
  (`internal/panel/app.js:5597`, `internal/panel/termguard.go:14`).
- The connected header states root shell, single session, 10-minute idle kill,
  and 30-minute cap; the backend enforces the same values and returns them in
  status (`internal/panel/index.html:3454`, `internal/panel/terminal.go:48`,
  `internal/panel/terminal.go:442`). These are real values, not UI inventions.
- xterm receives focus on connect, after quick commands, after Clear, and
  after mobile key buttons (`internal/panel/app.js:5707`,
  `internal/panel/app.js:5730`, `internal/panel/app.js:5743`,
  `internal/panel/app.js:5764`).
- Toolbar, search, copy-selection, font size, fullscreen, mobile control keys,
  and quick commands exist (`internal/panel/index.html:3455`,
  `internal/panel/index.html:3475`, `internal/panel/index.html:3478`).
- The shell surface is explicitly LTR/English and excluded from FA text
  replacement, while the surrounding panel may be RTL
  (`internal/panel/index.html:3448`, `internal/panel/index.html:1116`,
  `internal/panel/app.js:1385`).

Gaps that block acceptance:

- **P0 focus:** every `entConfirm` focuses the affirmative/danger button
  (`internal/panel/app.js:260`). Enable, Disable, and Kill therefore open with
  Enter/Space armed on the dangerous action. This is the known P0 and gates
  every terminal confirmation.
- Quick **Update** types `quantum update` plus Enter immediately, with no
  preview or confirmation (`internal/panel/index.html:3483`,
  `internal/panel/app.js:5729`). A one-click update in a root shell is a danger
  action, not a shortcut.
- Copy has a button, but paste has no product contract: no multiline-paste
  preview, no bracketed-paste statement, no warning when pasted text contains
  a trailing newline, and no explicit rule for secrets. `onData` forwards
  terminal input directly (`internal/panel/app.js:5670`).
- Expiry is stated as static text only. There is no remaining-time readout, no
  approaching-idle warning, and no distinction in the chrome between idle
  kill, 30-minute cap, ticket expiry, panel-session expiry, busy single
  session, IP denial, and ordinary disconnect.
- Status and overlay text are visual only; the terminal region has no
  accessible name/live announcement contract in the shipped markup
  (`internal/panel/index.html:3452`, `internal/panel/index.html:3472`).
- Terminal chrome is hardcoded English inside a `data-no-i18n` section. The
  shell stream itself correctly stays LTR, but buttons, status, overlay,
  search, and confirmations are panel copy and must follow the one-copy-system
  rule in §7.
- The xterm theme hardcodes background, foreground, cursor, and selection
  colors, including the retired sky hex, instead of consuming design tokens;
  `forced-colors` occurs zero times in the audited panel files
  (`internal/panel/app.js:5664`).
- Search opens and focuses its input, but closing search does not return focus
  to the terminal or Search button, and result count/no-result state is not
  announced (`internal/panel/app.js:5755`).

## 3. State model

Exactly one primary state is visible at a time. Secondary facts (busy, allowlist,
remaining time) never replace the primary state.

| State | Entry condition | Primary action | Required visible facts |
|---|---|---|---|
| Disabled | feature flag off | Enable in Settings | tab hidden; root shell; audit; idle/cap values from backend |
| Enabled, disconnected | flag on, no socket | Connect | root shell on this server; single session; re-auth required |
| Re-authenticating | Connect pressed | Open Terminal / Cancel | password, 2FA only when enabled, ticket is one-time |
| Connecting | ticket accepted, socket opening | Cancel connect | connecting, not yet a shell; input disabled |
| Connected | socket open and hello received | type in shell | connected, session remaining time, audit notice |
| Busy | another shell active | none / retry later | single-session rule; do not offer Kill for another session without Backend semantics |
| Expiring | backend warning threshold reached | keep typing or disconnect | which limit, remaining time, unsaved shell state will be lost |
| Ended | exit, kill, idle, cap, error, session expiry | Connect again | exact end reason; whether re-auth is required again |
| Unavailable | libraries/status failed | Retry | no fake shell, no typed input accepted |

Rules:

1. Input is accepted only in **Connected**. Keystrokes typed while connecting,
   disconnected, busy, or ended are never queued and replayed into a later
   root shell.
2. Disconnect, Kill, Disable, shell exit, idle kill, cap, and connection loss
   are different end reasons and keep different copy. A generic
   “Disconnected” is insufficient when the backend supplied a reason code.
3. Reconnect always starts a new shell and repeats re-authentication unless
   Backend explicitly defines a resumable session. The UI must not imply that
   scrollback, working directory, environment, or a running process survived.
4. Scrollback may remain visible after the shell ends only when labelled as
   ended output. It is never presented as a live prompt.
5. If status cannot be read, the tab stays unavailable with a retryable error;
   it must not guess enabled/disabled or busy/free.

## 4. Keyboard and focus contract

- Tab order is: status/primary action, toolbar, search when open, terminal,
  mobile keys, quick commands. The terminal is one tab stop; it must not trap
  Tab forever. Provide and document the escape route from terminal focus to
  the toolbar (for example the panel's existing focus-exit pattern) and test it
  with keyboard only.
- On connect, focus moves to the terminal only after the connected state is
  announced. On disconnect/end, focus moves to the overlay primary action or
  Connect, never to `<body>`.
- Re-authentication opens with focus in Password, traps focus, closes on
  Escape as Cancel, and returns focus to Connect. Wrong password/2FA keeps the
  dialog open, clears only the failed secret field, associates the error with
  the field, and never echoes the secret.
- Every danger confirmation opens with focus on **Cancel**. This includes
  Enable, Disable with active shell, Kill, quick Update, and any future
  destructive quick command. Enter on open must be safe.
- Search: opening focuses the query; Enter next, Shift+Enter previous, Escape
  closes and returns focus to the terminal; result count and no-result are
  announced without moving focus.
- Fullscreen is a layout toggle, not a focus trap. Entering and leaving it
  preserves terminal focus and selection; Escape behaviour must not silently
  kill or disconnect the shell.
- Mobile keys (Tab, Esc, Ctrl+C, Ctrl+D, Ctrl+L, pipe, tilde) are real buttons
  with accessible names, at least the panel minimum target size, and return
  focus to the terminal after activation. They are unavailable, not merely
  ineffective, while disconnected.
- Panel shortcuts must not hijack terminal input. While the terminal has
  focus, shell keys belong to the shell except the documented focus-exit and
  browser-reserved combinations. The command palette shortcut must not open
  over a focused root shell without an explicit, tested rule.

## 5. Copy and paste contract

- Copy copies the current selection only. With no selection, the action
  explains that selection is required; it never copies the whole scrollback,
  the last command, or a secret-looking line by default.
- Copy success announces character count only, never the copied content.
  Clipboard denial offers the selection-preserving fallback and keeps focus in
  the terminal.
- Paste is treated as command input, not as inert text. A paste containing a
  newline, carriage return, or multiple lines opens a preview before anything
  is sent: line count, first line truncated safely, explicit statement that
  newlines can execute commands, and actions **Paste without executing** only
  if Backend/xterm semantics truly support it, otherwise **Send to shell** and
  Cancel with focus on Cancel.
- A trailing newline is called out separately because it can execute the
  final command immediately.
- Secrets are never echoed into toasts, search history, analytics, or audit
  copy. The existing backend redaction remains the audit boundary
  (`internal/panel/terminal.go:148`); the UI must not claim redaction is
  complete or that pasting a secret is safe.
- Copy/paste must work by keyboard and by toolbar. Browser permission denial
  is an error state with recovery, not a silent no-op.

## 6. Danger commands and quick actions

- Typed commands are the operator's responsibility; the UI does not maintain a
  pretend blocklist of “dangerous” shell text. Safety comes from explicit
  root/audit framing, re-auth, allowlist, expiry, and confirmation of
  UI-initiated actions.
- UI-initiated actions are classified before they ship: read-only (status,
  panel URL, logs), mutating, and destructive/update. Read-only quick commands
  may run immediately. Mutating and destructive/update commands show the exact
  command, target server, expected interruption, and Cancel-focused
  confirmation before Enter is sent.
- Quick commands never append hidden flags or a second command. The visible
  label, the typed command, and the audit entry must agree.
- Kill ends the shell immediately and loses unsaved command-line state; the
  confirmation says so and focuses Cancel. Disable while connected is Kill
  plus feature-off and must say both.
- No terminal action promises rollback, undo, dry-run, or session restore
  unless Backend provides that exact semantic and QA evidence covers it.

## 7. Session expiry and copy system

Three different clocks must not be conflated:

1. **Ticket:** one-time, 60 seconds, bound to session and IP
   (`internal/panel/termguard.go:19`). Expiry before socket open returns to
   re-authentication with a specific message; it is not a shell disconnect.
2. **Shell:** 10-minute idle kill and 30-minute absolute cap, returned by
   backend status (`internal/panel/terminal.go:442`). The chrome shows
   remaining time from backend values and warns before expiry at a
   Backend/QA-evidenced threshold; the UI invents no threshold.
3. **Panel session:** idle timeout is configurable and may expire independently
   (`internal/panel/idle.go:11`). Panel-session expiry ends terminal access,
   requires sign-in plus terminal re-auth, and never leaves a live-looking
   prompt behind.

Heartbeat must not be described as user activity unless Backend semantics say
it resets the idle clock; the shipped protocol comment says heartbeat resets
idle (`internal/panel/terminal.go:22`), so the warning copy must match the
implemented rule or the rule must change first. Hands-off watching and active
typing must have one honest expiry story.

Copy follows the manager SC9 verdict: the 62 approved `state.*` keys and exact
FA/EN text of the state-copy pack are the single source for state text; no
parallel system, synonymous key, or new hardcoded state text may be created.
Implementation wires the same 62 keys, adds `tuNoVitals` with its approved
text, and removes the 29 dead keys only after proof of no consumption plus
tests. Shell stream, commands, paths, and machine output stay LTR and
untranslated; panel chrome around them is localized. Raw backend error text
never reaches the user; `E-TERM-*` codes map to approved copy with the code
available for support.

## 8. Accessibility, RTL, theme, responsive

- The terminal region has an accessible name identifying root shell and
  connection state. Connection, expiry warning, end reason, copy result, and
  search result are announced through polite live regions; shell output itself
  is not streamed into a live region.
- Status is never color-dot only: disconnected/connecting/connected/busy/ended
  keep text labels in both themes.
- Theme colors come from design tokens. Light theme, dark theme, and
  forced-colors each keep cursor, selection, focus ring, and status text
  distinguishable. Cursor blink respects reduced-motion settings.
- In RTL, chrome mirrors, toolbar order follows reading order, and the shell
  remains LTR isolated. Numbers, durations, codes, and commands use bidi
  isolation so FA copy cannot reorder them.
- At 375px, Connect/Kill, status, terminal, and mobile keys remain reachable
  without page horizontal scroll; toolbar overflow must not hide Kill or
  Disconnect. Font-size controls keep the 12px floor and persist only as a
  device preference if persistence is implemented.
- Zoom to 200% keeps the prompt, toolbar, and end-state action reachable;
  fullscreen never becomes the only usable layout.

## 9. Audit matrix

Six surfaces × eight checks = **48**. Checks: C1 state/entry honesty,
C2 keyboard/focus, C3 copy/paste, C4 danger confirmation, C5 expiry/session,
C6 AT/live announcement, C7 RTL/theme/responsive, C8 one copy system (SC9).

| Surface | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Settings enable/disable/allowlist | Pass | Partial | Partial | Fail | Partial | Partial | Partial | Fail |
| Re-authentication dialog | Pass | Pass | Partial | Partial | Partial | Partial | Partial | Fail |
| Disconnected/connecting overlay | Pass | Partial | Partial | Partial | Partial | Partial | Partial | Fail |
| Connected shell + toolbar | Pass | Pass | Partial | Fail | Partial | Fail | Partial | Fail |
| Search, copy, mobile keys | Partial | Partial | Partial | Partial | Partial | Partial | Partial | Fail |
| Kill, expiry, error end states | Partial | Fail | Partial | Fail | Partial | Partial | Partial | Fail |

**Tally: 6 pass / 31 partial / 11 fail of 48.** C8 fails on every surface
because terminal chrome is hardcoded English outside the single copy system.
C4 fails wherever `entConfirm` focus or one-click Update can execute danger
from the opening keystroke. No AT, device, screenshot, or compliance execution
is claimed; screenshots remain **0/108** and there is no sign-off.

## 10. Fix queue

| ID | Work | Owner | Acceptance evidence |
|---|---|---|---|
| TC1 | Focus Cancel in every danger confirmation; gate Enable/Disable/Kill/Update | Frontend #1 | keyboard test opens each dialog and presses Enter safely |
| TC2 | Classify quick commands; preview exact command for mutating/update actions | Frontend #1 + UI/UX | Update cannot send Enter before confirmation |
| TC3 | Multiline/trailing-newline paste preview with Cancel focus | Frontend #1 | paste fixtures: one line, many lines, trailing newline, secret-looking text |
| TC4 | Backend-driven remaining-time and expiry warning; separate ticket/shell/panel clocks | Backend + Frontend #1 | idle, cap, ticket, and panel-session expiry each show distinct copy |
| TC5 | Accessible name and live announcements for state, copy, search, end reason | Frontend #1 | keyboard + AT run recorded by QA |
| TC6 | Search focus return, result count, no-result state | Frontend #1 | Escape returns focus; count announced |
| TC7 | Tokenize xterm theme; forced-colors and reduced-motion cursor | Frontend #1 | light/dark/forced-colors screenshots in the 108 pack |
| TC8 | Localize chrome through the one copy system; keep shell stream LTR | Frontend #1/#2 + UI/UX | FA/EN chrome, LTR commands, no raw backend text |
| TC9 | Busy, IP-denied, ticket-expired, library-failed recovery states | Backend + Frontend #1 | each `E-TERM-*` path maps to approved copy and a next action |
| TC10 | Mobile/zoom layout proof; Kill/Disconnect never hidden by overflow | Frontend #2 + QA | 375px and 200% zoom evidence, screenshots counted honestly |

## 11. Dependencies and order

No hard dependency on another open design document. This spec should merge
before terminal implementation work so TC1–TC4 are in scope from the start,
and it joins the fresh-verdict queue in its exact place; the design index
remains last. Implementation order is TC1 and TC2 first (danger focus and
one-click update), then TC3 paste safety, TC4 expiry honesty, and only then
polish. Quality first, speed second; all 10 team rules stand.
