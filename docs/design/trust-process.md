# Trust process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (trust presentation, naming, variants,
identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs trust itself: one published, governed account
of the named trust in the named subject, naming identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change. A trust
label was not proof of a trust account, a trusted label was
not proof of who verified what by which anchor, a establishing phase was
not proof of a result, an untrusted label was not proof a check ran
and failed, a checksum match was not a trust anchor, a signed
subject was not a trusted subject, a toast was not proof of a
granted-at or an evidence gap, and a trusted label was not proof the
basis was current or complete, and silence, delay, repeated
attempts, or an unverified override never prove trust is
undeclared, checking, untrusted, establishing, trusted, rejected, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed, or
absent by themselves; that judgement is published, never assumed. It changes no surface, implements nothing,
declares no trust account, and basiss no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Trust is distinct from trust, trust, signing, attestation, provenance, generation, revision, commit, build, family, channel,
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
badge presentation. A credential value is never trust text: only a
published credential status, source, and destination may be named, and
no token, secret, password, or private key is ever rendered or copied
to prove trust provenance.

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
| Trust presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared trust treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Trust identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and trust semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Trust only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a trust account on its own say-so, and no owner
treats another owner's silence as proof trust is undeclared, checking, untrusted, establishing, trusted, rejected, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change
rules; UI/UX states how undeclared, checking, untrusted, establishing, trusted, rejected, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed trust states are presented, named, and
reached. Neither may invent the other's half: presentation never
states a trust, predecessor trust, trust boundary, or
expiry rule Backend did not publish, and no surface presents a
label, KPI, toast, chip, card, or comment as governed trust in a
way another surface contradicts. A secret beside a trust-bearing
surface is never trust text, and no credential, token, or private
key is ever rendered or copied to prove trust. DevOps owns release,
server, credential, and server-token matters; Backend owns trust
semantics; neither ownership lets a surface invent the other's
published facts.

## 2. Trust on merged `dev` today

No governed trust component ships, and whether trust means a panel
certificate authority installed once in a browser or OS, a CA that
stays unchanged while a server certificate rotates, a dialing end
that trusts only one named certificate, a pinned update key, a
signed catalog or release, a self-signed certificate, or an
unverified operator-supplied fact is rebuilt surface by surface from
competing dialects. Across the seventeen non-vendored panel script,
markup, and style files checked on merged `dev`, standalone `trust`
appears zero times, `trusted` zero, `trusting` 2, `trusts` 1,
`untrusted` zero, `distrust` zero, `trustworthy` zero, `pinned` 12,
`certificate` 89, `self-signed` 7, `signed` 33, `signature` 14,
`verified` 16, `unverified` 21, `verification` 2, `attestation`
zero, `provenance` 1, `issuer` 1, `revoked` 25, `expiry` 19,
اعتماد 2, and `forced-colors` and `aria-keyshortcuts` zero times.
No surface names identity, subject, trust kind, trustor, trustee,
anchor, scope, basis, granted-at, expires-at, revocation,
inclusions, exclusions, observed-at, freshness, evidence gap,
residual risk, and change together beside the subject. A key value
is never shown to prove any of it.

The panel certificate authority is the first dialect, trust as an
install-once instruction. It honestly names that the panel creates
its own authority, signs a certificate for the IP for 825 days, and
that installing the CA file in the browser or OS once removes the
warning afterwards, in EN and FA (`app.js:726`;
`index.html:3411`; `i18n-fa.js:819`), but no trustor, trustee
identity beyond the panel, anchor fingerprint or status, scope,
granted-at, expires-at beside the install action, revocation path,
inclusions, or exclusions stands beside the instruction, so an
install step stands in for a trust account.

The rotating server certificate is the second dialect, trust as
continuity. It honestly names that only the server certificate
rotates, the CA stays the same, and browsers keep trusting it, in
EN and FA (`app.js:8206`; `i18n-fa.js:1611`), but which browsers,
which CA identity, what scope survives, when trust was granted,
when it expires, and how it is revoked are not named beside the
confirmation, so continuity stands in for a trust account.

