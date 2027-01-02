# Snapshot process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (snapshot presentation, naming, variants,
identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs snapshot itself: one published, governed account of
the named point-in-time capture of one named subject, naming identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change. A checked time was not proof what the capture contains, an updated-seconds-ago label was not proof of its denominator, a missing capture was not proof of the Iran/hub side, a poll was not proof the reading is current, a sampled-at line was not proof every vital was sampled then, and silence, delay, repeated
attempts, or an unverified override never prove snapshot is undeclared,
capturing, captured, corrupt, partial, failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported, or absent by themselves; that
judgement is published, never assumed. It changes no surface, implements
nothing, declares no snapshot account, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Snapshot is distinct from backup, restore, archive, export, download, upload, artifact, repository, registry, catalog, inventory, manifest, source, provider, origin, upstream, and
downstream relationships, relay or hop, chain or sequence, ordering,
duplicate or retransmission handling, packet loss, goodput, throughput,
traffic, usage, billable, wire, payload, overhead, ping, latency, jitter,
probe, diagnostics, benchmark, health, unknown, stale, empty, evaluation,
acceptance, sign-off, recommendation, apply, switch, failover, fix, sync,
update, and dash, zero, or badge presentation. A credential value is
never snapshot text: only a published captured-at, source clock, and
destination may be named, and no token, secret, password, or private key is ever
rendered or copied to prove a snapshot can be opened.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Snapshot presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared snapshot treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Snapshot identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, and snapshot semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a snapshot account on its own say-so, and no owner
treats another owner's silence as proof snapshot is undeclared,
capturing, re-capturing, corrupt, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes
identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change rules; UI/UX states how undeclared,
capturing, re-capturing, corrupt, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported snapshot states are
presented, named, and reached. Neither may invent the other's half:
presentation never states a snapshot, owner, contents, captured-at, or
integrity rule Backend did not publish, and no surface presents a hint,
count, label, chip, or comment as governed snapshot in a way another surface
contradicts. A secret beside a snapshot-bearing surface is never snapshot
text, and no credential, token, or private key is ever rendered or
copied to prove snapshot. DevOps owns release, server,
credential, and server-token matters; Backend owns snapshot semantics;
neither ownership lets a surface invent the other's published facts.

## 2. Snapshot on merged `dev` today

No governed snapshot component ships, and whether snapshot means a fleet checked-time with an age, a dashboard state kept in a window variable, a counter reading from up to five seconds before the poll, a sampled-at vitals line, or a firewall snapshot-plan-apply promise is rebuilt surface by surface from competing dialects. Across the twenty-one panel script, markup, and style files checked on merged `dev`, `snapshot` appears 7 times, `snapshots` zero, `snapshot_at` zero, `snapshot_age` 2, `captured_at` zero, `as_of` zero, `point-in-time` zero, `backup` 139, `restore` 107, `archive` zero, `export` 27, `history` 91, `stale` 36, `freshness` zero, `timestamp` 13, `checked_at` 2, `observed_at` zero, `sampled_at` 2, and `retention` zero, while `forced-colors` and `aria-keyshortcuts` appear zero times. FA has one snapshot word: اسنپ‌شات appears once, inside the firewall hint (`i18n-fa.js:3516`), with no governed snapshot vocabulary beside it. No surface names identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change together beside the subject.

The fleet meta line is the first dialect, snapshot as an age. It honestly names the checked time in UTC, the check interval, and, when `snapshot_age_ms` is present, updated N seconds ago beside the fleet ring and node cards (`app.js:9154`), but snapshot identity, subject, kind, owner, consumer, contents, captured-at as a declared instant rather than a sliced clock string, derivation, inclusions, exclusions, integrity, and freshness rule beside the age are never named together, and a missing age silently drops the clause, so an age suffix stands in for a snapshot account.

The dashboard state kept in `window._lastLocal` is the second dialect, snapshot as a window variable. It honestly feeds tunnel chips, role checks, and topology wizard side detection from one kept dashboard state (`app.js:1686`, `2344`; `topology.js:1806-1813`), but a missing snapshot counts as the Iran/hub side by default, and identity, captured-at, derivation, inclusions, exclusions, integrity, freshness, and evidence gap beside the role it decides are absent, so a kept variable stands in for a snapshot account and absence is rounded into a side.

