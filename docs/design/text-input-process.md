# Text input process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (text-field anatomy, label and
hint presentation, validation text, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
text the operator types — a name, a host or address, a search
query, a bundle or token paste, a secret, a note, or another
Backend-published string — is labelled, hinted, constrained,
validated, normalised, and reported, in FA/RTL and EN/LTR, both
themes, forced-colors, narrow width, and zoom. It changes no
field meaning or endpoint, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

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
| Text anatomy, labels, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Text component, validation pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Field meaning, format, length, normalisation | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
the string means, whether it is required, its format and length
limits, what normalisation applies — trimming, case, digit or
character folding — whether empty is allowed and what empty
sends, and whether the value is secret. UI/UX states how that
truth is presented. Presentation never invents a format, a
length, or a required rule, never silently rewrites what was
typed, and never uses a placeholder as the only statement of
any of it. A design token is never a credential token; server
and credential-token matters stay with DevOps.

## 2. Text surfaces on merged `dev` today

No text component ships. One shared class, `.quantum-input`
(`tokens.css:346-364`), gives height, surface, border, radius,
placeholder colour, and a focus ring, and it is consumed 159
times in `index.html` alone — but it is a skin, not a field:
it declares no label, hint, error, counter, clear, or reveal
anatomy, so every surface assembles those locally or omits
them. The fields themselves are local dialects: across the six
markup and script files read there are 115 `<input>` with no
`type` at all, 10 `type="text"`, 8 `type="search"`, 17
`type="password"`, and 27 `<textarea>`, each declaring its own
label, placeholder, and constraint grammar, and many declaring
none. A field with no `type` is a text field by browser
default, so its kind — name, host, secret, code — exists only
in the surrounding prose.

Labels are real but uneven. There are 275 `<label>` elements
and 199 carry `for=`, so most static fields are named
programmatically — the `.fg` label-over-field group repeats
117 times in `index.html` (`index.html:1953-1957`,
`2224-2234`) — but injected fields fall back to `aria-label`
alone (`meshtabs.js:2125`, `2438`, `2470`), search fields are
named only by placeholder plus `aria-label` with no visible
label (`index.html:1693`, `2086`, `2575`; `meshtabs.js:2037`),
and the login fields are placeholder-only in the visible UI
(`index.html:1474`, `1481`). There are 146 `placeholder=`
attributes carrying three different jobs — an example value
(`placeholder="203.0.113.10"`, `index.html:1953`), a format
statement (`placeholder="hsh1_…"`, `index.html:1957`), and the
field's only visible name — and a placeholder vanishes on
entry, so whichever job it holds is lost exactly when the
operator is typing. Hints exist as `.ent-help` and `.qs-hint`
prose beside groups, but `aria-describedby` appears only six
times in the six files, so almost no hint is wired to its
field for assistive technology.

Constraints are spoken late or never. `maxlength` appears 24
times with values from 6 to 128 (`index.html:1474`, `2278`,
`3656`; `meshtabs.js:2125`), silently refusing further typing
or truncating a paste at the limit with no counter and no
statement of the limit beside the field; `pattern=` appears
once in the six files, so format rules — what a tunnel key, a
host, a bundle prefix may contain — live in submit-time code
and server rejection, not in the field. Native validation is
unused: `checkValidity` and `reportValidity` appear nowhere,
and the shared helper `setFieldError` (`app.js:122-131`), which
correctly sets `aria-invalid`, wires `aria-describedby`, and
inserts an error span, still has zero call sites, so a
rejected string arrives as a toast or raw Backend text, not
under the field. The invalid style exists
(`enterprise.css:2717`) but nothing reaches it.

Normalisation is silent and local. `.trim()` is applied 162
times across the script files and case folding 41 times, each
at its own call site, so whether leading spaces, letter case,
or Persian and Arabic characters survive is a per-surface
accident the operator cannot predict; a pasted bundle with a
trailing newline is accepted on one surface and rejected on
another with the same generic message. Direction is handled
by local marking: `dir="ltr"` appears 132 times and the mono
utility 40 times in `index.html`, strongest on host, bundle,
and token fields (`index.html:2045`, `2068`, `2277`), but a
name field that accepts Persian text and a key field that must
stay Latin are distinguished only by which attributes the
author remembered. `spellcheck` and `autocapitalize` are set
on some technical fields (`index.html:1693`, `2045`) and absent
on their neighbours, so a browser may autocapitalise or
underline a hostname on one surface and not the next.
`autocomplete` is declared 73 times, correctly on login
(`index.html:1474-1487`), but `enterkeyhint` appears nowhere,
so the touch keyboard's action key never names what Enter
does. Readonly secret and bundle outputs reuse the same input
skin (`index.html:3360-3361`, `3624-3669`), so a value the
operator may only copy looks identical to one they must type.
`forced-colors` appears nowhere in the ten panel files read,
so every text treatment is unproven in that mode.

