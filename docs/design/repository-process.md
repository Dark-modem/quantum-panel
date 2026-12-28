# Repository process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (repository presentation, naming, variants,
identity, subject, repository kind, repository, owner, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs repository itself: one published, governed account of
the named repository to which one named subject relates, naming identity, subject, repository kind, repository, owner, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change. A private-release-repository label was not proof which repository served the displayed release, a From repo badge was not proof which revision was taken, a repo-checked date was not proof what the feed included, an In repo chip was not proof the subject came from that revision, a legacy-repo pane was not proof the signed catalog and the repository are one account, a connected token badge was not proof the named repository answered, and silence, delay, repeated
attempts, or an unverified override never prove repository is undeclared,
checking, reachable, refused, partial, failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported, or absent by themselves; that
judgement is published, never assumed. It changes no surface, implements
nothing, declares no repository account, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Repository is distinct from catalog, inventory, manifest, artifact, source, provider, origin, upstream, and
downstream relationships, relay or hop, chain or sequence, ordering,
duplicate or retransmission handling, packet loss, goodput, throughput,
traffic, usage, billable, wire, payload, overhead, ping, latency, jitter,
probe, diagnostics, benchmark, health, unknown, stale, empty, evaluation,
acceptance, sign-off, recommendation, apply, switch, failover, fix, sync,
update, and dash, zero, or badge presentation. A credential value is
never repository text: only a published credential state, scope, and
destination may be named, and no token, secret, or private key is ever
rendered or copied to prove a repository revision.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Repository presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared repository treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Repository identity, subject, repository kind, repository, owner, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, and repository semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a repository account on its own say-so, and no owner
treats another owner's silence as proof repository is undeclared,
checking, re-checking, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes
identity, subject, repository kind, repository, owner, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change rules; UI/UX states how undeclared,
checking, re-checking, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported repository states are
presented, named, and reached. Neither may invent the other's half:
presentation never states a repository, owner, relation, revision, value, or
integrity rule Backend did not publish, and no surface presents a hint,
count, label, chip, or comment as governed repository in a way another surface
contradicts. A secret beside a repository-bearing surface is never repository
text, and no credential, token, or private key is ever rendered or
copied to prove repository. DevOps owns release, server,
credential, and server-token matters; Backend owns repository semantics;
neither ownership lets a surface invent the other's published facts.

## 2. Repository on merged `dev` today

No governed repository component ships, and whether repository means the private release repository behind panel updates, the public quantum-cores repo behind core artifacts, a repo feed row, an In repo version chip, or an exact-version legacy repo pane is rebuilt surface by surface from competing dialects. Across the panel script, markup, and style files checked on merged `dev`, `repository` appears 7 times, `repositories` zero, `repo` 346, `github` 44, `manifest` 31, `catalog` 79, `artifact` 100, `repository` 10, `upstream` 22, `source` 96, `provider` 74, `origin` 47, `release` 173, `version` 338, `update` 358, `installed` 177, `remote` 343, `fetch` 74, `download` 110, and `upload` 93, while `forced-colors` and `aria-keyshortcuts` appear zero times. FA renders repository as مخزن and repo as ریپو in different surfaces. No surface names identity, subject, repository kind, repository, owner, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change together beside the subject.

The private release repository is the first dialect, repository as a token destination. It honestly names GitHub release access, connecting to a private release repository, Contents read-only permission, storage on this server, sending only to github.com, and token states including connected, invalid, permission insufficient, and connection failed (`index.html:3198-3223`; `app.js:1230-1240`, `4945-5000`), and FA names the private Dark-modem/quantum repository in a longer help sentence (`i18n-fa.js:3062`), but the repository owner and name, subject revision, consumer, observed-at, inclusions, exclusions, and freshness beside the displayed release are never named together, so a credential destination stands in for a repository account. No credential value is repository text.

The quantum-cores artifact store is the second dialect, repository as a fetch source. It honestly names signed core binaries fetched from the quantum-cores repo or uploaded manually, public-repo download with sha256 and ed25519 re-verification in comments, From repo versus Manual upload badges, and a Repo column (`index.html:2092-2108`; `app.js:603-604`, `13609-13614`, `13662-13684`), but repository identity beyond a short name, owner, revision taken, consumer, observed-at, inclusions, exclusions, and integrity result beside each row are not named together, and every non-repo source renders as manual upload, so a source badge stands in for a repository account.

