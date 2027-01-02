# Assertion process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (assertion
presentation, naming, variants, asserter and subject
identity, proposition, polarity, scope, and evidence presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every assertion shown
to or acted on by an operator — whether a named
asserter actually asserts a named proposition about a named
subject, on named evidence, at a named time, inside a
named validity window: a signed release or artifact
assertion, an endpoint capability or cleanup assertion, a
certificate assertion, and an agent or mesh state assertion.
It is distinct from attestation, certification,
qualification, eligibility, candidate, permission,
consent, participation, membership, enrolment,
successor, and availability: attestation governs a
statement made by an attestor, certification an
identity or key binding, qualification assessment
against a standard, and consent permission to act,
while assertion governs a proposition presented as
true for reliance — its exact wording, polarity
(asserted or negated), scope and quantifier (this one,
each, both, all, or none), modality (must, may, will,
or never), asserter, subject, evidence, time, validity,
truth evaluation (holds, fails, or undetermined), and
counterexample. An assertion can be made yet
unattested, unverified, or false, and a true
proposition can stand unasserted on every surface. A
private key or secret beside an assertion result is
never assertion text. It changes no surface,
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
| Assertion presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared assertion treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, asserter, proposition, evidence, validity, verification, re-assertion, withdrawal, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, asserter, proposition,
evidence, validity, verification, re-assertion, and withdrawal; UI/UX states
how that answer is presented, named, and reached.
Neither may invent the other's half: an assertion
surface never states asserted, unasserted, verified, or
selected Backend did not publish, and no assertion is
derived from a newer version string, a recommended tag,
a missing row, a primary button, an enabled control, or
a guess that available means asserted.

## 2. Assertion on merged `dev` today

No assertion component ships, and meaning is rebuilt per
surface under competing words. Across the ten panel
script, markup, and style files checked on merged
`dev`, `assert` and `assertion` are both zero and
`claim` appears twice in code comments, while
`must` appears 108 times, `require` 65, `confirm`
159, `check` 668, `valid` 88, `invalid` 38, and
`proof` and `guarantee` zero, `signed`
appears 49 times, `signature` 15, `verified` 37,
`unverified` 21, `evidence` once, `receipt` 6,
`consent` 6, `certificate` 89, `capability` 3,
`advertis` twice, `report` 105, `desired` 9, `hello`
10, and `forced-colors` zero; whether a word names a
signed artifact assertion, an endpoint capability assertion, a
certificate assertion, or a state assertion is carried by
adjacency and local labels, and no surface names
asserter, subject, proposition, polarity, scope,
modality, evidence, time, validity, truth evaluation,
and counterexample beside the
control or reading it stands over.

Signed release and artifact assertion is the most complete
grammar and still local. The update review honestly
states a checksum manifest and signature are verified
before install and a failed check refuses the update
(`app.js:5297`), and the signed candidate is validated
field by field including a 64-hex SHA-256 with no URL
accepted (`app.js:4824-4829`). Yet no surface names
the asserter whose assertion the signature carries, the
exact content asserted, when it was made, how long it
stands, or what withdrawal or supersession would look
like, so asserted, merely signed, signature-present-
but-unverified, and never asserted share one review
row and vanished toasts.

Endpoint capability and cleanup assertion is a second
grammar, an assertion each endpoint must make itself. The
tunnel hint honestly says both endpoints must
advertise the Matrix capability with 1-20 forwarded
ports (`app.js:645`), the benchmark wizard honestly
requires consent from both endpoints with cleanup
acknowledged separately by each (`index.html:3109`),
names the consent, sampling, and cleanup-receipt
phases in words (`app.js:10195`), and honestly says
both endpoints confirmed cleanup only when that fact
holds (`app.js:10216`). Yet no surface names when
each capability or cleanup assertion was made, what
evidence backs it, how long it stands, or whether a
late, partial, or stale assertion still counts, and a
missing peer collapses to a bare dash in the receipt
line (`app.js:10217`), so asserted, one-sided, stale,
and never asserted share one hint grammar.

