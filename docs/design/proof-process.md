# Proof process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (proof
presentation, naming, variants, prover and subject
identity, proposition, polarity, scope, and evidence presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every proof shown
to or acted on by an operator — whether a named
prover actually proves a named proposition about a named
subject, on named evidence, at a named time, inside a
named validity window: a signed release or artifact
proof, an endpoint capability or cleanup proof, a
certificate proof, and an agent or mesh state proof.
It is distinct from attestation, certification,
qualification, eligibility, candidate, permission,
consent, participation, membership, enrolment,
successor, and availability: attestation governs a
statement made by an attestor, certification an
identity or key binding, qualification assessment
against a standard, and consent permission to act,
while proof governs whether evidence is sufficient to
rely on a proposition — its exact wording, polarity
(proven or negated), scope and quantifier (this one,
each, both, all, or none), modality (must, may, will,
or never), prover, subject, method, evidence chain, verifier,
standard of proof, time, validity, result (proven,
disproven, or undetermined), and counterexample. A
proposition can be proven yet unproven, evidence can
be genuine yet insufficient, and a proof can establish
one scope while leaving another undetermined. A
private key or secret beside an proof result is
never proof text. It changes no surface,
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
| Proof presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared proof treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, proposition, prover, method, evidence, standard of proof, validity, verification, re-proof, withdrawal, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, proposition, prover, method,
evidence, standard of proof, validity, verification, re-proof, and withdrawal; UI/UX states
how that answer is presented, named, and reached.
Neither may invent the other's half: an proof
surface never states proven, disproven, undetermined, or
selected Backend did not publish, and no proof is
derived from a newer version string, a recommended tag,
a missing row, a primary button, an enabled control, or
a guess that available means proven.

## 2. Proof on merged `dev` today

No proof component ships, and sufficiency is rebuilt per
surface under competing words. Across the ten panel
script, markup, and style files checked on merged
`dev`, `proof` is zero, `prove` appears 13 times
(mostly inside other words), `proven` twice in code
comments, `evidence` once, and `witness`,
`demonstrat`, `assert`, `assertion`, `attestation`,
and `guarantee` zero, while `verify` appears 21 times,
`verified` 37, `unverified` 21, `check` 667,
`checksum` 4, `sha256` 7, `signature` 15, `signed`
49, `receipt` 6, `cleanup` 23, `certificate` 89,
`issuer` once, `fingerprint` 6, `claim` twice, and
`forced-colors` zero; whether a word names a signed
artifact proof, an endpoint cleanup proof, a
certificate proof, or a state proof is carried by
adjacency and local labels, and no surface names
proposition, prover, method, evidence chain, verifier,
standard of proof, scope, time, validity, result, and
counterexample beside the control or reading it stands
over.

Signed release and artifact proof is the most complete
grammar and still local. The update review honestly
states a checksum manifest and signature are verified
before install and a failed check refuses the update
(`app.js:5297`), the signed candidate is validated
field by field including a 64-hex SHA-256 with no URL
accepted (`app.js:4824-4829`), and manual artifact
upload honestly requires a base64 ed25519 signature
and says sha256 and ed25519 are verified before
anything is stored (`app.js:13878`, `14150`, `14166`).
Yet no surface names the prover, the exact proposition
proved, the trust anchor and method, when proof was
checked, how long it stands, or what counterexample,
withdrawal, or supersession would look like, so
proven, merely signed, signature-present-but-unverified,
and never proven share one review row and vanished
toasts.

Endpoint capability and cleanup proof is a second
grammar, proof each endpoint must supply itself. The
tunnel hint honestly says both endpoints must
advertise the Matrix capability with 1-20 forwarded
ports (`app.js:645`), the benchmark wizard honestly
requires consent from both endpoints with cleanup
acknowledged separately by each (`index.html:3109`),
names the consent, sampling, and cleanup-receipt
phases in words (`app.js:10195`), and honestly says
both endpoints confirmed cleanup only when that fact
holds and otherwise calls cleanup unverified
(`app.js:10216`). Yet no surface names when each
receipt was produced, what evidence backs it, what
standard makes it sufficient, how long it stands, or
whether a late, partial, or stale receipt still
counts, and a missing peer collapses to a bare dash
in the receipt line (`app.js:10217`), so proven,
one-sided, stale, and never proven share one hint
grammar and "both" can silently become "one".

