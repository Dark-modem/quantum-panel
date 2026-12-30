# Attestation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (attestation
presentation, naming, variants, attestor and subject
identity, claim and evidence presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every attestation claim shown
to or acted on by an operator — whether a named
attestor actually states a named claim about a named
subject, on named evidence, at a named time, inside a
named validity window: a signed release or artifact
statement, an endpoint cleanup receipt, a certificate
statement, and an agent or mesh verified-state report.
It is distinct from certification, qualification,
eligibility, candidate, permission, consent,
participation, membership, enrolment, successor, and
availability: certification governs an attestor binding
an identity or key, qualification governs assessment
against a standard, consent governs permission to act,
while attestation governs the statement itself — who
states it, about whom, claiming what, on what evidence,
when, valid until when, verified how, and how it is
withdrawn or superseded. A subject can be attested yet
not certified, qualified, or eligible, and certified
yet carry no attestation for the claim on screen. A
private key or secret beside an attestation result is
never attestation text. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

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
| Attestation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared attestation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, attestor, identity/key binding, validity, verification anchor, re-attestation, withdrawal, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, attestor, binding, validity,
verification anchor, re-attestation, and withdrawal; UI/UX states
how that answer is presented, named, and reached.
Neither may invent the other's half: a attestation
surface never states attested, not attested, verified, or
selected Backend did not publish, and no attestation is
derived from a newer version string, a recommended tag,
a missing row, a primary button, an enabled control, or
a guess that available means attested.

## 2. Attestation on merged `dev` today

No attestation component ships, and meaning is rebuilt
per surface under competing words. Across the twenty-one
panel script, markup, and style files checked on merged
`dev`, `attestation`, `attest`, `attested`, and
`statement` are all zero, while `signed` appears 49
times, `signature` 16, `verify` 32, `verified` 37,
`unverified` 21, `claim` 3, `evidence` once, `receipt`
6, `cleanup` 36, `consent` 6, `certificate` 89,
`attestor` once (as `issuer`), `fingerprint` 6,
`checksum` 4, and `forced-colors` zero; whether a word
names a signed artifact statement, an endpoint cleanup
receipt, a certificate statement, or a verified-state
report is carried by adjacency and local labels, and no
surface names attestor, subject, claim, evidence, time,
validity, verification, and withdrawal beside the
control or reading it stands over.

Signed release and artifact attestation is the most
complete grammar and still local. The update review
honestly states a checksum manifest and signature are
verified before install and a failed check refuses the
update (`app.js:5297`), manual artifact upload honestly
requires a base64 ed25519 signature (`app.js:13878`,
`14150`), and the signed candidate is validated field
by field including a 64-hex SHA-256 with no URL accepted
(`app.js:4824-4829`). Yet no surface names the attestor
whose statement the signature carries, the exact claim
signed, when it was made, how long it stands, or what
withdrawal or supersession would look like, so attested,
merely signed, signature-present-but-unverified, and
never attested share one review row and vanished toasts.

Endpoint cleanup-receipt attestation is a second
grammar, a statement each endpoint must make itself.
The benchmark wizard honestly requires consent from
both endpoints with cleanup acknowledged separately by
each (`index.html:3109`), names the consent, sampling,
and cleanup-receipt phases in words (`app.js:10195`),
renders each endpoint receipt beside its method
(`app.js:10217`), and honestly says both endpoints
confirmed cleanup only when that fact holds
(`app.js:10216`). Yet a missing peer collapses to a
bare dash in the receipt line, no surface names when
each statement was made, what evidence backs it, how
long it stands, or whether a late or partial receipt
still counts, so attested, one-sided, stale, and never
attested share one hint grammar.

