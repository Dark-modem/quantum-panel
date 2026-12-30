# Provenance process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (provenance presentation,
naming, provenance variants, producer/input/process/
handoff/gap/completeness presentation, keyboard and
touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs
provenance itself: where a subject came from and how it
got here — a stored core artifact downloaded from a repo
or uploaded by hand, a signed release candidate offered
through a channel, a certificate issued by a named
source, and a report, diagnosis, or imported bundle
produced by an agent, a peer, or an operator. It is
distinct from lineage, which governs the chain of
descent over generations; from evidence, which governs
what supports a claim; from attestation, which governs
who states what on what evidence; from catalog, which
governs what is offered as obtainable; from manifest,
which governs declared contents; from checksum and
signature, which govern integrity and authenticity
checks; and from a source label, which names only the
last hand that passed the subject on. Provenance governs
the whole chain of custody: the producer, the inputs,
the process or tool, every handoff and transformation,
when each step happened, which integrity checks ran,
where the chain has gaps, and whether the chain is
complete. A named source is not a provenance, a verified
checksum is not a provenance, and no subject is
self-produced by default; that judgement is published,
never assumed. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open
pull requests are pending and receive no credit; only
merged `dev` evidence counts.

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
| Provenance presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared provenance treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Provenance identity, producer, inputs, process, handoffs, transformations, gaps, completeness, integrity-check, retention, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the producer, the inputs, the process, every
handoff and transformation, the gaps, and the
completeness rule; UI/UX states how traced,
source-declared, and provenance-unknown are presented,
named, and reached. Neither may invent the other's
half: provenance never states a producer, an input, or a
handoff Backend did not publish, and no surface presents
a partial chain as complete in a way another surface
contradicts. A secret beside a provenance-bearing
surface is never provenance text, and no credential,
token, or private key is ever rendered to prove a chain.

## 2. Provenance on merged `dev` today

No provenance component ships, and custody is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked
on merged `dev`, `provenance` appears once — in a code
comment, never as an operator state — while `source`
appears 96 times, `origin` 47, `upstream` 22, `derived`
six, `generated` 22, `created` 62, `imported` two,
`copied` 70, `clone` 38, `history` 91, `audit` 67,
`evidence` once, `signed` 49, `signature` 16, `checksum`
four, `sha256` seven, `manifest` 31, `catalog` 79,
`artifact` 100, and `forced-colors` zero. Whether a word
means the producer, the last source, a network origin, a
copied value, or an integrity check is carried by
adjacency and a local label, and no surface names
producer, inputs, process, handoffs, gaps, and
completeness together beside the subject it holds.

Artifact provenance is the fullest grammar, one source
named and still local. The cores artifact store honestly
distinguishes its sources in code — the public
quantum-cores repo, downloaded and re-verified with
sha256 and ed25519 before storing, against the unchanged
manual upload — and honestly calls that provenance
operator-facing (`app.js:13609-13614`), renders each
stored row with engine, version, OS and architecture,
size, a "From repo" or "Manual upload" badge, and the
upload date (`app.js:13671-13684`), and honestly names a
newer repo version in words beside the row
(`app.js:13640-13645`, `13666-13667`). Yet the badge is
the whole chain: no surface names who produced the
binary, from what inputs, by what build process, who
uploaded it, which digest and signature were checked and
when, or whether a replaced row kept its earlier chain,
and an unknown source value falls into the same
"Manual upload" badge as a real upload, so traced,
merely sourced, and provenance-unknown are one badge
apart and a source label reads as a chain of custody.
Equal, older, and unknown against the repo all render
the same bare dash.

