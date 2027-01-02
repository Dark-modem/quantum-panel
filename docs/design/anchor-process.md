# Anchor process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (anchor presentation, naming, variants,
identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs anchor itself: one published, governed account
of the named anchor in the named subject, naming identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change. An anchor
label was not proof of an anchor account, an anchored label was
not proof of who verified what by which anchor value, an anchor phase was
not proof of a result, an unanchored label was not proof a check ran
and failed, a checksum match was not an anchor value, a signed
subject was not an anchored subject, a toast was not proof of a
anchored-at or an evidence gap, and an anchored label was not proof the
basis was current or complete, and silence, delay, repeated
attempts, or an unverified override never prove anchor is
undeclared, checking, unanchored, anchoring, anchored, rejected, mismatch, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed, or
absent by themselves; that judgement is published, never assumed. It changes no surface, implements nothing,
declares no anchor account, and bases no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Anchor is distinct from pinning, trust, verification, signing, attestation, provenance, generation, revision, commit, build, family, channel,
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
badge presentation. A credential value is never anchor text: only a
published credential status, source, and destination may be named, and
no token, secret, password, or private key is ever rendered or copied
to prove anchor provenance.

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
| Anchor presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared anchor treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Anchor identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and anchor semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Anchor only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares an anchor account on its own say-so, and no owner
treats another owner's silence as proof anchor is undeclared, checking, unanchored, anchoring, anchored, rejected, mismatch, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change
rules; UI/UX states how undeclared, checking, unanchored, anchoring, anchored, rejected, mismatch, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed anchor states are presented, named, and
reached. Neither may invent the other's half: presentation never
states an anchor, predecessor anchor, anchor boundary, or
expiry rule Backend did not publish, and no surface presents a
label, KPI, toast, chip, card, or comment as governed anchor in a
way another surface contradicts. A secret beside an anchor-bearing
surface is never anchor text, and no credential, token, or private
key is ever rendered or copied to prove anchor. DevOps owns release,
server, credential, and server-token matters; Backend owns anchor
semantics; neither ownership lets a surface invent the other's
published facts.

## 2. Anchor on merged `dev` today

No governed anchor component ships, and whether anchor means the
panel CA a browser or OS is told to install once, the same CA staying
trusted while a server certificate rotates, the one certificate a
dialing end trusts for a TLS name, a pinned update key or a signing
key an artifact must satisfy, a topology display anchor row, an SVG
`text-anchor` alignment, or an anchored popover or link is rebuilt
surface by surface from competing dialects. Across the seventeen
non-vendored panel script, markup, and style files checked on merged
`dev`, `anchor` appears 43 times as a substring, `anchors` zero,
`anchored` once, `trust` 7, `trusted` 3, `untrusted` zero, `pinned`
12, `self-signed` 7, `issuer` once, `authority` 5, and اعتماد twice,
with no FA word for a governed anchor (لنگر zero) beside a subject;
`forced-colors` and `aria-keyshortcuts` appear zero times. No surface
names identity, subject, anchor kind, anchorer, anchor identity and
status, scope, basis, anchored-at, expires-at, rotation and
revocation, inclusions, exclusions, observed-at, freshness, evidence
gap, residual risk, and change together beside the subject. A key
value is never shown to prove any of it.

The panel CA is the first dialect, anchor as an install-once file.
It honestly names the panel creating its own authority, signing a
certificate for the IP for 825 days, installing the CA file in the
browser or OS once so the IP page shows no warning, and a Download CA
(Install Once) action (`app.js:725-726`, `8195`, `8216`;
`index.html:3410-3416`; `i18n-fa.js:818-823`), but no anchor identity
or status, anchorer, scope, anchored-at, expires-at, rotation or
revocation path, inclusions, or exclusions stands beside the action,
so an install instruction stands in for an anchor account.

The staying CA is the second dialect, anchor as continuity. It
honestly names only the server certificate rotating while the CA
stays the same so browsers keep trusting it, in EN and FA
(`app.js:8206`; `i18n-fa.js:1611`), but which browsers, which CA
identity, what scope, when it was anchored, when it expires, and how
it is revoked are not named beside the confirmation, so continuity
stands in for an anchor account.

