# Evidence process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (evidence
presentation, naming, variants, source and subject
identity, proposition, provenance, scope, and completeness, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every evidence item shown
to or acted on by an operator — what named source actually supports a named proposition about a named subject, by what collection method, at what time, and inside what validity window: diagnosis evidence, signed release or artifact evidence, endpoint capability or cleanup evidence, and certificate or agent/mesh state evidence.
It is distinct from attestation, certification,
qualification, eligibility, candidate, permission,
consent, participation, membership, enrolment,
successor, and availability: attestation governs a
statement made by an attestor, certification an
identity or key binding, qualification assessment
against a standard, and consent permission to act,
while evidence governs the material offered in support — its exact item, source, provenance, collection method, subject, proposition, polarity, scope and quantifier (this one, each, both, all, or none), observed time, freshness, validity, integrity, completeness, and what it does not establish. Evidence can be genuine yet insufficient, current yet irrelevant, and complete for one scope while silent on another; absence of evidence is never evidence of absence unless the collection denominator is named. A private key or secret beside the evidence result is never evidence text. It changes no surface,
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
| Evidence presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared evidence treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, proposition, source, provenance, collection method, evidence item, completeness, validity, verification, recollection, withdrawal, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, proposition, source, provenance, collection method,
evidence item, completeness, validity, verification, recollection, and withdrawal; UI/UX states
how that answer is presented, named, and reached.
Neither may invent the other's half: the evidence
surface never states supported, contradicted, undetermined, or
selected Backend did not publish, and no evidence is
derived from a newer version string, a recommended tag,
a missing row, a primary button, an enabled control, or
a guess that available means supported.

## 2. Evidence on merged `dev` today

No evidence component ships, and material offered in
support is rebuilt per surface under competing words.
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
`forced-colors` zero; whether material names diagnosis
evidence, a signed artifact check, an endpoint receipt,
a certificate reading, or a state report is carried by
adjacency and local labels, and no surface names item,
source, provenance, collection method, subject,
proposition, scope, observed time, freshness,
completeness, integrity, and what the material does not
establish beside the control or reading it stands over.

Diagnosis evidence is the only named grammar and still
local. A reverse-path diagnosis honestly renders its
Backend evidence items in words beside verdict,
confidence, check time, and a suggested fix
(`app.js:8488-8501`), and dry-run and apply honestly
separate plan from result. Yet each item is an opaque
string: no surface names its source, collection method,
observed time, scope, denominator, freshness, or
whether missing items mean none found or none collected,
so supporting, contradicting, stale, and uncollected
material share one hint list. Signed release and
artifact evidence is the most complete unnamed
grammar and still local. The update review honestly
states a checksum manifest and signature are verified
before install and a failed check refuses the update
(`app.js:5297`), the signed candidate is validated
field by field including a 64-hex SHA-256 with no URL
accepted (`app.js:4824-4829`), and manual artifact
upload honestly requires a base64 ed25519 signature
and says sha256 and ed25519 are verified before
anything is stored (`app.js:13878`, `14150`, `14166`).
Yet no surface names the source, the exact proposition
supported, the trust anchor and method, when evidence was
checked, how long it stands, or what counterexample,
withdrawal, or supersession would look like, so
supported, merely signed, signature-present-but-unverified,
and never supported share one review row and vanished
toasts.

Endpoint capability and cleanup evidence is a second
grammar, evidence each endpoint must supply itself. The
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
in the receipt line (`app.js:10217`), so supported,
one-sided, stale, and never supported share one hint
grammar and "both" can silently become "one".

Certificate evidence is a third grammar, validity evidence
read as trust. The panel honestly names no
certificate, days left, and source
(`app.js:8047-8052`), honestly says its own authority
signs for the IP for 825 days and the CA is installed
once (`app.js:725-726`), and mesh words honestly
separate valid, expiring, expired, and no certificate
(`mesh.js:32-33`). Yet the certified names, issuer,
serial, fingerprint, not-before, exact verification
chain, and collection time never appear beside the result,
so supported, expiring, mismatched, and never supported
share one status line once the toast has gone.

