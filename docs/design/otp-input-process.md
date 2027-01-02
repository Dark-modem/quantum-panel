# OTP input process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (code-field anatomy, expiry and
attempt presentation, validation text, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`, and the sign-in and
re-authentication surfaces that guard them. This document
governs how a one-time code — an authenticator (TOTP) code, a
one-time recovery code, or another Backend-published
single-use code — is asked for, entered, pasted, expired,
retried, and reported, in FA/RTL and EN/LTR, both themes,
forced-colors, narrow width, and zoom. It changes no code
meaning, lifetime, or endpoint, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[form and validation](form-validation-standard.md),
[empty and error state](empty-error-state-standard.md),
[feedback and toast](feedback-toast-standard.md),
[modal and dialog](modal-dialog-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[typography and spacing](typography-spacing-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Code anatomy, expiry/attempt text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Code component, sign-in pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Code meaning, lifetime, attempts, lockout | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
the code is, its length and alphabet, how long it lives, what
clock it follows, how many attempts are allowed and what a
lockout costs, whether a recovery code may stand in for it,
and how many recovery codes remain. UI/UX states how that
truth is presented. Presentation never invents a lifetime, an
attempt budget, or a countdown, never extends or shortens a
code's life by wording, and never reveals through its errors
more than Backend has decided to reveal. A design token is
never a credential token; server and credential-token matters
stay with DevOps.

## 2. Code surfaces on merged `dev` today

No OTP component ships. Four code fields exist, each assembled
locally, and no two declare the same contract. The sign-in
code (`index.html:1487`) is the strongest: `maxlength="16"`,
`inputmode="numeric"`, and the panel's only
`autocomplete="one-time-code"` — but its only visible name is
the placeholder "2FA code or recovery code", it has no visible
label, and it appears only after the server answers
`E-AUTH-09`, at which point focus moves to it (`app.js:4429`)
while the raw server message is printed under the form
(`app.js:4430`). The enrolment confirmation code
(`index.html:3362`) is a different dialect: `maxlength="6"`,
a `123456` placeholder, a visible "Code" label, and no
`autocomplete` at all. The disable-2FA code
(`index.html:3366`) accepts a code or recovery code at
`maxlength="16"` with neither `inputmode` nor `autocomplete`.
The terminal re-authentication code (`index.html:3775`) is a
fourth: `inputmode="numeric"` and `maxlength="16"`, again no
`autocomplete`, inside a dialog whose password field is
focused first. One credential, four grammars; whether the
browser offers the code from a message or authenticator, which
keyboard opens, and how much may be pasted are per-surface
accidents.

Expiry is real in Backend and invisible in presentation.
The code is RFC 6238 TOTP: 6 digits, a 30-second step, and
acceptance of the previous and next step for clock drift
(`totp.go:19`, `totp.go:24-26`), with a replay guard so a
step may be used once (`totp.go:37`). No surface states any
of this: no field says the code changes every 30 seconds, no
countdown or step boundary is shown, and a code typed across
a step change fails with the same generic message as a wrong
code, so the operator cannot tell "too slow" from "wrong".
Recovery codes are the second dialect of the same factor:
eight are issued (`totp.go:27`), each works once, they are
shown once in a `<pre>` with the warning woven into the
copied text itself (`app.js:5585`, `index.html:3368`), and
the remaining count is fetched and stored in a dataset
(`app.js:5572`) that no surface ever renders — the operator
is never told how many remain until none does.

Attempts are real in Backend and unspoken until they bite.
Five failures inside 15 minutes lock the address for 15
minutes, escalating on repeat (`auth.go:32-39`), and the
disable-2FA path shares that lockout (`twofa.go:88`). No code
surface states an attempt budget before entry, counts a
failure, or warns that the next failures cost a lockout; the
first statement of the rule is the lockout message itself,
delivered as raw Backend text — under the sign-in form
(`app.js:4430`) or as a toast (`app.js:5594`). The shared
field-error helper `setFieldError` still has zero call sites,
so no code error ever lands under its field, and
`aria-describedby` appears only six times in the panel, so no
code hint is wired to its field. Enrolment copy is hardcoded
English beside translated chrome (`index.html:3356-3370`,
`app.js:5454-5459`), the secret and `otpauth` link render
unmasked in readonly fields with no copy control
(`index.html:3360-3361`), and `forced-colors` appears nowhere
in the ten panel files read, so every code treatment is
unproven in that mode. Real strengths exist locally: the
sign-in field's `one-time-code` autocomplete and numeric
keypad, focus moving to the code when the server asks for it,
the password and code cleared on success (`app.js:4426`), the
terminal dialog clearing both fields on close, and Backend
truth — step, skew, replay guard, lockout — already published
in code for presentation to state.

## 3. The OTP input contract

One code family with named variants — authenticator code,
recovery code, and combined code-or-recovery where Backend
accepts both — built once and consumed by sign-in, enrolment,
disable, and re-authentication. A code field declares its
variant, length and alphabet, lifetime, and attempt rule; it
does not write its own maxlength grammar, placeholder name,
or error sentence. The variant is a presentation contract
over one Backend-published factor: the same code asked four
ways on four surfaces is a defect, not a variant. Where
Backend accepts a recovery code in the same field, the field
says so in its label and hint, not only in a placeholder that
vanishes on entry.

The label is visible, persistent, and wired, and the hint
states the contract before typing: how many digits, where
the code comes from, and how long it lives, in the single
copy system, wired with `aria-describedby`. Every code field
carries `autocomplete="one-time-code"` and an `inputmode`
matching its alphabet; a combined field that also accepts an
alphanumeric recovery code declares how the two alphabets
share one field instead of silently forcing a numeric keypad
on a recovery entry. Paste of the whole code is accepted as
pasted — spaces and grouping separators handled by one
declared rule — and a paste longer than the code is never
silently truncated into a different code. Persian and Arabic
digits are accepted and normalised by the declared rule, or
rejected inline with the reason, never silently stripped.
Segmented one-box-per-digit entry, if ever adopted, is one
named variant of this family with one accessible name, one
paste target, and arrow-key movement; it is never assembled
locally, and it never makes the code unreadable as a whole.

Expiry is stated, not discovered. Where Backend publishes a
lifetime — today the 30-second TOTP step with one step of
drift tolerance either side — the field states it in words
beside the entry, and any countdown shown is derived from
that published step, announced at most once, and never
presented as a promise the server has not made. A code
rejected because its step has passed is reported as expired
where Backend distinguishes it, with the next action — enter
the current code — and the field is cleared or kept by one
declared rule, never left holding a dead code that resubmits
on the next Enter. No lifetime, grace window, or resend
interval is invented in presentation; where Backend publishes
none, the field says nothing rather than implying one from a
placeholder. A resend or regenerate control exists only where
Backend publishes that action, states its cost before use,
and never silently invalidates a code already in the
operator's hand.

Attempts are stated before they bite. Where Backend
publishes an attempt budget and lockout — today five failures
in 15 minutes costing a 15-minute lockout, escalating on
repeat — the surface states the rule in words before the
first failure, counts failures honestly where Backend reports
them, and warns before the failure that triggers lockout.
The lockout state itself is a named state, not a generic
error: it states that attempts are locked, for how long
where Backend publishes the duration, and what remains
possible, and the code field is disabled with that reason
discoverable by keyboard, touch, and assistive technology,
never merely greyed. Error wording reveals exactly what
Backend has decided to reveal: a wrong code, an expired code,
and a locked address are three sentences where Backend
distinguishes them and one where it deliberately does not,
and presentation never splits a deliberately merged error
into a guessing oracle. Raw Backend text is never the
message; every code error is mapped copy under its field
through the shared field-error path, with focus landing
declared per surface.

The code is a secret in handling. It is never echoed into a
toast, log, error, or placeholder, never stored in page
memory, storage, or the URL beyond the entry itself, and is
cleared on success, on cancel, and on leaving the surface.
Masking follows one declared rule per variant — visible
digits while typing for a short-lived code the operator must
verify, masked where shoulder-surfing is the stated risk —
with any reveal carrying `aria-pressed`; the rule is the
same on every surface asking for the same factor. Enrolment
states the secret's classification before it is shown, masks
it by default with an explicit reveal, offers copy without
reveal, and states that whoever holds the secret can enrol;
recovery codes are shown once from the creating response,
with the save warning outside the copied payload, a labelled
copy or download action, and the remaining count stated
wherever the factor's state is stated — a count fetched and
never rendered is a defect. Geometry meets the 32px
fine-pointer and 44px touch floors, the field never scrolls
the page sideways at the acceptance widths 1440, 1024, 768,
and 375 or at 200% zoom, and state — empty, filled, expired,
locked, invalid — survives in forced-colors system colours
with words, not colour alone.

## 4. States on the code surface

The five states reach the code field honestly. Empty states
which emptiness it is — not yet asked, asked and waiting,
cleared after expiry, or locked out — each with its own copy,
never a placeholder doing that work alone. Loading of the
verification reserves the field's geometry, disables
resubmission honestly, and announces the outcome once; a
second Enter during verification never submits the same code
twice against the replay guard. Error keeps the distinction
Backend publishes — wrong, expired, locked, recovery code
already spent — and a spent recovery code is never reported
as merely wrong where Backend knows it was spent. Partial
outcomes — password accepted, code still required — are the
named second step they are, with focus and copy saying what
remains, never a fresh failure. State text comes from the
single copy system in section 7; a code field is never a
second wording for a state.

## 5. What this process forbids

- A section-local code field beside the shared family; the
  same factor asked with different maxlength, keypad, or
  autocomplete grammar per surface.
- A placeholder as the only label, length statement, or
  recovery-code announcement; a hint not wired to its field.
- A lifetime, countdown, attempt budget, or lockout duration
  invented in presentation, or first stated by the failure
  that triggers it.
- Silent truncation of a pasted code, silent stripping of
  digits or separators, or a dead code left armed for Enter.
- Raw Backend error text as the operator message, or a toast
  where the error belongs under the field.
- A code, secret, or recovery code echoed into a toast, log,
  error, or storage; a recovery count fetched and never
  rendered; the save warning woven into the copied payload.
- Splitting a deliberately merged Backend error into a
  guessing oracle, or merging errors Backend distinguishes.
- A lockout shown as a generic failure, or a disabled code
  field whose reason is discoverable only by hover.

## 6. Acceptance evidence

A code change is accepted on evidence, not on one happy
sign-in: every variant proving its visible wired label, hint,
length, lifetime, and attempt rule against the
Backend-published factor; the same factor on two surfaces
proving one grammar from one declaration; a code entered
across a step boundary proving the expired sentence and the
declared clear-or-keep rule; paste of the whole code, a
grouped code, and an over-length paste proving no silent
truncation; Persian and Arabic digits proving acceptance or
a reasoned inline rejection; repeated failures proving the
budget stated before entry, the warning before lockout, and
the named lockout state with its duration; a spent recovery
code proving its own sentence where Backend distinguishes
it; keyboard-only entry at the 32px/44px floors with declared
focus landing on the second step and on error; the secret
proving mask, reveal state, copy without reveal, and absence
from every toast and error; FA/RTL proving label, hint, and
code unreordered; both themes, every accent preset, and
forced-colors with every state readable in words; and the
acceptance widths and 200% zoom with no page sideways
scroll. Green CI alone is not acceptance, and no tally moves
without merged evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Labels, hints, expiry and attempt sentences, and validation
  text are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A code field inside that drawer or a
  confirmation dialog keeps this contract at that width, with
  its label, hint, and error intact; until the drawer lands,
  the page drill-in is recorded debt, and this document claims
  no drawer exists. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A destructive
  confirmation guarded by a code whose danger action takes
  initial focus, or a verification state nobody can announce,
  inherits both wounds and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk code surface and no presentation-side
  reordering is introduced. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no code is aged,
  expired, or forgiven from presentation judgement — expiry
  wording states only the lifetime Backend publishes.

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
one number score. A code change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one code family with named variants,
C3 visible wired label and hint, placeholder as example only,
C4 lifetime and expiry stated before entry,
C5 attempt budget and lockout stated before failure,
C6 inline errors naming wrong, expired, and locked apart,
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
the only pass; the one-family, label-and-hint, expiry,
attempt, and error checks are partial because no code
component ships and the four fields today are local dialects —
maxlength 6 on enrolment against 16 elsewhere,
`autocomplete="one-time-code"` on sign-in alone, a numeric
keypad on two fields and none on the disable field, the
sign-in name carried only by a placeholder, the 30-second
step and drift tolerance published in Backend and stated on
no surface, the five-failure lockout first spoken by the
lockout message itself as raw Backend text, the recovery
count fetched into a dataset no surface renders, and
`setFieldError` correct but called zero times so no code
error lands under its field — while real strengths exist
locally: sign-in autocomplete and numeric keypad, focus
moving to the code when the server asks for it, code and
password cleared on success and on dialog close, and Backend
truth for step, skew, replay guard, and lockout already
published for presentation to state, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| OTP1 | Manager verdict adopting this OTP input process | Manager, UI/UX |
| OTP2 | One code family: authenticator, recovery, combined | Frontend #1, QA |
| OTP3 | Published length, lifetime, attempts, lockout per factor | Backend, Frontend #1 |
| OTP4 | Visible wired label and hint; one-time-code autocomplete | Frontend #1, UI/UX |
| OTP5 | Expiry stated in words; expired sentence and clear rule | Frontend #1, Backend |
| OTP6 | Attempt budget and lockout stated before failure | Frontend #2, Backend |
| OTP7 | Inline wrong/expired/locked errors, no raw Backend text | Frontend #2, UI/UX |
| OTP8 | Secret mask, recovery count rendered, warning outside payload | Frontend #2, QA |
| OTP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| OTP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next sign-in, enrolment, disable,
re-authentication, or code surface change so expiry, attempt,
and error semantics apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
