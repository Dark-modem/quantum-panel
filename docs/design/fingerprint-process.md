# Fingerprint process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (fingerprint presentation, naming, variants,
identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs fingerprint itself: one published, governed account
of the named fingerprint of the named subject, naming identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change. A fingerprint
label was not proof of a fingerprint account, a browser-profile choice
was not proof of an identity digest, a machine-hash label was not proof
of which inputs were hashed, a SHA-256 row was not proof the value was
compared, a checksum sentence was not a fingerprint value, a pinned
digest in a comment was not a presented fingerprint, a toast was not
proof of a computed-at or an evidence gap, and a copied value was not
proof the basis was current or complete, and silence, delay, repeated
attempts, or an unverified override never prove fingerprint is
undeclared, checking, absent, computing, presented, matched, mismatch, truncated, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed, or
absent by themselves; that judgement is published, never assumed. It changes no surface, implements nothing,
declares no fingerprint account, and bases no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Fingerprint is distinct from certificate, issuer, anchor, certification, pinning, trust, verification, signing, attestation, provenance, generation, revision, commit, build, family, channel,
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
conflict, checksum, expiry,
counter, seed, random, switch, failover, fix, sync, typography, and dash, zero, or
badge presentation. A credential value is never fingerprint text: only a
published credential status, source, and destination may be named, and
no token, secret, password, or private key is ever rendered or copied
to prove fingerprint provenance; a fingerprint value itself is shown
only where Backend publishes it as a public identity value.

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
| Fingerprint presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared fingerprint treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Fingerprint identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change, and fingerprint semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Fingerprint verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a fingerprint account on its own say-so, and no owner
treats another owner's silence as proof fingerprint is undeclared, checking, absent, computing, presented, matched, mismatch, truncated, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change
rules; UI/UX states how undeclared, checking, absent, computing, presented, matched, mismatch, truncated, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed fingerprint states are presented, named, and
reached. Neither may invent the other's half: presentation never
states a fingerprint, predecessor fingerprint, fingerprint boundary, or
comparison rule Backend did not publish, and no surface presents a
label, KPI, toast, chip, card, or comment as governed fingerprint in a
way another surface contradicts. A secret beside a fingerprint-bearing
surface is never fingerprint text, and no credential, token, or private
key is ever rendered or copied to prove fingerprint. DevOps owns release,
server, credential, and server-token matters; Backend owns fingerprint
semantics; neither ownership lets a surface invent the other's
published facts.

## 2. Fingerprint on merged `dev` today

No governed fingerprint component ships, and whether fingerprint means
a Reality browser-profile choice, a server machine hash, a SHA-256
update value, a checksum sentence, a pinned digest in a comment, a
busy verification label, or the word hash in routing is rebuilt surface
by surface from competing dialects. Across the seventeen non-vendored
panel script, markup, and style files checked on merged `dev`,
`fingerprint` appears 6 times, `fingerprints` once, اثر انگشت twice,
`sha256` 7, `digest` once, `checksum` 4, `serial` and `thumbprint`
zero, and `pinned` 12; `forced-colors` and `aria-keyshortcuts` appear
zero times. No surface names identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change together beside the subject. A
private key value is never shown to prove any of it.

The Reality select is the first dialect, fingerprint as a
browser-profile choice. It honestly names a Fingerprint select under
Reality with a `chrome` default and stores the chosen value beside
target, SpiderX, and PROXY protocol fields (`app.js:7352`, `7414`;
`i18n-fa.js:2932`), but no algorithm, value identity, source,
computed-at, observed-at, inclusions, or exclusions stands beside the
select, so a profile name stands in for a fingerprint account.

The machine hash is the second dialect, fingerprint as a hardware
identity label. FA copy honestly names a server hardware fingerprint
(machine hash), a server machine hash, copy-hash actions, a
calculating-hash state, and copied toasts (`i18n-fa.js:725`, `899-900`,
`1755`, `1810`, `1954-1961`), but no rendered EN label, hashed inputs,
algorithm, value presentation, computed-at, freshness, or change path
was found beside those keys in the checked panel files, so a label
stands in for a fingerprint account.

The update review row is the third dialect, fingerprint as a SHA-256
value. It honestly validates a 64-hex candidate value and presents it
in a SHA-256 row inside `<bdi>` beside version, channel, asset, and
OS/arch rows (`app.js:4829`, `5267`), but a missing value collapses to
a dash and no source, expected-versus-observed comparison, computed-at,
observed-at, or evidence gap stands beside the row, so a value stands
in for a fingerprint account.

