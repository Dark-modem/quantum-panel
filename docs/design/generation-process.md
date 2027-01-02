# Generation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (generation presentation, naming, variants,
identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs generation itself: one published, governed account
of the named generation of the named subject, naming identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change. A generation
label was not proof of a generation account, a larger generation
number was not proof of a newer subject, a freshness fence was not
proof of which candidate it admitted, a generated bundle, token,
certificate, config, or topology was not a generation, a revision,
version, or build string was not a generation, a Generated timestamp
was not a generation, a regenerate action was not proof a new
generation governs the subject, and silence, delay, repeated
attempts, or an unverified override never prove generation is
undeclared, checking, declared, issuing, issued, current, superseded,
expired, stale, rejected, withdrawn, empty, unknown, loading,
blocked, legacy, unsupported, selected, partial, and failed, or
absent by themselves; that judgement is published, never assumed. It changes no surface, implements nothing,
declares no generation account, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Generation is distinct from revision, commit, build, family, channel,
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
conflict, generate, generated, generator, regenerate, expiry,
counter, seed, random, switch, failover, fix, sync, typography, and dash, zero, or
badge presentation. A credential value is never generation text: only a
published credential status, source, and destination may be named, and
no token, secret, password, or private key is ever rendered or copied
to prove generation provenance.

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
| Generation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared generation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Generation identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change, and generation semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a generation account on its own say-so, and no owner
treats another owner's silence as proof generation is undeclared, checking, declared, issuing, issued, current, superseded, expired, stale, rejected, withdrawn, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change
rules; UI/UX states how undeclared, checking, declared, issuing, issued, current, superseded, expired, stale, rejected, withdrawn, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed generation states are presented, named, and
reached. Neither may invent the other's half: presentation never
states a generation, predecessor generation, freshness fence, or
expiry rule Backend did not publish, and no surface presents a
label, KPI, toast, chip, card, or comment as governed generation in a
way another surface contradicts. A secret beside a generation-bearing
surface is never generation text, and no credential, token, or private
key is ever rendered or copied to prove generation. DevOps owns release,
server, credential, and server-token matters; Backend owns generation
semantics; neither ownership lets a surface invent the other's
published facts.

## 2. Generation on merged `dev` today

No governed generation component ships, and whether generation means
a signed-catalog freshness fence, a generated bundle, token,
certificate, config, or topology, a parameter generator, a Generated
timestamp, a revision, or a version or build is rebuilt surface by
surface from competing dialects. Across the seventeen non-vendored
panel script, markup, and style files checked on merged `dev`,
standalone `generation` appears 7 times, `generations` zero,
`generated` 19, `generate` 19, `generator` 10, `regenerate` 12,
`expiry` 17, `expires` 12, `expired` 13, `stale` 33, `catalog` 70,
`signed` 33, `signature` 14, `revision` 4, `version` 252, `build`
47, `commit` 8, `channel` 130, `candidate` 25, `sequence` and
`epoch` and `nonce` zero, `counter` 15, `seed` 3, `random` 7,
`uuid` 7, نسل zero, تولید 3, ساخته 30, ایجاد 6, and `forced-colors`
and `aria-keyshortcuts` zero times. No surface names identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change together beside the subject.

The signed-catalog fence is the first dialect, generation as an
internal check. It honestly validates that the document channel
matches, generation is a safe integer of at least 1, the candidate
channel and generation match the document, and a stale selection is
refused (`app.js:4816`, `4826`, `4832`), but generation never reaches
the reader beside the target version, and no identity, subject,
predecessor generation, successor relation, scope or content,
publisher, consumer, issued-at, expires-at, inclusions, exclusions,
or verification result stands beside the candidate it admits, so a
fence stands in for a generation account.

The generated bundle is the second dialect, generation as a verb. It
honestly offers Generate foreign bundle, names the WireGuard keys it
carries, and tells the reader to paste the bundle generated on the
Iran server (`app.js:6671-6676`; `i18n-fa.js:110-118`), but no
generation identity, subject, predecessor generation, publisher,
consumer, channel, issued-at, expires-at, inclusions, exclusions, or
verification stands beside the bundle, and whether a newer bundle
supersedes it is never stated, so a verb stands in for a generation
account.

