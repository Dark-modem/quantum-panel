# Pinning process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (pinning presentation, naming, variants,
identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs pinning itself: one published, governed account
of the named pinning in the named subject, naming identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change. A pinning
label was not proof of a pinning account, a pinned label was
not proof of who verified what by which pinned value, a pinning phase was
not proof of a result, an unpinned label was not proof a check ran
and failed, a checksum match was not a pinned value, a signed
subject was not a pinned subject, a toast was not proof of a
pinned-at or an evidence gap, and a pinned label was not proof the
basis was current or complete, and silence, delay, repeated
attempts, or an unverified override never prove pinning is
undeclared, checking, unpinned, pinning, pinned, rejected, mismatch, expired, revoked, suspended, missing-pin, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed, or
absent by themselves; that judgement is published, never assumed. It changes no surface, implements nothing,
declares no pinning account, and bases no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Pinning is distinct from trust, verification, signing, attestation, provenance, generation, revision, commit, build, family, channel,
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
badge presentation. A credential value is never pinning text: only a
published credential status, source, and destination may be named, and
no token, secret, password, or private key is ever rendered or copied
to prove pinning provenance.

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
| Pinning presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared pinning treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Pinning identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and pinning semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Pinning only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a pinning account on its own say-so, and no owner
treats another owner's silence as proof pinning is undeclared, checking, unpinned, pinning, pinned, rejected, mismatch, expired, revoked, suspended, missing-pin, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change
rules; UI/UX states how undeclared, checking, unpinned, pinning, pinned, rejected, mismatch, expired, revoked, suspended, missing-pin, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed pinning states are presented, named, and
reached. Neither may invent the other's half: presentation never
states a pinning, predecessor pinning, pinning boundary, or
expiry rule Backend did not publish, and no surface presents a
label, KPI, toast, chip, card, or comment as governed pinning in a
way another surface contradicts. A secret beside a pinning-bearing
surface is never pinning text, and no credential, token, or private
key is ever rendered or copied to prove pinning. DevOps owns release,
server, credential, and server-token matters; Backend owns pinning
semantics; neither ownership lets a surface invent the other's
published facts.

## 2. Pinning on merged `dev` today

No governed pinning component ships, and whether pinning means a
pinned update key, an integrity pin an artifact download must pass, a
method pin that replaces a core's free-text method, fields a wizard
pins instead of reading a hidden form, a checklist pinned to an API
shape, a layout element pinned to an edge, or a map pin icon is
rebuilt surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on merged
`dev`, `pinning` appears zero times, `pinned` 12, standalone `pin`
12, `pins` 3, `unpin` zero, and پین 31 times, almost all inside
پینگ (ping), with no FA word for a governed pin beside a subject;
`forced-colors` and `aria-keyshortcuts` appear zero times. No
surface names identity, subject, pinning kind, pinner, pinned value
identity and status, scope, basis, pinned-at, expires-at, rotation
and revocation, inclusions, exclusions, observed-at, freshness,
evidence gap, residual risk, and change together beside the
subject. A key value is never shown to prove any of it.

The pinned update key is the first dialect, pinning as a key claim.
It honestly names https, a signature by the pinned update key, the
agent architecture, and a verifying phase, and a comment names
verifying the pinned signature and digest before the agent hears of
the update (`meshtabs.js:111`, `126`, `3297-3307`, `3406`;
`i18n-fa.js:3552`), but no key identity or status, pinner, scope,
pinned-at, expires-at, rotation or revocation path, inclusions, or
exclusions stands beside the phase, so a key claim stands in for a
pinning account.

The integrity pin is the second dialect, pinning as a failure
warning. It honestly names that agents still downloading an artifact
will fail their integrity pin, in EN and FA (`app.js:14212`;
`i18n-fa.js:3710`), but which digest or value is pinned, who pinned
it, when, for which agents, and how it rotates or is revoked are not
named beside the warning, so a warning stands in for a pinning
account.

The method pin is the third dialect, pinning as a locked choice. It
honestly names no method pin as the core behaving as it always has,
a pinned method replacing the engine's free-text method field, the
pin riding `engine_params.method`, and resetting the pin with its
engine (`meshtabs.js:258`, `1075`, `1097-1098`, `2049`, `2076-2078`,
`2201`, `2214`, `2256`), but the account lives in comments and form
behaviour, with no pinner, pinned-at, scope, inclusions, exclusions,
or named unpin beside the choice, so a locked choice stands in for a
pinning account.

