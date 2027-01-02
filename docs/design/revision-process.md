# Revision process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (revision presentation, naming, variants,
identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs revision itself: one published, governed account
of the named revision of the named subject, naming identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change. A revision
label was not proof of a revision account, an applied-revision value
was not proof of which desired revision it answered, a push toast was
not proof of delivery or acknowledgement, a generation was not a
revision, a version or build string was not a revision, a history
chart was not a revision lineage, a save or apply was not a new
revision, a port or DNAT conflict was not an edit conflict, and
silence, delay, repeated attempts, or an unverified override never
prove revision is undeclared, checking, declared, desired, queued, delivered, applied, acknowledged, superseded, reverted, rejected, conflicted, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, partial, and failed, or absent by themselves; that judgement is
published, never assumed. It changes no surface, implements nothing,
declares no revision account, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Revision is distinct from commit, build, family, channel,
generic update, upgrade, downgrade, reinstall, repair, rollback,
restart, reconnect, version, release, snapshot, backup, restore,
archive, export, download, upload, artifact, repository, registry,
catalog, inventory, manifest, source, provider, origin, upstream, and
downstream relationships, relay or hop, chain or sequence, ordering,
duplicate or retransmission handling, packet loss, goodput,
throughput, traffic, usage, billable, wire, payload, overhead, ping,
latency, jitter, probe, diagnostics, benchmark, health, unknown,
stale, empty, evaluation, acceptance, sign-off, recommendation,
apply, save, confirm, draft, staged, transaction, generation, history,
conflict, switch, failover, fix, sync, typography, and dash, zero, or
badge presentation. A credential value is never revision text: only a
published credential status, source, and destination may be named, and
no token, secret, password, or private key is ever rendered or copied
to prove revision provenance.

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
| Revision presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared revision treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Revision identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change, and revision semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a revision account on its own say-so, and no owner
treats another owner's silence as proof revision is undeclared, checking, declared, desired, queued, delivered, applied, acknowledged, superseded, reverted, rejected, conflicted, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, partial, and failed. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change
rules; UI/UX states how undeclared, checking, declared, desired, queued, delivered, applied, acknowledged, superseded, reverted, rejected, conflicted, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, partial, and failed revision states are presented, named, and
reached. Neither may invent the other's half: presentation never
states a revision, predecessor, desired or applied relation, or
conflict rule Backend did not publish, and no surface presents a
label, KPI, toast, chip, card, or comment as governed revision in a
way another surface contradicts. A secret beside a revision-bearing
surface is never revision text, and no credential, token, or private
key is ever rendered or copied to prove revision. DevOps owns release,
server, credential, and server-token matters; Backend owns revision
semantics; neither ownership lets a surface invent the other's
published facts.

## 2. Revision on merged `dev` today

No governed revision component ships, and whether revision means an
agent's applied desired-state revision, a pushed profile revision, a
signed-catalog generation, an installed version or build, a dev commit
row, a traffic or benchmark history, or a generic save, apply, draft,
or conflict is rebuilt surface by surface from competing dialects.
Across the seventeen non-vendored panel script, markup, and style
files checked on merged `dev`, standalone `revision` appears 4 times,
`revisions`, `revised`, and `revise` zero, `applied_revision` 1,
`commit` 8, `version` 252, `generation` 7, `sequence` and `etag` zero,
`conflict` 10, `stale` 33, `modified` zero, `history` 69, `rollback`
18, `revert` 5, `snapshot` 5, `draft` 1, `apply` 131, `save` 142,
`persist` 6, بازبینی 10, ویرایش 24, نسخه 114, تاریخچه 8, بازگردانی
22, and `forced-colors` and `aria-keyshortcuts` zero times. No surface
names identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change together beside the subject.

The applied-revision KPI is the first dialect, revision as a value.
It honestly labels the agent value "Applied revision" in EN and keeps
the English word in FA as «revision اعمال‌شده», truncates it with the
full value only in `title`, and pairs it with last-seen
(`mesh.js:48`, `186`, `853`; `trunc` at `mesh.js:449-451`), but no
desired or pending revision, predecessor, successor, scope or content,
actor, created-at, owner, consumer, acknowledgement, inclusions,
exclusions, or conflict relation stands beside it, a missing value
renders as a bare dash, and whether the value is current, superseded,
rejected, or merely the last one reported is never stated, so a value
stands in for a revision account.

