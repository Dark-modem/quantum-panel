# Commit process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (commit presentation, naming, variants,
identity, subject, commit kind, commit, repository and branch/ref, author and committer, authored-at and committed-at,
parent and changes, owner, consumer, build relation, artifact relation, verification, inclusions, exclusions,
revert relation, observed-at, freshness, evidence gap,
residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs commit itself: one published, governed account
of the named commit of the named subject, naming
identity, subject, commit kind, commit, repository and branch/ref, author and committer, authored-at and committed-at,
parent and changes, owner, consumer, build relation, artifact relation, verification, inclusions, exclusions,
revert relation, observed-at, freshness, evidence gap,
residual risk, and change. A commit label was not proof of a commit
account, a short SHA was not proof of a repository, branch, or parent,
a commit message was not proof of its changes, a version string was
not proof of a commit, a checksum was not proof of a source commit,
staging or applying a change was not a source commit, and silence,
delay, repeated attempts, or an unverified override never prove
commit is undeclared, checking, declared, unbuilt, building, built,
published, installed, running, superseded, reverted, withdrawn,
empty, stale, unknown, loading, blocked, legacy, unsupported,
selected, current, partial, or failed, or absent by themselves; that
judgement is published, never assumed. It changes no surface, implements nothing, declares no commit
account, and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts. Commit is
distinct from build, family, channel, generic update, upgrade, downgrade, reinstall,
repair, rollback, restart, reconnect, version, release, snapshot,
backup, restore, archive, export, download, upload, artifact,
repository, registry, catalog, inventory, manifest, source, provider,
origin, upstream, and downstream relationships, relay or hop, chain
or sequence, ordering, duplicate or retransmission handling, packet
loss, goodput, throughput, traffic, usage, billable, wire, payload,
overhead, ping, latency, jitter, probe, diagnostics, benchmark,
health, unknown, stale, empty, evaluation, acceptance, sign-off,
recommendation, apply, save, confirm, draft, staged, transaction, switch, failover, fix, sync, typography, and
dash, zero, or badge presentation. A credential value is never commit
text: only a published credential status, source, and destination may
be named, and no token, secret, password, or private key is ever
rendered or copied to prove commit provenance.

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
| Commit presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared commit treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Commit identity, subject, commit kind, commit, repository and branch/ref, author and committer, authored-at and committed-at, parent and changes, owner, consumer, build relation, artifact relation, verification, inclusions, exclusions, revert relation, observed-at, freshness, evidence gap, residual risk, and change, and commit semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a commit account on its own say-so, and no owner
treats another owner's silence as proof commit is undeclared,
checking, declared, unbuilt, building, built, published, installed, running,
superseded, reverted, withdrawn, empty, stale, unknown, loading, blocked, legacy, unsupported,
selected, current, partial, or failed. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes identity, subject, commit
kind, commit, repository and branch/ref, author and committer, authored-at and committed-at, parent and changes, owner, consumer,
build relation, artifact relation, verification, inclusions, exclusions, revert relation,
observed-at, freshness, evidence gap, residual risk, and
change rules; UI/UX states how undeclared, checking, declared,
unbuilt, building, built, published, installed, running, superseded, reverted, withdrawn, empty, stale,
unknown, loading, blocked, legacy, unsupported, selected, current,
partial, and failed commit states are presented, named, and reached.
Neither may invent the other's half: presentation never states a
commit, artifact, parent and changes, or revert relation rule Backend did
not publish, and no surface presents a label, select, chip, card, or
comment as governed commit in a way another surface contradicts. A
secret beside a commit-bearing surface is never commit text, and no
credential, token, or private key is ever rendered or copied to prove
commit. DevOps owns release, server, credential, and server-token
matters; Backend owns commit semantics; neither ownership lets a
surface invent the other's published facts.

## 2. Commit on merged `dev` today

No governed commit component ships, and whether commit means the
agent dev commit behind a short SHA, the source behind an installed
version, the source behind a signed candidate, a staged artifact, a
firewall snapshot-plan-apply change, a topology draft, or a generic
save, apply, or confirm action is rebuilt surface by surface from
competing dialects. Across the seventeen non-vendored panel script,
markup, and style files checked on merged `dev`, standalone `commit`
appears 8 times, `commits`, `committed`, and `committing` zero,
`sha` 9, `revision` 5, `provenance` 1, `build` 47, `version` 288,
`release` 119, `apply` 158, `confirm` 78, `save` 168, `persist` 6,
`transaction` 2, `atomic` 1, `draft` 1, `staged` 3, کامیت and تعهد
zero, ثبت 68, اعمال 99, ذخیره 112, and `forced-colors` and
`aria-keyshortcuts` zero times. No surface names identity, subject,
commit kind, commit, repository and branch/ref, parent and changes,
author and committer, authored-at and committed-at, owner, consumer,
build relation, artifact relation, verification, inclusions,
exclusions, revert relation, observed-at, freshness, evidence gap,
residual risk, and change together beside the subject.