The wizard-pinned fields are the fourth dialect, pinning as supplied
values. A comment honestly names fields the wizard pins instead of
reading the hidden Setup-tab join form, and a caller pinning fields
the join form would otherwise supply (`topology.js:1960`;
`app.js:4246`), but no reader-facing identity, subject, pinner,
scope, basis, pinned-at, inclusions, or exclusions stands beside the
supplied values, so supplied values stand in for a pinning account.

The checklist pin is the fifth dialect, pinning as an API shape. A
comment honestly names agent checklists built client-side from
`/api/ui/agents`, pinned to that shape (`topology.js:2437`), but no
version, pinned-at, freshness, evidence gap, or change path reaches
the reader beside the checklist, so an API shape stands in for a
pinning account.

The layout pin is the sixth dialect, pinning as position. Styles and
comments honestly name a foot that pins to the bottom, a pager
pinned to the foot, a card bottom pinned so rows line up, table
headers pinned to right alignment, and a flag pinned to 20x14
(`app.js:12975`; `enterprise.css:1640`, `2023`, `2355`, `2367`;
`meshtabs.js:590`), but position is not a governed pin on a subject,
and no identity, scope, or change account separates the layout word
from the key and method words beside it.

The map pin is the seventh dialect, pinning as an icon. A pin icon
marks agent role, and topology comments name a pin beside datacenter
and server (`meshtabs.js:2933`, `3044`; `topology.js:763`, `826`),
but an icon proves no pinned value, pinner, scope, or status, so a
glyph stands where a pinning account would be read.

## 3. The pinning contract

- **Pinning must earn its authority.** Pinning is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a pinning label alone, a KPI alone, a toast alone, a comment
  alone, an empty state, or direct labelling, carries the meaning.
  Presentation never creates a pinning rule, or completion basis, and
  never derives pinning from one label, value, toast, phase, or
  version shape.

- **No silent pinning or change.** A pinning label is never dressed
  as a governed account, a signed subject is never dressed as
  verified, a selected candidate is never dressed as pinned, a
  derived kind is never dressed as a reported one, a shared word is
  never dressed as shared provenance, a partial subject list is never
  dressed as the whole denominator, a legacy pinning is never dressed
  as a declared pinning, and a stale value is never dressed as
  current by adjacency. Presenting a fallback basis as an observed
  check, silence as undeclared, a loading read as current, a neighbour
  subject's pinning as this subject's pinning, and a copied list as
  current are forbidden.

- **One pinning, named variants.** Every pinning variant is declared
  as one of: declared account (identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change named); pinned value account (subject,
  pinner, pinned value identity and status, and pinned-at named,
  never pinning by adjacency); boundary account
  (pinning, channel, basis expiry, pinning boundary, and result
  named, never an upgrade, downgrade, or channel switch by itself);
  undeclared account (examined subject, candidate pinnings, and why
  no pinning governs them named); empty account (pinning, subject,
  and why nothing was verified named); legacy account (legacy pinning,
  declared-pinning relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects
  named); fallback account (pinning mechanism, predecessor pinning, and unrun
  boundary named, never an observed check); historical account
  (identity, observed-at, age, subject, pinning, predecessor pinning, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the pinning account itself); or copied or exported
  account (language, redaction rule, identity, and completeness
  named). Each variant states subject, pinning kind,
  predecessor pinning, replacement relation, scope and content,
  pinner, pinned value identity and status, channel, pinned-at, expires-at, missing and
  excluded subjects, pinning result, exclusions, position, denominator,
  freshness, and change beside the subject.

- **Undeclared, checking, unpinned, pinning, pinned, rejected, mismatch, expired, revoked, suspended, missing-pin, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed are distinct facts.** No pinning declared, a check in progress, a subject not yet checked, a check running, a basis verified for this subject, a basis refused by its pinned subject, an observed value that does not match the expected value, evidence past its freshness bound, an unpinned subject, required evidence missing, a pinning with nothing checked, a question presently
  unanswerable, a read still in flight, an account prevented by a
  named blocker, a legacy pinning, a subject with no pinning
  mechanism, a pinning chosen in a select, deliberately partial
  coverage, incomplete coverage, and a check that failed never share
  one dash, zero, badge, label, glyph, or sentence. A state that
  cannot be returned is named unreturned with its owner and next step,
  never rounded up to verified.

