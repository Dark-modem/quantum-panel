# Checksum process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (checksum presentation,
naming, checksum variants, algorithm/subject/expected-
digest/computed-digest/verdict/freshness/state
presentation, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every checksum shown to an operator —
the digest claim over named bytes: the signed-channel
candidate SHA-256, the checksum manifest verified
before a panel update, the artifact store's
sha256 + ed25519 re-verification before anything is
stored, the agent update's pinned signature and digest,
and the Xray-core copy checked by its checksum. A
checksum is a digest value, its algorithm, the exact
subject bytes, who published the expected value, and
the match verdict, never by itself a signature,
manifest, attestation, certification, qualification,
eligibility, permission (consent), availability, or
proof that the subject is authentic, installable,
compatible, serving, or healthy; a matching digest is
never proof of who produced the bytes, and a missing
or unreadable digest is never proof the bytes are
wrong. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only
merged `dev` evidence counts. Bot tokens, webhook
secrets, signatures, private keys, and other
credentials are never checksum text and never appear
in logs, toasts, or copied reports governed here; a
digest itself is shown only where this process names
it.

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
| Checksum presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared checksum treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Checksum identity, algorithm, subject, expected and computed digest, publisher, match verdict, refusal rule, freshness, expiry, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which bytes a digest covers, which algorithm,
who published the expected value, whether the computed
value matched, and what a mismatch refuses; DevOps owns
release, signing-key, credential, and server-token
matters; UI/UX states how that checksum is named and
reached. Neither may invent the other's half: a checksum
surface never states an algorithm, subject, expected or
computed digest, publisher, or verdict Backend did not
publish, and no matched, mismatched, or pending state is
derived from a browser timer, a string comparison in the
browser, a truncated display value, or a guess about
what the operator probably intended.

## 2. Checksum on merged `dev` today

No checksum component ships, and the digest claim is
rebuilt per surface under competing grammars. Across
the eleven panel files checked, `checksum` appears
4 times, while `sha256` appears 7, `digest` 1, `hash`
80, `fingerprint` 6, `signature` 14, `signed` 47,
`verified` 37, `unverified` 21, `manifest` 28, and
`artifact` 99, and `forced-colors` is zero; whether a
word means the candidate digest validated field by
field, the manifest verified before install, the
artifact re-verified before storage, the pinned digest
an agent re-checks, or a TLS fingerprint choice is
carried by adjacency and local labels, and no surface
names algorithm, subject bytes, expected digest,
computed digest, publisher, verdict, and freshness
beside the claim itself. Checksum is distinct from
signature, manifest, and attestation: a signature
states who signed, a manifest declares what its issuer
says a subject contains, an attestation states who
claims what on what evidence, and a checksum states
only that named bytes do or do not match a named
expected digest under a named algorithm.

The signed-channel candidate is the fullest grammar and
still local: the candidate is honestly validated field
by field — channel, generation, component, Linux,
accepted arch matching the named target, named agent
or none, candidate id, version, asset name, and a
64-hex SHA-256, with no URL accepted
(`app.js:4824-4829`) — a stale selection is honestly
refused in words (`app.js:4808-4809`, `4821`), only
the candidate id is posted, never a browser-built
target (`app.js:4831-4833`), and the channel review
honestly names installed and target version, channel,
asset, OS and arch, the SHA-256 value, and expected
downtime with focus on Cancel before committing
(`app.js:5261-5277`). But no surface names who
published that digest, which bytes it covers beyond
the asset name, whether a computed digest has matched
it yet, or when the claim expires beside the value;
the legacy review instead states in one sentence that
the checksum manifest and signature are verified
before install and a failed check refuses the update
(`app.js:5297`) without naming any entry or digest, so
declared, matched, mismatched, and unreadable are one
review row apart.