The counter reading is the third dialect, snapshot as a poll artefact. It honestly warns in a comment that a poll returns the snapshot of up to five seconds before, so the browser clock is not the reading time, and keys link rates to the server `counters_at` (`app.js:1618-1622`, `2443`, `3713-3731`), but that account lives only in a comment: no surface names the capture identity, subject, contents, captured-at, derivation, exclusions, integrity, or freshness beside the rate, and a repeated reading keeps its old speed until a thirty-second idle rule, so a comment stands in for a snapshot account.

The tunnel vitals line is the fourth dialect, snapshot as a sampled-at timestamp. It honestly names Updated at beside latency, loss, uptime, CPU, memory, and wire rates when `rate.sampled_at` exists (`meshtabs.js:1670-1681`), but which vitals that instant governs, snapshot identity, kind, owner, consumer, derivation, inclusions, exclusions, integrity, freshness rule, and what a missing sampled-at means beside the values are not named together, so one timestamp stands in for a snapshot account of every neighbouring value.

The firewall hint is the fifth dialect, snapshot as a plan promise. It honestly names snapshot, plan, apply with revert in EN and اسنپ‌شات in FA, and refuses simulated data until the graphical port manager lands (`index.html:3250`; `i18n-fa.js:3516`), but snapshot identity, subject, contents, captured-at, derivation, inclusions, exclusions, integrity, freshness, and the revert boundary beside the promise are absent, so a three-word pipeline stands in for a snapshot account. One word carries a fleet age, a window variable, a poll artefact, a sampled-at line, and a plan promise with no declared kind beside any of them.

## 3. The snapshot contract

- **Snapshot must earn its authority.** Snapshot is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a snapshot label alone, a badge alone, a count value alone, a
  qualitative claim, an empty state, or direct labelling, carries the
  meaning. Presentation never creates a snapshot rule, or
  completion claim, and never derives snapshot from one label, URL, badge, count, or version.

- **No silent upgrade or downgrade.** A snapshot label is never dressed as a
  governed account, a catalogue position is never dressed as snapshot identity, a
  filename is never dressed as verified contents, an ok badge is never
  dressed as each subject captured, a corrupt subject is never dressed as
  captured, a conditional snapshot is never dressed as always available, a partial list is never dressed as the whole
  denominator, a legacy snapshot is never dressed as freshly captured,
  and a stale check is never dressed as captured by adjacency.
  Presenting a fallback claim as an observed check, silence as
  undeclared, a loading read as captured, a neighbour subject's
  snapshot as this subject's snapshot, and a copied list as captured are
  forbidden.

