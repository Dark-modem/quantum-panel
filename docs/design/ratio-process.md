# Ratio process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (ratio presentation, naming,
variants, identity/subject/numerator/denominator/inclusion-and-
exclusion/window/unit/rounding/capping/zero-denominator-and-
undefined/freshness/evidence-gap/residual/refusal presentation,
keyboard and touch behaviour, and visual acceptance). Scope: the
six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs the ratio itself:
one published, governed relationship between a named numerator
and a named denominator for a named subject and window — for
example wire bytes over payload bytes, one tunnel's resolved
weight or wire traffic over a topology total, online agents over
all agents, up tunnels over all tunnels, lost or up samples over
samples actually taken, used volume over a quota, live speed over
a rate limit, an engine installed on some agents over all agents,
or a preset score over its scale. It carries a published
identity, subject, numerator, denominator, inclusion and
exclusion rules, window, unit, rounding, capping or clamping,
the zero-numerator, zero-denominator, undefined, and
above-the-whole cases, freshness, evidence gaps, the clock and
source, residual risk, and how the ratio changes, expires, or is
superseded. It is distinct from a numerator, the part alone
rather than its relationship to a whole; from a denominator, the
whole alone; from coverage, which subjects are inside a set
rather than how two named quantities relate; from a percent,
fraction, share, or rate rendering, a presentation form rather
than the governed relationship behind it; from a coefficient, a
factor applied to a value rather than a computed relationship
observed between two values; from a total or count, a sum or
number with no second quantity stated; from an average, a value
over samples rather than the classified samples behind it; from
quota, limit, and capacity, bounds a ratio may be judged against;
from a sample or sampling, one taken value or the regime that
takes values; from evaluation, an assessment rather than the
relationship assessed; from healthy, unknown, stale, empty,
loading, and failed, states a ratio must never imitate; from
eligibility and scope, who may enter or where a boundary lies
rather than what was actually divided by what; and from a dash,
zero, blank, full meter, quiet summary, or absent percent,
renderings that state no ratio. Ratio presentation governs the
relationship itself: identity, subject, numerator, denominator,
inclusion and exclusion, window, unit, rounding, capping,
zero-denominator and undefined, freshness, evidence gaps,
residual risk, and change. A percent was not automatically its
ratio account, a multiplier was not a coefficient, a capped meter
was not exactly one-to-one, a tooltip share was not a published
relationship, a dash was not an undefined ratio stated in words,
evidence for one subject was not a ratio for its neighbours, and
silence, delay, repeated attempts, or an unverified override
never prove a ratio is declared, zero, one-to-one, above the
whole, undefined, excluded, expired, or superseded by
themselves; that judgement is published, never assumed, and a
ratio is never dressed as healthy alone, unknown alone, zero
alone, a hundred percent alone, a prediction, recovery, or a
cure. It changes no surface, implements nothing, declares no
ratio, and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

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
| Ratio presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared ratio treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Ratio identity, subject, numerator, denominator, inclusion and exclusion, window, unit, rounding, capping, zero-denominator and undefined, freshness, evidence gaps, residual risk, change, and ratio semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a ratio on its own say-so, and no owner
treats another owner's silence as proof a ratio is one-to-one,
zero, undefined, or above its whole. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity, subject,
numerator, denominator, inclusion and exclusion, window, unit,
rounding, capping, zero-denominator and undefined, freshness, evidence gaps,
residual, and change rules; UI/UX states how declared, zero,
one-to-one, above-whole, undefined, excluded, capped, unknown, loading, failed,
empty, and stale ratios are presented, named, and reached.
Neither may invent the other's half: ratio presentation
never states a numerator, denominator, exclusion, window, or rounding rule
Backend did not publish, and no surface presents a percent, a
fraction, a capped meter, a missing count, or a share tooltip as
a governed ratio account in a way another surface
contradicts. A secret beside a ratio-bearing surface is
never ratio text, and no credential, token, private key,
or webhook secret is ever rendered to prove a ratio was computed.