The artifact store is the second grammar, verification
named at the moment of storage: the store honestly
states the panel downloads from the public cores repo,
re-verifies sha256 + ed25519, and stores, with manual
upload as the unchanged other source
(`app.js:13609-13614`), the busy line honestly states
sha256 + ed25519 are verified before anything is
stored (`app.js:14166`), a manual upload honestly
requires a base64 ed25519 signature and refuses
without one (`app.js:13878`, `14150`), and stored rows
honestly name engine, version, OS and arch, size,
source, and upload date with named Replace and Delete
actions (`app.js:13671-13684`). But no stored row
names its digest, algorithm, publisher, or match
verdict, equal, older, and unknown against the repo
all render the same bare dash (`app.js:13640-13645`,
`13666-13667`), and a failed verification surfaces
only as the raw error in the modal (`app.js:14190-14194`),
so stored-after-match, stored-before-check, and
refused-for-mismatch are one table apart.

The agent update is the third grammar, a pinned digest
the operator never sees: the GitHub-first flow honestly
states in code that the panel still verifies the
pinned signature and digest before the agent hears
anything and the agent re-verifies on its own download
(`meshtabs.js:3303-3309`), the channel flow honestly
reviews only that agent's signed candidate and refuses
an optimistic version swap, waiting in words for the
agent to report its running version
(`meshtabs.js:3452-3458`, `3475-3478`), and a revoked
agent or missing candidate honestly renders the same
"No signed release" sentence (`meshtabs.js:3452-3453`).
But the digest, algorithm, publisher, and verdict live
only in a code comment; the channel card names version,
OS, arch, and asset without the digest
(`meshtabs.js:3454`), and the GitHub card renders the
same "Up to date" badge when the agent is current and
when no artifact exists (`meshtabs.js:3329-3331`), so
matched, pinned-but-unchecked, and no-digest-at-all are
one badge apart.

The core-copy note is the fourth grammar, a checksum
claimed in prose: the Xray surface honestly states the
tunnel uses its own copy of Xray-core, the official
release checked by its checksum, in its own folder,
and that an Xray panel on the server keeps its own
(`app.js:6957`), and an install failure honestly names
the failure and keeps the log below it (`app.js:6958`).
But no surface names the algorithm, expected or
computed digest, publisher, checked-at moment, or
which copy was checked, and the word fingerprint
elsewhere is a TLS client-hello choice
(`app.js:7352`) or a machine hash in translation
(`i18n-fa.js:725`), never a digest verdict, so
checked-and-matched, checked-and-failed, and
never-checked are one note apart. `title=` appears
115 times.

## 3. The checksum contract

- **Checksum must earn its digest claim.** A checksum
  surface is presented only when it names a real,
  Backend-published checksum fact for a named
  algorithm, subject, and publisher and a manager
  verdict records why that variant, rather than a
  state word, a toast alone, or direct labelling,
  carries the meaning. It never creates an algorithm,
  subject, expected or computed digest, publisher, or
  verdict Backend did not publish, never substitutes
  for a heading, caption, or empty state, and
  operational status is never carried by checksum
  alone. Inventing a checksum dialect per section, and
  calling a candidate digest, a manifest sentence, and
  a prose note the same checksum without a published
  meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Checksum is exactly one of: candidate digest (named
  publisher, channel, generation, component, asset,
  algorithm, expected digest, expiry, and refusal
  rule); manifest checksum (named issuer, subject
  build, entries, digest basis, signature, and refusal
  rule); artifact re-verification (named source,
  engine, version, arch, algorithm pair, signature
  requirement, and stored-or-refused outcome); or
  pinned digest (named agent or core copy, pinning
  publisher, algorithm, re-verification point, and
  report-back rule). Each variant states its
  algorithm, subject, expected digest, publisher,
  verdict, and freshness in the same declaration and
  is never a second toast, badge, toggle, or bare
  button in checksum clothing.