## 3. The text input contract

One text family with named variants — short text, search,
technical string (host, address, key, identifier), secret,
code, and long text — built once and consumed by every
section. A text field declares its kind, label, hint,
constraints, empty meaning, and normalisation; it does not
write its own label grammar, trim rule, or error sentence.
The variant is a presentation contract over one
Backend-published string: the same name field labelled three
ways on three surfaces is a defect, not a variant. Every field
declares an explicit `type`; a field whose kind exists only in
prose is unfinished.

The label is visible, persistent, and wired. Every field has
a visible label associated by `for=`/`id` or wrapping, in the
single copy system, stating what the string is; `aria-label`
alone is reserved for the search variant, whose visible
placeholder and accessible name state the same scope in the
same words. The placeholder holds exactly one job — an
example value — never the label, never the format rule, never
the constraint; anything the operator must still know while
typing lives in the label or the hint. The hint states format,
length, and consequence before typing and is wired with
`aria-describedby`; required and optional are stated in words
in the label, never by asterisk or colour alone, and an
optional field says what empty sends.

Constraints are stated before they bite. Where Backend
publishes a length limit, the field states it in the hint,
carries the same value in `maxlength`, and shows a counter as
the limit approaches; a paste that would exceed the limit is
never silently truncated — the field either refuses it with
an inline message naming the limit or accepts and marks the
excess, and what is submitted is what is displayed. Where
Backend publishes a format, the field states it in words with
an example, and validation names the rule that failed, not
merely that the value is invalid. No length, format, or
character rule is invented in presentation; where none is
published, the field says nothing rather than implying one
from an example.

Normalisation is declared, uniform, and visible. Trimming,
case handling, and digit or character folding follow the
Backend-published rule for that string, applied by the shared
family, not re-decided per call site; where normalisation
changes what was typed, the field shows the normalised value
before submission, so the submitted string is the displayed
string. Persian and Arabic text in a name field is accepted
and stored as typed; a technical string that must stay Latin
says so in its hint and rejects other scripts inline with the
reason, never by silent stripping. Empty is a meaning: unset,
keep current, or a named default, stated beside the field —
the saved-token placeholder pattern (`index.html:2234`) is the
model — and a cleared field never silently sends a fallback.

Validation speaks in the field. A missing required value, a
format failure, or an over-length value produces an inline
error under the field through the shared field-error path,
wired with `aria-describedby` beside the hint, carried by
words and `aria-invalid`, not colour alone; the error names
the rule and the correction. Server rejection maps to the
same inline error from the single copy system; raw Backend
text is never the message, and a toast never substitutes for
the field error. Focus moves to the first invalid field on
submit; the typed value is preserved for correction, never
cleared by the error. Validation timing is declared per
variant — on submit, on blur, or live after first error — and
a field never marks itself invalid while the operator is
still composing a first entry.

Entry is complete by keyboard, touch, and paste. The search
variant declares its scope, offers a labelled clear control
meeting the 32px fine-pointer and 44px touch floors, and
announces result counts without stealing focus. The secret
variant masks by default with a reveal toggle carrying
`aria-pressed`, never echoes the value into a toast, log, or
error, and states whether empty keeps the saved secret. The
code variant declares its length and alphabet, accepts paste
of the whole code, and uses `autocomplete="one-time-code"`
where the code is one. Technical strings are `dir="ltr"` with
mono presentation, `spellcheck="false"`, and
`autocapitalize="off"` as one declared bundle, not three
remembered attributes; name and note fields follow the UI
direction and accept both scripts. `autocomplete` and
`enterkeyhint` name the field's purpose and Enter's action;
Enter submits only where the form declares it, and Escape
never discards typed text without the unsaved-change guard.
Readonly outputs are a named variant distinct from entry:
labelled as output, selectable, with copy as the declared
action, never dressed as a field awaiting input.

Geometry and direction are declared, not local. One token
treatment for field, label, hint, counter, clear, reveal, and
error in both themes and every accent preset; the label, hint,
and error wrap or stack without hiding the constraint at
narrow width; long values scroll inside the field without
moving the page. The surface never scrolls the page sideways
at the acceptance widths 1440, 1024, 768, and 375 or at 200%
zoom, and state survives in forced-colors system colours with
words, not colour alone: empty, filled, invalid, readonly,
and disabled are each readable with colour removed, and the
focus indicator is never the only difference between states.

## 4. States on the text surface

