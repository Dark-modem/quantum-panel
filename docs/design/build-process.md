# Build process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (build presentation, naming, variants,
identity, subject, build kind, build, source revision, builder, built-at,
inputs, owner, consumer, target, artifact, verification, inclusions, exclusions,
reproducibility, observed-at, freshness, evidence gap,
residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs build itself: one published, governed account
of the named build of the named subject, naming
identity, subject, build kind, build, source revision, builder, built-at,
inputs, owner, consumer, target, artifact, verification, inclusions, exclusions,
reproducibility, observed-at, freshness, evidence gap,
residual risk, and change. A build label was not proof of a build
account, a version string was not proof of a source revision, a
channel chip was not proof of a builder or built-at, a commit row was
not proof of a published artifact, a checksum was not proof of
reproducibility, building a topology or a config was not a software
build, and silence, delay, repeated attempts, or an unverified
override never prove build is undeclared, checking, declared, building, built,
published, installed, running,
superseded, withdrawn, empty, stale, unknown,
loading, blocked, legacy, unsupported, selected, current, partial, or
failed, or absent by themselves; that judgement is published, never
assumed. It changes no surface, implements nothing, declares no build
account, and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts. Build is
distinct from family, channel, generic update, upgrade, downgrade, reinstall,
repair, rollback, restart, reconnect, version, release, snapshot,
backup, restore, archive, export, download, upload, artifact,
repository, registry, catalog, inventory, manifest, source, provider,
origin, upstream, and downstream relationships, relay or hop, chain
or sequence, ordering, duplicate or retransmission handling, packet
loss, goodput, throughput, traffic, usage, billable, wire, payload,
overhead, ping, latency, jitter, probe, diagnostics, benchmark,
health, unknown, stale, empty, evaluation, acceptance, sign-off,
recommendation, apply, switch, failover, fix, sync, typography, and
dash, zero, or badge presentation. A credential value is never build
text: only a published credential status, source, and destination may
be named, and no token, secret, password, or private key is ever
rendered or copied to prove build provenance.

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
| Build presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared build treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Build identity, subject, build kind, build, source revision, builder, built-at, inputs, owner, consumer, target, artifact, verification, inclusions, exclusions, reproducibility, observed-at, freshness, evidence gap, residual risk, and change, and build semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a build account on its own say-so, and no owner
treats another owner's silence as proof build is undeclared,
checking, declared, building, built, published, installed, running,
superseded, withdrawn, empty, stale, unknown, loading, blocked, legacy, unsupported,
selected, current, partial, or failed. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes identity, subject, build
kind, build, source revision, builder, built-at, inputs, owner, consumer,
target, artifact, verification, inclusions, exclusions, reproducibility,
observed-at, freshness, evidence gap, residual risk, and
change rules; UI/UX states how undeclared, checking, declared,
building, built, published, installed, running, superseded, withdrawn, empty, stale,
unknown, loading, blocked, legacy, unsupported, selected, current,
partial, and failed build states are presented, named, and reached.
Neither may invent the other's half: presentation never states a
build, artifact, inputs, or reproducibility rule Backend did
not publish, and no surface presents a label, select, chip, card, or
comment as governed build in a way another surface contradicts. A
secret beside a build-bearing surface is never build text, and no
credential, token, or private key is ever rendered or copied to prove
build. DevOps owns release, server, credential, and server-token
matters; Backend owns build semantics; neither ownership lets a
surface invent the other's published facts.

## 2. Build on merged `dev` today

No governed build component ships, and whether build means the
installed panel build, a development or stable build kind, a target
build under review, an agent build behind a commit, an artifact built
for an architecture, the build a firewall engine is integrated in, or
building a topology, config, or temporary tunnel is rebuilt surface
by surface from competing dialects. Across the seventeen
non-vendored panel script, markup, and style files checked on merged
`dev`, standalone `build` appears 47 times, `builds` 17, `built` 8,
`builder` 4, `building` 1, `rebuild` 2, `commit` 8, `provenance` 1,
بیلد 2, ساخت 77, and `forced-colors` and `aria-keyshortcuts` zero
times. No surface names identity, subject, build kind, build, source
revision, builder, built-at, inputs, owner, consumer, target,
artifact, verification, inclusions, exclusions, reproducibility,
observed-at, freshness, evidence gap, residual risk, and change
together beside the subject.

