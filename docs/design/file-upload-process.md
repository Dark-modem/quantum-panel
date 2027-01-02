# File upload process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (upload anatomy, validation and
progress presentation, error and result text, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
an operator-supplied file — a signed core artifact, a TLS
certificate and private key, or another Backend-published
upload — is chosen, described, validated, sent, cancelled,
retried, and reported in FA/RTL and EN/LTR, both themes,
forced-colors, narrow width, and zoom. It changes no endpoint
or limit, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Upload anatomy, labels, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Upload component, progress pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Accepted types, size limits, validation, storage | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
file is accepted, its type and size limits, what validation
runs before anything is stored or installed, whether an upload
can be cancelled or resumed, and what a retry re-sends.
UI/UX states how that truth is presented. Presentation never
invents a limit, calls a chosen file valid before Backend
says so, or reports bytes sent as work verified. A design
token is never a credential token; server and credential-token
matters stay with DevOps.

## 2. Upload surfaces on merged `dev` today

No upload component ships. Four `type="file"` inputs exist in
the ten panel files read, across three unrelated surfaces,
with no drag-and-drop target, no multi-file queue, no upload
progress, and no cancellation anywhere: every transfer is a
bare `fetch` of `FormData`, so the operator gets a busy label
at best and silence at worst until the whole request settles.

The strongest surface is the manual artifact upload in the
cores modal: a labelled file field with `accept=".tar.gz"`
(`app.js:13879`) beside core id, version, architecture,
download name, and a required base64 ed25519 signature.
Client checks run before sending — engine and version
patterns, signature present, file picked — and failures land
in an in-modal error region (`app.js:14147-14150`,
`13925-13930`) instead of vanishing. While the request runs,
the modal refuses to close so a verify-then-store operation
is never abandoned silently (`app.js:13920`), the submit
button disables, and a busy line states that sha256 and
ed25519 are verified before anything is stored
(`app.js:14160-14165`). But the busy line is a plain span with
no live region or `aria-busy`, the chosen file's name and size
are never summarised back, no size limit is stated before the
operator picks a file, there is no progress or cancel for a
large artifact, and a server rejection is shown as the raw
Backend message (`app.js:14186-14191`).

The TLS certificate upload is a pair of bare inputs on one
line — certificate `accept=".crt,.pem,.cert"` and private key
`accept=".key,.pem"` under a single "…or upload files" label
(`index.html:3424`) — one of three competing input methods
beside pasted PEM text and server paths. Choosing files from
two methods, or only half a pair, is caught only at submit
with a hardcoded-English warning toast (`app.js:8158-8159`);
nothing marks the conflicting fields, and neither input
summarises the chosen file or states a size limit. Install is
confirmed through the shared confirmation
(`app.js:8160`), the button disables with an "Installing…"
label, and failure is a toast carrying the raw error text
(`app.js:8183-8185`). The private key file is treated exactly
like the certificate: no statement of how it is handled,
stored, or redacted reaches the operator before sending.

The legacy mesh engines page re-implements the same artifact
upload a second time (`mesh.js:1429-1456`): a form with
engine, version, architecture, name, and signature fields and
an unlabelled-by-type file input with no `accept` at all
(`mesh.js:1436`), relying on `required` attributes alone. If
no file is present the submit handler returns silently
(`mesh.js:1448`); there is no busy state, no disabled submit,
no progress, and the outcome is a generic saved toast or a
raw error toast, after which the whole page re-renders. The
same signed artifact therefore has two upload grammars with
different validation, different feedback, and different
honesty about what happens before storage.

`forced-colors` appears nowhere in the ten panel files read,
so every native file-input rendering and busy treatment is
unproven in that mode. `accept` is the only pre-pick guidance
anywhere, and it is a picker filter, not validation: nothing
states that a renamed file still fails Backend verification,
and no surface distinguishes "file chosen", "bytes sent",
"verified", and "stored or installed" as separate outcomes.

## 3. The file upload contract

One upload family with named variants — single file, paired
files, and, only where Backend publishes it, a multi-file
queue — built once and consumed by every section. An upload
declares what it accepts, what happens to the file, and how
its outcome is reported; it does not write its own picker,
validation, progress, or error rule. Drag-and-drop, where
offered, is an accelerator beside a labelled button that
opens the same picker: drop is never the only path, the drop
target states its accepted types in words, and a dropped file
that does not match is refused with the same message a picked
one gets.

