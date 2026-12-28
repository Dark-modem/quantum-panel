# Registry process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (registry presentation, naming, variants,
identity, subject, registry kind, registry, record, registrar, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs registry itself: one published, governed account of
the named registry in which one named subject is recorded, naming identity, subject, registry kind, registry, record, registrar, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change. A peers-registry backup hint was not proof which peers were recorded, an agent-registry comment was not proof a fleet count read every record, a port-ownership registry claim was not proof any port record was shown, a Matrix node registered toast was not proof which node record persisted, an enrollment token was not proof an agent record exists, a revoked count was not proof the record was removed, and silence, delay, repeated
attempts, or an unverified override never prove registry is undeclared,
registering, registered, refused, deregistered, revoked, partial, failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported, or absent by themselves; that
judgement is published, never assumed. It changes no surface, implements
nothing, declares no registry account, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Registry is distinct from catalog, inventory, manifest, artifact, source, provider, origin, upstream, and
downstream relationships, relay or hop, chain or sequence, ordering,
duplicate or retransmission handling, packet loss, goodput, throughput,
traffic, usage, billable, wire, payload, overhead, ping, latency, jitter,
probe, diagnostics, benchmark, health, unknown, stale, empty, evaluation,
acceptance, sign-off, recommendation, apply, switch, failover, fix, sync,
update, and dash, zero, or badge presentation. A credential value is
never registry text: only a published credential state, scope, and
destination may be named, and no token, secret, or private key is ever
rendered or copied to prove a registry record.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Registry presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared registry treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Registry identity, subject, registry kind, registry, record, registrar, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, and registry semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a registry account on its own say-so, and no owner
treats another owner's silence as proof registry is undeclared,
registering, re-registering, refused, deregistered, revoked, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes
identity, subject, registry kind, registry, record, registrar, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change rules; UI/UX states how undeclared,
registering, re-registering, refused, deregistered, revoked, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported registry are
presented, named, and reached. Neither may invent the other's half:
presentation never states a registry, record, relation, revision, value, or
integrity rule Backend did not publish, and no surface presents a hint,
count, label, toast, or comment as governed registry in a way another surface
contradicts. A secret beside a registry-bearing surface is never registry
text, and no credential, token, or private key is ever rendered or
copied to prove registry. DevOps owns release, server,
credential, and server-token matters; Backend owns registry semantics;
neither ownership lets a surface invent the other's published facts.

## 2. Registry on merged `dev` today

No governed registry component ships, and whether registry means a peers
list inside an encrypted backup, the agent records behind a fleet count, a
planned port-ownership store, a Matrix node registration, or agent
enrollment is rebuilt surface by surface from competing dialects. Across
the fifteen panel script, markup, and style files checked on merged
`dev`, `registry` appears 5 times, `registries` zero, `register` 32,
`registered` 12, `registration` 3, `enroll` 65, `catalog` 79,
`inventory` 23, `manifest` 31, `artifact` 91, `source` 89, `provider`
32, `origin` 27, `upstream` 22, `downstream` zero, `remote` 342,
`fetch` 67, `download` 110, `upload` 91, `version` 320, `release` 173,
`update` 306, and `installed` 176, while the FA registry word and
`forced-colors` and `aria-keyshortcuts` appear zero times. No surface
names identity, subject, registry kind, registry, record, registrar, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change together beside the subject.

The backup hint is the first dialect, registry as a contents list. It
honestly names a full backup of FRP tomls, panel settings, peers
registry, and systemd units encrypted with OpenSSL AES-256-CBC keyed
from the panel password, in both markup and copy (`index.html:2887`;
`app.js:945`), but which peers are recorded, who registered them, when
the registry was observed, what it excludes, and whether the backup
holds every record or a partial set are never named beside the hint, so
a contents list stands in for a registry account.

The controller fleet is the second dialect, registry as a comment. It
honestly says real data comes from the agent registry, the agent-tunnel
orchestrator, and the security audit log, renders an unreachable source
as a dash and never a guess, counts online over total agents, and names
revoked agents beside version counts (`app.js:3116-3130`), but the word
registry never reaches the reader, no record identity, registrar,
observed-at, inclusion, exclusion, or freshness rule sits beside the
count, and revoked is a sub-count with no statement whether the record
persists, was deregistered, or was refused, so a comment stands in for a
registry account.