The agent dev commit is the first dialect, commit as a row. It
honestly shows the short SHA, commit message, and date, and states in
both languages that it is informational only with no artifact until
the pipeline publishes one `dev-rN` per build (`meshtabs.js:118`,
`3305`, `3339-3342`, `3359`), but the row truncates the SHA to seven
characters and the message to 120, and names no repository,
branch/ref, parent, author, committer, authored-at, committed-at,
changes, inclusions, exclusions, owner, consumer, build relation, or
revert relation, and whether it is unbuilt, building, built,
published, superseded, reverted, or withdrawn is never stated beside
it, so a row stands in for a commit account.

The installed version is the second dialect, commit as absence. It
honestly labels the running value "Installed build", isolates it in
`<bdi>`, and pairs it with the available release and a status
sentence (`index.html:3165-3166`; `app.js:5128-5145`;
`i18n-fa.js:2351`), but no commit, repository, branch/ref, parent,
author, committer, authored-at, committed-at, or changes stand beside
the version, and a missing value renders as a bare dash, so absence
stands in for a commit account.

The signed candidate is the third dialect, commit as a generation.
It honestly validates channel, generation, expiry, candidate
identity, component, OS, architecture, version, asset name, and
SHA-256 before review or posting, and refuses a stale selection
(`app.js:4792-4844`, `5256-5275`), but generation and candidate
identity stay in internal checks, and no commit, repository,
branch/ref, parent, author, committer, authored-at, committed-at,
changes, inclusions, or exclusions reach the reader beside the
target version, so a generation stands in for a commit account.

The target review is the fourth dialect, commit as verification. It
honestly names installed and target version and channel,
classification, checksum-manifest and signature verification before
install, the kept configuration and previous binary, automatic
rollback, downtime, and that tunnel agents keep running, and the
signed-channel review adds asset, OS and architecture, and SHA-256
(`app.js:5260-5305`, `5285-5305`), but neither review names the
commit either version came from, its repository, branch/ref, parent,
author, committer, authored-at, committed-at, changes, inclusions,
exclusions, or revert relation, so verification stands in for a
commit account.

The staged artifact is the fifth dialect, commit as staging. It
honestly stages only a fresh signed candidate, requires the server
to confirm `staged` with active status unknown, and states that the
running version has not been confirmed (`app.js:13965-14006`), but
staging names no source commit, repository, branch/ref, parent,
author, committer, authored-at, committed-at, changes, inclusions,
exclusions, or revert relation beside the staged artifact, and
`staged` can be misread as committed or running, so staging stands
in for a commit account.

The firewall change is the sixth dialect, commit as apply. It
honestly names snapshot, plan, apply with revert, the detection
backends, and the port-ownership registry, and refuses simulated
data until the graphical port manager arrives (`index.html:3250`),
but no commit identity, subject change set, parent, author,
committer, authored-at, committed-at, inclusions, exclusions, or
revert relation tells the reader which change would be committed or
reverted, so apply stands in for a commit account.

The draft and generic action are the seventh dialect, commit as a
verb. A topology comment keeps the localStorage draft working
(`topology.js:469`), theme and language persist locally
(`app.js:564-566`, `1317`), and save, apply, and confirm actions
carry changes across the panel, but none names whether the result
is a draft, a staged change, an applied change, a persisted
preference, or a source commit, and the same words carry all five
meanings a few tabs away with no kind qualifier beside any of them,
so a verb stands in for a commit account.

## 3. The commit contract

- **Commit must earn its authority.** Commit is presented as effective
  only at a strength that names a real, Backend-published identity,
  subject, commit kind, commit, repository and branch/ref, author and committer, authored-at and committed-at,
  parent and changes, owner, consumer, build relation, artifact relation, verification, inclusions,
  exclusions, revert relation, observed-at, freshness,
  evidence gap, residual risk, and change rules, and a manager verdict
  records why that variant, rather than a commit label alone, a select
  alone, a row alone, a comment alone, an empty state, or direct
  labelling, carries the meaning. Presentation never creates a commit
  rule, or completion claim, and never derives commit from one label,
  value, row, short SHA, checksum, or version shape.

