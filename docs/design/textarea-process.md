# Textarea process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (multiline-field anatomy, paste
and secret presentation, validation text, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs how a multiline value the operator types or
pastes — a bundle or join code, a PEM certificate or private
key, an allowlist of IPs, an expert JSON fragment, a list of
sources — and a multiline value the panel shows for copying —
an enrollment token, an install command, a generated bundle —
declare their format, accept paste, validate, protect secret
material, and report their consequence, in FA/RTL and EN/LTR,
both themes, forced-colors, narrow width, and zoom. It changes
no format or endpoint, implements nothing, waives no gate, and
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
| Textarea anatomy, labels, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Textarea component, paste pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Format, limit, secret classification, parse rule | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
the text means, its accepted format and prefixes, its size or
line limit, how lines are parsed, whether the payload is
public, operational, secret, or shown-once secret, and what
applying it does. UI/UX states how that truth is presented.
Presentation never invents a format, silently trims, splits,
or truncates a pasted value into a different one, or decides a
secret is safe to display. A design token is never a
credential token; server and credential-token matters stay
with DevOps.

## 2. Textarea surfaces on merged `dev` today

No textarea component ships. Twenty-seven `<textarea>`
elements are scattered across five panel files — 13 in
`index.html`, 11 in `app.js`, 2 in `topology.js`, and 1 in
`mesh.js` — each declaring its own rows, resize, direction,
and labelling grammar, and most declaring none. The shared
`.quantum-input` class they borrow is a single-line control:
it sets `height:var(--ctl-h)` with horizontal padding only
(`tokens.css:346-356`), so a multiline field's real geometry
comes from whichever local class happens to override it —
`.xr-json` at `min-height:120px`, `.xr-bundle` at `74px`
(`enterprise.css:1113-1115`), `.sw-bundle` at `64px`
(`enterprise.css:889`), `.topo-wiz-bundle` at `132px`
(`enterprise.css:1445-1453`), `.ag-token-out` with resize
removed (`enterprise.css:1554`) — or from the `rows`
attribute alone.

Editable and readonly are two unlabelled dialects of one
silhouette. Editable fields take a bundle (`index.html:2277`,
`4032`), an IP allowlist (`index.html:3389`), a PEM pair
(`index.html:3422-3423`), source lists (`app.js:6657`,
`6791`), and expert JSON (`app.js:7387`). Readonly fields
show an enrollment token and its install command
(`index.html:3624`, `3627`), an add-agent code, script, and
enroll command (`index.html:3662-3669`), SSH commands
(`index.html:2400`, `2403`), and generated bundles
(`app.js:2029`, `6550`, `7139`; `topology.js:2165`). Nothing
in the field itself says which kind it is: the operator
learns by typing. Labelling is uneven in the same way — the
enrollment fields carry a real `<label for>` and a labelled
Copy button (`index.html:3623-3628`), the strongest pattern
in the panel, while the SSH command fields and the generated
bundle fields carry no label at all, and one readonly bundle
selects itself on click (`app.js:2029`) while its neighbours
do not.

Paste is the primary entry path and has no contract. No
`paste` handler, `clipboardData` read, character count, or
line count exists in the panel files, and no textarea carries
`maxlength`, although single-line inputs around them do
(`index.html:2278`, `3656`). What happens to pasted text is
decided silently at submit: the allowlist is split on any
whitespace or comma (`app.js:5621`), the source list on
newlines only (`app.js:6719`), the join code and the private
key are trimmed (`app.js:11387`, `8153`) — so the same paste
with trailing spaces or comma separators is three different
values on three surfaces, and none of them says so beside the
field. The one honest format statement, "one per line, empty
= any" on the allowlist label (`index.html:3389`), is the
exception that proves the pattern exists once. Expert JSON
validation stops at "is a JSON object" with no line, column,
or key path (`app.js:7386-7387` and its validator), and a
rejected bundle or key arrives as a toast or raw Backend
text, because `setFieldError` still has zero call sites and
no textarea is wired with `aria-describedby` to a hint or an
error.

Secret material rides the weakest grammar. The TLS private
key is an ordinary editable textarea beside the certificate,
distinguished only by its label (`index.html:3423`): no mask,
no reveal toggle, no statement of how it is stored, and
`autocomplete="off"` plus `spellcheck="false"` as its whole
protection. The enrollment token is better — a shown-once
warning in words and a labelled copy action
(`index.html:3622-3625`) — but it renders in clear text with
no mask, so the warning and the exposure arrive together.
Direction is a partial strength: mono payloads are forced
`direction:ltr` with bidi isolation in RTL
(`index.html:1116`), and the topology bundle fields declare
`dir="ltr"`, `spellcheck="false"`, `autocapitalize="off"`,
and `autocomplete="off"` together (`topology.js:1931`,
`2165`), the complete attribute set — while the bundle,
allowlist, and join-code fields in `index.html` declare none
of them, so a phone keyboard may capitalise or correct a
pasted code. Resize is local: `resize:none` on the bundle and
token fields (`index.html:1326`, `1427`), `resize:vertical`
on the bundle and source classes (`enterprise.css:889`,
`1000`), and the browser default elsewhere, with no rule for
whether a long PEM scrolls inside the field or grows it.
`forced-colors` appears nowhere in the ten panel files read,
so every textarea treatment is unproven in that mode.

