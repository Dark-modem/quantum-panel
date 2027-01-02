# Verification process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (verification presentation, naming, variants,
identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs verification itself: one published, governed account
of the named verification of the named subject, naming identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change. A verification
label was not proof of a verification account, a verified label was
not proof of who verified what by which method, a verifying phase was
not proof of a result, an unverified label was not proof a check ran
and failed, a checksum match was not a trusted verifier, a signed
subject was not a verified subject, a toast was not proof of a
checked-at or an evidence gap, and a verified label was not proof the
evidence was current or complete, and silence, delay, repeated
attempts, or an unverified override never prove verification is
undeclared, checking, unverified, verifying, verified, rejected, mismatch, expired-evidence, untrusted, missing-evidence, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed, or
absent by themselves; that judgement is published, never assumed. It changes no surface, implements nothing,
declares no verification account, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Verification is distinct from signing, attestation, provenance, generation, revision, commit, build, family, channel,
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
conflict, checksum, certificate, expiry,
counter, seed, random, switch, failover, fix, sync, typography, and dash, zero, or
badge presentation. A credential value is never verification text: only a
published credential status, source, and destination may be named, and
no token, secret, password, or private key is ever rendered or copied
to prove verification provenance.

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
| Verification presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared verification treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Verification identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and verification semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a verification account on its own say-so, and no owner
treats another owner's silence as proof verification is undeclared, checking, unverified, verifying, verified, rejected, mismatch, expired-evidence, untrusted, missing-evidence, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change
rules; UI/UX states how undeclared, checking, unverified, verifying, verified, rejected, mismatch, expired-evidence, untrusted, missing-evidence, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed verification states are presented, named, and
reached. Neither may invent the other's half: presentation never
states a verification, predecessor verification, verification boundary, or
expiry rule Backend did not publish, and no surface presents a
label, KPI, toast, chip, card, or comment as governed verification in a
way another surface contradicts. A secret beside a verification-bearing
surface is never verification text, and no credential, token, or private
key is ever rendered or copied to prove verification. DevOps owns release,
server, credential, and server-token matters; Backend owns verification
semantics; neither ownership lets a surface invent the other's
published facts.

## 2. Verification on merged `dev` today

No governed verification component ships, and whether verification
means an artifact check before install, an unverifiable update path,
an upload-and-verify phase, an agent-update phase chip, a mesh or
topology state, a pending acknowledgement, or a neighbour word for
diagnostics and waiting is rebuilt surface by surface from competing
dialects. Across the seventeen non-vendored panel script, markup, and
style files checked on merged `dev`, standalone `verification`
appears 2 times, `verifications` zero, `verify` 8, `verified` 16,
`verifying` 11, `verifier` zero, `unverified` 21, `reverify` and
`re-verify` zero, `checksum` 4, `sha256` 7, `sha-256` 1, `ed25519`
9, `signature` 14, `signed` 33, `signing` 2, `pinned` 12,
`attestation` zero, `provenance` 1, `certificate` 89, `catalog` 70,
`manifest` 26, `artifact` 66, راستی‌آزمایی 2, تأیید 55, بررسی 109,
and `forced-colors` and `aria-keyshortcuts` zero times. No surface
names identity, subject, verification kind, claim, verifier, method,
evidence, expected value or digest, observed value or digest, result,
checked-at, inclusions, exclusions, observed-at, freshness, evidence
gap, residual risk, and change together beside the subject. A key
value is never shown to prove any of it.

The panel-update artifact check is the first dialect, verification
as a review row. It honestly names a verified upgrade in the same
release family, an artifact-verification row stating checksum
manifest and signature are verified before install and a failed check
refuses the update, and a downloading-and-verifying message, in EN
and FA (`app.js:5287`, `5297`, `5358`; `index.html:3187`;
`i18n-fa.js:2378`, `2426`, `2429-2430`, `2444`), but no verifier,
method beyond the two named checks, expected or observed digest,
checked-at, inclusions, exclusions, or per-subject result stands
beside the target, so a review row stands in for a verification
account.

The unverified update path is the second dialect, verification as a
classifier state. It honestly names the target release, an update
path unverified, and that the relationship between the running build
and the offered release cannot be verified so the action stays
disabled (`app.js:4894-4903`, `5135`, `5146`, `5171`, `5186-5187`,
`5282`; `i18n-fa.js:2362`, `2392`), but unverified there means a
relationship that cannot be established at all, with no verifier,
evidence, checked-at, inclusions, exclusions, or next step beside
the state, so a classifier state stands in for a verification
account.