The push toast is the second dialect, revision as a suffix. It
honestly says "Pushed to agent" and appends `rev` plus the returned
revision when one comes back, in both languages (`mesh.js:107`,
`239`, `1554`), but a second push toast names no revision at all
(`mesh.js:2033`), and neither toast distinguishes desired, queued,
delivered, applied, and acknowledged, names the predecessor it
replaces, or states what happens if the agent never answers, so a
suffix stands in for a revision account.

The signed-catalog generation is the third dialect, revision as a
generation. It honestly validates channel, generation, and expiry
before review or posting and refuses a stale selection
(`app.js:4816`, `4826`, `4832`), but generation stays in internal
checks, never reaches the reader beside the target version, and is a
catalog freshness fence, not the revision of the subject being
changed, so a generation stands in for a revision account.

The installed version is the fourth dialect, revision as absence. It
honestly labels the running value "Installed build" and pairs it with
the available release (`index.html:3165`; `app.js:1244`), but no
revision, predecessor, actor, created-at, scope, or acknowledgement
stands beside the version, and a missing value renders as a bare
dash, so absence stands in for a revision account.

The dev commit row is the fifth dialect, revision as a commit. It
honestly states in both languages that it is informational only with
no artifact until the pipeline publishes one `dev-rN` per build
(`meshtabs.js:118`), but a commit row names no revision kind,
predecessor or successor relation for the subject, desired or applied
relation, or acknowledgement, and whether it supersedes, reverts, or
was rejected is never stated beside it, so a commit stands in for a
revision account.

History is the sixth dialect, revision as a chart. Traffic and
benchmark surfaces honestly keep recorded history and name a stale or
empty history in words (`app.js:789`, `808`, `2661`, `9913`), but a
history series names no revision identity, predecessor chain, actor,
inclusions, exclusions, or conflict relation for the subject it
describes, and browser `history` carries navigation state a few lines
away (`app.js:450`), so a chart stands in for a revision account.

The draft, generic action, and conflict are the seventh dialect,
revision as a verb. A topology comment keeps the localStorage draft
working (`topology.js:469`), save and apply actions carry changes
across the panel, and every named conflict is a port or DNAT conflict
with its owner (`app.js:1761`, `7458`, `8054-8089`), but none names
whether a save created a new revision, which predecessor an edit was
based on, or what an edit conflict — two actors changing one subject
from one predecessor — would look like, and the same words carry all
of these meanings a few tabs away with no kind qualifier beside any of
them, so a verb stands in for a revision account.

## 3. The revision contract

- **Revision must earn its authority.** Revision is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a revision label alone, a KPI alone, a toast alone, a comment
  alone, an empty state, or direct labelling, carries the meaning.
  Presentation never creates a revision rule, or completion claim, and
  never derives revision from one label, value, toast, generation, or
  version shape.

- **No silent revision or change.** A revision label is never dressed
  as a governed account, an applied value is never dressed as the
  desired revision, a queued revision is never dressed as applied, a
  derived kind is never dressed as a reported one, a shared word is
  never dressed as shared provenance, a partial subject list is never
  dressed as the whole denominator, a legacy revision is never dressed
  as a declared revision, and a stale value is never dressed as
  current by adjacency. Presenting a fallback claim as an observed
  check, silence as undeclared, a loading read as applied, a neighbour
  subject's revision as this subject's revision, and a copied list as
  current are forbidden.

- **One revision, named variants.** Every revision variant is declared
  as one of: declared account (identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change named); lineage account (subject,
  revision, predecessor, successor relation, actor, and created-at
  named, never lineage by adjacency); relation account (desired
  revision, applied revision, and their relation and acknowledgement
  named, never an upgrade, downgrade, or channel switch by itself);
  undeclared account (examined subject, candidate revisions, and why
  no revision governs them named); empty account (revision, subject,
  and why nothing was applied named); legacy account (legacy revision,
  declared-revision relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects
  named); fallback account (revision mechanism, predecessor, and unrun
  boundary named, never an observed check); historical account
  (identity, observed-at, age, subject, revision, predecessor, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the revision account itself); or copied or exported
  account (language, redaction rule, identity, and completeness
  named). Each variant states subject, revision kind, revision,
  predecessor, successor relation, scope and content, actor,
  created-at, owner, consumer, missing and excluded subjects, desired
  relation, applied relation, exclusions, position, denominator,
  freshness, and change beside the subject.

