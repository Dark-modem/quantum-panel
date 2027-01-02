# Duplicate process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (duplicate presentation, naming,
variants, identity/subject/original/copy/source/destination/direction/path/
protocol/origin/matching-key/copies-observed/kept/suppressed/
ordering/acknowledgement/window/samples/derivation/exclusions/unit/
rounding/freshness/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`.

This document governs duplicate itself: one published, governed
account of an extra copy of a named unit, record, row, message, or
control for a named subject, stating identity, subject, original,
copy, source, destination, direction, path, protocol, origin,
matching key, copies observed, kept and suppressed, ordering,
acknowledgement, window, samples, derivation, exclusions, unit,
rounding, freshness, evidence gap, residual risk, and change. A
dedupe key, clone, already-exists label, idempotent claim, or dash may
cite duplicate, but none is the account.

Duplicate is distinct from retransmission, a unit sent again rather
than a copy received or presented; from retry, a repeated operation
or request; from redundancy and forward error correction, extra coded
data sent before loss is known; from a copy action or clone, a
deliberate reproduction rather than an extra observed copy; from
packet loss, units not delivered; from goodput, throughput, wire,
overhead, payload, traffic, usage, and billable, carrier or
accumulated quantities; from ping, latency, jitter, probe,
diagnostics, and benchmark, examinations that may observe it; from
health, healthy, unknown, stale, empty, loading, and failed, states it
must never imitate; from evaluation, acceptance, and sign-off; from a
recommendation, rank, or best method; from applying, switching,
failover, repair, or any fix; and from a dash, zero, blank, badge, or
absent value, renderings that state no governed account.

A deduped row was not proof no copy arrived, a suppressed toast was
not proof the error stopped, an already-exists label was not proof
the existing record matches, a clone was not proof its ids are
unique, an idempotent claim was not proof a rerun changed nothing,
zero shown copies was not proof zero observed copies, and silence,
delay, repeated attempts, or an unverified override never prove
duplicate is unmeasured, measuring, measured, zero, partial,
failed, stale, unknown, empty, blocked, legacy, unsupported, or absent
by themselves; that judgement is published, never assumed. It changes
no surface, implements nothing, declares no duplicate account,
and claims no sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Duplicate presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared duplicate treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Duplicate identity, subject, original, copy, source, destination, direction, path, protocol, origin, matching key, copies observed, kept and suppressed, ordering, acknowledgement, window, samples, derivation, exclusions, unit, rounding, freshness, evidence gap, residual risk, and change, and duplicate semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a duplicate account on its own say-so, and no
owner treats another owner's silence as proof duplicate is
unmeasured, measuring, measured, zero, partial, failed, stale,
unknown, empty, blocked, legacy, or unsupported. QA only verifies and
does not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes identity,
subject, original, copy, source, destination, direction, path,
protocol, origin, matching key, copies observed, kept, and suppressed,
acknowledgement, ordering, window, samples,
derivation, exclusions, unit, rounding, freshness, evidence gap,
residual, and change rules; UI/UX states how unmeasured, measuring,
measured, zero, partial, failed, stale, unknown, loading, empty,
blocked, legacy, and unsupported duplicate are presented, named,
and reached. Neither may invent the other's half: presentation never
states an origin, count, acknowledgement rule, or matching rule
Backend did not publish, and no surface presents retransmission, retry, FEC,
existence, or
a dedupe key as governed duplicate in a way another surface
contradicts. A secret beside a duplicate-bearing surface is never
duplicate text, and no credential, token, private key, or webhook
secret is ever rendered or copied to prove duplicate.

## 2. Duplicate on merged `dev` today

No governed duplicate component ships, and whether duplicate means a
suppressed error toast, a cloned navigation control, a deduped tunnel
row, an already-exists lock, or an idempotent rerun is rebuilt
surface by surface from competing dialects. Across the twenty-one
panel script, markup, and style files checked on merged `dev`,
`duplicate` appears 5 times, `dedup` 4, `dedupe` 3, `duplicated` 2,
`duplication` zero, `copy` 331, `clone` 38, `already exists` 4,
`already` 65, `exists` 70, `unique` 7, `distinct` 5,
`retransmission` and `retransmit` zero, `resend` 2, `retry` 112,
`acknowledgement` and `acknowledgment` zero, `arq` 12, `anti-loss` 5,
`loss` 92, `packet loss` 17, `goodput` 4, `throughput` 38, `payload`
116, `wire` 241, `overhead` 63, `benchmark` 111, `diagnostics` 46,
`ping` 233, `jitter` 21, `rtt` 61, `sample` 36, `average` 1, and
`avg` 49, with FA duplicate wording absent as a governed term while
repeated-action wording is common, and `forced-colors` and
`aria-keyshortcuts` appear zero times. No surface names identity,
subject, original, copy, source, destination, direction, path,
protocol, origin, matching key, copies observed, kept and suppressed,
ordering, acknowledgement, window, samples, derivation, exclusions,
unit, rounding, freshness, evidence gap, residual risk, and change
together beside the subject.

Error-toast suppression is the first dialect, duplicate by silence.
It honestly deduplicates by context-and-message key, allows the same
error at most once per thirty seconds and any error toast at most
once per four seconds, and caps the remembered set (`app.js:63-78`),
but no surface names how many copies were suppressed, whether the
same message from a different cause was collapsed, when the window
began, or whether the error is still occurring, so silence borrows
the authority of resolution.

The cloned mobile drawer is the second dialect, duplicate by clone.
It honestly clones the sidebar navigation, says duplicated ids are
stripped and the sidebar stays the single source of truth, and syncs
selected and badge state (`app.js:479-503`), but the code renames only
the terminal entry and update badge, so other cloned ids, focus
identity, and which copy assistive technology should treat as the
original are never declared beside the control.

Topology tunnel dedupe is the third dialect, duplicate by key. It
honestly dedupes inventory, agent-reported, and managed-detail rows
by id or tunnel key, keeps the agent layer's row over the managed
detail, and keeps the raw inventory for the attach picker
(`topology.js:917-977`), but no surface names how many copies were
suppressed, which source won each conflict, why a keyless row
disappears from the agent list, or whether display and picker counts
describe the same account.

The already-exists setup lock is the fourth dialect, duplicate by
existence. It honestly locks the form when a tunnel already exists,
names replacement, new-token, and disconnection consequences, and
offers explicit unlock or add-another paths (`app.js:3820-3850`;
`i18n-fa.js:1269`, `2304`), but existence is not a matching account:
no surface names the matching key, the existing record's identity or
freshness, or whether the proposed setup is a copy, a replacement,
or a distinct second tunnel beside the subject.

Idempotent-rerun and duplicate-attribute copy are the fifth dialect,
duplicate by comment. The wizard honestly says it never duplicates
server-side validation, that an existing anchor is patched so a rerun
never duplicates because the endpoint is idempotent by unique keys,
and that duplicate SVG attributes resolve to the first pair
(`topology.js:453`, `1792`, `2450`), but the unique keys, the record
kept, the copies suppressed, and the first-wins rule are comment-only
and never reach the reader beside the subject.

## 3. The duplicate contract

- **Duplicate must earn its authority.** Duplicate is
  presented as effective only at a strength that names a real,
  Backend-published identity, subject, original, copy, source, destination,
  direction,
  path, protocol, origin, matching key, copies observed, kept and
  suppressed, acknowledgement, ordering,
  window, samples, derivation, exclusions, unit, rounding, freshness,
  evidence gap, residual risk, and change rules, and a manager verdict
  records why that variant, rather than a dedupe key alone, an
  already-exists label alone, a clone, a qualitative claim, an empty
  state, or direct labelling, carries the meaning. Presentation never
  creates an origin, count, acknowledgement effect, or resolution claim,
  and never derives duplicate from one key, label, heading, badge, or
  suppressed row.

- **No silent upgrade or downgrade.** Retransmission is never dressed as a
  received
  duplicate, retry is never dressed as a copy, FEC or redundancy is
  never dressed as duplicate, existence is never dressed as a match,
  zero shown copies is never dressed as zero observed copies, an unsupported
  protocol is
  never dressed as zero, a partial window is never dressed as
  complete, a legacy row is never dressed as a fresh account, a stale
  value is never dressed as current, and an idempotent label is never
  dressed as a measured no-change rerun by adjacency. Presenting a
  dedupe capability as an observed count, silence as resolution, a
  loading read as measured, a neighbour subject's account as this
  subject's account, and a copied value as current are forbidden.

- **One family, named variants.** Every duplicate variant is
  declared as one of: measured account (identity, subject, original, copy,
  source,
  destination, direction, path, protocol, origin, matching key,
  copies observed, kept, and suppressed, acknowledgement, ordering, window,
  samples, derivation, exclusions, unit,
  and sampled-at named); measuring account (identity, subject,
  direction, protocol, samples so far, window so far, and completion
  rule named, never final by adjacency); zero account (examined
  subject, direction, window, samples, original, and why no extra
  copy was observed named); partial account (covered and missing samples,
  directions, protocols, or window named); capability account
  (matching mechanism, origin, acknowledgement, suppression rule, and
  unmeasured boundary named, never an observed count); historical
  account (identity, sampled-at, age, subject, derivation, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the duplicate account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, direction,
  protocol, origin, copies observed or their absence, window,
  samples, derivation, exclusions, unit, freshness, and change beside
  the subject.

- **Unmeasured, measuring, measured, zero, partial, failed, stale,
  unknown, loading, empty, blocked, legacy, and unsupported are
  distinct facts.** No account yet, an account in progress, a
  completed duplicate account, an examined account finding no
  extra copy, incomplete coverage, an account that failed, an old
  account, a question presently unanswerable, a read still in flight,
  no account loaded, an account prevented by a named blocker, a legacy
  row, and a protocol with no duplicate mechanism never share one
  dash, zero, badge, label, or sentence. A state that cannot be
  returned is named unreturned with its owner and next step, never
  rounded up to measured or zero.

- **Identity survives comparison.** One duplicate account keeps
  one declared identity, subject, original, copy, source, destination,
  direction,
  path, protocol, origin, matching key, copies observed, kept and
  suppressed, acknowledgement, ordering,
  window, samples, derivation, exclusions, unit, freshness, evidence
  gap, and change rule wherever it is compared. A deduped row beside
  an already-exists lock, a before-switch account beside an after-switch
  account,
  a capability claim beside a measured count, and a copied account
  beside the rendered account name whether they are one account
  continued, several accounts, or a remeasurement after new evidence,
  never a count whose direction, protocol, origin, or window silently
  changed.

- **Origin, denominator, and exclusions carry the account.** Every
  duplicate value names original, copies observed, kept and
  suppressed, copies per original or their distribution, origin, source,
  destination, direction, path, protocol, window, sample count,
  derivation, and what was excluded: originals, deliberate clones, FEC or
  redundancy, copies not matching the key, control
  traffic, unacknowledged copies still pending, suppressed copies, and
  copies outside the window. Unit declares units, bytes, or percent and
  its denominator; rounding and tie handling are published beside the
  value, never only in a formatter. A percent without its denominator
  and window is a claim, and a dedupe key without its matching rule
  is not an account.

- **Absence is stated, never implied.** An unreported identity,
  subject, source, destination, direction, path, protocol, origin,
  original, copy, matching key, copies observed, kept and suppressed,
  acknowledgement rule, ordering rule, window, sample
  count, derivation, exclusion, unit, rounding, freshness, evidence
  gap, or change is named in words and never a bare dash, supplied
  zero, hidden denominator, absent row, swallowed read, or label that
  quietly absorbed the gap. Samples expected but none taken,
  directions expected but not measured, protocols expected but
  unsupported, and history expected but none recorded are part of the
  account, and the retry or remeasurement path is named without
  leaving a stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, direction, protocol, state, origin,
  copies observed, window, samples, derivation, unit, freshness,
  and actions reachable, and dashboard, agent, topology, tunnel, core,
  and benchmark surfaces do not each invent a duplicate dialect.
  A surface with subject, direction, protocol, origin, denominator,
  and window in words is never replaced by a dedupe key alone on
  one surface, existence alone on a second, and absence on a third without
  a verdict recording why.

- **Change is a new account.** A remeasurement, subject change,
  direction change, path change, protocol change, origin change,
  suppression-rule change, acknowledgement change, ordering or matching
  rule change, sample or window change, derivation change, exclusion
  change, unit change, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves, what
  it withdraws, and how rollback or re-verification works. A manual
  measure control, where one exists, is named as manual, names its
  subject, direction, path, protocol, samples, and traffic consequence
  before it runs, and never silently spends a confirmation window,
  starts a switch, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Duplicate state, subject,
  direction, protocol, origin, denominator, window, sample,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries duplicate meaning in one language only, and duplicate, dedupe,
  clone, already-exists, idempotent, and
  retransmission wording is reconciled through
  that one system. Technical values, method and engine names,
  addresses, units, and timestamps inside FA sentences are isolated
  with `<bdi>` so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  duplicate-bearing subject names its subject, source,
  destination, direction, path, protocol, state, origin,
  copies observed, window, samples, derivation, unit, and
  freshness in words and never by colour, glyph, numeral, label, or
  bold weight alone, and any action inside or beside a
  duplicate-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No duplicate option,
  subject, direction, protocol, derivation explanation, retry path, or
  rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** A duplicate-bearing
  subject wraps with its surface without clipping subject, source,
  destination, direction, path, protocol, origin, matching key,
  copies observed, kept, and suppressed, acknowledgement, ordering, window,
  samples, derivation, exclusions, unit,
  rounding, freshness, evidence gap, change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a duplicate-bearing
  word still updates in words without moving content or implying
  resolution that is not published.

## 4. Proposal gate

Every duplicate change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a dedupe key
alone, an already-exists label alone, a clone, a qualitative claim,
an empty state, or direct labelling cannot carry the meaning as well;
the duplicate identity, subject, original, copy, source, destination,
direction,
path, protocol, origin, matching key, copies observed, kept and
suppressed, acknowledgement, ordering,
window, samples, derivation, exclusions, unit, rounding, freshness,
evidence gap, residual risk, change, and duplicate semantics as
published by Backend, including what happens on partial coverage,
failed measurement, zero duplicate, unsupported protocol, stale
evidence, open-ended exposure, switch, rollback, and re-verification
and when the state takes effect; the variant and its presentation
pattern and unmeasured/measuring/measured/zero/partial/failed/stale/
unknown/loading/empty/blocked/legacy/unsupported rule; the surfaces
and sections affected; the duplicate and call-site count counted
on merged `dev` before the change, script-injected markup included;
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the rollback, which
is the exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing duplicate to fake a declared
account, hide an unmeasured direction, overwrite an account silently,
spend a confirmation window silently, declare resolution without its
evidence path, or carry state is forbidden. No data, state, rule, or
effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Duplicate proof, every change

Proof is per surface, never per duplicate state in isolation, in
FA and EN, light and dark.

- Every duplicate state actually takes effect with its declared
  variant and semantics: the declared subject, source, destination,
  direction, path, protocol, origin, matching key, copies
  observed, kept and suppressed, acknowledgement, ordering, window, samples,
  derivation, exclusions, unit, rounding,
  and freshness are present at that call site, verified in the
  rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject,
  direction, protocol, unmeasured, measuring, measured, zero, partial,
  failed, stale, unknown, loading, empty, blocked, legacy, unsupported,
  and current read in words, and empty, loading, and failed states are
  named, never an exact numeral, a bare dash, a bare question mark, a
  supplied zero, a hidden denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  history value, a history value beside a fresh account, every sample
  completed, exactly one sample missing, exactly one direction
  unmeasured, original with zero copies, exactly one
  extra copy, one copy kept beside one suppressed, one copy
  suppressed after the window, a duplicate received after
  acknowledgement, an out-of-order copy beside an in-order
  copy, a value at its rounding bound, one unit below the bound, a
  partial window beside a complete window, a failed measurement beside
  a completed account, a stale account beside the previous account,
  retransmission beside duplicate, FEC beside duplicate, retry beside
  duplicate, existence beside a matching account, a clone beside
  the original,
  a capability claim beside a measured count, an unsupported protocol
  beside a supported protocol, a copied account beside the rendered
  account, samples expected but none taken, a subject added while
  duplicate measures, monitoring off beside a measured subject, a
  manual measurement beside automatic measurement, a browser fallback
  beside a server value, an alert already open for a measured subject,
  and across a remeasurement render the declared state, verdict, and
  label, a duplicate claim follows exactly the declared rule, a
  partial account names every missing sample or direction,
  confirmation expiry rolls back in words, a failed read names which
  part of the account still stands, and one duplicate account
  keeps one duplicate record wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no subject, source, destination,
  direction, path, protocol, origin, matching key, copies
  observed, kept and suppressed, acknowledgement, ordering, window, samples,
  derivation, exclusions, unit, rounding,
  freshness, evidence gap, change, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions keep the
  32/44 floors.

- Subject identity and state read from words beside the
  duplicate state; removing colour, badge, numeral, label, and
  bold styling loses no information.

- Focus preserves update and re-render; duplicate controls are
  reachable by keyboard with effect announced, a destructive removal
  confirms with focus on Cancel, and a duplicate change never
  strands focus or removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, duplicate-bearing
  updates still read in words without moving content.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never duplicate acceptance, and code reading alone never passes
an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the duplicate
   call sites counted on merged `dev`, script literals and injected
   markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared duplicate
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its own
   sections. Variant, semantics, effect, and parity change together,
   never the surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans;
   duplicate never silently shrinks, and a removed dialect needs
   scripted proof of no remaining references on the merged tree,
   including dynamically built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same duplicate accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Duplicate state and
  empty text follow the same rule; no duplicate or state word is
  baked into markup in one language only, and existing duplicate, dedupe,
  clone, already-exists, idempotent, and
  retransmission wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections.
  Duplicate for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No duplicate change waives either
  gate; a destructive action beside a duplicate-bearing surface
  still confirms with focus on Cancel, and a busy action still
  announces busy.

- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no duplicate label calls an account
  fresh, stale, online, or offline from an invented comparison, and no
  bulk-selection duplicate pattern is introduced under D1.
  `aria-keyshortcuts` is not invented for a manual duplicate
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
duplicate score. A duplicate change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
source, destination, direction, path, protocol, origin, original
matching key, copies observed, kept, and suppressed, acknowledgement,
ordering, window, samples, derivation, exclusions,
unit, rounding, freshness, evidence gap, residual risk, change, and
identity in words, C4 duplicate state, consequence, and named
states stated, C5 direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and direction and identity,
duplicate state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries toast-suppression, drawer-clone, topology-dedupe,
already-exists, and idempotent-rerun dialects with no declared identity,
subject, original, copy, source,
destination, direction, path, protocol, origin, matching key,
copies observed, kept, and suppressed, acknowledgement, ordering, window,
samples, derivation, exclusions, unit,
rounding, freshness, evidence gap, or residual risk, a capability
claim shared with an observed count, an idempotent claim carried
only by a comment, existence and clone beside the duplicate family,
and suppressed copies with no observed-copy account, with unmeasured,
measuring, measured, zero, partial, failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported collapsed into labels,
numerals, dashes, absence, or swallowed reads and no forced-colors
layer, while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DUP1 | Manager verdict adopting this duplicate process | Manager, UI/UX |
| DUP2 | One duplicate family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DUP3 | Identity, subject, original, copy, source, destination, direction, path, protocol, origin, matching key, copies observed, kept, and suppressed, acknowledgement, ordering, window, samples, derivation, exclusions, unit, rounding, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| DUP4 | Subject identity and duplicate in words beside the duplicate-bearing form, never a bare dedupe key, existence label, or shared label | Frontend #1, QA |
| DUP5 | Unmeasured, measuring, measured, zero, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported duplicate states named | Frontend #2, Backend |
| DUP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DUP7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| DUP8 | Duplicate labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DUP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DUP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next duplicate, retransmission, goodput, benchmark,
diagnostics, ping, packet-loss, latency, jitter, speed, rate,
throughput, traffic, usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike,
alert, watchdog, schedule, failover, fallback, retry, escalation,
on-call, backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so variant,
subject, original, copy, source, destination, direction, path,
protocol, origin, matching key, copies observed, kept, and suppressed,
acknowledgement, ordering, window, samples,
derivation, exclusions, unit, rounding, freshness, evidence gap, and
change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.
