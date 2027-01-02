# Downstream process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (downstream presentation, naming, variants,
identity, subject, upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs downstream itself: one published, governed account of
one named source-of-record relationship between a named upstream source
and a named downstream consumer, stating identity, subject, upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity, freshness, evidence gap, residual risk, and change. An installed-version label was not proof which upstream revision the
consumer took, an installed-on count was not proof every agent consumed
the same revision, a catalog-only row was not proof anything was
installed, a manually uploaded artifact was not proof it matched the
published upstream artifact, a methods-added count was not proof the
agent driver consumed those methods, and silence, delay, repeated
attempts, or an unverified override never prove downstream is
undeclared, checking, current, diverged, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported, or absent by
themselves; that judgement is published, never assumed. It changes no
surface, implements nothing, declares no downstream account, and claims
no sign-off. Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Downstream presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared downstream treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Downstream identity, subject, upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity, freshness, evidence gap, residual risk, and change, and downstream semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares an downstream account on its own say-so, and no owner
treats another owner's silence as proof downstream is undeclared,
checking, rechecking, diverged, partial, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes
identity, subject, upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity, freshness, evidence gap, residual risk, and change rules; UI/UX states how undeclared,
checking, rechecking, diverged, partial, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported downstream are
presented, named, and reached. Neither may invent the other's half:
presentation never states an upstream source, revision, or divergence
rule Backend did not publish, and no surface presents a URL, count, or
version badge as governed downstream in a way another surface
contradicts. A secret beside an downstream-bearing surface is never downstream
text, and no credential, token, private key, or webhook secret is ever
rendered or copied to prove downstream.

## 2. Downstream on merged `dev` today

No governed downstream component ships, and whether downstream means an
installed agent, a cores manifest that added a method, an agent driver
count, a catalog-only grid row, or a manually uploaded artifact is rebuilt surface by surface from
competing dialects. Across the twenty-one panel script, markup, and
style files checked on merged `dev`, `downstream` and `consumer` appear zero times,
`upstream` 22, `gateway` zero, `relay` 30, `installed` 177, `install` 365, `driver` 8, `catalog` 79, `artifact` 100, `upload` 93, `added` 53, `chain` 27, `origin` 47,
`source` 96, `provider` 74, `manifest` 31, `license` 11, `update` 358,
`version` 338, `release` 173, `download` 110, `fetch` 74, and `remote`
343, while `forced-colors` and `aria-keyshortcuts` appear zero times.
No surface names identity, subject, upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity, freshness, evidence gap, residual risk, and change together beside the subject.

The cores grid is the first dialect, downstream by installed count. It
honestly distinguishes installed, not installed, outdated, and unknown
agents, names installed-on counts with their agent denominator, and
refuses to call a core up to date or not installed when an agent page
was not read (`app.js:12864-12870`, `12933-12944`, `13001-13013`), but
it names no downstream consumer identity per agent beyond the row, no
upstream revision each agent consumed, no checked-at, and no exclusion
rule for agents outside the read set, so a count and a progress bar
stand in for the consumer account.

The per-agent version row is the second dialect, downstream by version
label. It honestly isolates the installed version in `<bdi dir="ltr">`,
marks update only against the group latest, and uses one dash for a
not-installed agent rather than inventing a version
(`app.js:13044-13060`), but latest is derived from installed and
catalogue versions in code (`app.js:12775-12813`) with no named upstream
source, revision taken, integrity result, or freshness beside the row,
so a version label stands in for provenance.

The catalog-only merge is the third dialect, downstream by feed row.
It honestly merges cores the repo publishes into the grid as
catalog-only groups with an in-repo version line and no install without
an artifact (`app.js:12841-12858`, `13312-13314`), but a published row
beside installed rows names no consumer that has taken it, no fetched-at
or divergence between published, fetched, uploaded, and installed
revisions, so presence in the grid can be read as consumption it never
states.

