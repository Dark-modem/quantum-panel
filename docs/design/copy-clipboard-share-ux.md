# Copy, clipboard and share UX

**Owner:** Quantum UI Lead — UI/UX
**Status:** design specification; no implementation, device, clipboard-permission
or visual sign-off is claimed. Screenshots remain **0/108**.
**Evidence baseline:** merged `dev` `4c782e9`. Open pull requests receive no
credit.
**Related standards:** [state copy](state-copy-fa-en.md),
[feedback](feedback-toast-standard.md),
[accessibility](accessibility-standard.md),
[empty/error states](empty-error-state-standard.md), and
[keyboard/focus](keyboard-focus-audit.md).

## 1. Decision summary

Quantum Panel has one good copy helper and many bypasses. `copyTextSafe`
(`internal/panel/app.js:10638`) tries the asynchronous Clipboard API, then a
temporary readonly textarea with `execCommand('copy')`, then `window.prompt`.
That order is the starting point, not yet the contract: its default success and
error strings are hardcoded English, the prompt exposes the whole payload, and
most copy controls never call it.

Across the eight panel files inspected there are **21 direct
`clipboard.writeText` sites** (13 in `app.js`, 4 in `meshtabs.js`, 2 in
`mesh.js`, 1 each in `topology.js` and `wizard.js`), **2 `clipboard.readText`
sites**, and **zero `navigator.share` sites**. Only `app.js` and one topology
bundle path use `copyTextSafe`. The result is not one behaviour but a family of
local behaviours: some show a toast, some flip the button label, some silently
swallow failure, one announces success before the write settles, and several
put the secret payload itself into a warning toast when copying fails.

This specification therefore locks five things:

1. **One copy service.** Every copy action calls one shared helper with a
   declared payload class (`public`, `operational`, `secret`, `report`). No
   section calls `navigator.clipboard` directly.
2. **Masking is a display state, not a payload state.** A masked secret can be
   copied without being revealed, and revealing never happens as a side effect
   of copying.
3. **Feedback names the thing copied, never the thing itself.** Success and
   failure messages contain a label ("Bundle copied"), never the bundle, token,
   key, command or report body.
4. **Fallback stays inside the panel.** Blocked clipboard permission leads to a
   selectable readonly field in a dialog, not `window.prompt`, not a toast
   carrying the payload, and not silence.
5. **Share is not invented.** There is no Web Share path today. A share action
   may be added only for `public`/`operational` payloads after a manager
   verdict; secrets and bundles are copy-only, because the OS share sheet
   routes them to third-party apps.

Copy-system rule SC9 applies unchanged: the 62 approved `state.*` keys in
[state copy](state-copy-fa-en.md) are the single source for state text, with no
parallel system, synonymous key or new hardcoded state text. `tuNoVitals`
takes its approved text from the dashboard copy pack, and the 29 dead keys are
removed only after proof of no consumption plus tests. Copy-action labels that
are not state text still need exact FA/EN pairs owned by UI/UX; several current
labels are English-only literals (see §3).

## 2. Evidence on merged dev

### 2.1 What already works

- **The helper order is right.** Clipboard API → legacy textarea →
  manual-selection fallback (`app.js:10638-10676`) covers secure contexts,
  older engines and denied permission in principle. The temporary textarea is
  readonly and removed after use.
- **One-time token warning exists.** Agent enrolment states the token is shown
  only once, with separately labelled token and command copy buttons
  (`index.html:3622-3628`, `index.html:3660-3670`).
- **Backup-key export is gated.** Revealing/copying the watchdog backup key
  requires the panel password again and clears the password field
  (`app.js:8019-8028`).
- **Stored secrets stay masked.** Schema-driven secret fields render as
  password inputs with an empty value and a set/unset marker; an empty masked
  field means "keep stored" (`meshtabs.js:1113`, `meshtabs.js:1162`,
  `wizard.js:258-264`). A saved token is never shown again
  (`app.js:4963`).
- **Paste-from-clipboard has an error path.** The agent delete confirmation can
  read the clipboard and reports failure with focus returned to the input
  (`meshtabs.js:3684-3691`).
- **Terminal copy is selection-only** and reports the character count without
  echoing content (`app.js:5747-5754`).

### 2.2 What is broken or inconsistent

- **Failure leaks the payload.** Bundle copy failures pass the bundle itself as
  the toast body (`app.js:6556`, `app.js:6753`, `app.js:9724`,
  `app.js:9735`), and identifier copy failure toasts the value
  (`app.js:1870`, `app.js:3534`). A toast is the wrong container for a secret:
  it is screenshot-visible, announced to assistive technology, and cannot be
  selected reliably.
- **Success is sometimes claimed before it happens.** The agent-delete copy
  button flips to "Copied" immediately and only catches rejection afterwards
  (`meshtabs.js:3667-3672`); the topology bundle button sets "Copied ✓" even
  when the fallback branch's promise later rejects
  (`topology.js:2175-2184`).