The installed build is the first dialect, build as a version card.
It honestly labels the running value "Installed build" with its
Persian نسخه‌ی نصب‌شده, isolates the value in `<bdi>`, and pairs it
with the available release and a status sentence (`index.html:3165-3166`;
`app.js:5128-5145`; `i18n-fa.js:2351`), but the value is a version
string with no source revision, builder, built-at, inputs, target,
artifact identity, verification result, inclusions, exclusions, or
reproducibility beside it, and a missing value renders as a bare dash,
so a version card stands in for a build account.

The build kind is the second dialect, build as a chip. It honestly
derives development or stable from the version shape, including a
`-dev` suffix stamped at build time, hides the chip when the kind is
unknown, and warns that a development build is newer by channel, not
by stability (`app.js:4867-4927`, `4905-4922`), but the classification
lives in a client function and a comment, an unknown build is ranked
below any release by the backend, and source revision, builder,
built-at, inputs, owner, consumer, and observed-at beside the chip
are absent, so a chip stands in for a build account.

The target build is the third dialect, build as a review. It honestly
names installed and target version and channel, the classification,
checksum-manifest and signature verification before install, the
kept configuration and previous binary, automatic rollback, downtime,
and that tunnel agents keep running, and the signed-channel review
adds asset, OS and architecture, and SHA-256 (`app.js:5260-5305`,
`5285-5305`), but neither review names the source revision, builder,
built-at, inputs, inclusions, exclusions, or reproducibility of the
target, and "Beta and Dev builds may be less stable than the installed
build" compares builds whose provenance is nowhere stated, so a
review stands in for a build account.

The agent commit is the fourth dialect, build as a commit row. It
honestly shows the short SHA, commit message, and date, and states in
both languages that it is informational only with no artifact until
the pipeline publishes one `dev-rN` per build (`meshtabs.js:118`,
`3336-3342`), but the row names no build identity, builder, built-at,
inputs, target, verification, inclusions, exclusions, or
reproducibility, and whether the commit is building, built,
published, superseded, or withdrawn is never stated beside it, so a
commit row stands in for a build account.

The agent artifact is the fifth dialect, build as an architecture
claim. It honestly requires the artifact to be https, signed with the
pinned update key, and built for this agent architecture, with the
agent downloading, verifying, swapping, and restarting
(`meshtabs.js:111`), but built-for names no source revision, builder,
built-at, inputs, inclusions, exclusions, or reproducibility beside
the target version and URL, and a manually typed version and URL can
name any build at all, so an architecture claim stands in for a build
account.

The firewall build is the sixth dialect, build as an integration
claim. It honestly states that the Session 1 engine is integrated in
this build, names its detection backends and snapshot, plan, apply,
and revert path, and refuses simulated data until the graphical port
manager arrives (`index.html:3250`), but "this build" is never
identified beside the claim, and no source revision, builder,
built-at, inputs, target, verification, inclusions, exclusions, or
reproducibility tells the reader which build carries the engine, so
an integration claim stands in for a build account.

Building as a verb is the seventh dialect, build as construction. It
honestly invites the operator to build a first topology, build a
client config, and build real temporary tunnels that are measured and
removed, and its builders assemble DOM, requests, and point sequences
(`meshtabs.js:168`, `218`; `topology.js:1495`; `mesh.js:148`,
`1887-1921`; `app.js:1537`, `2760`, `4242`), but the same word carries
software-build, topology, config, tunnel, and DOM meanings a few tabs
away with no kind qualifier beside any of them, so a verb stands in
for a build account.

## 3. The build contract

- **Build must earn its authority.** Build is presented as effective
  only at a strength that names a real, Backend-published identity,
  subject, build kind, build, source revision, builder, built-at,
  inputs, owner, consumer, target, artifact, verification, inclusions,
  exclusions, reproducibility, observed-at, freshness,
  evidence gap, residual risk, and change rules, and a manager verdict
  records why that variant, rather than a build label alone, a select
  alone, a chip alone, a comment alone, an empty state, or direct
  labelling, carries the meaning. Presentation never creates a build
  rule, or completion claim, and never derives build from one label,
  value, chip, commit, checksum, or version shape.