Before the picker opens, the surface states in words: what
the file is for, the accepted types, the maximum size where
Backend publishes one, and what validation runs before
anything is stored or installed — signature and hash
verification for artifacts, pair matching and validation for
certificates. Where Backend publishes no limit, the surface
says no limit is published rather than implying one; a limit
is never invented in presentation. `accept` mirrors the
published types as a picker convenience and is labelled as
such, never as the validation itself.

A chosen file is summarised back before sending: name, size
in a stated unit, and type where known, in a bidi-isolated
line the operator can check, with a labelled remove or
replace action that returns the field to its empty state
without losing the rest of the form. Paired uploads summarise
each half under its own label and state the pair rule —
both files, one method — beside the fields, so a half pair
or a mixed method is marked on the fields themselves, not
discovered from a toast after submit. Client checks that can
run honestly — presence, published type, published size —
run at pick time and report inline under the field; checks
only Backend can run are named as pending verification, never
pre-empted by a green tick.

Sending is a named state, not a frozen button. The surface
states which phase it is in — sending, verifying, storing or
installing — in words, with `aria-busy` on the region and one
polite announcement per phase change. Progress is shown only
where it is measured: bytes sent over total bytes from a real
transfer signal, with the denominator stated; where no signal
exists, the surface shows an indeterminate busy state with
elapsed time and never a fabricated percentage. Cancellation
is offered only where Backend states what cancelling does —
nothing stored, partial discarded, or install not started —
and the cancel control says which; where cancellation is
impossible, the surface says the operation cannot be
interrupted once started, before it starts, and closing the
surface during the operation is refused or explained, never
silent. Duplicate submission is impossible while sending, and
the rest of the form states whether it stays editable.

Outcomes are separate and durable. Success states what was
stored or installed, under what name and version, and where
to see it, and survives as an inline result or a refreshed
list row, not only a toast. Failure separates the causes the
operator can act on — wrong type, too large, signature or
pair validation failed, session expired, network lost — each
mapped to copy from the single copy system, with raw Backend
text never shown as the message. A failed upload keeps the
chosen file and the form intact for correction and retry, and
retry states what it re-sends; a file that may already have
reached the server is never re-sent as if nothing happened
without Backend stating the operation is idempotent. Session
expiry during a long upload returns the operator to the same
surface with the selection intact where the browser permits,
or states plainly that the file must be picked again.

Secret-bearing files get the strictest presentation. A
private key or credential file is labelled as secret before
the picker opens, its contents are never previewed, echoed,
logged, or placed in a toast, announcement, or screenshot
fixture, and the surface states how Backend handles and
redacts it where that is published. The chosen-file summary
for a secret shows name and size only. No upload surface
stores file contents in browser storage, and a shown-once or
one-time file is never offered a retry that assumes it still
exists server-side.

Geometry and direction are declared, not local. One token
treatment for the picker button, chosen-file summary, drop
target, progress, and error in both themes and every accent
preset; controls meet the 32px fine-pointer and 44px touch
floors; the native input is never shrunk, hidden behind an
unlabelled icon, or left as the only visible affordance at
narrow width. File names, sizes, and paths are bidi-isolated
so a Latin name reads correctly inside FA text. The surface
never scrolls the page sideways at the acceptance widths
1440, 1024, 768, and 375 or at 200% zoom, and state survives
in forced-colors system colours with words, not colour alone:
chosen, sending, verified, failed, and stored are each
readable with colour removed.

## 4. States on the upload surface

The five states reach the upload honestly. Empty states
which emptiness it is — no file chosen yet, no artifact
stored yet, upload unavailable for this entity — each with
its own copy and next action; an empty picker never renders
as a blank native control with no guidance. Loading of the
surrounding surface reserves the final upload geometry with
no invented file. Error keeps the selection and the form
intact and names the failing check; a stale list behind the
upload is labelled with its Backend timestamp rather than
dressed as current. Partial outcomes — file received but
verification failed, certificate valid but install refused,
one half of a pair accepted — are labelled partial with what
did and did not happen, never collapsed into success or a
generic failure. State text comes from the single copy
system in section 7; an upload is never a second wording for
a state.

