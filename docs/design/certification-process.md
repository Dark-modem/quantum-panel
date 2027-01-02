# Certification process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (certification
presentation, naming, variants, subject and issuer
identity, validity and trust presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every certification claim shown
to or acted on by an operator — whether a named
issuer actually attests a named subject identity or
key for a named validity window under a named trust
anchor: a public-CA domain certificate, a panel-authority
self-signed IP certificate, an operator-supplied custom
certificate, and a tunnel peer certificate the dialing
end trusts. It is distinct from qualification,
eligibility, candidate, permission, consent,
participation, membership, enrolment, successor, and
availability: qualification governs assessment against
a standard, while certification governs the attestation
itself — who issued it, for whom, binding what key,
from when to when, trusted by whom, and how renewal,
replacement, expiry, or revocation happens. A subject
can be certified yet not qualified or eligible, and
qualified yet never certified. A private key or secret
beside a certification result is never certification
text. It changes no surface, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev`
evidence counts.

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
| Certification presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared certification treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, issuer, identity/key binding, validity, trust anchor, renewal, revocation, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, issuer, binding, validity,
trust anchor, renewal, and revocation; UI/UX states
how that answer is presented, named, and reached.
Neither may invent the other's half: a certification
surface never states certified, not certified, verified, or
selected Backend did not publish, and no certification is
derived from a newer version string, a recommended tag,
a missing row, a primary button, an enabled control, or
a guess that available means certified.

## 2. Certification on merged `dev` today

No certification component ships, and meaning is rebuilt
per surface under competing words. Across the twenty-one
panel script, markup, and style files checked on merged
`dev`, `certification` and `certified` are both zero,
while `certificate` appears 89 times, `issuer` once,
`expiry` 28, `expire` 40, `revoked` 25, `self-signed` 7,
`trust` 7, `fingerprint` 6, `serial` twice, `validity`
once, `renew` 25, and `forced-colors` zero; whether a
word names a public-CA attestation, the panel's own
authority, an operator-supplied pair, or a tunnel peer
certificate is carried by adjacency and local labels,
and no surface names subject, issuer, key binding,
validity window, trust anchor, renewal owner, and
revocation path beside the control or reading it
stands over.

Public-CA domain certification is the most complete
grammar and still local. The panel honestly names no
certificate, days left, source, issuer fallback, and
expiry (`app.js:8047-8052`), honestly states the domain
must resolve here with port 80 reachable and certbot
installed automatically when missing (`app.js:8059`),
confirms before issuance that HTTP and active tunnels
continue (`app.js:8102`), warns when expiring soon with
renewal or auto-renew named (`app.js:8069`), and honestly
says a current certificate is not due because Let's
Encrypt renews in the last 30 days (`app.js:8116`).
Yet no surface names the certified names, serial,
fingerprint, not-before, exact trust chain, or whether
renewal failure leaves the old certificate serving, so
certified, expiring, renewal-failed, and never issued
share one status line and vanished toasts.

Panel-authority self-signed IP certification is a second
grammar, trust installed by hand. The hint honestly says
the panel creates its own authority, signs for the IP
for 825 days, and the CA file is installed in browser
or OS once (`app.js:725-726`; `index.html:3410-3414`),
issuance confirms tunnels keep running (`app.js:8195`),
and regeneration honestly says only the server
certificate rotates while the CA stays trusted
(`app.js:8206`). Yet no surface beside the result names
the CA fingerprint, which browsers or devices installed
it, the certified IP identity, or what happens if the
CA itself must rotate, so certified-and-trusted,
certified-but-untrusted, and regenerated share one
button grammar.

Operator-supplied custom certification is a third
grammar, validation exact and ownership unnamed. The
hint honestly requires a matching certificate and key,
validated before install, with the previous certificate
kept as backup (`app.js:727`; `index.html:3420-3428`),
and install confirms HTTPS reloads in-process while
tunnels keep running (`app.js:8160`). Yet renewal is
honestly the owner's job only in a code comment
(`app.js:8066`), and no surface names issuer, subject
names, serial, chain completeness, backup identity, or
restore path, so certified, mismatched, expiring under
an absent owner, and backed-up collapse once the toast
has gone.

Tunnel peer and mesh certification are a fourth grammar,
existence read as trust. A tunnel honestly states the
panel makes a certificate for the TLS server name and
the dialing end trusts only that one (`app.js:7358`),
an own certificate file honestly falls back to the
panel's own when empty (`app.js:7360`), and mesh KPI
words honestly separate valid, expiring, expired, and
no certificate (`mesh.js:32-33`). Yet empty meaning
panel-issued, a supplied file, and a name the peer
actually verifies are one field, and no surface names
issuer, fingerprint, validity, or which end must trust
what, so certified, self-asserted, expired, and
unreported are read as one card fact. `title=` appears
117 times across the checked files, with no declared
rule for which certification explanation a surface uses.

## 3. The certification contract

- **Certification must earn its claim.** A certification
  surface is presented only when it names a real,
  Backend-published subject, issuer, binding, validity,
  trust anchor, renewal, revocation, and consequence,
  and a manager verdict records why that variant, rather
  than a state word, a version label, or direct
  labelling, carries the meaning. Certification never
  creates a certified, not certified, verified, or admitted
  claim Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by certification alone.
  Inventing a certification dialect per section, and
  calling public-CA, panel-authority,
  operator-supplied, and peer certification the same
  attestation
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Certification is exactly one of: public-CA
  certification (domain names, issuer, chain, validity,
  auto-renewal); panel-authority certification
  (self-signed IP or server certificate, CA trust
  installation, regeneration); operator-supplied
  certification (custom pair, validation, backup,
  owner renewal); peer certification (tunnel TLS name,
  dialing-end trust, supplied or panel-made file); or
  internal certification declared as not certification
  (a cache or layout variable with no operator claim).
  Each variant states its subject, issuer, binding,
  validity, trust anchor, renewal, and revocation in
  the same declaration and is never a second badge,
  toast, or bare dash in certification clothing.
- **Certified, expired or revoked, and never certified
  are three facts.** Certified names a subject an issuer
  attests inside its validity window under a named trust
  anchor, expired or revoked names an attestation that
  no longer stands, and never certified names one no
  issuer has attested; expiring soon, untrusted,
  mismatched, conditionally certified, unreported, and
  not applicable are further distinct facts. Each is
  named in words and never collapsed into one badge,
  toast, dash, disabled control, or success signal. A
  certified subject is never merely present, running,
  enrolled, enabled, or newer, an uncertified subject
  is never promised from absence alone, and a qualified
  or eligible subject is never certified by adjacency,
  and a certified subject is never thereby qualified
  or eligible for a named pool or act.
- **Subject and issuer are stated in words, never a silent
  attestation.** Every surface names its subject, the issuer,
  the identity or key binding, the validity window,
  the trust anchor, the renewal owner, and the
  revocation path, in FA and EN where the surface does not
  already name them ("certified for this IP by the panel authority
  until the named expiry; install the CA once",
  "custom certificate expires on the named date;
  renewal is the operator's job"), and any badge or toast only
  reinforces the word. Issuer, binding, validity, trust, and
  renewal are Backend facts and are never decided by a
  browser timer, a version-string comparison, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never
  disagree about the subject, issuer, or result. The
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on
  certification where acting on the result disconnects,
  retires, excludes, or strands consumers — a pool
  exclusion, a revoked agent, a replaced artifact —
  states that fate, what survives, when the current
  thing stops, what renewal or restore exists, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the act is destructive, and
  never hides fate behind a generic confirm; a subject
  that merely remains certified states its standing with
  the same prominence, and no surface lets the operator
  discover loss of certification from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, issuer, or
  certification result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed evaluation or act names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review certification,
  renew or replace, re-check certification, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on certification states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Certified, not certified, never certified, conditionally certified, revoked,
  expired, unreported, and not applicable are different
  facts, each named in words; none is encoded only as
  0, an empty field, a missing row, a bare dash, a
  greyed card, a vanished toast, or a default the
  browser supplies. A changed certification
  issuer or trust anchor is never changed silently: the current
  issuer and the issuer that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no subject, never-certified, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  issuer, binding, validity, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, a certification result is
  never shown without its subject and issuer, and a
  secret beside a certification result is never certification text.
  Card, table, map, inspector, and event log carry the
  same subject, issuer, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Certification
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Certified, not certified, never certified, revoked, and expired states are
  never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject and issuer names
  and values stay one token isolated in `<bdi>` under
  Q4, subject and issuer words stay with them, and
  no mirroring reverses certified and not certified,
  subject and issuer, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by certification.
- **Certification keeps its identity and actions.** Each
  surface names its subject and issuer in words;
  certification, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside a certification result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** A certification result wraps
  with its surface without clipping subject, issuer,
  validity, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full certification list, never an omitted row alone.
  In forced-colors, subject and issuer identity and state survive
  in system colours and words; under reduced-motion,
  state changes still without moving content or
  implying a pass that did not happen.

## 4. Proposal gate

Every certification change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a version label, or direct labelling cannot
carry the meaning as well; the subject and issuer identity,
subject, issuer, binding, validity,
trust anchor, renewal, revocation, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the answer takes
effect; the variant and its control pattern and
certified/expired-or-revoked/never-certified standard; the surfaces and
sections affected; the subject, issuer, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; certification wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing certification to fake a pass,
hide a not certified subject, widen certification
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven
certification stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Certification proof, every change

Proof is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every certification answer actually takes effect with its
  declared variant and semantics: the declared
  subject, issuer, validity, and trust are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its subject,
  issuer, and validity; certified, expired or revoked, and never certified
  read in words, and empty, loading, and failed states
  are named, never a standing subject dressed as
  replaced, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act on certification is provably stated before
  commit with focus on Cancel, and a certified subject provably names its standing beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no certified/not certified, subject/issuer, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  issuer, validity, consequence, or action is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject, issuer, and validity read from words beside
  the certification; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; certification
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and a certification change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, certification transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never certification acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   certification treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected
   tallies are re-measured on the same denominators;
   screenshots are re-taken, never carried over from the
   old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Certification state and empty text follow
  the same standard; no certification word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A certification
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No certification change waives either
  gate; a destructive certification action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no certification
  surface labels a subject certified or
  not certified from an invented comparison, and no
  bulk-certification pattern is introduced under
  D1.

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
into one certification score. A certification change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, issuer, and identity in words, C4
issuer, validity, trust, and named states stated,
C5 direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics,
subject and issuer identity, certification validity and
named states, direction, and keyboard/touch/RTL/
forced-colors are partial because public-CA source,
days left, and expiry read in words while certified
names, serial, and chain never appear, self-signed
825-day life and CA installation are honest while CA
fingerprint and installed trust stay anonymous, custom
validation and backup are honest while issuer and
owner renewal stay unnamed, and peer trust is stated
while issuer, fingerprint, and validity are absent,
with unknown, loading, and failed collapsed into
absences and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CRT1 | Manager verdict adopting this certification process | Manager, UI/UX |
| CRT2 | One certification family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CRT3 | Subject, issuer, binding, validity, trust anchor, renewal, revocation, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| CRT4 | Subject, issuer, validity, and trust in words beside the subject, never a silent attestation or vanished toast | Frontend #1, QA |
| CRT5 | Unknown, loading, and failed certification states named, subject standing or not | Frontend #2, Backend |
| CRT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CRT7 | One control pattern per variant, consequence before commit, focus survival | Frontend #1, QA |
| CRT8 | Certification state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CRT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CRT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next diagnostic,
measurement, verification, or standing certification
change so variant, subject, issuer,
validity, trust, and renewal apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