Certificate proof is a third grammar, validity evidence
read as trust. The panel honestly names no
certificate, days left, and source
(`app.js:8047-8052`), honestly says its own authority
signs for the IP for 825 days and the CA is installed
once (`app.js:725-726`), and mesh words honestly
separate valid, expiring, expired, and no certificate
(`mesh.js:32-33`). Yet the proved names, issuer,
serial, fingerprint, not-before, exact verification
chain, and proof time never appear beside the result,
so proven, expiring, mismatched, and never proven
share one status line once the toast has gone.

Agent, mesh, and diagnosis proof is a fourth grammar,
a report or evidence list read as proof. Agent hints
honestly say online agents receive desired state and
relay commands while a revoked agent never reconnects
(`app.js:642`), the fleet subtitle honestly counts
versions and revoked agents in words (`app.js:3130`),
and a diagnosis honestly renders its evidence items
in words beside a suggested fix (`app.js:8490-8491`).
Yet no surface beside an agent or diagnosis names who
proved the state, by what method, against what
standard, when, for what scope, or what would count
as a counterexample, so proven, self-reported, stale,
and unreported are read as one card fact. `title=`
appears 114 times across the checked files, with no
declared rule for which proof explanation a surface
uses.

## 3. The proof contract

- **Proof must earn its proof.** An proof
  surface is presented only when it names a real,
  Backend-published subject, proposition, prover, method, evidence chain, verifier, standard of proof, scope,
  validity, verification, re-proof, withdrawal, and consequence,
  and a manager verdict records why that variant, rather
  than a state word, a version label, or direct
  labelling, carries the meaning. Proof never
  creates a proven, disproven, undetermined, or admitted
  proof Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by an proof alone.
  Inventing an proof dialect per section, and
  calling signed, capability-or-cleanup,
  certificate, and state proof the same
  proof
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Proof is exactly one of: signed proof
  (release or artifact, signature, checksum, refusal
  on failed check); endpoint proof (capability
  advertised or cleanup stated by each endpoint
  itself, separately); certificate proof (proven
  names, validity window, verification chain); state
  proof (agent or mesh state, evidence, proof time);
  or internal proof declared as not an proof (a cache or layout variable with no
  operator proof).
  Each variant states its subject, proposition, prover, method, evidence chain, verifier, standard of proof, scope,
  validity, verification, re-proof, and withdrawal in
  the same declaration and is never a second badge,
  toast, or bare dash in proof clothing.
- **Proven, disproven or withdrawn, and never proven
  are three facts.** Proven names a proposition established for a named
  subject and scope inside its validity window under a named trust
  anchor and standard, disproven or withdrawn names proof that
  no longer stands or a counterexample that defeats it, and never proven names one no
  prover has established; expiring soon, unverified,
  mismatched, conditionally proven, undetermined, unreported, and
  not applicable are further distinct facts. Each is
  named in words and never collapsed into one badge,
  toast, dash, disabled control, or success signal. A
  proven subject is never merely present, running,
  enrolled, enabled, or newer, an unproven subject
  is never promised from absence alone, and a qualified
  or eligible subject is never proven by adjacency,
  and a proven subject is never thereby qualified
  or eligible for a named pool or act.