## 3. The textarea contract

One textarea family with named variants — editable text,
editable payload, line list, readonly output, and shown-once
secret output — built once and consumed by every section. A
textarea declares its format, limit, parse rule, and payload
classification; it does not write its own trim, split, or
error sentence. Editable and readonly are named variants with
different chrome, never one silhouette the operator must
probe by typing: readonly output carries its copy action and
says it is output; editable input carries its format hint
and says what applying it does.

Format and limit are stated before paste, in words. The label
names the value; the hint beside the field states the
accepted format and prefixes, the line grammar — one per
line, comma-separated, whole-document — what empty means,
and the Backend-published size or line limit, or states that
no limit is published rather than implying one. A placeholder
shows the shape of an example, never the only statement of
the format, and never a value that reads as already entered.
Where the same payload is accepted on two surfaces, both
state the same format from one declaration; a bundle accepted
as `hsh1_`, `bh1_`, or `gh1_` in one place and unnamed in
another is a defect, not a variant.

Paste is honoured exactly and reported honestly. Pasting is
never intercepted to rewrite the value silently: trimming,
separator splitting, prefix stripping, and line-ending
normalisation happen only as the declared parse rule states,
and where normalisation changes what was pasted, the field
says what will be sent — how many entries, of what kind —
before submission, so what is sent is what was seen. A paste
that exceeds a published limit is refused in words naming
the limit, never truncated to fit. Character or line count
is shown where a limit exists and announced without
streaming every keystroke. The complete attribute set for
payload fields — `spellcheck="false"`,
`autocapitalize="off"`, `autocomplete="off"`, `dir="ltr"` for
machine text — is part of the variant, not a per-surface
choice, so no keyboard corrects a code.

Validation speaks in the field and points at the line. A
malformed entry in a line list names the offending line by
number and content class; invalid JSON names line, column,
and nearest key path; a wrong prefix names the accepted
prefixes. The error sits under the field through the shared
field-error path, wired with `aria-describedby` beside the
format hint, carried by words and `aria-invalid`, not colour
alone, and the typed or pasted value stays intact for
correction. Server rejection maps to the same inline error
from the single copy system; raw Backend text is never the
message, and a toast is never where a field error belongs.
Focus moves to the field on submit, and where the error names
a line, the caret or selection can reach that line by
keyboard.

Secret payloads get the strictest presentation. Backend
classifies every multiline payload — public, operational,
secret, shown-once secret — and an unclassified payload is
treated as shown-once secret until classified. A secret
input such as a private key is labelled secret before entry,
states how it is stored and whether it can be viewed again,
and is never echoed back in clear text after saving; a
secret output is masked by default with an explicit reveal
toggle carrying `aria-pressed`, re-masks on navigation,
dialog close, and expiry, and can be copied without reveal.
Shown-once means rendered from the creating response, never
re-fetched on return, with the warning outside the payload
so copying never carries the warning or leaves it behind.
No secret payload appears in a toast, a log line, a
`window.prompt`, or an error message, and a failed copy
never displays the payload as its own fallback.

Geometry and direction are declared, not local. One token
treatment for field, hint, count, error, and copy action in
both themes and every accent preset; a declared initial
height per variant with a named grow-or-scroll rule, so a
long PEM neither traps the page scroll nor pushes the submit
action out of reach; resize is vertical-only where offered
and never required to read the value. Machine text stays
`dir="ltr"` and bidi-isolated inside FA text; prose text
follows the page direction. The field wraps or scrolls
internally without hiding the hint, count, or error at
narrow width, never scrolls the page sideways at the
acceptance widths 1440, 1024, 768, and 375 or at 200% zoom,
and state survives in forced-colors system colours with
words, not colour alone: editable, readonly, secret-masked,
invalid, and disabled are each readable with colour removed.
Copy and reveal controls meet the 32px fine-pointer and
44px touch floors.

## 4. States on the textarea surface

