# Password input process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (password-field anatomy, mask
and reveal presentation, policy wording, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs how a secret the operator types — the panel
password at login, a current-password confirmation, a new
password, a re-authentication password, or a token or
passphrase entered through a masked field — is masked,
revealed, hinted, validated, and reported, in FA/RTL and
EN/LTR, both themes, forced-colors, narrow width, and zoom.
It changes no credential meaning, policy, or endpoint,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[empty and error state](empty-error-state-standard.md),
[feedback and toast](feedback-toast-standard.md),
[form and validation](form-validation-standard.md),
[modal and dialog](modal-dialog-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Mask/reveal anatomy, policy wording, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Password component, reveal pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Credential meaning, policy, length, composition | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
the secret is, whether it is a current credential, a new
credential, a confirmation, or a saved token being replaced,
the length and composition policy where one exists, whether
empty keeps the saved secret, and what a rejection means.
UI/UX states how that truth is presented. Presentation never
invents a policy, a minimum length, or a strength judgement,
never echoes the secret anywhere, and never decides reveal
behaviour per surface. A design token is never a credential
token; server and credential-token matters stay with DevOps.

## 2. Password surfaces on merged `dev` today

No password component ships. Masked fields are local
dialects: across the ten panel files read, `type="password"`
appears 22 times in `index.html`, 8 in `mesh.js`, 2 each in
`app.js`, `meshtabs.js`, and `wizard.js`, and each declares
its own label, autocomplete, placeholder, and reveal grammar,
or none. The same masked silhouette carries at least five
different jobs — login (`index.html:1481`), current-password
confirmation (`index.html:3296`, `3346`), new password with
policy (`index.html:3297`), re-authentication for terminal
and backup (`index.html:3774`; `mesh.js:1969-1970`), and
saved-token replacement (`index.html:2234`, `2818`, `3210`) —
and nothing in the field itself says which job it holds.

Reveal exists in three dialects and is absent everywhere
else. Login is the strongest pattern: a real toggle button
with `aria-pressed` and a state-naming label that flips
between "Show password" and "Hide password", swapping the
eye glyph and returning focus to the field (`index.html:1482-1483`,
`app.js:4437-4444`) — but its labels are hardcoded English
outside the copy system. The GitHub-token eye (`index.html:3211`,
`app.js:4966-4969`) flips its label between "Show token" and
"Hide token" but carries no `aria-pressed`, so the revealed
state is named only in the next action, not announced as
state. The watchdog bot-token eye (`index.html:2819`) keeps
one fixed label, "Toggle visibility", in both states, so
neither the current state nor the next action is named. Every
other masked field — current and new panel password, access
confirmation, 2FA password, terminal re-auth, backup
password and passphrase, saved API tokens — has no reveal at
all, so a mistyped secret there can only be cleared and
retyped blind. No surface re-masks on navigation, dialog
close, or submit; a revealed login password stays revealed
until toggled back, and no caps-lock warning exists anywhere
in the ten files.

Policy is stated once and enforced elsewhere. The new-password
field is the only masked field with a declared rule:
`minlength="12"` and help text naming minimum 12 characters
with uppercase, lowercase, numbers, and symbols, plus the
session-invalidation consequence (`index.html:3297-3299`),
and a strength meter element (`index.html:3299`,
`app.js:4757-4760`) whose judgement is presentation-local
with no published scale. No other masked field states a
length or composition rule, and native validation is unused
panel-wide, so a policy failure arrives as a toast or raw
Backend text, not under the field; the shared field-error
helper still has zero call sites. Both current and new
password values are silently `.trim()`-ed before submission
(`app.js:4768-4769`), so a secret with leading or trailing
spaces is changed without being told, and the displayed
secret is not the submitted secret. On success both fields
are cleared and the meter emptied (`app.js:4780-4782`) — the
one honest clearing pattern — but no other surface declares
when its secret is cleared.

Autocomplete and empty meaning are uneven. Login correctly
declares `autocomplete="current-password"` and the 2FA code
`one-time-code` (`index.html:1481`, `1487`), and current/new
panel password distinguish `current-password` from
`new-password` (`index.html:3296-3297`); but the GitHub token
declares `new-password` for a pasted existing token
(`index.html:3210`), inviting a password manager to generate
and save over it, saved-token fields declare `off` with the
honest placeholder "Saved; paste a new one to replace it"
(`index.html:2234`; `app.js:11973`), and injected secret
fields in `meshtabs.js:1162` and `wizard.js:263` declare
`new-password` or nothing with a masked-set placeholder as
the only empty-meaning statement. Labels follow the same
split: static fields carry wired `<label for=>`, while the
watchdog key password and GitHub token are named only by
`aria-label` plus placeholder (`index.html:2933`, `3210`),
and login is placeholder-only in the visible UI. Direction
is handled locally — RTL forces password fields LTR
(`index.html:1049`) and injected secrets carry `dir="ltr"`
(`meshtabs.js:1162`) — but `spellcheck` and `autocapitalize`
are set on some token fields and absent on their neighbours.
`forced-colors` appears nowhere in the ten panel files read,
so every mask, eye, and meter treatment is unproven there.

## 3. The password input contract

One password family with named variants — current credential,
new credential, confirmation, re-authentication, and
saved-secret replacement — built once and consumed by every
section. A password field declares its variant, label, policy
hint, empty meaning, and reveal behaviour; it does not write
its own eye grammar, trim rule, or error sentence. The
variant is a presentation contract over one Backend-published
secret: the same confirmation field labelled three ways on
three surfaces is a defect, not a variant.

Masked is the default, reveal is a declared state. Every
variant masks by default and offers the same reveal toggle:
a real button meeting the 32px fine-pointer and 44px touch
floors, carrying `aria-pressed` for the revealed state and a
label naming the secret and the action — show or hide this
password, this token, this passphrase — in the single copy
system, never a fixed "Toggle visibility" and never
hardcoded English. Reveal never moves focus away from the
field or loses the caret; the eye glyph is decorative beside
the named state, never the only carrier of it. The field
re-masks on submit, on dialog or drawer close, on section
navigation, and on session lock, so a revealed secret never
survives the surface that revealed it; no timer-based
re-mask duration is invented in presentation. Reveal is
never offered where Backend publishes that the value must
not be displayed, and that refusal is stated in words beside
the field, not implied by a missing button.

Policy is stated before typing and judged by Backend truth.
Where Backend publishes a length or composition policy, the
hint states it in words before entry, wired with
`aria-describedby`, with the same values in `minlength` or
`maxlength`; where no policy is published, the field states
none rather than implying one. A strength meter, where
shown, follows a Backend-published scale stated in words —
never colour or bar alone, never a presentation-invented
judgement, and announced without streaming every keystroke
to assistive technology. Caps-lock state, where the platform
reports it, is warned in words beside the field before
submission, never discovered from a rejection. The secret is
submitted exactly as displayed: no silent trim, case folding,
or character stripping; if Backend publishes a normalisation
rule for a secret, the field states it and shows the result
before submission.

Empty and autocomplete name the job. A saved-secret field
states its empty meaning in words — empty keeps the saved
secret, paste to replace — as the saved-token placeholder
already does, promoted from placeholder to hint so it
survives typing. `autocomplete` names the variant truthfully:
`current-password` for login and confirmation,
`new-password` only where a new credential is being set,
`one-time-code` for codes, and `off` for pasted tokens and
passphrases that no password manager should generate or
overwrite. Paste is always accepted whole; a paste beyond a
published limit is never silently truncated. The label is
visible, persistent, and wired; the placeholder holds at
most an example shape, never the label, the policy, or the
empty meaning, and a bullet placeholder never implies a
saved value that is not there.

Failure speaks in the field and never echoes the secret. A
policy failure, a mismatch, or a rejected current password
produces an inline error under the field through the shared
field-error path, naming the failed rule in the single copy
system; raw Backend text is never the message and a toast
never substitutes. The typed secret is preserved for
correction after a policy failure and cleared after success
and after a rejected credential where Backend publishes that
clearing; which behaviour applies is declared per variant,
never local accident. The secret never appears in a toast,
log, error, placeholder, accessible name, or confirmation
summary, revealed or not.

Geometry and direction are declared, not local. One token
treatment for field, label, hint, reveal toggle, meter, and
error in both themes and every accent preset; the secret
value is always `dir="ltr"` with mono presentation,
`spellcheck="false"`, and `autocapitalize="off"` as one
declared bundle, while label, hint, and error follow the UI
direction. The surface never scrolls the page sideways at
the acceptance widths 1440, 1024, 768, and 375 or at 200%
zoom, and state survives in forced-colors system colours
with words, not colour alone: masked, revealed, invalid,
saved-and-kept, and disabled are each readable with colour
removed, and the focus indicator is never the only
difference between states.

## 4. States on the password surface

The five states reach the password field honestly. Empty
states which emptiness it is — not yet typed, keep the saved
secret, or required before the action can proceed — each
with its own copy, never a placeholder doing that work
alone. Loading of the surrounding form reserves the field's
final geometry with no invented value and never leaves a
revealed secret on a disabled surface. Error keeps or clears
the typed secret exactly as the variant declares and names
the failed rule; a stale saved-secret state — a token
replaced elsewhere while the form is open — is labelled with
its Backend timestamp rather than dressed as current, and a
refresh never overwrites a secret being typed or re-reveals
one that was masked. Partial outcomes — a form where the
password changed but a companion secret was rejected — are
labelled partial per field, never collapsed into a clean
success. State text comes from the single copy system in
section 7; a password field is never a second wording for a
state.

## 5. What this process forbids

- A section-local password field beside the shared family;
  a reveal toggle with a fixed label, no `aria-pressed`, or
  hardcoded text outside the copy system.
- A revealed secret surviving submit, close, navigation, or
  session lock; reveal offered or withheld without a stated
  Backend-published reason.
- A policy, minimum length, or strength judgement invented
  in presentation, or first stated by a rejection.
- Silent trimming or folding that submits a secret different
  from the one displayed; silent truncation of a paste.
- `new-password` autocomplete on a pasted existing token, or
  empty silently replacing or clearing a saved secret.
- The secret echoed into a toast, log, error, placeholder,
  or accessible name; raw Backend text as the message.
- A placeholder as the only label, policy, or empty meaning;
  a bullet placeholder implying a saved value.
- Caps-lock, mask state, or meter level carried by colour or
  glyph alone.

## 6. Acceptance evidence

A password change is accepted on evidence, not on one happy
login: every variant proving its visible wired label, policy
hint, empty meaning, and autocomplete against the
Backend-published secret; the same confirmation field on two
surfaces proving one label, one reveal grammar, and one
clearing rule from one declaration; reveal proving
`aria-pressed`, named state, caret and focus preserved, and
re-mask on submit, close, navigation, and lock; boundary
values — empty, whitespace-only, exactly at the published
minimum, one character below, a paste beyond the limit —
proving the inline error names the rule and the displayed
secret is the submitted secret; a saved-secret field proving
empty keeps the saved value and paste replaces it, stated
before typing; keyboard-only entry and reveal at the
32px/44px floors with caps-lock warned in words; FA/RTL
proving label, hint, and LTR secret unreordered; both
themes, every accent preset, and forced-colors with every
state readable in words; and the acceptance widths and 200%
zoom with no page sideways scroll. Green CI alone is not
acceptance, and no tally moves without merged evidence
re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Labels, hints, reveal names, policy sentences, and validation
  sentences are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A password field inside that drawer keeps
  this contract at drawer width and re-masks when the drawer
  closes; until the drawer lands, the page drill-in is
  recorded debt, and this document claims no drawer exists. This
  is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A password form whose
  destructive confirmation focuses the danger action, or whose
  applying state nobody can announce, inherits both wounds and is
  not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk credential surface and no presentation-side
  reordering is introduced. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no secret is aged,
  expired, or re-masked from presentation judgement.

## 8. Denominators — kept separate, never summed

| Denominator | Current merged-evidence tally |
| --- | --- |
| Visual criteria, 59 | 7 pass / 41 partial / 11 fail |
| Screenshots, 108 | 0 taken; 94 shootable / 14 blocked |
| Frontend pilot, 48 | 0 pass |
| Keyboard/focus, 48 | 11 pass / 32 partial / 5 fail |
| RTL/theme, 48 | 12 pass / 35 partial / 1 fail |
| Accessibility audit, 48 | 0 pass / 43 partial / 5 fail |
| Fix queue 1, 28 | 2 closed / 14 partial / 12 open |
| SC9 copy keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into
one number score. A password change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one password family with named variants,
C3 mask by default, one reveal grammar with named state,
C4 policy and empty meaning stated before typing,
C5 inline validation naming the failed rule, secret never echoed,
C6 declared clearing and re-mask, displayed secret is submitted,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; the one-family, reveal, policy, validation,
and clearing checks are partial because no password component
ships and the fields today are local dialects — 36 masked
fields across six files carrying five jobs in one silhouette,
reveal in three dialects (login correct with `aria-pressed`
but hardcoded English, token eye without pressed state,
watchdog eye with one fixed label) and absent everywhere
else, no re-mask on close or navigation, no caps-lock
warning, policy stated on exactly one field, current and new
password silently trimmed before submission, and
`new-password` declared on a pasted existing token — while
real strengths exist locally: login reveal returning focus
to the field, current/new autocomplete distinguished, the
saved-token placeholder stating an empty meaning, fields
cleared and meter emptied after a successful change, and
secrets forced LTR in RTL, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| PWI1 | Manager verdict adopting this password input process | Manager, UI/UX |
| PWI2 | One password family: current, new, confirm, re-auth, saved | Frontend #1, QA |
| PWI3 | Published policy, empty meaning, clearing rule per secret | Backend, Frontend #1 |
| PWI4 | One reveal toggle: `aria-pressed`, named state, 32px/44px | Frontend #1, UI/UX |
| PWI5 | Inline rule errors; secret never echoed anywhere | Frontend #1, UI/UX |
| PWI6 | No silent trim or truncation; displayed is submitted | Frontend #2, Backend |
| PWI7 | Re-mask on submit, close, navigation, and session lock | Frontend #2, QA |
| PWI8 | Truthful autocomplete; caps-lock warned in words | Frontend #2, QA |
| PWI9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PWI10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next login, confirmation, re-auth,
token, or passphrase surface change so mask, reveal, and
policy semantics apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
