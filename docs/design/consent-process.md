# Consent process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (consent presentation,
naming, consent variants, grantor/subject/scope/duration/
withdrawal/refusal/state presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every consent requested from, granted by, or shown to an
operator or an endpoint — a named grantor's published
permission for a named action, with its scope, duration,
and withdrawal path: benchmark endpoint consent for active
measurement, replace consent by unlocking a locked setup
form, one-time confirmation consent for destructive or
irreversible actions, standing consent that stays in force
until withdrawn (connectivity rescue, external alert
channels, the terminal allowlist, a stored token's
permission scope), and any future aggregate consent claim.
Consent is the permission itself and its limits, never by
itself the act it permits (acknowledgement), the evidence
record (receipt), the handover (delivery), or proof the
permitted action happened. Silence, dismissal, a pre-ticked
default, an empty field, and continued use are never
consent unless a published rule says so. It changes no
surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts. Bot tokens,
webhook secrets, signatures, and other credentials are
never consent text and never appear in logs, toasts, or
copied reports governed here.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Consent presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared consent treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Consent identity, subject, grantor, scope, duration, expiry, withdrawal, refusal consequence, eligibility, effect, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes who granted consent for what subject and action,
over what scope, for how long, how it is withdrawn, what
refusal leaves behind, and when it takes effect and
persists; DevOps owns credential and server-token matters;
UI/UX states how that consent is requested, named, and
reached. Neither may invent the other's half: a consent
surface never states a grantor, scope, duration, or
withdrawal path Backend did not publish, and no granted,
refused, withdrawn, or expired state is derived from a
browser timer, a dismissed toast, a default value, or a
guess about what the operator probably intended.

## 2. Consent on merged `dev` today

No consent component ships, and permission is rebuilt per
surface under competing grammars. Across the nine panel
files checked, `consent` appears five times and `Consent`,
`consented`, `withdraw`, `decline`, `agreement`, `opt-in`,
and `opt-out` zero, while `confirm` appears 52 times,
`allow` 26, `reject` 24, `revoke` 16, `accept` 12,
`permission` two, and `approve` and `agree` once each, and
`forced-colors` is zero; whether a word means both
endpoints consented to active measurement, a form was
unlocked as replace consent, a destructive action was
approved in a modal, a rescue port may be opened, an
allowlist admits any address, a token's permission scope
is read-only, or a configuration accepts UDP is carried by
adjacency and local labels, and no surface names grantor,
subject, scope, duration, withdrawal, and refusal
consequence beside the permission it colours. Consent is
distinct from acknowledgement and receipt: consent is the
permission granted before or standing over an action,
acknowledgement is the act or decision itself, and receipt
is the evidence that an act happened and its limits.

Benchmark endpoint consent is the fullest grammar and still
local: the wizard honestly requires consent from both
endpoints with cleanup acknowledged separately by each
(`index.html:3109`), and names checking endpoint consent
as its own phase before measuring
(`app.js:10195`) — the honest exception proving two-party
consent is sayable. But no surface names who consented for
each endpoint, what scope or expiry that consent carries,
whether it can be withdrawn mid-run, or which endpoint
refused or never answered; a missing peer collapses to a
bare dash in the cleanup receipts (`app.js:10217`), so
granted, refused, unreported, and unsupported are one hint,
and consent given for one run is indistinguishable from
standing consent for every run.

Replace consent by unlocking is the second grammar,
permission as a lock state: unlocking is honestly named
the explicit replace consent in code with no second
overwrite button doing the same thing (`app.js:3821`,
`3934`), the warnbox names the consequence in words — a
new setup makes a new token and the foreign servers linked
now disconnect — and relocking withdraws the consent
before anything is applied (`app.js:3853-3854`). But the
operator is never shown, in words beside the control, that
unlocking is consent, what exactly it permits replacing,
how long the unlocked consent stands, or that relocking
withdraws it; the consent lives in a boolean, so granted,
merely inspecting the form, and forgotten-unlocked are one
state, and a reload silently resets it without a word.

One-time confirmation consent is the third grammar, a
decision reduced to a modal: `entConfirm` honestly keeps
an approve/cancel contract with a named danger-button
label (`app.js:249-260`), and the connectivity-rescue
confirmation honestly names what consent permits — three
small services, one firewalled control port, only the
reachable server allowed, removable with one click
(`app.js:1075`, `9304`). But initial focus sits on the
danger button itself (`app.js:260`, the P0), so the
destructive consent is the pre-focused act and an
accidental Enter grants it; refusal, dismissal, and
backdrop click collapse into one boolean with no word for
which happened, and no surface records afterwards that
consent was granted, by whom, or for which subject, so a
granted consent and a never-asked question are one absence
once the modal closes.