Release provenance is the second dialect, custody
reduced to a signed candidate. The signed catalog
honestly refuses to call a legacy release response a
catalog and never authorizes an explicit POST from it
(`app.js:4791`), honestly says a panel publishes a
catalog only when its administrator provisioned one
(`app.js:4796-4798`), validates a candidate field by
field — channel, generation, component, linux, accepted
architecture, named agent or none, candidate id, version,
asset name, and a 64-hex SHA-256 with no URL accepted
(`app.js:4824-4829`) — and honestly refuses a stale
selection in words at commit time (`app.js:4808-4809`,
`4821`). Yet no surface names who built the candidate,
from what source revision and inputs, by what pipeline,
who signed it, or which handoffs carried it from builder
to channel to this panel, so traced, merely signed, and
provenance-unknown are one review row apart and a valid
signature reads as provenance proven. A detection failure
collapses every cause into one unavailable fallback
(`app.js:4800-4803`), so an unprovisioned catalog, an
unanswered catalog, and a catalog the operator may not
read are the same silence.

Certificate provenance is the third dialect, custody
read as trust. The panel honestly names a missing
certificate, the days left, and the source — Let's
Encrypt, your own certificate, or a self-signed IP
certificate, falling back to the issuer string
(`app.js:8047-8053`), honestly says its own authority
signs for the IP for 825 days and the CA is installed
once (`app.js:725-726`), and honestly requires a matched
certificate and key pair validated before install with
the previous certificate kept as backup (`app.js:727`).
Yet the issued names, serial, fingerprint, not-before,
the exact validation chain, and who requested and
installed the certificate never sit beside the result,
and an unrecognised source silently becomes whatever
issuer string arrived, so traced, merely issued, and
provenance-unknown are one status line apart once the
toast is gone.

Report provenance is the fourth dialect, a producer
almost never named. The reverse-path diagnosis honestly
renders the Backend evidence items in words beside the
verdict, confidence, check time, and suggested fix
(`app.js:8488-8501`), the benchmark honestly names its
consent, sampling, and cleanup-receipt phases and only
says both endpoints confirmed cleanup when that fact
holds (`app.js:10195`, `10216`), and an imported bundle
honestly announces itself in a toast (`app.js:6768`).
Yet each evidence item is an opaque string with no
producer, collection method, observation time, or
denominator named, a missing cleanup counterpart
collapses to a bare dash (`app.js:10217`), and the
import toast names neither who produced the bundle, from
what inputs, nor what it overwrote, so traced,
self-reported, and provenance-unknown are one hint
grammar apart and a rendered report reads as its own
provenance. `title=` appears 117 times across the
checked files.

## 3. The provenance contract

- **Provenance must earn its chain.** A subject is
  presented as traced only at a strength that names a
  real, Backend-published producer, inputs, process,
  handoffs, gaps, and completeness, and a manager
  verdict records why that variant, rather than a
  source badge, a checksum, a signature, or direct
  labelling, carries the meaning. Provenance never
  creates a producer, an input, a handoff, or an
  eligibility Backend did not publish, never substitutes
  for a heading, caption, or empty state, and
  operational status is never carried by a silent push
  or refresh alone. Presenting a partial chain as
  complete, a named source as a provenance, a verified
  digest as custody, and an unknown source as a manual
  upload are forbidden.
- **One family, named variants, declared semantics.**
  Provenance is exactly one of: artifact provenance (a
  named stored binary against its producer, inputs,
  build, download or upload handoff, and integrity
  checks); release provenance (a named candidate against
  its builder, source revision, pipeline, signer, and
  channel handoffs); certificate provenance (a named
  certificate against its issuer, requester, validation
  chain, and install handoff); report provenance (a
  named report, diagnosis, receipt, or imported bundle
  against its producer, collection method, inputs, and
  transformations); or no provenance, declared as such
  (untraced, in words). Each variant states its
  producer, inputs, process, handoffs, gaps, and
  completeness in the same declaration and is never a
  second toast, badge, or refresh button in provenance
  clothing.
- **Traced, source-declared, and provenance-unknown are
  three facts.** A subject whose whole chain is
  published, a subject whose source is named with the
  rest of the chain declared missing, and a subject
  whose provenance was never published are each named
  in words and never collapsed into one dash, zero,
  badge, dot, toast, or absence. Broken-chain,
  unverified, superseded, replaced, revoked, and
  unreported are distinct further facts, provenance is
  never dressed as trusted or as failed without the
  published rule, and provenance never masks down, cut,
  expired, revoked, or not-serving — those facts are
  named beside it.