## 2. Ratio on merged `dev` today

No ratio component ships, and what two quantities a percent,
fraction, share, multiplier, meter, or score actually relates is
rebuilt surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on
merged `dev`, `ratio` appears 7 times as a standalone word,
`numerator` and `denominator` zero, `percent` 6, `percentage` 7,
the `%` sign 1273, `total` 84, `count` 94, `average` 1, `avg`
18, `coverage` 1, `covered` 1, `uncovered` 0, `missing` 66,
`samples` 15, `quota` 9, `share` 64, `out of` 14, `proportion`
2, and `forced-colors` and `aria-keyshortcuts` appear zero
times. The near words that do appear mean something else: a
percent is a rendering, a total is a sum, a share is a derived
part, and a coefficient is an applied factor, never a published
relationship with its inclusion and exclusion rules, window,
unit, rounding, capping, and undefined case. Whether a quiet
percent means both quantities were read in full, some subjects
were never counted, samples were never taken, a meter was capped
at a hundred, the denominator was zero, or no ratio exists at
all is carried by adjacency and a local caption, and no surface
names identity, subject, numerator, denominator, inclusion and
exclusion, window, unit, rounding, capping, zero-denominator and
undefined, freshness, evidence gaps, residual risk, and change
together beside the subject.

The overhead multiplier is the first dialect, the relationship
named in full in a tooltip and its two quantities left behind
it. The tunnel detail honestly labels overhead as wire over
payload in FA and EN (`mesh.js:84`, `219`), honestly renders
topology share beside overhead to three decimals or not-available
(`mesh.js:1288-1289`), and the mesh tunnel detail honestly
separates a computed wire-to-payload ratio today from a
coefficient applied to bytes, with zero payload or missing data
named undefined in its tooltip (`meshtabs.js:89-90`,
`1654-1655`). Yet the wire and payload byte counts behind the
multiplier, the exact window boundary for today, which directions
and retransmissions are included, and why three decimals here and
two there are never named beside the value, so one multiplier
reads as the whole account and an undefined ratio is a dash whose
reason is hover-only.

The billing and coefficient table is the second dialect, ratios
and applied factors stated in adjacent columns and their
difference left to a heading. The coefficient view honestly
renders per-engine overhead ratios for RX and TX beside a
suggested coefficient (`mesh.js:1623-1629`), and the billing
views honestly render overhead ratio beside price-coefficient
hint and suggested coefficient per datacenter, server, and
tunnel (`mesh.js:1745-1747`, `1756`, `1767`; `meshtabs.js:3841-3843`,
`3850`, `3860`). Yet no surface names the payload denominator
behind each ratio, whether a zero ratio cell means no payload, no
traffic, or an unread record, or which column is observed and
which is applied where the values are compared, so a computed
relationship and a pricing factor read as one kind of number.

The topology weight and traffic share is the third dialect, two
different ratios stated in full and their denominators left to
tooltips. The tunnel detail honestly separates configured weight,
distributed by weight ratio, from resolved weight share out of
connected members' total weight (`meshtabs.js:84-86`,
`1626-1629`), honestly separates today's wire-traffic share over
the whole topology from weight (`meshtabs.js:88`, `1656`), and
the FA weight label honestly names a round-robin ratio with a
proportional example (`i18n-fa.js:931-932`). Yet this tunnel's
own resolved weight, the connected-member total, and the topology
wire total live only in `title` text or nowhere, a down or
disabled tunnel's absent share is the same dash as an unreported
one, and no surface names the numerator, denominator, window, or
excluded traffic beside the percent, so both ratios are
hover-only and the dash carries several absences.