The five states reach the textarea honestly. Empty states
which emptiness it is — not yet entered, deliberately empty
meaning no restriction, or waiting on a sibling choice —
each with its own copy and next action, never a silent
default. Loading of the surrounding form reserves the
field's final geometry with no invented content, and a
readonly output not yet generated says so rather than
showing an empty box that reads as a generated empty value.
Error keeps the entered text intact and names the line or
rule crossed; a stale value behind the field — an allowlist
or config refreshed under the operator — is labelled with
its Backend timestamp rather than dressed as current, and a
refresh never overwrites text being edited. Partial outcomes
— some lines applied, others rejected — are labelled partial
per line, never collapsed into a clean success or a single
generic failure. State text comes from the single copy
system in section 7; a textarea is never a second wording
for a state.

## 5. What this process forbids

- A section-local textarea beside the shared family; editable
  and readonly sharing one unlabelled silhouette.
- A format, limit, or parse rule invented in presentation, or
  stated only in a placeholder, a comment, or a server
  rejection.
- Silent trimming, splitting, prefix stripping, or truncation
  that sends a value different from the one displayed.
- Paste intercepted to rewrite the value, or a keyboard
  allowed to capitalise or correct a machine payload.
- A secret shown in clear text by default, echoed after
  saving, re-fetched after shown-once, or carried in a toast,
  log, prompt, or copy-failure fallback.
- Raw Backend error text as the operator message, or a toast
  where the error belongs under the field with its line named.
- A readonly output with no label and no copy action, or an
  empty output box that reads as a generated empty value.
- Resize or internal scroll that hides the hint, count,
  error, or submit action, or scrolls the page sideways.

## 6. Acceptance evidence

A textarea change is accepted on evidence, not on one happy
paste: every variant proving its stated format, limit, parse
rule, and classification against the Backend-published
payload; the same payload on two surfaces proving one format
from one declaration; paste cases — trailing whitespace,
comma separators, CRLF line endings, an over-limit document,
a wrong prefix — proving the field states what will be sent
and nothing is silently rewritten or truncated; a malformed
line and invalid JSON proving the inline error names the line
and the value survives for correction; a secret input proving
it is never echoed, and a shown-once output proving mask,
reveal with `aria-pressed`, copy without reveal, re-mask on
close, and no re-fetch on return; keyboard-only entry, line
navigation, copy, and reveal at the 32px/44px floors;
FA/RTL proving machine text unreordered and prose text in
page direction; both themes, every accent preset, and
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
  Format hints, empty meanings, and line errors are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A textarea inside that drawer keeps this
  contract at drawer width, with its hint, count, and copy action
  intact; until the drawer lands, the page drill-in is recorded
  debt, and this document claims no drawer exists. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A textarea form whose
  destructive confirmation focuses the danger action, or whose
  applying state nobody can announce, inherits both wounds and is
  not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk-edit textarea surface and no presentation-side
  reordering of a line list is introduced. No stale threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no entered
  text is aged, expired, or auto-corrected from presentation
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
one number score. A textarea change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one textarea family with named variants,
C3 format, limit, and parse rule stated before paste,
C4 paste honoured exactly, no silent rewrite,
C5 inline validation naming the offending line,
C6 secret masked, shown-once honoured, never echoed,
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
the only pass; the one-family, format-statement, paste,
validation, and secret checks are partial because no textarea
component ships and the 27 fields today are local dialects —
a single-line `.quantum-input` height borrowed by multiline
fields whose geometry comes from local overrides, editable
and readonly in one silhouette, no paste contract and no
`maxlength` or count on any textarea, trim and split rules
decided silently at submit and differing per surface, expert
JSON errors with no line or column, a private key in an
ordinary clear-text field, and a shown-once token rendered
unmasked — while real strengths exist locally: the enrollment
fields' label, shown-once warning, and labelled copy action,
the allowlist's "one per line, empty = any" format statement,
the topology bundle fields' complete payload attribute set,
and mono payloads bidi-isolated in RTL, while both P0 gates
and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TXA1 | Manager verdict adopting this textarea process | Manager, UI/UX |
| TXA2 | One textarea family: editable, payload, list, output, secret | Frontend #1, QA |
| TXA3 | Published format, limit, parse rule, classification per payload | Backend, Frontend #1 |
| TXA4 | Paste contract: declared normalisation, count, no truncation | Frontend #1, UI/UX |
| TXA5 | Inline line errors; no toast or raw Backend text | Frontend #1, UI/UX |
| TXA6 | Secret mask, reveal, shown-once, never echoed or re-fetched | Frontend #1, Backend |
| TXA7 | Payload attribute set and direction on every variant | Frontend #2, QA |
| TXA8 | Declared height, grow-or-scroll, narrow width and zoom | Frontend #2, QA |
| TXA9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TXA10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next bundle, key, allowlist, expert
JSON, or generated-output surface change so format, paste,
and secret semantics apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
