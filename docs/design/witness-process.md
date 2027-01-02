# Witness process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (witness
presentation, naming, variants, witness and subject
identity, proposition, independence, scope, and completeness, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every witness relied on by an operator — which named observer actually observed a named proposition about a named subject, by what observation method, independently of whom, at what time, and inside what validity window: diagnosis witness, signed release or artifact witness, endpoint capability or cleanup witness, and certificate or agent/mesh state witness.
It is distinct from attestation, certification,
qualification, eligibility, candidate, permission,
consent, participation, membership, enrolment,
successor, and availability: attestation governs a
statement made by an attestor, certification an
identity or key binding, qualification assessment
against a standard, and consent permission to act,
while witness governs the observer — its exact identity, independence, conflicts, observation method, subject, proposition, polarity, scope and quantifier (this one, each, both, all, or none), observed time, freshness, validity, corroboration, recusal, and what it did not observe. A witness can be genuine yet conflicted, current yet self-reporting, and complete for one scope while silent on another; absence of a witness is never proof of absence unless the observation denominator is named, and two witnesses sharing one source are never independent corroboration. A private key or secret beside the witness result is never witness text. It changes no surface,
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
| Witness presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared witness treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, proposition, witness identity, independence, conflicts, observation method, corroboration, validity, verification, re-observation, recusal, withdrawal, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, proposition, witness identity, independence, conflicts, observation method,
corroboration, validity, verification, re-observation, recusal, and withdrawal; UI/UX states
how that answer is presented, named, and reached.
Neither may invent the other's half: the witness
surface never states witnessed, contradicted, undetermined, or
selected Backend did not publish, and no witness is
derived from a newer version string, a recommended tag,
a missing row, a primary button, an enabled control, or
a guess that available means witnessed.

## 2. Witness on merged `dev` today

No witness component ships, and who observed what is rebuilt per surface under competing words.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `evidence` appears once
— the reverse-path diagnosis list at `app.js:8490` —
while `witness` and `attestation` are zero, `proof`
zero, `prove` 13 times (mostly inside other words),
`proven` twice in code comments, `claim` 3, `verify`
32, `verified` 37, `unverified` 21, `check` 700,
`checksum` 4, `sha256` 7, `signature` 16, `signed`
49, `receipt` 6, `cleanup` 36, `certificate` 89,
`issuer` once, `fingerprint` 6, `diagnos` 63, and
`forced-colors` zero; whether the observer is a diagnosis, a signed artifact check, an endpoint receipt,
a certificate reading, or a state report is carried by
adjacency and local labels, and no surface names witness identity,
independence, conflicts, observation method, subject,
proposition, scope, observed time, freshness,
corroboration, recusal, and what the witness did not
observe beside the control or reading it stands over.

Diagnosis is the only named witness grammar and still
local. A reverse-path diagnosis honestly renders its
Backend evidence items in words beside verdict,
confidence, check time, and a suggested fix
(`app.js:8488-8501`), and dry-run and apply honestly
separate plan from result. Yet each item is an opaque
string: no surface names its witness, observation method,
observed time, scope, denominator, freshness, or
whether missing items mean none found or none observed,
so corroborating, contradicting, stale, and unobserved
material share one hint list. Signed release and
artifact witness is the most complete unnamed
grammar and still local. The update review honestly
states a checksum manifest and signature are verified
before install and a failed check refuses the update
(`app.js:5297`), the signed candidate is validated
field by field including a 64-hex SHA-256 with no URL
accepted (`app.js:4824-4829`), and manual artifact
upload honestly requires a base64 ed25519 signature
and says sha256 and ed25519 are verified before
anything is stored (`app.js:13878`, `14150`, `14166`).
Yet no surface names the witness, the exact proposition
witnessed, the trust anchor and method, when it was
observed, how long it stands, or what counterexample,
withdrawal, or supersession would look like, so
witnessed, merely signed, signature-present-but-unverified,
and never witnessed share one review row and vanished
toasts.

Endpoint capability and cleanup witness is a second
grammar, witness each endpoint must supply itself. The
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
receipt was produced, which witness backs it, what
standard makes it sufficient, how long it stands, or
whether a late, partial, or stale receipt still
counts, and a missing peer collapses to a bare dash
in the receipt line (`app.js:10217`), so witnessed,
one-sided, stale, and never witnessed share one hint
grammar and "both" can silently become "one".