- **One family, named variants.** Every snapshot variant is declared as
  one of: captured account (identity, subject, snapshot kind, snapshot, owner, consumer, contents and integrity
  rule, missing and corrupt subjects, snapshot, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change and captured-at named); capturing account (identity, subject, subjects captured so far, corrupt subjects found so far, and
  completion rule named, never final by adjacency); undeclared account (examined subject, candidate repositories, and why no snapshot governs
  them named); branched account (branch condition, snapshot per branch,
  and merge rule named); partial account (covered and missing subjects
  or scope named); fallback account (snapshot mechanism, contents and integrity
  rule, and unrun boundary named, never an observed check);
  historical account (identity, captured-at, age, subject, derivation,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence (before-
  account identity, change applied, after-account identity, and
  rollback named, never the snapshot account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, snapshot kind, snapshot, owner, consumer, contents and integrity
  rule, missing and corrupt subjects,
  scope, derivation, exclusions, position, denominator, freshness, and
  change beside the subject.

- **Undeclared, capturing, captured, corrupt, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported are distinct facts.** No snapshot declared, a check in
  progress, a completed check, a subject matching its declared snapshot integrity, a
  subject corrupt by its declared snapshot, a deliberately partial check,
  incomplete coverage, a check that failed, an old account, a
  question presently unanswerable, a read still in flight, no account
  loaded, an account prevented by a named blocker, a legacy snapshot,
  and a subject with no snapshot mechanism never share one dash, zero,
  badge, label, glyph, or sentence. A state that cannot be returned is
  named unreturned with its owner and next step, never rounded up to
  captured or corrupt.

- **Identity survives comparison.** One snapshot account keeps one
  declared identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity,
  missing and corrupt subjects, snapshot, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rule wherever it is compared. A setup list beside a wizard, a
  before-sync check beside an after-sync check, a
  fallback claim beside an observed run, and a copied account beside
  the rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an
  account whose snapshot, integrity rules, scope, or denominator
  silently changed.

- **Account, denominator, and exclusions carry the account.** Every
  snapshot value names snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity,
  missing and corrupt subjects, snapshot, scope, position, denominator,
  derivation, and what was excluded: subjects not taken,
  subjects outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the snapshot never reported. Position declares its
  denominator and whether it counts from the first shown subject or the
  first subject overall; a count without its denominator is a claim, and an ok badge without its integrity rule is
  not an account.

- **Absence is stated, never implied.** An unreported identity, subject,
  snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity,
  missing and corrupt subjects,
  snapshot, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change is named in words
  and never a bare dash, supplied zero, hidden denominator, absent
  row, swallowed read, or label that quietly absorbed the gap. Subjects
  expected but missing, integrity rules expected but unsupported, and
  history expected but none recorded are part of the account, and the
  retry or re-check path is named without leaving a stale
  check dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, snapshot kind, snapshot, owner, consumer, integrity rule, state, contents or captured-at,
  missing and corrupt subjects, scope, derivation, position,
  denominator, freshness, and actions captured, and dashboard, agent,
  topology, tunnel, core, and benchmark surfaces do not each invent a
  snapshot dialect. A surface with subject, snapshot, integrity rule,
  denominator, and scope in words is never replaced by a label alone
  on one surface, a feed row alone on a second, and absence on a
  third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, snapshot
  added or removed, contents-and-integrity-rule change, captured-at change, snapshot change, scope change,
  derivation change, exclusion change, back navigation that reopens a
  snapshot, reset, or removal is a separate, named change with before and
  after identities, what evidence it preserves, what it withdraws, and
  how rollback or re-verification works. A manual re-check control, where one exists, is named as manual, names its subject,
  snapshot, integrity rule, scope, and denominator before it runs, and
  never silently spends a confirmation window, starts a sync, or
  replaces the previous account without naming the replacement.

- **Copy follows one system.** Snapshot state, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, contents or captured-at,
  integrity rule, missing and corrupt subjects, denominator, scope,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries snapshot meaning in one language only, and snapshot wording
  is reconciled through that
  one system. Technical values, method and engine names, addresses, URLs,
  units, and timestamps inside FA sentences are isolated with `<bdi>`
  so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  snapshot-bearing subject names its subject, snapshot kind, snapshot, owner, consumer, integrity rule,
  state, snapshot, scope, derivation,
  position, denominator, and freshness in words and never by colour,
  glyph, numeral, label, ring, or bold weight alone, and any action
  inside or beside a snapshot-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No snapshot
  option, subject, snapshot rule, derivation explanation,
  re-check path, or rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** A snapshot-bearing subject wraps
  with its surface without clipping identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, contents or captured-at,
  integrity rule, missing and corrupt subjects,
  snapshot, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-captured path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a snapshot-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every snapshot change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a snapshot label alone, a URL
alone, a version badge alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the snapshot
identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, and snapshot semantics as published by Backend, including what happens on partial
coverage, corrupt subject, missing snapshot, unsupported condition, stale
evidence, open-ended exposure, sync, rollback, and re-verification and
when the state takes effect; the variant and its presentation pattern
and undeclared, capturing, captured, corrupt, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported rule; the surfaces and sections affected; the snapshot and
call-site count counted on merged `dev` before the change, script-
injected markup included; wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing snapshot to
fake a declared account, hide a corrupt subject, overwrite an account
silently, spend a confirmation window silently, declare agreement
without its evidence path, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Snapshot proof, every change

Proof is per surface, never per snapshot state in isolation, in FA and EN, light and dark.

- Every snapshot state actually takes effect with its declared variant
  and semantics: the declared identity, subject, snapshot kind, snapshot, owner, consumer, contents and integrity
  rule, missing and corrupt subjects, snapshot, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change are present at that call site,
  captured in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, snapshot kind, snapshot, owner, consumer,
  integrity rule, undeclared, capturing, captured, corrupt, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported read in words, and
  empty, loading, and failed states are named, never an exact numeral,
  a bare dash, a bare question mark, a supplied zero, a hidden
  denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a history
  value, a history value beside a fresh account, every subject captured,
  exactly one subject corrupt, exactly one integrity rule unmeasured,
  zero subjects, exactly one subject, two repositories branched from one
  predecessor, a branch joined by the declared rule, a subject corrupt after
  verification, a value at its denominator bound, one subject
  beyond a stated cap, a partial scope beside a complete scope, a
  corrupt subject beside a captured account, a stale account beside the
  previous account, snapshot label beside a captured check, a URL beside an
  snapshot account, FA beside EN, a fallback claim beside
  an observed run, an unsupported condition beside a supported
  condition, a copied account beside the rendered account, subjects
  expected but none captured, a subject added while snapshot checks,
  monitoring off beside a captured subject, a manual re-check beside an
  automatic check, a browser fallback beside a server value, an
  alert already open for a measured subject, and across a
  re-check render the declared state, verdict, and label, an
  snapshot claim follows exactly the declared rule, a partial account
  names every missing subject or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one snapshot account keeps one snapshot integrity wherever
  it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, contents or captured-at,
  integrity rule, missing and corrupt subjects,
  snapshot, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or action
  control is hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.

- Subject identity and state read from words beside the snapshot state;
  removing colour, badge, label, glyph, and bold
  styling loses no information.

- Focus preserves update and re-render; snapshot controls are captured
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a snapshot change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, snapshot-bearing updates still
  read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
snapshot acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the snapshot call sites counted on
   merged `dev`, script literals and injected markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant, presentation
   pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared snapshot treatment and the pilot
   surface in one pull request per task branch, titled with name
   and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors,
   across collapse widths and both plans; snapshot never silently
   shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically
   built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives
   the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same
   snapshot accounts; screenshots are re-taken, never carried over
   from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only after
  proof of no remaining references, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Snapshot
  state and empty text follow the same rule; no snapshot or state word
  is baked into markup in one language only, and existing snapshot
  wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or
  a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own
  sections. Snapshot for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No snapshot change waives either
  gate; a destructive action beside a snapshot-bearing surface still
  confirms with focus on Cancel, and a busy action still announces
  busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no snapshot
  label calls an account captured, stale, online, or offline from an
  invented comparison, no bulk-selection snapshot pattern is
  introduced under D1, no agent sorting is introduced under D4, and
  the wizard-only weight edit keeps its declared steps rather than
  gaining a parallel path. `aria-keyshortcuts` is not invented for a
  manual snapshot control; any shortcut follows its own governed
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
snapshot score. A snapshot change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity,
freshness,
evidence gap, residual risk, and change, and identity in words, C4
snapshot state, consequence, and named states stated, C5 direction and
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
snapshot state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning carries
fleet-age, window-variable, poll-artefact, sampled-at, and
plan-promise dialects with no declared identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, a snapshot word shared between an age suffix, a kept variable, a poll comment, a timestamp line, and a pipeline promise, values carried without their contents, captured-at, or integrity,
corrupt and excluded subjects with no place beside the snapshot subject,
and snapshot carried only by age suffixes, kept variables, poll comments, timestamp lines, and pipeline promises, with
undeclared, capturing, captured, corrupt, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported collapsed
into labels, numerals, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SNP1 | Manager verdict adopting this snapshot process | Manager, UI/UX |
| SNP2 | One snapshot family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SNP3 | Identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| SNP4 | Subject identity and snapshot in words beside the snapshot-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| SNP5 | Undeclared, capturing, captured, corrupt, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported snapshot states named | Frontend #2, Backend |
| SNP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SNP7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| SNP8 | Snapshot labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SNP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SNP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next snapshot, archive, repository, registry, catalog, inventory, manifest, artifact, source, provider, origin, downstream, upstream, relay, hop, chain, sequence, ordering,
duplicate, retransmission, goodput, benchmark, diagnostics, ping,
packet-loss, latency, jitter, speed, rate, throughput, traffic, usage,
billable, wire, payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, identity, subject, snapshot kind, snapshot, owner, consumer, contents, captured-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.