The five states reach the text field honestly. Empty states
which emptiness it is — not yet typed, deliberately unset,
keep the saved value, or waiting on a sibling choice — each
with its own copy, never a placeholder doing that work alone.
Loading of the surrounding form reserves the field's final
geometry with no invented value. Error keeps the typed value
intact and names the failed rule; a stale value behind the
field — a current setting refreshed under the operator — is
labelled with its Backend timestamp rather than dressed as
current, and a refresh never overwrites text being edited.
Partial outcomes — a form where some strings applied and
others were rejected — are labelled partial per field, never
collapsed into a clean success or a single generic failure.
State text comes from the single copy system in section 7; a
text field is never a second wording for a state.

## 5. What this process forbids

- A section-local text field beside the shared family; a field
  with no explicit `type` whose kind lives only in prose.
- A placeholder as the only label, format statement, or
  constraint; a hint not wired to its field.
- A length or format rule invented in presentation, enforced
  only by silent truncation, or first stated by a rejection.
- Silent trimming, case folding, or character stripping that
  sends a string different from the one displayed.
- Raw Backend error text as the operator message, or a toast
  where the error belongs under the field.
- A secret echoed into a toast, log, error, or placeholder,
  or a readonly output dressed as an entry field.
- Autocapitalisation or spellcheck left to chance on a
  technical string; Persian text rejected from a name field.
- Required or optional carried by asterisk or colour alone,
  or empty silently sending a fallback value.

## 6. Acceptance evidence

A text change is accepted on evidence, not on one happy
string: every variant proving its visible wired label, hint,
constraints, and empty meaning against the Backend-published
string; the same field on two surfaces proving one label and
one normalisation rule from one declaration; boundary values —
empty, whitespace-only, exactly at the length limit, one
character beyond, a paste beyond the limit — proving the
inline error names the rule and the displayed string is the
submitted string; Persian and Arabic typing and paste proving
acceptance in name fields and a reasoned inline rejection in
technical fields; keyboard-only entry, clear, and reveal at
the 32px/44px floors with focus landing on the first invalid
field; a secret proving mask, reveal state, and absence from
every toast and error; FA/RTL proving label, hint, and value
unreordered in both scripts; both themes, every accent preset,
and forced-colors with every state readable in words; and the
acceptance widths and 200% zoom with no page sideways scroll.
Green CI alone is not acceptance, and no tally moves without
merged evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Labels, hints, placeholders, and validation sentences are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A text field inside that drawer keeps
  this contract at drawer width, with its label, hint, and error
  intact; until the drawer lands, the page drill-in is
  recorded debt, and this document claims no drawer exists. This
  is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A text form whose
  destructive confirmation focuses the danger action, or whose
  applying state nobody can announce, inherits both wounds and is
  not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk-edit text surface and no presentation-side
  reordering by a typed query is introduced. No stale threshold
  is invented; D3/D12/Q1 require Backend/QA evidence, so no
  value is aged, expired, or auto-corrected from presentation
  judgement.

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
one number score. A text change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one text family with named variants,
C3 visible wired label and hint, placeholder as example only,
C4 constraints and empty meaning stated before typing,
C5 inline validation naming the failed rule,
C6 declared normalisation, displayed string is submitted,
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
the only pass; the one-family, label-and-hint, constraint,
validation, and normalisation checks are partial because no
text component ships and the fields today are local dialects —
115 inputs with no `type`, placeholders carrying label, format,
and example jobs at once, hints wired by `aria-describedby`
only six times, `maxlength` silently truncating with no
counter, `pattern=` used once, `setFieldError` correct but
called zero times so rejection arrives as toast or raw Backend
text, and trimming and case folding re-decided at 162 and 41
call sites — while real strengths exist locally: 199 labels
wired by `for=`, the `.fg` label-over-field group, search
fields whose accessible name matches their placeholder scope,
technical fields already `dir="ltr"` and mono, correct
`autocomplete` on login, and the saved-token placeholder
stating an empty meaning, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TXI1 | Manager verdict adopting this text input process | Manager, UI/UX |
| TXI2 | One text family: short, search, technical, secret, code, long | Frontend #1, QA |
| TXI3 | Published format, length, required, empty meaning per string | Backend, Frontend #1 |
| TXI4 | Visible wired label and hint; placeholder as example only | Frontend #1, UI/UX |
| TXI5 | Inline rule errors through the shared field-error path | Frontend #1, UI/UX |
| TXI6 | Declared normalisation; no silent trim, fold, or truncation | Frontend #2, Backend |
| TXI7 | Search clear, secret reveal, code paste at 32px/44px floors | Frontend #2, QA |
| TXI8 | Label, hint, and error surviving narrow width and zoom | Frontend #2, QA |
| TXI9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TXI10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next name, host, search, bundle, secret,
or string surface change so label, constraint, and
normalisation semantics apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