The checksum sentences are the fourth dialect, fingerprint as an
assurance sentence. They honestly name a checksum manifest and
signature verified before install with a failed check refusing the
update, and an Xray-core copy checked by its checksum
(`app.js:5297`, `6957`; `i18n-fa.js:2430`, `2838`), but no fingerprint
value, algorithm beside the subject, source, computed-at, inclusions,
or exclusions is named, so a sentence stands in for a fingerprint
account.

The pinned digest is the fifth dialect, fingerprint as a comment. It
honestly records that the panel still verifies the pinned signature
and digest before the agent hears anything and the agent re-verifies on
its own download (`meshtabs.js:3307`), but the account lives in a
comment with no value identity, algorithm, source, computed-at,
observed-at, or mismatch path in reader-facing words, so a comment
stands in for a fingerprint account.

The artifact busy label is the sixth dialect, fingerprint as a phase
word. It honestly names sha256 and ed25519 verified before anything is
stored while an upload runs (`app.js:13612`, `14166`;
`i18n-fa.js:3705`), but no subject fingerprint value, expected value,
result, computed-at, or evidence gap stands beside the busy text, so a
phase stands in for a fingerprint account.

The routing hash is the seventh dialect, fingerprint as a shared word.
The word hash honestly carries tab, agent, tunnel, and topology
routing and an asset content-hash comment (`app.js:310`, `377`;
`mesh.js:458`; `meshtabs.js:2715`), but none of it is an identity
fingerprint of a named subject, and no surface separates routing,
asset-version, machine-hash, and digest meanings in words, so a shared
word stands in for a fingerprint account.

## 3. The fingerprint contract

- **Fingerprint must earn its authority.** Fingerprint is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a fingerprint label alone, a KPI alone, a toast alone, a comment
  alone, an empty state, or direct labelling, carries the meaning.
  Presentation never creates a fingerprint rule, or completion basis, and
  never derives fingerprint from one label, value, toast, phase, or
  version shape.

- **No silent fingerprint or change.** A fingerprint label is never dressed
  as a governed account, a signed subject is never dressed as
  verified, a selected profile is never dressed as matched, a
  derived kind is never dressed as a reported one, a shared word is
  never dressed as shared provenance, a partial subject list is never
  dressed as the whole denominator, a legacy fingerprint is never dressed
  as a declared fingerprint, and a stale value is never dressed as
  current by adjacency. Presenting a fallback basis as an observed
  check, silence as undeclared, a loading read as current, a neighbour
  subject's fingerprint as this subject's fingerprint, and a copied list as
  current are forbidden.

- **One fingerprint, named variants.** Every fingerprint variant is declared
  as one of: declared account (identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change named); fingerprint value account (subject,
  source, value identity and presentation, and computed-at named,
  never fingerprint by adjacency); boundary account
  (fingerprint, channel, basis expiry, fingerprint boundary, and result
  named, never an upgrade, downgrade, or channel switch by itself);
  undeclared account (examined subject, candidate fingerprints, and why
  no fingerprint governs them named); empty account (fingerprint, subject,
  and why nothing was verified named); legacy account (legacy fingerprint,
  declared-fingerprint relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects
  named); fallback account (fingerprint mechanism, predecessor fingerprint, and unrun
  boundary named, never an observed check); historical account
  (identity, observed-at, age, subject, fingerprint, predecessor fingerprint, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the fingerprint account itself); or copied or exported
  account (language, redaction rule, identity, and completeness
  named). Each variant states subject, fingerprint kind,
  predecessor fingerprint, replacement relation, scope and content,
  source, value identity and presentation, channel, computed-at, observed-at, missing and
  excluded subjects, fingerprint result, exclusions, position, denominator,
  freshness, and change beside the subject.

- **Undeclared, checking, absent, computing, presented, matched, mismatch, truncated, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed are distinct facts.** No fingerprint declared for the subject, a status read in progress, no fingerprint value recorded, a fingerprint being computed, a fingerprint value presented without a comparison result, an observed value matching the published expected value, an observed value differing from it, a value shown shortened with its full form reachable, a fingerprint account with nothing in it, a question presently unanswerable, a read still in flight, an account prevented by a named blocker, a legacy fingerprint, a subject with no fingerprint mechanism, a profile chosen in a select, deliberately partial coverage, incomplete coverage, and a computation or comparison that failed never share one dash, zero, badge, label, glyph, or sentence. A state that cannot be returned is named unreturned with its owner and next step, never rounded up to matched.