The artifact store is the fourth dialect, downstream by fetch or upload.
It honestly says signed core binaries the agents install are fetched
from the quantum-cores repo or uploaded manually (`app.js:603-604`),
but fetched and manually uploaded artifacts share one surface with no
named downstream consumer, integrity comparison against the published
upstream artifact, or revision each agent will consume, so an available
artifact stands in for a governed consumer account.

The methods checker is the fifth dialect, downstream by added count.
It honestly frames tunnel methods found upstream versus added to the
cores manifests, renders null counts as a dash because unknown is not
zero, and passes through upstream catalog versus cores manifest versus
agent driver counts with named mismatches (`app.js:607`,
`14256-14263`, `14311-14341`), but added to a manifest is not shown as
consumed by a named agent driver at a named revision, and no checked-at,
exclusion, or divergence rule beside the count says which downstream
consumer governs, so three counts stand in for consumption.

## 3. The downstream contract

- **Downstream must earn its authority.** Downstream is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than an downstream label alone, an installed count alone, a version label alone, a
  qualitative claim, an empty state, or direct labelling, carries the
  meaning. Presentation never creates an downstream-source rule, or
  completion claim, and never derives downstream from one label, URL, badge, count, or version.

- **No silent upgrade or downgrade.** An downstream label is never dressed as a
  governed account, a catalog label is never dressed as verified agreement, a
  feed row is never dressed as consumption, an ok badge is never
  dressed as each record checked, a diverged record is never dressed as
  current, a conditional downstream is never dressed as always declared, a partial list is never dressed as the whole
  denominator, a legacy record is never dressed as freshly checked,
  and a stale check is never dressed as current by adjacency.
  Presenting a capability as an observed check, silence as
  undeclared, a loading read as current, a neighbour subject's
  downstream as this subject's downstream, and a copied list as current are
  forbidden.

