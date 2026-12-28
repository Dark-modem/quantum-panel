# Sequence process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (sequence presentation, naming, variants,
identity, subject, stages, succession rule, entry and exit conditions,
current stage, completed, skipped, and failed stages, branch and merge
rules, source, scope, exclusions, position, denominator, derivation,
freshness, evidence gap, residual risk, and change presentation,
keyboard and touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`.

This document governs sequence itself: one published, governed account
of named stages in declared succession for a named subject, stating
identity, subject, stages, succession rule, entry and exit conditions,
current stage, completed, skipped, and failed stages, branch and merge
rules, source, scope, exclusions, position, denominator, derivation,
freshness, evidence gap, residual risk, and change. A numbered step,
stepper, phase label, progress ring, ordered list, or Next button may
cite sequence, but none is the account.

Sequence is distinct from ordering, the position of items under a key
rather than stages succeeding one another; from a wizard or stepper
control, a way of moving rather than the account of what must precede
what; from progress, a proportion rather than a succession; from a queue
or schedule, future work rather than declared stages; from rank,
priority, and sort; from duplicate, retransmission, and retry,
repetitions that may occur inside one stage; from packet loss, goodput,
throughput, wire, overhead, payload, traffic, usage, and billable; from
ping, latency, jitter, probe, diagnostics, and benchmark, examinations
that may run in stages; from health, healthy, unknown, stale, empty,
loading, and failed, states it must never imitate; from evaluation,
acceptance, and sign-off; from a recommendation or best method; from
applying, switching, failover, repair, or any fix; and from a dash,
zero, blank, badge, check glyph, spinner, or absent value, renderings
that state no governed account.

A step number was not proof earlier stages completed, a check glyph was
not proof its exit condition held, a phase label was not proof no stage
was skipped, Next was not proof the current stage was valid, a progress
ring was not proof of the denominator, a replayed step list was not
proof the work ran in that succession, an absent stage was not proof it
was unnecessary, and silence, delay, repeated attempts, or an unverified
override never prove sequence is unsequenced, sequencing, sequenced,
current, completed, skipped, partial, failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported, or absent by themselves; that
judgement is published, never assumed. It changes no surface, implements
nothing, declares no sequence account, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Sequence presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared sequence treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Sequence identity, subject, stages, succession rule, entry and exit conditions, current stage, completed, skipped, and failed stages, branch and merge rules, source, scope, exclusions, position, denominator, derivation, freshness, evidence gap, residual risk, and change, and sequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a sequence account on its own say-so, and no owner
treats another owner's silence as proof sequence is unsequenced,
sequencing, sequenced, current, completed, skipped, partial, failed,
stale, unknown, loading, empty, blocked, legacy, and unsupported. QA
only verifies and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope. Backend publishes
identity, subject, stages, succession rule, entry and exit conditions,
current stage, completed, skipped, and failed stages, branch and merge
rules, source, scope, exclusions, position, denominator, derivation,
freshness, evidence gap, residual risk, and change rules; UI/UX states
how unsequenced, sequencing, sequenced, current, completed, skipped,
partial, failed, stale, unknown, loading, empty, blocked, legacy, and
unsupported sequence are presented, named, and reached. Neither may
invent the other's half: presentation never states a stage, succession
rule, or exit condition Backend did not publish, and no surface presents
a stepper, phase, or numbered list as governed sequence in a way another
surface contradicts. A secret beside a sequence-bearing surface is never
sequence text, and no credential, token, private key, or webhook secret
is ever rendered or copied to prove sequence.

## 2. Sequence on merged `dev` today

No governed sequence component ships, and whether sequence means
numbered setup questions, an update checklist, a benchmark stepper
beside run phases, wizard pages, or a job's step list is rebuilt surface
by surface from competing dialects. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `sequence` appears 8
times, all inside the vendored terminal bundle's escape-sequence
machinery, `sequential` zero, `step` 679, `steps` 138, `phase` 45,
`stage` 16, `wizard` 108, `progress` 40, `next` 222, `previous` 33,
`continue` 37, `queue` 50, `schedule` 39, `chain` 27, and `series` 32,
and the FA words for stage, step, next, previous, and continue 14, 16,
13, 20, and 13, while the FA word for sequence, `forced-colors`, and
`aria-keyshortcuts` appear zero times. No surface names identity,
subject, stages, succession rule, entry and exit conditions, current
stage, completed, skipped, and failed stages, branch and merge rules,
source, scope, exclusions, position, denominator, derivation, freshness,
evidence gap, residual risk, and change together beside the subject.

Numbered setup questions are the first dialect, sequence by numeral.
Setup honestly numbers server, engine, parameters, and token-and-apply,
and the foreign branch renumbers connect and bundle stages with a final
add-peer stage marked `+` (`index.html:2302-2480`), but no denominator
or current-stage state stands beside the numerals, branch and merge
rules live only in which block is shown, a completed numeral carries no
exit-condition account, and the `+` stage silently leaves the numbering
the reader was counting.

The panel-update checklist is the second dialect, sequence by state
attribute. It honestly lists download-verify-install, restart, and
reload as an ordered list whose items take active, done, and fail states
with a check or exclamation glyph, and the run honestly marks download
active, then done beside restart active, and hides the list when already
latest (`index.html:738-748`, `3186-3189`; `app.js:5353-5378`), but
download, verify, and install collapse into one stage, reload has no
named exit condition beside it, a failed restart and a failed download
share one glyph grammar, and no identity, subject version pair,
denominator, freshness, or residual risk stands beside the list.

Benchmark stepper and run phases are the third dialect, sequence by
selection beside execution. The stepper honestly names topology, Iran
agent, foreign agent, and cores, marks done only below the current step,
disables future steps, and the run honestly names consent, measuring,
and cleanup-receipt phases beside the current core (`app.js:9805-9823`,
`10193-10199`), but done means a selection exists rather than an exit
condition verified, the fourth step says cores although only CTunnel may
be selectable, selection stages and execution phases share one surface
with no declared relation, and skipped, failed, and cleanup-unverified
stages have no place in the stepper account.

Wizard pages are the fourth dialect, sequence by page. The tunnel wizard
honestly counts six pages from topology through key, gates Next on each
page's choice, and names the current page; the agent wizard honestly
numbers name, side, and lifetime and turns earlier dots into checks; the
topology tunnel wizard honestly publishes step x of n with `aria-
current="step"` and varies its stage list by side and type
(`meshtabs.js:1905-1906`, `2137-2158`, `2429-2433`, `2568-2572`;
`topology.js:1814-1821`, `1974-1979`), but each wizard invents its own
denominator, gating, and done grammar, a check means page passed rather
than condition proven, conditional stages appear and vanish without a
branch account, and back navigation silently reopens stages whose later
choices may already depend on them.

Job step lists are the fifth dialect, sequence by server record. Carrier
swap honestly renders the server's own steps with ok, fail, run, and
skip icons, renames stages for the far server's viewpoint, and names
reverted and manual outcomes; Xray bring-up honestly fixes five named
stages and replays the server's result one stage after another; reverse-
path repair honestly joins its recorded steps with check and cross marks
(`app.js:6525-6544`, `6880`, `7152-7168`, `8509`), but swap stages
absent from the record vanish instead of reading skipped or unreported,
unknown keys fall back to raw key text, the Xray replay's 260 ms cadence
imitates a succession the server may not have taken, and no list names
identity, entry and exit conditions, denominator, freshness, or evidence
gap beside the subject.

## 3. The sequence contract

- **Sequence must earn its authority.** Sequence is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, stages, succession rule, entry and exit
  conditions, current stage, completed, skipped, and failed stages,
  branch and merge rules, source, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rules, and a manager verdict records why that variant, rather
  than a stepper alone, a numbered list alone, a phase label alone, a
  qualitative claim, an empty state, or direct labelling, carries the
  meaning. Presentation never creates a stage, succession rule, or
  completion claim, and never derives sequence from one numeral, check
  glyph, ring, badge, or Next button.

- **No silent upgrade or downgrade.** A stepper is never dressed as a
  governed account, a selection is never dressed as a verified exit
  condition, a phase is never dressed as the whole succession, a
  replay is never dressed as the run's own timing, a skipped stage is
  never dressed as completed, a conditional stage is never dressed as
  always present, a partial list is never dressed as the whole
  denominator, a legacy record is never dressed as freshly sequenced,
  and a stale succession is never dressed as current by adjacency.
  Presenting a capability as an observed succession, silence as
  unsequenced, a loading read as sequenced, a neighbour subject's
  stages as this subject's stages, and a copied list as current are
  forbidden.

- **One family, named variants.** Every sequence variant is declared as
  one of: sequenced account (identity, subject, stages, succession
  rule, entry and exit conditions, current stage, completed, skipped,
  and failed stages, branch and merge rules, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change and sampled-at named); sequencing
  account (identity, subject, stages so far, current stage, and
  completion rule named, never final by adjacency); unsequenced
  account (examined subject, stages, and why no succession governs
  them named); branched account (branch condition, stages per branch,
  and merge rule named); partial account (covered and missing stages
  or scope named); capability account (stage mechanism, succession
  rule, and unrun boundary named, never an observed succession);
  historical account (identity, sampled-at, age, subject, derivation,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence (before-
  account identity, change applied, after-account identity, and
  rollback named, never the sequence account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, stages, succession
  rule, entry and exit conditions, current stage or its absence,
  scope, derivation, exclusions, position, denominator, freshness, and
  change beside the subject.

- **Unsequenced, sequencing, sequenced, current, completed, skipped,
  partial, failed, stale, unknown, loading, empty, blocked, legacy,
  and unsupported are distinct facts.** No account yet, an account in
  progress, a completed succession account, the stage now running, a
  stage whose exit condition held, a stage deliberately not run,
  incomplete coverage, an account that failed, an old account, a
  question presently unanswerable, a read still in flight, no account
  loaded, an account prevented by a named blocker, a legacy record,
  and a subject with no sequence mechanism never share one dash, zero,
  badge, label, glyph, or sentence. A state that cannot be returned is
  named unreturned with its owner and next step, never rounded up to
  sequenced or unsequenced.

- **Identity survives comparison.** One sequence account keeps one
  declared identity, subject, stages, succession rule, entry and exit
  conditions, current stage, completed, skipped, and failed stages,
  branch and merge rules, source, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rule wherever it is compared. A setup list beside a wizard, a
  before-switch succession beside an after-switch succession, a
  capability claim beside an observed run, and a copied account beside
  the rendered account name whether they are one account continued,
  several accounts, or a remeasurement after new evidence, never a
  succession whose stages, branch rules, scope, or denominator
  silently changed.

- **Stages, denominator, and exclusions carry the account.** Every
  sequence value names stages, succession rule, entry and exit
  conditions, current stage, completed, skipped, and failed stages,
  branch and merge rules, source, scope, position, denominator,
  derivation, and what was excluded: conditional stages not taken,
  stages outside the scope, stages beyond a stated cap, legacy stages,
  and stages the record never reported. Position declares its
  denominator and whether it counts from the first shown stage or the
  first stage overall; a stage number without its denominator and
  branch is a claim, and a check glyph without its exit condition is
  not an account.

- **Absence is stated, never implied.** An unreported identity, subject,
  stages, succession rule, entry and exit conditions, current stage,
  completed, skipped, and failed stages, branch and merge rules,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change is named in words
  and never a bare dash, supplied zero, hidden denominator, absent
  row, swallowed read, or label that quietly absorbed the gap. Stages
  expected but missing, exit conditions expected but unsupported, and
  history expected but none recorded are part of the account, and the
  retry or remeasurement path is named without leaving a stale
  succession dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, stages, succession rule, state, entry
  and exit conditions, current stage, scope, derivation, position,
  denominator, freshness, and actions reachable, and dashboard, agent,
  topology, tunnel, core, and benchmark surfaces do not each invent a
  sequence dialect. A surface with subject, stages, succession rule,
  denominator, and scope in words is never replaced by a stepper alone
  on one surface, a phase label alone on a second, and absence on a
  third without a verdict recording why.

- **Change is a new account.** A remeasurement, subject change, stage
  added or removed, succession-rule change, entry or exit condition
  change, branch or merge rule change, source change, scope change,
  derivation change, exclusion change, back navigation that reopens a
  stage, reset, or removal is a separate, named change with before and
  after identities, what evidence it preserves, what it withdraws, and
  how rollback or re-verification works. A manual advance or skip
  control, where one exists, is named as manual, names its subject,
  stages, succession rule, scope, and denominator before it runs, and
  never silently spends a confirmation window, starts a switch, or
  replaces the previous account without naming the replacement.

- **Copy follows one system.** Sequence state, subject, stages,
  succession rule, entry and exit conditions, denominator, scope,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries sequence meaning in one language only, and sequence, step,
  stage, phase, next, and previous wording is reconciled through that
  one system. Technical values, method and engine names, addresses,
  units, and timestamps inside FA sentences are isolated with `<bdi>`
  so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  sequence-bearing subject names its subject, stages, succession rule,
  entry and exit conditions, state, source, scope, derivation,
  position, denominator, and freshness in words and never by colour,
  glyph, numeral, label, ring, or bold weight alone, and any action
  inside or beside a sequence-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No sequence
  option, subject, stage, succession rule, derivation explanation,
  retry path, or rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** A sequence-bearing subject wraps
  with its surface without clipping identity, subject, stages,
  succession rule, entry and exit conditions, current stage,
  completed, skipped, and failed stages, branch and merge rules,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a sequence-bearing word
  still updates in words without moving content, replaying stages, or
  implying resolution that is not published.

## 4. Proposal gate

Every sequence change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a stepper alone, a numbered list
alone, a phase label alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the sequence
identity, subject, stages, succession rule, entry and exit conditions,
current stage, completed, skipped, and failed stages, branch and merge
rules, source, scope, exclusions, position, denominator, derivation,
freshness, evidence gap, residual risk, and change, and sequence
semantics as published by Backend, including what happens on partial
coverage, failed stage, skipped stage, unsupported condition, stale
evidence, open-ended exposure, switch, rollback, and re-verification and
when the state takes effect; the variant and its presentation pattern
and unsequenced, sequencing, sequenced, current, completed, skipped,
partial, failed, stale, unknown, loading, empty, blocked, legacy, and
unsupported rule; the surfaces and sections affected; the sequence and
call-site count counted on merged `dev` before the change, script-
injected markup included; wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing sequence to
fake a declared account, hide an unrun stage, overwrite an account
silently, spend a confirmation window silently, declare resolution
without its evidence path, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Sequence proof, every change

Proof is per surface, never per sequence state in isolation, in FA and EN, light and dark.

- Every sequence state actually takes effect with its declared variant
  and semantics: the declared identity, subject, stages, succession
  rule, entry and exit conditions, current stage, completed, skipped,
  and failed stages, branch and merge rules, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change are present at that call site,
  verified in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, stages,
  succession rule, unsequenced, sequencing, sequenced, current,
  completed, skipped, partial, failed, stale, unknown, loading, empty,
  blocked, legacy, and unsupported, and current read in words, and
  empty, loading, and failed states are named, never an exact numeral,
  a bare dash, a bare question mark, a supplied zero, a hidden
  denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a history
  value, a history value beside a fresh account, every stage run,
  exactly one stage skipped, exactly one exit condition unmeasured,
  zero stages, exactly one stage, two stages branched from one
  predecessor, a branch merged by the declared rule, a stage reopened
  by back navigation, a value at its denominator bound, one stage
  beyond a stated cap, a partial scope beside a complete scope, a
  failed stage beside a completed account, a stale account beside the
  previous account, selection beside verified exit, phase beside
  sequence, numbered FA beside numbered EN, a capability claim beside
  an observed run, an unsupported condition beside a supported
  condition, a copied account beside the rendered account, stages
  expected but none run, a subject added while sequence measures,
  monitoring off beside a measured subject, a manual advance beside
  automatic sequencing, a browser fallback beside a server value, an
  alert already open for a measured subject, and across a
  remeasurement render the declared state, verdict, and label, a
  sequence claim follows exactly the declared rule, a partial account
  names every missing stage or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one sequence account keeps one sequence record wherever
  it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, stages,
  succession rule, entry and exit conditions, current stage,
  completed, skipped, and failed stages, branch and merge rules,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or action
  control is hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.

- Subject identity and state read from words beside the sequence state;
  removing colour, badge, numeral, label, glyph, ring, and bold
  styling loses no information.

- Focus preserves update and re-render; sequence controls are reachable
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a sequence change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, sequence-bearing updates still
  read in words without moving content or replaying stages.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
sequence acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the sequence call sites counted on
   merged `dev`, script literals and injected markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant, presentation
   pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared sequence treatment and the pilot
   surface in one pull request per task branch, titled with name
   and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors,
   across collapse widths and both plans; sequence never silently
   shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically
   built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives
   the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same
   sequence accounts; screenshots are re-taken, never carried over
   from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only after
  proof of no remaining references, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Sequence
  state and empty text follow the same rule; no sequence or state word
  is baked into markup in one language only, and existing sequence,
  step, stage, phase, next, and previous wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or
  a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own
  sections. Sequence for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No sequence change waives either
  gate; a destructive action beside a sequence-bearing surface still
  confirms with focus on Cancel, and a busy action still announces
  busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no sequence
  label calls an account fresh, stale, online, or offline from an
  invented comparison, no bulk-selection sequence pattern is
  introduced under D1, no agent sorting is introduced under D4, and
  the wizard-only weight edit keeps its declared stages rather than
  gaining a parallel path. `aria-keyshortcuts` is not invented for a
  manual sequence control; any shortcut follows its own governed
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
sequence score. A sequence change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
stages, succession rule, entry and exit conditions, current stage,
completed, skipped, and failed stages, branch and merge rules, source,
scope, exclusions, position, denominator, derivation, freshness,
evidence gap, residual risk, and change, and identity in words, C4
sequence state, consequence, and named states stated, C5 direction and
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
pass; family and semantics, subject and succession and identity,
sequence state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning carries
numbered-setup, update-checklist, benchmark-stepper and run-phase,
wizard-page, and job-step-list dialects with no declared identity,
subject, stages, succession rule, entry and exit conditions, current
stage, completed, skipped, and failed stages, branch and merge rules,
source, scope, exclusions, position, denominator, derivation, freshness,
evidence gap, residual risk, and change, a check glyph shared between
selection and verified exit, a phase carried without its denominator,
conditional stages with no branch account, and replayed succession
carried only by cadence, with unsequenced, sequencing, sequenced,
current, completed, skipped, partial, failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported collapsed into labels, numerals,
dashes, absence, or swallowed reads and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SEQ1 | Manager verdict adopting this sequence process | Manager, UI/UX |
| SEQ2 | One sequence family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SEQ3 | Identity, subject, stages, succession rule, entry and exit conditions, current stage, completed, skipped, and failed stages, branch and merge rules, source, scope, exclusions, position, denominator, derivation, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| SEQ4 | Subject identity and sequence in words beside the sequence-bearing form, never a bare stepper, phase label, or shared label | Frontend #1, QA |
| SEQ5 | Unsequenced, sequencing, sequenced, current, completed, skipped, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported sequence states named | Frontend #2, Backend |
| SEQ6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SEQ7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| SEQ8 | Sequence labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SEQ9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SEQ10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next sequence, ordering, duplicate, retransmission, goodput,
benchmark, diagnostics, ping, packet-loss, latency, jitter, speed, rate,
throughput, traffic, usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike, alert,
watchdog, schedule, failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate, alerting,
repair, restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject, stages,
succession rule, entry and exit conditions, current stage, completed,
skipped, and failed stages, branch and merge rules, source, scope,
exclusions, position, denominator, derivation, freshness, evidence gap,
and change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.