Certificate assertion is a third grammar, a validity assertion
read as trust. The panel honestly names no
certificate, days left, and source (`app.js:8047-8052`)
and mesh words honestly separate valid, expiring,
expired, and no certificate (`mesh.js:32-33`). Yet
the asserted names, issuer, serial, fingerprint,
not-before, exact verification chain, and assertion time
never appear beside the result, so asserted, expiring,
mismatched, and never asserted share one status line
once the toast has gone.

Agent and mesh state assertion is a fourth grammar, a
report read as an assertion. Agent hints honestly say
online agents receive desired state and relay commands
while a revoked agent never reconnects (`app.js:642`),
and the fleet subtitle honestly counts versions and
revoked agents in words (`app.js:3130`). Yet no
surface beside an agent names who assertions its state,
on what evidence, when the assertion was made, or when it
stops standing, so asserted, self-reported, stale, and
unreported are read as one card fact. `title=` appears
114 times across the checked files, with no declared
rule for which assertion explanation a surface uses.

## 3. The assertion contract

- **Assertion must earn its assertion.** An assertion
  surface is presented only when it names a real,
  Backend-published subject, asserter, proposition, polarity, scope, modality, evidence,
  validity, verification, re-assertion, withdrawal, and consequence,
  and a manager verdict records why that variant, rather
  than a state word, a version label, or direct
  labelling, carries the meaning. Assertion never
  creates an asserted, not asserted, verified, or admitted
  assertion Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by an assertion alone.
  Inventing an assertion dialect per section, and
  calling signed, capability-or-cleanup,
  certificate, and state assertion the same
  assertion
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Assertion is exactly one of: signed assertion
  (release or artifact, signature, checksum, refusal
  on failed check); endpoint assertion (capability
  advertised or cleanup stated by each endpoint
  itself, separately); certificate assertion (asserted
  names, validity window, verification chain); state
  assertion (agent or mesh state, evidence, assertion time);
  or internal assertion declared as not an assertion (a cache or layout variable with no
  operator assertion).
  Each variant states its subject, asserter, proposition, polarity, scope, modality,
  evidence, validity, verification, re-assertion, and withdrawal in
  the same declaration and is never a second badge,
  toast, or bare dash in assertion clothing.
- **Asserted, expired or withdrawn, and never asserted
  are three facts.** Asserted names a subject a asserter
  asserts an assertion about inside its validity window under a named trust
  anchor, expired or withdrawn names an assertion that
  no longer stands, and never asserted names one no
  asserter has made; expiring soon, unverified,
  mismatched, conditionally asserted, unreported, and
  not applicable are further distinct facts. Each is
  named in words and never collapsed into one badge,
  toast, dash, disabled control, or success signal. A
  asserted subject is never merely present, running,
  enrolled, enabled, or newer, an unasserted subject
  is never promised from absence alone, and a qualified
  or eligible subject is never asserted by adjacency,
  and a asserted subject is never thereby qualified
  or eligible for a named pool or act.