The core-artifact upload is the third dialect, verification as a
busy label. It honestly names upload and verify, downloading and
verifying, uploading and verifying, and that sha256 and ed25519 are
verified before anything is stored, and never abandons an in-flight
verify-then-store request (`app.js:13920`, `13945`, `14001`,
`14140`, `14160`, `14166`; `i18n-fa.js:3666`, `3703-3705`), but no
verifier, expected or observed digest, result, checked-at,
inclusions, or exclusions stands beside the busy label, so a phase
label stands in for a verification account.

The agent-update phase is the fourth dialect, verification as a chip.
It honestly names a verifying phase beside requested, downloading,
swapped, restarting, completed, and failed, with FA بررسی امضا in
one map and در حال راستی‌آزمایی in another (`meshtabs.js:126`,
`3282-3283`; `i18n-fa.js:3560`), but no verifier, subject, method,
evidence, result, checked-at, inclusions, or exclusions stands
beside the chip, and the two FA wordings name different scopes, so a
chip stands in for a verification account.

Mesh and topology state is the fifth dialect, verification as
liveness. Surfaces honestly name service running with mesh
unverified, not verified beside connected and disconnected, and a
topology unverified state for unknown or pending and for an id the
inventory does not hold, inventing no state for it (`app.js:3225`,
`3519`, `3736`; `topology.js:612`, `619`, `899`, `1505`, `2874`;
`i18n-fa.js:3138`, `3146`, `3232`), but unknown, pending,
not-in-inventory, and checked-and-failed collapse into one
unverified, with no verifier, method, evidence, checked-at, or next
step beside the subject, so liveness stands in for a verification
account.

Pending acknowledgement is the sixth dialect, verification as
waiting. Surfaces honestly name cleanup unverified while waiting for
both endpoints, an operator override address as unverified beside an
unknown fact, and no verified param schema published for a method
yet (`app.js:10216`; `meshtabs.js:67`, `264`, `1023-1027`;
`i18n-fa.js:3861`), but acknowledgement pending, an
operator-supplied fact, and unpublished schema trust are three
different claims sharing one word, with no verifier, method,
evidence, checked-at, inclusions, or exclusions beside any of them,
so waiting stands in for a verification account.

The neighbour word is the seventh dialect, verification as a step
name. Onboarding honestly names verify and optimise as running
diagnostics then optimising, a carrier-swap step calls waiting for
the tunnel to connect verify, and a peer-node toast says added and
verified in the FA map (`app.js:1090`, `6528`; `i18n-fa.js:225`,
`1841`), but diagnostics, waiting, and a completed peer check prove
three different things, none naming a verifier, method, evidence,
result, or checked-at beside the subject, so a step name stands in
for a verification account.

## 3. The verification contract

- **Verification must earn its authority.** Verification is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a verification label alone, a KPI alone, a toast alone, a comment
  alone, an empty state, or direct labelling, carries the meaning.
  Presentation never creates a verification rule, or completion claim, and
  never derives verification from one label, value, toast, phase, or
  version shape.

- **No silent verification or change.** A verification label is never dressed
  as a governed account, a signed subject is never dressed as
  verified, a selected candidate is never dressed as trusted, a
  derived kind is never dressed as a reported one, a shared word is
  never dressed as shared provenance, a partial subject list is never
  dressed as the whole denominator, a legacy verification is never dressed
  as a declared verification, and a stale value is never dressed as
  current by adjacency. Presenting a fallback claim as an observed
  check, silence as undeclared, a loading read as current, a neighbour
  subject's verification as this subject's verification, and a copied list as
  current are forbidden.

- **One verification, named variants.** Every verification variant is declared
  as one of: declared account (identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change named); verifier account (subject,
  verifier, method, evidence, and checked-at named,
  never trust by adjacency); boundary account
  (verification, channel, evidence expiry, verification boundary, and result
  named, never an upgrade, downgrade, or channel switch by itself);
  undeclared account (examined subject, candidate verifications, and why
  no verification governs them named); empty account (verification, subject,
  and why nothing was verified named); legacy account (legacy verification,
  declared-verification relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects
  named); fallback account (verification mechanism, predecessor verification, and unrun
  boundary named, never an observed check); historical account
  (identity, observed-at, age, subject, verification, predecessor verification, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the verification account itself); or copied or exported
  account (language, redaction rule, identity, and completeness
  named). Each variant states subject, verification kind,
  predecessor verification, replacement relation, scope and content,
  verifier, method, channel, checked-at, evidence expiry, missing and
  excluded subjects, verification result, exclusions, position, denominator,
  freshness, and change beside the subject.