## 5. What this process forbids

- A section-local picker, pair rule, or busy treatment beside
  the shared upload family; the same artifact uploaded two
  ways with different validation.
- `accept` presented as validation, or a chosen file shown
  as valid before Backend verification.
- A fabricated progress percentage, bytes-sent reported as
  verified or stored, or a busy state nobody can announce.
- Silent refusal: a submit that returns without a message, a
  dropped file ignored, a close during sending swallowed.
- Raw Backend error text as the operator message, or one
  generic failure for wrong type, too large, bad signature,
  and lost network alike.
- A secret file previewed, echoed, logged, or summarised
  beyond name and size; file contents in browser storage.
- Retry that re-sends a possibly-received file without a
  Backend idempotency statement.
- Drag-and-drop as the only path, an unlabelled picker, or
  controls below the 32px/44px floors.
- A size or type limit invented in presentation where
  Backend publishes none.

## 6. Acceptance evidence

An upload change is accepted on evidence, not on one small
file: every variant proving its pre-pick statement of types,
limit, and validation; a wrong-type and an oversized file
refused inline at pick time where the check is honest, and a
renamed file refused by Backend verification with mapped
copy; a large file proving measured progress with a stated
denominator, or an indeterminate state with elapsed time
where no signal exists; cancellation proving its stated
consequence, or the cannot-interrupt statement before start;
a paired upload proving half-pair and mixed-method marking
on the fields; a secret file proving no preview, echo, or
log; failure proving the selection and form survive for
retry, and session expiry proving the return path; FA/RTL
proving file names and sizes unreordered; both themes, every
accent preset, and forced-colors with every phase readable
in words; and the acceptance widths and 200% zoom with no
page sideways scroll. Green CI alone is not acceptance, and
no tally moves without merged evidence re-measured on its
own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Chosen, sending, verifying, failed, and stored summaries are
  copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. An upload inside that drawer keeps this
  contract at drawer width, and an in-flight upload states what
  closing the drawer does; until the drawer lands, the page
  drill-in is recorded debt, and this document claims no drawer
  exists. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. An upload whose
  install confirms through the shared confirmation, or whose
  busy state nobody can announce, inherits both wounds and is
  not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so no bulk upload queue and no
  presentation-side reordering of stored artifacts is
  introduced. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no upload is aged, expired,
  or auto-retried from presentation judgement.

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
one upload score. An upload change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one upload family with named variants,
C3 pre-pick types, limit, and validation stated,
C4 chosen-file summary and inline pick-time checks,
C5 measured progress, named phases, honest cancellation,
C6 outcome, retry, and secret handling stated,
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
the only pass; the one-family, pre-pick statement,
chosen-file, progress, and outcome checks are partial because
no upload component ships and the four file inputs today are
three local dialects — a cores artifact modal with `accept`,
client checks, an in-modal error region, and a
verify-before-store busy line but no file summary, stated
limit, progress, or cancel, a TLS certificate/key pair under
one label whose half-pair and mixed-method failures surface
only as a hardcoded-English toast, and a legacy mesh artifact
form with no `accept`, no busy state, and a silent return
when no file is present — while real strengths exist
locally: the artifact modal refuses to close mid-verification
and states its sha256 and ed25519 check in words, and the
TLS pair declares its accepted extensions before the picker
opens, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| FUP1 | Manager verdict adopting this file upload process | Manager, UI/UX |
| FUP2 | One upload family: single, paired, queue variants | Frontend #1, QA |
| FUP3 | Published types, size limits, validation per upload | Backend, Frontend #1 |
| FUP4 | Chosen-file summary, remove/replace, inline checks | Frontend #1, UI/UX |
| FUP5 | Measured progress, named phases, honest cancellation | Frontend #1, Backend |
| FUP6 | Paired-file rule marked on the fields themselves | Frontend #2, UI/UX |
| FUP7 | Mapped failure copy, retry and idempotency statement | Frontend #2, Backend |
| FUP8 | Secret-file labelling, no preview/echo/log proof | Frontend #1, QA |
| FUP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FUP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next artifact, certificate, backup, or
operator-file surface change so validation, progress, and
outcome semantics apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