The dashboard donut and sample percent are the fourth dialect,
part-over-whole stated in full and membership left implied. The
dashboard honestly renders online agents over the agent total
with online and offline pills (`app.js:12441-12447`) and up
tunnels over the tunnel total with down derived as total minus up
(`app.js:12448-12452`), the fleet card honestly shows loss and
uptime percents only when samples exist (`app.js:9170-9172`), and
the advisor and link history honestly pair an up percent with
its sample count (`app.js:5466`, `5509`). Yet no surface names
which subjects or samples are inside either quantity, which are
excluded, unread, disabled, expected but never taken, or added
while the poll runs, so two percents over different denominators
read as one measure and a thin ratio reads as a firm one.

The quota meter and preset score are the fifth dialect, a ratio
capped or scaled in full and its exact value left to styling.
The limit row honestly renders used volume over quota and live
speed against a rate limit with meters, a ninety-percent warning,
a reset rule, and a counted-since date (`app.js:8689-8705`), and
the preset meter honestly scores speed, stealth, and stability
out of five (`app.js:6881-6888`). Yet both percents are capped at
a hundred, so a ratio above quota and one exactly at quota read
alike, no quota is a zero denominator dressed as an infinite
meter, and what one meter point is measured against is a code
comment, so the relationship, its cap, and its absence are three
facts carried by one bar. The health summary honestly refuses a
hard-coded ratio for offline agents and down tunnels and leaves
that threshold to alert rules (`app.js:12372-12375`), which is
the one place the absence of a ratio is declared in words.

## 3. The ratio contract

- **A ratio must earn its authority.** A ratio is
  presented as effective only at a strength that names a real,
  Backend-published identity, subject, numerator, denominator,
  inclusion and exclusion, window, unit, rounding, capping, zero-denominator
  and undefined, freshness, evidence gaps, residual risk, and
  change rules, and a manager verdict records why that variant,
  rather than a percent alone, a fraction alone, a capped meter,
  a missing count, a share tooltip, an empty state, or direct
  labelling, carries the meaning. Ratio presentation never
  creates a numerator, denominator, exclusion, window, or rounding rule
  Backend did not publish, never declares a ratio from one
  percent, total, label, silence, delay, or repeated attempts,
  never extends one ratio account to a neighbouring
  connection, session, cache entry, engine, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or refresh
  alone. Presenting a percent as its ratio account, a multiplier as a
  coefficient, a capped meter as exactly one-to-one, silence as
  ratio acknowledgement, a loading account as already computed,
  no record as zero or as undefined, a zero denominator as an
  infinite meter, a counted neighbour as this subject counted,
  and a subject outside the numerator as healthy are forbidden.
- **One family, named variants, declared semantics.** A
  ratio is exactly one of: overhead ratio (wire bytes over
  payload bytes for a named subject, direction, and window, a
  computed relationship never an applied coefficient); share
  ratio (one tunnel's resolved weight or wire traffic over a
  named topology total, membership and window named); population
  ratio (named subjects counted inside a named whole, online or
  up inside all, excluded and unread remainder named); sample
  ratio (lost, up, or otherwise classified samples inside samples
  actually taken in a named window, excluded samples named
  apart); quota or capacity ratio (used volume or live speed
  inside a named quota, rate, or capacity, capping and the
  above-whole case declared); installed-base ratio (installed,
  present, missing, or known inside a named agent, record, or
  method whole, missing remainder named); score-scale ratio (a
  score inside a named scale, what one point means declared); or
  no ratio, declared as such (not applicable, or no relationship
  exists, in words). Each variant states
  its subject, numerator, denominator, inclusion and exclusion,
  window, unit, rounding, capping, and undefined case in the same
  declaration and is never a second badge, dash, or meter in
  ratio clothing.