- **One family, named variants.** Every downstream variant is declared as
  one of: current account (identity, subject, upstream source, downstream consumer, divergence
  rule, missing and diverged records, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change and sampled-at named); checking account (identity, subject, records checked so far, divergences found so far, and
  completion rule named, never final by adjacency); undeclared account (examined subject, candidate sources, and why no downstream governs
  them named); branched account (branch condition, downstream per branch,
  and merge rule named); partial account (covered and missing records
  or scope named); capability account (downstream mechanism, divergence
  rule, and unrun boundary named, never an observed check);
  historical account (identity, sampled-at, age, subject, derivation,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence (before-
  account identity, change applied, after-account identity, and
  rollback named, never the downstream account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, upstream source, downstream consumer, divergence
  rule, missing and diverged records,
  scope, derivation, exclusions, position, denominator, freshness, and
  change beside the subject.

- **Undeclared, checking, current, diverged, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported are distinct facts.** No source declared, a check in
  progress, a completed check, a consumer matching its downstream, a
  consumer diverged from it, a deliberately partial check,
  incomplete coverage, an account that failed, an old account, a
  question presently unanswerable, a read still in flight, no account
  loaded, an account prevented by a named blocker, a legacy record,
  and a subject with no downstream mechanism never share one dash, zero,
  badge, label, glyph, or sentence. A state that cannot be returned is
  named unreturned with its owner and next step, never rounded up to
  current or diverged.

- **Identity survives comparison.** One downstream account keeps one
  declared identity, subject, upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity,
  missing and diverged records, source, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rule wherever it is compared. A setup list beside a wizard, a
  before-sync check beside an after-sync check, a
  capability claim beside an observed run, and a copied account beside
  the rendered account name whether they are one account continued,
  several accounts, or a recheck after new evidence, never an
  account whose upstream source, divergence rules, scope, or denominator
  silently changed.

- **Revision, denominator, and exclusions carry the account.** Every
  downstream value names upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity,
  missing and diverged records, source, scope, position, denominator,
  derivation, and what was excluded: records not taken,
  records outside the scope, records beyond a stated cap, legacy records,
  and records the downstream never reported. Position declares its
  denominator and whether it counts from the first shown record or the
  first record overall; a count without its denominator is a claim, and an ok badge without its divergence rule is
  not an account.

- **Absence is stated, never implied.** An unreported identity, subject,
  upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity,
  missing and diverged records,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change is named in words
  and never a bare dash, supplied zero, hidden denominator, absent
  row, swallowed read, or label that quietly absorbed the gap. Records
  expected but missing, divergence rules expected but unsupported, and
  history expected but none recorded are part of the account, and the
  retry or recheck path is named without leaving a stale
  check dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, upstream source, downstream consumer, divergence rule, state, revision,
  missing and diverged records, scope, derivation, position,
  denominator, freshness, and actions reachable, and dashboard, agent,
  topology, tunnel, core, and benchmark surfaces do not each invent a
  downstream dialect. A surface with subject, upstream source, divergence rule,
  denominator, and scope in words is never replaced by a label alone
  on one surface, a feed row alone on a second, and absence on a
  third without a verdict recording why.

- **Change is a new account.** A recheck, subject change, upstream source
  added or removed, divergence-rule change, relationship change, source change, scope change,
  derivation change, exclusion change, back navigation that reopens an
  downstream, reset, or removal is a separate, named change with before and
  after identities, what evidence it preserves, what it withdraws, and
  how rollback or re-verification works. A manual recheck control, where one exists, is named as manual, names its subject,
  upstream source, divergence rule, scope, and denominator before it runs, and
  never silently spends a confirmation window, starts a sync, or
  replaces the previous account without naming the replacement.

- **Copy follows one system.** Downstream state, subject, upstream source, downstream consumer, relationship, revision,
  divergence rule, missing and diverged records, denominator, scope,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries downstream meaning in one language only, and downstream wording
  is reconciled through that
  one system. Technical values, method and engine names, addresses, URLs,
  units, and timestamps inside FA sentences are isolated with `<bdi>`
  so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  downstream-bearing subject names its subject, upstream source, downstream consumer, divergence rule,
  state, source, scope, derivation,
  position, denominator, and freshness in words and never by colour,
  glyph, numeral, label, ring, or bold weight alone, and any action
  inside or beside an downstream-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No downstream
  option, subject, downstream-source rule, derivation explanation,
  recheck path, or rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** An downstream-bearing subject wraps
  with its surface without clipping identity, subject, upstream source, downstream consumer, relationship, revision,
  divergence rule, missing and diverged records,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, an downstream-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every downstream change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why an downstream label alone, a URL
alone, a version badge alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the downstream
identity, subject, upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity, freshness, evidence gap, residual risk, and change, and downstream semantics as published by Backend, including what happens on partial
coverage, diverged record, missing downstream, unsupported condition, stale
evidence, open-ended exposure, sync, rollback, and re-verification and
when the state takes effect; the variant and its presentation pattern
and undeclared, checking, current, diverged, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported rule; the surfaces and sections affected; the downstream and
call-site count counted on merged `dev` before the change, script-
injected markup included; wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing downstream to
fake a declared account, hide a diverged record, overwrite an account
silently, spend a confirmation window silently, declare agreement
without its evidence path, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Downstream proof, every change

Proof is per surface, never per downstream state in isolation, in FA and EN, light and dark.

- Every downstream state actually takes effect with its declared variant
  and semantics: the declared identity, subject, upstream source, downstream consumer, divergence
  rule, missing and diverged records, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change are present at that call site,
  verified in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, upstream source, downstream consumer,
  divergence rule, undeclared, checking, current, diverged, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported read in words, and
  empty, loading, and failed states are named, never an exact numeral,
  a bare dash, a bare question mark, a supplied zero, a hidden
  denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a history
  value, a history value beside a fresh account, every record verified,
  exactly one record diverged, exactly one divergence rule unmeasured,
  zero records, exactly one record, two downstreams branched from one
  predecessor, a branch joined by the declared rule, a record diverged after
  verification, a value at its denominator bound, one record
  beyond a stated cap, a partial scope beside a complete scope, a
  diverged record beside a current account, a stale account beside the
  previous account, downstream label beside a verified check, a URL beside an
  downstream account, FA beside EN, a capability claim beside
  an observed run, an unsupported condition beside a supported
  condition, a copied account beside the rendered account, records
  expected but none checked, a subject added while downstream checks,
  monitoring off beside a checked subject, a manual recheck beside an
  automatic check, a browser fallback beside a server value, an
  alert already open for a measured subject, and across a
  recheck render the declared state, verdict, and label, an
  downstream claim follows exactly the declared rule, a partial account
  names every missing record or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one downstream account keeps one downstream record wherever
  it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, upstream source, downstream consumer, relationship, revision,
  divergence rule, missing and diverged records,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or action
  control is hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.

- Subject identity and state read from words beside the downstream state;
  removing colour, badge, label, glyph, and bold
  styling loses no information.

- Focus preserves update and re-render; downstream controls are reachable
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and an downstream change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, downstream-bearing updates still
  read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
downstream acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the downstream call sites counted on
   merged `dev`, script literals and injected markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant, presentation
   pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared downstream treatment and the pilot
   surface in one pull request per task branch, titled with name
   and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors,
   across collapse widths and both plans; downstream never silently
   shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically
   built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives
   the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same
   downstream accounts; screenshots are re-taken, never carried over
   from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation paths the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only after
  proof of no remaining references, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Downstream
  state and empty text follow the same rule; no downstream or state word
  is baked into markup in one language only, and existing downstream
  wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or
  a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own
  sections. Downstream for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No downstream change waives either
  gate; a destructive action beside an downstream-bearing surface still
  confirms with focus on Cancel, and a busy action still announces
  busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no downstream
  label calls an account current, stale, online, or offline from an
  invented comparison, no bulk-selection downstream pattern is
  introduced under D1, no agent sorting is introduced under D4, and
  the wizard-only weight edit keeps its declared steps rather than
  gaining a parallel path. `aria-keyshortcuts` is not invented for a
  manual downstream control; any shortcut follows its own governed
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
downstream score. An downstream change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity,
freshness,
evidence gap, residual risk, and change, and identity in words, C4
downstream state, consequence, and named states stated, C5 direction and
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
pass; family and semantics, subject and divergence and identity,
downstream state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning carries
installed-count, version-label, catalog-only, artifact-fetch-or-upload, and
methods-added dialects with no declared identity, subject, upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity, freshness, evidence gap, residual risk, and change, a downstream label shared between installed agent, manifest, driver,
catalog row, and artifact, counts carried without their denominator or revision,
diverged and excluded records with no place beside the downstream row,
and downstream carried only by installed counts, version labels, feed rows, and artifacts, with
undeclared, checking, current, diverged, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported collapsed
into labels, numerals, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DWN1 | Manager verdict adopting this downstream process | Manager, UI/UX |
| DWN2 | One downstream family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DWN3 | Identity, subject, upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| DWN4 | Subject identity and downstream in words beside the downstream-bearing form, never a bare installed count, version label, feed row, artifact, or shared label | Frontend #1, QA |
| DWN5 | Undeclared, checking, current, diverged, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported downstream states named | Frontend #2, Backend |
| DWN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DWN7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| DWN8 | Downstream labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DWN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DWN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next downstream, relay, hop, chain, sequence, ordering,
duplicate, retransmission, goodput, benchmark, diagnostics, ping,
packet-loss, latency, jitter, speed, rate, throughput, traffic, usage,
billable, wire, payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, identity, subject, upstream source, downstream consumer, relationship, revision or version, checked-at, derivation, inclusions, exclusions, divergence, integrity, freshness, evidence gap, residual risk, and change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.
