# Archive process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (archive presentation, naming, variants,
identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity, retention, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs archive itself: one published, governed account of
the named archive that holds one named subject, naming identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity, retention, freshness, evidence gap, residual risk, and change. A backup label was not proof what the archive contains, a .tar.gz filename was not proof of its contents or integrity, a stored-backup row was not proof the archive can be opened, a download was not proof a copy survives elsewhere, a restore toast was not proof every subject returned, and silence, delay, repeated
attempts, or an unverified override never prove archive is undeclared,
creating, sealed, corrupt, partial, failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported, or absent by themselves; that
judgement is published, never assumed. It changes no surface, implements
nothing, declares no archive account, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Archive is distinct from backup, restore, snapshot, export, download, upload, artifact, repository, registry, catalog, inventory, manifest, source, provider, origin, upstream, and
downstream relationships, relay or hop, chain or sequence, ordering,
duplicate or retransmission handling, packet loss, goodput, throughput,
traffic, usage, billable, wire, payload, overhead, ping, latency, jitter,
probe, diagnostics, benchmark, health, unknown, stale, empty, evaluation,
acceptance, sign-off, recommendation, apply, switch, failover, fix, sync,
update, and dash, zero, or badge presentation. A credential value is
never archive text: only a published encryption state, key custody, and
destination may be named, and no token, secret, password, or private key is ever
rendered or copied to prove an archive can be opened.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Archive presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared archive treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Archive identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity, retention, freshness, evidence gap, residual risk, and change, and archive semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a archive account on its own say-so, and no owner
treats another owner's silence as proof archive is undeclared,
creating, re-creating, corrupt, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes
identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity, retention, freshness, evidence gap, residual risk, and change rules; UI/UX states how undeclared,
creating, re-creating, corrupt, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported archive states are
presented, named, and reached. Neither may invent the other's half:
presentation never states a archive, owner, contents, format, encryption state, or
integrity rule Backend did not publish, and no surface presents a hint,
count, label, chip, or comment as governed archive in a way another surface
contradicts. A secret beside a archive-bearing surface is never archive
text, and no credential, token, or private key is ever rendered or
copied to prove archive. DevOps owns release, server,
credential, and server-token matters; Backend owns archive semantics;
neither ownership lets a surface invent the other's published facts.

## 2. Archive on merged `dev` today

No governed archive component ships, and whether archive means an encrypted backup file, a stored-backup row, a downloaded copy, a .tar.gz core artifact, or an agent-update tarball is rebuilt surface by surface from competing dialects. Across the twenty-one panel script, markup, and style files checked on merged `dev`, `archive` appears zero times, `archived` zero, `unarchive` zero, `tarball` zero, `zip` zero, `gzip` zero, `retention` zero, `backup` 139, `restore` 107, `snapshot` 7, `export` 27, `download` 110, `upload` 93, `artifact` 100, `repository` 7, `registry` 10, `catalog` 79, `manifest` 31, `purge` 7, `delete` 212, and `history` 91, while `forced-colors` and `aria-keyshortcuts` appear zero times. FA has no governed archive word: بایگانی and آرشیو appear zero times, while پشتیبان appears 41 times. No surface names identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity, retention, freshness, evidence gap, residual risk, and change together beside the subject.

The encrypted-backup card is the first dialect, archive as a backup promise. It honestly names a full backup of FRP tomls, panel settings, peers registry, and systemd units encrypted with OpenSSL AES-256-CBC keyed from the panel password, Create Backup Now, and a schedule of off, every N hours, or daily (`index.html:2881-2920`; `app.js:944-948`, `7754-7772`, `8001-8017`), but archive identity, owner, consumer, exact contents and exclusions, format, created-at, integrity result, retention or pruning rule, and freshness beside the promise are never named together, so a contents sentence stands in for an archive account. No credential value is archive text.

The stored-backup list is the second dialect, archive as a disk row. It honestly names Stored Backups (/var/backups/quantum), No backups yet, and each row's name, size, and time with Download and Restore (`index.html:2921-2927`; `app.js:7773-7805`), but archive kind, contents, format, encryption state, derivation, inclusions, exclusions, integrity verification, retention, and whether a downloaded copy exists elsewhere beside the row are not named together, and an empty list does not distinguish never created, pruned, unreadable, or stored elsewhere, so a filename row stands in for an archive account.