- **Failure is sometimes silent.** Tunnel-key copy swallows rejection with only
  a code comment (`meshtabs.js:4023-4025`); the wizard install-command copy has
  no rejection handler at all (`wizard.js:163-167`); agent token/command copy
  has no catch (`meshtabs.js:2694-2703`); error-details copy has no catch
  (`mesh.js:357-362`).
- **Feedback dialects multiply.** Checkmark swap for 1200 ms
  (`app.js:1867-1870`), label swap for 2000 ms (`app.js:3874-3880`), label swap
  for 1600 ms (`meshtabs.js:3667-3672`), toast-only, label-only, and
  toast-plus-label all ship. None is announced through a single live-region
  contract.
- **Accessible names are uneven.** Dashboard/peer identifier buttons use a
  generic English `aria-label="Copy"` (`app.js:1835-1848`); the tunnel-key
  button is localised (`meshtabs.js:1719`); agent token buttons are localised
  (`index.html:3625-3628`). A screen-reader user tabbing through a detail grid
  hears "Copy, Copy, Copy" with no object.
- **The prompt fallback exposes and traps.** `window.prompt('Copy with
  Ctrl+C:', text)` (`app.js:10664`) and bundle prompts (`app.js:3880`,
  `app.js:3905`) show the full secret in browser chrome, ignore theme/RTL,
  offer no masking, and their label is hardcoded English.
- **Copy text is not one system.** Labels come from at least four dictionaries
  (`app.js` `tr()`, `meshtabs.js` `L()`, `mesh.js` `t()`, `wizard.js` `t()`)
  plus hardcoded literals (`'Bundle Copied!'`, `'copy failed'`,
  `'Backup key copied'`). This is the same fragmentation SC9 forbids for state
  text.
- **No share surface exists**, and no rule currently prevents a future share
  button from being attached to a bundle or token.

## 3. Matrix

Six payload families × eight checks = **48**. `P` = pass, `~` = partial,
`F` = fail, judged on merged code only.

Checks: **C1** named control (label says what is copied) · **C2** masking /
reveal discipline · **C3** exact payload (no truncation, no added text) ·
**C4** truthful feedback (success only after write settles) · **C5** blocked-
clipboard fallback inside the panel · **C6** no payload in toast/log/URL ·
**C7** keyboard, focus, RTL and AT announcement · **C8** one copy system
(SC9 labels, FA/EN parity).

| Family | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F1 Identifiers (IP, port, tunnel key) | ~ | P | P | ~ | F | F | ~ | ~ |
| F2 Bundles and install commands | P | ~ | P | ~ | ~ | F | ~ | F |
| F3 Secrets (token, backup key, rescue code) | P | ~ | P | ~ | F | ~ | ~ | ~ |
| F4 Reports and error details | ~ | ~ | ~ | ~ | F | ~ | F | F |
| F5 Terminal selection and config JSON | ~ | P | P | P | F | P | ~ | F |
| F6 Confirmation paste (delete agent) | P | P | P | F | ~ | P | ~ | P |

**Tally: 15 pass / 22 partial / 11 fail of 48.** No family passes C5 cleanly:
the only real fallback chain lives in `copyTextSafe`, and even it ends in
`window.prompt`. C6 fails wherever a failure toast carries the payload.

## 4. The copy contract

### 4.1 One service, declared payload class

Every copy control calls the shared helper with `{ text, label, class }`:

- `public` — identifiers, IPs, ports, names. May be shown in full.
- `operational` — bundles, install commands, config JSON. Shown in a readonly
  field when the flow already displays them; never echoed in feedback.
- `secret` — tokens, keys, rescue codes, join codes. Masked by default;
  copy does not reveal; reveal is a separate, gated action.
- `report` — doctor report, error details, logs. Redaction is the producer's
  contract (see the audit-log and print/export specifications); the copy
  service never adds or removes content.

Direct `navigator.clipboard` calls outside the helper are a defect. The helper
returns a settled result; callers may not show success before it resolves.

### 4.2 Masking and reveal

- A stored secret is never rendered back (current behaviour, keep).
- A newly generated secret is shown once, masked behind an explicit reveal
  toggle where the flow allows it, with the one-time warning adjacent.
- Copy works while masked. The button label names the object
  ("Copy token"), not the state.
- Reveal requires the same gate as export where one exists (panel password for
  the backup key today); auto re-mask on dialog close, tab switch and
  navigation. No reveal timeout number is invented here; if a timed re-mask is
  wanted, QA evidence sets it.
- Masked rendering uses a fixed-width mask, never a length-preserving one, and
  never a prefix/suffix of the real value in list views.

### 4.3 Feedback

- Success: one toast from the single feedback shell, title = "<label> copied",
  body = next step only where one exists ("Paste it on the foreign server").
  The button may additionally flip to a check for the standard feedback
  duration; label flip alone is not sufficient because it is not announced.