The generated token and certificate are the third dialect, generation
as rotation. Surfaces honestly name an auto-generated token, Generate
/ Rotate Token, and Regenerate Server Certificate with the CA staying
the same (`app.js:4081`, `8206-8213`; `index.html:2392`, `3322`,
`3415`), but no generation, predecessor generation, issued-at,
expires-at, consumer, inclusions, exclusions, or verification stands
beside the rotated subject, and a credential value is never
generation text, so rotation stands in for a generation account.

The parameter generator is the fourth dialect, generation as a
button. Engine and wizard fields honestly render a generate button
beside a masked secret, name the in-browser generator and the uuid
generator in comments, and keep the value out of the rendered field
(`meshtabs.js:266`, `1034`, `1141-1174`; `wizard.js:21`, `246-275`),
but no generation identity, subject, publisher, consumer, issued-at,
expires-at, inclusions, exclusions, or verification stands beside
the generated value, so a button stands in for a generation account.

The generated topology and config are the fifth dialect, generation
as creation. The wizard honestly names review and create as generate,
then weights, then forwards, then status, and posts to
topologies/generate (`wizard.js:562`, `616-634`), and expert JSON is
merged over the generated config (`app.js:7386`), but no generation,
predecessor generation, successor relation, scope or content,
publisher, consumer, issued-at, expires-at, or verification stands
beside the created subject, so creation stands in for a generation
account.

The Generated timestamp is the sixth dialect, generation as a time.
The checker summary honestly renders Generated with the value isolated
in `<bdi>` and treats an empty generated value as no checker data yet
(`app.js:14386-14389`; `i18n-fa.js:3866`), but that timestamp names
no generation identity, subject, predecessor generation, publisher,
consumer, channel, expires-at, inclusions, exclusions, or
verification, and whether it is current, superseded, expired, or
merely the last one reported is never stated, so a time stands in
for a generation account.

The revision, version, and build are the seventh dialect, generation
as absence. The applied-revision KPI and Installed build honestly
label their values (`mesh.js:48`, `853`; `index.html:3165`), but no
generation, predecessor generation, publisher, issued-at, expires-at,
freshness fence, or verification stands beside them, a missing value
renders as a bare dash, and the same word generate carries bundle,
token, certificate, parameter, topology, and config meanings a few
tabs away with no kind qualifier beside any of them, so absence
stands in for a generation account.

## 3. The generation contract

- **Generation must earn its authority.** Generation is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a generation label alone, a KPI alone, a toast alone, a comment
  alone, an empty state, or direct labelling, carries the meaning.
  Presentation never creates a generation rule, or completion claim, and
  never derives generation from one label, value, toast, generation, or
  version shape.

- **No silent generation or change.** A generation label is never dressed
  as a governed account, an issued generation is never dressed as the
  current generation, a selected generation is never dressed as current, a
  derived kind is never dressed as a reported one, a shared word is
  never dressed as shared provenance, a partial subject list is never
  dressed as the whole denominator, a legacy generation is never dressed
  as a declared generation, and a stale value is never dressed as
  current by adjacency. Presenting a fallback claim as an observed
  check, silence as undeclared, a loading read as current, a neighbour
  subject's generation as this subject's generation, and a copied list as
  current are forbidden.

- **One generation, named variants.** Every generation variant is declared
  as one of: declared account (identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change named); lineage account (subject,
  generation, predecessor generation, successor relation, publisher,
  and issued-at named, never lineage by adjacency); fence account
  (generation, channel, expires-at, freshness fence, and verification
  named, never an upgrade, downgrade, or channel switch by itself);
  undeclared account (examined subject, candidate generations, and why
  no generation governs them named); empty account (generation, subject,
  and why nothing was issued named); legacy account (legacy generation,
  declared-generation relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects
  named); fallback account (generation mechanism, predecessor generation, and unrun
  boundary named, never an observed check); historical account
  (identity, observed-at, age, subject, generation, predecessor generation, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the generation account itself); or copied or exported
  account (language, redaction rule, identity, and completeness
  named). Each variant states subject, generation kind, generation,
  predecessor generation, successor relation, scope and content,
  publisher, consumer, channel, issued-at, expires-at, missing and
  excluded subjects, freshness fence, verification, exclusions, position, denominator,
  freshness, and change beside the subject.