The firewall section is the third dialect, registry as a planned claim.
It honestly badges itself Planned — engine integrated, UI pending, says
the Session 1 engine is integrated with multi-backend detection,
snapshot, plan, apply with revert, and the controller port-ownership
registry, and shows no simulated data until the graphical port manager
arrives (`index.html:3250`), but no port record, owner, registrar,
observed-at, exclusion, or integrity rule is shown, and a reader cannot
tell whether the registry is empty, undeclared, unsupported in this UI,
or merely unrendered, so a planned claim stands in for a registry
account.

Matrix registration is the fourth dialect, registry as a bundle toast.
It honestly says the foreign side registers with the bundle, offers a
Register action for a pasted Matrix bundle, distinguishes no node
registered yet from a registered node, and reports Matrix node
registered or Matrix registration failed (`app.js:1259-1284`,
`1975-2005`, `2054-2063`), but which node record was created, who the
registrar was, what revision or value was recorded, when it was
observed, what was excluded, and how deregistration or refusal would
read are never named beside the toast, so a toast stands in for a
registry account.

Agent enrollment is the fifth dialect, registry as a token flow. It
honestly says one token enrolls exactly one endpoint agent, the token
is shown once, online agents take Matrix desired state and relay
commands, revoked agents can never connect again, and no agents
enrolled yet is an explicit empty state (`app.js:611-650`, `3130`,
`13064`; `index.html:3617-3670`), but minting a token, enrolling,
being registered, being revoked, and being deregistered are never
separated beside one record, no registrar, observed-at, inclusion,
exclusion, or freshness rule sits beside the agent, and the enrollment
name surviving a rename lives only in comments (`topology.js:69-72`),
so a token flow stands in for a registry account. One word carries a
backup contents list, a fleet comment, a planned port-ownership claim, a
Matrix bundle registration, and agent enrollment with no declared kind
beside any of them.

## 3. The registry contract

- **Registry must earn its authority.** Registry is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, registry kind, registry, record, registrar, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a registry label alone, a badge alone, a count value alone, a
  qualitative claim, an empty state, or direct labelling, carries the
  meaning. Presentation never creates a registry rule, or
  completion claim, and never derives registry from one label, URL, badge, count, or version.

- **No silent upgrade or downgrade.** A registry label is never dressed as a
  governed account, a catalogue position is never dressed as registry identity, an
  upstream pointer is never dressed as a consumed revision, an ok badge is never
  dressed as each record checked, a refused record is never dressed as
  registered, a conditional registry is never dressed as always available, a partial list is never dressed as the whole
  denominator, a legacy record is never dressed as freshly checked,
  and a stale check is never dressed as registered by adjacency.
  Presenting a fallback claim as an observed check, silence as
  undeclared, a loading read as registered, a neighbour subject's
  registry as this subject's registry, and a copied list as registered are
  forbidden.