- **Subject and asserter are stated in words, never a silent
  assertion.** Every surface names its subject, the asserter,
  the proposition, the evidence, the assertion time,
  the validity window,
  the verification, the re-assertion owner, and the
  withdrawal path, in FA and EN where the surface does not
  already name them ("signed assertion verified for this
  artifact; asserter and content named beside it",
  "cleanup asserted by this endpoint at the named time;
  peer assertion still missing"), and any badge or toast only
  reinforces the word. Asserter, content, evidence, validity, verification, and
  re-assertion are Backend facts and are never decided by a
  browser timer, a version-string comparison, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never
  disagree about the subject, asserter, or result. The
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on
  an assertion where acting on the result disconnects,
  retires, excludes, or strands consumers — a pool
  exclusion, a revoked agent, a replaced artifact —
  states that fate, what survives, when the current
  thing stops, what re-assertion or restore exists, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the act is destructive, and
  never hides fate behind a generic confirm; a subject
  that merely remains asserted states its standing with
  the same prominence, and no surface lets the operator
  discover loss of an assertion from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, asserter, or
  assertion result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed evaluation or act names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review assertion,
  renew or replace, re-check assertion, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on an assertion states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Asserted, unasserted, never asserted, conditionally asserted, withdrawn,
  expired, unreported, and not applicable are different
  facts, each named in words; none is encoded only as
  0, an empty field, a missing row, a bare dash, a
  greyed card, a vanished toast, or a default the
  browser supplies. A changed assertion
  asserter or verification is never changed silently: the current
  asserter and the asserter that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no subject, never-asserted, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  asserter, proposition, evidence, validity, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, an assertion result is
  never shown without its subject and asserter, and a
  secret beside an assertion result is never assertion text.
  Card, table, map, inspector, and event log carry the
  same subject, asserter, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Assertion
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Asserted, unasserted, never asserted, withdrawn, and expired states are
  never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject and asserter names
  and values stay one token isolated in `<bdi>` under
  Q4, subject and asserter words stay with them, and
  no mirroring reverses asserted and unasserted,
  subject and asserter, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by assertion.
- **Assertion keeps its identity and actions.** Each
  surface names its subject and asserter in words;
  assertion, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside an assertion result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** An assertion result wraps
  with its surface without clipping subject, asserter,
  validity, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full assertion list, never an omitted row alone.
  In forced-colors, subject and asserter identity and state survive
  in system colours and words; under reduced-motion,
  state changes still without moving content or
  implying a pass that did not happen.

## 4. Proposal gate

Every assertion change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a version label, or direct labelling cannot
carry the meaning as well; the subject and asserter identity,
subject, asserter, binding, validity,
verification anchor, re-assertion, withdrawal, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the answer takes
effect; the variant and its control pattern and
asserted/expired-or-revoked/never-asserted standard; the surfaces and
sections affected; the subject, asserter, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; assertion wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing an assertion to fake a pass,
hide an unasserted subject, widen an assertion
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven
assertion stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Assertion proof, every change

Proof is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every assertion answer actually takes effect with its
  declared variant and semantics: the declared
  subject, asserter, content, evidence, validity, and verification are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its subject,
  asserter, and validity; asserted, expired or withdrawn, and never asserted
  read in words, and empty, loading, and failed states
  are named, never a standing subject dressed as
  replaced, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act on an assertion is provably stated before
  commit with focus on Cancel, and an asserted subject provably names its standing beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no asserted/unasserted, subject/asserter, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  asserter, validity, consequence, or action is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject, asserter, and validity read from words beside
  the assertion; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; assertion
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and an assertion change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, assertion transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never assertion acceptance, and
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
   assertion treatment and the pilot surface in one pull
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
  are wired today. Assertion state and empty text follow
  the same standard; no assertion word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An assertion
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  assertion.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No assertion change waives either
  gate; a destructive assertion action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no assertion
  surface labels a subject asserted or
  not asserted from an invented comparison, and no
  bulk-assertion pattern is introduced under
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
into one assertion score. An assertion change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, asserter, and identity in words, C4
asserter, validity, trust, and named states stated,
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
asserter and subject identity, assertion,
evidence, validity and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
signature and checksum verification read in words while
asserter, content, and assertion time never appear,
capability and cleanup assertions are honest per endpoint
while a missing peer is a bare dash, certificate source
and expiry read in words while asserted names and chain
stay anonymous, and state words are honest while
evidence and standing time are absent, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or
sign-off is asserted.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| AST1 | Manager verdict adopting this assertion process | Manager, UI/UX |
| AST2 | One assertion family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| AST3 | Subject, asserter, proposition, evidence, validity, verification, re-assertion, withdrawal, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| AST4 | Subject, asserter, content, evidence, validity, and verification in words beside the subject, never a silent assertion or vanished toast | Frontend #1, QA |
| AST5 | Unknown, loading, and failed assertion states named, subject standing or not | Frontend #2, Backend |
| AST6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| AST7 | One control pattern per variant, consequence before commit, focus survival | Frontend #1, QA |
| AST8 | Assertion state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| AST9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| AST10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next signed, endpoint,
certificate, or state assertion
change so variant, subject, asserter,
content, evidence, validity, verification, and re-assertion apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