Certificate attestation is a third grammar, a validity
statement read as trust. The panel honestly names no
certificate, days left, source, attestor fallback, and
expiry (`app.js:8047-8052`), honestly states its own
authority signs for the IP for 825 days with the CA
installed once (`app.js:725-726`), and honestly requires
a matching certificate and key validated before install
with the previous certificate kept as backup
(`app.js:727`). Yet the attested names, serial,
fingerprint, not-before, exact verification chain, and
statement time never appear beside the result, so
attested, expiring, mismatched, and never attested share
one status line once the toast has gone.

Agent and mesh verified-state attestation is a fourth
grammar, a report read as a statement. Mesh words
honestly separate valid, expiring, expired, and no
certificate (`mesh.js:32-33`), agent hints honestly say
online agents receive desired state and relay commands
while a revoked agent never reconnects (`app.js:642`),
and the fleet subtitle honestly counts versions and
revoked agents in words (`app.js:3130`). Yet no surface
beside an agent names who attests its state, on what
evidence, when the statement was made, or when it stops
standing, so attested, self-reported, stale, and
unreported are read as one card fact. `title=` appears
117 times across the checked files, with no declared
rule for which attestation explanation a surface uses.

## 3. The attestation contract

- **Attestation must earn its claim.** An attestation
  surface is presented only when it names a real,
  Backend-published subject, attestor, binding, validity,
  verification anchor, re-attestation, withdrawal, and consequence,
  and a manager verdict records why that variant, rather
  than a state word, a version label, or direct
  labelling, carries the meaning. Attestation never
  creates an attested, not attested, verified, or admitted
  claim Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by attestation alone.
  Inventing a attestation dialect per section, and
  calling signed-statement, receipt,
  certificate, and report attestation the same
  statement
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Attestation is exactly one of: signed-statement
  attestation (release or artifact, signature, checksum,
  refusal on failed check); receipt attestation (each
  endpoint states cleanup itself, separately);
  certificate attestation (attested names, validity
  window, verification chain); report attestation
  (agent or mesh verified state, evidence, statement
  time); or internal attestation declared as not
  attestation (a cache or layout variable with no
  operator claim).
  Each variant states its subject, attestor, binding,
  validity, verification anchor, re-attestation, and withdrawal in
  the same declaration and is never a second badge,
  toast, or bare dash in attestation clothing.
- **Attested, expired or revoked, and never attested
  are three facts.** Attested names a subject an attestor
  attests inside its validity window under a named trust
  anchor, expired or revoked names an attestation that
  no longer stands, and never attested names one no
  attestor has attested; expiring soon, untrusted,
  mismatched, conditionally attested, unreported, and
  not applicable are further distinct facts. Each is
  named in words and never collapsed into one badge,
  toast, dash, disabled control, or success signal. A
  attested subject is never merely present, running,
  enrolled, enabled, or newer, an unattested subject
  is never promised from absence alone, and a qualified
  or eligible subject is never attested by adjacency,
  and an attested subject is never thereby qualified
  or eligible for a named pool or act.