- **Undeclared, checking, declared, desired, queued, delivered, applied, acknowledged, superseded, reverted, rejected, conflicted, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, partial, and failed are distinct facts.** No revision declared, a
  check in progress, a revision declared for the subject, a revision
  desired but not yet queued, a revision queued for delivery, a
  revision delivered but not yet applied, a revision applied, a
  revision acknowledged by its consumer, a revision replaced by a
  newer one, a revision reverted, a revision rejected by its consumer,
  a revision in edit conflict with another, a revision with nothing
  applied, an old value, a question presently unanswerable, a read
  still in flight, an account prevented by a named blocker, a legacy
  revision, a subject with no revision mechanism, a revision chosen in
  a select, the revision governing the subject now, deliberately
  partial coverage, incomplete coverage, and a check that failed never
  share one dash, zero, badge, label, glyph, or sentence. A state that
  cannot be returned is named unreturned with its owner and next step,
  never rounded up to applied or current.

- **Identity survives comparison.** One revision account keeps one
  declared identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change rule wherever it is compared. A desired revision beside
  an applied revision, a panel revision beside an agent revision, a
  before-check beside an after-check, and a copied account beside the
  rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an account
  whose revision kind, predecessor, scope, or denominator silently
  changed.

- **Account, denominator, and exclusions carry the account.** Every
  revision value names revision, predecessor, successor relation,
  scope and content, owner, consumer, desired relation, applied
  relation, acknowledgement, inclusions, exclusions, conflict
  relation, observed-at, missing and excluded subjects, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the revision never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  claim, and an applied value without its desired relation is not an
  account.

- **Absence is stated, never implied.** An unreported identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change is named in
  words and never a bare dash, supplied zero, hidden denominator,
  absent row, swallowed read, or label that quietly absorbed the gap.
  Subjects expected but missing, acknowledgements expected but
  unsupported, and lineage expected but none recorded are part of the
  account, and the retry or re-check path is named without leaving a
  stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, revision kind, revision, predecessor,
  successor relation, scope and content, actor, created-at, owner,
  consumer, state, observed-at, missing and excluded subjects, desired
  relation, position, denominator, freshness, and actions completed,
  and dashboard, agent, topology, tunnel, core, and benchmark surfaces
  do not each invent a revision dialect. A surface with subject,
  revision, predecessor, denominator, and scope in words is never
  replaced by a label alone on one surface, a toast alone on a second,
  and absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, subject
  added or removed, predecessor change, revision change, scope change,
  desired-relation change, exclusion change, back navigation that
  reopens a revision, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves, what
  it withdraws, and how rollback or re-verification works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, revision, predecessor, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  change, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Revision state, subject, revision kind,
  revision, predecessor, successor relation, scope and content, actor,
  created-at, owner, consumer, desired relation, applied relation,
  conflict relation, observed-at, missing and excluded subjects,
  denominator, scope, exclusion, empty, loading, failed, stale,
  blocked, and unsupported text follows SC9 and the approved FA/EN
  copy system; no parallel synonym, English-only label, or new
  hardcoded sentence carries revision meaning in one language only,
  and revision wording is reconciled through that one system.
  Technical values, method and engine names, addresses, URLs, units,
  and timestamps inside FA sentences are isolated with `<bdi>` so
  order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  revision-bearing subject names its subject, revision kind, revision,
  predecessor, successor relation, scope and content, actor,
  created-at, owner, consumer, state, desired relation, position,
  denominator, and freshness in words and never by colour, glyph,
  numeral, label, ring, or bold weight alone, and any action inside or
  beside a revision-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No revision option, subject,
  predecessor, desired-relation explanation, re-check path, or rollback
  path is reachable only by hover or `title`.

- **Size and survival are declared.** A revision-bearing subject wraps
  with its surface without clipping identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with a
  keyboard-completed path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a revision-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every revision change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a revision label alone, a
