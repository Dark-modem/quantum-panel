# Signing process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (signing presentation, naming, variants,
identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs signing itself: one published, governed account
of the named signing of the named subject, naming identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change. A signing
label was not proof of a signing account, a longer signature
was not proof of a trusted signer, a verification boundary was not
proof of which subject it covered, a checksum was not a signature,
a self-signed certificate was not a trusted signer, an error
signature was not a signing account, a signature field was not
proof verification passed, and a signed label was not proof the
key was current or unrevoked, a base64 input was not proof the value was
verified, a busy ed25519 label was not proof of a verification result,
a missing signing key warning was not proof of which subjects were
covered, a toast was not proof of a signed-at or an evidence gap, and
a copied value was not proof the basis was current or complete, a
signed label was not proof of a signer, a base64 input was not proof
who signed, a checksum sentence was not a signer identity, a busy
label was not proof of a signer, an error-signature sentence was not
a subject signer, and a toast was not proof of an active-from, and silence, delay, repeated
attempts, or an unverified override never prove signing is
undeclared, checking, absent, unsigned, signing, designated, active, suspended, presented, signed, verified, invalid, rejected, expired, expired-key, revoked, revoked-key, mismatch, missing-key, missing-signature, untrusted, empty, unknown, loading, blocked, legacy, unsupported, selected, stale, partial, and failed, or
absent by themselves; that judgement is published, never assumed. It changes no surface, implements nothing,
declares no signing account, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Signing is distinct from signature as a separate account, hash, digest, fingerprint, certificate, issuer, anchor, certification, pinning, trust, verification, attestation, provenance, revision, commit, build, family, channel,
generic update, upgrade, downgrade, reinstall, repair, rollback,
restart, reconnect, version, release, snapshot, backup, restore,
archive, export, download, upload, artifact, repository, registry,
catalog, inventory, manifest, source, provider, origin, upstream, and
downstream relationships, relay or hop, chain or sequence, ordering,
duplicate or retransmission handling, packet loss, goodput,
throughput, traffic, usage, billable, wire, payload, overhead, ping,
latency, jitter, probe, diagnostics, benchmark, health, unknown,
stale, empty, evaluation, acceptance, sign-off, recommendation,
apply, save, confirm, draft, staged, transaction, revision, history,
conflict, attestation, provenance, checksum, certificate, expiry,
counter, seed, random, switch, failover, fix, sync, typography, and dash, zero, or
badge presentation. A credential value is never signing text: only a
published credential status, source, and destination may be named, and
no token, secret, password, or private key is ever rendered or copied
to prove signing provenance; a signature value itself and a public signer identity
are shown only where Backend publishes them as public identity values.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation
shell](navigation-shell-standard.md), [keyboard and focus
audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and
dialog](modal-dialog-standard.md), [open design
decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Signing presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared signing treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Signing identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and signing semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a signing account on its own say-so, and no owner
treats another owner's silence as proof signing is undeclared, checking, absent, unsigned, signing, designated, active, suspended, presented, signed, verified, invalid, rejected, expired, expired-key, revoked, revoked-key, mismatch, missing-key, missing-signature, untrusted, empty, unknown, loading, blocked, legacy, unsupported, selected, stale, partial, and failed. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change
rules; UI/UX states how undeclared, checking, absent, unsigned, signing, designated, active, suspended, presented, signed, verified, invalid, rejected, expired, expired-key, revoked, revoked-key, mismatch, missing-key, missing-signature, untrusted, empty, unknown, loading, blocked, legacy, unsupported, selected, stale, partial, and failed signing states are presented, named, and
reached. Neither may invent the other's half: presentation never
states a signing, predecessor signature, verification boundary, or
expiry rule Backend did not publish, and no surface presents a
label, KPI, toast, chip, card, or comment as governed signing in a
way another surface contradicts. A secret beside a signing-bearing
surface is never signing text, and no credential, token, or private
key is ever rendered or copied to prove signing. DevOps owns release,
server, credential, and server-token matters; Backend owns signing
semantics; neither ownership lets a surface invent the other's
published facts.

## 2. Signing on merged `dev` today

No governed signing component ships, and whether signing means a
signed catalog or release, a signed core binary, a pasted signature
field, a pinned agent-update key, a self-signed certificate, a
checksum, an error signature, or a design signature strip is rebuilt
surface by surface from competing dialects, ten of which are named
below. Across the seventeen
non-vendored panel script, markup, and style files checked on merged
`dev`, standalone `signing` appears 2 times, `signed` 33,
`signature` 14, `sign` 21, `verify` 8, `verified` 16,
`verification` 2, `checksum` 4, `sha256` 7, `sha-256` 1,
`ed25519` 9, `pinned` 12, `attestation` zero, `provenance` 1,
`certificate` 89, امضا 19, `catalog` 70, `manifest` 26,
`artifact` 66, and `forced-colors` and `aria-keyshortcuts` zero
times; `signatures` appears 2 times, `signer` zero, and
`self-signed` 7. No surface names identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change together beside the subject. A key value is never
shown to prove any of it.

The signed catalog and release are the first dialect, signing as a
channel claim. Surfaces honestly name no signed release for the
target in the selected channel and state that checksum manifest and
signature are verified before install and a failed check refuses
the update (`app.js:4811`, `5002`, `5297`; `i18n-fa.js:2331`,
`2430`), but no signer, key identity or status, algorithm beside
the claim, signed content, signed-at, verifier, inclusions,
exclusions, or verification result for this subject stands beside
the target, so a channel claim stands in for a signing account.

The signed core store is the second dialect, signing as a store
label. It honestly calls the binaries signed core binaries agents
install, distinguishes repo, signed-catalog channel, and manual
upload modes, and warns when the engine-artifact signing key is not
configured and saving will be refused (`app.js:604`, `13610-13623`,
`13719-13724`, `13841`; `index.html:2098`), but no signer, key
identity or status, signed-at, verifier, inclusions, exclusions, or
per-artifact verification result stands beside each row, so a store
label stands in for a signing account.

The pasted signature field is the third dialect, signing as an
input. Manual upload honestly requires a base64 ed25519 signature,
refuses a missing one, and states sha256 and ed25519 are verified
before anything is stored (`app.js:13878`, `14150-14166`;
`mesh.js:1435-1447`; `i18n-fa.js:3688`, `3701`, `3705`), but the
field names no signer, key identity or status, signed content,
signed-at, inclusions, or exclusions, and a pasted value is never
proof verification passed, so an input stands in for a signing
account.

The pinned agent-update key is the fourth dialect, signing as a
phase. Agent update honestly requires https, a signature from the
pinned update key, and the agent architecture, names a verifying
phase, and repeats verification on controller and agent
(`meshtabs.js:111`, `126`, `3297-3307`, `3406`;
`i18n-fa.js:3552`), but no key identity or status, signer,
signed-at, signed content, inclusions, exclusions, or named
rejection beside the phase reaches the reader, so a phase stands
in for a signing account.

The self-signed certificate is the fifth dialect, signing as
issuance. Surfaces honestly name HTTPS on the server IP as
self-signed, distinguish a self-signed IP certificate from other
sources, and confirm issuing it from the panel authority
(`app.js:725`, `8052`, `8195`; `index.html:3410`;
`i18n-fa.js:818-819`, `1566`, `1604`), but self-signed is never
separated in words from a trusted signer beside the subject, and
no key status, verifier, inclusions, exclusions, or verification
result stands beside it, so issuance stands in for a signing
account.

Checksum and error signature are the sixth dialect, signing as a
neighbour word. A tunnel honestly names its own Xray-core copy
checked by checksum, log findings name known error signatures, and
the design strip is called a signature (`app.js:4672`, `6957`;
`index.html:140`; `i18n-fa.js:1887`, `2838`), but a checksum proves
content matching, not a signer, an error signature proves a known
pattern, not signing, and a design signature proves neither, so a
neighbour word stands in for a signing account.

Absence is the seventh dialect, signing as a blocker. Surfaces
honestly name no signed artifact for the agent architecture and no
engine with a signed artifact for the agents, in EN and FA
(`mesh.js:58`, `91`, `196`, `225`; `wizard.js:32`, `39`, `54`,
`61`), but unsigned, missing-signature, untrusted, expired-key,
revoked-key, rejected, unsupported, and merely not-yet-uploaded
collapse into one absence, with no signer, key status, verifier, or
next step named beside the subject, so absence stands in for a
signing account.


The artifact busy label is the eighth dialect, signing as a phase
word. It honestly names sha256 and ed25519 verified before anything is
stored while an upload runs, and a checksum manifest and signature
verified before install with a failed check refusing the update
(`app.js:5297`, `13612`, `14166`; `i18n-fa.js:2430`, `3705`), but no
subject signature value, signer identity or status, key status, scope,
basis, result, signed-at, or evidence gap stands beside the busy text,
so a phase stands in for a signing account.

The missing signing key is the ninth dialect, signing as a
configuration warning. It honestly names an engine-artifact signing
key that is not configured and saving refused until it is set
(`app.js:13724`; `i18n-fa.js:3696`), but no key identity, covered
subjects, scope, basis, signed-at, expiry, or revocation path was found
beside the warning in the checked panel files, so a warning stands
in for a signing account.

The shared word is the tenth dialect, signing as a word for
other things. It honestly names no known error signatures in log
lines and a topbar link-strip design signature
(`app.js:4672`; `index.html:140`; `design-system.html:42`;
`enterprise.css:1619`; `i18n-fa.js:1887`), but none of it is a
signature of a named subject, and no surface separates error,
design, certificate, artifact, and update meanings in words, so a
shared word stands in for a signing account.


This account also carries the signature-value facts formerly drafted
separately: scope, basis, signer identity and status, the absent,
presented, invalid, mismatch, and stale states, and the busy-label,
missing-key-warning, and shared-word dialects above govern here, in
this one signing account, never in a parallel signature account.
The signer facts formerly drafted separately likewise govern here:
signer kind, signed subjects, active-from, expires-at, and the
designated, active, and suspended states, never in a parallel signer
account.

## 3. The signing contract

- **Signing must earn its authority.** Signing is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a signing label alone, a KPI alone, a toast alone, a comment
  alone, an empty state, or direct labelling, carries the meaning.
  Presentation never creates a signing rule, or completion claim, and
  never derives signing from one label, value, toast, signing, or
  version shape.

- **No silent signing or change.** A signing label is never dressed
  as a governed account, a signed subject is never dressed as
  verified or as proof of an active signer, a stale value is never
  dressed as active, a selected candidate is never dressed as trusted, a
  derived kind is never dressed as a reported one, a shared word is
  never dressed as shared provenance, a partial subject list is never
  dressed as the whole denominator, a legacy signing is never dressed
  as a declared signing, and a stale value is never dressed as
  verified or as current by adjacency, and a fallback basis is never
  dressed as an observed check. Presenting a fallback claim as an observed
  check, silence as undeclared, a loading read as current, a neighbour
  subject's signing as this subject's signing, and a copied list as
  current are forbidden.

- **One signing, named variants.** Every signing variant is declared
  as one of: declared account (identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change named); signer account (subject,
  signer, key identity and status, algorithm, and signed-at named,
  never trust by adjacency); signer identity account (subject, source, signer kind,
signer identity and status, key identity and status, signed subjects,
active-from, and expires-at named, never signer by adjacency);
signature value account (subject,
source, signer identity and status, key identity and status, signed
content identity, scope, basis, and signed-at named, never signature
by adjacency); boundary account (signature, channel, basis expiry,
signature boundary, and result named, never an upgrade, downgrade, or
channel switch by itself); verification account
  (signing, channel, key expiry, verification boundary, and verification
  named, never an upgrade, downgrade, or channel switch by itself);
  undeclared account (examined subject, candidate signings, and why
  no signing governs them named); empty account (signing, subject,
  and why nothing was signed named); legacy account (legacy signing,
  declared-signing relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects
  named); fallback account (signing mechanism, predecessor signature, and unrun
  boundary named, never an observed check); historical account
  (identity, observed-at, age, subject, signature, predecessor signature, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the signing account itself); or copied or exported
  account (language, redaction rule, identity, and completeness
  named). Each variant states subject, signing kind, source, basis,
  predecessor signature, replacement relation, scope and content,
  signer, verifier, channel, signed-at, key expiry, missing and
  excluded subjects, verification result, exclusions, position, denominator,
  freshness, and change beside the subject.

- **Undeclared, checking, absent, unsigned, signing, designated, active, suspended, presented, signed, verified, invalid, rejected, expired, expired-key, revoked, revoked-key, mismatch, missing-key, missing-signature, untrusted, empty, unknown, loading, blocked, legacy, unsupported, selected, stale, partial, and failed are distinct facts.** No signing declared, a check in progress, a subject with no signature, signing in progress, a signature present but not yet verified, a signature verified for this subject, a signature refused by its verifier, a key past expiry, a revoked key, an untrusted signer, a required signature missing, a signing with nothing signed, a question presently
  unanswerable, a read still in flight, an account prevented by a
  named blocker, a legacy signing, a subject with no signing
  mechanism, a signing chosen in a select, no signature value recorded (absent), a signer designated but not
yet active (designated), a signer presently active for the named scope
(active), a signer suspended (suspended), a signature value presented without a verification result (presented), a signature that failed verification (invalid), a signature past its published expiry (expired), a signature revoked by its signer or authority (revoked), a signature for different signed content (mismatch), no key configured to verify with (missing-key), a value past its published freshness bound (stale), deliberately partial
  coverage, incomplete coverage, and a check that failed never share
  one dash, zero, badge, label, glyph, or sentence. A state that
  cannot be returned is named unreturned with its owner and next step,
  never rounded up to signed or verified.

- **Identity survives comparison.** One signing account keeps one
  declared identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rule wherever it is compared. An active signer beside a suspended signer, a signed subject beside
  a verified subject, a panel signing beside an agent signing, a
  before-check beside an after-check, and a copied account beside the
  rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an account
  whose signing kind, predecessor signature, scope, or denominator silently
  changed.

- **Account, denominator, and exclusions carry the account.** Every
  signing value names signer, key identity and status, algorithm,
  signed content and digest, signature presence, signed-at,
  verifier, verification result, inclusions, exclusions,
  verification, observed-at, missing and excluded subjects, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the signing never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  claim, and a signed value without its verification result is not an
  account.

- **Absence is stated, never implied.** An unreported identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change is named in
  words and never a bare dash, supplied zero, hidden denominator,
  absent row, swallowed read, or label that quietly absorbed the gap.
  Subjects expected but missing, verification expected but
  unsupported, and signer expected but none recorded, and signed subject expected
  but none recorded are part of the
  account, and the retry or re-check path is named without leaving a
  stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, signing kind,
  predecessor signature, replacement relation, scope and content,
  signer, verifier, channel, signed-at, key expiry, state,
  observed-at, missing and excluded subjects, verification boundary,
  position, denominator, freshness, and actions completed,
  and dashboard, agent, topology, tunnel, core, and benchmark surfaces
  do not each invent a signing dialect. A surface with subject,
  signing, predecessor signature, denominator, and scope in words is never
  replaced by a label alone on one surface, a toast alone on a second,
  and absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, subject
  added or removed, signer change, signer-status change, signed subject change,
  key-status change,
  algorithm change, signature value change, evidence change,
  result change, verification-result change, exclusion change, back navigation that
  reopens a signing, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves, what
  it withdraws, and how rollback, re-verification, or re-issue works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, signature, predecessor signature, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  change, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Signing state, subject, signing kind,
  signing, predecessor signature, replacement relation, scope and
  content, signer, verifier, channel, signed-at, key expiry,
  verification result, observed-at, missing and excluded subjects,
  denominator, scope, exclusion, empty, loading, failed, stale,
  blocked, and unsupported text follows SC9 and the approved FA/EN
  copy system; no parallel synonym, English-only label, or new
  hardcoded sentence carries signing meaning in one language only,
  and signing wording is reconciled through that one system.
  Technical values, signature value, method and engine names, addresses, URLs, units,
  and timestamps inside FA sentences are isolated with `<bdi>` so
  order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  signing-bearing subject names its subject, signing kind,
  predecessor signature, replacement relation, scope and content,
  signer, verifier, channel, signed-at, key expiry, state,
  verification boundary, position,
  denominator, and freshness in words and never by colour, glyph,
  numeral, label, ring, or bold weight alone, and any action inside or
  beside a signing-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No signing option, subject,
  signer, verification explanation, re-check path, or rollback
  path is reachable only by hover or `title`.

- **Size and survival are declared.** A signing-bearing subject wraps
  with its surface without clipping identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with a
  keyboard-completed path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a signing-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every signing change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a signing label alone, a
KPI alone, a toast alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the signing identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change,
and signing semantics as published by Backend, including what happens
on partial coverage, excluded subject, missing signing, unsupported
condition, stale evidence, open-ended exposure, signing change,
rollback, and re-verification and when the state takes effect; the
variant and its presentation pattern and undeclared, checking, absent, unsigned, signing, designated, active, suspended, presented, signed, verified, invalid, rejected, expired, expired-key, revoked, revoked-key, mismatch, missing-key, missing-signature, untrusted, empty, unknown, loading, blocked, legacy, unsupported, selected, stale, partial, and failed rule; the surfaces and
sections affected; the signing and call-site count counted on merged
`dev` before the change, script-injected markup included; wording in
FA and EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing signing to fake a declared account, hide an
excluded subject, overwrite an account silently, spend a confirmation
window silently, declare agreement without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is invented here;
an unreturned account stays unapplied. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Signing proof, every change

Proof is per surface, never per signing state in isolation, in FA and
EN, light and dark.

- Every signing state actually takes effect with its declared variant
  and semantics: the declared identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change are present at that call site,
  completed in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, signing
  kind, signer, key identity and status, algorithm, signed content,
  signer, signed-at, owner, verifier, undeclared, checking, absent, unsigned, signing, designated, active, suspended, presented, signed, verified, invalid, rejected, expired, expired-key, revoked, revoked-key, mismatch, missing-key, missing-signature, untrusted, empty, unknown, loading, blocked, legacy, unsupported, selected, stale, partial, and failed read in words, and empty,
  loading, and failed states are named, never an exact numeral, a bare
  dash, a bare question mark, a supplied zero, a hidden denominator,
  or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared signing, an empty signing beside a declared signing,
  every subject covered, exactly one subject excluded, exactly one
  predecessor signature unmeasured, zero subjects, exactly one subject, two
  signatures offered for one subject, a legacy signing beside a
  declared signing, a subject excluded after verification, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account,
  checksum beside a signature, a signature field beside a signing
  account, FA beside EN, a fallback claim beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while signing checks, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside a signing change, a downgrade beside a signing change, a
  signed subject beside a verified subject, an expired-key
  signature beside a revoked-key signature, a rejected signature
  beside a missing signature, a panel signing beside an agent
  signing, a self-signed certificate beside a trusted signer, a
  checksum beside a signature, an error signature beside a signing
  account, a design signature strip beside a signing account, a
  draft beside an applied change, and across a re-check render the
  declared state, verdict, and label, a signing claim follows exactly
  the declared rule, a partial account names every missing subject or
  condition, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one signing
  account keeps one signing wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.

- Subject identity and state read from words beside the signing
  state; removing colour, badge, label, glyph, and bold styling loses
  no information.

- Focus preserves update and re-render; signing controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a signing change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, signing-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never signing acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the signing call
   sites counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared signing treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; signing never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same signing accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Signing state and empty
  text follow the same rule; no signing or state word is baked into
  markup in one language only, and existing signing wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Signing
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No signing change waives either gate; a
  destructive action beside a signing-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no signing
  label calls an account current, stale, online, or offline from an
  invented comparison, no bulk-selection signing pattern is introduced
  under D1, no agent sorting is introduced under D4, and the wizard-only
  weight edit keeps its declared steps rather than gaining a parallel
  path. `aria-keyshortcuts` is not invented for a manual signing
  control; any shortcut follows its own governed process.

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

Unlike denominators are never added, averaged, or turned into one
signing score. A signing change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
signing with named variants and semantics only, C3 identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and identity
in words, C4 signing state, consequence, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; signing and semantics, subject and signer and identity,
signing state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries signed-catalog, signed-core-store,
pasted-signature-field, pinned-agent-key,
self-signed-certificate, checksum-or-error-signature,
absence, artifact-busy-label, missing-signing-key-warning, and
shared-word dialects with no declared
identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, a signing word shared between a catalog, a store, a field, a
phase, a certificate, a checksum, and an absence, values carried
without their verification result, excluded subjects with no place beside
the signing subject, and signing carried only by catalogs, stores, fields, phases,
certificates, checksums, and absences,
with undeclared, checking, absent, unsigned, signing, designated, active, suspended, presented, signed, verified, invalid, rejected, expired, expired-key, revoked, revoked-key, mismatch, missing-key, missing-signature, untrusted, empty, unknown, loading, blocked, legacy, unsupported, selected, stale, partial, and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SIG1 | Manager verdict adopting this signing process | Manager, UI/UX |
| SIG2 | One governed signing, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SIG3 | Identity, subject, signing kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signature presence, scope, basis, signed-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| SIG4 | Subject identity and signing in words beside the signing-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| SIG5 | Undeclared, checking, absent, unsigned, signing, designated, active, suspended, presented, signed, verified, invalid, rejected, expired, expired-key, revoked, revoked-key, mismatch, missing-key, missing-signature, untrusted, empty, unknown, loading, blocked, legacy, unsupported, selected, stale, partial, and failed signing states named | Frontend #2, Backend |
| SIG6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SIG7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| SIG8 | Signing labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SIG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SIG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next signing, signature, signer, attestation, provenance, generation, revision, commit, build, family, channel,
downgrade, upgrade, version, snapshot, archive, repository, registry,
catalog, inventory, manifest, artifact, source, provider, origin,
downstream, upstream, relay, hop, chain, sequence, ordering,
duplicate, retransmission, goodput, benchmark, diagnostics, ping,
packet-loss, latency, jitter, speed, rate, throughput, traffic, usage,
billable, wire, payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime, agent-status,
or tunnel-alerting change so variant, identity, subject, signing kind, signer kind, signer identity and status, key identity and status, algorithm, signed content identity and digest, signed subjects, signature presence, scope, basis, signed-at, active-from, expires-at, verifier, verification result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
