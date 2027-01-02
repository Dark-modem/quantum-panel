# Source process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (source presentation, naming, variants,
identity, subject, source kind, source, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs source itself: one published, governed account of
where one named subject came from, naming identity, subject, source kind, source, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change. A "From repo" badge was not proof which
repository revision was fetched, a manual-upload badge was not proof who
uploaded what, a source-project count was not proof the manifest consumed
it, a parameter field was not proof which fallback source served it, a
certificate source label was not proof who issued or renews it, a source
IP was not proof of data provenance, and silence, delay, repeated
attempts, or an unverified override never prove source is undeclared,
checking, verified, refused, partial, failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported, or absent by themselves; that
judgement is published, never assumed. It changes no surface, implements
nothing, declares no source account, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Source is distinct from provider, origin, upstream, and
downstream relationships, relay or hop, chain or sequence, ordering,
duplicate or retransmission handling, packet loss, goodput, throughput,
traffic, usage, billable, wire, payload, overhead, ping, latency, jitter,
probe, diagnostics, benchmark, health, unknown, stale, empty, evaluation,
acceptance, sign-off, recommendation, apply, switch, failover, fix, sync,
update, and dash, zero, or badge presentation. A credential value is
never source text: only a published credential state, scope, and
destination may be named, and no token, secret, or private key is ever
rendered or copied to prove a source.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Source presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared source treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Source identity, subject, source kind, source, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, and source semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a source account on its own say-so, and no owner
treats another owner's silence as proof source is undeclared,
checking, rechecking, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes
identity, subject, source kind, source, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change rules; UI/UX states how undeclared,
checking, rechecking, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported source are
presented, named, and reached. Neither may invent the other's half:
presentation never states a source, relation, revision, value, or
integrity rule Backend did not publish, and no surface presents a badge,
count, label, or comment as governed source in a way another surface
contradicts. A secret beside a source-bearing surface is never source
text, and no credential, token, or private key is ever rendered or
copied to prove source. DevOps owns release, server,
credential, and server-token matters; Backend owns source semantics;
neither ownership lets a surface invent the other's published facts.

## 2. Source on merged `dev` today

No governed source component ships, and whether source means where an
artifact was fetched or uploaded from, the project a method was found in,
which fallback served a parameter field, who issued a certificate, which
read fed a count, or a forged packet address is rebuilt surface by
surface from competing dialects. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `source` appears 96
times, `sources` 27, `provider` 74, `origin` 47, `upstream` 22,
`downstream` zero, `manifest` 31, `catalog` 79, `artifact` 100, `remote`
343, `fetch` 74, `download` 110, `upload` 93, `version` 338, `release`
173, `update` 358, `installed` 177, and the FA source word 4 times, while
`forced-colors` and `aria-keyshortcuts` appear zero times. No surface
names identity, subject, source kind, source, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change together beside the subject.

The artifact store is the first dialect, source as a provenance badge.
It honestly separates the public quantum-cores repo, downloaded and
re-verified by sha256 and ed25519, from manual upload, calls provenance
operator-facing, renders From repo or Manual upload in a Source column
beside core, version, OS and arch, size, uploaded date, and a newer-in-
repo chip (`app.js:13610-13614`, `13662-13684`, `13727-13731`), and sends
`source=repo` when fetching (`app.js:14130-14140`), but any value that is
not exactly repo renders as Manual upload, the repository revision or
release fetched, who uploaded a manual row, observed-at, inclusions,
exclusions, and the integrity result beside that row are never named,
and a repo row being replaced keeps a different form from a manual row
only in code (`app.js:14071-14073`), so a two-value badge stands in for
a source account.

The methods checker is the second dialect, source as a project. It
honestly frames counts per source project, methods found upstream versus
added to the cores manifests, renders null counts as a dash because
unknown is not zero, names the not-live state, and shows a three-way
check of upstream catalog, cores manifest, and agent driver with each
record's source text and named mismatches (`index.html:2109-2116`;
`app.js:607`, `14256-14263`, `14311-14341`), but no source project
identity or revision, checked-at, derivation, inclusions, exclusions, or
freshness rule sits beside a count, the source text is carried beside
its own count without saying whether the three records were read at one
revision or one time, and found upstream is never shown as consumed by
a named manifest or driver, so a project label stands in for a source
account.