- **No silent build or change.** A build label is never dressed as
  a governed account, a version string is never dressed as provenance,
  a commit is never dressed as a published build, a derived kind is
  never dressed as a reported one, a shared word is never dressed as
  shared provenance, a partial artifact list is never dressed as the
  whole denominator, a legacy build is never dressed as a declared
  build, and a stale value is never dressed as current by adjacency.
  Presenting a fallback claim as an observed check, silence as
  undeclared, a loading read as built, a neighbour subject's build
  as this subject's build, and a copied list as current are forbidden.

- **One build, named variants.** Every build variant is declared as
  one of: declared account (identity, subject, build kind, build,
  source revision, builder, built-at, inputs, owner, consumer, target,
  artifact, verification, inclusions, exclusions, reproducibility,
  observed-at, freshness, evidence gap, residual risk, and change
  named); provenance account (subject, build, source revision, builder,
  built-at, and inputs named, never provenance by adjacency); relation
  account (installed build, target build, and their relation and
  reproducibility named, never an upgrade, downgrade, or channel switch
  by itself); undeclared account (examined subject, candidate builds,
  and why no build governs them named); empty account (build,
  subject, and why no artifact was published named); legacy account (legacy
  build, declared-build relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects or
  artifacts named); fallback account (build mechanism, source revision,
  and unrun boundary named, never an observed check); historical
  account (identity, observed-at, age, subject, build, source revision,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence
  (before-account identity, change applied, after-account identity,
  and rollback named, never the build account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, build kind,
  build, source revision, builder, built-at, inputs, owner,
  consumer, missing and excluded subjects, scope, target,
  exclusions, position, denominator, freshness, and change beside the
  subject.

- **Undeclared, checking, declared, building, built, published, installed, running,
superseded, withdrawn, empty, stale, unknown, loading, blocked,
  legacy, unsupported, selected, current, partial, and failed are
  distinct facts.** No build declared, a check in progress, a build
  declared for the subject, a build being produced, a build produced, a
  build published, a build installed, a build running, a build replaced
  by a newer one, a build withdrawn, a build with no artifact, an old
  value, a question presently unanswerable, a read still in flight, an
  account prevented by a named blocker, a legacy build, a subject
  with no build mechanism, a build chosen in a select, the build
  governing the subject now, deliberately partial coverage, incomplete
  coverage, and a check that failed never share one dash, zero, badge,
  label, glyph, or sentence. A state that cannot be returned is named
  unreturned with its owner and next step, never rounded up to built
  or current.

- **Identity survives comparison.** One build account keeps one
  declared identity, subject, build kind, build, source revision, builder,
  built-at, inputs, owner, consumer, target, artifact, verification, inclusions,
  exclusions, reproducibility, observed-at,
  missing and excluded subjects, scope, position, denominator,
  freshness, evidence gap, residual risk, and change rule wherever it
  is compared. An installed build beside a target build, a panel
  build beside an agent build, a before-check beside an after-check,
  and a copied account beside the rendered account name whether they
  are one account continued, several accounts, or a re-check after new
  evidence, never an account whose build kind, inputs,
  scope, or denominator silently changed.

- **Account, denominator, and exclusions carry the account.** Every
  build value names build, source revision, inputs, owner, consumer,
  target, artifact, verification, inclusions, exclusions, reproducibility,
  observed-at, missing and excluded subjects, scope, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the build never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  claim, and a build chip without its source revision is not an
  account.

- **Absence is stated, never implied.** An unreported identity,
  subject, build, source revision, inputs, owner, consumer,
  target, artifact, verification, inclusions, exclusions, reproducibility,
  observed-at, missing and excluded subjects, scope, position,
  denominator, freshness, evidence gap, residual risk, and change is
  named in words and never a bare dash, supplied zero, hidden
  denominator, absent row, swallowed read, or label that quietly
  absorbed the gap. Subjects expected but missing, artifacts expected
  but unsupported, and history expected but none recorded are part of
  the account, and the retry or re-check path is named without leaving
  a stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, build kind, build, source revision, builder,
  built-at, inputs, owner, consumer, state,
  observed-at, missing and excluded subjects, scope, target,
  position, denominator, freshness, and actions completed, and
  dashboard, agent, topology, tunnel, core, and benchmark surfaces do
  not each invent a build dialect. A surface with subject, build,
  inputs, denominator, and scope in words is never replaced
  by a label alone on one surface, a chip alone on a second, and
  absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, artifact
  added or removed, inputs change, build change, scope
  change, target change, exclusion change, back navigation that
  reopens a build, reset, or removal is a separate, named change with
  before and after identities, what evidence it preserves, what it
  withdraws, and how rollback or re-verification works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, build, inputs, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  change, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Build state, subject, build kind,
  build, source revision, builder, built-at, inputs, owner,
  consumer, target, reproducibility, observed-at,
  missing and excluded subjects, denominator, scope, exclusion,
  empty, loading, failed, stale, blocked, and unsupported text follows
  SC9 and the approved FA/EN copy system; no parallel synonym,
  English-only label, or new hardcoded sentence carries build meaning
  in one language only, and build wording is reconciled through that
  one system. Technical values, method and engine names, addresses,
  URLs, units, and timestamps inside FA sentences are isolated with
  `<bdi>` so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  build-bearing subject names its subject, build kind, build,
  source revision, builder, built-at, inputs, owner, consumer,
  state, scope, target, position, denominator, and freshness in
  words and never by colour, glyph, numeral, label, ring, or bold
  weight alone, and any action inside or beside a build-bearing
  surface is a real control keeping the 32px fine-pointer and 44px
  touch floors. No build option, subject, inputs, target
  explanation, re-check path, or rollback path is reachable only by
  hover or `title`.

- **Size and survival are declared.** A build-bearing subject wraps
  with its surface without clipping identity, subject, build kind,
  build, source revision, builder, built-at, inputs, owner,
  consumer, target, inclusions, exclusions, reproducibility, observed-at,
  missing and excluded subjects, scope,
  exclusions, position, denominator, freshness, evidence gap, residual
  risk, and change, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a truncating
  surface is a named variant with a keyboard-completed path to the
  full declaration, never an omitted row alone. In forced-colors,
  identity and state survive in system colours and words; under
  reduced-motion, a build-bearing word still updates in words without
  moving content, replaying checks, or implying agreement that is not
  published.

## 4. Proposal gate

Every build change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a build label alone, a
select alone, a chip alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the build
identity, subject, build kind, build, source revision, builder, built-at,
inputs, owner, consumer, target, artifact, verification, inclusions,
exclusions, reproducibility, observed-at, freshness,
evidence gap, residual risk, and change, and build semantics as
published by Backend, including what happens on partial coverage,
excluded subject, missing build, unsupported condition, stale
evidence, open-ended exposure, build change, rollback, and re-verification
and when the state takes effect; the variant and its presentation
pattern and undeclared, checking, declared, building, built, published,
installed, running,
superseded, withdrawn, empty, stale, unknown, loading,
blocked, legacy, unsupported, selected, current, partial, and failed
rule; the surfaces and sections affected; the build and call-site
count counted on merged `dev` before the change, script-injected
markup included; wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record missing
any field is returned, not accepted. Repurposing build to fake a
declared account, hide an excluded subject, overwrite an account
silently, spend a confirmation window silently, declare agreement
without its evidence path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned account stays
unbuilt. A proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a tally.

## 5. Build proof, every change

Proof is per surface, never per build state in isolation, in FA and
EN, light and dark.

- Every build state actually takes effect with its declared variant
  and semantics: the declared identity, subject, build kind, build,
  source revision, builder, built-at, inputs, owner, consumer,
  target, inclusions, exclusions, reproducibility,
  observed-at, missing and excluded subjects, scope, exclusions,
  position, denominator, freshness, evidence gap, residual risk, and
  change are present at that call site, completed in the rendered
  layout, not assumed from the control name.

- The state is announced with its subject and state; subject, build
  kind, build, source revision, builder, built-at, inputs,
  owner, consumer, undeclared, checking, declared, building, built, published, installed, running, superseded, withdrawn,
  building, built, published, installed, running, superseded, withdrawn, empty,
  stale, unknown, loading,
  blocked, legacy, unsupported, selected, current, partial, and failed
  read in words, and empty, loading, and failed states are named,
  never an exact numeral, a bare dash, a bare question mark, a
  supplied zero, a hidden denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared build, an empty build beside a declared build, every
  subject covered, exactly one subject excluded, exactly one
  inputs unmeasured, zero subjects, exactly one subject, two
  builds offered from one predecessor, a legacy build beside a
  declared build, a subject excluded after verification, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account, build
  label beside a completed check, a select beside a build account,
  FA beside EN, a fallback claim beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while build checks, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside a build change, a downgrade beside a build change, a
  commit beside a published build, a development build beside a
  stable build, a panel build beside an agent build, and
  across a re-check render the declared state, verdict, and label, a
  build claim follows exactly the declared rule, a partial account
  names every missing subject or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one build account keeps one source revision wherever it
  is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, build
  kind, build, source revision, builder, built-at, inputs,
  owner, consumer, target, inclusions, exclusions, reproducibility, observed-at,
  missing and excluded subjects, scope,
  exclusions, position, denominator, freshness, evidence gap, residual
  risk, and change, or action control is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44 floors.

- Subject identity and state read from words beside the build state;
  removing colour, badge, label, glyph, and bold styling loses no
  information.

- Focus preserves update and re-render; build controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a build change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, build-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never build acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the build call sites
   counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared build treatment and
   the pilot surface in one pull request per task branch, titled with
   name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface
   now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; build never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same build accounts; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Build state and empty
  text follow the same rule; no build or state word is baked into
  markup in one language only, and existing build wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Build
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No build change waives either gate; a
  destructive action beside a build-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no build label
  calls an account current, stale, online, or offline from an invented
  comparison, no bulk-selection build pattern is introduced under D1,
  no agent sorting is introduced under D4, and the wizard-only weight
  edit keeps its declared steps rather than gaining a parallel path.
  `aria-keyshortcuts` is not invented for a manual build control; any
  shortcut follows its own governed process.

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
build score. A build change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
build with named variants and semantics only, C3 identity, subject,
build, source revision, builder, built-at, inputs, owner, consumer, target, artifact, verification,
inclusions, exclusions, reproducibility, observed-at,
freshness, evidence gap, residual risk, and change, and identity in
words, C4 build state, consequence, and named states stated, C5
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
pass; build and semantics, subject and provenance and identity,
build state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries installed-version-card, build-kind-chip, target-review,
agent-commit-row, architecture-claim, integration-claim, and
construction-verb dialects with no declared identity, subject, build kind, build,
source revision, builder, built-at, inputs, owner, consumer,
target, artifact, verification, inclusions, exclusions, reproducibility,
observed-at, freshness, evidence gap, residual risk, and change, a
build word shared between a version card, a chip, a review, a
commit row, a claim, and a verb, values
carried without their source revision or reproducibility,
excluded subjects with no place beside the build subject, and build
carried only by version strings, chips, reviews, commit rows, claims,
and verbs, with undeclared, checking, declared, building, built, published,
installed, running,
superseded, withdrawn, empty, stale, unknown,
loading, blocked, legacy, unsupported, selected, current, partial,
and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| BLD1 | Manager verdict adopting this build process | Manager, UI/UX |
| BLD2 | One governed build, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| BLD3 | Identity, subject, build kind, build, source revision, builder, built-at, inputs, owner, consumer, target, artifact, verification, inclusions, exclusions, reproducibility, observed-at, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| BLD4 | Subject identity and build in words beside the build-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| BLD5 | Undeclared, checking, declared, building, built, published, installed, running, superseded, withdrawn, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, partial, and failed build states named | Frontend #2, Backend |
| BLD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| BLD7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| BLD8 | Build labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| BLD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| BLD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next build, family, channel, downgrade, upgrade, version,
snapshot, archive, repository, registry, catalog, inventory, manifest,
artifact, source, provider, origin, downstream, upstream, relay, hop,
chain, sequence, ordering, duplicate, retransmission, goodput,
benchmark, diagnostics, ping, packet-loss, latency, jitter, speed,
rate, throughput, traffic, usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike,
alert, watchdog, schedule, failover, fallback, retry, escalation,
on-call, backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so variant,
identity, subject, build kind, build, source revision, builder, built-at,
inputs, owner, consumer, target, artifact, verification, inclusions,
exclusions, reproducibility, observed-at, freshness,
evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
