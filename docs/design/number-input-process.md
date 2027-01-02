# Number input process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (number-field anatomy, bounds
and unit presentation, validation text, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a numeric value the operator types — a port, a weight, a TTL,
a check interval, an expiry in days, a bandwidth or quota, a
pool size, or another Backend-published quantity — declares its
bounds, step, and unit, accepts typed and stepped entry in
FA/RTL and EN/LTR, validates, and reports its consequence, in
both themes, forced-colors, narrow width, and zoom. It changes
no bound or endpoint, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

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
| Number anatomy, labels, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Number component, validation pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Quantity, bounds, step, unit, default meaning | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
the number means, its minimum and maximum, its step or
granularity, its unit, what an empty value means — unset, no
limit, or a named default — and what applying it does. UI/UX
states how that truth is presented. Presentation never invents
a bound, silently clamps or defaults a typed value, or changes
the unit between the label and the stored quantity. A design
token is never a credential token; server and credential-token
matters stay with DevOps.

## 2. Number surfaces on merged `dev` today

No number component ships. Fifty-eight `type="number"` fields
are scattered across six panel files — 27 in `index.html`, 12
in `app.js`, 7 in `topology.js`, 5 in `wizard.js`, 4 in
`mesh.js`, and 3 in `meshtabs.js` — each declaring its own
bounds, step, and unit grammar, and some declaring none.

Bounds are real but unevenly spoken. The strongest fields carry
the full contract in markup: a port with `min="1" max="65535"`
and `inputmode="numeric"` (`index.html:2060`), a health-check
interval with `min="500" max="10000" step="100"` and its unit
in the label "Check every (ms)" (`index.html:2247`), a TTL with
`min="60" max="3600"` under "TTL (seconds)"
(`index.html:2225`), and decimal fields with `step="0.1"` or
`step="any"` and `inputmode="decimal"` (`index.html:3577`,
`3586`). Beside them, setup ports and a pool size carry no
bounds at all, only a placeholder example — `placeholder="22"`,
`placeholder="55400"`, `placeholder="25"` (`index.html:2382-2385`)
— so the first statement of the allowed range is a server
rejection. Only 14 of the 58 fields declare a `step`, so the
stepper granularity everywhere else is the browser's silent
default of 1, including on fields whose meaningful step is
larger. One field's label states a rule its attributes cannot:
"Minutes (0, or 5–1440)" over `min="0" max="1440"`
(`index.html:3352`), a discontinuous range no attribute
expresses and no hint explains.

The unit lives in four places. It is inside the label —
"(seconds)", "(ms)", "Minimum seconds between alerts per link"
(`index.html:3333`) — beside the field as a hint span, `MB/s`
after the bandwidth input (`index.html:2654`), inside the
placeholder, "Hours (e.g. 4)" (`index.html:2873`), or nowhere,
leaving the operator to guess whether a weight of 100, a
priority of 1000 (`app.js:11112-11113`), or a tunnel weight
(`meshtabs.js:1862`) is a percent, a share, or a raw count.
The same quantity is re-declared per surface: the check
interval, fall and rise counts, and DNS TTL exist once in
`index.html` and again as template literals in `app.js`
(`app.js:11937-11971`), so a bound changed in one place
silently disagrees with the other.

Empty and invalid values are resolved silently in code, not
spoken in the field. Parsing helpers turn an unparseable value
into `0` or a caller-supplied default (`app.js:6718`, `6807`),
a port falls back to `7000` (`app.js:4312`), a reset day to
`1` (`app.js:8776`): the operator who clears a field or types
past a bound is never told what will actually be sent. The one
live-clamp in the panel, the agent expiry held to the
Backend's 1–365 window as it is typed (`meshtabs.js:2559`),
proves the honest pattern exists — and that it exists once.
Native validation is unused: `checkValidity` and
`reportValidity` appear nowhere in the panel files, so the
`min` and `max` attributes drive only the stepper, never a
message, and `setFieldError` still has zero call sites, so a
rejected number arrives as a toast or raw Backend text, not
under the field.

Direction is the one consistent strength: in RTL the number
field is forced `direction: ltr` with left-aligned text
(`index.html:1048-1055`), and injected fields carry `dir="ltr"`
explicitly (`meshtabs.js:1159`, `2475`), so digits never
reorder inside FA text. But the stepper itself is the raw
browser control — no stylesheet rule styles the spin buttons —
so its size, contrast, and forced-colors behaviour are
whatever the browser ships, below any declared target floor.
`forced-colors` appears nowhere in the ten panel files read,
so every number treatment is unproven in that mode. No field
states what applying its value does — that a pool change
restarts a service, that an expiry counts from creation —
beside the number itself, and no field restates the resulting
value in words, an expiry date from a day count, before the
operator commits.

