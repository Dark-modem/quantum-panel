# QR code process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (QR presentation, payload
labelling, secret and expiry presentation, fallback text, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a QR code — an authenticator enrolment, a setup bundle, an
enrolment token, or another Backend-published payload meant to
move to a phone or a second device — is labelled, rendered,
masked, expired, copied, and read in FA/RTL and EN/LTR, both
themes, forced-colors, narrow width, and zoom. It changes no
payload, enrolment, or expiry rule, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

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
| QR anatomy, labels, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| QR component, encoder pilot, copy service | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Payload meaning, secret class, expiry, revocation | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
the payload means, whether it is secret, shown once, or
expiring, when it expires, and what revokes it. UI/UX states
how that truth is presented. Presentation never invents an
expiry, extends a shown-once payload by re-rendering it, or
treats a scannable image as safer than the text it encodes: a
QR code is the payload, readable by any camera in the room. A
design token is never a credential token; server and
credential-token matters stay with DevOps.

## 2. QR surfaces on merged `dev` today

No QR code ships. The word `qr` names no component, encoder,
or surface in the ten panel files read, and no canvas, SVG, or
image in the panel encodes a payload for a camera. What ships
instead is the same class of payload as copyable text, in
three local dialects, each with its own secrecy and expiry
behaviour — so the surface a QR code would join has no shared
rule today.

The clearest candidate is TOTP enrolment. Setup shows the raw
secret and the `otpauth` link in two readonly inputs
(`index.html:3356-3363`), filled from `/api/2fa/setup`
(`app.js:5579-5581`), with the instruction to add the secret
to an authenticator app "or open the link on your phone" —
the exact hand-off a QR code exists for, offered as text to
retype or a link to move by hand. Neither input is masked,
neither has a copy button, and the surrounding card states no
expiry for the pending secret and no warning that the visible
secret enrols anyone who reads it. Recovery codes after
enabling are a `<pre class="ent-help u-select-all">`
(`index.html:3370`, `app.js:5585`): help-text styling carrying
one-time credentials, with the "save them now" warning woven
into the copied text itself.

Setup bundles are the second dialect. The bundle box renders
the whole bundle as selectable mono text with a labelled copy
button (`app.js:3861-3880`), and the matrix bundle is a
readonly textarea that selects on click (`app.js:2027-2029`).
Copy is honest where it succeeds, but the fallback is
`prompt('Copy setup bundle:', bundleStr)` (`app.js:3880`), a
browser dialog carrying the secret payload, and one path
toasts the bundle itself — `toastOk` with the bundle as the
sub-line, "also in logs" (`app.js:1611-1613`). No bundle
surface states an expiry, a shown-once rule, or a revocation
path beside the payload.

Enrolment tokens are the third dialect and the strongest.
The agent token is honestly labelled shown-once
(`index.html:3617-3622`, `app.js:646`), its validity is a
declared input bounded 1–365 days with a 365-day default
(`meshtabs.js:183`, `2475`, `2678`), and the hint states the
token expires after that many days. But the expiry the
operator chose is not restated beside the shown-once token
itself, so the one screen where the payload exists does not
say when it stops working.

`forced-colors` appears nowhere in the ten panel files read,
so any future module pattern is unproven in that mode, and
the canvas surfaces that do ship are decorative or chart
surfaces (`index.html:1450`), not a rendering path a QR code
could inherit.

## 3. The QR code contract

One QR family with named variants — authenticator enrolment,
setup bundle, enrolment token, and public link — built once
and consumed by every section. A variant declares its payload
class before it renders: public, operational, secret, or
shown-once secret. The class is Backend truth; an
unclassified payload is treated as shown-once secret until
Backend classifies it. A QR code is never the only
presentation: the same payload is always available as
labelled, copyable text for the operator without a second
device, a camera, or sight of the image, and the text and the
image are the same payload, generated from one value in one
render, never two fetches that could disagree.

Every QR surface is labelled in words before the image: what
the payload is, which entity it belongs to, what scanning it
does, and — for secret and shown-once variants — that anyone
who scans or photographs it holds the payload. The label is
the accessible name of the image region and of every copy
action ("Copy authenticator secret", never a bare "Copy"
beside several payloads). The image itself is decorative for
assistive technology only because the labelled text beside it
carries the whole payload; it is never an unlabelled image
whose meaning exists only for a camera.

Secret QR codes are masked by default. The surface first
shows the label, the class, and a reveal control; reveal is
an explicit act with `aria-pressed`, and the code re-masks on
navigation, section change, dialog close, and expiry. Reveal
never happens because a poll re-rendered the surface.
Copying the text form does not require reveal and does not
reveal; copying never puts the payload in a toast, a log
line, an announcement, or a `window.prompt`. A shown-once
payload is rendered once from the response that minted it:
leaving and returning does not re-fetch or re-render it, and
the surface says so before the operator leaves, in words
outside the payload, never woven into the copied text.

Expiry is stated, never implied. Where Backend publishes an
expiry, the surface states it beside the image as an absolute
time with a named timezone and, while it is live, the
remaining time in words; the enrolment-token surface restates
the validity the operator chose on the shown-once screen
itself. At expiry the image and the text are both withdrawn
and replaced by an expired state with its next action —
regenerate, re-enrol, or close — never a stale code left
scannable, never a silent refresh into a new payload the
operator did not ask for. A countdown that reaches zero
announces expiry once; it does not stream every second to a
live region. Where Backend publishes no expiry, the surface
says the payload does not expire or says expiry is unknown;
presentation never invents a lifetime, a warning threshold,
or a grace period.

