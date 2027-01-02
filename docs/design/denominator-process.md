# Denominator process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (denominator presentation, naming,
variants, identity/subject/numerator/denominator/inclusion-and-
exclusion/window/unit/rounding/capping/zero-and-unlimited/
freshness/evidence-gap/residual/refusal presentation, keyboard
and touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`, `cores`,
and `benchmark`. This document governs the denominator itself:
one published, governed whole against which a named numerator,
fraction, percent, share, rate, score, or count is judged, for a
named subject and window — for example online agents out of all
agents, up tunnels out of all tunnels, loss or uptime out of the
samples actually taken, used volume out of a quota, live speed
out of a rate limit, one tunnel's weight or traffic out of a
topology total, an engine installed on some agents out of all
agents, missing methods out of the full method set, or a preset
meter score out of its scale. It carries a published identity,
subject, numerator, denominator, inclusion and exclusion rules,
window, unit, rounding, capping or clamping, the zero-denominator
and no-denominator (unlimited) cases, freshness, evidence gaps,
the clock and source, residual risk, and how the denominator
changes, expires, or is superseded. It is distinct from a
numerator, the part rather than the whole it is judged against;
from coverage, which subjects are inside a set rather than the
counted whole a value is divided by; from a percent, fraction,
share, ratio, or rate, a derived value rather than the whole
behind it; from a total, a sum that may or may not be the governed
whole; from a count, a number with no whole stated; from an
average, a value over samples rather than the sample count behind
it; from quota, limit, and capacity, bounds a denominator may use
rather than the denominator account itself; from a sample, one
taken value rather than how many were expected or taken; from
sampling, the regime that takes values rather than the whole its
percents divide by; from evaluation, an assessment rather than
the whole assessed against; from healthy, unknown, stale, empty,
loading, and failed, states a denominator must never imitate;
from eligibility and scope, who may enter or where a boundary
lies rather than the counted whole inside it; and from a dash,
zero, blank, full meter, quiet summary, or absent percent,
renderings that state no denominator. Denominator presentation
governs the whole itself: identity, subject, numerator,
denominator, inclusion and exclusion, window, unit, rounding,
capping, zero and unlimited, freshness, evidence gaps, residual
risk, and change. A percent was not its denominator, a fraction's
right-hand number was not automatically the governed whole, a
capped meter was not exactly full, a missing count was not the
set it is missing from, a tooltip share was not a published
whole, evidence for one subject was not a denominator for its
neighbours, and silence, delay, repeated attempts, or an
unverified override never prove a denominator is declared, zero,
unlimited, partial, excluded, expired, or superseded by
themselves; that judgement is published, never assumed, and a
denominator is never dressed as healthy alone, unknown alone,
zero alone, a hundred percent alone, a prediction, recovery, or
a cure. It changes no surface, implements nothing, declares no
denominator, and claims no sign-off. Open pull requests are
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
| Denominator presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared denominator treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Denominator identity, subject, numerator, denominator, inclusion and exclusion, window, unit, rounding, capping, zero and unlimited, freshness, evidence gaps, residual risk, change, and denominator semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a denominator on its own say-so, and no owner
treats another owner's silence as proof a whole is complete,
zero, or unlimited. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity, subject,
numerator, denominator, inclusion and exclusion, window, unit,
rounding, capping, zero and unlimited, freshness, evidence gaps,
residual, and change rules; UI/UX states how declared, zero,
unlimited, partial, excluded, capped, unknown, loading, failed,
empty, and stale denominators are presented, named, and reached.
Neither may invent the other's half: denominator presentation
never states a whole, count, exclusion, window, or rounding rule
Backend did not publish, and no surface presents a percent, a
fraction, a capped meter, a missing count, or a share tooltip as
a governed denominator account in a way another surface
contradicts. A secret beside a denominator-bearing surface is
never denominator text, and no credential, token, private key,
or webhook secret is ever rendered to prove a whole was counted.

## 2. Denominator on merged `dev` today

No denominator component ships, and what whole a percent,
fraction, share, meter, or count is judged against is rebuilt
surface by surface from competing dialects. Across the twenty-one
panel script, markup, and style files checked on merged `dev`,
`denominator` and `numerator` appear zero times, `ratio` 7,
`percent` 6, `percentage` 7, the `%` sign 1273, `total` 84,
`count` 94, `average` 1, `avg` 18, `coverage` 1, `covered` 1,
`uncovered` 0, `missing` 66, `samples` 15, `quota` 9, `share`
64, `out of` 14, and `forced-colors` and `aria-keyshortcuts`
appear zero times. The near words that do appear mean something
else: a percent is a derived value, a total is a sum, a share is
a part, and a missing count is an absence, never a published
whole with its inclusion and exclusion rules, window, unit,
rounding, capping, and zero case. Whether a quiet percent means
every subject was counted and well, some subjects were never in
the whole, samples were never taken, a meter was capped at a
hundred, or no denominator exists at all is carried by adjacency
and a local caption, and no surface names identity, subject,
numerator, denominator, inclusion and exclusion, window, unit,
rounding, capping, zero and unlimited, freshness, evidence gaps,
residual risk, and change together beside the subject.

The dashboard donut fraction is the first dialect, part and whole
stated in full and the whole's membership left implied. The card
honestly renders online agents as a count over a total with
online and offline pills (`app.js:12441-12447`), and honestly
renders up tunnels over the tunnel total with the down count
derived as total minus up (`app.js:12448-12452`). Yet no surface
names which agents or tunnels are inside that total, which are
excluded, unread, disabled, or added while the poll runs, or
whether the derived remainder is down rather than unknown, so one
fraction reads as the whole account and an uncounted subject
hides inside the remainder.

The sample percent is the second dialect, a percent stated in
full and the samples behind it left to a gate or a caption. The
fleet card honestly shows loss and uptime percents only when
samples exist, beside an average latency (`app.js:9170-9172`),
the advisor honestly pairs an up percent with its sample count
(`app.js:5466`), and the link history honestly pairs an up
percent with its sample count and a red-equals-down note
(`app.js:5509`). Yet the fleet percent never names how many
samples it divides by, how many were expected in the window, or
which were lost, excluded, or never taken, so two percents over
different wholes read as one measure and a thin denominator
reads as a firm one.

The quota and rate meter is the third dialect, used-over-limit
stated in full and capping and the no-limit case left to styling.
The limit row honestly renders used volume over quota with a
meter, a ninety-percent warning, a reset rule, and a counted-since
date (`app.js:8689-8705`), and honestly renders live speed
against a rate limit on the same row. Yet the percent is capped
at a hundred, so over-quota and exactly-full read alike, the
ninety-percent label is a threshold rather than the exact value,
and unlimited is a zero denominator dressed as an infinite meter,
so the whole, its cap, and its absence are three facts carried
by one bar.

The topology share is the fourth dialect, a share percent stated
in full and its whole left to a tooltip. The tunnel table
honestly separates weight, the configured knob, from resolved
weight share (`meshtabs.js:84-88`, `1628-1629`, `1727`), and
honestly separates wire-traffic share from weight
(`meshtabs.js:88`, `1656`, `1772`). Yet the connected-members
total weight and the whole-topology wire traffic that those
percents divide by live only in `title` text, a down or disabled
tunnel's absent share is the same dash as an unreported one, and
no surface names the denominator value, its window, or which
members were excluded, so the whole is hover-only and the dash
carries several absences.

The missing count, installed fraction, and preset meter are the
fifth dialect, three wholes each delivered in full and none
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
each imply a whole none of them states.

## 3. The denominator contract

- **A denominator must earn its authority.** A denominator is
  presented as effective only at a strength that names a real,
  Backend-published identity, subject, numerator, denominator,
  inclusion and exclusion, window, unit, rounding, capping, zero
  and unlimited, freshness, evidence gaps, residual risk, and
  change rules, and a manager verdict records why that variant,
  rather than a percent alone, a fraction alone, a capped meter,
  a missing count, a share tooltip, an empty state, or direct
  labelling, carries the meaning. Denominator presentation never
  creates a whole, count, exclusion, window, or rounding rule
  Backend did not publish, never declares a denominator from one
  percent, total, label, silence, delay, or repeated attempts,
  never extends one denominator account to a neighbouring
  connection, session, cache entry, engine, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or refresh
  alone. Presenting a percent as its denominator, a capped meter
  as exactly full, silence as denominator acknowledgement, a
  loading account as already counted, no record as zero or as a
  complete whole, a counted neighbour as this subject counted,
  and a subject outside the whole as healthy are forbidden.
- **One family, named variants, declared semantics.** A
  denominator is exactly one of: population denominator (named
  subjects inside a named whole, online or up out of all, with
  the excluded and unread remainder named); sample denominator
  (samples actually taken against samples expected in a named
  window, lost and excluded samples named apart); quota or
  capacity denominator (used against a named quota, rate, or
  capacity, capping and the unlimited case declared); share
  denominator (one part against a named topology, weight, or
  traffic total, the total's membership and window named);
  installed-base denominator (installed, present, or known
  against a named agent, record, or method whole, the missing
  remainder named); score-scale denominator (a score against a
  named scale, what one point means declared); or no denominator,
  declared as such (unlimited, not applicable, or no whole
  exists, in words). Each variant states its subject, numerator,
  denominator, inclusion and exclusion, window, unit, rounding,
  capping, and zero case in the same declaration and is never a
  second badge, dash, or meter in denominator clothing.
- **Declared, zero, unlimited, partial, excluded, capped,
  unknown, loading, failed, empty, and stale are eleven facts.**
  A named whole account, a whole of exactly zero, no whole at
  all, some of the whole counted and some not, a subject removed
  by a named rule, a value clamped at its cap, a question
  presently unanswerable, a read still in flight, a read that
  ended in error, a successful read that found nothing, and an
  old answer of known age are each named in words and never
  collapsed into one dash, zero, hundred percent, pill, dot,
  full meter, toast, or absence. Collecting, insufficient,
  paused, stopped, enrolment-pending, expired, superseded,
  queued, waiting, remaining, recurred, shared, unreported, and
  unread are distinct further facts, a denominator is never
  dressed as safe or as healthy without the published record,
  and a denominator never masks degraded, down, cut, expired,
  revoked, or not-serving — those facts are named beside it,
  including an alert that was already open for a counted subject.
- **One denominator, one denominator record.** The same
  denominator keeps one declared subject, numerator, denominator,
  inclusion and exclusion, window, unit, rounding, capping, and
  zero case on card, table, chart, list, tooltip, and copied
  report, or the difference is a declared variant with its rule
  named in words where the values are compared. A percent beside
  a subject judged outside its whole, a numerator beside the
  denominator it reduces never named, a dash beside its subject,
  and a subject counted in the whole on one surface and excluded
  on another are forbidden without that declaration; `title`
  alone is never the denominator account. A repeated denominator
  states whether it is one whole continued, several wholes, or a
  re-count after exclusion, never a percent whose rule is
  unstated.
- **A denominator is a Backend fact, and says so.** A subject,
  numerator, denominator, inclusion and exclusion, window, unit,
  rounding, and capping run on the exact Backend-published clock,
  records, and rules, never on a browser timer, a toast arrival
  time, a string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or an unaccepted offer, and
  the surface names that basis — and what backing up, restoring,
  rolling back, reconnecting, starting, cancelling, purging, or
  deleting the subject does to the denominator record — in words
  where a denominator label could appear to contradict the
  evidence. Wholes, counts, exclusions, windows, rounding, and
  capping are Backend facts and are never decided by a browser
  percent, a list length, a chart rescale, or a refresh habit.
  Browser-open sampling denominators are named as browser
  denominators, with their storage and restart behaviour, and are
  never dressed as subject denominators.
- **Denominator, loading, and failed are three states.** An
  unreported subject, numerator, denominator, inclusion or
  exclusion, window, unit, rounding, capping, zero case, or
  evidence gap is named in words and never a bare dash, a hidden
  hint, an empty plan, a time the browser supplies, or a silently
  swallowed fetch; a failed denominator read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale percent dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, whole, and counts
  reachable, tunnel surface with subject, forwarding, degraded,
  down, and disabled declared apart, engine surface with subject
  and unread-versus-not-installed declared, panel surface with
  monitoring and browser denominators declared apart, or record
  surface with subject, missing set, and unreachable reachable —
  with its keyboard model stated once; the same denominator never
  has a current record on one surface, merely stale on another,
  and absent on a third without a verdict recording why. Acting
  on a denominator state states whether it enrols, excludes,
  widens, narrows, caps, resets, or deletes, what evidence it
  re-reads, and what stop and rollback do to the account, before
  the operator commits; a destructive removal confirms with focus
  on Cancel and names the account it withdraws. A manual
  enrolment control, where one exists, is named as manual and its
  subject is never dressed as automatically counted.
- **A denominator is a promise kept in words.** A subject,
  numerator, denominator, inclusion or exclusion, window, unit,
  rounding, capping, or change rule is never changed without the
  old and new rules both named in words before the change, and a
  past percent keeps the whole it was measured against; a partial
  rule names which subjects moved and which did not, an empty or
  invalid denominator field is uncounted in words, never parsed
  as zero, unlimited, a complete whole, accepted, or a default,
  and an open, failed, expired, or closed denominator account is
  a named state, never a silent absence. A declared denominator
  state is part of the value: card, table, chart, list, and
  copied report carry one denominator under one declared
  denominator record, and denominator presentation never turns a
  percent into an evaluation or a pending confirmation into a
  declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, numerator, denominator, inclusion
  and exclusion, window, unit, rounding, capping, and state; an
  agent denominator names its subject, whole, and counts, a tunnel
  denominator its subject and forwarding-versus-degraded-versus-
  down-versus-disabled apart, a credential denominator its
  subject and former scope apart, an engine denominator its
  subject and unread-versus-not-installed apart, a panel
  denominator its monitoring and browser denominators apart, a
  record denominator its subject and missing set, and a secret
  beside a denominator-bearing surface is never denominator text.
  A denominator account is never auto-corrected by a decision;
  forcing a denominator declaration, enrolment, exclusion, reset,
  or removal is a separate, confirmed operator action on the
  exact subject and account.
- **Type and colour come from tokens only.** Denominator text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal sizes
  and literal state colours are closed. Declared, zero, unlimited,
  partial, excluded, capped, unknown, loading, failed, empty,
  stale, warning, and critical states are never carried by accent
  colour, badge, dot, ring, glyph, meter fill, or disabled styling
  alone; the state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical denominator values stay one token isolated in
  `<bdi>` under Q4, subject and whole words stay with them, and no
  mirroring reverses numerator and denominator, included and
  excluded, before and after, start and end, Iran and foreign,
  inside and outside the tunnel, or download and upload. Fixed
  agent order under D4 is never re-sorted by a denominator state.
- **A denominator keeps its identity and actions.** Each
  denominator-bearing subject or chart names its subject in words,
  its numerator, denominator, inclusion and exclusion, window,
  unit, rounding, and capping are stated beside it and never by
  colour, glyph, or meter fill alone, and any action inside or
  beside a denominator-bearing surface is a real control keeping
  the 32px fine-pointer and 44px touch floors. No denominator
  option, subject, whole, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A denominator-bearing
  subject wraps with its surface without clipping subject,
  numerator, denominator, inclusion and exclusion, window, unit,
  rounding, capping, zero and unlimited, freshness, change, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating denominator
  surface is a named variant with a keyboard-reachable path to the
  full declaration, never an omitted row alone. In forced-colors,
  denominator identity and state survive in system colours and
  words; under reduced-motion, a denominator-bearing word still
  updates in words without moving content or implying an account
  that has not been accepted.

## 4. Proposal gate

Every denominator change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a percent alone,
a fraction alone, a capped meter, a missing count, a share
tooltip, an empty state, or direct labelling cannot carry the
meaning as well; the denominator identity, subject, numerator,
denominator, inclusion and exclusion, window, unit, rounding,
capping, zero and unlimited, freshness, evidence gaps, residual
risk, change, and denominator semantics as published by Backend,
including what happens on loss, pending, partial rule, refusal,
open-ended exposure, rollback, and re-verification and when the
denominator state takes effect; the variant and its presentation
pattern and declared/zero/unlimited/partial/excluded/capped/
unknown/loading/failed/empty/stale rule; the surfaces and
sections affected; the denominator and call-site denominator
counted on merged `dev` before the change, script-injected markup
included; denominator wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit to revert.
A record missing any field is returned, not accepted. Repurposing
a denominator to fake a declared account, hide an uncounted
subject, overwrite an account silently, spend a confirmation
window silently, declare a value without its evidence path, or
carry state is forbidden. No data, state, rule, or effect is
invented here; an unreturned denominator account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Denominator proof, every change

Proof is per surface, never per denominator state in isolation,
in FA and EN, light and dark.

- Every denominator state actually takes effect with its declared
  variant and semantics: the declared subject, numerator,
  denominator, inclusion and exclusion, window, unit, rounding,
  capping, and zero case are present at that call site, verified
  in the rendered layout, not assumed from the control name.
- The denominator state is announced with its subject and state;
  subject, numerator, denominator, declared, zero, unlimited,
  partial, excluded, capped, unknown, loading, failed, empty,
  stale, and current read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a supplied hundred percent, a
  hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: a denominator of
  zero, no denominator at all, one subject in the whole, one
  subject excluded, a numerator above the cap, a value exactly at
  the warning threshold, samples expected but none taken, a
  subject added while the checker runs, monitoring off beside a
  counted subject, a manual enrolment beside automatic counting,
  a browser denominator beside a server whole, an alert already
  open for a counted subject, and across a re-count render the
  declared state, verdict, and label, a denominator claim follows
  exactly the declared rule, a partial rule names every subject's
  counts, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one
  denominator keeps one denominator record wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no numerator/denominator,
  included/excluded, start/end, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, numerator,
  denominator, inclusion or exclusion, window, unit, rounding,
  capping, zero case, freshness, change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  denominator state; removing colour, badge, and meter styling
  loses no information.
- Focus preserves update and re-render; denominator controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and a denominator change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  denominator-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never denominator acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared denominator
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; the
   denominator never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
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
  are wired today. Denominator state and empty text follow the
  same rule; no denominator or state word is baked into markup in
  one language only, and the existing FA rendering of share,
  quota, missing, and percent wording is reconciled through that
  one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection
  only in its own sections. A denominator for a subject inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No denominator change
  waives either gate; a destructive action beside a
  denominator-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no denominator label calls a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection denominator pattern is
  introduced under D1. `aria-keyshortcuts` is not invented for a
  manual enrolment control; any shortcut follows its own governed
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
denominator score. A denominator change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, numerator, denominator, inclusion and exclusion, window,
unit, rounding, capping, zero and unlimited, freshness, evidence
gaps, residual risk, change, and identity in words, C4
denominator state, consequence, and named states stated, C5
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
only pass; family and semantics, subject and whole and identity,
denominator state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries donut-fraction, sample-percent, quota-meter,
topology-share, missing-count, installed-fraction, and
preset-meter dialects with no declared identity, subject,
numerator, denominator, inclusion and exclusion, window, unit,
rounding, capping, zero and unlimited, freshness, evidence gaps,
or residual risk, a denominator word that never appears at all, a
fleet percent with no sample count beside it, a quota percent
capped at a hundred with unlimited as a zero denominator, a share
whole that lives only in a tooltip, a missing count whose unread
state is the same dash as other absences, and a meter score whose
scale is a code comment, with declared, zero, unlimited, partial,
excluded, capped, unknown, loading, and failed collapsed into
percents, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DNM1 | Manager verdict adopting this denominator process | Manager, UI/UX |
| DNM2 | One denominator family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DNM3 | Identity, subject, numerator, denominator, inclusion and exclusion, window, unit, rounding, capping, zero and unlimited, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| DNM4 | Subject identity, numerator, and denominator in words beside the denominator-bearing form, never a bare percent or meter | Frontend #1, QA |
| DNM5 | Declared, zero, unlimited, partial, excluded, capped, unknown, loading, and failed denominator states named | Frontend #2, Backend |
| DNM6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DNM7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| DNM8 | Denominator labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DNM9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DNM10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike,
alert, watchdog, schedule, failover, fallback, retry, escalation,
on-call, backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, numerator, denominator, inclusion and exclusion,
window, unit, rounding, capping, zero and unlimited, freshness,
evidence gaps, and change apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index update
remains last, after a recount.