The parameter resolver is the third dialect, source as a silent
fallback. It honestly declares four sources in priority order, the
cores-feed method params, the engine template row, the engines-catalog
schema unioned with typed fallback fields, and typed fallback alone,
keeps one field contract, invents nothing, and returns null with an
honest wizard message when no source serves fields
(`meshtabs.js:1022-1036`), but the priority list lives only in a comment,
the reader is never told which source served the fields on screen, what
was excluded or unioned away, or how fresh the winning source is, and a
field label is silently promoted from a hints object
(`meshtabs.js:1042-1060`), so a comment stands in for a source account.

The certificate card is the fourth dialect, source as an issuer label.
It honestly distinguishes Let's Encrypt, your own certificate, and a
self-signed IP certificate, falls back to the issuer string, names
domain, expiry, and days left, and hides renewal for a custom
certificate because its owner renews it (`app.js:8044-8073`), but
issuer, source, provider, and owner are one label, no relation,
revision, observed-at, exclusion, integrity, or freshness rule sits
beside the certificate, and an unknown source silently becomes whatever
issuer text arrived, so an issuer label stands in for a source account.

The read surfaces are the fifth dialect, source as an unnamed feed. The
dashboard honestly lists its API sources in a comment and says sparklines
record from dashboard open because no host-metric history is kept
(`app.js:12117-12122`), the controller fleet honestly renders an
unreachable source as a dash, never a guess (`app.js:3116-3118`), and
topology health honestly counts both the panel inventory and agent-
reported tunnels, leaving the set unknown when a source was not read
(`topology.js:1173-1181`, `1575-1579`), but no surface names which
source fed the value beside it, when it was observed, what it excluded,
or whether two surfaces read one source or two, while elsewhere source
means a forged source IP in spoof copy (`app.js:6656`, `6779-6791`), a
benchmark row's source beside its best method (`app.js:9930-9932`,
`10220-10222`), and a single source of truth for a cloned nav, language,
or theme only in comments (`app.js:485`, `1309`; `index.html:4041-4045`).
One word carries an artifact badge, a source project, a silent fallback,
a certificate issuer, an unnamed feed, a packet address, and a truth
claim with no declared kind beside any of them.

## 3. The source contract

- **Source must earn its authority.** Source is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, source kind, source, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a source label alone, a badge alone, a count value alone, a
  qualitative claim, an empty state, or direct labelling, carries the
  meaning. Presentation never creates a source rule, or
  completion claim, and never derives source from one label, URL, badge, count, or version.

- **No silent upgrade or downgrade.** A source label is never dressed as a
  governed account, a catalogue position is never dressed as source identity, an
  upstream pointer is never dressed as a consumed revision, an ok badge is never
  dressed as each record checked, a refused record is never dressed as
  verified, a conditional source is never dressed as always available, a partial list is never dressed as the whole
  denominator, a legacy record is never dressed as freshly checked,
  and a stale check is never dressed as verified by adjacency.
  Presenting a fallback claim as an observed check, silence as
  undeclared, a loading read as verified, a neighbour subject's
  source as this subject's source, and a copied list as verified are
  forbidden.