- **Declared, zero, one-to-one, above-whole, undefined,
  excluded, capped, unknown, loading, failed, empty, and stale
  are twelve facts.** A named relationship account, a numerator
  of exactly zero over a named denominator, numerator equal to
  denominator, numerator above the whole, a zero or missing
  denominator that makes the ratio undefined, a subject removed
  by a named rule, a value clamped at its cap, a question
  presently unanswerable, a read still in flight, a read that
  ended in error, a successful read that found nothing, and an
  old answer of known age are each named in words and never
  collapsed into one dash, zero, hundred percent, pill, dot,
  full meter, toast, or absence. Collecting, insufficient,
  paused, stopped, enrolment-pending, expired, superseded,
  queued, waiting, remaining, recurred, shared, unreported, and
  unread are distinct further facts, a ratio is never
  dressed as safe or as healthy without the published record,
  and a ratio never masks degraded, down, cut, expired,
  revoked, or not-serving — those facts are named beside it,
  including an alert that was already open for a counted subject.
- **One ratio, one ratio record.** The same
  ratio keeps one declared subject, numerator, denominator,
  inclusion and exclusion, window, unit, rounding, capping, and
  undefined case on card, table, chart, list, tooltip, and copied
  report, or the difference is a declared variant with its rule
  named in words where the values are compared. A percent beside
  a subject judged outside its numerator, a multiplier beside
  the coefficient it is confused with never named, a dash beside
  its subject, and a subject counted in the numerator on one
  surface and excluded
  on another are forbidden without that declaration; `title`
  alone is never the ratio account. A repeated ratio
  states whether it is one relationship continued, several
  relationships, or a re-count after exclusion, never a percent whose rule is
  unstated.
- **A ratio is a Backend fact, and says so.** A subject,
  numerator, denominator, inclusion and exclusion, window, unit,
  rounding, and capping run on the exact Backend-published clock,
  records, and rules, never on a browser timer, a toast arrival
  time, a string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or an unaccepted offer, and
  the surface names that basis — and what backing up, restoring,
  rolling back, reconnecting, starting, cancelling, purging, or
  deleting the subject does to the ratio record — in words
  where a ratio label could appear to contradict the
  evidence. Numerators, denominators, exclusions, windows, rounding, and
  capping are Backend facts and are never decided by a browser
  percent, a list length, a chart rescale, or a refresh habit.
  Browser-open sampling ratios are named as browser
  ratios, with their storage and restart behaviour, and are
  never dressed as subject ratios.
- **Ratio, loading, and failed are three states.** An
  unreported subject, numerator, denominator, inclusion or
  exclusion, window, unit, rounding, capping, undefined case, or
  evidence gap is named in words and never a bare dash, a hidden
  hint, an empty plan, a time the browser supplies, or a silently
  swallowed fetch; a failed ratio read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale percent dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, numerator, denominator, and counts
  reachable, tunnel surface with subject, forwarding, degraded,
  down, and disabled declared apart, engine surface with subject
  and unread-versus-not-installed declared, panel surface with
  monitoring and browser ratios declared apart, or record
  surface with subject, missing set, and unreachable reachable —
  with its keyboard model stated once; the same ratio never
  has a current record on one surface, merely stale on another,
  and absent on a third without a verdict recording why. Acting
  on a ratio state states whether it enrols, excludes,
  widens, narrows, caps, resets, or deletes, what evidence it
  re-reads, and what stop and rollback do to the account, before
  the operator commits; a destructive removal confirms with focus
  on Cancel and names the account it withdraws. A manual
  enrolment control, where one exists, is named as manual and its
  subject is never dressed as automatically counted into a ratio.