The repo feed is the third dialect, repository as a checked feed. It honestly distinguishes Checking repo, Repo checked with a date, Repo not checked yet, Repo feed error with the error only in `title`, and an unreachable-feed alert with Retry (`app.js:13693-13708`, `13352-13357`), but which repository was checked, what revision or value it returned, what it included or excluded, and how old a successful check may be before it is stale are never named beside the line, so a feed timestamp stands in for a repository account.

Catalog-only cores are the fourth dialect, repository as a version chip. It honestly merges cores the repo publishes into the grid, says no install without an artifact, distinguishes In repo and Newer in repo with the version isolated in `<bdi>`, and names Latest repo version or a dash (`app.js:12841-12860`, `12945-12958`, `13311-13314`), but repository identity, owner, relation to the installed or stored subject, observed-at, derivation, exclusions, and freshness beside the chip are absent, and newer-chip explanation lives only in `title`, so a version chip stands in for a repository account.

The add-artifact modes are the fifth dialect, repository as a legacy pane. It honestly offers a signed-catalog From repo mode only where a catalog exists, renames the other pane Exact version (legacy repo) there, otherwise calls it From repo, and names latest-in-repo, exact version, release tag, asset, size, and published date in the summary (`app.js:13840-13847`, `14011-14057`), but whether From repo means signed catalog, public quantum-cores repository, or legacy exact-version repository changes with server capability and is explained only in comments, with no repository identity, owner, consumer, observed-at, inclusions, exclusions, or freshness beside the mode, so a mode label stands in for a repository account. One word carries a private release repository, a public cores repository, a feed, a version chip, and a legacy pane with no declared kind beside any of them.

## 3. The repository contract

- **Repository must earn its authority.** Repository is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, repository kind, repository, owner, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a repository label alone, a badge alone, a count value alone, a
  qualitative claim, an empty state, or direct labelling, carries the
  meaning. Presentation never creates a repository rule, or
  completion claim, and never derives repository from one label, URL, badge, count, or version.

- **No silent upgrade or downgrade.** A repository label is never dressed as a
  governed account, a catalogue position is never dressed as repository identity, an
  upstream pointer is never dressed as a consumed revision, an ok badge is never
  dressed as each subject checked, a refused subject is never dressed as
  reachable, a conditional repository is never dressed as always available, a partial list is never dressed as the whole
  denominator, a legacy repository is never dressed as freshly checked,
  and a stale check is never dressed as reachable by adjacency.
  Presenting a fallback claim as an observed check, silence as
  undeclared, a loading read as reachable, a neighbour subject's
  repository as this subject's repository, and a copied list as reachable are
  forbidden.