The dialing-end certificate is the third dialect, trust as a
single-certificate scope. It honestly names that the panel makes a
certificate for the TLS server name and the dialing end trusts only
that one, in EN and FA (`app.js:7358`; `i18n-fa.js:2995`), but the
trustor, trustee, anchor, granted-at, expires-at, revocation,
inclusions, and exclusions are not named beside the field, so a
scope sentence stands in for a trust account.

The pinned update key is the fourth dialect, trust as a pin. It
honestly names https, a signature by the pinned update key, the
agent architecture, and a verifying phase (`meshtabs.js:111`,
`126`, `3297-3307`, `3406`; `i18n-fa.js:3552`), but no key identity
or status, trustee, scope, granted-at, expires-at, revocation, or
named rejection stands beside the phase, so a pin stands in for a
trust account.

The signed catalog and release are the fifth dialect, trust as a
signature label. Surfaces honestly name no signed release for the
target in the selected channel, checksum-manifest and signature
checks before install, and refusal when a check fails (`app.js:4811`,
`5002`, `5297`; `i18n-fa.js:2331`, `2430`), but no signer, key
identity or status, trustor, trustee, anchor, scope, granted-at,
expires-at, revocation, inclusions, or exclusions stands beside the
target, so a signed label stands in for a trust account.

The self-signed certificate is the sixth dialect, trust as an
issuer word. Surfaces honestly name HTTPS on the server IP as
self-signed, distinguish a self-signed IP certificate from other
sources, and confirm issuing it from the panel authority
(`app.js:725`, `8052`, `8195`; `index.html:3410`;
`i18n-fa.js:818-819`, `1566`, `1604`), but self-signed is never
separated in words from a trusted trustee beside the subject, and
no anchor status, trustor, scope, granted-at, expires-at,
revocation, inclusions, or exclusions stands beside it, so an
issuer word stands in for a trust account.

The unverified neighbour is the seventh dialect, trust as absence.
Surfaces honestly name cleanup unverified while waiting for both
endpoints, an operator override address as unverified beside an
unknown fact, and no verified param schema published for a method
yet (`app.js:10216`; `meshtabs.js:67`, `264`, `1023-1027`;
`i18n-fa.js:3861`), but pending acknowledgement, an
operator-supplied fact, and unpublished schema trust collapse into
one absence, with no trustor, trustee, anchor, scope, basis,
granted-at, expires-at, revocation, inclusions, or exclusions
beside any of them, so absence stands in for a trust account.

## 3. The trust contract

- **Trust must earn its authority.** Trust is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a trust label alone, a KPI alone, a toast alone, a comment
  alone, an empty state, or direct labelling, carries the meaning.
  Presentation never creates a trust rule, or completion basis, and
  never derives trust from one label, value, toast, phase, or
  version shape.

- **No silent trust or change.** A trust label is never dressed
  as a governed account, a signed subject is never dressed as
  verified, a selected candidate is never dressed as trusted, a
  derived kind is never dressed as a reported one, a shared word is
  never dressed as shared provenance, a partial subject list is never
  dressed as the whole denominator, a legacy trust is never dressed
  as a declared trust, and a stale value is never dressed as
  current by adjacency. Presenting a fallback basis as an observed
  check, silence as undeclared, a loading read as current, a neighbour
  subject's trust as this subject's trust, and a copied list as
  current are forbidden.

- **One trust, named variants.** Every trust variant is declared
  as one of: declared account (identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change named); anchor account (subject,
  trustor, trustee, anchor, and granted-at named,
  never trust by adjacency); boundary account
  (trust, channel, basis expiry, trust boundary, and result
  named, never an upgrade, downgrade, or channel switch by itself);
  undeclared account (examined subject, candidate trusts, and why
  no trust governs them named); empty account (trust, subject,
  and why nothing was verified named); legacy account (legacy trust,
  declared-trust relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects
  named); fallback account (trust mechanism, predecessor trust, and unrun
  boundary named, never an observed check); historical account
  (identity, observed-at, age, subject, trust, predecessor trust, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the trust account itself); or copied or exported
  account (language, redaction rule, identity, and completeness
  named). Each variant states subject, trust kind,
  predecessor trust, replacement relation, scope and content,
  trustor, trustee, anchor, channel, granted-at, expires-at, missing and
  excluded subjects, trust result, exclusions, position, denominator,
  freshness, and change beside the subject.