The dialing-end certificate is the third dialect, anchor as one
trusted name. It honestly names the panel making a certificate for
the TLS server name and the dialing end trusting only that one
(`app.js:7358`; `i18n-fa.js:2995`), but no anchorer, anchor identity
or status, scope, anchored-at, expires-at, revocation, inclusions, or
exclusions stands beside the field, so a sentence stands in for an
anchor account.

The pinned and signing keys are the fourth dialect, anchor as a key
claim. They honestly name https, a signature by the pinned update
key, the agent architecture, and a verifying phase, and separately
warn when the engine-artifact signing key is not configured and
saving artifacts will be refused (`meshtabs.js:111`, `126`,
`3297-3307`, `3406`; `app.js:13724`; `i18n-fa.js:3552`), but no key
identity or status, anchorer, scope, anchored-at, expires-at, or
rotation and revocation path stands beside either claim, so a key
claim stands in for an anchor account.

The signed release and catalog are the fifth dialect, anchor as an
absence. They honestly name no signed release for this target in the
selected channel and a signed catalog mode where one exists
(`app.js:4811`, `13623`), but signer, anchor identity and status,
anchorer, scope, basis, anchored-at, expires-at, revocation,
inclusions, and exclusions are not named beside the target, so an
absence stands in for an anchor account.

The display anchor row is the sixth dialect, anchor as a list entry.
Comments honestly name a managed topology and its display anchor row
being the same topology when their names match, rows with no display
anchor row, recording the row after creation, and reusing it by PATCH
when the name already sits in the list (`topology.js:146-188`,
`2446-2449`, `2768-2822`), but the account lives in comments and list
behaviour, with no reader-facing identity, anchor kind, anchorer,
scope, anchored-at, inclusions, exclusions, or change path beside the
row, so a list entry stands in for an anchor account.

The alignment and link words are the seventh dialect, anchor as
position and navigation. Styles and comments honestly name SVG
`text-anchor` start, middle, and end alignment, an anchored popover,
Latin server keys anchoring LTR, and ordinary link elements for
breadcrumb, detail, and upstream navigation (`app.js:330-353`,
`12493-12654`, `13329`; `enterprise.css:621-638`, `1331`;
`quantum-mesh.css:241`; `mesh.js:703-1363`; `topology.js:629-887`),
but alignment, popover position, direction, and a link are not a
governed anchor on a subject, and no identity, scope, or change
account separates those words from the CA, key, and row words beside
them.

## 3. The anchor contract

- **Anchor must earn its authority.** Anchor is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than an anchor label alone, a KPI alone, a toast alone, a comment
  alone, an empty state, or direct labelling, carries the meaning.
  Presentation never creates an anchor rule, or completion basis, and
  never derives anchor from one label, value, toast, phase, or
  version shape.

- **No silent anchor or change.** An anchor label is never dressed
  as a governed account, a signed subject is never dressed as
  verified, a selected candidate is never dressed as anchored, a
  derived kind is never dressed as a reported one, a shared word is
  never dressed as shared provenance, a partial subject list is never
  dressed as the whole denominator, a legacy anchor is never dressed
  as a declared anchor, and a stale value is never dressed as
  current by adjacency. Presenting a fallback basis as an observed
  check, silence as undeclared, a loading read as current, a neighbour
  subject's anchor as this subject's anchor, and a copied list as
  current are forbidden.

- **One anchor, named variants.** Every anchor variant is declared
  as one of: declared account (identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change named); anchor value account (subject,
  anchorer, anchor identity and status, and anchored-at named,
  never anchor by adjacency); boundary account
  (anchor, channel, basis expiry, anchor boundary, and result
  named, never an upgrade, downgrade, or channel switch by itself);
  undeclared account (examined subject, candidate anchors, and why
  no anchor governs them named); empty account (anchor, subject,
  and why nothing was verified named); legacy account (legacy anchor,
  declared-anchor relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects
  named); fallback account (anchor mechanism, predecessor anchor, and unrun
  boundary named, never an observed check); historical account
  (identity, observed-at, age, subject, anchor, predecessor anchor, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the anchor account itself); or copied or exported
  account (language, redaction rule, identity, and completeness
  named). Each variant states subject, anchor kind,
  predecessor anchor, replacement relation, scope and content,
  anchorer, anchor identity and status, channel, anchored-at, expires-at, missing and
  excluded subjects, anchor result, exclusions, position, denominator,
  freshness, and change beside the subject.

