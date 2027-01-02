# Corroboration process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (corroboration
presentation, naming, variants, source and subject
identity, proposition, independence, scope, and completeness, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every corroboration relied on by an operator — which named independent sources agree on the same named proposition about a named subject, by what methods, at what times, against what denominator and agreement standard, and which sources dissent, are stale, or have not reported: diagnosis corroboration, signed release or artifact corroboration, endpoint capability or cleanup corroboration, three-way count corroboration, and peer or agent/mesh state corroboration.
It is distinct from attestation, certification,
qualification, eligibility, candidate, permission,
consent, participation, membership, enrolment,
successor, and availability: attestation governs a
statement made by an attestor, certification an
identity or key binding, qualification assessment
against a standard, and consent permission to act,
while corroboration governs agreement itself — the exact proposition, each source identity and independence chain, method, polarity, scope and quantifier (this one, each, both, all, or none), observation times and their alignment, denominator, agreement standard, dissent, and what no source observed. Sources can agree because they copied one another, agree on a stale proposition, or agree completely for one scope while silent on another; absence of corroboration is never proof of absence unless the reporting denominator is named, and two readings sharing one source, cache, feed, or derivation are never independent corroboration. A private key or secret beside the corroboration result is never corroboration text. It changes no surface,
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
| Corroboration presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared corroboration treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, proposition, source identities, independence chains, conflicts, methods, denominator, agreement standard, dissent, validity, verification, re-check, withdrawal, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, proposition, source identities, independence chains, conflicts, methods, denominator, agreement standard, dissent, validity, verification, re-check, and withdrawal; UI/UX states
how that answer is presented, named, and reached.
Neither may invent the other's half: the corroboration
surface never states corroborated, contradicted, undetermined, or
selected Backend did not publish, and no corroboration is
derived from a newer version string, a recommended tag,
a missing row, a primary button, an enabled control, or
a guess that available means corroborated.

## 2. Corroboration on merged `dev` today

No corroboration component ships, and agreement between
sources is rebuilt per surface under competing words.
Across the twenty-one panel script, markup, and style
files checked on merged `dev` at `f662e58`,
`corroborat` and `witness` are zero and `evidence`
appears once — the reverse-path diagnosis list at
`app.js:8490` — while `attestation` and `proof` are
zero, `claim` appears 3 times, `verify` 32, `verified`
37, `unverified` 21, `check` 700, `checksum` 4,
`sha256` 7, `signature` 16, `signed` 49, `receipt` 6,
`cleanup` 36, `certificate` 89, `issuer` once,
`fingerprint` 6, `diagnos` 63, `independent` 8,
`agree` 2, `confirm` 164, `both` 150, `peer` 739,
`source` 96, and `forced-colors` zero; whether
agreement comes from diagnosis items, a checksum plus
a signature, two endpoint receipts, three counts, or a
peer ping beside a sync flag is carried by adjacency
and local labels, and no surface names each source,
its independence chain, method, proposition, scope,
observation time, denominator, agreement standard, and
dissent beside the control or reading it stands over.

Diagnosis is the only named evidence grammar and still
local. A reverse-path diagnosis honestly renders its
Backend evidence items in words beside verdict,
confidence, check time, and a suggested fix
(`app.js:8488-8501`), and dry-run and apply honestly
separate plan from result. Yet each item is an opaque
string: no surface names its source, whether items are
independent or derived from one reading, their times,
scope, denominator, or whether missing items mean none
found or none collected, so corroborating,
contradicting, stale, and uncollected material share
one hint list and a longer list can silently read as
stronger agreement. Signed release and artifact checks
are the most complete unnamed grammar and still local.
The update review honestly states a checksum manifest
and signature are verified before install and a failed
check refuses the update (`app.js:5297`), the signed
candidate is validated field by field including a
64-hex SHA-256 with no URL accepted
(`app.js:4824-4829`), and manual artifact upload
honestly requires a base64 ed25519 signature and says
sha256 and ed25519 are verified before anything is
stored (`app.js:13878`, `14150`, `14166`). Yet no
surface separates what the digest corroborates (these
bytes) from what the signature corroborates (this
signer), names either trust anchor or observation
time, or says how long agreement stands, so
corroborated, merely signed, digest-matched but
signer-unverified, and never checked share one review
row and vanished toasts.

Endpoint capability and cleanup agreement is a second
grammar, corroboration each endpoint must supply
itself. The tunnel hint honestly says both endpoints
must advertise the Matrix capability with 1-20
forwarded ports (`app.js:645`), the benchmark wizard
honestly requires consent from both endpoints with
cleanup acknowledged separately by each
(`index.html:3109`), names the consent, sampling, and
cleanup-receipt phases in words (`app.js:10195`), and
honestly says both endpoints confirmed cleanup only
when that fact holds and otherwise calls cleanup
unverified (`app.js:10216`). Yet no surface names when
each receipt was produced, whether the two receipts
describe the same run and scope, what standard makes
two receipts sufficient, how long agreement stands, or
whether a late, partial, or stale receipt still
counts, and a missing peer collapses to a bare dash in
the receipt line (`app.js:10217`), so corroborated,
one-sided, stale, and never corroborated share one
hint grammar and "both" can silently become "one".