- **Undeclared, checking, unverified, verifying, verified, rejected, mismatch, expired-evidence, untrusted, missing-evidence, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed are distinct facts.** No trust declared, a check in progress, a subject not yet checked, a check running, a basis verified for this subject, a basis refused by its trustee, an observed value that does not match the expected value, evidence past its freshness bound, an untrusted trustee, required evidence missing, a trust with nothing checked, a question presently
  unanswerable, a read still in flight, an account prevented by a
  named blocker, a legacy trust, a subject with no trust
  mechanism, a trust chosen in a select, deliberately partial
  coverage, incomplete coverage, and a check that failed never share
  one dash, zero, badge, label, glyph, or sentence. A state that
  cannot be returned is named unreturned with its owner and next step,
  never rounded up to verified.

- **Identity survives comparison.** One trust account keeps one
  declared identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rule wherever it is compared. A verified subject beside
  an unverified subject, a panel trust beside an agent trust, a
  before-check beside an after-check, and a copied account beside the
  rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an account
  whose trust kind, predecessor trust, scope, or denominator silently
  changed.

- **Account, denominator, and exclusions carry the account.** Every
  trust value names trustor, trustee, anchor, scope, basis,
  granted-at, expires-at, revocation,
  inclusions, exclusions,
  trust, observed-at, missing and excluded subjects, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the trust never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  basis, and a verified value without its trust result is not an
  account.

- **Absence is stated, never implied.** An unreported identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change is named in
  words and never a bare dash, supplied zero, hidden denominator,
  absent row, swallowed read, or label that quietly absorbed the gap.
  Subjects expected but missing, trust expected but
  unsupported, and trustee expected but none recorded are part of the
  account, and the retry or re-check path is named without leaving a
  stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, trust kind,
  predecessor trust, replacement relation, scope and content,
  trustor, trustee, anchor, channel, granted-at, expires-at, state,
  observed-at, missing and excluded subjects, trust boundary,
  position, denominator, freshness, and actions completed,
  and dashboard, agent, topology, tunnel, core, and benchmark surfaces
  do not each invent a trust dialect. A surface with subject,
  trust, predecessor trust, denominator, and scope in words is never
  replaced by a label alone on one surface, a toast alone on a second,
  and absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, subject
  added or removed, trustee change, anchor change,
  evidence change, result change, exclusion change, back navigation that
  reopens a trust, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves, what
  it withdraws, and how rollback or re-trust works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, basis, predecessor trust, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  change, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Trust state, subject, trust kind,
  basis, predecessor trust, replacement relation, scope and
  content, trustor, trustee, anchor, channel, granted-at, expires-at,
  trust result, observed-at, missing and excluded subjects,
  denominator, scope, exclusion, empty, loading, failed, stale,
  blocked, and unsupported text follows SC9 and the approved FA/EN
  copy system; no parallel synonym, English-only label, or new
  hardcoded sentence carries trust meaning in one language only,
  and trust wording is reconciled through that one system.
  Technical values, anchor and engine names, addresses, URLs, units,
  and timestamps inside FA sentences are isolated with `<bdi>` so
  order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  trust-bearing subject names its subject, trust kind,
  predecessor trust, replacement relation, scope and content,
  trustor, trustee, anchor, channel, granted-at, expires-at, state,
  trust boundary, position,
  denominator, and freshness in words and never by colour, glyph,
  numeral, label, ring, or bold weight alone, and any action inside or
  beside a trust-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No trust option, subject,
  trustee, trust explanation, re-check path, or rollback
  path is reachable only by hover or `title`.

- **Size and survival are declared.** A trust-bearing subject wraps
  with its surface without clipping identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with a
  keyboard-completed path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a trust-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every trust change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a trust label alone, a
KPI alone, a toast alone, a qualitative basis, an empty state, or
direct labelling cannot carry the meaning as well; the trust identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change,
and trust semantics as published by Backend, including what happens
on partial coverage, excluded subject, missing trust, unsupported
condition, stale evidence, open-ended exposure, trust change,
rollback, and re-trust and when the state takes effect; the
variant and its presentation pattern and undeclared, checking, untrusted, establishing, trusted, rejected, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed rule; the surfaces and
sections affected; the trust and call-site count counted on merged
`dev` before the change, script-injected markup included; wording in
FA and EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing trust to fake a declared account, hide an
excluded subject, overwrite an account silently, spend a confirmation
window silently, declare agreement without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is invented here;
an unreturned account stays unapplied. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Trust proof, every change