- Failure: one error toast, title = "Copy failed", body = the recovery
  instruction. The payload never appears. The fallback dialog (§4.4) opens
  instead of, or immediately after, that toast for `operational` and `secret`
  classes.
- Empty selection / nothing to copy is a warning state with instruction, as
  the terminal already does (`app.js:5750`).
- Feedback text comes from the approved FA/EN copy set; state text follows SC9
  exactly. Hardcoded English literals in copy paths are removed, not copied.

### 4.4 Blocked-clipboard fallback

Order: Clipboard API → legacy textarea `execCommand` → **in-panel fallback
dialog**. The dialog contains a readonly, pre-selected field with the exact
payload, a "Select all" affordance, the manual-copy instruction for the
platform, and a Close button that returns focus to the invoking control. For
`secret` class the field starts masked with the same reveal gate as §4.2.
`window.prompt` is removed from every copy path. The value remaining selectable
in place (today's tunnel-key comment) is acceptable only for `public` class
where the value is already fully visible.

### 4.5 Paste

- Paste-from-clipboard is offered only where the target is a confirmation or
  bundle input, never as a general convenience that reads the clipboard
  unprompted. Reading happens only on explicit user action.
- Permission denial returns focus to the input with an error state, as today
  (`meshtabs.js:3684-3691`); manual paste (Ctrl+V) always remains available.
- Pasted bundle/command text is validated and previewed before apply, per the
  error-recovery and import/export specifications; paste never executes.

### 4.6 Share

No share action ships until a manager verdict defines it. If approved, share is
limited to `public` and `report` classes with redaction proven, uses
`navigator.share` only where available with copy as the fallback, and is never
attached to bundles, commands, tokens or keys. Until then, absence of share is
the specified behaviour, not a gap.

### 4.7 Accessibility, RTL, theme

- Every copy button's accessible name includes its object ("Copy Iran IP",
  "Copy tunnel key"); icon-only buttons keep a visible tooltip with the same
  name. Generic "Copy" is allowed only when the adjacent visible label is the
  object and is programmatically associated.
- Success/failure is announced once via the feedback shell's live regions;
  button label flips are `aria-hidden` decoration or paired with the toast,
  never a second announcement.
- Payload fields are `dir="ltr"` with `<bdi>` isolation for inline values;
  chrome follows the panel language and theme, including the fallback dialog
  in both themes and forced-colors.
- Touch targets follow the mobile specification (44 px); the small identifier
  copy buttons are in scope.

## 5. Fix queue

| ID | Item | Owner |
| --- | --- | --- |
| CB1 | Route all 21 direct `clipboard.writeText` sites through the one helper with payload class; delete direct calls | Frontend #1 |
| CB2 | Remove payload from every failure toast (bundles, identifiers); feedback names the label only | Frontend #1 |
| CB3 | Truthful feedback: no success UI before the write settles (agent-delete copy, topology bundle); add rejection handling where silent (tunnel key, wizard, agent token, error details) | Frontend #1/#2 |
| CB4 | Replace `window.prompt` fallback with the in-panel selectable-field dialog, masked for `secret` class, focus return | Frontend #1 |
| CB5 | Object-named accessible labels for all copy buttons; single live-region announcement | Frontend #2 |
| CB6 | Copy labels into the approved FA/EN set; remove hardcoded English literals; SC9 state text unchanged | UI/UX text, Frontend #1/#2 wiring |
| CB7 | Reveal/mask discipline: copy-while-masked everywhere, fixed-width mask, re-mask on close/navigation | Frontend #2 |
| CB8 | Paste contract: explicit-action read only, denial focus/error, validate-and-preview before apply | Frontend #2, Backend validation evidence |
| CB9 | Share gate: no share UI without manager verdict; if approved, class restriction + copy fallback | Manager verdict, Frontend #1 |
| CB10 | QA evidence: clipboard allowed/denied/unavailable, secure vs non-secure context, FA/EN, RTL, both themes, keyboard-only, AT announcement; screenshots join the 108 pack | QA |

Both standing P0s gate acceptance of any dialog this specification adds:
`entConfirm` initial focus on the danger button (`app.js:260`) and the
shadowed `setBtnLoading` with dead `aria-busy`. No copy flow may claim
sign-off while they stand.

## 6. Acceptance

- Grep evidence: zero `navigator.clipboard` outside the helper, zero
  `window.prompt` in copy paths, zero payload interpolation into toast calls.
- Behaviour evidence per family F1–F6: allowed, denied and unavailable
  clipboard; success shown only after settle; fallback dialog reachable and
  closable by keyboard with focus return.
- Copy evidence: every label exact FA/EN; state text only from the 62 approved
  `state.*` keys; `tuNoVitals` approved text; no new hardcoded state text.
- Visual evidence joins the screenshot pack; until then screenshots are
  **0/108** and there is no visual sign-off.