Rendering is local and honest. The encoder runs in the panel
from the payload value; the payload is never sent to an
external QR service, image URL, or analytics endpoint to be
drawn. Modules are rendered at a size a phone camera can
scan at the acceptance widths, with a quiet zone, on a
light ground with dark modules in both themes — a QR code
does not invert with the dark theme, take an accent preset,
or sit on a tint — and the contrast pair is proven, not
assumed. In forced-colors the code keeps a system-colour
ground and modules with the same geometry, or is replaced by
the labelled text form with the reason stated; it never
renders as an unscannable pattern. Print and screenshot
fixtures never contain a live secret code; a fixture uses a
labelled dummy payload.

Geometry and direction are declared, not local. One token
surface, border, radius, and padding around a fixed-aspect
code; the code never stretches, crops its quiet zone, or
shrinks below scannable size at 375px or 200% zoom — the
surface stacks instead. Payload text is `dir="ltr"` and
bidi-isolated; labels follow page direction. Controls meet
the 32px/44px floors, reveal and copy are keyboard-operable
with visible focus, and focus survives the re-mask and
expiry transitions without being dropped to the page.

## 4. States on the QR surface

The five states reach the surface honestly. Loading reserves
the final code geometry with no placeholder pattern that a
camera could mistake for a payload. Empty states which
emptiness it is — nothing minted yet, payload unavailable,
payload withheld, or payload already shown once — each with
its own copy and next action. Error never leaves a previous
code dressed as current: a failed regeneration withdraws the
old image and text or labels them with their Backend
timestamp and expiry. Expired and revoked are named states
with the time and the recovery action, distinct from error
and from empty. Partial — a payload too large to encode
reliably — falls back to the labelled text form with the
reason stated, never a denser code presented as scannable.
State text comes from the single copy system in section 7; a
QR surface is never a second wording for a state.

## 5. What this process forbids

- A section-local QR rendering, bundle box, or secret input
  beside the shared family.
- A QR code as the only presentation, with no labelled
  copyable text form of the same payload.
- A secret code visible by default, revealed by a re-render,
  or left scannable after expiry, revocation, or navigation.
- A shown-once payload re-fetched, re-rendered, toasted,
  logged, or carried in a `window.prompt` fallback.
- An expiry, countdown threshold, or grace period invented
  by presentation, or a chosen validity not restated beside
  the payload it governs.
- The payload sent to an external service to be drawn, or a
  live secret code in print, a screenshot, or a fixture.
- A dark-theme-inverted, accent-tinted, stretched, or
  quiet-zone-cropped code, or modules below scannable size
  at narrow width or zoom.
- A bare "Copy" beside several payloads, or reveal/copy
  controls below the 32px/44px floors.
- The warning woven into the copied payload text instead of
  stated beside it.

## 6. Acceptance evidence

A QR change is accepted on evidence, not on one enrolment:
every variant proving label, class, and text-form parity
from one value; a secret variant proving masked default,
reveal, re-mask on navigation, and copy without reveal; a
shown-once variant proving no re-fetch on return and the
warning outside the payload; an expiring variant proving the
absolute expiry, the remaining-time words, withdrawal of
image and text at expiry, and one expiry announcement; a
real phone scan at the acceptance widths 1440, 1024, 768,
and 375 and at 200% zoom, in both themes and every accent
preset, proving the code scans and decodes to the labelled
payload; forced-colors proving a scannable system-colour
code or the stated text fallback; FA/RTL proving labels
follow direction while payload text stays isolated; and an
oversize payload proving the partial fallback. Green CI
alone is not acceptance, and no tally moves without merged
evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Masked, expired, revoked, and shown-once summaries are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A QR surface inside that drawer keeps this
  contract at drawer width; until the drawer lands, the page
  drill-in is recorded debt, and this document claims no drawer
  exists. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A QR surface whose
  regeneration confirms through the shared confirmation, or
  whose loading state nobody can announce, inherits both
  wounds and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so no bulk minting or bulk export of codes
  is introduced. No stale or expiry threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no payload is
  aged, warned about, or expired from presentation judgement.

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
one QR score. A QR change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one QR family with named variants and payload classes,
C3 labelled text form beside every code,
C4 secret masked, shown-once honoured, copy-safe,
C5 expiry stated, withdrawn at expiry, announced once,
C6 scannable rendering, geometry, and direction stated,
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
the only pass; the one-family, text-form, secret, expiry, and
rendering checks are partial because no QR component ships
and the payloads a code would carry today are three local
text dialects — TOTP secret and `otpauth` link in unmasked
readonly inputs with no copy button and no stated expiry, a
setup bundle whose copy fallback is a `window.prompt`
carrying the payload and one path toasting the bundle
itself, and an enrolment token honestly labelled shown-once
with a declared 1–365-day validity that the shown-once
screen does not restate — while real strengths exist
locally: the shown-once warning is in words, bundle copy is
labelled and honest on success, and payload text is mono and
direction-isolated, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| QRC1 | Manager verdict adopting this QR code process | Manager, UI/UX |
| QRC2 | One QR family: enrolment, bundle, token, link variants | Frontend #1, QA |
| QRC3 | Payload classification, expiry, revocation per payload | Backend, Frontend #1 |
| QRC4 | Masked secret codes: reveal, re-mask, copy without reveal | Frontend #1, UI/UX |
| QRC5 | Shown-once rendering with no re-fetch or payload toast | Frontend #1, QA |
| QRC6 | Expiry statement, withdrawal, one expiry announcement | Frontend #2, UI/UX |
| QRC7 | Labelled text form and named copy actions | Frontend #2, QA |
| QRC8 | Local encoder, scannable geometry, forced-colors proof | Frontend #1, Backend |
| QRC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| QRC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next authenticator-enrolment, bundle,
enrolment-token, or device hand-off surface change so class,
masking, and expiry semantics apply from the start. It takes
its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
