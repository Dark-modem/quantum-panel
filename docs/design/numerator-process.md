# Numerator process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (numerator presentation, naming,
variants, identity/subject/numerator/denominator/inclusion-and-
exclusion/window/unit/rounding/capping/zero-and-above-whole/
freshness/evidence-gap/residual/refusal presentation, keyboard
and touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`, `cores`,
and `benchmark`. This document governs the numerator itself:
one published, governed part counted inside a named denominator,
fraction, percent, share, rate, score, or count, for a named
subject and window — for example online agents inside all
agents, up tunnels inside all tunnels, lost or up samples inside
the samples actually taken, used volume inside a quota, live
speed inside a rate limit, one tunnel's weight or traffic inside
a topology total, an engine installed on some agents inside all
agents, missing methods inside the full method set, or a preset
meter score inside its scale. It carries a published identity,
subject, numerator, denominator, inclusion and exclusion rules,
window, unit, rounding, capping or clamping, the zero-numerator
and numerator-above-the-whole cases, freshness, evidence gaps,
the clock and source, residual risk, and how the numerator
changes, expires, or is superseded. It is distinct from a
denominator, the whole the part is judged against rather than
the part itself; from coverage, which subjects are inside a set
rather than which of them were counted into the part; from a
percent, fraction, share, ratio, or rate, a derived value rather
than the part behind it; from a total, a sum that may or may not
be the governed part; from a count, a number with no whole or
membership stated; from an average, a value over samples rather
than the lost or up samples behind it; from quota, limit, and
capacity, bounds a numerator may be judged against rather than
the numerator account itself; from a sample, one taken value
rather than how many taken values fell in the part; from
sampling, the regime that takes values rather than the part its
percents count; from evaluation, an assessment rather than the
part assessed; from healthy, unknown, stale, empty, loading,
and failed, states a numerator must never imitate; from
eligibility and scope, who may enter or where a boundary lies
rather than who was actually counted inside it; and from a dash,
zero, blank, full meter, quiet summary, or absent percent,
renderings that state no numerator. Numerator presentation
governs the part itself: identity, subject, numerator,
denominator, inclusion and exclusion, window, unit, rounding,
capping, zero and above-whole, freshness, evidence gaps,
residual risk, and change. A percent was not its numerator, a
fraction's left-hand number was not automatically the governed
part, a capped meter was not exactly full, a missing count was
not the set it is missing from, a tooltip share was not a
published part, evidence for one subject was not a numerator for
its neighbours, and silence, delay, repeated attempts, or an
unverified override never prove a numerator is declared, zero,
complete, partial, excluded, expired, or superseded by
themselves; that judgement is published, never assumed, and a
numerator is never dressed as healthy alone, unknown alone,
zero alone, a hundred percent alone, a prediction, recovery, or
a cure. It changes no surface, implements nothing, declares no
numerator, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence counts.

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
| Numerator presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared numerator treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Numerator identity, subject, numerator, denominator, inclusion and exclusion, window, unit, rounding, capping, zero and above-whole, freshness, evidence gaps, residual risk, change, and numerator semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a numerator on its own say-so, and no owner
treats another owner's silence as proof a part is complete,
zero, or above its whole. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity, subject,
numerator, denominator, inclusion and exclusion, window, unit,
rounding, capping, zero and above-whole, freshness, evidence gaps,
residual, and change rules; UI/UX states how declared, zero,
complete, partial, excluded, capped, unknown, loading, failed,
empty, and stale numerators are presented, named, and reached.
Neither may invent the other's half: numerator presentation
never states a part, count, exclusion, window, or rounding rule
Backend did not publish, and no surface presents a percent, a
fraction, a capped meter, a missing count, or a share tooltip as
a governed numerator account in a way another surface
contradicts. A secret beside a numerator-bearing surface is
never numerator text, and no credential, token, private key,
or webhook secret is ever rendered to prove a part was counted.

## 2. Numerator on merged `dev` today

No numerator component ships, and what part a percent,
fraction, share, meter, or count actually counts is rebuilt
surface by surface from competing dialects. Across the twenty-one
panel script, markup, and style files checked on merged `dev`,
`numerator` and `denominator` appear zero times, `ratio` 7,
`percent` 6, `percentage` 7, the `%` sign 1273, `total` 84,
`count` 94, `average` 1, `avg` 18, `coverage` 1, `covered` 1,
`uncovered` 0, `missing` 66, `samples` 15, `quota` 9, `share`
64, `out of` 14, and `forced-colors` and `aria-keyshortcuts`
appear zero times. The near words that do appear mean something
else: a percent is a derived value, a total is a sum, a share is
a derived part, and a missing count is an absence, never a
published part with its inclusion and exclusion rules, window,
unit, rounding, capping, and zero case. Whether a quiet percent
means every subject was counted into the part and well, some
subjects were never counted, samples were never taken, a meter
was capped at a hundred, or no numerator exists at all is
carried by adjacency
and a local caption, and no surface names identity, subject,
numerator, denominator, inclusion and exclusion, window, unit,
rounding, capping, zero and above-whole, freshness, evidence gaps,
residual risk, and change together beside the subject.

The dashboard donut fraction is the first dialect, part and whole
stated in full and the part's membership left implied. The card
honestly renders online agents as a count over a total with
online and offline pills (`app.js:12441-12447`), and honestly
renders up tunnels over the tunnel total with the down count
derived as total minus up (`app.js:12448-12452`). Yet no surface
names which agents or tunnels are inside the online or up part,
which are excluded, unread, disabled, or added while the poll
runs, or whether a subject missing from the part is down rather
than unknown, so one fraction reads as the whole account and an
uncounted subject hides outside the part.

The sample percent is the second dialect, a percent stated in
full and the lost or up samples behind it left to a gate or a
caption. The
fleet card honestly shows loss and uptime percents only when
samples exist, beside an average latency (`app.js:9170-9172`),
the advisor honestly pairs an up percent with its sample count
(`app.js:5466`), and the link history honestly pairs an up
percent with its sample count and a red-equals-down note
(`app.js:5509`). Yet the fleet percent never names how many
samples it divides by, how many were expected in the window, or
which lost or up samples form the part, so two percents over
different parts read as one measure and a thin numerator reads
as a firm one.

The quota and rate meter is the third dialect, used-over-limit
stated in full and capping and the no-limit case left to styling.
The limit row honestly renders used volume over quota with a
meter, a ninety-percent warning, a reset rule, and a counted-since
date (`app.js:8689-8705`), and honestly renders live speed
against a rate limit on the same row. Yet the percent is capped
at a hundred, so a numerator over quota and one exactly at quota
read alike, the ninety-percent label is a threshold rather than
the exact used part, and no quota is a zero denominator dressed
as an infinite meter, so the part, its cap, and its absence are
three facts carried by one bar.

The topology share is the fourth dialect, a share percent stated
in full and its part left to a tooltip. The tunnel table
honestly separates weight, the configured knob, from resolved
weight share (`meshtabs.js:84-88`, `1628-1629`, `1727`), and
honestly separates wire-traffic share from weight
(`meshtabs.js:88`, `1656`, `1772`). Yet this tunnel's own
resolved weight and wire traffic that those percents count live
only in `title` text, a down or disabled tunnel's absent share
is the same dash as an unreported one, and no surface names the
numerator value, its window, or which traffic was excluded, so
the part is hover-only and the dash carries several absences.

The missing count, installed fraction, and preset meter are the
fifth dialect, three parts each delivered in full and none
declared. The checker honestly renders a dash when the missing
list is not an array, zero when it is empty, and a counted
disclosure naming each missing method (`app.js:14305-14309`),
the core card honestly labels installed-on-n-of-m-agents for
assistive technology (`app.js:12941-12944`, `12982`), and the
preset meter honestly scores speed, stealth, and stability out
of five (`app.js:6881-6888`). Yet no surface names the full
method set the missing count is missing from, whether the agent
total includes unread or ineligible agents, or what one meter
point is measured against, so a count, a fraction, and a score
each imply a part none of them states.

## 3. The numerator contract

- **A numerator must earn its authority.** A numerator is
  presented as effective only at a strength that names a real,
  Backend-published identity, subject, numerator, denominator,
  inclusion and exclusion, window, unit, rounding, capping, zero
  and complete, freshness, evidence gaps, residual risk, and
  change rules, and a manager verdict records why that variant,
  rather than a percent alone, a fraction alone, a capped meter,
  a missing count, a share tooltip, an empty state, or direct
  labelling, carries the meaning. Numerator presentation never
  creates a part, count, exclusion, window, or rounding rule
  Backend did not publish, never declares a numerator from one
  percent, total, label, silence, delay, or repeated attempts,
  never extends one numerator account to a neighbouring
  connection, session, cache entry, engine, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or refresh
  alone. Presenting a percent as its numerator, a capped meter
  as exactly full, silence as numerator acknowledgement, a
  loading account as already counted, no record as zero or as a
  complete part, a counted neighbour as this subject counted,
  and a subject outside the part as healthy are forbidden.
- **One family, named variants, declared semantics.** A
  numerator is exactly one of: population numerator (named
  subjects counted inside a named whole, online or up inside
  all, with the excluded and unread remainder named); sample
  numerator (lost, up, or otherwise classified samples inside
  samples actually taken in a named window, excluded samples
  named apart); quota or capacity numerator (used volume or live
  speed inside a named quota, rate, or capacity, capping and the
  above-whole case declared); share numerator (one tunnel's
  weight or traffic inside a named topology total, the part's
  membership and window named); installed-base numerator
  (installed, present, missing, or known inside a named agent,
  record, or method whole, the missing remainder named);
  score-scale numerator (a score inside a named scale, what one
  point means declared); or no numerator, declared as such (not
  applicable, or no part exists, in words). Each variant states
  its subject, numerator, denominator, inclusion and exclusion,
  window, unit, rounding, capping, and zero case in the same
  declaration and is never a second badge, dash, or meter in
  numerator clothing.
- **Declared, zero, complete, partial, excluded, capped,
  unknown, loading, failed, empty, and stale are eleven facts.**
  A named part account, a part of exactly zero, no part at
  all, some of the part counted and some not, a subject removed
  by a named rule, a value clamped at its cap, a question
  presently unanswerable, a read still in flight, a read that
  ended in error, a successful read that found nothing, and an
  old answer of known age are each named in words and never
  collapsed into one dash, zero, hundred percent, pill, dot,
  full meter, toast, or absence. Collecting, insufficient,
  paused, stopped, enrolment-pending, expired, superseded,
  queued, waiting, remaining, recurred, shared, unreported, and
  unread are distinct further facts, a numerator is never
  dressed as safe or as healthy without the published record,
  and a numerator never masks degraded, down, cut, expired,
  revoked, or not-serving — those facts are named beside it,
  including an alert that was already open for a counted subject.
- **One numerator, one numerator record.** The same
  numerator keeps one declared subject, numerator, denominator,
  inclusion and exclusion, window, unit, rounding, capping, and
  zero case on card, table, chart, list, tooltip, and copied
  report, or the difference is a declared variant with its rule
  named in words where the values are compared. A percent beside
  a subject judged outside its part, a numerator beside the
  numerator it reduces never named, a dash beside its subject,
  and a subject counted in the part on one surface and excluded
  on another are forbidden without that declaration; `title`
  alone is never the numerator account. A repeated numerator
  states whether it is one part continued, several parts, or a
  re-count after exclusion, never a percent whose rule is
  unstated.
- **A numerator is a Backend fact, and says so.** A subject,
  numerator, denominator, inclusion and exclusion, window, unit,
  rounding, and capping run on the exact Backend-published clock,
  records, and rules, never on a browser timer, a toast arrival
  time, a string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or an unaccepted offer, and
  the surface names that basis — and what backing up, restoring,
  rolling back, reconnecting, starting, cancelling, purging, or
  deleting the subject does to the numerator record — in words
  where a numerator label could appear to contradict the
  evidence. Parts, counts, exclusions, windows, rounding, and
  capping are Backend facts and are never decided by a browser
  percent, a list length, a chart rescale, or a refresh habit.
  Browser-open sampling numerators are named as browser
  numerators, with their storage and restart behaviour, and are
  never dressed as subject numerators.
- **Numerator, loading, and failed are three states.** An
  unreported subject, numerator, denominator, inclusion or
  exclusion, window, unit, rounding, capping, zero case, or
  evidence gap is named in words and never a bare dash, a hidden
  hint, an empty plan, a time the browser supplies, or a silently
  swallowed fetch; a failed numerator read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale percent dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, part, and counts
  reachable, tunnel surface with subject, forwarding, degraded,
  down, and disabled declared apart, engine surface with subject
  and unread-versus-not-installed declared, panel surface with
  monitoring and browser numerators declared apart, or record
  surface with subject, missing set, and unreachable reachable —
  with its keyboard model stated once; the same numerator never
  has a current record on one surface, merely stale on another,
  and absent on a third without a verdict recording why. Acting
  on a numerator state states whether it enrols, excludes,
  widens, narrows, caps, resets, or deletes, what evidence it
  re-reads, and what stop and rollback do to the account, before
  the operator commits; a destructive removal confirms with focus
  on Cancel and names the account it withdraws. A manual
  enrolment control, where one exists, is named as manual and its
  subject is never dressed as automatically counted.
- **A numerator is a promise kept in words.** A subject,
  numerator, denominator, inclusion or exclusion, window, unit,
  rounding, capping, or change rule is never changed without the
  old and new rules both named in words before the change, and a
  past percent keeps the part it was measured as; a partial
  rule names which subjects moved and which did not, an empty or
  invalid numerator field is uncounted in words, never parsed
  as zero, complete, a complete part, accepted, or a default,
  and an open, failed, expired, or closed numerator account is
  a named state, never a silent absence. A declared numerator
  state is part of the value: card, table, chart, list, and
  copied report carry one numerator under one declared
  numerator record, and numerator presentation never turns a
  percent into an evaluation or a pending confirmation into a
  declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, numerator, denominator, inclusion
  and exclusion, window, unit, rounding, capping, and state; an
  agent numerator names its subject, part, and counts, a tunnel
  numerator its subject and forwarding-versus-degraded-versus-
  down-versus-disabled apart, a credential numerator its
  subject and former scope apart, an engine numerator its
  subject and unread-versus-not-installed apart, a panel
  numerator its monitoring and browser numerators apart, a
  record numerator its subject and missing set, and a secret
  beside a numerator-bearing surface is never numerator text.
  A numerator account is never auto-corrected by a decision;
  forcing a numerator declaration, enrolment, exclusion, reset,
  or removal is a separate, confirmed operator action on the
  exact subject and account.
- **Type and colour come from tokens only.** Numerator text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal sizes
  and literal state colours are closed. Declared, zero, complete,
  partial, excluded, capped, unknown, loading, failed, empty,
  stale, warning, and critical states are never carried by accent
  colour, badge, dot, ring, glyph, meter fill, or disabled styling
  alone; the state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical numerator values stay one token isolated in
  `<bdi>` under Q4, subject and part words stay with them, and no
  mirroring reverses numerator and numerator, included and
  excluded, before and after, start and end, Iran and foreign,
  inside and outside the tunnel, or download and upload. Fixed
  agent order under D4 is never re-sorted by a numerator state.
- **A numerator keeps its identity and actions.** Each
  numerator-bearing subject or chart names its subject in words,
  its numerator, denominator, inclusion and exclusion, window,
  unit, rounding, and capping are stated beside it and never by
  colour, glyph, or meter fill alone, and any action inside or
  beside a numerator-bearing surface is a real control keeping
  the 32px fine-pointer and 44px touch floors. No numerator
  option, subject, part, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A numerator-bearing
  subject wraps with its surface without clipping subject,
  numerator, denominator, inclusion and exclusion, window, unit,
  rounding, capping, zero and above-whole, freshness, change, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating numerator
  surface is a named variant with a keyboard-reachable path to the
  full declaration, never an omitted row alone. In forced-colors,
  numerator identity and state survive in system colours and
  words; under reduced-motion, a numerator-bearing word still
  updates in words without moving content or implying an account
  that has not been accepted.

## 4. Proposal gate

Every numerator change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a percent alone,
a fraction alone, a capped meter, a missing count, a share
tooltip, an empty state, or direct labelling cannot carry the
meaning as well; the numerator identity, subject, numerator,
numerator, inclusion and exclusion, window, unit, rounding,
capping, zero and above-whole, freshness, evidence gaps, residual
risk, change, and numerator semantics as published by Backend,
including what happens on loss, pending, partial rule, refusal,
open-ended exposure, rollback, and re-verification and when the
numerator state takes effect; the variant and its presentation
pattern and declared/zero/complete/partial/excluded/capped/
unknown/loading/failed/empty/stale rule; the surfaces and
sections affected; the numerator and call-site numerator
counted on merged `dev` before the change, script-injected markup
included; numerator wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single numerator that will
move; and the rollback, which is the exact merge commit to revert.
A record missing any field is returned, not accepted. Repurposing
a numerator to fake a declared account, hide an uncounted
subject, overwrite an account silently, spend a confirmation
window silently, declare a value without its evidence path, or
carry state is forbidden. No data, state, rule, or effect is
invented here; an unreturned numerator account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Numerator proof, every change

Proof is per surface, never per numerator state in isolation,
in FA and EN, light and dark.

- Every numerator state actually takes effect with its declared
  variant and semantics: the declared subject, numerator,
  numerator, inclusion and exclusion, window, unit, rounding,
  capping, and zero case are present at that call site, verified
  in the rendered layout, not assumed from the control name.
- The numerator state is announced with its subject and state;
  subject, numerator, denominator, declared, zero, complete,
  partial, excluded, capped, unknown, loading, failed, empty,
  stale, and current read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a supplied hundred percent, a
  hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: a numerator of
  zero, no numerator at all, one subject in the part, one
  subject excluded, a numerator above the whole, a value exactly at
  the warning threshold, samples expected but none taken, a
  subject added while the checker runs, monitoring off beside a
  counted subject, a manual enrolment beside automatic counting,
  a browser numerator beside a server part, an alert already
  open for a counted subject, and across a re-count render the
  declared state, verdict, and label, a numerator claim follows
  exactly the declared rule, a partial rule names every subject's
  counts, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one
  numerator keeps one numerator record wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no numerator/denominator,
  included/excluded, start/end, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, numerator,
  numerator, inclusion or exclusion, window, unit, rounding,
  capping, zero case, freshness, change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  numerator state; removing colour, badge, and meter styling
  loses no information.
- Focus preserves update and re-render; numerator controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and a numerator change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  numerator-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never numerator acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the numerator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared numerator
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; the
   numerator never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same numerators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state text.
  No parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29
  dead keys only after proof of no consumption, with tests.
  Frontend #1 and Frontend #2 execute in their own sections;
  UI/UX owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Numerator state and empty text follow the
  same rule; no numerator or state word is baked into markup in
  one language only, and the existing FA rendering of share,
  quota, missing, and percent wording is reconciled through that
  one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection
  only in its own sections. A numerator for a subject inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No numerator change
  waives either gate; a destructive action beside a
  numerator-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no numerator label calls a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection numerator pattern is
  introduced under D1. `aria-keyshortcuts` is not invented for a
  manual enrolment control; any shortcut follows its own governed
  process.

## 8. Numerators — kept separate, never summed

| Numerator | Current merged-evidence tally |
| --- | --- |
| Visual criteria, 59 | 7 pass / 41 partial / 11 fail |
| Screenshots, 108 | 0 taken; 94 shootable / 14 blocked |
| Frontend pilot, 48 | 0 pass |
| Keyboard/focus, 48 | 11 pass / 32 partial / 5 fail |
| RTL/theme, 48 | 12 pass / 35 partial / 1 fail |
| Accessibility audit, 48 | 0 pass / 43 partial / 5 fail |
| Fix queue 1, 28 | 2 closed / 14 partial / 12 open |
| SC9 side keys, 62 | 0 wired |

Unlike numerators are never added, averaged, or turned into one
numerator score. A numerator change names the single
numerator it moves; moving a tally requires merged evidence
re-measured on that numerator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, numerator, denominator, inclusion and exclusion, window,
unit, rounding, capping, zero and above-whole, freshness, evidence
gaps, residual risk, change, and identity in words, C4
numerator state, consequence, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard,
touch, RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and part and identity,
numerator state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries donut-fraction, sample-percent, quota-meter,
topology-share, missing-count, installed-fraction, and
preset-meter dialects with no declared identity, subject,
numerator, denominator, inclusion and exclusion, window, unit,
rounding, capping, zero and above-whole, freshness, evidence gaps,
or residual risk, a numerator word that never appears at all, a
fleet percent with no lost-or-up sample count beside it, a quota
percent capped at a hundred with over-quota read as exactly full,
a share part that lives only in a tooltip, a missing count whose unread
state is the same dash as other absences, and a meter score whose
scale is a code comment, with declared, zero, complete, partial,
excluded, capped, unknown, loading, and failed collapsed into
percents, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| NMR1 | Manager verdict adopting this numerator process | Manager, UI/UX |
| NMR2 | One numerator family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| NMR3 | Identity, subject, numerator, denominator, inclusion and exclusion, window, unit, rounding, capping, zero and above-whole, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| NMR4 | Subject identity, numerator, and denominator in words beside the numerator-bearing form, never a bare percent or meter | Frontend #1, QA |
| NMR5 | Declared, zero, complete, partial, excluded, capped, unknown, loading, and failed numerator states named | Frontend #2, Backend |
| NMR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| NMR7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| NMR8 | Numerator labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| NMR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| NMR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike,
alert, watchdog, schedule, failover, fallback, retry, escalation,
on-call, backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, numerator, denominator, inclusion and exclusion,
window, unit, rounding, capping, zero and above-whole, freshness,
evidence gaps, and change apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index update
remains last, after a recount.