Certificate witness is a third grammar, validity witness
read as trust. The panel honestly names no
certificate, days left, and witness
(`app.js:8047-8052`), honestly says its own authority
signs for the IP for 825 days and the CA is installed
once (`app.js:725-726`), and mesh words honestly
separate valid, expiring, expired, and no certificate
(`mesh.js:32-33`). Yet the certified names, issuer,
serial, fingerprint, not-before, exact verification
chain, and collection time never appear beside the result,
so witnessed, expiring, mismatched, and never witnessed
share one status line once the toast has gone.

Agent and mesh state witness is a fourth grammar,
a report read as witness. Agent hints
honestly say online agents receive desired state and
relay commands while a revoked agent never reconnects
(`app.js:642`), the fleet subtitle honestly counts
versions and revoked agents in words (`app.js:3130`),
Yet no surface beside an agent names who
reported the state, by what method, against what
standard, when, for what scope, or what would count
as a counterexample, so witnessed, self-reported, stale,
and unreported are read as one card fact. `title=`
appears 117 times across the checked files, with no
declared rule for which witness explanation a surface
uses.

## 3. The witness contract

- **Witness must earn its place.** The witness
  surface is presented only when it names a real,
  Backend-published subject, proposition, witness, method, independence chain, verifier, corroboration standard, scope,
  validity, verification, re-observation, withdrawal, and consequence,
  and a manager verdict records why that variant, rather
  than a state word, a version label, or direct
  labelling, carries the meaning. Witness never
  creates a witnessed, contradicted, undetermined, or admitted
  witness Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by the witness alone.
  Inventing the witness dialect per section, and
  calling diagnosis, signed, capability-or-cleanup,
  certificate, and state witness the same
  witness
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Witness is exactly one of: diagnosis witness
  (named items beside a verdict and suggested fix,
  denominator and collection time stated); signed witness
  (release or artifact, signature, checksum, refusal
  on failed check); endpoint witness (capability
  advertised or cleanup stated by each endpoint
  itself, separately); certificate witness (certified
  names, validity window, verification chain); state
  witness (agent or mesh state, witness report, collection time);
  or internal material declared as not witness (a cache or layout variable with no
  operator witness).
  Each variant states its subject, proposition, witness, method, independence chain, verifier, corroboration standard, scope,
  validity, verification, re-observation, and withdrawal in
  the same declaration and is never a second badge,
  toast, or bare dash in witness clothing.
- **Witnessed, contradicted or withdrawn, and never witnessed
  are three facts.** Witnessed names a proposition established for a named
  subject and scope inside its validity window under a named trust
  anchor and standard, contradicted or withdrawn names witness that
  no longer stands or a counterexample that defeats it, and never witnessed names one no
  witness has established; expiring soon, unverified,
  mismatched, conditionally witnessed, undetermined, unreported, and
  not applicable are further distinct facts. Each is
  named in words and never collapsed into one badge,
  toast, dash, disabled control, or success signal. A
  witnessed subject is never merely present, running,
  enrolled, enabled, or newer, an unwitnessed subject
  is never promised from absence alone, and a qualified
  or eligible subject is never witnessed by adjacency,
  and a witnessed subject is never thereby qualified
  or eligible for a named pool or act.