Standing consent is the fourth grammar, permission that
outlives its request: the stored GitHub token honestly
names its permission scope in words beside the field —
Contents, read-only (`index.html:3215`) — and the terminal
allowlist honestly labels its field Allowed IPs / CIDRs
(`index.html:3389`). But an empty allowlist silently means
any address may connect, stated only in the placeholder
(`index.html:3389`) and a hint after saving
(`app.js:5619`), so the widest consent is granted by
leaving a field blank; alert channels and rescue stay
enabled with no surface naming who consented, when, or
that disabling is the withdrawal; and configuration words
such as accept-UDP name a protocol choice in the same
grammar as permission, so a setting, a scope, and a
standing grant share one click. `title=` appears 98 times.

## 3. The consent contract

- **Consent must earn its consent claim.** A consent
  surface is presented only when it names a real,
  Backend-published consent fact for a named grantor,
  subject, and action and a manager verdict records why
  that variant, rather than a state word, a toast alone,
  or direct labelling, carries the meaning. It never
  creates a grantor, scope, duration, or withdrawal path
  Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational status
  is never carried by consent alone. Inventing a consent
  dialect per section, and calling an unlocked form, a
  confirmed modal, and an enabled channel the same consent
  without a published meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Consent is exactly one of: endpoint consent (named
  subject and both endpoints, each grantor, scope, and
  expiry named); replace consent (named subject, what it
  permits replacing, how long it stands, and the relock
  withdrawal); one-time confirmation consent (named
  subject, consequence, refusal result, and
  reversibility, spent by the act it permits); standing
  consent (named subject, scope, grantor, start, and the
  disable-or-revoke withdrawal, in force until withdrawn
  or expired); or scope declaration (a stored credential's
  published permission scope, read-only beside its field,
  never widened by the surface). Each variant states its
  grantor, subject, action, scope, duration, withdrawal,
  and refusal consequence in the same declaration and is
  never a second toast, badge, toggle, or bare button in
  consent clothing. A protocol choice such as accept-UDP
  is a setting, never dressed as consent.
- **Requested, granted, and refused are three facts.**
  Requested is a named grantor asked for a named subject
  with no answer yet, granted is the published permission
  with its scope and duration, and refused is the
  published decline with what it leaves behind; withdrawn
  and expired are further distinct facts, each named in
  words and never collapsed into one toast, badge, glyph,
  or absence. Silence is never shown as granted, dismissal
  is never shown as refused or granted, a pre-ticked
  default is never shown as consent, an empty field is
  never shown as a narrow grant, one endpoint's consent is
  never shown as both, a one-time consent is never shown
  as standing, and a stale consent record is never shown
  as fresh.