## 3. The number input contract

One number family with named variants — integer count, port,
duration, decimal quantity, and weight or share — built once
and consumed by every section. A number field declares its
quantity, bounds, step, unit, and empty meaning; it does not
write its own clamp, fallback, or error sentence. The variant
is a presentation contract over one Backend-published
quantity: the same check interval declared twice with two
bounds is a defect, not a variant.

Bounds and unit are stated before typing, in words. The label
names the quantity; the unit sits in one declared place —
inside the label or as a suffix element wired to the field —
never only in a placeholder, which vanishes on entry and is
not a label. Where Backend publishes a minimum and maximum,
the field states the range in its hint and carries the same
values in `min` and `max`; where no bound is published, the
field says so rather than implying one from an example value.
A discontinuous or conditional range — zero, or 5 to 1440 — is
stated as the rule it is, with each branch named, and validated
as stated. The step is declared wherever stepping is offered:
a field whose meaningful increment is 100 steps by 100, and a
decimal field declares its precision; `step="any"` is a
published Backend decision, not a shortcut.

Empty is a meaning, not an accident. Each field declares what
empty sends: unset, no limit, or a named default, and the
placeholder states that meaning — "no limit" (`app.js:11900`)
is the model — never a bare example that reads as a value. A
cleared field is never silently replaced by `0`, a fallback
port, or a reset day in parsing code; where a default truly
applies, the field shows it as the value or states it beside
the field before submission, so what is sent is what was seen.
Zero is a value with its own meaning — disabled, unlimited,
measured none — and is never the rendering of missing.

Validation speaks in the field. An out-of-range, off-step, or
unparseable value produces an inline error under the field
through the shared field-error path, wired with
`aria-describedby` beside the hint that states the range, and
the error names the bound that was crossed and the value that
would satisfy it. Live-clamping while typing, as the expiry
field does, is allowed only where it is announced and never
rewrites a value the operator is still composing without
saying so; the submitted value is never different from the
displayed value. Server rejection of a number maps to the same
inline error from the single copy system; raw Backend text is
never the message. Focus moves to the first invalid field on
submit, and the invalid state is carried by words and
`aria-invalid`, not colour alone.

Entry is complete by keyboard, touch, and paste. Typing,
stepping, and pasting reach the same value; `inputmode` is
`numeric` for integers and `decimal` for decimals so the
touch keyboard matches the quantity; Persian and Arabic
digits typed or pasted are accepted and normalised to the
stored value with the field showing the normalised form, never
rejected as unparseable. The stepper meets the 32px
fine-pointer and 44px touch floors or is replaced by declared
step controls that do; scrolling over a focused field never
changes its value silently. The field stays `dir="ltr"` inside
FA text with the unit bidi-isolated, so a value and its unit
read in the same order in both languages.

Consequence is restated before commitment. Where a number
derives a second fact — an expiry date from a day count, a
share from a weight, a next run from an interval — the field
restates the derived fact in words as the value changes, so
the operator commits to the outcome, not the arithmetic.
Where applying the value restarts a service, drops
connections, or takes effect only after a restart, that is
stated beside the field, not discovered afterwards. A weight
or share states its denominator — of what total, beside which
siblings — so 100 is never mistaken for a percent it is not.

Geometry and direction are declared, not local. One token
treatment for field, unit suffix, hint, range statement, and
error in both themes and every accent preset; tabular figures
so values align and do not jitter while stepping; the field,
unit, and range wrap or stack without hiding the unit or the
error at narrow width. The surface never scrolls the page
sideways at the acceptance widths 1440, 1024, 768, and 375 or
at 200% zoom, and state survives in forced-colors system
colours with words, not colour alone: in range, out of range,
empty-with-meaning, and disabled are each readable with colour
removed.

## 4. States on the number surface