- **Identity survives comparison.** One fingerprint account keeps one
  declared identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change rule wherever it is compared. A verified subject beside
  an unverified subject, a panel fingerprint beside an agent fingerprint, a
  before-check beside an after-check, and a copied account beside the
  rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an account
  whose fingerprint kind, predecessor fingerprint, scope, or denominator silently
  changed.

- **Account, denominator, and exclusions carry the account.** Every
  fingerprint value names source, value identity and presentation, scope, basis,
  computed-at, observed-at,
  inclusions, exclusions,
  fingerprint, observed-at, missing and excluded subjects, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the fingerprint never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  basis, and a verified value without its fingerprint result is not an
  account.

- **Absence is stated, never implied.** An unreported identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change is named in
  words and never a bare dash, supplied zero, hidden denominator,
  absent row, swallowed read, or label that quietly absorbed the gap.
  Subjects expected but missing, fingerprint expected but
  unsupported, and fingerprint subject expected but none recorded are part of the
  account, and the retry or re-check path is named without leaving a
  stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, fingerprint kind,
  predecessor fingerprint, replacement relation, scope and content,
  source, value identity and presentation, channel, computed-at, observed-at, state,
  observed-at, missing and excluded subjects, fingerprint boundary,
  position, denominator, freshness, and actions completed,
  and dashboard, agent, topology, tunnel, core, and benchmark surfaces
  do not each invent a fingerprint dialect. A surface with subject,
  fingerprint, predecessor fingerprint, denominator, and scope in words is never
  replaced by a label alone on one surface, a toast alone on a second,
  and absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, subject
  added or removed, fingerprint subject change, fingerprint value change,
  evidence change, result change, exclusion change, back navigation that
  reopens a fingerprint, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves, what
  it withdraws, and how rollback or re-issue works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, basis, predecessor fingerprint, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  change, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Fingerprint state, subject, fingerprint kind,
  basis, predecessor fingerprint, replacement relation, scope and
  content, source, value identity and presentation, channel, computed-at, observed-at,
  fingerprint result, observed-at, missing and excluded subjects,
  denominator, scope, exclusion, empty, loading, failed, stale,
  blocked, and unsupported text follows SC9 and the approved FA/EN
  copy system; no parallel synonym, English-only label, or new
  hardcoded sentence carries fingerprint meaning in one language only,
  and fingerprint wording is reconciled through that one system.
  Technical values, fingerprint value and engine names, addresses, URLs, units,
  and timestamps inside FA sentences are isolated with `<bdi>` so
  order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  fingerprint-bearing subject names its subject, fingerprint kind,
  predecessor fingerprint, replacement relation, scope and content,
  source, value identity and presentation, channel, computed-at, observed-at, state,
  fingerprint boundary, position,
  denominator, and freshness in words and never by colour, glyph,
  numeral, label, ring, or bold weight alone, and any action inside or
  beside a fingerprint-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No fingerprint option, subject,
  fingerprint subject, fingerprint explanation, re-check path, or rollback
  path is reachable only by hover or `title`.

- **Size and survival are declared.** A fingerprint-bearing subject wraps
  with its surface without clipping identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with a
  keyboard-completed path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a fingerprint-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every fingerprint change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a fingerprint label alone, a
KPI alone, a toast alone, a qualitative basis, an empty state, or
direct labelling cannot carry the meaning as well; the fingerprint identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change,
and fingerprint semantics as published by Backend, including what happens
on partial coverage, excluded subject, missing fingerprint, unsupported
condition, stale evidence, open-ended exposure, fingerprint change,
rollback, and re-issue and when the state takes effect; the
variant and its presentation pattern and undeclared, checking, absent, computing, presented, matched, mismatch, truncated, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed rule; the surfaces and
sections affected; the fingerprint and call-site count counted on merged
`dev` before the change, script-injected markup included; wording in
FA and EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing fingerprint to fake a declared account, hide an
excluded subject, overwrite an account silently, spend a confirmation
window silently, declare agreement without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is invented here;
an unreturned account stays unapplied. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Fingerprint proof, every change

Proof is per surface, never per fingerprint state in isolation, in FA and
EN, light and dark.