- **Subject and attestor are stated in words, never a silent
  attestation.** Every surface names its subject, the attestor,
  the claim, the evidence, the statement time,
  the validity window,
  the verification anchor, the re-attestation owner, and the
  withdrawal path, in FA and EN where the surface does not
  already name them ("signed statement verified for this
  artifact; attestor and claim named beside it",
  "cleanup attested by this endpoint at the named time;
  peer receipt still missing"), and any badge or toast only
  reinforces the word. Attestor, binding, validity, trust, and
  re-attestation are Backend facts and are never decided by a
  browser timer, a version-string comparison, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never
  disagree about the subject, attestor, or result. The
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on
  attestation where acting on the result disconnects,
  retires, excludes, or strands consumers — a pool
  exclusion, a revoked agent, a replaced artifact —
  states that fate, what survives, when the current
  thing stops, what re-attestation or restore exists, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the act is destructive, and
  never hides fate behind a generic confirm; a subject
  that merely remains attested states its standing with
  the same prominence, and no surface lets the operator
  discover loss of attestation from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, attestor, or
  attestation result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed evaluation or act names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review attestation,
  renew or replace, re-check attestation, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on attestation states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Attested, not attested, never attested, conditionally attested, revoked,
  expired, unreported, and not applicable are different
  facts, each named in words; none is encoded only as
  0, an empty field, a missing row, a bare dash, a
  greyed card, a vanished toast, or a default the
  browser supplies. A changed attestation
  attestor or verification anchor is never changed silently: the current
  attestor and the attestor that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no subject, never-attested, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  attestor, binding, validity, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, a attestation result is
  never shown without its subject and attestor, and a
  secret beside a attestation result is never attestation text.
  Card, table, map, inspector, and event log carry the
  same subject, attestor, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Attestation
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Attested, not attested, never attested, revoked, and expired states are
  never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject and attestor names
  and values stay one token isolated in `<bdi>` under
  Q4, subject and attestor words stay with them, and
  no mirroring reverses attested and not attested,
  subject and attestor, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by attestation.
- **Attestation keeps its identity and actions.** Each
  surface names its subject and attestor in words;
  attestation, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside a attestation result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** An attestation result wraps
  with its surface without clipping subject, attestor,
  validity, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full attestation list, never an omitted row alone.
  In forced-colors, subject and attestor identity and state survive
  in system colours and words; under reduced-motion,
  state changes still without moving content or
  implying a pass that did not happen.

## 4. Proposal gate

Every attestation change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a version label, or direct labelling cannot
carry the meaning as well; the subject and attestor identity,
subject, attestor, binding, validity,
verification anchor, re-attestation, withdrawal, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the answer takes
effect; the variant and its control pattern and
attested/expired-or-revoked/never-attested standard; the surfaces and
sections affected; the subject, attestor, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; attestation wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing attestation to fake a pass,
hide a not attested subject, widen attestation
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven
attestation stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Attestation proof, every change

Proof is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every attestation answer actually takes effect with its
  declared variant and semantics: the declared
  subject, attestor, validity, and trust are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its subject,
  attestor, and validity; attested, expired or revoked, and never attested
  read in words, and empty, loading, and failed states
  are named, never a standing subject dressed as
  replaced, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act on attestation is provably stated before
  commit with focus on Cancel, and an attested subject provably names its standing beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no attested/not attested, subject/attestor, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  attestor, validity, consequence, or action is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject, attestor, and validity read from words beside
  the attestation; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; attestation
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and a attestation change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, attestation transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never attestation acceptance, and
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
   attestation treatment and the pilot surface in one pull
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
  are wired today. Attestation state and empty text follow
  the same standard; no attestation word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An attestation
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No attestation change waives either
  gate; a destructive attestation action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no attestation
  surface labels a subject attested or
  not attested from an invented comparison, and no
  bulk-attestation pattern is introduced under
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
into one attestation score. An attestation change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, attestor, and identity in words, C4
attestor, validity, trust, and named states stated,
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
attestor and subject identity, attestation claim,
evidence, validity and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
signature and checksum verification read in words while
attestor, claim, and statement time never appear,
cleanup receipts are honest per endpoint while a
missing peer is a bare dash, certificate source and
expiry read in words while attested names and chain stay
anonymous, and verified-state words are honest while
evidence and standing time are absent, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ATT1 | Manager verdict adopting this attestation process | Manager, UI/UX |
| ATT2 | One attestation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ATT3 | Subject, attestor, binding, validity, verification anchor, re-attestation, withdrawal, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| ATT4 | Subject, attestor, validity, and trust in words beside the subject, never a silent attestation or vanished toast | Frontend #1, QA |
| ATT5 | Unknown, loading, and failed attestation states named, subject standing or not | Frontend #2, Backend |
| ATT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ATT7 | One control pattern per variant, consequence before commit, focus survival | Frontend #1, QA |
| ATT8 | Attestation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ATT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ATT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next signed-statement,
receipt, certificate, or report attestation
change so variant, subject, attestor,
validity, trust, and re-attestation apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