- **Grantor, scope, duration, and withdrawal are stated in
  words, never a bare check.** Every consent surface names
  its grantor, subject, action, scope, duration or expiry,
  withdrawal path, and what happens on refusal, in FA and
  EN where the surface does not already name them
  ("measurement consent: Iran endpoint granted for this
  run, foreign endpoint requested"), and any badge or dot
  only reinforces the word. Scope, duration, expiry,
  withdrawal effect, and warning points are Backend facts
  and are never decided by a browser timer, markup
  constant, or hardcoded preference; `title` alone is
  never the consent.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable grantor, scope, duration, or
  consent state is named in words and never a bare dash, a
  bare `?`, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed consent request names the
  failure, what was attempted, and the retry and never
  leaves a refused or ungranted consent dressed as
  granted, and a stale record shown before fresh data is
  never shown as fresh. State text follows the single copy
  system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — explicit grant/refuse pair
  with named results, unlock/relock pair, standing toggle
  with named withdrawal, or read-only scope declaration —
  with its keyboard model stated once; the same consent is
  never an unnamed glyph on one surface and a named pair
  on another without a verdict recording why. Granting
  states what it permits, what refusal leaves behind, how
  long it stands, and how it is withdrawn, before the
  grantor commits; a destructive consent confirms with
  focus on Cancel, never on the danger button.
- **Defaults and absence keep their meaning.** Requested,
  granted, refused, withdrawn, expired, never-asked,
  unavailable, not applicable, and unreported are
  different facts, each named in words; none is encoded
  only as a check, a cross, a zero, an empty field, a
  missing row, or a bare dash. A changed scope, duration,
  or threshold is never applied silently: the typed value
  and the value that will apply, in the same unit, are
  both named before saving, a limit is never silently
  defaulted, clamped, or converted, and an emptied field
  is rejected in words or named as the widest grant it
  creates, never read back as a browser default.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published grantor, subject, scope,
  duration, and consent state; a converted or truncated
  value is named as transformed beside the published
  spelling and never silently replaces it, consent is
  never shown without its grantor, subject, and scope, a
  count names the population and period it counts over,
  and a credential is never consent text. Card, table,
  list, and copied report carry the same state at the same
  declared meaning, or name why they differ.
- **Type and colour come from tokens only.** Consent text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Requested, granted, refused,
  withdrawn, expired, failed, and warning states are never
  carried by accent colour, badge, dot, or glyph alone;
  the state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical consent values stay one
  token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses
  requested and granted, granted and refused, grantor and
  subject, Iran and foreign endpoint, or grant and
  withdraw. Fixed agent order under D4 is never re-sorted
  by consent.
- **Consent keeps its identity and actions.** Each consent
  surface names its subject in words; its grantor, scope,
  duration, withdrawal, state, and consequence are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside it is a real control keeping the
  32px fine-pointer and 44px touch floors. No consent
  option, scope, or exact value is reachable only by hover
  or `title`.
- **Size and survival are declared.** Consent wraps with
  its surface without clipping grantor, subject, scope,
  duration, withdrawal, state, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating consent surface
  is a named variant with a keyboard-reachable path to the
  full declaration, never an omitted row alone. In
  forced-colors, consent identity and state survive in
  system colours and words; under reduced-motion, consent
  changes still without moving content or implying a
  grant that did not happen.

## 4. Proposal gate

Every consent change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a toast alone, or direct labelling cannot
carry the meaning as well; the consent identity, grantor,
subject, action, scope, duration, expiry, withdrawal,
refusal consequence, effect, and persistence semantics as
published by Backend, including what happens on failure,
refusal, withdrawal mid-action, expiry, and rollback and
when the consent takes effect; the variant and its control
pattern and requested/granted/refused rule; the surfaces
and sections affected; the consent and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; consent wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A
record missing any field is returned, not measured.
Repurposing consent to fake permission, hide a pending
change, widen a scope silently, or carry state is
forbidden. No data, threshold, or effect is invented here;
an unproven consent stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Consent proof, every change

Proof is per surface, never per consent in isolation, in
FA and EN, light and dark.

- Every consent surface actually takes effect with its
  declared variant and semantics: the declared grantor,
  subject, action, scope, duration, withdrawal, state, and
  consequence are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- Consent is announced with its subject and scope;
  requested, granted, and refused read in words, and empty,
  loading, and failed states are named, never a stale
  record, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no requested/granted, granted/refused, grantor/subject,
  or Iran/foreign endpoint pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no grantor, subject,
  scope, duration, withdrawal, state, consequence, or
  action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  consent; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; consent controls are
  reachable by keyboard with effect announced, a
  destructive consent confirms with focus on Cancel, and a
  consent change never strands focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  consent transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never consent acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared consent
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Consent state and empty text follow the same rule; no
  consent or scope word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a totaled form. Frontend #1
  owns both the drawer shell and the agent-detail drawer
  connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own
  sections. Consent inside that drawer follows this
  process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No consent change waives either gate; a
  destructive consent still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no consent labels a
  surface requested, granted, or refused from an invented
  comparison, and no bulk-selection consent pattern is
  introduced under D1.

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

Unlike denominators are never added, averaged, or turned
into one consent score. A consent change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 grantor, subject, and identity in words, C4
consent scope, duration, withdrawal, and named states
stated, C5 direction and values honest in FA/RTL and
EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, grantor and
identity, consent scope/duration/withdrawal and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because one meaning carries both-endpoint
measurement consent beside a bare dash for a missing peer,
replace consent that lives in an unnamed lock boolean,
one-time destructive consent pre-focused on the danger
button, and standing consent whose widest grant is an
empty allowlist field, with unknown, loading, and failed
collapsed into dashes and swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CNS1 | Manager verdict adopting this consent process | Manager, UI/UX |
| CNS2 | One consent family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CNS3 | Grantor, subject, action, scope, duration, expiry, withdrawal, refusal consequence, effect, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| CNS4 | Subject identity, grantor, scope, duration, withdrawal, state, and consequence in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| CNS5 | Unknown, loading, and failed consent states named | Frontend #2, Backend |
| CNS6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CNS7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| CNS8 | Consent state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CNS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CNS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next endpoint-consent,
replace-consent, destructive-confirmation, standing-consent,
or scope-declaration change so variant, grantor, subject,
scope, duration, withdrawal, and refusal consequence apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