Agent and mesh state evidence is a fourth grammar,
a report read as evidence. Agent hints
honestly say online agents receive desired state and
relay commands while a revoked agent never reconnects
(`app.js:642`), the fleet subtitle honestly counts
versions and revoked agents in words (`app.js:3130`),
Yet no surface beside an agent names who
reported the state, by what method, against what
standard, when, for what scope, or what would count
as a counterexample, so supported, self-reported, stale,
and unreported are read as one card fact. `title=`
appears 117 times across the checked files, with no
declared rule for which evidence explanation a surface
uses.

## 3. The evidence contract

- **Evidence must earn its place.** The evidence
  surface is presented only when it names a real,
  Backend-published subject, proposition, source, method, provenance chain, verifier, sufficiency standard, scope,
  validity, verification, recollection, withdrawal, and consequence,
  and a manager verdict records why that variant, rather
  than a state word, a version label, or direct
  labelling, carries the meaning. Evidence never
  creates a supported, contradicted, undetermined, or admitted
  evidence Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by the evidence alone.
  Inventing the evidence dialect per section, and
  calling diagnosis, signed, capability-or-cleanup,
  certificate, and state evidence the same
  evidence
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Evidence is exactly one of: diagnosis evidence
  (named items beside a verdict and suggested fix,
  denominator and collection time stated); signed evidence
  (release or artifact, signature, checksum, refusal
  on failed check); endpoint evidence (capability
  advertised or cleanup stated by each endpoint
  itself, separately); certificate evidence (certified
  names, validity window, verification chain); state
  evidence (agent or mesh state, source report, collection time);
  or internal material declared as not evidence (a cache or layout variable with no
  operator evidence).
  Each variant states its subject, proposition, source, method, provenance chain, verifier, sufficiency standard, scope,
  validity, verification, recollection, and withdrawal in
  the same declaration and is never a second badge,
  toast, or bare dash in evidence clothing.
- **Supported, contradicted or withdrawn, and never supported
  are three facts.** Supported names a proposition established for a named
  subject and scope inside its validity window under a named trust
  anchor and standard, contradicted or withdrawn names evidence that
  no longer stands or a counterexample that defeats it, and never supported names one no
  source has established; expiring soon, unverified,
  mismatched, conditionally supported, undetermined, unreported, and
  not applicable are further distinct facts. Each is
  named in words and never collapsed into one badge,
  toast, dash, disabled control, or success signal. A
  supported subject is never merely present, running,
  enrolled, enabled, or newer, an unsupported subject
  is never promised from absence alone, and a qualified
  or eligible subject is never supported by adjacency,
  and a supported subject is never thereby qualified
  or eligible for a named pool or act.
