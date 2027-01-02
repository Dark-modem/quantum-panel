# Input control process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (input vocabulary, label and error
meaning, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
text, number, password, search, select, checkbox, radio, range, or
file control enters, changes, or leaves the panel. It changes no
control, implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[form and validation](form-validation-standard.md),
[accessibility](accessibility-standard.md),
[component inventory](component-inventory.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Input vocabulary, label/error meaning, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Control implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Field semantics, accepted values, validation rules | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend owns which values are true;
UI/UX owns how a control asks, shows, and refuses them. No owner
may invent a validation rule Backend has not stated, and no rule
may ship without a named control that enforces it visibly.

## 2. Input controls on merged `dev` today

Controls are everywhere and governed locally. Across the panel
files read on merged `dev`, 246 `<input` openings, 64 `<select`,
and 27 `<textarea` ship, but only three `<form` elements, so most
controls live outside any form contract: no shared submit, no
native validation path (`checkValidity` and `reportValidity`
appear nowhere), and Enter means whatever each handler decided.
Of the inputs with a literal type, number leads (41), then
checkbox (35), password (17), text (10), search (8), radio (7),
file (4), and range (2); 115 inputs declare no type at all and
fall back to text by accident of markup. Labelling is real but
uneven: 275 `<label` openings and 199 with `for=` stand against
161 `placeholder` attributes, so placeholder-as-label still ships
beside proper labels, while `aria-describedby` appears only six
times and `aria-invalid` five, meaning hint and error association
is the exception, not the grammar. The shared error helper exists
and is dead: `setFieldError` is defined once at `app.js:122`,
wiring `aria-invalid` and `aria-describedby` to a `.qs-error`
span (`enterprise.css:2718`), and has zero call sites, so field
errors still arrive as toast, inline text, or raw Backend wording
instead of under the field that caused them. Geometry has tokens
— `--ctl-h: 36px`, `--ctl-icon: 32px`, `--ctl-touch: 44px`
(`tokens.css:76-78`) — but adoption is partial, checkbox and range
rely on `accent-color` alone (one declaration per stylesheet),
only one select removes native appearance
(`enterprise.css:1703`), and the range control that ships
(`app.js:11895`) shows its value in a sibling span with no
announced value contract. Password reveal is three dialects: the
login toggle with `aria-pressed` and a swapped label
(`app.js:4437-4440`, the correct exemplar), and eye buttons that
flip type with a static "Toggle visibility" label
(`index.html:2819`, `3211`), so state is invisible to assistive
technology there. `inputmode` (56) and `autocomplete` (73) are
genuinely adopted, `required` appears 30 times with no shared
required marker, `pattern=` exactly once, and `forced-colors`
nowhere, so a checked box, a focus ring, and an invalid border
all depend on author colour surviving.

## 3. The input control contract

- **One control, one named kind.** Every field declares its kind —
  text, number, password, search, select, checkbox, radio, range,
  file, or textarea — with the matching `type`, `inputmode`, and
  `autocomplete` where the value has a known shape. A typeless
  input is a defect, not a default. The kind follows the value
  Backend accepts, never the styling that was nearest.
- **Label first, placeholder never.** Every control has a visible
  label associated by `for=`/`id` or wrapping, in FA and EN.
  Placeholder is an example format only, never the label, never
  the hint, and never the only place a unit or constraint lives.
  Required is stated in text and programmatically, not by colour
  or asterisk alone.
- **Hint and error are wired, not nearby.** Hint text and error
  text join the control through `aria-describedby`; an invalid
  control carries `aria-invalid`, the error sits under the field,
  and the first error receives focus or is named in a summary on
  submit. The shared helper is the only wiring path; a second
  local error grammar is forbidden.
- **Validation speaks the copy system.** Every refusal names the
  field, the rule, and the fix in FA and EN from the single copy
  system; raw Backend text never reaches the operator. Client
  rules mirror Backend rules exactly — a rule Backend has not
  stated is not enforced, and a stated rule is never silently
  relaxed in the client.
- **Keyboard is the whole contract.** Every control is reachable
  in logical order, operable without a pointer (arrows for radio
  and range, Space for checkbox, typing for select), shows the
  shared focus ring unclipped, and Enter submits or confirms only
  where the surface declares it. Escape cancels editing without
  destroying the previous value.
- **Geometry from tokens.** Control height, icon size, and touch
  target come from `--ctl-h`, `--ctl-icon`, and `--ctl-touch`;
  fine-pointer targets never drop below 32px and coarse targets
  meet 44px, checkbox and radio included through their label.
  Density never shrinks a target below the floor.
- **Disabled, readonly, and busy are three states.** Disabled
  means unavailable with a stated reason where the operator would
  look for it; readonly means selectable and copyable but not
  editable; busy means the value is being applied and is announced
  as such. None borrows another's styling, and a disabled control
  is never the only carrier of why an action cannot proceed.
- **Secrets stay secret.** Password and token fields mask by
  default, reveal is an explicit toggle with `aria-pressed` and a
  state-naming label, the revealed value is never echoed into
  toast, error, or audit text, and autocomplete follows the
  credential kind Backend declares.
- **Forced-colors keeps state visible.** Checked, selected,
  invalid, focus, and disabled states survive with system colours
  (`Highlight`, `ButtonText`, `GrayText`) and a non-colour cue;
  meaning never depends on `accent-color` or a tint surviving.
- **RTL and bidi are part of the value.** Labels read in the
  interface direction; identifiers, hosts, ports, and paths render
  LTR inside `<bdi dir="ltr">`; number fields keep Latin digits
  with the declared unit beside the field, never inside the value
  the operator must delete.

## 4. Proposal gate

Every input change is one record naming: the change class (add
control, change kind, relabel, revalidate, restyle, remove); the
field semantics and accepted values as Backend states them,
including unit, range, and secrecy; the surfaces and sections
affected; the call-site denominator counted on merged `dev`
before the change, script-built controls included; label, hint,
and error text in FA and EN under the single copy system; the
keyboard path and accessible name; disabled, readonly, and busy
behaviour; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned,
not queued. Repurposing an existing field to a new meaning is
forbidden. No validation rule, range, or unit is invented here;
an unstated rule stays unenforced and recorded as unproven with
its owner. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Validation and keyboard proof, every change

Proof is per surface, never per control value in isolation, in FA
and EN, light and dark.

- With no pointer at all, every control is reachable in logical
  order, its label, hint, required state, and current value are
  announced, and it can be filled, corrected, and submitted or
  cancelled by keyboard alone.
- Submitting an invalid value produces an error under the field,
  wired by `aria-describedby` with `aria-invalid`, naming the
  rule and the fix, with focus moved to the first error or a
  summary; no raw Backend text and no toast-only refusal.
- A valid value that Backend rejects returns mapped to the same
  field grammar, preserving everything the operator typed.
- Disabled, readonly, and busy are distinguishable without colour,
  and each announces its state and, for disabled, its reason.
- Touch targets meet the 44px coarse floor including checkbox and
  radio labels, and no control requires hover, precision tapping,
  or placeholder memory to complete.
- In forced-colors and at 200% zoom, checked, invalid, focus, and
  disabled states remain identifiable and no label or error is
  clipped away.

A surface that cannot be proven without a pointer is recorded as
unproven with its owner and next step, never rounded up to a pass.
Green CI alone is never input acceptance, and code reading alone
never passes a validation or keyboard item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals included.
2. **Verdict** — the senior manager decides; UI/UX states the
   label, error, and keyboard effect before the verdict, not
   after.
3. **Implement** — Frontend #1 wires the shared control treatment
   and the pilot surface in one pull request per task branch,
   titled with name and role; Frontend #2 adopts in its own
   sections. Semantics, validation wiring, and keyboard path
   change together, never the styling now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   invalid submit, Backend rejection, and forced-colors; the
   denominator never silently shrinks, and a removed control
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and meaning result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Labels, hints, and validation refusals are copy and follow the
  same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Controls inside that drawer keep this
  contract, and closing it never silently discards an edited
  value. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No input change
  waives either gate; a well-labelled field is not a fix for focus
  landing on the danger button or a busy state nobody hears.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no control state is defined from an
  invented age.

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

Unlike denominators are never added, averaged, or turned into one
input score. An input change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 kind, label, and hint honest, C3 validation wired under the
field, C4 keyboard reach, operation, and focus, C5 token geometry
and target floor, C6 disabled, readonly, and busy distinct,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | fail | partial | partial | partial | fail | fail |
| agents | pass | partial | fail | partial | partial | partial | fail | fail |
| topologies | pass | partial | fail | partial | partial | partial | fail | fail |
| tunnels | pass | partial | fail | partial | partial | partial | fail | fail |
| cores | pass | partial | fail | partial | partial | partial | fail | fail |
| benchmark | pass | partial | fail | partial | partial | partial | fail | fail |

Tally: **6 pass / 24 partial / 18 fail of 48**. Ownership is the
only pass; kind and label, keyboard, geometry, and state
distinction are partial because typeless inputs and
placeholder-as-label ship beside real labels and token geometry,
while validation wiring fails in every section — the shared
`setFieldError` helper has zero call sites — and both P0 gates
and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| INP1 | Manager verdict adopting this input control process | Manager, UI/UX |
| INP2 | Declare kind, `inputmode`, and `autocomplete` on every control; no typeless inputs | Frontend #1, Backend |
| INP3 | Visible associated label everywhere; placeholder demoted to example only | Frontend #2, UI/UX |
| INP4 | Wire `setFieldError` as the only error grammar; retire toast-only refusals | Frontend #1, UI/UX |
| INP5 | Validation copy in FA and EN under the single copy system; no raw Backend text | UI/UX, Frontend #2 |
| INP6 | Keyboard operation and Enter/Escape contract per surface | Frontend #1, QA |
| INP7 | Token geometry and 32px/44px target floor, checkbox and radio included | Frontend #2, QA |
| INP8 | Disabled, readonly, and busy as three announced states | Frontend #1, Backend |
| INP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| INP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next control, validation rule, or form change
so label, error wiring, and keyboard parity apply from the start.
It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