The backup-key export is the third dialect, archive as key custody. It honestly warns backups are encrypted with a key stored only on this server, that a copy must be kept elsewhere or a downloaded backup cannot be opened if the server is lost, and requires the panel password again before copying the key (`index.html:2928-2938`; `app.js:8019-8028`), but which archives that key opens, key identity or rotation, consumer, created-at, integrity, and residual risk beside each archive are absent, so a custody warning stands in for an archive account. The key value itself is never archive text.

The core-artifact upload is the fourth dialect, archive as a .tar.gz file. It honestly names core id, version, architecture, optional download name, base64 ed25519 signature, and File (.tar.gz), and derives a repo asset name ending .tar.gz with release tag, size, and published date (`app.js:13870-13885`, `14040-14060`; FA file label in `i18n-fa.js:3689`), but archive contents, derivation, inclusions, exclusions, encryption state, integrity result beside the chosen file, retention, and consumer are not named together, so a filename extension stands in for an archive account.

The agent-update tarball is the fifth dialect, archive as an update URL. It honestly offers an update URL placeholder ending quantum-agent-linux-<arch>.tar.gz beside the agent architecture (`meshtabs.js:3515`), but archive identity, subject, owner, contents, format beyond the extension, encryption state, created-at, derivation, integrity, retention, and freshness beside the URL are absent, so a URL suffix stands in for an archive account. One absent word carries an encrypted backup, a disk row, key custody, a core artifact, and an update tarball with no declared kind beside any of them.

## 3. The archive contract

- **Archive must earn its authority.** Archive is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity, retention, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a archive label alone, a badge alone, a count value alone, a
  qualitative claim, an empty state, or direct labelling, carries the
  meaning. Presentation never creates a archive rule, or
  completion claim, and never derives archive from one label, URL, badge, count, or version.

- **No silent upgrade or downgrade.** A archive label is never dressed as a
  governed account, a catalogue position is never dressed as archive identity, a
  filename is never dressed as verified contents, an ok badge is never
  dressed as each subject sealed, a corrupt subject is never dressed as
  sealed, a conditional archive is never dressed as always available, a partial list is never dressed as the whole
  denominator, a legacy archive is never dressed as freshly sealed,
  and a stale check is never dressed as sealed by adjacency.
  Presenting a fallback claim as an observed check, silence as
  undeclared, a loading read as sealed, a neighbour subject's
  archive as this subject's archive, and a copied list as sealed are
  forbidden.