Three-way count agreement is a third grammar,
corroboration reduced to equal numbers. The checker
honestly passes the endpoint through — upstream
catalog against cores manifest against agent driver,
three source counts, a match verdict, and named
mismatches, without inventing an absent field
(`app.js:14311-14314`) — and honestly names
"Three-way match" or "Mismatch" in words
(`app.js:14326-14334`). Yet an unreported source count,
an unreported verdict, and an absent mismatch list are
the same bare dash (`app.js:14322`, `14331`), and no
surface says which source is reference, whether counts
were read at the same moment, or whether equal counts
hide different members, so corroborated, dissenting,
and unreadable share one dash and equal counts read as
agreement. Peer and agent state agreement is a fourth
grammar, a ping read beside a sync flag. The dashboard
honestly refuses to call a peer connected while
`peer_sync_required` stands and renders warn with
"mesh unverified" (`app.js:1501-1502`, `3735-3736`),
and agent hints honestly say online agents receive
desired state and relay commands while a revoked agent
never reconnects (`app.js:642`). Yet no surface says
which panel is reference for which state, what revision
each side holds, what `peer_sync_required` demands,
since when, or what clears it, so a pinging but
diverged peer, a peer still converging, and an agreed
peer share one warn badge and connection reads as
agreement. `title=` appears 115 times across the
checked files, with no declared rule for which
corroboration explanation a surface uses.

## 3. The corroboration contract

- **Corroboration must earn its place.** The corroboration
  surface is presented only when it names a real,
  Backend-published subject, proposition, sources, methods, independence chain, verifier, agreement standard, scope,
  validity, verification, re-check, withdrawal, and consequence,
  and a manager verdict records why that variant, rather
  than a state word, a version label, or direct
  labelling, carries the meaning. Corroboration never
  creates a corroborated, contradicted, undetermined, or admitted
  corroboration Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by the corroboration alone.
  Inventing the corroboration dialect per section, and
  calling diagnosis, signed, capability-or-cleanup,
  three-way count, and peer state corroboration the same
  corroboration
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Corroboration is exactly one of: diagnosis corroboration
  (named items beside a verdict and suggested fix,
  denominator and collection time stated); signed corroboration
  (release or artifact, signature, checksum, refusal
  on failed check); endpoint corroboration (capability
  advertised or cleanup stated by each endpoint
  itself, separately); three-way count corroboration
  (named sources, counts, members, and mismatches);
  peer state corroboration (agent or mesh state,
  revision each side, sync demand, collection times);
  or internal material declared as not corroboration (a cache or layout variable with no
  operator corroboration).
  Each variant states its subject, proposition, sources, methods, independence chain, verifier, agreement standard, scope,
  validity, verification, re-check, and withdrawal in
  the same declaration and is never a second badge,
  toast, or bare dash in corroboration clothing.
- **Corroborated, contradicted or withdrawn, and never corroborated
  are three facts.** Corroborated names a proposition established for a named
  subject and scope inside its validity window under a named trust
  anchor and standard, contradicted or withdrawn names corroboration that
  no longer stands or a counterexample that defeats it, and never corroborated names one no
  independent sources have established; expiring soon, unverified,
  mismatched, conditionally corroborated, undetermined, unreported, and
  not applicable are further distinct facts. Each is
  named in words and never collapsed into one badge,
  toast, dash, disabled control, or success signal. A
  corroborated subject is never merely present, running,
  enrolled, enabled, or newer, an uncorroborated subject
  is never promised from absence alone, and a qualified
  or eligible subject is never corroborated by adjacency,
  and a corroborated subject is never thereby qualified
  or eligible for a named pool or act.