- **Identity survives comparison.** One pinning account keeps one
  declared identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rule wherever it is compared. A verified subject beside
  an unverified subject, a panel pinning beside an agent pinning, a
  before-check beside an after-check, and a copied account beside the
  rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an account
  whose pinning kind, predecessor pinning, scope, or denominator silently
  changed.

- **Account, denominator, and exclusions carry the account.** Every
  pinning value names pinner, pinned value identity and status, scope, basis,
  pinned-at, expires-at, revocation,
  inclusions, exclusions,
  pinning, observed-at, missing and excluded subjects, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the pinning never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  basis, and a verified value without its pinning result is not an
  account.

- **Absence is stated, never implied.** An unreported identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change is named in
  words and never a bare dash, supplied zero, hidden denominator,
  absent row, swallowed read, or label that quietly absorbed the gap.
  Subjects expected but missing, pinning expected but
  unsupported, and pinned subject expected but none recorded are part of the
  account, and the retry or re-check path is named without leaving a
  stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, pinning kind,
  predecessor pinning, replacement relation, scope and content,
  pinner, pinned value identity and status, channel, pinned-at, expires-at, state,
  observed-at, missing and excluded subjects, pinning boundary,
  position, denominator, freshness, and actions completed,
  and dashboard, agent, topology, tunnel, core, and benchmark surfaces
  do not each invent a pinning dialect. A surface with subject,
  pinning, predecessor pinning, denominator, and scope in words is never
  replaced by a label alone on one surface, a toast alone on a second,
  and absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, subject
  added or removed, pinned subject change, pinned value change,
  evidence change, result change, exclusion change, back navigation that
  reopens a pinning, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves, what
  it withdraws, and how rollback or re-pinning works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, basis, predecessor pinning, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  change, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Pinning state, subject, pinning kind,
  basis, predecessor pinning, replacement relation, scope and
  content, pinner, pinned value identity and status, channel, pinned-at, expires-at,
  pinning result, observed-at, missing and excluded subjects,
  denominator, scope, exclusion, empty, loading, failed, stale,
  blocked, and unsupported text follows SC9 and the approved FA/EN
  copy system; no parallel synonym, English-only label, or new
  hardcoded sentence carries pinning meaning in one language only,
  and pinning wording is reconciled through that one system.
  Technical values, pinned value and engine names, addresses, URLs, units,
  and timestamps inside FA sentences are isolated with `<bdi>` so
  order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  pinning-bearing subject names its subject, pinning kind,
  predecessor pinning, replacement relation, scope and content,
  pinner, pinned value identity and status, channel, pinned-at, expires-at, state,
  pinning boundary, position,
  denominator, and freshness in words and never by colour, glyph,
  numeral, label, ring, or bold weight alone, and any action inside or
  beside a pinning-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No pinning option, subject,
  pinned subject, pinning explanation, re-check path, or rollback
  path is reachable only by hover or `title`.

- **Size and survival are declared.** A pinning-bearing subject wraps
  with its surface without clipping identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with a
  keyboard-completed path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a pinning-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every pinning change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a pinning label alone, a
KPI alone, a toast alone, a qualitative basis, an empty state, or
direct labelling cannot carry the meaning as well; the pinning identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change,
and pinning semantics as published by Backend, including what happens
on partial coverage, excluded subject, missing pinning, unsupported
condition, stale evidence, open-ended exposure, pinning change,
rollback, and re-pinning and when the state takes effect; the
variant and its presentation pattern and undeclared, checking, unpinned, pinning, pinned, rejected, mismatch, expired, revoked, suspended, missing-pin, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed rule; the surfaces and
sections affected; the pinning and call-site count counted on merged
`dev` before the change, script-injected markup included; wording in
FA and EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing pinning to fake a declared account, hide an
excluded subject, overwrite an account silently, spend a confirmation
window silently, declare agreement without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is invented here;
an unreturned account stays unapplied. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Pinning proof, every change

Proof is per surface, never per pinning state in isolation, in FA and
EN, light and dark.