- **Subject and prover are stated in words, never a silent
  proof.** Every surface names its subject, the prover,
  the proposition, the method, the evidence chain, the verifier, the standard of proof, the proof time,
  the validity window,
  the verification, the re-proof owner, and the
  withdrawal path, in FA and EN where the surface does not
  already name them ("signed proof verified for this
  artifact; prover, proposition, and standard named beside it",
  "cleanup proved by this endpoint at the named time;
  peer proof still missing"), and any badge or toast only
  reinforces the word. Prover, proposition, method, evidence, standard, validity, verification, and
  re-proof are Backend facts and are never decided by a
  browser timer, a version-string comparison, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never
  disagree about the subject, prover, or result. The
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on
  an proof where acting on the result disconnects,
  retires, excludes, or strands consumers — a pool
  exclusion, a revoked agent, a replaced artifact —
  states that fate, what survives, when the current
  thing stops, what re-proof or restore exists, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the act is destructive, and
  never hides fate behind a generic confirm; a subject
  that merely remains proven states its standing with
  the same prominence, and no surface lets the operator
  discover loss of a proof from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, prover, or
  proof result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed evaluation or act names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review proof,
  renew or replace, re-check proof, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on a proof states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Proven, disproven, never proven, conditionally proven, undetermined, withdrawn,
  expired, unreported, and not applicable are different
  facts, each named in words; none is encoded only as
  0, an empty field, a missing row, a bare dash, a
  greyed card, a vanished toast, or a default the
  browser supplies. A changed proof
  prover, method, or verification is never changed silently: the current
  prover and method and the prover and method that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no subject, never-proven, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  proposition, prover, method, evidence, standard, validity, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, an proof result is
  never shown without its subject, proposition, and prover, and a
  secret beside a proof result is never proof text.
  Card, table, map, inspector, and event log carry the
  same subject, proposition, prover, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Proof
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Proven, disproven, never proven, undetermined, withdrawn, and expired states are
  never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject and prover names
  and values stay one token isolated in `<bdi>` under
  Q4, subject and prover words stay with them, and
  no mirroring reverses proven and disproven,
  subject and prover, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by proof.
- **Proof keeps its identity and actions.** Each
  surface names its subject and prover in words;
  proof, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside an proof result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** An proof result wraps
  with its surface without clipping subject, prover,
  validity, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full proof list, never an omitted row alone.
  In forced-colors, subject and prover identity and state survive
  in system colours and words; under reduced-motion,
  state changes still without moving content or
  implying a pass that did not happen.

## 4. Proposal gate

Every proof change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a version label, or direct labelling cannot
carry the meaning as well; the subject and prover identity,
subject, prover, binding, validity,
verification anchor, re-proof, withdrawal, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the answer takes
effect; the variant and its control pattern and
proven/expired-or-revoked/never-proven standard; the surfaces and
sections affected; the subject, proposition, prover, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; proof wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing a proof to fake a pass,
hide an unproven subject, widen an proof
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven
proof stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Proof verification, every change

Proof is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every proof answer actually takes effect with its
  declared variant and semantics: the declared
  subject, proposition, prover, method, evidence, standard, validity, and verification are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its subject,
  prover, and validity; proven, disproven or withdrawn, and never proven
  read in words, and empty, loading, and failed states
  are named, never a standing subject dressed as
  replaced, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act on a proof is provably stated before
  commit with focus on Cancel, and an proven subject provably names its standing beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no proven/disproven, subject/prover, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  prover, validity, consequence, or action is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject, proposition, prover, and validity read from words beside
  the proof; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; proof
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and an proof change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, proof transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never proof acceptance, and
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
   proof treatment and the pilot surface in one pull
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
  are wired today. Proof state and empty text follow
  the same standard; no proof word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An proof
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No proof change waives either
  gate; a destructive proof action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no proof
  surface labels a subject proven or
  not proven from an invented comparison, and no
  bulk-proof pattern is introduced under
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
into one proof score. An proof change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, prover, and identity in words, C4
prover, method, standard, validity, trust, and named states stated,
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
prover and subject identity, proof,
evidence, validity and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
signature and checksum verification read in words while
prover, proposition, method, standard, and proof time never appear,
capability and cleanup receipts are honest per endpoint
while a missing peer is a bare dash, certificate source
and expiry read in words while proved names and chain
stay anonymous, and state and diagnosis words are honest while
method, standard, scope, and standing time are absent, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PRV1 | Manager verdict adopting this proof process | Manager, UI/UX |
| PRV2 | One proof family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PRV3 | Subject, proposition, prover, method, evidence chain, verifier, standard of proof, validity, verification, re-proof, withdrawal, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| PRV4 | Subject, proposition, prover, method, evidence, standard, validity, and verification in words beside the subject, never a silent proof or vanished toast | Frontend #1, QA |
| PRV5 | Unknown, loading, and failed proof states named, subject standing or not | Frontend #2, Backend |
| PRV6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PRV7 | One control pattern per variant, consequence before commit, focus survival | Frontend #1, QA |
| PRV8 | Proof state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PRV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PRV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next signed, endpoint,
certificate, or state proof
change so variant, subject, proposition, prover, method,
evidence, standard, validity, verification, and re-proof apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