- **Subject and sources are stated in words, never silent
  agreement.** Every surface names its subject, each source,
  the proposition, each method, each independence chain, the verifier, the denominator and agreement standard, each collection time and their alignment, dissent,
  the validity window,
  the verification, the re-check owner, and the
  withdrawal path, in FA and EN where the surface does not
  already name them ("digest and signature agree for this
  artifact; sources, proposition, and standard named beside it",
  "cleanup receipt from this endpoint at the named time;
  peer receipt still missing"), and any badge or toast only
  reinforces the word. Sources, proposition, methods, independence, denominator, agreement standard, dissent, validity, verification, and
  re-check are Backend facts and are never decided by a
  browser timer, a version-string comparison, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never
  disagree about the subject, sources, or result. The
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on
  the corroboration where acting on the result disconnects,
  retires, excludes, or strands consumers — a pool
  exclusion, a revoked agent, a replaced artifact —
  states that fate, what survives, when the current
  thing stops, what re-check or restore exists, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the act is destructive, and
  never hides fate behind a generic confirm; a subject
  that merely remains corroborated states its standing with
  the same prominence, and no surface lets the operator
  discover loss of the corroboration from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, source, or
  corroboration result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed evaluation or act names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review corroboration,
  renew or replace, re-check corroboration, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on the corroboration states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Corroborated, contradicted, never corroborated, conditionally corroborated, undetermined, withdrawn,
  expired, unreported, and not applicable are different
  facts, each named in words; none is encoded only as
  0, an empty field, a missing row, a bare dash, a
  greyed card, a vanished toast, or a default the
  browser supplies. Changed
  sources, methods, denominator, or agreement standard is never changed silently: the current
  sources and methods and the sources and methods that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no subject, never-corroborated, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  proposition, sources, methods, independence, denominator, agreement standard, dissent, validity, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, the corroboration result is
  never shown without its subject, proposition, and sources, and a
  secret beside the corroboration result is never corroboration text.
  Card, table, map, inspector, and event log carry the
  same subject, proposition, sources, dissent, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Corroboration
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Corroborated, contradicted, never corroborated, undetermined, withdrawn, and expired states are
  never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject and source names
  and values stay one token isolated in `<bdi>` under
  Q4, subject and source words stay with them, and
  no mirroring reverses corroborated and contradicted,
  subject and source, agreeing and dissenting, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by corroboration.
- **Corroboration keeps its identity and actions.** Each
  surface names its subject and sources in words;
  agreement, dissent, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside the corroboration result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** The corroboration result wraps
  with its surface without clipping subject, sources, dissent,
  validity, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full source and dissent list, never an omitted row alone.
  In forced-colors, subject and source identities and state survive
  in system colours and words; under reduced-motion,
  state changes still without moving content or
  implying a pass that did not happen.

## 4. Proposal gate

Every corroboration change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a version label, or direct labelling cannot
carry the meaning as well; the subject and source identities,
subject, sources, independence chains, validity,
verification anchor, re-check, withdrawal, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the answer takes
effect; the variant and its control pattern and
corroborated/expired-or-revoked/never-corroborated standard; the surfaces and
sections affected; the subject, proposition, sources, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; corroboration wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing the corroboration to fake a pass,
hide an uncorroborated subject, widen the corroboration
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an uncorroborated
claim stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Corroboration verification, every change

Corroboration is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every corroboration answer actually takes effect with its
  declared variant and semantics: the declared
  subject, proposition, sources, methods, independence, denominator, agreement standard, dissent, validity, and verification are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its subject,
  sources, dissent, and validity; corroborated, contradicted or withdrawn, and never corroborated
  read in words, and empty, loading, and failed states
  are named, never a standing subject dressed as
  replaced, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act on the corroboration is provably stated before
  commit with focus on Cancel, and a corroborated subject provably names its standing beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no corroborated/contradicted, subject/source, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  source, dissent, validity, consequence, or action is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject, proposition, sources, dissent, and validity read from words beside
  the result; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; corroboration
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and the corroboration change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, corroboration transitions still without
  moving content.

A surface that cannot be verified is recorded as unverified
with its owner and next step, never rounded up to a
pass. Green CI alone is never corroboration acceptance, and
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
   corroboration treatment and the pilot surface in one pull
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
  are wired today. Corroboration state and empty text follow
  the same standard; no corroboration word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The corroboration
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No corroboration change waives either
  gate; a destructive corroboration action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no corroboration
  surface labels a subject corroborated or
  not corroborated from an invented comparison, and no
  bulk-corroboration pattern is introduced under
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
into one corroboration score. The corroboration change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, sources, and identity in words, C4
sources, methods, denominator, agreement standard, validity, and named states stated,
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
source and subject identity, denominator,
corroboration, validity and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
diagnosis items and signature/checksum verification read in words while
source independence, proposition, methods, denominator, dissent, and collection times never appear,
capability and cleanup receipts are honest per endpoint
while a missing peer is a bare dash, three-way counts and
mismatches read in words while reference, simultaneity, and
member identity stay anonymous, and peer state words are honest while
revision, sync demand, scope, and standing time are absent, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CRB1 | Manager verdict adopting this corroboration process | Manager, UI/UX |
| CRB2 | One corroboration family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CRB3 | Subject, proposition, sources, methods, independence chain, verifier, agreement standard, validity, verification, re-check, withdrawal, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| CRB4 | Subject, proposition, sources, methods, independence, denominator, agreement standard, dissent, validity, and verification in words beside the subject, never silent agreement or vanished toast | Frontend #1, QA |
| CRB5 | Unknown, loading, and failed corroboration states named, subject standing or not | Frontend #2, Backend |
| CRB6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CRB7 | One control pattern per variant, consequence before commit, focus survival | Frontend #1, QA |
| CRB8 | Corroboration state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CRB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CRB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next diagnosis, signed, endpoint,
three-way count, or peer state corroboration
change so variant, subject, proposition, sources, methods,
denominator, agreement standard, dissent, validity, verification, and re-check apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