- **Undeclared, checking, unverified, verifying, verified, rejected, mismatch, expired-evidence, untrusted, missing-evidence, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed are distinct facts.** No verification declared, a check in progress, a subject not yet checked, a check running, a claim verified for this subject, a claim refused by its verifier, an observed value that does not match the expected value, evidence past its freshness bound, an untrusted verifier, required evidence missing, a verification with nothing checked, a question presently
  unanswerable, a read still in flight, an account prevented by a
  named blocker, a legacy verification, a subject with no verification
  mechanism, a verification chosen in a select, deliberately partial
  coverage, incomplete coverage, and a check that failed never share
  one dash, zero, badge, label, glyph, or sentence. A state that
  cannot be returned is named unreturned with its owner and next step,
  never rounded up to verified.

- **Identity survives comparison.** One verification account keeps one
  declared identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rule wherever it is compared. A verified subject beside
  an unverified subject, a panel verification beside an agent verification, a
  before-check beside an after-check, and a copied account beside the
  rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an account
  whose verification kind, predecessor verification, scope, or denominator silently
  changed.

- **Account, denominator, and exclusions carry the account.** Every
  verification value names claim, verifier, method, evidence,
  expected and observed value or digest, checked-at, result,
  inclusions, exclusions,
  verification, observed-at, missing and excluded subjects, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the verification never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  claim, and a verified value without its verification result is not an
  account.

- **Absence is stated, never implied.** An unreported identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change is named in
  words and never a bare dash, supplied zero, hidden denominator,
  absent row, swallowed read, or label that quietly absorbed the gap.
  Subjects expected but missing, verification expected but
  unsupported, and verifier expected but none recorded are part of the
  account, and the retry or re-check path is named without leaving a
  stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, verification kind,
  predecessor verification, replacement relation, scope and content,
  verifier, method, channel, checked-at, evidence expiry, state,
  observed-at, missing and excluded subjects, verification boundary,
  position, denominator, freshness, and actions completed,
  and dashboard, agent, topology, tunnel, core, and benchmark surfaces
  do not each invent a verification dialect. A surface with subject,
  verification, predecessor verification, denominator, and scope in words is never
  replaced by a label alone on one surface, a toast alone on a second,
  and absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, subject
  added or removed, verifier change, method change,
  evidence change, result change, exclusion change, back navigation that
  reopens a verification, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves, what
  it withdraws, and how rollback or re-verification works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, claim, predecessor verification, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  change, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Verification state, subject, verification kind,
  claim, predecessor verification, replacement relation, scope and
  content, verifier, method, channel, checked-at, evidence expiry,
  verification result, observed-at, missing and excluded subjects,
  denominator, scope, exclusion, empty, loading, failed, stale,
  blocked, and unsupported text follows SC9 and the approved FA/EN
  copy system; no parallel synonym, English-only label, or new
  hardcoded sentence carries verification meaning in one language only,
  and verification wording is reconciled through that one system.
  Technical values, method and engine names, addresses, URLs, units,
  and timestamps inside FA sentences are isolated with `<bdi>` so
  order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  verification-bearing subject names its subject, verification kind,
  predecessor verification, replacement relation, scope and content,
  verifier, method, channel, checked-at, evidence expiry, state,
  verification boundary, position,
  denominator, and freshness in words and never by colour, glyph,
  numeral, label, ring, or bold weight alone, and any action inside or
  beside a verification-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No verification option, subject,
  verifier, verification explanation, re-check path, or rollback
  path is reachable only by hover or `title`.

- **Size and survival are declared.** A verification-bearing subject wraps
  with its surface without clipping identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with a
  keyboard-completed path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a verification-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every verification change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a verification label alone, a
