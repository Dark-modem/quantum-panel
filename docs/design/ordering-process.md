# Ordering process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (ordering presentation, naming,
variants, identity/subject/items/ordering-key/direction/tie-rule/
stability/default-order/source/scope/filter/exclusions/position/
denominator/derivation/freshness/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`.

This document governs ordering itself: one published, governed
account of the sequence and position of named items for a named
subject, stating identity, subject, items, ordering key, direction,
tie rule, stability, default order, source, scope, filter,
exclusions, position, denominator, derivation, freshness, evidence
gap, residual risk, and change. A sort header, alphabetical list,
priority number, rank, chip row, or newest-first history may cite
ordering, but none is the account.

Ordering is distinct from a sort control, an operation that
rearranges rows rather than the account of why they stand as they
do; from rank, a position inside one measured comparison; from
priority, a configured preference that may never become the shown
sequence; from a wizard or step sequence, an order of tasks rather
than of items; from a queue or schedule, an order of future work;
from tab, DOM, and visual order, the order of reaching controls
rather than of the items named; from duplicate, retransmission,
and retry; from packet loss, goodput, throughput, wire, overhead,
payload, traffic, usage, and billable; from ping, latency, jitter,
probe, diagnostics, and benchmark, examinations that may produce
an ordering; from health, healthy, unknown, stale, empty, loading,
and failed, states it must never imitate; from evaluation,
acceptance, and sign-off; from a recommendation or best method;
from applying, switching, failover, repair, or any fix; and from a
dash, zero, blank, badge, arrow glyph, or absent value, renderings
that state no governed account.

An alphabetical list was not proof the order is alphabetical in
the reader's language, a priority number was not proof rows stand
in priority order, rank one was not proof of merit beyond its
comparison, newest-first history was not proof the newest item is
shown, a canonical chip row was not proof unknown values were
placed by rule, zero or a missing priority was not proof of first
place, and silence, delay, repeated attempts, or an unverified
override never prove ordering is unordered, ordering, ordered,
tied, partial, failed, stale, unknown, empty, blocked, legacy,
unsupported, or absent by themselves; that judgement is published,
never assumed. It changes no surface, implements nothing, declares
no ordering account, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Ordering presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared ordering treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Ordering identity, subject, items, ordering key, direction, tie rule, stability, default order, source, scope, filter, exclusions, position, denominator, derivation, freshness, evidence gap, residual risk, and change, and ordering semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares an ordering account on its own say-so, and no
owner treats another owner's silence as proof ordering is
unordered, ordering, ordered, tied, partial, failed, stale,
unknown, empty, blocked, legacy, or unsupported. QA only verifies
and does not own a fix. UI/UX does not implement panel code unless
a manager task explicitly expands scope. Backend publishes
identity, subject, items, ordering key, direction, tie rule,
stability, default order, source, scope, filter, exclusions,
position, denominator, derivation, freshness, evidence gap,
residual, and change rules; UI/UX states how unordered, ordering,
ordered, tied, partial, failed, stale, unknown, loading, empty,
blocked, legacy, and unsupported ordering are presented, named,
and reached. Neither may invent the other's half: presentation
never states a key, tie rule, or default Backend did not publish,
and no surface presents a sort header, priority, rank, or
alphabetical list as governed ordering in a way another surface
contradicts. A secret beside an ordering-bearing surface is never
ordering text, and no credential, token, private key, or webhook
secret is ever rendered or copied to prove ordering.

## 2. Ordering on merged `dev` today

No governed ordering component ships, and whether ordering means a
sortable error table, an alphabetical catalog, a failover priority,
a benchmark rank beside newest-first history, or a canonical chip
row is rebuilt surface by surface from competing dialects. Across
the twenty-one panel script, markup, and style files checked on
merged `dev`, `ordering` and `ordered` appear zero times, `sort`
59, `sorted` 4, `sorting` 1, `sequence` 8, `rank` 26, `priority`
26, `reorder` zero, `drag` 36, `out-of-order`, `in-order`, and
`fixed order` zero, `ascending` 4, `descending` 2, and the FA
words for sorted, priority, and rank 1, 5, and 2, while
`forced-colors` and `aria-keyshortcuts` appear zero times. No
surface names identity, subject, items, ordering key, direction,
tie rule, stability, default order, source, scope, filter,
exclusions, position, denominator, derivation, freshness, evidence
gap, residual risk, and change together beside the subject.

The sortable errors table is the first dialect, ordering by header.
It honestly reverses the recorded events as its starting sequence,
marks every header `aria-sort="none"`, toggles ascending and
descending on click, Enter, or Space, and compares rendered cell
text with numeric collation (`app.js:4686-4687`, `9426-9434`), but
the default order is never named beside the table, the collation
locale is left undefined rather than declared FA or EN, the
combined time-and-endpoint cell sorts as one text string, ties and
stability have no stated rule, no announcement or reset path is
named, and it is the only table carrying `aria-sort` at all.

Alphabetical catalogs are the second dialect, ordering by name.
Cores honestly sort by display name (`app.js:12816`, `12861`),
tunnel rows by topology plus key (`meshtabs.js:963`), filter
options for topology, agent, and engine by default string sort
(`meshtabs.js:1317`), method layers by default sort
(`meshtabs.js:2026`), and country labels by FA or EN collation
(`meshtabs.js:2463`), but the key and locale differ per list, no
list names its order beside the items, equal names have no tie
rule, and a renamed item moves silently with no change account.

Failover priority is the third dialect, ordering by number. It
honestly states that all traffic sits on the first healthy server
with the lowest priority number, bounds priority from 0 to 1000,
and repeats that lower comes first (`app.js:10978`, `11113`,
`11903`), but member rows render in stored order rather than shown
priority order, equal priorities have no named tie rule, a missing
priority is read as zero and so borrows first place, and health
eligibility is interleaved with sequence without naming which
healthy member actually stands first.

Benchmark rank and history are the fourth dialect, ordering by
result and recency. The wizard honestly promises stability first
and that unmeasured methods are not ranked, publishes rank only
for measured rows, and keeps the last ten finished runs newest
first (`app.js:1023`, `10220-10222`, `9911-9914`), but no rank
rule, tie rule, sample count, or window stands beside the rank,
the history's newest-first order and ten-run denominator are
comment-only and never named in the card, and a best method from
an old run reads with the same authority as a fresh one.

Canonical chips and code-only precedence are the fifth dialect,
ordering by comment. Layer chips honestly place all, then L2, L3,
and L4 when present, then the rest sorted; parameter sources are
taken in priority order with the first serving source winning; and
a topology port takes the better of its tunnel states by an
off, warn, err, ok rank (`app.js:13188-13197`; `meshtabs.js:1022`;
`topology.js:723-724`), but every rule lives in code or comment,
unknown layers fall after the canonical ones unnamed, and the
reader sees chips and port colour with no stated rule, source, or
evidence gap beside the subject.

## 3. The ordering contract

- **Ordering must earn its authority.** Ordering is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, items, ordering key, direction, tie rule,
  stability, default order, source, scope, filter, exclusions,
  position, denominator, derivation, freshness, evidence gap,
  residual risk, and change rules, and a manager verdict records
  why that variant, rather than a sort header alone, an
  alphabetical list alone, a priority number alone, a qualitative
  claim, an empty state, or direct labelling, carries the meaning.
  Presentation never creates a key, tie rule, or first-place claim,
  and never derives ordering from one header, number, rank, badge,
  or arrow glyph.

- **No silent upgrade or downgrade.** A sort control is never
  dressed as a governed account, priority is never dressed as shown
  sequence, rank is never dressed as merit beyond its comparison,
  alphabetical order in one language is never dressed as
  alphabetical in the other, a missing key is never dressed as
  zero or first place, a partial list is never dressed as the
  whole denominator, a legacy row is never dressed as freshly
  placed, a stale sequence is never dressed as current, and a
  filtered order is never dressed as the unfiltered order by
  adjacency. Presenting a capability as an observed sequence,
  silence as unordered, a loading read as ordered, a neighbour
  subject's order as this subject's order, and a copied sequence
  as current are forbidden.

- **One family, named variants.** Every ordering variant is
  declared as one of: ordered account (identity, subject, items,
  ordering key, direction, tie rule, stability, default order,
  source, scope, filter, exclusions, position, denominator,
  derivation, and sampled-at named); ordering account (identity,
  subject, key, direction, items so far, and completion rule
  named, never final by adjacency); unordered account (examined
  subject, items, and why no key governs them named); tied account
  (tied items, shared key, and tie rule named); partial account
  (covered and missing items, keys, or scope named); capability
  account (sort mechanism, key, direction, and unmeasured boundary
  named, never an observed sequence); historical account (identity,
  sampled-at, age, subject, derivation, and read-only boundary
  named); entry or empty state (which account would appear and why
  none does named); applied consequence (before-account identity,
  change applied, after-account identity, and rollback named, never
  the ordering account itself); or copied or exported account
  (language, redaction rule, identity, and completeness named).
  Each variant states subject, key, direction, tie rule, items or
  their absence, scope, filter, derivation, exclusions, position,
  denominator, freshness, and change beside the subject.

- **Unordered, ordering, ordered, tied, partial, failed, stale,
  unknown, loading, empty, blocked, legacy, and unsupported are
  distinct facts.** No account yet, an account in progress, a
  completed ordering account, items sharing one key, incomplete
  coverage, an account that failed, an old account, a question
  presently unanswerable, a read still in flight, no account
  loaded, an account prevented by a named blocker, a legacy row,
  and a subject with no ordering mechanism never share one dash,
  zero, badge, label, arrow, or sentence. A state that cannot be
  returned is named unreturned with its owner and next step, never
  rounded up to ordered or unordered.

- **Identity survives comparison.** One ordering account keeps one
  declared identity, subject, items, ordering key, direction, tie
  rule, stability, default order, source, scope, filter,
  exclusions, position, denominator, derivation, freshness,
  evidence gap, and change rule wherever it is compared. A sorted
  table beside an alphabetical catalog, a before-switch sequence
  beside an after-switch sequence, a capability claim beside an
  observed sequence, and a copied account beside the rendered
  account name whether they are one account continued, several
  accounts, or a remeasurement after new evidence, never a sequence
  whose key, direction, scope, or denominator silently changed.

- **Key, denominator, and exclusions carry the account.** Every
  ordering value names items, ordering key, direction, tie rule,
  stability, default order, source, scope, filter, position,
  denominator, derivation, and what was excluded: filtered-out
  items, items missing the key, tied items, unmeasured items,
  legacy rows, items outside the scope, and items beyond a stated
  cap such as a ten-run history. Position declares its denominator
  and whether it counts from the first shown item or the first
  item overall; collation locale and numeric handling are
  published beside the value, never only in a comparator. A rank
  without its denominator and window is a claim, and a priority
  number without its tie rule is not an account.

- **Absence is stated, never implied.** An unreported identity,
  subject, item, ordering key, direction, tie rule, stability,
  default order, source, scope, filter, exclusion, position,
  denominator, derivation, freshness, evidence gap, or change is
  named in words and never a bare dash, supplied zero, hidden
  denominator, absent row, swallowed read, or label that quietly
  absorbed the gap. Items expected but missing the key, keys
  expected but unsupported, and history expected but none recorded
  are part of the account, and the retry or remeasurement path is
  named without leaving a stale sequence dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, key, direction, state, tie rule,
  items, scope, filter, derivation, position, denominator,
  freshness, and actions reachable, and dashboard, agent, topology,
  tunnel, core, and benchmark surfaces do not each invent an
  ordering dialect. A surface with subject, key, direction, tie
  rule, denominator, and scope in words is never replaced by a
  sort header alone on one surface, a priority number alone on a
  second, and absence on a third without a verdict recording why.

- **Change is a new account.** A remeasurement, subject change, key
  change, direction change, tie-rule change, stability change,
  default change, source change, scope or filter change, item
  added or removed, derivation change, exclusion change, rename
  that moves an item, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves,
  what it withdraws, and how rollback or re-verification works. A
  manual sort control, where one exists, is named as manual, names
  its subject, key, direction, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  switch, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Ordering state, subject, key,
  direction, tie rule, denominator, scope, filter, derivation,
  exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system;
  no parallel synonym, English-only label, or new hardcoded
  sentence carries ordering meaning in one language only, and
  ordering, sort, rank, priority, sequence, and newest-first
  wording is reconciled through that one system. Technical values,
  method and engine names, addresses, units, and timestamps inside
  FA sentences are isolated with `<bdi>` so order survives RTL
  rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  ordering-bearing subject names its subject, items, ordering key,
  direction, tie rule, state, source, scope, filter, derivation,
  position, denominator, and freshness in words and never by
  colour, glyph, numeral, label, arrow, or bold weight alone, and
  any action inside or beside an ordering-bearing surface is a
  real control keeping the 32px fine-pointer and 44px touch
  floors. No ordering option, subject, key, direction, derivation
  explanation, retry path, or rollback path is reachable only by
  hover or `title`.

- **Size and survival are declared.** An ordering-bearing subject
  wraps with its surface without clipping subject, items, ordering
  key, direction, tie rule, stability, default order, source,
  scope, filter, exclusions, position, denominator, derivation,
  freshness, evidence gap, change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant
  with a keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, identity and state survive
  in system colours and words; under reduced-motion, an
  ordering-bearing word still updates in words without moving
  content or implying resolution that is not published.

## 4. Proposal gate

Every ordering change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a sort header
alone, an alphabetical list alone, a priority number alone, a
qualitative claim, an empty state, or direct labelling cannot
carry the meaning as well; the ordering identity, subject, items,
ordering key, direction, tie rule, stability, default order,
source, scope, filter, exclusions, position, denominator,
derivation, freshness, evidence gap, residual risk, change, and
ordering semantics as published by Backend, including what happens
on partial coverage, failed measurement, tied items, unsupported
key, stale evidence, open-ended exposure, switch, rollback, and
re-verification and when the state takes effect; the variant and
its presentation pattern and unordered/ordering/ordered/tied/
partial/failed/stale/unknown/loading/empty/blocked/legacy/
unsupported rule; the surfaces and sections affected; the ordering
and call-site count counted on merged `dev` before the change,
script-injected markup included; wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not accepted.
Repurposing ordering to fake a declared account, hide an
unmeasured key, overwrite an account silently, spend a
confirmation window silently, declare resolution without its
evidence path, or carry state is forbidden. No data, state, rule,
or effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Ordering proof, every change

Proof is per surface, never per ordering state in isolation, in
FA and EN, light and dark.

- Every ordering state actually takes effect with its declared
  variant and semantics: the declared subject, items, ordering key,
  direction, tie rule, stability, default order, source, scope,
  filter, exclusions, position, denominator, derivation, and
  freshness are present at that call site, verified in the
  rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, key,
  direction, unordered, ordering, ordered, tied, partial, failed,
  stale, unknown, loading, empty, blocked, legacy, unsupported, and
  current read in words, and empty, loading, and failed states are
  named, never an exact numeral, a bare dash, a bare question
  mark, a supplied zero, a hidden denominator, or a silently
  swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  history value, a history value beside a fresh account, every
  item keyed, exactly one item missing its key, exactly one
  direction unmeasured, zero items, exactly one item, two items
  tied on the key, a tie broken by the declared rule, an item
  renamed across its neighbour, a value at its collation bound,
  one item beyond a stated cap, a partial scope beside a complete
  scope, a failed measurement beside a completed account, a stale
  account beside the previous account, priority beside shown
  sequence, rank beside ordering, alphabetical FA beside
  alphabetical EN, a capability claim beside an observed sequence,
  an unsupported key beside a supported key, a copied account
  beside the rendered account, items expected but none keyed, a
  subject added while ordering measures, monitoring off beside a
  measured subject, a manual sort beside automatic ordering, a
  browser fallback beside a server value, an alert already open
  for a measured subject, and across a remeasurement render the
  declared state, verdict, and label, an ordering claim follows
  exactly the declared rule, a partial account names every missing
  item or key, confirmation expiry rolls back in words, a failed
  read names which part of the account still stands, and one
  ordering account keeps one ordering record wherever it is
  compared.

- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no before/after,
  inside/outside, Iran/foreign, download/upload, source/destination,
  or giver/receiver pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no subject, item, ordering
  key, direction, tie rule, stability, default order, source,
  scope, filter, exclusion, position, denominator, derivation,
  freshness, evidence gap, change, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions keep
  the 32/44 floors.

- Subject identity and state read from words beside the ordering
  state; removing colour, badge, numeral, label, arrow, and bold
  styling loses no information.

- Focus preserves update and re-render; ordering controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and an ordering change
  never strands focus or removes its result.

- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, ordering-bearing
  updates still read in words without moving content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never ordering acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the ordering call
   sites counted on merged `dev`, script literals and injected
   markup included.

2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.

3. **Implement** — Frontend #1 changes the shared ordering
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; ordering
   never silently shrinks, and a removed dialect needs scripted
   proof of no remaining references on the merged tree, including
   dynamically built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same ordering accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state text.
  No parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only
  after proof of no remaining references, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Ordering state and empty text follow the same rule; no ordering
  or state word is baked into markup in one language only, and
  existing ordering, sort, rank, priority, sequence, and
  newest-first wording is reconciled through that one system,
  never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Ordering for a subject inside that drawer
  follows this process, and closing the drawer returns focus to
  the invoking action. This is a decision, not an implementation
  claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No ordering change
  waives either gate; a destructive action beside an
  ordering-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.

- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no ordering label calls an account
  fresh, stale, online, or offline from an invented comparison, no
  bulk-selection ordering pattern is introduced under D1, and no
  agent sorting is introduced under D4: the fixed agent order is
  itself an ordering account to be named, not a gap to fill with a
  sort control. `aria-keyshortcuts` is not invented for a manual
  ordering control; any shortcut follows its own governed process.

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
ordering score. An ordering change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, items, ordering key, direction, tie rule, stability,
default order, source, scope, filter, exclusions, position,
denominator, derivation, freshness, evidence gap, residual risk,
change, and identity in words, C4 ordering state, consequence, and
named states stated, C5 direction and values honest in FA/RTL and
EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and direction and
identity, ordering state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries sortable-table, alphabetical-catalog, failover-priority,
benchmark-rank and newest-first-history, and canonical-chip
dialects with no declared identity, subject, items, ordering key,
direction, tie rule, stability, default order, source, scope,
filter, exclusions, position, denominator, derivation, freshness,
evidence gap, or residual risk, a priority number shared with a
shown sequence, a rank carried without its rule or denominator,
alphabetical order with a different key and locale per list, and
canonical precedence carried only by comment, with unordered,
ordering, ordered, tied, partial, failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported collapsed into labels,
numerals, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ORD1 | Manager verdict adopting this ordering process | Manager, UI/UX |
| ORD2 | One ordering family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ORD3 | Identity, subject, items, ordering key, direction, tie rule, stability, default order, source, scope, filter, exclusions, position, denominator, derivation, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| ORD4 | Subject identity and ordering in words beside the ordering-bearing form, never a bare sort header, priority number, or shared label | Frontend #1, QA |
| ORD5 | Unordered, ordering, ordered, tied, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported ordering states named | Frontend #2, Backend |
| ORD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ORD7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| ORD8 | Ordering labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ORD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ORD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next ordering, duplicate, retransmission,
goodput, benchmark, diagnostics, ping, packet-loss, latency,
jitter, speed, rate, throughput, traffic, usage, billable, wire,
payload, overhead, coefficient, ratio, numerator, denominator,
coverage, gap, sampling, evaluation, trigger, arming, disarming,
firing, threshold, spike, alert, watchdog, schedule, failover,
fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject,
items, ordering key, direction, tie rule, stability, default
order, source, scope, filter, exclusions, position, denominator,
derivation, freshness, evidence gap, and change apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