- **One family, named variants.** Every source variant is declared as
  one of: verified account (identity, subject, source kind, source, consumer, relation and revision
  rule, missing and refused records, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change and sampled-at named); checking account (identity, subject, records checked so far, refusals found so far, and
  completion rule named, never final by adjacency); undeclared account (examined subject, candidate sources, and why no source governs
  them named); branched account (branch condition, source per branch,
  and merge rule named); partial account (covered and missing records
  or scope named); fallback account (source mechanism, relation and revision
  rule, and unrun boundary named, never an observed check);
  historical account (identity, sampled-at, age, subject, derivation,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence (before-
  account identity, change applied, after-account identity, and
  rollback named, never the source account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, source kind, source, consumer, relation and revision
  rule, missing and refused records,
  scope, derivation, exclusions, position, denominator, freshness, and
  change beside the subject.

- **Undeclared, checking, verified, refused, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported are distinct facts.** No source declared, a check in
  progress, a completed check, a subject matching its declared source, a
  subject refused from its declared source, a deliberately partial check,
  incomplete coverage, an account that failed, an old account, a
  question presently unanswerable, a read still in flight, no account
  loaded, an account prevented by a named blocker, a legacy record,
  and a subject with no source mechanism never share one dash, zero,
  badge, label, glyph, or sentence. A state that cannot be returned is
  named unreturned with its owner and next step, never rounded up to
  verified or refused.

- **Identity survives comparison.** One source account keeps one
  declared identity, subject, source kind, source, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused records, source, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rule wherever it is compared. A setup list beside a wizard, a
  before-sync check beside an after-sync check, a
  fallback claim beside an observed run, and a copied account beside
  the rendered account name whether they are one account continued,
  several accounts, or a recheck after new evidence, never an
  account whose source, integrity rules, scope, or denominator
  silently changed.

- **Account, denominator, and exclusions carry the account.** Every
  source value names source, consumer, service, revision or value, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused records, source, scope, position, denominator,
  derivation, and what was excluded: records not taken,
  records outside the scope, records beyond a stated cap, legacy records,
  and records the source never reported. Position declares its
  denominator and whether it counts from the first shown record or the
  first record overall; a count without its denominator is a claim, and an ok badge without its integrity rule is
  not an account.

- **Absence is stated, never implied.** An unreported identity, subject,
  source, consumer, service, revision or value, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused records,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change is named in words
  and never a bare dash, supplied zero, hidden denominator, absent
  row, swallowed read, or label that quietly absorbed the gap. Records
  expected but missing, integrity rules expected but unsupported, and
  history expected but none recorded are part of the account, and the
  retry or recheck path is named without leaving a stale
  check dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, source kind, source, consumer, integrity rule, state, revision or value,
  missing and refused records, scope, derivation, position,
  denominator, freshness, and actions reachable, and dashboard, agent,
  topology, tunnel, core, and benchmark surfaces do not each invent a
  source dialect. A surface with subject, source, integrity rule,
  denominator, and scope in words is never replaced by a label alone
  on one surface, a feed row alone on a second, and absence on a
  third without a verdict recording why.

- **Change is a new account.** A recheck, subject change, source
  added or removed, relation-and-revision-rule change, service change, source change, scope change,
  derivation change, exclusion change, back navigation that reopens a
  source, reset, or removal is a separate, named change with before and
  after identities, what evidence it preserves, what it withdraws, and
  how rollback or re-verification works. A manual recheck control, where one exists, is named as manual, names its subject,
  source, integrity rule, scope, and denominator before it runs, and
  never silently spends a confirmation window, starts a sync, or
  replaces the previous account without naming the replacement.

- **Copy follows one system.** Source state, subject, source kind, source, consumer, service, revision or value, revision or value,
  integrity rule, missing and refused records, denominator, scope,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries source meaning in one language only, and source wording
  is reconciled through that
  one system. Technical values, method and engine names, addresses, URLs,
  units, and timestamps inside FA sentences are isolated with `<bdi>`
  so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  source-bearing subject names its subject, source kind, source, consumer, integrity rule,
  state, source, scope, derivation,
  position, denominator, and freshness in words and never by colour,
  glyph, numeral, label, ring, or bold weight alone, and any action
  inside or beside a source-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No source
  option, subject, source rule, derivation explanation,
  recheck path, or rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** A source-bearing subject wraps
  with its surface without clipping identity, subject, source kind, source, consumer, service, revision or value, revision or value,
  integrity rule, missing and refused records,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a source-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every source change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a source label alone, a URL
alone, a version badge alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the source
identity, subject, source kind, source, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, and source semantics as published by Backend, including what happens on partial
coverage, refused record, missing source, unsupported condition, stale
evidence, open-ended exposure, sync, rollback, and re-verification and
when the state takes effect; the variant and its presentation pattern
and undeclared, checking, verified, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported rule; the surfaces and sections affected; the source and
call-site count counted on merged `dev` before the change, script-
injected markup included; wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing source to
fake a declared account, hide a refused record, overwrite an account
silently, spend a confirmation window silently, declare agreement
without its evidence path, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Source proof, every change

Proof is per surface, never per source state in isolation, in FA and EN, light and dark.

- Every source state actually takes effect with its declared variant
  and semantics: the declared identity, subject, source kind, source, consumer, relation and revision
  rule, missing and refused records, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change are present at that call site,
  verified in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, source kind, source, consumer,
  integrity rule, undeclared, checking, verified, refused, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported read in words, and
  empty, loading, and failed states are named, never an exact numeral,
  a bare dash, a bare question mark, a supplied zero, a hidden
  denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a history
  value, a history value beside a fresh account, every record verified,
  exactly one record refused, exactly one integrity rule unmeasured,
  zero records, exactly one record, two sources branched from one
  predecessor, a branch joined by the declared rule, a record refused after
  verification, a value at its denominator bound, one record
  beyond a stated cap, a partial scope beside a complete scope, a
  refused record beside a verified account, a stale account beside the
  previous account, source label beside a verified check, a URL beside an
  source account, FA beside EN, a fallback claim beside
  an observed run, an unsupported condition beside a supported
  condition, a copied account beside the rendered account, records
  expected but none checked, a subject added while source checks,
  monitoring off beside a checked subject, a manual recheck beside an
  automatic check, a browser fallback beside a server value, an
  alert already open for a measured subject, and across a
  recheck render the declared state, verdict, and label, an
  source claim follows exactly the declared rule, a partial account
  names every missing record or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one source account keeps one source record wherever
  it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, source kind, source, consumer, service, revision or value, revision or value,
  integrity rule, missing and refused records,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or action
  control is hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.

- Subject identity and state read from words beside the source state;
  removing colour, badge, label, glyph, and bold
  styling loses no information.

- Focus preserves update and re-render; source controls are reachable
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a source change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, source-bearing updates still
  read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
source acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the source call sites counted on
   merged `dev`, script literals and injected markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant, presentation
   pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared source treatment and the pilot
   surface in one pull request per task branch, titled with name
   and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors,
   across collapse widths and both plans; source never silently
   shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically
   built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives
   the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same
   source accounts; screenshots are re-taken, never carried over
   from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation paths the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only after
  proof of no remaining references, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Source
  state and empty text follow the same rule; no source or state word
  is baked into markup in one language only, and existing source
  wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or
  a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own
  sections. Source for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No source change waives either
  gate; a destructive action beside a source-bearing surface still
  confirms with focus on Cancel, and a busy action still announces
  busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no source
  label calls an account verified, stale, online, or offline from an
  invented comparison, no bulk-selection source pattern is
  introduced under D1, no agent sorting is introduced under D4, and
  the wizard-only weight edit keeps its declared steps rather than
  gaining a parallel path. `aria-keyshortcuts` is not invented for a
  manual source control; any shortcut follows its own governed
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
source score. A source change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
source, consumer, service, revision or value, revision or value, observed-at, derivation, inclusions, exclusions, integrity,
freshness,
evidence gap, residual risk, and change, and identity in words, C4
source state, consequence, and named states stated, C5 direction and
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
source state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning carries
artifact-badge, source-project, silent-fallback, certificate-issuer, and
unnamed-feed dialects with no declared identity, subject, source kind, source, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, a source word shared between an artifact badge, a source project, a silent fallback, a certificate issuer, an unnamed feed, a packet address, and a truth claim, badges and counts carried without their relation, revision, or integrity,
refused and excluded services with no place beside the source subject,
and source carried only by badges, counts, comments, positions, and pointers, with
undeclared, checking, verified, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported collapsed
into labels, numerals, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SRC1 | Manager verdict adopting this source process | Manager, UI/UX |
| SRC2 | One source family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SRC3 | Identity, subject, source kind, source, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| SRC4 | Subject identity and source in words beside the source-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| SRC5 | Undeclared, checking, verified, refused, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported source states named | Frontend #2, Backend |
| SRC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SRC7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| SRC8 | Source labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SRC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SRC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next source, provider, origin, downstream, upstream, relay, hop, chain, sequence, ordering,
duplicate, retransmission, goodput, benchmark, diagnostics, ping,
packet-loss, latency, jitter, speed, rate, throughput, traffic, usage,
billable, wire, payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, identity, subject, source kind, source, consumer, relation, revision or value, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.