- **Undeclared, checking, declared, issuing, issued, current, superseded, expired, stale, rejected, withdrawn, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed are distinct facts.** No generation declared, a
  check in progress, a generation declared for the subject, a
  generation being issued, a generation issued but not yet current,
  the generation governing the subject now, a generation replaced by
  a newer one, a generation past its expires-at, an old value, a
  generation refused by its consumer, a generation withdrawn by its
  publisher, a generation with nothing issued, a question presently
  unanswerable, a read still in flight, an account prevented by a
  named blocker, a legacy generation, a subject with no generation
  mechanism, a generation chosen in a select, deliberately partial
  coverage, incomplete coverage, and a check that failed never share
  one dash, zero, badge, label, glyph, or sentence. A state that
  cannot be returned is named unreturned with its owner and next step,
  never rounded up to issued or current.

- **Identity survives comparison.** One generation account keeps one
  declared identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change rule wherever it is compared. A selected generation beside
  the current generation, a panel generation beside an agent generation, a
  before-check beside an after-check, and a copied account beside the
  rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an account
  whose generation kind, predecessor generation, scope, or denominator silently
  changed.

- **Account, denominator, and exclusions carry the account.** Every
  generation value names generation, predecessor generation, successor
  relation, scope and content, publisher, consumer, channel,
  issued-at, expires-at, freshness fence, inclusions, exclusions,
  verification, observed-at, missing and excluded subjects, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the generation never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  claim, and an issued value without its freshness fence is not an
  account.

- **Absence is stated, never implied.** An unreported identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change is named in
  words and never a bare dash, supplied zero, hidden denominator,
  absent row, swallowed read, or label that quietly absorbed the gap.
  Subjects expected but missing, verification expected but
  unsupported, and lineage expected but none recorded are part of the
  account, and the retry or re-check path is named without leaving a
  stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, generation kind, generation,
  predecessor generation, successor relation, scope and content,
  publisher, consumer, channel, issued-at, expires-at, state,
  observed-at, missing and excluded subjects, freshness fence,
  position, denominator, freshness, and actions completed,
  and dashboard, agent, topology, tunnel, core, and benchmark surfaces
  do not each invent a generation dialect. A surface with subject,
  generation, predecessor generation, denominator, and scope in words is never
  replaced by a label alone on one surface, a toast alone on a second,
  and absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, subject
  added or removed, predecessor-generation change, generation change,
  scope change, freshness-fence change, exclusion change, back navigation that
  reopens a generation, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves, what
  it withdraws, and how rollback or re-verification works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, generation, predecessor generation, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  change, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Generation state, subject, generation kind,
  generation, predecessor generation, successor relation, scope and
  content, publisher, consumer, channel, issued-at, expires-at,
  freshness fence, verification, observed-at, missing and excluded subjects,
  denominator, scope, exclusion, empty, loading, failed, stale,
  blocked, and unsupported text follows SC9 and the approved FA/EN
  copy system; no parallel synonym, English-only label, or new
  hardcoded sentence carries generation meaning in one language only,
  and generation wording is reconciled through that one system.
  Technical values, method and engine names, addresses, URLs, units,
  and timestamps inside FA sentences are isolated with `<bdi>` so
  order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  generation-bearing subject names its subject, generation kind, generation,
  predecessor generation, successor relation, scope and content,
  publisher, consumer, channel, issued-at, expires-at, state,
  freshness fence, position,
  denominator, and freshness in words and never by colour, glyph,
  numeral, label, ring, or bold weight alone, and any action inside or
  beside a generation-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No generation option, subject,
  predecessor generation, freshness-fence explanation, re-check path, or rollback
  path is reachable only by hover or `title`.

- **Size and survival are declared.** A generation-bearing subject wraps
  with its surface without clipping identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with a
  keyboard-completed path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a generation-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every generation change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a generation label alone, a