- **One family, named variants.** Every archive variant is declared as
  one of: sealed account (identity, subject, archive kind, archive, owner, consumer, contents and integrity
  rule, missing and corrupt subjects, archive, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change and created-at named); creating account (identity, subject, subjects sealed so far, corrupt subjects found so far, and
  completion rule named, never final by adjacency); undeclared account (examined subject, candidate repositories, and why no archive governs
  them named); branched account (branch condition, archive per branch,
  and merge rule named); partial account (covered and missing subjects
  or scope named); fallback account (archive mechanism, contents and integrity
  rule, and unrun boundary named, never an observed check);
  historical account (identity, created-at, age, subject, derivation,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence (before-
  account identity, change applied, after-account identity, and
  rollback named, never the archive account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, archive kind, archive, owner, consumer, contents and integrity
  rule, missing and corrupt subjects,
  scope, derivation, exclusions, position, denominator, freshness, and
  change beside the subject.

- **Undeclared, creating, sealed, corrupt, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported are distinct facts.** No archive declared, a check in
  progress, a completed check, a subject matching its declared archive integrity, a
  subject corrupt by its declared archive, a deliberately partial check,
  incomplete coverage, a check that failed, an old account, a
  question presently unanswerable, a read still in flight, no account
  loaded, an account prevented by a named blocker, a legacy archive,
  and a subject with no archive mechanism never share one dash, zero,
  badge, label, glyph, or sentence. A state that cannot be returned is
  named unreturned with its owner and next step, never rounded up to
  sealed or corrupt.

- **Identity survives comparison.** One archive account keeps one
  declared identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity, retention,
  missing and corrupt subjects, archive, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rule wherever it is compared. A setup list beside a wizard, a
  before-sync check beside an after-sync check, a
  fallback claim beside an observed run, and a copied account beside
  the rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an
  account whose archive, integrity rules, scope, or denominator
  silently changed.

- **Account, denominator, and exclusions carry the account.** Every
  archive value names archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity,
  missing and corrupt subjects, archive, scope, position, denominator,
  derivation, and what was excluded: subjects not taken,
  subjects outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the archive never reported. Position declares its
  denominator and whether it counts from the first shown subject or the
  first subject overall; a count without its denominator is a claim, and an ok badge without its integrity rule is
  not an account.

- **Absence is stated, never implied.** An unreported identity, subject,
  archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity,
  missing and corrupt subjects,
  archive, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change is named in words
  and never a bare dash, supplied zero, hidden denominator, absent
  row, swallowed read, or label that quietly absorbed the gap. Subjects
  expected but missing, integrity rules expected but unsupported, and
  history expected but none recorded are part of the account, and the
  retry or re-check path is named without leaving a stale
  check dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, archive kind, archive, owner, consumer, integrity rule, state, contents or format,
  missing and corrupt subjects, scope, derivation, position,
  denominator, freshness, and actions sealed, and dashboard, agent,
  topology, tunnel, core, and benchmark surfaces do not each invent a
  archive dialect. A surface with subject, archive, integrity rule,
  denominator, and scope in words is never replaced by a label alone
  on one surface, a feed row alone on a second, and absence on a
  third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, archive
  added or removed, contents-and-integrity-rule change, format change, archive change, scope change,
  derivation change, exclusion change, back navigation that reopens a
  archive, reset, or removal is a separate, named change with before and
  after identities, what evidence it preserves, what it withdraws, and
  how rollback or re-verification works. A manual re-check control, where one exists, is named as manual, names its subject,
  archive, integrity rule, scope, and denominator before it runs, and
  never silently spends a confirmation window, starts a sync, or
  replaces the previous account without naming the replacement.

- **Copy follows one system.** Archive state, subject, archive kind, archive, owner, consumer, contents, format, encryption state, contents or format,
  integrity rule, missing and corrupt subjects, denominator, scope,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries archive meaning in one language only, and archive wording
  is reconciled through that
  one system. Technical values, method and engine names, addresses, URLs,
  units, and timestamps inside FA sentences are isolated with `<bdi>`
  so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  archive-bearing subject names its subject, archive kind, archive, owner, consumer, integrity rule,
  state, archive, scope, derivation,
  position, denominator, and freshness in words and never by colour,
  glyph, numeral, label, ring, or bold weight alone, and any action
  inside or beside a archive-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No archive
  option, subject, archive rule, derivation explanation,
  re-check path, or rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** A archive-bearing subject wraps
  with its surface without clipping identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, contents or format,
  integrity rule, missing and corrupt subjects,
  archive, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-sealed path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a archive-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every archive change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a archive label alone, a URL
alone, a version badge alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the archive
identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity, retention, freshness, evidence gap, residual risk, and change, and archive semantics as published by Backend, including what happens on partial
coverage, corrupt subject, missing archive, unsupported condition, stale
evidence, open-ended exposure, sync, rollback, and re-verification and
when the state takes effect; the variant and its presentation pattern
and undeclared, creating, sealed, corrupt, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported rule; the surfaces and sections affected; the archive and
call-site count counted on merged `dev` before the change, script-
injected markup included; wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing archive to
fake a declared account, hide a corrupt subject, overwrite an account
silently, spend a confirmation window silently, declare agreement
without its evidence path, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Archive proof, every change

Proof is per surface, never per archive state in isolation, in FA and EN, light and dark.

- Every archive state actually takes effect with its declared variant
  and semantics: the declared identity, subject, archive kind, archive, owner, consumer, contents and integrity
  rule, missing and corrupt subjects, archive, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change are present at that call site,
  sealed in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, archive kind, archive, owner, consumer,
  integrity rule, undeclared, creating, sealed, corrupt, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported read in words, and
  empty, loading, and failed states are named, never an exact numeral,
  a bare dash, a bare question mark, a supplied zero, a hidden
  denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a history
  value, a history value beside a fresh account, every subject sealed,
  exactly one subject corrupt, exactly one integrity rule unmeasured,
  zero subjects, exactly one subject, two repositories branched from one
  predecessor, a branch joined by the declared rule, a subject corrupt after
  verification, a value at its denominator bound, one subject
  beyond a stated cap, a partial scope beside a complete scope, a
  corrupt subject beside a sealed account, a stale account beside the
  previous account, archive label beside a sealed check, a URL beside an
  archive account, FA beside EN, a fallback claim beside
  an observed run, an unsupported condition beside a supported
  condition, a copied account beside the rendered account, subjects
  expected but none sealed, a subject added while archive checks,
  monitoring off beside a sealed subject, a manual re-check beside an
  automatic check, a browser fallback beside a server value, an
  alert already open for a measured subject, and across a
  re-check render the declared state, verdict, and label, an
  archive claim follows exactly the declared rule, a partial account
  names every missing subject or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one archive account keeps one archive integrity wherever
  it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, contents or format,
  integrity rule, missing and corrupt subjects,
  archive, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or action
  control is hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.

- Subject identity and state read from words beside the archive state;
  removing colour, badge, label, glyph, and bold
  styling loses no information.

- Focus preserves update and re-render; archive controls are sealed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a archive change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, archive-bearing updates still
  read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
archive acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the archive call sites counted on
   merged `dev`, script literals and injected markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant, presentation
   pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared archive treatment and the pilot
   surface in one pull request per task branch, titled with name
   and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors,
   across collapse widths and both plans; archive never silently
   shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically
   built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives
   the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same
   archive accounts; screenshots are re-taken, never carried over
   from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only after
  proof of no remaining references, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Archive
  state and empty text follow the same rule; no archive or state word
  is baked into markup in one language only, and existing archive
  wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or
  a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own
  sections. Archive for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No archive change waives either
  gate; a destructive action beside a archive-bearing surface still
  confirms with focus on Cancel, and a busy action still announces
  busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no archive
  label calls an account sealed, stale, online, or offline from an
  invented comparison, no bulk-selection archive pattern is
  introduced under D1, no agent sorting is introduced under D4, and
  the wizard-only weight edit keeps its declared steps rather than
  gaining a parallel path. `aria-keyshortcuts` is not invented for a
  manual archive control; any shortcut follows its own governed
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
archive score. A archive change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity,
freshness,
evidence gap, residual risk, and change, and identity in words, C4
archive state, consequence, and named states stated, C5 direction and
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
archive state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning carries
encrypted-backup, stored-row, key-custody, core-artifact, and
update-tarball dialects with no declared identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity, retention, freshness, evidence gap, residual risk, and change, a archive word shared between a backup label, a .tar.gz filename, a disk row, a custody warning, and a URL suffix, filenames and rows carried without their contents, format, encryption state, or integrity,
corrupt and excluded subjects with no place beside the archive subject,
and archive carried only by backup labels, filenames, disk rows, custody warnings, and URL suffixes, with
undeclared, creating, sealed, corrupt, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported collapsed
into labels, numerals, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ARC1 | Manager verdict adopting this archive process | Manager, UI/UX |
| ARC2 | One archive family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ARC3 | Identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity, retention, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| ARC4 | Subject identity and archive in words beside the archive-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| ARC5 | Undeclared, creating, sealed, corrupt, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported archive states named | Frontend #2, Backend |
| ARC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ARC7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| ARC8 | Archive labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ARC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ARC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next archive, registry, catalog, inventory, manifest, artifact, source, provider, origin, downstream, upstream, relay, hop, chain, sequence, ordering,
duplicate, retransmission, goodput, benchmark, diagnostics, ping,
packet-loss, latency, jitter, speed, rate, throughput, traffic, usage,
billable, wire, payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, identity, subject, archive kind, archive, owner, consumer, contents, format, encryption state, created-at, derivation, inclusions, exclusions, integrity, retention, freshness, evidence gap, residual risk, and change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.