- Every fingerprint state actually takes effect with its declared variant
  and semantics: the declared identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change are present at that call site,
  completed in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, fingerprint
  kind, basis, fingerprint subject, fingerprint value, evidence, expected and observed
  value or digest, result, computed-at, owner, undeclared, checking, absent, computing, presented, matched, mismatch, truncated, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed read in words, and empty,
  loading, and failed states are named, never an exact numeral, a bare
  dash, a bare question mark, a supplied zero, a hidden denominator,
  or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared fingerprint, an empty fingerprint beside a declared fingerprint,
  every subject covered, exactly one subject excluded, exactly one
  predecessor fingerprint unmeasured, zero subjects, exactly one subject, two
  bases offered for one subject, a legacy fingerprint beside a
  declared fingerprint, a subject excluded after fingerprint, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account,
  checksum beside a signature, a busy label beside a fingerprint
  account, FA beside EN, a fallback basis beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while a check runs, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside a fingerprint change, a downgrade beside a fingerprint change, a
  verified subject beside an unverified subject, a mismatch beside
  expired evidence, a rejected basis beside missing evidence, a panel
  fingerprint beside an agent fingerprint, a signed subject beside a
  verified subject, a checksum beside a signature, an unverified
  update path beside a verified upgrade, a mesh-unverified state beside
  a topology-unverified state, a cleanup-unverified line beside an
  operator-override label, a
  draft beside an applied change, and across a re-check render the
  declared state, verdict, and label, a fingerprint basis follows exactly
  the declared rule, a partial account names every missing subject or
  condition, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one fingerprint
  account keeps one fingerprint wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.

- Subject identity and state read from words beside the fingerprint
  state; removing colour, badge, label, glyph, and bold styling loses
  no information.

- Focus preserves update and re-render; fingerprint controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a fingerprint change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, fingerprint-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never fingerprint acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the fingerprint call
   sites counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared fingerprint treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; fingerprint never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same fingerprint accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Fingerprint state and empty
  text follow the same rule; no fingerprint or state word is baked into
  markup in one language only, and existing fingerprint wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Fingerprint
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation basis.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No fingerprint change waives either gate; a
  destructive action beside a fingerprint-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no fingerprint
  label calls an account current, stale, online, or offline from an
  invented comparison, no bulk-selection fingerprint pattern is introduced
  under D1, no agent sorting is introduced under D4, and the wizard-only
  weight edit keeps its declared steps rather than gaining a parallel
  path. `aria-keyshortcuts` is not invented for a manual fingerprint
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
fingerprint score. A fingerprint change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
fingerprint with named variants and semantics only, C3 identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change, and identity
in words, C4 fingerprint state, consequence, and named states stated, C5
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
pass; fingerprint and semantics, subject and fingerprint value and identity,
fingerprint state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries Reality-profile, machine-hash, SHA-256-row,
checksum-sentence, pinned-digest-comment, busy-label, and routing-hash dialects with no declared
identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change, a fingerprint word shared between a select, a label, a value row,
a sentence, a comment, a busy label, and a routing word, values carried without their fingerprint value or computed-at,
excluded subjects with no place beside the fingerprint subject, and
fingerprint carried only by selects, labels, rows,
sentences, comments, busy text, and routing words,
with undeclared, checking, absent, computing, presented, matched, mismatch, truncated, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is basised.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| FGP1 | Manager verdict adopting this fingerprint process | Manager, UI/UX |
| FGP2 | One governed fingerprint, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| FGP3 | Identity, subject, fingerprint kind, algorithm, value identity and presentation, source, computed-at, observed-at, result, inclusions, exclusions, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| FGP4 | Subject identity and fingerprint in words beside the fingerprint-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| FGP5 | Undeclared, checking, absent, computing, presented, matched, mismatch, truncated, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed fingerprint states named | Frontend #2, Backend |
| FGP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| FGP7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| FGP8 | Fingerprint labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FGP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FGP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next fingerprint, certificate, issuer, anchor, certification, pinning, trust, verification, signing, attestation, provenance, generation, revision, commit, build, family, channel,
downgrade, upgrade, version, snapshot, archive, repository, registry,
catalog, inventory, manifest, artifact, source, provider, origin,
downstream, upstream, relay, hop, chain, sequence, ordering,
duplicate, retransmission, goodput, benchmark, diagnostics, ping,
packet-loss, latency, jitter, speed, rate, throughput, traffic, usage,
billable, wire, payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime, agent-status,
or tunnel-alerting change so variant, identity, subject, fingerprint kind, algorithm, value identity and presentation, source, scope, basis, computed-at, observed-at, inclusions, exclusions, freshness, evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