- **Undeclared, checking, unanchored, anchoring, anchored, rejected, mismatch, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed are distinct facts.** No anchor declared, a check in progress, a subject not yet checked, a check running, a basis verified for this subject, a basis refused by its anchored subject, an observed value that does not match the expected value, evidence past its freshness bound, an unanchored subject, required evidence missing, an anchor with nothing checked, a question presently
  unanswerable, a read still in flight, an account prevented by a
  named blocker, a legacy anchor, a subject with no anchor
  mechanism, an anchor chosen in a select, deliberately partial
  coverage, incomplete coverage, and a check that failed never share
  one dash, zero, badge, label, glyph, or sentence. A state that
  cannot be returned is named unreturned with its owner and next step,
  never rounded up to verified.

- **Identity survives comparison.** One anchor account keeps one
  declared identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rule wherever it is compared. A verified subject beside
  an unverified subject, a panel anchor beside an agent anchor, a
  before-check beside an after-check, and a copied account beside the
  rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an account
  whose anchor kind, predecessor anchor, scope, or denominator silently
  changed.

- **Account, denominator, and exclusions carry the account.** Every
  anchor value names anchorer, anchor identity and status, scope, basis,
  anchored-at, expires-at, revocation,
  inclusions, exclusions,
  anchor, observed-at, missing and excluded subjects, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the anchor never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  basis, and a verified value without its anchor result is not an
  account.

- **Absence is stated, never implied.** An unreported identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change is named in
  words and never a bare dash, supplied zero, hidden denominator,
  absent row, swallowed read, or label that quietly absorbed the gap.
  Subjects expected but missing, anchor expected but
  unsupported, and anchored subject expected but none recorded are part of the
  account, and the retry or re-check path is named without leaving a
  stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, anchor kind,
  predecessor anchor, replacement relation, scope and content,
  anchorer, anchor identity and status, channel, anchored-at, expires-at, state,
  observed-at, missing and excluded subjects, anchor boundary,
  position, denominator, freshness, and actions completed,
  and dashboard, agent, topology, tunnel, core, and benchmark surfaces
  do not each invent an anchor dialect. A surface with subject,
  anchor, predecessor anchor, denominator, and scope in words is never
  replaced by a label alone on one surface, a toast alone on a second,
  and absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, subject
  added or removed, anchored subject change, anchor value change,
  evidence change, result change, exclusion change, back navigation that
  reopens an anchor, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves, what
  it withdraws, and how rollback or re-anchor works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, basis, predecessor anchor, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  change, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Anchor state, subject, anchor kind,
  basis, predecessor anchor, replacement relation, scope and
  content, anchorer, anchor identity and status, channel, anchored-at, expires-at,
  anchor result, observed-at, missing and excluded subjects,
  denominator, scope, exclusion, empty, loading, failed, stale,
  blocked, and unsupported text follows SC9 and the approved FA/EN
  copy system; no parallel synonym, English-only label, or new
  hardcoded sentence carries anchor meaning in one language only,
  and anchor wording is reconciled through that one system.
  Technical values, anchor value and engine names, addresses, URLs, units,
  and timestamps inside FA sentences are isolated with `<bdi>` so
  order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  anchor-bearing subject names its subject, anchor kind,
  predecessor anchor, replacement relation, scope and content,
  anchorer, anchor identity and status, channel, anchored-at, expires-at, state,
  anchor boundary, position,
  denominator, and freshness in words and never by colour, glyph,
  numeral, label, ring, or bold weight alone, and any action inside or
  beside an anchor-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No anchor option, subject,
  anchored subject, anchor explanation, re-check path, or rollback
  path is reachable only by hover or `title`.

- **Size and survival are declared.** An anchor-bearing subject wraps
  with its surface without clipping identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with a
  keyboard-completed path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, an anchor-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every anchor change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why an anchor label alone, a
KPI alone, a toast alone, a qualitative basis, an empty state, or
direct labelling cannot carry the meaning as well; the anchor identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change,
and anchor semantics as published by Backend, including what happens
on partial coverage, excluded subject, missing anchor, unsupported
condition, stale evidence, open-ended exposure, anchor change,
rollback, and re-anchor and when the state takes effect; the
variant and its presentation pattern and undeclared, checking, unanchored, anchoring, anchored, rejected, mismatch, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed rule; the surfaces and
sections affected; the anchor and call-site count counted on merged
`dev` before the change, script-injected markup included; wording in
FA and EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing anchor to fake a declared account, hide an
excluded subject, overwrite an account silently, spend a confirmation
window silently, declare agreement without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is invented here;
an unreturned account stays unapplied. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Anchor proof, every change