KPI alone, a toast alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the revision identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change,
and revision semantics as published by Backend, including what happens
on partial coverage, excluded subject, missing revision, unsupported
condition, stale evidence, open-ended exposure, revision change,
rollback, and re-verification and when the state takes effect; the
variant and its presentation pattern and undeclared, checking, declared, desired, queued, delivered, applied, acknowledged, superseded, reverted, rejected, conflicted, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, partial, and failed rule; the surfaces and
sections affected; the revision and call-site count counted on merged
`dev` before the change, script-injected markup included; wording in
FA and EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing revision to fake a declared account, hide an
excluded subject, overwrite an account silently, spend a confirmation
window silently, declare agreement without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is invented here;
an unreturned account stays unapplied. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Revision proof, every change

Proof is per surface, never per revision state in isolation, in FA and
EN, light and dark.

- Every revision state actually takes effect with its declared variant
  and semantics: the declared identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change are present at that call site,
  completed in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, revision
  kind, revision, predecessor, successor relation, scope and content,
  actor, created-at, owner, consumer, undeclared, checking, declared, desired, queued, delivered, applied, acknowledged, superseded, reverted, rejected, conflicted, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, partial, and failed read in words, and empty,
  loading, and failed states are named, never an exact numeral, a bare
  dash, a bare question mark, a supplied zero, a hidden denominator,
  or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared revision, an empty revision beside a declared revision,
  every subject covered, exactly one subject excluded, exactly one
  predecessor unmeasured, zero subjects, exactly one subject, two
  revisions offered from one predecessor, a legacy revision beside a
  declared revision, a subject excluded after verification, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account,
  revision KPI beside a completed check, a toast beside a revision
  account, FA beside EN, a fallback claim beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while revision checks, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside a revision change, a downgrade beside a revision change, a
  desired revision beside an applied revision, a queued revision
  beside an acknowledged revision, a rejected revision beside a
  conflicted revision, a panel revision beside an agent revision, a
  generation beside a revision, a history chart beside a lineage, a
  draft beside an applied change, and across a re-check render the
  declared state, verdict, and label, a revision claim follows exactly
  the declared rule, a partial account names every missing subject or
  condition, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one revision
  account keeps one revision wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.

- Subject identity and state read from words beside the revision
  state; removing colour, badge, label, glyph, and bold styling loses
  no information.

- Focus preserves update and re-render; revision controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a revision change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, revision-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never revision acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the revision call
   sites counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared revision treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; revision never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same revision accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Revision state and empty
  text follow the same rule; no revision or state word is baked into
  markup in one language only, and existing revision wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Revision
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No revision change waives either gate; a
  destructive action beside a revision-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no revision
  label calls an account current, stale, online, or offline from an
  invented comparison, no bulk-selection revision pattern is introduced
  under D1, no agent sorting is introduced under D4, and the wizard-only
  weight edit keeps its declared steps rather than gaining a parallel
  path. `aria-keyshortcuts` is not invented for a manual revision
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
revision score. A revision change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
revision with named variants and semantics only, C3 identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change, and identity
in words, C4 revision state, consequence, and named states stated, C5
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
pass; revision and semantics, subject and lineage and identity,
revision state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries applied-revision-KPI, push-toast-suffix, signed-generation,
installed-version-absence, dev-commit-row, history-chart, and
draft-or-generic-action-or-port-conflict dialects with no declared
identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change, a revision word shared between a KPI, a toast, a generation, an
absence, a commit, a chart, and a verb, values carried without their
desired or applied relation, excluded subjects with no place beside
the revision subject, and revision carried only by KPI values, toast
suffixes, generations, versions, commits, charts, drafts, and verbs,
with undeclared, checking, declared, desired, queued, delivered, applied, acknowledged, superseded, reverted, rejected, conflicted, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, partial, and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RVN1 | Manager verdict adopting this revision process | Manager, UI/UX |
| RVN2 | One governed revision, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RVN3 | Identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| RVN4 | Subject identity and revision in words beside the revision-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| RVN5 | Undeclared, checking, declared, desired, queued, delivered, applied, acknowledged, superseded, reverted, rejected, conflicted, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, partial, and failed revision states named | Frontend #2, Backend |
| RVN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RVN7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| RVN8 | Revision labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RVN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RVN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next revision, commit, build, family, channel,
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
or tunnel-alerting change so variant, identity, subject, revision kind, revision, predecessor, successor relation, scope and content, actor, created-at, owner, consumer, desired relation, applied relation, acknowledgement, inclusions, exclusions, conflict relation, observed-at, freshness, evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
