# Coefficient process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (coefficient presentation, naming,
variants, identity/subject/value/base-quantity/applied-scope/
authority/source/effective-window/rounding/bounds/freshness/
evidence-gap/residual/refusal presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs the coefficient itself: one
published, governed factor for a named subject — for example a
datacenter price coefficient stored at creation, a suggested
coefficient derived per engine, or a price-coefficient hint shown
beside a billing row. It carries a published identity, subject,
value, the base quantity it would multiply, the scope it applies
to, whether it is applied, merely suggested, or only a hint, its
authority and source, its effective window, unit, rounding,
bounds, the zero, one, below-one, above-one, missing, and
not-applied cases, freshness, evidence gaps, the clock and
source, residual risk, and how the coefficient changes, expires,
or is superseded. It is distinct from a ratio, a computed
relationship observed between two values rather than a factor
applied to one; from a percent, fraction, share, or rate
rendering, a presentation form rather than the governed factor
behind it; from a weight, a configured distribution input rather
than a multiplier on a base quantity; from a total or count, a
sum or number with no factor stated; from an average, a value
over samples rather than a factor; from quota, limit, and
capacity, bounds a coefficient may be judged against; from a
sample or sampling, one taken value or the regime that takes
values; from evaluation, an assessment rather than the factor
assessed; from healthy, unknown, stale, empty, loading, and
failed, states a coefficient must never imitate; from eligibility
and scope, who may enter or where a boundary lies rather than
what factor was set by whom; and from a dash, zero, blank, bold
number, quiet summary, or absent value, renderings that state no
coefficient. Coefficient presentation governs the factor itself:
identity, subject, value, base quantity, applied scope,
authority, source, effective window, rounding, bounds, freshness,
evidence gaps, residual risk, and change. A suggested coefficient
was not automatically an applied one, a hint was not a stored
value, a default of one was not a declared neutral factor, a
computed overhead ratio was not a coefficient, a dash was not a
missing coefficient stated in words, evidence for one subject was
not a coefficient for its neighbours, and silence, delay,
repeated attempts, or an unverified override never prove a
coefficient is declared, applied, suggested, hinted, neutral,
missing, expired, or superseded by themselves; that judgement is
published, never assumed, and a coefficient is never dressed as
healthy alone, unknown alone, zero alone, one alone, a
prediction, recovery, or a cure. It changes no surface,
implements nothing, declares no coefficient, and claims no
sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation
shell](navigation-shell-standard.md), [keyboard and focus
audit](keyboard-focus-audit.md), [component
inventory](component-inventory.md), [modal and
dialog](modal-dialog-standard.md), [open design
decisions](open-design-decisions.md), and [state copy
FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Coefficient presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared coefficient treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Coefficient identity, subject, value, base quantity, applied scope, authority, source, effective window, unit, rounding, bounds, freshness, evidence gaps, residual risk, change, and coefficient semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a coefficient on its own say-so, and no owner
treats another owner's silence as proof a coefficient is applied,
neutral, missing, or merely suggested. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes the
identity, subject, value, base quantity, applied scope, authority,
source, effective window, unit, rounding, bounds, freshness,
evidence gaps, residual, and change rules; UI/UX states how
declared, applied, suggested, hinted, neutral, below-one,
above-one, missing, not-applied, unknown, loading, failed, empty,
and stale coefficients are presented, named, and reached.
Neither may invent the other's half: coefficient presentation
never states a value, base quantity, scope, authority, or
rounding rule Backend did not publish, and no surface presents a
suggested value, a hint, a default, or an overhead ratio as a
governed coefficient account in a way another surface
contradicts. A secret beside a coefficient-bearing surface is
never coefficient text, and no credential, token, private key,
or webhook secret is ever rendered to prove a coefficient was
set or applied.

## 2. Coefficient on merged `dev` today

No coefficient component ships, and whether a number is a stored
factor, a suggestion, a hint, a default, or a computed ratio is
rebuilt surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on
merged `dev`, `coefficient` appears 20 times, `coeff` 38,
`suggested` 23, `ratio` 7 times as a standalone word,
`multiplier` zero, `price` 10, `billing` 40, `overhead` 63, and
`forced-colors` and `aria-keyshortcuts` appear zero times. The
near words that do appear mean something else: a suggestion is a
proposal, a hint is guidance, a ratio is an observed
relationship, and a default is a fallback, never a published
factor with its base quantity, applied scope, authority, source,
effective window, rounding, and bounds. Whether a quiet number
means a factor was stored and applied, only suggested from
overhead evidence, hinted beside a billing row, silently
defaulted to one, or never set at all is carried by adjacency
and a local heading, and no surface names identity, subject,
value, base quantity, applied scope, authority, source,
effective window, rounding, bounds, freshness, evidence gaps,
residual risk, and change together beside the subject.

The datacenter wizard input is the first dialect, a stored price
coefficient entered in full and its meaning left to a tooltip.
The wizard honestly labels the field price coefficient in FA and
EN (`wizard.js:26`, `48`), honestly bounds it with a step and a
minimum (`wizard.js:116`), and honestly posts it as
`price_coefficient` for the named datacenter and lists it back
(`wizard.js:123-128`). Yet the field's only label is its `title`,
an empty or unparseable entry silently becomes exactly one
(`wizard.js:121`), and no surface names what base quantity the
factor multiplies, from when it is effective, who may change it,
or whether one means neutral-by-decision or merely untouched, so
a governed stored factor and an accidental default read alike.

The per-engine coefficient view is the second dialect, a
suggested factor stated in full and its derivation left behind
it. The mesh view honestly fetches suggestions per datacenter
beside engine overhead (`mesh.js:1616-1617`), honestly renders
overhead RX and TX beside a bold suggested coefficient to three
decimals (`mesh.js:1623-1629`), and honestly dashes a missing
overhead ratio. Yet the suggestion itself is never dashed,
sourced, or windowed, no surface names which traffic, window,
or quality produced it, whether accepting it stores or applies
anything, or why it is bold while the evidence beside it is not,
so a proposal reads as the account and its basis is hover-free
but also word-free.

The billing tables are the third dialect, hint and suggestion
stated in adjacent columns and their difference left to a
heading. Both billing views honestly render overhead ratio,
price-coefficient hint, and suggested coefficient per datacenter
to three decimals with a dash for a missing value and a quality
pill beside them (`mesh.js:1745-1747`; `meshtabs.js:3841-3843`,
`3878-3879`), and honestly limit hint and suggestion to the
datacenter row while server and tunnel rows carry overhead only.
Yet no surface names what either number would multiply, whether
the hint is stored, observed, or configured, whether the
suggestion supersedes it, or what a dash means for each column,
so two different kinds of factor read as one kind of number and
the absent case is one dash for several absences.

The explicit non-application notes are the fourth dialect, the
absence of a coefficient declared in full and its neighbours left
implied. The tunnel detail honestly separates a computed
wire-to-payload ratio today from a coefficient applied to bytes
in FA and EN (`meshtabs.js:89`), and both billing notes honestly
state that every number is a real byte and no coefficient is
ever applied (`mesh.js:141`; `meshtabs.js:325`, `3781`). Yet the
same billing surface still prints a hint and a suggestion beside
those real bytes with no words saying whether either could ever
be applied elsewhere, by whom, or from when, so the one place
non-application is declared sits beside the two numbers most
likely to be mistaken for applied factors.

## 3. The coefficient contract

- **A coefficient must earn its authority.** A coefficient is
  presented as effective only at a strength that names a real,
  Backend-published identity, subject, value, base quantity,
  applied scope, authority, source, effective window, unit,
  rounding, bounds, freshness, evidence gaps, residual risk, and
  change rules, and a manager verdict records why that variant,
  rather than a suggestion alone, a hint alone, a default alone,
  an overhead ratio, an empty state, or direct labelling, carries
  the meaning. Coefficient presentation never creates a value,
  base quantity, scope, authority, window, or rounding rule
  Backend did not publish, never declares a coefficient from one
  number, heading, label, silence, delay, or repeated attempts,
  never extends one coefficient account to a neighbouring
  datacenter, engine, tunnel, session, cache entry, or record,
  never substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or refresh
  alone. Presenting a suggestion as applied, a hint as stored, a
  silent default of one as neutral-by-decision, an overhead ratio
  as a coefficient, silence as coefficient acknowledgement, a
  loading account as already set, no record as one or as missing,
  a counted neighbour as this subject factored, and a subject
  outside the applied scope as healthy are forbidden.
- **One family, named variants, declared semantics.** A
  coefficient is exactly one of: stored coefficient (a factor
  recorded for a named subject, base quantity, and scope, with
  authority and effective window named); applied coefficient (a
  stored factor actually multiplying a named base quantity for a
  named subject and window, effect named); suggested coefficient
  (a derived proposal for a named subject, source evidence and
  window named, never applied until a named act stores it);
  hint coefficient (guidance beside a named subject, provenance
  named, never stored or applied by its presence); neutral
  coefficient (exactly one by declared decision, never a silent
  fallback); or no coefficient, declared as such (not applicable,
  or no factor exists or is applied, in words). Each variant
  states its subject, value, base quantity, applied scope,
  authority, source, effective window, rounding, and bounds in
  the same declaration and is never a second badge, dash, or bold
  number in coefficient clothing.
- **Declared, applied, suggested, hinted, neutral, below-one,
  above-one, missing, not-applied, unknown, loading, failed,
  empty, and stale are thirteen facts.** A named factor account,
  a factor actually multiplying its base, a derived proposal, a
  guidance value, exactly one by decision, a value under one, a
  value over one, no value recorded, a value recorded but not
  multiplying anything, a question presently unanswerable, a read
  still in flight, a read that ended in error, a successful read
  that found nothing, and an old answer of known age are each
  named in words and never collapsed into one dash, one, bold
  number, pill, dot, toast, or absence. Collecting, insufficient,
  paused, stopped, enrolment-pending, expired, superseded,
  queued, waiting, remaining, recurred, shared, unreported, and
  unread are distinct further facts, a coefficient is never
  dressed as safe or as healthy without the published record,
  and a coefficient never masks degraded, down, cut, expired,
  revoked, or not-serving — those facts are named beside it,
  including an alert that was already open for a factored
  subject.
- **One coefficient, one coefficient record.** The same
  coefficient keeps one declared subject, value, base quantity,
  applied scope, authority, source, effective window, rounding,
  and bounds on card, table, chart, list, tooltip, and copied
  report, or the difference is a declared variant with its rule
  named in words where the values are compared. A suggestion
  beside the stored value it would replace never named, a hint
  beside its subject, a dash beside its subject, and a subject
  factored on one surface and excluded on another are forbidden
  without that declaration; `title` alone is never the
  coefficient account. A repeated coefficient states whether it
  is one factor continued, several factors, or a re-derivation
  after new evidence, never a number whose rule is unstated.
- **A coefficient is a Backend fact, and says so.** A subject,
  value, base quantity, applied scope, authority, source,
  effective window, rounding, and bounds run on the exact
  Backend-published clock, records, and rules, never on a browser
  timer, a toast arrival time, a string comparison of loaded
  reports, a source enum the browser maps to a friendlier word,
  or an unaccepted offer, and the surface names that basis — and
  what backing up, restoring, rolling back, reconnecting,
  starting, cancelling, purging, or deleting the subject does to
  the coefficient record — in words where a coefficient label
  could appear to contradict the evidence. Values, base
  quantities, scopes, authorities, windows, rounding, and bounds
  are Backend facts and are never decided by a browser default,
  a list length, a chart rescale, or a refresh habit. A browser
  fallback value is named as a browser fallback, with its storage
  and restart behaviour, and is never dressed as a subject
  coefficient.
- **Coefficient, loading, and failed are three states.** An
  unreported subject, value, base quantity, applied scope,
  authority, source, effective window, rounding, bounds, or
  evidence gap is named in words and never a bare dash, a hidden
  hint, an empty plan, a value the browser supplies, or a
  silently swallowed fetch; a failed coefficient read names the
  failure, which part of the account still stands, and the
  retry, and never leaves a stale number dressed as current.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — datacenter surface with subject, stored value,
  and authority reachable, engine surface with subject, source
  evidence, and suggestion-versus-stored declared apart, billing
  surface with subject, hint, suggestion, and not-applied
  declared apart, tunnel surface with subject and
  ratio-versus-coefficient declared, or record surface with
  subject, missing set, and unreachable reachable — with its
  keyboard model stated once; the same coefficient never has a
  current record on one surface, merely stale on another, and
  absent on a third without a verdict recording why. Acting on a
  coefficient state states whether it stores, applies, accepts a
  suggestion, widens, narrows, resets, or deletes, what evidence
  it re-reads, and what stop and rollback do to the account,
  before the operator commits; a destructive removal confirms
  with focus on Cancel and names the account it withdraws. A
  manual entry control, where one exists, is named as manual and
  its value is never dressed as automatically derived.
- **A coefficient is a promise kept in words.** A subject, value,
  base quantity, applied scope, authority, source, effective
  window, rounding, bounds, or change rule is never changed
  without the old and new rules both named in words before the
  change, and a past billing row keeps the factor state it was
  measured under; a partial rule names which subjects moved and
  which did not, an empty or invalid coefficient field is unset
  in words, never parsed as one, neutral, missing, accepted, or
  a default, and an open, failed, expired, or closed coefficient
  account is a named state, never a silent absence. A declared
  coefficient state is part of the value: card, table, chart,
  list, and copied report carry one coefficient under one
  declared coefficient record, and coefficient presentation never
  turns a suggestion into an evaluation or a pending confirmation
  into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, value, base quantity, applied
  scope, authority, source, effective window, rounding, bounds,
  and state; a datacenter coefficient names its subject, stored
  value, and authority, an engine coefficient its subject and
  source evidence apart, a billing coefficient its subject and
  hint-versus-suggestion-versus-not-applied apart, a tunnel
  coefficient its subject and ratio apart, a credential
  coefficient its subject and former scope apart, a panel
  coefficient its browser fallback apart, a record coefficient
  its subject and missing set, and a secret beside a
  coefficient-bearing surface is never coefficient text. A
  coefficient account is never auto-corrected by a decision;
  forcing a coefficient declaration, storage, application, reset,
  or removal is a separate, confirmed operator action on the
  exact subject and account.
- **Type and colour come from tokens only.** Coefficient text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal sizes
  and literal state colours are closed. Declared, applied,
  suggested, hinted, neutral, below-one, above-one, missing,
  not-applied, unknown, loading, failed, empty, stale, warning,
  and critical states are never carried by accent colour, badge,
  dot, ring, glyph, bold weight, or disabled styling alone; the
  state reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical coefficient values stay one token isolated in
  `<bdi>` under Q4, subject and quantity words stay with them,
  and no mirroring reverses value and base quantity, suggested
  and stored, before and after, start and end, Iran and foreign,
  inside and outside the tunnel, or download and upload. Fixed
  agent order under D4 is never re-sorted by a coefficient state.
- **A coefficient keeps its identity and actions.** Each
  coefficient-bearing subject or chart names its subject in
  words, its value, base quantity, applied scope, authority,
  source, effective window, rounding, and bounds are stated
  beside it and never by colour, glyph, or bold weight alone, and
  any action inside or beside a coefficient-bearing surface is a
  real control keeping the 32px fine-pointer and 44px touch
  floors. No coefficient option, subject, quantity, or rollback
  path is reachable only by hover or `title`.
- **Size and survival are declared.** A coefficient-bearing
  subject wraps with its surface without clipping subject,
  value, base quantity, applied scope, authority, source,
  effective window, rounding, bounds, freshness, change, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating coefficient
  surface is a named variant with a keyboard-reachable path to
  the full declaration, never an omitted row alone. In
  forced-colors, coefficient identity and state survive in
  system colours and words; under reduced-motion, a
  coefficient-bearing word still updates in words without moving
  content or implying an account that has not been accepted.

## 4. Proposal gate

Every coefficient change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a suggestion
alone, a hint alone, a default alone, an overhead ratio, an
empty state, or direct labelling cannot carry the meaning as
well; the coefficient identity, subject, value, base quantity,
applied scope, authority, source, effective window, unit,
rounding, bounds, freshness, evidence gaps, residual risk,
change, and coefficient semantics as published by Backend,
including what happens on loss, pending, partial rule, refusal,
open-ended exposure, rollback, and re-verification and when the
coefficient state takes effect; the variant and its presentation
pattern and declared/applied/suggested/hinted/neutral/below-one/
above-one/missing/not-applied/unknown/loading/failed/empty/stale
rule; the surfaces and sections affected; the coefficient and
call-site count counted on merged `dev` before the change,
script-injected markup included; coefficient wording in FA and
EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the
single denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing a coefficient to fake a
declared account, hide an uncounted subject or base quantity,
overwrite an account silently, spend a confirmation window
silently, declare a value without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is invented
here; an unreturned coefficient account stays unbuilt. A proposal
without a manager verdict changes nothing and receives no credit;
a pending pull request never moves a tally.

## 5. Coefficient proof, every change

Proof is per surface, never per coefficient state in isolation,
in FA and EN, light and dark.

- Every coefficient state actually takes effect with its declared
  variant and semantics: the declared subject, value, base
  quantity, applied scope, authority, source, effective window,
  rounding, and bounds are present at that call site, verified
  in the rendered layout, not assumed from the control name.
- The coefficient state is announced with its subject and state;
  subject, value, base quantity, declared, applied, suggested,
  hinted, neutral, below-one, above-one, missing, not-applied,
  unknown, loading, failed, empty, stale, and current read in
  words, and empty, loading, and failed states are named, never
  an exact value, a bare dash, a bare question mark, a supplied
  one, a supplied zero, a hidden hint, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: a coefficient of
  exactly one by decision, no coefficient at all, an empty or
  unparseable entry, a value at the declared minimum, a value
  below one, a value above one, one subject factored, one
  subject excluded, a suggestion beside a stored value, a hint
  beside a not-applied note, evidence expected but none taken, a
  subject added while the checker runs, monitoring off beside a
  factored subject, a manual entry beside automatic derivation,
  a browser fallback beside a server value, an alert already
  open for a factored subject, and across a re-derivation render
  the declared state, verdict, and label, a coefficient claim
  follows exactly the declared rule, a partial rule names every
  subject's state, confirmation expiry rolls back in words, a
  failed read names which part of the account still stands, and
  one coefficient keeps one coefficient record wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no value/base-quantity,
  suggested/stored, start/end, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, value, base
  quantity, applied scope, authority, source, effective window,
  rounding, bounds, freshness, change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  coefficient state; removing colour, badge, and bold styling
  loses no information.
- Focus preserves update and re-render; coefficient controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and a coefficient change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  coefficient-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never coefficient acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the coefficient
   call sites counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared coefficient
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; the
   coefficient never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same coefficients; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state text.
  No parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29
  dead keys only after proof of no consumption, with tests.
  Frontend #1 and Frontend #2 execute in their own sections;
  UI/UX owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Coefficient state and empty text follow the
  same rule; no coefficient or state word is baked into markup in
  one language only, and the existing FA rendering of coefficient,
  suggestion, hint, overhead, and billing wording is reconciled
  through that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection
  only in its own sections. A coefficient for a subject inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No coefficient
  change waives either gate; a destructive action beside a
  coefficient-bearing surface still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no coefficient label calls a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection coefficient pattern is
  introduced under D1. `aria-keyshortcuts` is not invented for a
  manual entry control; any shortcut follows its own governed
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

Unlike denominators are never added, averaged, or turned into
one coefficient score. A coefficient change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, value, base quantity, applied scope, authority, source,
effective window, rounding, bounds, freshness, evidence gaps,
residual risk, change, and identity in words, C4 coefficient
state, consequence, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and quantities and
identity, coefficient state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries wizard-input, per-engine-suggestion, billing-hint,
billing-suggestion, and not-applied-note dialects with no
declared identity, subject, value, base quantity, applied scope,
authority, source, effective window, rounding, bounds,
freshness, evidence gaps, or residual risk, a stored price
coefficient whose only field label is a tooltip and whose empty
entry silently becomes one, a bold suggested coefficient with no
source, window, or acceptance path beside dashed overhead
evidence, hint and suggestion columns whose provenance and
precedence are heading-only, and a not-applied declaration
beside the two numbers most likely to be mistaken for applied
factors, with declared, applied, suggested, hinted, neutral,
missing, not-applied, unknown, loading, and failed collapsed
into numbers, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CFN1 | Manager verdict adopting this coefficient process | Manager, UI/UX |
| CFN2 | One coefficient family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CFN3 | Identity, subject, value, base quantity, applied scope, authority, source, effective window, rounding, bounds, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| CFN4 | Subject identity, value, and base quantity in words beside the coefficient-bearing form, never a bare number, suggestion, or hint | Frontend #1, QA |
| CFN5 | Declared, applied, suggested, hinted, neutral, missing, not-applied, unknown, loading, and failed coefficient states named | Frontend #2, Backend |
| CFN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CFN7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| CFN8 | Coefficient labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CFN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CFN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger,
arming, disarming, firing, threshold, spike, alert, watchdog,
schedule, failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, value, base quantity, applied scope, authority,
source, effective window, rounding, bounds, freshness, evidence
gaps, and change apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