- **Subject and witness are stated in words, never a silent
  witness.** Every surface names its subject, the witness,
  the proposition, the method, the independence chain, the verifier, the corroboration standard, the collection time,
  the validity window,
  the verification, the re-observation owner, and the
  withdrawal path, in FA and EN where the surface does not
  already name them ("signed witness verified for this
  artifact; witness, proposition, and standard named beside it",
  "cleanup receipt from this endpoint at the named time;
  peer witness still missing"), and any badge or toast only
  reinforces the word. Witness, proposition, method, independence, standard, validity, verification, and
  re-observation are Backend facts and are never decided by a
  browser timer, a version-string comparison, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never
  disagree about the subject, witness, or result. The
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on
  the witness where acting on the result disconnects,
  retires, excludes, or strands consumers — a pool
  exclusion, a revoked agent, a replaced artifact —
  states that fate, what survives, when the current
  thing stops, what re-observation or restore exists, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the act is destructive, and
  never hides fate behind a generic confirm; a subject
  that merely remains witnessed states its standing with
  the same prominence, and no surface lets the operator
  discover loss of the witness from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, witness, or
  witness result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed evaluation or act names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review witness,
  renew or replace, re-check witness, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on the witness states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Witnessed, contradicted, never witnessed, conditionally witnessed, undetermined, withdrawn,
  expired, unreported, and not applicable are different
  facts, each named in words; none is encoded only as
  0, an empty field, a missing row, a bare dash, a
  greyed card, a vanished toast, or a default the
  browser supplies. A changed witness
  witness, method, or verification is never changed silently: the current
  witness and method and the witness and method that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no subject, never-witnessed, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  proposition, witness, method, independence, standard, validity, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, the witness result is
  never shown without its subject, proposition, and witness, and a
  secret beside the witness result is never witness text.
  Card, table, map, inspector, and event log carry the
  same subject, proposition, witness, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Witness
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Witnessed, contradicted, never witnessed, undetermined, withdrawn, and expired states are
  never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject and witness names
  and values stay one token isolated in `<bdi>` under
  Q4, subject and witness words stay with them, and
  no mirroring reverses witnessed and contradicted,
  subject and witness, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by witness.
- **Witness keeps its identity and actions.** Each
  surface names its subject and witness in words;
  witness, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside the witness result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** The witness result wraps
  with its surface without clipping subject, witness,
  validity, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full witness list, never an omitted row alone.
  In forced-colors, subject and witness identity and state survive
  in system colours and words; under reduced-motion,
  state changes still without moving content or
  implying a pass that did not happen.

## 4. Proposal gate

Every witness change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a version label, or direct labelling cannot
carry the meaning as well; the subject and witness identity,
subject, witness, binding, validity,
verification anchor, re-observation, withdrawal, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the answer takes
effect; the variant and its control pattern and
witnessed/expired-or-revoked/never-witnessed standard; the surfaces and
sections affected; the subject, proposition, witness, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; witness wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing the witness to fake a pass,
hide an unwitnessed subject, widen the witness
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unwitnessed
claim stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Witness verification, every change

Witness is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every witness answer actually takes effect with its
  declared variant and semantics: the declared
  subject, proposition, witness, method, independence, standard, validity, and verification are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its subject,
  witness, and validity; witnessed, contradicted or withdrawn, and never witnessed
  read in words, and empty, loading, and failed states
  are named, never a standing subject dressed as
  replaced, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act on the witness is provably stated before
  commit with focus on Cancel, and a witnessed subject provably names its standing beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no witnessed/contradicted, subject/witness, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  witness, validity, consequence, or action is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject, proposition, witness, and validity read from words beside
  the witness; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; witness
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and the witness change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, witness transitions still without
  moving content.

A surface that cannot be verified is recorded as unverified
with its owner and next step, never rounded up to a
pass. Green CI alone is never witness acceptance, and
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
   witness treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted witness of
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
  keys and exact FA/EN text of #77 are the single witness
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after witness of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Witness state and empty text follow
  the same standard; no witness word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The witness
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No witness change waives either
  gate; a destructive witness action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA witness, so no witness
  surface labels a subject witnessed or
  not witnessed from an invented comparison, and no
  bulk-witness pattern is introduced under
  D1.

## 8. Denominators — kept separate, never summed

| Denominator | Current merged-witness tally |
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
into one witness score. The witness change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, witness, and identity in words, C4
witness, method, standard, validity, trust, and named states stated,
C5 direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot witness.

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
witness and subject identity, witness,
witness, validity and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
diagnosis items and signature/checksum verification read in words while
witness, proposition, method, denominator, and collection time never appear,
capability and cleanup receipts are honest per endpoint
while a missing peer is a bare dash, certificate witness
and expiry read in words while certified names and chain
stay anonymous, and state and diagnosis words are honest while
method, standard, scope, and standing time are absent, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
witness fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| WTN1 | Manager verdict adopting this witness process | Manager, UI/UX |
| WTN2 | One witness family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| WTN3 | Subject, proposition, witness, method, independence chain, verifier, corroboration standard, validity, verification, re-observation, withdrawal, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| WTN4 | Subject, proposition, witness, method, independence, standard, validity, and verification in words beside the subject, never a silent witness or vanished toast | Frontend #1, QA |
| WTN5 | Unknown, loading, and failed witness states named, subject standing or not | Frontend #2, Backend |
| WTN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| WTN7 | One control pattern per variant, consequence before commit, focus survival | Frontend #1, QA |
| WTN8 | Witness state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| WTN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| WTN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next diagnosis, signed, endpoint,
certificate, or state witness
change so variant, subject, proposition, witness, method,
witness, standard, validity, verification, and re-observation apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