- **One family, named variants.** Every repository variant is declared as
  one of: reachable account (identity, subject, repository kind, repository, owner, consumer, relation and revision
  rule, missing and refused subjects, repository, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change and sampled-at named); checking account (identity, subject, subjects checked so far, refusals found so far, and
  completion rule named, never final by adjacency); undeclared account (examined subject, candidate repositories, and why no repository governs
  them named); branched account (branch condition, repository per branch,
  and merge rule named); partial account (covered and missing subjects
  or scope named); fallback account (repository mechanism, relation and revision
  rule, and unrun boundary named, never an observed check);
  historical account (identity, sampled-at, age, subject, derivation,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence (before-
  account identity, change applied, after-account identity, and
  rollback named, never the repository account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, repository kind, repository, owner, consumer, relation and revision
  rule, missing and refused subjects,
  scope, derivation, exclusions, position, denominator, freshness, and
  change beside the subject.

- **Undeclared, checking, reachable, refused, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported are distinct facts.** No repository declared, a check in
  progress, a completed check, a subject matching its declared repository revision, a
  subject refused by its declared repository, a deliberately partial check,
  incomplete coverage, a check that failed, an old account, a
  question presently unanswerable, a read still in flight, no account
  loaded, an account prevented by a named blocker, a legacy repository,
  and a subject with no repository mechanism never share one dash, zero,
  badge, label, glyph, or sentence. A state that cannot be returned is
  named unreturned with its owner and next step, never rounded up to
  reachable or refused.

- **Identity survives comparison.** One repository account keeps one
  declared identity, subject, repository kind, repository, owner, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused subjects, repository, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rule wherever it is compared. A setup list beside a wizard, a
  before-sync check beside an after-sync check, a
  fallback claim beside an observed run, and a copied account beside
  the rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an
  account whose repository, integrity rules, scope, or denominator
  silently changed.

- **Account, denominator, and exclusions carry the account.** Every
  repository value names repository, owner, consumer, service, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused subjects, repository, scope, position, denominator,
  derivation, and what was excluded: subjects not taken,
  subjects outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the repository never reported. Position declares its
  denominator and whether it counts from the first shown subject or the
  first subject overall; a count without its denominator is a claim, and an ok badge without its integrity rule is
  not an account.

- **Absence is stated, never implied.** An unreported identity, subject,
  repository, owner, consumer, service, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused subjects,
  repository, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change is named in words
  and never a bare dash, supplied zero, hidden denominator, absent
  row, swallowed read, or label that quietly absorbed the gap. Subjects
  expected but missing, integrity rules expected but unsupported, and
  history expected but none recorded are part of the account, and the
  retry or re-check path is named without leaving a stale
  check dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, repository kind, repository, owner, consumer, integrity rule, state, revision or value,
  missing and refused subjects, scope, derivation, position,
  denominator, freshness, and actions reachable, and dashboard, agent,
  topology, tunnel, core, and benchmark surfaces do not each invent a
  repository dialect. A surface with subject, repository, integrity rule,
  denominator, and scope in words is never replaced by a label alone
  on one surface, a feed row alone on a second, and absence on a
  third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, repository
  added or removed, relation-and-revision-rule change, service change, repository change, scope change,
  derivation change, exclusion change, back navigation that reopens a
  repository, reset, or removal is a separate, named change with before and
  after identities, what evidence it preserves, what it withdraws, and
  how rollback or re-verification works. A manual re-check control, where one exists, is named as manual, names its subject,
  repository, integrity rule, scope, and denominator before it runs, and
  never silently spends a confirmation window, starts a sync, or
  replaces the previous account without naming the replacement.

- **Copy follows one system.** Repository state, subject, repository kind, repository, owner, consumer, service, revision or value,
  integrity rule, missing and refused subjects, denominator, scope,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries repository meaning in one language only, and repository wording
  is reconciled through that
  one system. Technical values, method and engine names, addresses, URLs,
  units, and timestamps inside FA sentences are isolated with `<bdi>`
  so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  repository-bearing subject names its subject, repository kind, repository, owner, consumer, integrity rule,
  state, repository, scope, derivation,
  position, denominator, and freshness in words and never by colour,
  glyph, numeral, label, ring, or bold weight alone, and any action
  inside or beside a repository-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No repository
  option, subject, repository rule, derivation explanation,
  re-check path, or rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** A repository-bearing subject wraps
  with its surface without clipping identity, subject, repository kind, repository, owner, consumer, service, revision or value,
  integrity rule, missing and refused subjects,
  repository, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a repository-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every repository change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a repository label alone, a URL
alone, a version badge alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the repository
identity, subject, repository kind, repository, owner, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, and repository semantics as published by Backend, including what happens on partial
coverage, refused subject, missing repository, unsupported condition, stale
evidence, open-ended exposure, sync, rollback, and re-verification and
when the state takes effect; the variant and its presentation pattern
and undeclared, checking, reachable, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported rule; the surfaces and sections affected; the repository and
call-site count counted on merged `dev` before the change, script-
injected markup included; wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing repository to
fake a declared account, hide a refused subject, overwrite an account
silently, spend a confirmation window silently, declare agreement
without its evidence path, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Repository proof, every change

Proof is per surface, never per repository state in isolation, in FA and EN, light and dark.

- Every repository state actually takes effect with its declared variant
  and semantics: the declared identity, subject, repository kind, repository, owner, consumer, relation and revision
  rule, missing and refused subjects, repository, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change are present at that call site,
  reachable in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, repository kind, repository, owner, consumer,
  integrity rule, undeclared, checking, reachable, refused, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported read in words, and
  empty, loading, and failed states are named, never an exact numeral,
  a bare dash, a bare question mark, a supplied zero, a hidden
  denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a history
  value, a history value beside a fresh account, every subject reachable,
  exactly one subject refused, exactly one integrity rule unmeasured,
  zero subjects, exactly one subject, two repositories branched from one
  predecessor, a branch joined by the declared rule, a subject refused after
  verification, a value at its denominator bound, one subject
  beyond a stated cap, a partial scope beside a complete scope, a
  refused subject beside a reachable account, a stale account beside the
  previous account, repository label beside a reachable check, a URL beside an
  repository account, FA beside EN, a fallback claim beside
  an observed run, an unsupported condition beside a supported
  condition, a copied account beside the rendered account, subjects
  expected but none checked, a subject added while repository checks,
  monitoring off beside a checked subject, a manual re-check beside an
  automatic check, a browser fallback beside a server value, an
  alert already open for a measured subject, and across a
  re-check render the declared state, verdict, and label, an
  repository claim follows exactly the declared rule, a partial account
  names every missing subject or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one repository account keeps one repository revision wherever
  it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, repository kind, repository, owner, consumer, service, revision or value,
  integrity rule, missing and refused subjects,
  repository, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or action
  control is hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.

- Subject identity and state read from words beside the repository state;
  removing colour, badge, label, glyph, and bold
  styling loses no information.

- Focus preserves update and re-render; repository controls are reachable
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a repository change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, repository-bearing updates still
  read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
repository acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the repository call sites counted on
   merged `dev`, script literals and injected markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant, presentation
   pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared repository treatment and the pilot
   surface in one pull request per task branch, titled with name
   and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors,
   across collapse widths and both plans; repository never silently
   shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically
   built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives
   the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same
   repository accounts; screenshots are re-taken, never carried over
   from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation paths the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only after
  proof of no remaining references, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Repository
  state and empty text follow the same rule; no repository or state word
  is baked into markup in one language only, and existing repository
  wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or
  a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own
  sections. Repository for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No repository change waives either
  gate; a destructive action beside a repository-bearing surface still
  confirms with focus on Cancel, and a busy action still announces
  busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no repository
  label calls an account reachable, stale, online, or offline from an
  invented comparison, no bulk-selection repository pattern is
  introduced under D1, no agent sorting is introduced under D4, and
  the wizard-only weight edit keeps its declared steps rather than
  gaining a parallel path. `aria-keyshortcuts` is not invented for a
  manual repository control; any shortcut follows its own governed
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
repository score. A repository change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
repository, owner, consumer, service, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
freshness,
evidence gap, residual risk, and change, and identity in words, C4
repository state, consequence, and named states stated, C5 direction and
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
repository state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning carries
private-release-repository, quantum-cores fetch-source, repo-feed, In-repo chip, and
legacy-pane dialects with no declared identity, subject, repository kind, repository, owner, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, a repository word shared between an artifact badge, a repository project, a silent fallback, a certificate issuer, an unnamed feed, a packet address, and a truth claim, badges and counts carried without their relation, revision, or integrity,
refused and excluded subjects with no place beside the repository subject,
and repository carried only by badges, chips, feed lines, mode labels, and pointers, with
undeclared, checking, reachable, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported collapsed
into labels, numerals, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RPO1 | Manager verdict adopting this repository process | Manager, UI/UX |
| RPO2 | One repository family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RPO3 | Identity, subject, repository kind, repository, owner, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| RPO4 | Subject identity and repository in words beside the repository-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| RPO5 | Undeclared, checking, reachable, refused, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported repository states named | Frontend #2, Backend |
| RPO6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RPO7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| RPO8 | Repository labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RPO9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RPO10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next repository, registry, catalog, inventory, manifest, artifact, source, provider, origin, downstream, upstream, relay, hop, chain, sequence, ordering,
duplicate, retransmission, goodput, benchmark, diagnostics, ping,
packet-loss, latency, jitter, speed, rate, throughput, traffic, usage,
billable, wire, payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, identity, subject, repository kind, repository, owner, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.