KPI alone, a toast alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the verification identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change,
and verification semantics as published by Backend, including what happens
on partial coverage, excluded subject, missing verification, unsupported
condition, stale evidence, open-ended exposure, verification change,
rollback, and re-verification and when the state takes effect; the
variant and its presentation pattern and undeclared, checking, unverified, verifying, verified, rejected, mismatch, expired-evidence, untrusted, missing-evidence, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed rule; the surfaces and
sections affected; the verification and call-site count counted on merged
`dev` before the change, script-injected markup included; wording in
FA and EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing verification to fake a declared account, hide an
excluded subject, overwrite an account silently, spend a confirmation
window silently, declare agreement without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is invented here;
an unreturned account stays unapplied. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Verification proof, every change

Proof is per surface, never per verification state in isolation, in FA and
EN, light and dark.

- Every verification state actually takes effect with its declared variant
  and semantics: the declared identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change are present at that call site,
  completed in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, verification
  kind, claim, verifier, method, evidence, expected and observed
  value or digest, result, checked-at, owner, undeclared, checking, unverified, verifying, verified, rejected, mismatch, expired-evidence, untrusted, missing-evidence, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed read in words, and empty,
  loading, and failed states are named, never an exact numeral, a bare
  dash, a bare question mark, a supplied zero, a hidden denominator,
  or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared verification, an empty verification beside a declared verification,
  every subject covered, exactly one subject excluded, exactly one
  predecessor verification unmeasured, zero subjects, exactly one subject, two
  claims offered for one subject, a legacy verification beside a
  declared verification, a subject excluded after verification, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account,
  checksum beside a signature, a busy label beside a verification
  account, FA beside EN, a fallback claim beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while a check runs, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside a verification change, a downgrade beside a verification change, a
  verified subject beside an unverified subject, a mismatch beside
  expired evidence, a rejected claim beside missing evidence, a panel
  verification beside an agent verification, a signed subject beside a
  verified subject, a checksum beside a signature, an unverified
  update path beside a verified upgrade, a mesh-unverified state beside
  a topology-unverified state, a cleanup-unverified line beside an
  operator-override label, a
  draft beside an applied change, and across a re-check render the
  declared state, verdict, and label, a verification claim follows exactly
  the declared rule, a partial account names every missing subject or
  condition, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one verification
  account keeps one verification wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.

- Subject identity and state read from words beside the verification
  state; removing colour, badge, label, glyph, and bold styling loses
  no information.

- Focus preserves update and re-render; verification controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a verification change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, verification-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never verification acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the verification call
   sites counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared verification treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; verification never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same verification accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Verification state and empty
  text follow the same rule; no verification or state word is baked into
  markup in one language only, and existing verification wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Verification
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No verification change waives either gate; a
  destructive action beside a verification-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no verification
  label calls an account current, stale, online, or offline from an
  invented comparison, no bulk-selection verification pattern is introduced
  under D1, no agent sorting is introduced under D4, and the wizard-only
  weight edit keeps its declared steps rather than gaining a parallel
  path. `aria-keyshortcuts` is not invented for a manual verification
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
verification score. A verification change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
verification with named variants and semantics only, C3 identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and identity
in words, C4 verification state, consequence, and named states stated, C5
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
pass; verification and semantics, subject and verifier and identity,
verification state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries artifact-review-row, unverified-update-path,
core-upload-busy-label, agent-phase-chip, mesh-and-topology-liveness,
pending-acknowledgement, and neighbour-word dialects with no declared
identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, a verification word shared between a review row, a classifier, a
busy label, a chip, a liveness state, a pending acknowledgement, and
a step name, values carried without their result or checked-at,
excluded subjects with no place beside the verification subject, and
verification carried only by rows, classifiers, labels, chips, states,
acknowledgements, and step names,
with undeclared, checking, unverified, verifying, verified, rejected, mismatch, expired-evidence, untrusted, missing-evidence, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| VRF1 | Manager verdict adopting this verification process | Manager, UI/UX |
| VRF2 | One governed verification, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| VRF3 | Identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| VRF4 | Subject identity and verification in words beside the verification-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| VRF5 | Undeclared, checking, unverified, verifying, verified, rejected, mismatch, expired-evidence, untrusted, missing-evidence, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed verification states named | Frontend #2, Backend |
| VRF6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| VRF7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| VRF8 | Verification labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| VRF9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| VRF10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next verification, signing, attestation, provenance, generation, revision, commit, build, family, channel,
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
or tunnel-alerting change so variant, identity, subject, verification kind, claim, verifier, method, evidence, expected value or digest, observed value or digest, result, checked-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