The five states reach the number field honestly. Empty states
which emptiness it is — not yet set, deliberately no limit, or
waiting on a sibling choice — each with its own copy and next
action, never a silent zero. Loading of the surrounding form
reserves the field's final geometry with no invented value.
Error keeps the typed value intact for correction and names
the crossed bound; a stale value behind the field — a bound
or current setting refreshed under the operator — is labelled
with its Backend timestamp rather than dressed as current, and
a refresh never overwrites a value being edited. Partial
outcomes — a form where some numbers applied and others were
rejected — are labelled partial per field, never collapsed
into a clean success or a single generic failure. State text
comes from the single copy system in section 7; a number field
is never a second wording for a state.

## 5. What this process forbids

- A section-local number field beside the shared family; the
  same quantity declared with two bounds on two surfaces.
- A bound, step, or unit invented in presentation, or stated
  only in a placeholder, a comment, or a server rejection.
- Silent clamping, silent defaulting, or a parsing fallback
  that sends a value different from the one displayed.
- Empty rendered as zero, or zero used for missing, unset, or
  no-limit without the meaning stated in words.
- A raw browser stepper below the 32px/44px floors, or scroll
  over a focused field changing its value without announcement.
- Persian or Arabic digits rejected, or a pasted value
  silently truncated to a different number.
- Raw Backend error text as the operator message, or a toast
  where the error belongs under the field.
- A weight or share with no stated denominator, or a derived
  outcome — expiry date, next run — never restated in words.

## 6. Acceptance evidence

A number change is accepted on evidence, not on one happy
value: every variant proving its stated bounds, step, unit,
and empty meaning against the Backend-published quantity; the
same quantity on two surfaces proving one bound from one
declaration; boundary values — minimum, maximum, one step
beyond each, empty, zero — proving the inline error names the
crossed bound and the displayed value is the submitted value;
a discontinuous range proving each branch; Persian-digit
typing and paste proving normalisation; keyboard-only entry
and stepping at the 32px/44px floors with scroll never
mutating the field; a derived outcome restated as the value
changes; FA/RTL proving value and unit unreordered; both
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
  Range statements, empty meanings, and bound errors are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A number field inside that drawer keeps
  this contract at drawer width, with its unit and range
  statement intact; until the drawer lands, the page drill-in is
  recorded debt, and this document claims no drawer exists. This
  is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A number form whose
  destructive confirmation focuses the danger action, or whose
  applying state nobody can announce, inherits both wounds and is
  not accepted while they stand.
- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting),
  and D7 (link weight edit is wizard-only) stand, so no
  bulk-edit number surface, no presentation-side reordering by
  a typed value, and no second weight editor outside the wizard
  is introduced. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no value is aged, expired, or
  auto-corrected from presentation judgement.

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
one number score. A number change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one number family with named variants,
C3 bounds, step, and unit stated before typing,
C4 empty and zero meanings declared, no silent fallback,
C5 inline validation naming the crossed bound,
C6 consequence and derived outcome restated,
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
the only pass; the one-family, bounds-and-unit, empty-meaning,
validation, and consequence checks are partial because no
number component ships and the 58 fields today are local
dialects — ports and pool sizes with placeholder examples and
no bounds, a discontinuous minutes rule no attribute
expresses, units split across label, hint span, placeholder,
and nowhere, the same interval and TTL re-declared in markup
and template literals, parsing fallbacks that silently send
`0`, `7000`, or `1` for a cleared field, native validation
unused so bounds drive only the stepper, and a raw browser
stepper below any declared floor — while real strengths exist
locally: full bound-and-unit markup on the strongest fields,
the expiry live-clamp to the Backend's 1–365 window, the
"no limit" placeholder stating an empty meaning, and
consistent `dir="ltr"` digit order inside FA text, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| NIN1 | Manager verdict adopting this number input process | Manager, UI/UX |
| NIN2 | One number family: count, port, duration, decimal, weight | Frontend #1, QA |
| NIN3 | Published bounds, step, unit, empty meaning per quantity | Backend, Frontend #1 |
| NIN4 | One declaration per quantity across every surface | Frontend #1, Backend |
| NIN5 | Inline bound errors; no silent clamp or parsing fallback | Frontend #1, UI/UX |
| NIN6 | Persian-digit entry, inputmode, 32px/44px stepper floors | Frontend #2, QA |
| NIN7 | Derived outcome and apply consequence restated in words | Frontend #2, UI/UX |
| NIN8 | Unit and range statement surviving narrow width and zoom | Frontend #2, QA |
| NIN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| NIN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next port, weight, interval, expiry, or
quantity surface change so bounds, unit, and empty-meaning
semantics apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains
last, after a recount.