- **One subject, one provenance rule.** The same subject
  keeps one declared producer, input basis, handoff
  chain, gap basis, and completeness rule on card,
  table, chart, meter, tooltip, and copied report, or
  the difference is a declared variant with its rule
  named in words where the values are compared. A repo
  badge beside an upload date judged as custody, a
  signature beside a producer never named, a copy
  beside its source, and a producer named on one
  surface and reversed on another are forbidden without
  that declaration; `title` alone is never the
  provenance.
- **Provenance is a Backend fact, and says so.** A
  producer, inputs, process, handoffs, gaps, and
  completeness run on the exact Backend-published
  chain, never on a browser timer, a string comparison
  of loaded reports, a source enum the browser maps to
  a friendlier word, or a fallback producer, and the
  surface names that basis — and what replacing,
  importing, installing, or accepting the subject does
  to the chain — in words where a traced label could
  appear to contradict the evidence. Producers, inputs,
  processes, handoffs, gaps, and consequences are
  Backend facts and are never decided by a browser
  percent, a meter width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable producer, input, handoff,
  gap, or completeness rule is named in words and never
  a bare dash, a hidden hint, an empty plan, a producer
  the browser supplies, or a silently swallowed fetch;
  a failed provenance read names the failure, which
  part of the chain still holds, and the retry, and
  never leaves a stale verdict dressed as current.
  State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — artifact surface with producer
  and handoffs reachable, release surface with builder
  and signer declared, certificate surface with issuer
  and validation chain declared, or report surface with
  producer and collection method reachable — with its
  keyboard model stated once; the same subject is never
  traced on one surface, merely sourced on another, and
  absent on a third without a verdict recording why.
  Acting on provenance states whether it downloads,
  uploads, replaces, imports, installs, or deletes,
  what evidence it re-reads, and what stop and rollback
  do to the chain, before the operator commits; a
  destructive replace or import confirms with focus on
  Cancel and names the chain it discards.
- **Provenance is a promise kept in words.** A producer,
  process, or completeness rule is never changed
  without the old and new rules both named in words
  before the change; a partial correction names which
  subjects were re-traced and which were not, an empty
  or invalid provenance field is refused in words, never
  parsed as untraced, off, or a default, and a traced
  or replaced item is a named state, never a silent
  absence. Declared provenance is part of the value:
  card, table, chart, meter, and copied report carry
  one subject under one declared provenance rule, and
  provenance never turns a provenance-unknown chain into
  a verdict or a pending confirmation into custody.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published producer,
  inputs, process, handoffs, gaps, and state; artifact
  provenance names its producer and handoffs, release
  provenance its builder and signer, certificate
  provenance its issuer and validation chain, and report
  provenance its producer and collection method, and a
  secret beside a provenance-bearing surface is never
  provenance text. Provenance is never auto-corrected
  by a decision; forcing acceptance is a separate,
  confirmed operator action on the exact subject and
  chain.
- **Type and colour come from tokens only.** Provenance
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Traced,
  source-declared, provenance-unknown, warning, and
  critical states are never carried by accent colour,
  badge, dot, ring, glyph, or disabled styling alone;
  the state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical provenance
  values stay one token isolated in `<bdi>` under Q4,
  producer and handoff words stay with them, and no
  mirroring reverses producer and consumer, source and
  destination, before and after, numerator and
  denominator, Iran and foreign, inside and outside the
  tunnel, or download and upload. Fixed agent order
  under D4 is never re-sorted by a provenance state.
- **Provenance keeps its identity and actions.** Each
  provenance-bearing subject or verdict names its
  subject in words, its producer, handoffs, and gaps are
  stated beside it and never by colour or glyph alone,
  and any action inside or beside a provenance-bearing
  surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No provenance
  option, subject, chain, or rollback path is reachable
  only by hover or `title`.