- **No silent commit or change.** A commit label is never dressed as
  a governed account, a version string is never dressed as provenance,
  a commit is never dressed as a published build, a derived kind is
  never dressed as a reported one, a shared word is never dressed as
  shared provenance, a partial artifact list is never dressed as the
  whole denominator, a legacy commit is never dressed as a declared
  commit, and a stale value is never dressed as current by adjacency.
  Presenting a fallback claim as an observed check, silence as
  undeclared, a loading read as built, a neighbour subject's commit
  as this subject's commit, and a copied list as current are forbidden.

- **One commit, named variants.** Every commit variant is declared as
  one of: declared account (identity, subject, commit kind, commit,
  repository and branch/ref, author and committer, authored-at and committed-at, parent and changes, owner, consumer, build relation,
  artifact relation, verification, inclusions, exclusions, revert relation,
  observed-at, freshness, evidence gap, residual risk, and change
  named); provenance account (subject, commit, repository and branch/ref, parent and changes, author and committer, and authored-at and committed-at named, never provenance by adjacency); relation
  account (installed commit, target commit, and their relation and
  revert relation named, never an upgrade, downgrade, or channel switch
  by itself); undeclared account (examined subject, candidate commits,
  and why no commit governs them named); empty account (commit,
  subject, and why no artifact was published named); legacy account (legacy
  commit, declared-commit relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects or
  artifacts named); fallback account (commit mechanism, repository and branch/ref,
  and unrun boundary named, never an observed check); historical
  account (identity, observed-at, age, subject, commit, repository and branch/ref,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence
  (before-account identity, change applied, after-account identity,
  and rollback named, never the commit account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, commit kind,
  commit, repository and branch/ref, author and committer, authored-at and committed-at, parent and changes, owner,
  consumer, missing and excluded subjects, scope, build relation,
  exclusions, position, denominator, freshness, and change beside the
  subject.

- **Undeclared, checking, declared, unbuilt, building, built, published, installed, running,
superseded, reverted, withdrawn, empty, stale, unknown, loading, blocked,
  legacy, unsupported, selected, current, partial, and failed are
  distinct facts.** No commit declared, a check in progress, a commit
  declared for the subject, a commit with no build yet, a build being produced from it, a commit built, a
  commit published, a commit installed, a commit running, a commit replaced
  by a newer one, a commit reverted, a commit withdrawn, a commit with no artifact, an old
  value, a question presently unanswerable, a read still in flight, an
  account prevented by a named blocker, a legacy commit, a subject
  with no commit mechanism, a commit chosen in a select, the commit
  governing the subject now, deliberately partial coverage, incomplete
  coverage, and a check that failed never share one dash, zero, badge,
  label, glyph, or sentence. A state that cannot be returned is named
  unreturned with its owner and next step, never rounded up to built
  or current.

- **Identity survives comparison.** One commit account keeps one
  declared identity, subject, commit kind, commit, repository and branch/ref, author and committer,
  authored-at and committed-at, parent and changes, owner, consumer, build relation, artifact relation, verification, inclusions,
  exclusions, revert relation, observed-at,
  missing and excluded subjects, scope, position, denominator,
  freshness, evidence gap, residual risk, and change rule wherever it
  is compared. An installed commit beside a target commit, a panel
  commit beside an agent commit, a before-check beside an after-check,
  and a copied account beside the rendered account name whether they
  are one account continued, several accounts, or a re-check after new
  evidence, never an account whose commit kind, parent and changes,
  scope, or denominator silently changed.

- **Account, denominator, and exclusions carry the account.** Every
  commit value names commit, repository and branch/ref, parent and changes, owner, consumer,
  build relation, artifact relation, verification, inclusions, exclusions, revert relation,
  observed-at, missing and excluded subjects, scope, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the commit never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  claim, and a short SHA without its repository and branch/ref is not an
  account.

- **Absence is stated, never implied.** An unreported identity,
  subject, commit, repository and branch/ref, parent and changes, owner, consumer,
  build relation, artifact relation, verification, inclusions, exclusions, revert relation,
  observed-at, missing and excluded subjects, scope, position,
  denominator, freshness, evidence gap, residual risk, and change is
  named in words and never a bare dash, supplied zero, hidden
  denominator, absent row, swallowed read, or label that quietly
  absorbed the gap. Subjects expected but missing, artifacts expected
  but unsupported, and history expected but none recorded are part of
  the account, and the retry or re-check path is named without leaving
  a stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, commit kind, commit, repository and branch/ref, author and committer,
  authored-at and committed-at, parent and changes, owner, consumer, state,
  observed-at, missing and excluded subjects, scope, build relation,
  position, denominator, freshness, and actions completed, and
  dashboard, agent, topology, tunnel, core, and benchmark surfaces do
  not each invent a commit dialect. A surface with subject, commit,
  parent and changes, denominator, and scope in words is never replaced
  by a label alone on one surface, a row alone on a second, and
  absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, artifact
  added or removed, parent and changes change, commit change, scope
  change, build-relation change, exclusion change, back navigation that
  reopens a commit, reset, or removal is a separate, named change with
  before and after identities, what evidence it preserves, what it
  withdraws, and how rollback or re-verification works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, commit, parent and changes, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  change, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Commit state, subject, commit kind,
  commit, repository and branch/ref, author and committer, authored-at and committed-at, parent and changes, owner,
  consumer, build relation, artifact relation, revert relation, observed-at,
  missing and excluded subjects, denominator, scope, exclusion,
  empty, loading, failed, stale, blocked, and unsupported text follows
  SC9 and the approved FA/EN copy system; no parallel synonym,
  English-only label, or new hardcoded sentence carries commit meaning
  in one language only, and commit wording is reconciled through that
  one system. Technical values, method and engine names, addresses,
  URLs, units, and timestamps inside FA sentences are isolated with
  `<bdi>` so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  commit-bearing subject names its subject, commit kind, commit,
  repository and branch/ref, author and committer, authored-at and committed-at, parent and changes, owner, consumer,
  state, scope, build relation, position, denominator, and freshness in
  words and never by colour, glyph, numeral, label, ring, or bold
  weight alone, and any action inside or beside a commit-bearing
  surface is a real control keeping the 32px fine-pointer and 44px
  touch floors. No commit option, subject, parent and changes, build-relation
  explanation, re-check path, or rollback path is reachable only by
  hover or `title`.

- **Size and survival are declared.** A commit-bearing subject wraps
  with its surface without clipping identity, subject, commit kind,
  commit, repository and branch/ref, author and committer, authored-at and committed-at, parent and changes, owner,
  consumer, build relation, inclusions, exclusions, revert relation, observed-at,
  missing and excluded subjects, scope,
  exclusions, position, denominator, freshness, evidence gap, residual
  risk, and change, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a truncating
  surface is a named variant with a keyboard-completed path to the
  full declaration, never an omitted row alone. In forced-colors,
  identity and state survive in system colours and words; under
  reduced-motion, a commit-bearing word still updates in words without
  moving content, replaying checks, or implying agreement that is not
  published.

## 4. Proposal gate

Every commit change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a commit label alone, a
select alone, a row alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the commit
identity, subject, commit kind, commit, repository and branch/ref, author and committer, authored-at and committed-at,
parent and changes, owner, consumer, build relation, artifact relation, verification, inclusions,
exclusions, revert relation, observed-at, freshness,
evidence gap, residual risk, and change, and commit semantics as
published by Backend, including what happens on partial coverage,
excluded subject, missing commit, unsupported condition, stale
evidence, open-ended exposure, commit change, rollback, and re-verification
and when the state takes effect; the variant and its presentation
pattern and undeclared, checking, declared, unbuilt, building, built, published,
installed, running,
superseded, reverted, withdrawn, empty, stale, unknown, loading,
blocked, legacy, unsupported, selected, current, partial, and failed
rule; the surfaces and sections affected; the commit and call-site
count counted on merged `dev` before the change, script-injected
markup included; wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record missing
any field is returned, not accepted. Repurposing commit to fake a
declared account, hide an excluded subject, overwrite an account
silently, spend a confirmation window silently, declare agreement
without its evidence path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned account stays
unbuilt. A proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a tally.

## 5. Commit proof, every change

Proof is per surface, never per commit state in isolation, in FA and
EN, light and dark.

- Every commit state actually takes effect with its declared variant
  and semantics: the declared identity, subject, commit kind, commit,
  repository and branch/ref, author and committer, authored-at and committed-at, parent and changes, owner, consumer,
  build relation, inclusions, exclusions, revert relation,
  observed-at, missing and excluded subjects, scope, exclusions,
  position, denominator, freshness, evidence gap, residual risk, and
  change are present at that call site, completed in the rendered
  layout, not assumed from the control name.

- The state is announced with its subject and state; subject, commit
  kind, commit, repository and branch/ref, author and committer, authored-at and committed-at, parent and changes,
  owner, consumer, undeclared, checking, declared, unbuilt, building, built, published, installed, running, superseded, reverted, withdrawn, empty,
  stale, unknown, loading,
  blocked, legacy, unsupported, selected, current, partial, and failed
  read in words, and empty, loading, and failed states are named,
  never an exact numeral, a bare dash, a bare question mark, a
  supplied zero, a hidden denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared commit, an empty commit beside a declared commit, every
  subject covered, exactly one subject excluded, exactly one
  parent and changes unmeasured, zero subjects, exactly one subject, two
  commits offered from one predecessor, a legacy commit beside a
  declared commit, a subject excluded after verification, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account, commit
  row beside a completed check, a select beside a commit account,
  FA beside EN, a fallback claim beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while commit checks, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside a commit change, a downgrade beside a commit change, a
  commit beside a published build, a development commit beside a
  stable commit, a panel commit beside an agent commit, a staged artifact beside a source commit, a draft beside an applied change, and
  across a re-check render the declared state, verdict, and label, a
  commit claim follows exactly the declared rule, a partial account
  names every missing subject or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one commit account keeps one commit wherever it
  is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, commit
  kind, commit, repository and branch/ref, author and committer, authored-at and committed-at, parent and changes,
  owner, consumer, build relation, inclusions, exclusions, revert relation, observed-at,
  missing and excluded subjects, scope,
  exclusions, position, denominator, freshness, evidence gap, residual
  risk, and change, or action control is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44 floors.

- Subject identity and state read from words beside the commit state;
  removing colour, badge, label, glyph, and bold styling loses no
  information.

- Focus preserves update and re-render; commit controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a commit change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, commit-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never commit acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the commit call sites
   counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared commit treatment and
   the pilot surface in one pull request per task branch, titled with
   name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface
   now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; commit never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same commit accounts; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Commit state and empty
  text follow the same rule; no commit or state word is baked into
  markup in one language only, and existing commit wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Commit
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No commit change waives either gate; a
  destructive action beside a commit-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no commit label
  calls an account current, stale, online, or offline from an invented
  comparison, no bulk-selection commit pattern is introduced under D1,
  no agent sorting is introduced under D4, and the wizard-only weight
  edit keeps its declared steps rather than gaining a parallel path.
  `aria-keyshortcuts` is not invented for a manual commit control; any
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
commit score. A commit change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
commit with named variants and semantics only, C3 identity, subject,
commit, repository and branch/ref, author and committer, authored-at and committed-at, parent and changes, owner, consumer, build relation, artifact relation, verification,
inclusions, exclusions, revert relation, observed-at,
freshness, evidence gap, residual risk, and change, and identity in
words, C4 commit state, consequence, and named states stated, C5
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
pass; commit and semantics, subject and provenance and identity,
commit state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries agent-commit-row, installed-version-absence, signed-generation,
target-verification, staged-artifact, firewall-apply, and
draft-or-generic-action dialects with no declared identity, subject, commit kind, commit,
repository and branch/ref, author and committer, authored-at and committed-at, parent and changes, owner, consumer,
build relation, artifact relation, verification, inclusions, exclusions, revert relation,
observed-at, freshness, evidence gap, residual risk, and change, a
commit word shared between a row, an absence, a generation, a
verification, a staging, an apply, and a verb, values
carried without their commit or revert relation,
excluded subjects with no place beside the commit subject, and commit
carried only by short SHAs, version strings, generations, reviews,
staging, applies, drafts, and verbs, with undeclared, checking, declared, unbuilt, building, built, published,
installed, running,
superseded, reverted, withdrawn, empty, stale, unknown,
loading, blocked, legacy, unsupported, selected, current, partial,
and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CMT1 | Manager verdict adopting this commit process | Manager, UI/UX |
| CMT2 | One governed commit, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CMT3 | Identity, subject, commit kind, commit, repository and branch/ref, author and committer, authored-at and committed-at, parent and changes, owner, consumer, build relation, artifact relation, verification, inclusions, exclusions, revert relation, observed-at, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| CMT4 | Subject identity and commit in words beside the commit-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| CMT5 | Undeclared, checking, declared, unbuilt, building, built, published, installed, running, superseded, reverted, withdrawn, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, partial, and failed commit states named | Frontend #2, Backend |
| CMT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CMT7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| CMT8 | Commit labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CMT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CMT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next commit, build, family, channel, downgrade, upgrade, version,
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
identity, subject, commit kind, commit, repository and branch/ref, author and committer, authored-at and committed-at,
parent and changes, owner, consumer, build relation, artifact relation, verification, inclusions,
exclusions, revert relation, observed-at, freshness,
evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