KPI alone, a toast alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the generation identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change,
and generation semantics as published by Backend, including what happens
on partial coverage, excluded subject, missing generation, unsupported
condition, stale evidence, open-ended exposure, generation change,
rollback, and re-verification and when the state takes effect; the
variant and its presentation pattern and undeclared, checking, declared, issuing, issued, current, superseded, expired, stale, rejected, withdrawn, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed rule; the surfaces and
sections affected; the generation and call-site count counted on merged
`dev` before the change, script-injected markup included; wording in
FA and EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing generation to fake a declared account, hide an
excluded subject, overwrite an account silently, spend a confirmation
window silently, declare agreement without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is invented here;
an unreturned account stays unapplied. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Generation proof, every change

Proof is per surface, never per generation state in isolation, in FA and
EN, light and dark.

- Every generation state actually takes effect with its declared variant
  and semantics: the declared identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change are present at that call site,
  completed in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, generation
  kind, generation, predecessor, successor relation, scope and content,
  publisher, issued-at, owner, consumer, undeclared, checking, declared, issuing, issued, current, superseded, expired, stale, rejected, withdrawn, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed read in words, and empty,
  loading, and failed states are named, never an exact numeral, a bare
  dash, a bare question mark, a supplied zero, a hidden denominator,
  or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared generation, an empty generation beside a declared generation,
  every subject covered, exactly one subject excluded, exactly one
  predecessor generation unmeasured, zero subjects, exactly one subject, two
  generations offered from one predecessor generation, a legacy generation beside a
  declared generation, a subject excluded after verification, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account,
  fence beside a completed check, a generate button beside a generation
  account, FA beside EN, a fallback claim beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while generation checks, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside a generation change, a downgrade beside a generation change, a
  selected generation beside the current generation, an issued
  generation beside an expired generation, a rejected generation
  beside a withdrawn generation, a panel generation beside an agent
  generation, a revision beside a generation, a generated bundle
  beside a generation account, a Generated timestamp beside a fence, a
  draft beside an applied change, and across a re-check render the
  declared state, verdict, and label, a generation claim follows exactly
  the declared rule, a partial account names every missing subject or
  condition, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one generation
  account keeps one generation wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.

- Subject identity and state read from words beside the generation
  state; removing colour, badge, label, glyph, and bold styling loses
  no information.

- Focus preserves update and re-render; generation controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a generation change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, generation-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never generation acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the generation call
   sites counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared generation treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; generation never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same generation accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Generation state and empty
  text follow the same rule; no generation or state word is baked into
  markup in one language only, and existing generation wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Generation
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No generation change waives either gate; a
  destructive action beside a generation-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no generation
  label calls an account current, stale, online, or offline from an
  invented comparison, no bulk-selection generation pattern is introduced
  under D1, no agent sorting is introduced under D4, and the wizard-only
  weight edit keeps its declared steps rather than gaining a parallel
  path. `aria-keyshortcuts` is not invented for a manual generation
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
generation score. A generation change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
generation with named variants and semantics only, C3 identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change, and identity
in words, C4 generation state, consequence, and named states stated, C5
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
pass; generation and semantics, subject and lineage and identity,
generation state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries signed-catalog-fence, generated-bundle,
generated-token-or-certificate, parameter-generator,
generated-topology-or-config, Generated-timestamp, and
revision-or-version-absence dialects with no declared
identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change, a generation word shared between a fence, a bundle, a token, a
button, a topology, a timestamp, and an absence, values carried
without their freshness fence, excluded subjects with no place beside
the generation subject, and generation carried only by fences, bundles, tokens, buttons,
topologies, timestamps, and absences,
with undeclared, checking, declared, issuing, issued, current, superseded, expired, stale, rejected, withdrawn, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| GEN1 | Manager verdict adopting this generation process | Manager, UI/UX |
| GEN2 | One governed generation, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| GEN3 | Identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| GEN4 | Subject identity and generation in words beside the generation-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| GEN5 | Undeclared, checking, declared, issuing, issued, current, superseded, expired, stale, rejected, withdrawn, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed generation states named | Frontend #2, Backend |
| GEN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| GEN7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| GEN8 | Generation labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| GEN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| GEN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next generation, revision, commit, build, family, channel,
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
or tunnel-alerting change so variant, identity, subject, generation kind, generation, predecessor generation, successor relation, scope and content, publisher, consumer, channel, issued-at, expires-at, freshness fence, inclusions, exclusions, verification, observed-at, freshness, evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