Proof is per surface, never per anchor state in isolation, in FA and
EN, light and dark.

- Every anchor state actually takes effect with its declared variant
  and semantics: the declared identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change are present at that call site,
  completed in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, anchor
  kind, basis, anchored subject, anchor value, evidence, expected and observed
  value or digest, result, anchored-at, owner, undeclared, checking, unanchored, anchoring, anchored, rejected, mismatch, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed read in words, and empty,
  loading, and failed states are named, never an exact numeral, a bare
  dash, a bare question mark, a supplied zero, a hidden denominator,
  or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared anchor, an empty anchor beside a declared anchor,
  every subject covered, exactly one subject excluded, exactly one
  predecessor anchor unmeasured, zero subjects, exactly one subject, two
  bases offered for one subject, a legacy anchor beside a
  declared anchor, a subject excluded after anchor, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account,
  checksum beside a signature, a busy label beside an anchor
  account, FA beside EN, a fallback basis beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while a check runs, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside an anchor change, a downgrade beside an anchor change, a
  verified subject beside an unverified subject, a mismatch beside
  expired evidence, a rejected basis beside missing evidence, a panel
  anchor beside an agent anchor, a signed subject beside a
  verified subject, a checksum beside a signature, an unverified
  update path beside a verified upgrade, a mesh-unverified state beside
  a topology-unverified state, a cleanup-unverified line beside an
  operator-override label, a
  draft beside an applied change, and across a re-check render the
  declared state, verdict, and label, an anchor basis follows exactly
  the declared rule, a partial account names every missing subject or
  condition, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one anchor
  account keeps one anchor wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.

- Subject identity and state read from words beside the anchor
  state; removing colour, badge, label, glyph, and bold styling loses
  no information.

- Focus preserves update and re-render; anchor controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and an anchor change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, anchor-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never anchor acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the anchor call
   sites counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared anchor treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; anchor never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same anchor accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Anchor state and empty
  text follow the same rule; no anchor or state word is baked into
  markup in one language only, and existing anchor wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Anchor
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation basis.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No anchor change waives either gate; a
  destructive action beside an anchor-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no anchor
  label calls an account current, stale, online, or offline from an
  invented comparison, no bulk-selection anchor pattern is introduced
  under D1, no agent sorting is introduced under D4, and the wizard-only
  weight edit keeps its declared steps rather than gaining a parallel
  path. `aria-keyshortcuts` is not invented for a manual anchor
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
anchor score. An anchor change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
anchor with named variants and semantics only, C3 identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and identity
in words, C4 anchor state, consequence, and named states stated, C5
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
pass; anchor and semantics, subject and anchor value and identity,
anchor state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries panel-CA, staying-CA, dialing-end-certificate, pinned-and-signing-key,
signed-release-absence, display-anchor-row, and alignment-and-link dialects with no declared
identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, an anchor word shared between an install instruction, continuity, a sentence,
a key claim, an absence, a list entry, and alignment, values carried without their anchor value or anchored-at,
excluded subjects with no place beside the anchor subject, and
anchor carried only by instructions, continuity, sentences,
claims, absences, rows, and alignment,
with undeclared, checking, unanchored, anchoring, anchored, rejected, mismatch, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is basised.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ANC1 | Manager verdict adopting this anchor process | Manager, UI/UX |
| ANC2 | One governed anchor, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ANC3 | Identity, subject, anchor kind, basis, anchor identity and status, evidence, expected value or digest, observed value or digest, result, anchored-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| ANC4 | Subject identity and anchor in words beside the anchor-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| ANC5 | Undeclared, checking, unanchored, anchoring, anchored, rejected, mismatch, expired, revoked, suspended, missing-anchor, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed anchor states named | Frontend #2, Backend |
| ANC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ANC7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| ANC8 | Anchor labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ANC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ANC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next anchor, pinning, trust, verification, signing, attestation, provenance, generation, revision, commit, build, family, channel,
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
or tunnel-alerting change so variant, identity, subject, anchor kind, anchorer, anchor identity and status, scope, basis, anchored-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