- **Matched, mismatched, and unchecked are three
  facts.** Matched is the published computed digest
  equalling the published expected digest, mismatched
  is the published refusal with the failing subject
  named, and unchecked is the published not-yet or
  cannot-check state with its reason named, each named
  in words and never collapsed into one empty state,
  dash, chip, or absence; expired, superseded,
  declared-but-uncomputed, computed-but-unpublished,
  and unverified are further distinct facts. A
  truncated digest is never shown as the digest, a
  matching digest is never shown as authenticity
  without a published signature claim, one subject's
  verdict is never shown as another's, a partial check
  is never shown as total, and a stale verdict is
  never shown as fresh.
- **Algorithm, subject, and verdict are stated in
  words, never a bare value.** Every checksum surface
  names its algorithm, subject, expected digest,
  publisher, verdict, and freshness, in FA and EN
  where the surface does not already name them
  ("panel asset: SHA-256 published by the signed
  channel, matched before install"), and any badge or
  chip only reinforces the word. Algorithm, subject,
  expected and computed digest, publisher, verdict,
  expiry, and warning points are Backend facts and are
  never decided by a browser timer, a browser string
  comparison, a markup constant, or a hardcoded
  preference; `title` alone is never the checksum.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable algorithm, subject,
  digest, or verdict is named in words and never a
  bare dash, a bare `?`, a hidden hint, an empty grid,
  or a silently swallowed fetch; a failed check names
  the failure, what was attempted, that the subject is
  refused rather than stored or installed, and the
  retry, a partial check names which entry or subject
  is missing, and a stale verdict shown before fresh
  data is never shown as fresh. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — candidate digest with
  named expected value and expiry, manifest checksum
  with named entries and refusal rule, artifact
  re-verification with named source and signature
  requirement, or pinned digest with named
  re-verification point — with its keyboard model
  stated once; the same checksum is never an unnamed
  glyph on one surface and a named pair on another
  without a verdict recording why. Choosing, staging,
  refreshing, and re-checking state what changes, what
  stays, and how the operator returns to the whole
  claim, before the operator commits; a destructive or
  irreversible action confirms with focus on Cancel,
  never on the danger button.
- **Defaults and absence keep their meaning.** Matched,
  mismatched, unchecked, expired, superseded, declared,
  computed, stored, installed, missing, unverified,
  empty, filtered-empty, unavailable, not applicable,
  and unreported are different facts, each named in
  words; none is encoded only as a missing row, a
  zero, an empty field, a chip, or a bare dash. A
  changed channel, source, filter, or algorithm is
  never applied silently: the claim before and the
  claim that will show, over the same subject, are
  both named before applying, a limit is never
  silently defaulted, clamped, or converted, and
  emptying a field is rejected in words or named as
  the filtering or clearing it performs, never read
  back as a browser default.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published algorithm,
  subject, and digest; a truncated or re-cased value
  is named as transformed beside the published
  spelling and never silently replaces it, a digest is
  never shown without its algorithm and subject, a
  verdict names the subject it covers and is never
  derived from a neighbouring verdict or a rendered
  row count, and a credential or signature value is
  never checksum text. Card, table, list, and copied
  report carry the same state at the same declared
  meaning, or name why they differ.
- **Type and colour come from tokens only.** Checksum
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Matched,
  mismatched, unchecked, expired, superseded, empty,
  failed, and warning states are never carried by
  accent colour, badge, dot, or glyph alone; the state
  reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical checksum
  values stay one token isolated in `<bdi>` under Q4,
  algorithm and verdict words stay with them, and no
  mirroring reverses matched and mismatched, expected
  and computed, publisher and consumer, Iran and
  foreign side, or first and last. Fixed agent order
  under D4 is never re-sorted by a checksum.
- **Checksum keeps its identity and actions.** Each
  checksum surface names its algorithm and subject in
  words; its expected digest, publisher, verdict,
  freshness, state, and missing part are stated beside
  it and never by colour or glyph alone, and any
  action inside or beside it is a real control keeping
  the 32px fine-pointer and 44px touch floors. No
  checksum entry, missing part, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Checksum wraps
  with its surface without clipping algorithm,
  subject, expected digest, publisher, verdict,
  freshness, state, missing part, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating
  checksum surface is a named variant with a
  keyboard-reachable path to the full claim, never an
  omitted row alone. In forced-colors, checksum
  identity and state survive in system colours and
  words; under reduced-motion, checksum changes still
  without moving content or implying a verdict
  arriving or leaving that did not happen.

## 4. Proposal gate

Every checksum change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a toast alone, or direct labelling cannot
carry the meaning as well; the checksum identity,
algorithm, subject, expected and computed digest,
publisher, verdict, refusal rule, freshness, expiry,
and persistence semantics as published by Backend,
including what happens on failure, a subject leaving
mid-check, revocation racing the checksum, and rollback
and when the checksum takes effect; the variant and its
control pattern and matched/mismatched/unchecked rule;
the surfaces and sections affected; the checksum and
call-site denominator counted on merged `dev` before
the change, script-injected markup included; checksum
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single
denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any
field is returned, not measured. Repurposing a checksum
to fake authenticity, hide a mismatch, widen a subject
silently, or carry state is forbidden. No data,
threshold, or subject is invented here; an unproven
checksum stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Checksum proof, every change

Proof is per surface, never per checksum in isolation,
in FA and EN, light and dark.

- Every checksum surface actually takes effect with its
  declared variant and semantics: the declared
  algorithm, subject, expected digest, publisher,
  verdict, freshness, state, and missing part are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- Checksum is announced with its algorithm and subject;
  matched, mismatched, and unchecked read in words, a
  failed check states the subject is refused rather
  than stored or installed, a partial check names
  which entry or subject is missing, and empty,
  loading, and failed states are named, never a stale
  verdict, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no matched/mismatched, expected/computed,
  publisher/consumer, or Iran/foreign side pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no algorithm,
  subject, expected digest, publisher, verdict,
  freshness, state, missing part, or action control is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Algorithm identity and state read from words beside
  the checksum; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; checksum
  controls are reachable by keyboard with effect
  announced, a destructive action confirms with focus
  on Cancel, and a checksum change never strands focus
  or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, checksum transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never checksum acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   checksum treatment and the pilot surface in one pull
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
  for state text. No parallel system, synonymous key,
  or new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Checksum state and empty text follow
  the same rule; no checksum or algorithm word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail drawer connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Checksum inside
  that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:259`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No checksum change waives either
  gate; a destructive action still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no checksum
  labels a surface matched, mismatched, or fresh from
  an invented comparison, and no bulk-selection checksum
  pattern is introduced under D1.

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
into one checksum score. A checksum change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 algorithm, subject, and identity in words, C4
expected digest, publisher, verdict, freshness, and
named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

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
algorithm and identity, expected
digest/publisher/verdict/freshness and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries a candidate digest
named without its publisher or verdict, a manifest
checksum named only in one review sentence, an
artifact re-verification named only while busy with
stored rows collapsing equal, older, and unknown to
one dash, and a pinned agent digest living only in a
code comment,
with unknown, loading, and failed collapsed into dashes
and swallowed reads and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CHK1 | Manager verdict adopting this checksum process | Manager, UI/UX |
| CHK2 | One checksum family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CHK3 | Algorithm, subject, expected and computed digest, publisher, verdict, refusal rule, freshness, expiry, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| CHK4 | Checksum identity, algorithm, subject, expected digest, publisher, verdict, state, and missing part in words, never a bare chip, dash, or `?` | Frontend #1, QA |
| CHK5 | Unknown, loading, and failed checksum states named, refused-not-stored-or-installed and partial subject stated | Frontend #2, Backend |
| CHK6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CHK7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| CHK8 | Checksum state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CHK9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CHK10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next candidate digest,
manifest checksum, artifact re-verification, or pinned
digest change so variant, algorithm, subject, expected
digest, publisher, verdict, and missing part apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