- **A ratio is a promise kept in words.** A subject,
  numerator, denominator, inclusion or exclusion, window, unit,
  rounding, capping, or change rule is never changed without the
  old and new rules both named in words before the change, and a
  past percent keeps the numerator and denominator it was measured as; a partial
  rule names which subjects moved and which did not, an empty or
  invalid ratio field is uncomputed in words, never parsed
  as zero, one-to-one, undefined, accepted, or a default,
  and an open, failed, expired, or closed ratio account is
  a named state, never a silent absence. A declared ratio
  state is part of the value: card, table, chart, list, and
  copied report carry one ratio under one declared
  ratio record, and ratio presentation never turns a
  percent into an evaluation or a pending confirmation into a
  declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, numerator, denominator, inclusion
  and exclusion, window, unit, rounding, capping, and state; an
  agent ratio names its subject, numerator, denominator, and counts, a tunnel
  ratio its subject and forwarding-versus-degraded-versus-
  down-versus-disabled apart, a credential ratio its
  subject and former scope apart, an engine ratio its
  subject and unread-versus-not-installed apart, a panel
  ratio its monitoring and browser ratios apart, a
  record ratio its subject and missing set, and a secret
  beside a ratio-bearing surface is never ratio text.
  A ratio account is never auto-corrected by a decision;
  forcing a ratio declaration, enrolment, exclusion, reset,
  or removal is a separate, confirmed operator action on the
  exact subject and account.
- **Type and colour come from tokens only.** Ratio text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal sizes
  and literal state colours are closed. Declared, zero, one-to-one, above-whole, undefined,
  excluded, capped, unknown, loading, failed, empty,
  stale, warning, and critical states are never carried by accent
  colour, badge, dot, ring, glyph, meter fill, or disabled styling
  alone; the state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical ratio values stay one token isolated in
  `<bdi>` under Q4, subject and quantity words stay with them, and no
  mirroring reverses numerator and denominator, included and
  excluded, before and after, start and end, Iran and foreign,
  inside and outside the tunnel, or download and upload. Fixed
  agent order under D4 is never re-sorted by a ratio state.
- **A ratio keeps its identity and actions.** Each
  ratio-bearing subject or chart names its subject in words,
  its numerator, denominator, inclusion and exclusion, window,
  unit, rounding, and capping are stated beside it and never by
  colour, glyph, or meter fill alone, and any action inside or
  beside a ratio-bearing surface is a real control keeping
  the 32px fine-pointer and 44px touch floors. No ratio
  option, subject, quantity, or rollback path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A ratio-bearing
  subject wraps with its surface without clipping subject,
  numerator, denominator, inclusion and exclusion, window, unit,
  rounding, capping, undefined and above-whole, freshness, change, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating ratio
  surface is a named variant with a keyboard-reachable path to the
  full declaration, never an omitted row alone. In forced-colors,
  ratio identity and state survive in system colours and
  words; under reduced-motion, a ratio-bearing word still
  updates in words without moving content or implying an account
  that has not been accepted.

## 4. Proposal gate

Every ratio change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a percent alone,
a fraction alone, a capped meter, a missing count, a share
tooltip, an empty state, or direct labelling cannot carry the
meaning as well; the ratio identity, subject, numerator,
denominator, inclusion and exclusion, window, unit, rounding,
capping, zero-denominator and undefined, freshness, evidence gaps, residual
risk, change, and ratio semantics as published by Backend,
including what happens on loss, pending, partial rule, refusal,
open-ended exposure, rollback, and re-verification and when the
ratio state takes effect; the variant and its presentation
pattern and declared/zero/one-to-one/above-whole/undefined/excluded/capped/
unknown/loading/failed/empty/stale rule; the surfaces and
sections affected; the ratio and call-site count
counted on merged `dev` before the change, script-injected markup
included; ratio wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit to revert.
A record missing any field is returned, not accepted. Repurposing
a ratio to fake a declared account, hide an uncounted
numerator or denominator, overwrite an account silently, spend a confirmation
window silently, declare a value without its evidence path, or
carry state is forbidden. No data, state, rule, or effect is
invented here; an unreturned ratio account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Ratio proof, every change

Proof is per surface, never per ratio state in isolation,
in FA and EN, light and dark.

- Every ratio state actually takes effect with its declared
  variant and semantics: the declared subject, numerator,
  denominator, inclusion and exclusion, window, unit, rounding,
  capping, and undefined case are present at that call site, verified
  in the rendered layout, not assumed from the control name.