- Every pinning state actually takes effect with its declared variant
  and semantics: the declared identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change are present at that call site,
  completed in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, pinning
  kind, basis, pinned subject, pinned value, evidence, expected and observed
  value or digest, result, pinned-at, owner, undeclared, checking, unpinned, pinning, pinned, rejected, mismatch, expired, revoked, suspended, missing-pin, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed read in words, and empty,
  loading, and failed states are named, never an exact numeral, a bare
  dash, a bare question mark, a supplied zero, a hidden denominator,
  or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared pinning, an empty pinning beside a declared pinning,
  every subject covered, exactly one subject excluded, exactly one
  predecessor pinning unmeasured, zero subjects, exactly one subject, two
  bases offered for one subject, a legacy pinning beside a
  declared pinning, a subject excluded after pinning, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account,
  checksum beside a signature, a busy label beside a pinning
  account, FA beside EN, a fallback basis beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while a check runs, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside a pinning change, a downgrade beside a pinning change, a
  verified subject beside an unverified subject, a mismatch beside
  expired evidence, a rejected basis beside missing evidence, a panel
  pinning beside an agent pinning, a signed subject beside a
  verified subject, a checksum beside a signature, an unverified
  update path beside a verified upgrade, a mesh-unverified state beside
  a topology-unverified state, a cleanup-unverified line beside an
  operator-override label, a
  draft beside an applied change, and across a re-check render the
  declared state, verdict, and label, a pinning basis follows exactly
  the declared rule, a partial account names every missing subject or
  condition, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one pinning
  account keeps one pinning wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.

- Subject identity and state read from words beside the pinning
  state; removing colour, badge, label, glyph, and bold styling loses
  no information.

- Focus preserves update and re-render; pinning controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a pinning change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, pinning-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never pinning acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the pinning call
   sites counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared pinning treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; pinning never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same pinning accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Pinning state and empty
  text follow the same rule; no pinning or state word is baked into
  markup in one language only, and existing pinning wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Pinning
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation basis.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No pinning change waives either gate; a
  destructive action beside a pinning-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no pinning
  label calls an account current, stale, online, or offline from an
  invented comparison, no bulk-selection pinning pattern is introduced
  under D1, no agent sorting is introduced under D4, and the wizard-only
  weight edit keeps its declared steps rather than gaining a parallel
  path. `aria-keyshortcuts` is not invented for a manual pinning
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
pinning score. A pinning change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
pinning with named variants and semantics only, C3 identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and identity
in words, C4 pinning state, consequence, and named states stated, C5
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
pass; pinning and semantics, subject and pinned value and identity,
pinning state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries pinned-update-key, integrity-pin-warning, method-pin,
wizard-supplied-fields, checklist-api-shape, layout-position, and
map-icon dialects with no declared
identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, a pinning word shared between a key claim, a warning,
a locked choice, supplied values, an API shape, position, and an icon, values carried without their pinned value or pinned-at,
excluded subjects with no place beside the pinning subject, and
pinning carried only by claims, warnings, choices,
values, shapes, positions, and icons, values carried without their pinned value or pinned-at,
excluded subjects with no place beside the pinning subject, and
pinning carried only by instructions, continuity, sentences,
pins, labels, issuer words, and absence,
with undeclared, checking, unpinned, pinning, pinned, rejected, mismatch, expired, revoked, suspended, missing-pin, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is basised.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PIN1 | Manager verdict adopting this pinning process | Manager, UI/UX |
| PIN2 | One governed pinning, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PIN3 | Identity, subject, pinning kind, basis, pinned value identity and status, evidence, expected value or digest, observed value or digest, result, pinned-at, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| PIN4 | Subject identity and pinning in words beside the pinning-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| PIN5 | Undeclared, checking, unpinned, pinning, pinned, rejected, mismatch, expired, revoked, suspended, missing-pin, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed pinning states named | Frontend #2, Backend |
| PIN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PIN7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| PIN8 | Pinning labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PIN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PIN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next pinning, trust, verification, signing, attestation, provenance, generation, revision, commit, build, family, channel,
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
or tunnel-alerting change so variant, identity, subject, pinning kind, pinner, pinned value identity and status, scope, basis, pinned-at, expires-at, rotation and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