- **Subject and source are stated in words, never a silent
  evidence.** Every surface names its subject, the source,
  the proposition, the method, the provenance chain, the verifier, the sufficiency standard, the collection time,
  the validity window,
  the verification, the recollection owner, and the
  withdrawal path, in FA and EN where the surface does not
  already name them ("signed evidence verified for this
  artifact; source, proposition, and standard named beside it",
  "cleanup receipt from this endpoint at the named time;
  peer evidence still missing"), and any badge or toast only
  reinforces the word. Source, proposition, method, evidence, standard, validity, verification, and
  recollection are Backend facts and are never decided by a
  browser timer, a version-string comparison, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never
  disagree about the subject, source, or result. The
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on
  the evidence where acting on the result disconnects,
  retires, excludes, or strands consumers — a pool
  exclusion, a revoked agent, a replaced artifact —
  states that fate, what survives, when the current
  thing stops, what recollection or restore exists, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the act is destructive, and
  never hides fate behind a generic confirm; a subject
  that merely remains supported states its standing with
  the same prominence, and no surface lets the operator
  discover loss of the evidence from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, source, or
  evidence result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed evaluation or act names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review evidence,
  renew or replace, re-check evidence, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on the evidence states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Supported, contradicted, never supported, conditionally supported, undetermined, withdrawn,
  expired, unreported, and not applicable are different
  facts, each named in words; none is encoded only as
  0, an empty field, a missing row, a bare dash, a
  greyed card, a vanished toast, or a default the
  browser supplies. A changed evidence
  source, method, or verification is never changed silently: the current
  source and method and the source and method that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no subject, never-supported, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  proposition, source, method, evidence, standard, validity, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, the evidence result is
  never shown without its subject, proposition, and source, and a
  secret beside the evidence result is never evidence text.
  Card, table, map, inspector, and event log carry the
  same subject, proposition, source, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Evidence
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Supported, contradicted, never supported, undetermined, withdrawn, and expired states are
  never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject and source names
  and values stay one token isolated in `<bdi>` under
  Q4, subject and source words stay with them, and
  no mirroring reverses supported and contradicted,
  subject and source, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by evidence.
- **Evidence keeps its identity and actions.** Each
  surface names its subject and source in words;
  evidence, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside the evidence result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** The evidence result wraps
  with its surface without clipping subject, source,
  validity, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full evidence list, never an omitted row alone.
  In forced-colors, subject and source identity and state survive
  in system colours and words; under reduced-motion,
  state changes still without moving content or
  implying a pass that did not happen.

## 4. Proposal gate

Every evidence change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a version label, or direct labelling cannot
carry the meaning as well; the subject and source identity,
subject, source, binding, validity,
verification anchor, recollection, withdrawal, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the answer takes
effect; the variant and its control pattern and
supported/expired-or-revoked/never-supported standard; the surfaces and
sections affected; the subject, proposition, source, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; evidence wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing the evidence to fake a pass,
hide an unsupported subject, widen the evidence
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unsupported
claim stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Evidence verification, every change

Evidence is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every evidence answer actually takes effect with its
  declared variant and semantics: the declared
  subject, proposition, source, method, evidence, standard, validity, and verification are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its subject,
  source, and validity; supported, contradicted or withdrawn, and never supported
  read in words, and empty, loading, and failed states
  are named, never a standing subject dressed as
  replaced, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act on the evidence is provably stated before
  commit with focus on Cancel, and a supported subject provably names its standing beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no supported/contradicted, subject/source, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  source, validity, consequence, or action is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject, proposition, source, and validity read from words beside
  the evidence; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; evidence
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and the evidence change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, evidence transitions still without
  moving content.

A surface that cannot be verified is recorded as unverified
with its owner and next step, never rounded up to a
pass. Green CI alone is never evidence acceptance, and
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
   evidence treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted evidence of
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
  after evidence of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Evidence state and empty text follow
  the same standard; no evidence word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The evidence
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No evidence change waives either
  gate; a destructive evidence action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no evidence
  surface labels a subject supported or
  not supported from an invented comparison, and no
  bulk-evidence pattern is introduced under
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
into one evidence score. The evidence change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, source, and identity in words, C4
source, method, standard, validity, trust, and named states stated,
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
source and subject identity, evidence,
evidence, validity and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
diagnosis items and signature/checksum verification read in words while
source, proposition, method, denominator, and collection time never appear,
capability and cleanup receipts are honest per endpoint
while a missing peer is a bare dash, certificate source
and expiry read in words while certified names and chain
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
| EVD1 | Manager verdict adopting this evidence process | Manager, UI/UX |
| EVD2 | One evidence family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| EVD3 | Subject, proposition, source, method, provenance chain, verifier, sufficiency standard, validity, verification, recollection, withdrawal, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| EVD4 | Subject, proposition, source, method, evidence, standard, validity, and verification in words beside the subject, never a silent evidence or vanished toast | Frontend #1, QA |
| EVD5 | Unknown, loading, and failed evidence states named, subject standing or not | Frontend #2, Backend |
| EVD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| EVD7 | One control pattern per variant, consequence before commit, focus survival | Frontend #1, QA |
| EVD8 | Evidence state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| EVD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| EVD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next diagnosis, signed, endpoint,
certificate, or state evidence
change so variant, subject, proposition, source, method,
evidence, standard, validity, verification, and recollection apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