- **Size and survival are declared.** A
  provenance-bearing subject wraps with its surface
  without clipping subject, producer, inputs, process,
  handoffs, gaps, completeness, consequence, or actions
  at 1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating
  provenance surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, provenance
  identity and state survive in system colours and
  words; under reduced-motion, a provenance-bearing word
  still updates in words without moving content or
  implying custody that has not arrived.

## 4. Proposal gate

Every provenance change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
source badge, a checksum, a signature, or direct
labelling cannot carry the meaning as well; the
provenance identity, producer, inputs, process,
handoffs, gaps, completeness, and coverage semantics as
published by Backend, including what happens on failure,
pending, partial correction, conflict, confirmation
expiry, rollback, and re-measurement and when the
provenance takes effect; the variant and its
presentation pattern and
traced/source-declared/provenance-unknown rule; the
surfaces and sections affected; the provenance and
call-site denominator counted on merged `dev` before the
change, script-injected markup included; provenance
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is
returned, not accepted. Repurposing provenance to fake
trust, hide a gap, overwrite a chain silently, spend a
confirmation window silently, hold a value, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unproven provenance stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Provenance proof, every change

Proof is per surface, never per provenance in isolation,
in FA and EN, light and dark.

- Every provenance actually takes effect with its
  declared variant and semantics: the declared producer,
  inputs, process, and handoffs are present at that call
  site, verified in the rendered layout, not assumed
  from the control name.
- The provenance is announced with its subject and
  scope; traced, source-declared, and
  provenance-unknown read in words, and empty, loading,
  and failed states are named, never an exact value, a
  bare dash, a bare question mark, a supplied zero, a
  hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects
  at the producer, at each handoff, and across each gap
  render the declared state, verdict, and label, a
  completeness claim follows exactly the declared rule,
  a partial correction names every subject's outcome,
  confirmation expiry rolls back in words, a failed read
  names which part of the chain still holds, and one
  subject keeps one provenance rule wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  producer/consumer, source/destination, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  producer, inputs, process, handoffs, gaps,
  completeness, consequence, or action control is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  provenance; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; provenance
  controls are reachable by keyboard with effect
  announced, a destructive replace or import confirms
  with focus on Cancel, and a provenance change never
  strands focus or removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, provenance-bearing updates still
  without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never provenance acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   provenance treatment and the pilot surface in one
   pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections.
   Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both plans; the denominator never silently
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
  keys and exact FA/EN text of #77 are the single basis
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Provenance state and empty text
  follow the same rule; no provenance or scope word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A held subject
  inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This
  is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No provenance change waives either
  gate; a destructive action beside a provenance-bearing
  surface still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no
  provenance labels a surface fresh, stale, online, or
  offline from an invented comparison, and no
  bulk-selection provenance pattern is introduced under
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
| SC9 side keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned
into one provenance score. A provenance change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, producer, inputs, process, handoffs,
gaps, and identity in words, C4 provenance, provenance
state, and named states stated, C5 direction and values
honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL,
and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, producer and
handoffs and identity, provenance and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries artifact, release,
certificate, and report dialects with no declared
producer, inputs, process, handoffs, gaps, or
completeness, a source badge with no chain beside it, a
signed candidate with no builder beside it, a
certificate source with no validation chain beside the
result, and unreported counterparts rendered as the same
dash as a mismatch, with unknown, loading, and failed
collapsed into dashes, absence, fallback producers, or
swallowed reads and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PVN1 | Manager verdict adopting this provenance process | Manager, UI/UX |
| PVN2 | One provenance family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PVN3 | Subject, producer, inputs, process, handoffs, gaps, and completeness declared for every variant, FA and EN | Frontend #1, Backend |
| PVN4 | Subject identity, producer, and handoffs in words beside the provenance-bearing form, never a bare silence or badge | Frontend #1, QA |
| PVN5 | Unknown, loading, and failed provenance states named | Frontend #2, Backend |
| PVN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PVN7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| PVN8 | Provenance state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PVN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PVN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next artifact, release,
certificate, or report change so variant, subject,
producer, inputs, process, and handoffs apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last,
after a recount.