- **One family, named variants.** Every registry variant is declared as
  one of: registered account (identity, subject, registry kind, registry, record, registrar, consumer, relation and revision
  rule, missing and refused records, registry, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change and sampled-at named); registering account (identity, subject, records checked so far, refusals found so far, and
  completion rule named, never final by adjacency); undeclared account (examined subject, candidate registries, and why no registry governs
  them named); branched account (branch condition, registry per branch,
  and merge rule named); partial account (covered and missing records
  or scope named); fallback account (registry mechanism, relation and revision
  rule, and unrun boundary named, never an observed check);
  historical account (identity, sampled-at, age, subject, derivation,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence (before-
  account identity, change applied, after-account identity, and
  rollback named, never the registry account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, registry kind, registry, record, registrar, consumer, relation and revision
  rule, missing and refused records,
  scope, derivation, exclusions, position, denominator, freshness, and
  change beside the subject.

- **Undeclared, registering, registered, refused, deregistered, revoked, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported are distinct facts.** No registry declared, a registration in
  progress, a completed registration, a subject matching its declared registry record, a
  subject refused by its declared registry, a deliberately partial registration,
  incomplete coverage, an registration that failed, an old account, a
  question presently unanswerable, a read still in flight, no account
  loaded, an account prevented by a named blocker, a legacy record,
  and a subject with no registry mechanism never share one dash, zero,
  badge, label, glyph, or sentence. A state that cannot be returned is
  named unreturned with its owner and next step, never rounded up to
  registered or refused.

- **Identity survives comparison.** One registry account keeps one
  declared identity, subject, registry kind, registry, record, registrar, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused records, registry, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rule wherever it is compared. A setup list beside a wizard, a
  before-sync check beside an after-sync check, a
  fallback claim beside an observed run, and a copied account beside
  the rendered account name whether they are one account continued,
  several accounts, or a re-register after new evidence, never an
  account whose registry, integrity rules, scope, or denominator
  silently changed.

- **Account, denominator, and exclusions carry the account.** Every
  registry value names registry, record, registrar, consumer, service, revision or value, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused records, registry, scope, position, denominator,
  derivation, and what was excluded: records not taken,
  records outside the scope, records beyond a stated cap, legacy records,
  and records the registry never reported. Position declares its
  denominator and whether it counts from the first shown record or the
  first record overall; a count without its denominator is a claim, and an ok badge without its integrity rule is
  not an account.

- **Absence is stated, never implied.** An unreported identity, subject,
  registry, record, registrar, consumer, service, revision or value, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused records,
  registry, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change is named in words
  and never a bare dash, supplied zero, hidden denominator, absent
  row, swallowed read, or label that quietly absorbed the gap. Records
  expected but missing, integrity rules expected but unsupported, and
  history expected but none recorded are part of the account, and the
  retry or re-register path is named without leaving a stale
  check dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, registry kind, registry, record, registrar, consumer, integrity rule, state, revision or value,
  missing and refused records, scope, derivation, position,
  denominator, freshness, and actions reachable, and dashboard, agent,
  topology, tunnel, core, and benchmark surfaces do not each invent a
  registry dialect. A surface with subject, registry, record, integrity rule,
  denominator, and scope in words is never replaced by a label alone
  on one surface, a feed row alone on a second, and absence on a
  third without a verdict recording why.

- **Change is a new account.** A re-register, subject change, registry
  added or removed, relation-and-revision-rule change, service change, registry change, scope change,
  derivation change, exclusion change, back navigation that reopens a
  registry, reset, or removal is a separate, named change with before and
  after identities, what evidence it preserves, what it withdraws, and
  how rollback or re-verification works. A manual re-register control, where one exists, is named as manual, names its subject,
  registry, integrity rule, scope, and denominator before it runs, and
  never silently spends a confirmation window, starts a sync, or
  replaces the previous account without naming the replacement.

- **Copy follows one system.** Registry state, subject, registry kind, registry, record, registrar, consumer, service, revision or value, revision or value,
  integrity rule, missing and refused records, denominator, scope,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries registry meaning in one language only, and registry wording
  is reconciled through that
  one system. Technical values, method and engine names, addresses, URLs,
  units, and timestamps inside FA sentences are isolated with `<bdi>`
  so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  registry-bearing subject names its subject, registry kind, registry, record, registrar, consumer, integrity rule,
  state, registry, scope, derivation,
  position, denominator, and freshness in words and never by colour,
  glyph, numeral, label, ring, or bold weight alone, and any action
  inside or beside a registry-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No registry
  option, subject, registry rule, derivation explanation,
  re-register path, or rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** A registry-bearing subject wraps
  with its surface without clipping identity, subject, registry kind, registry, record, registrar, consumer, service, revision or value, revision or value,
  integrity rule, missing and refused records,
  registry, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a registry-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every registry change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a registry label alone, a URL
alone, a version badge alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the registry
identity, subject, registry kind, registry, record, registrar, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, and registry semantics as published by Backend, including what happens on partial
coverage, refused record, missing registry, unsupported condition, stale
evidence, open-ended exposure, sync, rollback, and re-verification and
when the state takes effect; the variant and its presentation pattern
and undeclared, registering, registered, refused, deregistered, revoked, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported rule; the surfaces and sections affected; the registry and
call-site count counted on merged `dev` before the change, script-
injected markup included; wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing registry to
fake a declared account, hide a refused record, overwrite an account
silently, spend a confirmation window silently, declare agreement
without its evidence path, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Registry proof, every change

Proof is per surface, never per registry state in isolation, in FA and EN, light and dark.

- Every registry state actually takes effect with its declared variant
  and semantics: the declared identity, subject, registry kind, registry, record, registrar, consumer, relation and revision
  rule, missing and refused records, registry, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change are present at that call site,
  registered in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, registry kind, registry, record, registrar, consumer,
  integrity rule, undeclared, registering, registered, refused, deregistered, revoked, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported read in words, and
  empty, loading, and failed states are named, never an exact numeral,
  a bare dash, a bare question mark, a supplied zero, a hidden
  denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a history
  value, a history value beside a fresh account, every record registered,
  exactly one record refused, exactly one integrity rule unmeasured,
  zero records, exactly one record, two registries branched from one
  predecessor, a branch joined by the declared rule, a record refused after
  verification, a value at its denominator bound, one record
  beyond a stated cap, a partial scope beside a complete scope, a
  refused record beside a registered account, a stale account beside the
  previous account, registry label beside a registered check, a URL beside an
  registry account, FA beside EN, a fallback claim beside
  an observed run, an unsupported condition beside a supported
  condition, a copied account beside the rendered account, records
  expected but none checked, a subject added while registry checks,
  monitoring off beside a checked subject, a manual re-register beside an
  automatic check, a browser fallback beside a server value, an
  alert already open for a measured subject, and across a
  re-register render the declared state, verdict, and label, an
  registry claim follows exactly the declared rule, a partial account
  names every missing record or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one registry account keeps one registry record wherever
  it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, registry kind, registry, record, registrar, consumer, service, revision or value, revision or value,
  integrity rule, missing and refused records,
  registry, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or action
  control is hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.

- Subject identity and state read from words beside the registry state;
  removing colour, badge, label, glyph, and bold
  styling loses no information.

- Focus preserves update and re-render; registry controls are reachable
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a registry change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, registry-bearing updates still
  read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
registry acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the registry call sites counted on
   merged `dev`, script literals and injected markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant, presentation
   pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared registry treatment and the pilot
   surface in one pull request per task branch, titled with name
   and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors,
   across collapse widths and both plans; registry never silently
   shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically
   built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives
   the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same
   registry accounts; screenshots are re-taken, never carried over
   from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation paths the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only after
  proof of no remaining references, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Registry
  state and empty text follow the same rule; no registry or state word
  is baked into markup in one language only, and existing registry
  wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or
  a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own
  sections. Registry for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No registry change waives either
  gate; a destructive action beside a registry-bearing surface still
  confirms with focus on Cancel, and a busy action still announces
  busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no registry
  label calls an account registered, stale, online, or offline from an
  invented comparison, no bulk-selection registry pattern is
  introduced under D1, no agent sorting is introduced under D4, and
  the wizard-only weight edit keeps its declared steps rather than
  gaining a parallel path. `aria-keyshortcuts` is not invented for a
  manual registry control; any shortcut follows its own governed
  process.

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
registry score. A registry change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
registry, record, registrar, consumer, service, revision or value, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
freshness,
evidence gap, residual risk, and change, and identity in words, C4
registry state, consequence, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-
colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and refusal and identity,
registry state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning carries
peers-registry backup hint, agent-registry comment, port-ownership registry hint, Matrix registration, and
enrollment dialects with no declared identity, subject, registry kind, registry, record, registrar, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, a registry word shared between an artifact badge, a registry project, a silent fallback, a certificate issuer, an unnamed feed, a packet address, and a truth claim, badges and counts carried without their relation, revision, or integrity,
refused and excluded services with no place beside the registry subject,
and registry carried only by badges, counts, comments, positions, and pointers, with
undeclared, registering, registered, refused, deregistered, revoked, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported collapsed
into labels, numerals, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| REG1 | Manager verdict adopting this registry process | Manager, UI/UX |
| REG2 | One registry family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| REG3 | Identity, subject, registry kind, registry, record, registrar, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| REG4 | Subject identity and registry in words beside the registry-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| REG5 | Undeclared, registering, registered, refused, deregistered, revoked, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported registry states named | Frontend #2, Backend |
| REG6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| REG7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| REG8 | Registry labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| REG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| REG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next registry, catalog, inventory, manifest, artifact, source, provider, origin, downstream, upstream, relay, hop, chain, sequence, ordering,
duplicate, retransmission, goodput, benchmark, diagnostics, ping,
packet-loss, latency, jitter, speed, rate, throughput, traffic, usage,
billable, wire, payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, identity, subject, registry kind, registry, record, registrar, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.