Proof is per surface, never per trust state in isolation, in FA and
EN, light and dark.

- Every trust state actually takes effect with its declared variant
  and semantics: the declared identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change are present at that call site,
  completed in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, trust
  kind, basis, trustee, anchor, evidence, expected and observed
  value or digest, result, granted-at, owner, undeclared, checking, untrusted, establishing, trusted, rejected, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed read in words, and empty,
  loading, and failed states are named, never an exact numeral, a bare
  dash, a bare question mark, a supplied zero, a hidden denominator,
  or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared trust, an empty trust beside a declared trust,
  every subject covered, exactly one subject excluded, exactly one
  predecessor trust unmeasured, zero subjects, exactly one subject, two
  basiss offered for one subject, a legacy trust beside a
  declared trust, a subject excluded after trust, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account,
  checksum beside a signature, a busy label beside a trust
  account, FA beside EN, a fallback basis beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while a check runs, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside a trust change, a downgrade beside a trust change, a
  verified subject beside an unverified subject, a mismatch beside
  expired evidence, a rejected basis beside missing evidence, a panel
  trust beside an agent trust, a signed subject beside a
  verified subject, a checksum beside a signature, an unverified
  update path beside a verified upgrade, a mesh-unverified state beside
  a topology-unverified state, a cleanup-unverified line beside an
  operator-override label, a
  draft beside an applied change, and across a re-check render the
  declared state, verdict, and label, a trust basis follows exactly
  the declared rule, a partial account names every missing subject or
  condition, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one trust
  account keeps one trust wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.

- Subject identity and state read from words beside the trust
  state; removing colour, badge, label, glyph, and bold styling loses
  no information.

- Focus preserves update and re-render; trust controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a trust change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, trust-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never trust acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the trust call
   sites counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared trust treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; trust never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same trust accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Trust state and empty
  text follow the same rule; no trust or state word is baked into
  markup in one language only, and existing trust wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Trust
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation basis.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No trust change waives either gate; a
  destructive action beside a trust-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no trust
  label calls an account current, stale, online, or offline from an
  invented comparison, no bulk-selection trust pattern is introduced
  under D1, no agent sorting is introduced under D4, and the wizard-only
  weight edit keeps its declared steps rather than gaining a parallel
  path. `aria-keyshortcuts` is not invented for a manual trust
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
trust score. A trust change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
trust with named variants and semantics only, C3 identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and identity
in words, C4 trust state, consequence, and named states stated, C5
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
pass; trust and semantics, subject and trustee and identity,
trust state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries artifact-review-row, unverified-update-path,
core-upload-busy-label, agent-phase-chip, mesh-and-topology-liveness,
pending-acknowledgement, and neighbour-word dialects with no declared
identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, a trust word shared between an install step, continuity, a
scope sentence, a pin, a signed label, an issuer word, and absence, values carried without their anchor or granted-at,
excluded subjects with no place beside the trust subject, and
trust carried only by instructions, continuity, sentences,
pins, labels, issuer words, and absence,
with undeclared, checking, untrusted, establishing, trusted, rejected, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is basised.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| TRU1 | Manager verdict adopting this trust process | Manager, UI/UX |
| TRU2 | One governed trust, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| TRU3 | Identity, subject, trust kind, basis, trustee, anchor, evidence, expected value or digest, observed value or digest, result, granted-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| TRU4 | Subject identity and trust in words beside the trust-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| TRU5 | Undeclared, checking, unverified, verifying, verified, rejected, mismatch, expired-evidence, untrusted, missing-evidence, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed trust states named | Frontend #2, Backend |
| TRU6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| TRU7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| TRU8 | Trust labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| TRU9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TRU10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next trust, trust, signing, attestation, provenance, generation, revision, commit, build, family, channel,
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
or tunnel-alerting change so variant, identity, subject, trust kind, trustor, trustee, anchor, scope, basis, granted-at, expires-at, revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