- The ratio state is announced with its subject and state;
  subject, numerator, denominator, declared, zero, one-to-one,
  above-whole, undefined, excluded, capped, unknown, loading, failed, empty,
  stale, and current read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a supplied hundred percent, a
  hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: a ratio of
  zero, no ratio at all, a zero denominator, zero payload with
  nonzero wire, numerator equal to denominator, one subject in
  the numerator, one subject excluded, a ratio above the whole,
  a value exactly at the warning threshold, samples expected but
  none taken, a subject added while the checker runs, monitoring
  off beside a counted subject, a manual enrolment beside
  automatic counting, a browser ratio beside a server ratio, an
  alert already
  open for a counted subject, and across a re-count render the
  declared state, verdict, and label, a ratio claim follows
  exactly the declared rule, a partial rule names every subject's
  counts, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one
  ratio keeps one ratio record wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no numerator/denominator,
  included/excluded, start/end, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, numerator,
  denominator, inclusion or exclusion, window, unit, rounding,
  capping, undefined case, freshness, change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  ratio state; removing colour, badge, and meter styling
  loses no information.
- Focus preserves update and re-render; ratio controls are
  reachable by keyboard with effect announced, a destructive
  removal confirms with focus on Cancel, and a ratio change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  ratio-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never ratio acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the ratio call sites
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared ratio
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; the
   ratio never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same ratios; screenshots are re-taken,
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
  are wired today. Ratio state and empty text follow the
  same rule; no ratio or state word is baked into markup in
  one language only, and the existing FA rendering of ratio, share,
  overhead, quota, and percent wording is reconciled through that
  one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection
  only in its own sections. A ratio for a subject inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No ratio change
  waives either gate; a destructive action beside a
  ratio-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no ratio label calls a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection ratio pattern is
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

Unlike denominators are never added, averaged, or turned into
one ratio score. A ratio change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, numerator, denominator, inclusion and exclusion, window,
unit, rounding, capping, zero-denominator and undefined, freshness, evidence
gaps, residual risk, change, and identity in words, C4
ratio state, consequence, and named states stated, C5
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
only pass; family and semantics, subject and quantities and identity,
ratio state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries overhead-multiplier, billing-coefficient,
topology-share, donut-fraction, sample-percent, quota-meter, and
preset-meter dialects with no declared identity, subject,
numerator, denominator, inclusion and exclusion, window, unit,
rounding, capping, zero-denominator and undefined, freshness, evidence gaps,
or residual risk, a standalone ratio word that appears only 7
times and mostly in tooltips and labels, an undefined overhead
whose reason is hover-only, computed ratios beside applied
coefficients with no observed-versus-applied naming, two and
three decimal renderings of one relationship, a fleet percent
with no lost-or-up sample count beside it, a quota percent
capped at a hundred with over-quota read as exactly one-to-one,
a share denominator that lives only in a tooltip, and a meter
score whose scale is a code comment, with declared, zero,
one-to-one, above-whole, undefined,
excluded, capped, unknown, loading, and failed collapsed into
percents, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RTO1 | Manager verdict adopting this ratio process | Manager, UI/UX |
| RTO2 | One ratio family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RTO3 | Identity, subject, numerator, denominator, inclusion and exclusion, window, unit, rounding, capping, zero-denominator and undefined, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| RTO4 | Subject identity, numerator, and denominator in words beside the ratio-bearing form, never a bare percent, multiplier, or meter | Frontend #1, QA |
| RTO5 | Declared, zero, one-to-one, above-whole, undefined, excluded, capped, unknown, loading, and failed ratio states named | Frontend #2, Backend |
| RTO6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RTO7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| RTO8 | Ratio labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RTO9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RTO10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next ratio, numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike,
alert, watchdog, schedule, failover, fallback, retry, escalation,
on-call, backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, numerator, denominator, inclusion and exclusion,
window, unit, rounding, capping, zero-denominator and undefined, freshness,
evidence gaps, and change apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index update
remains last, after a recount.
