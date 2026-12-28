# Estimate process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (estimate presentation,
naming, estimate variants, subject/basis/window/range/
precision/state presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every approximate value shown to an operator where the exact
value is unknown, unmeasured, or not directly countable: a
suggested or hint coefficient, a computed overhead or share
ratio, an average or score standing in for a distribution, a
roughly-halved throughput, an expected downtime, and a
server-wide figure said to estimate a whole from a part. It
is distinct from the measurement process, which governs the
claim of an observed number; from the inference process,
which governs what conclusion may be drawn about the present
from evidence; and from the prediction process, which
governs claims about a future time. Estimate governs how
close a shown number may claim to be, on what basis and
window, with what range and precision, and when it must be
named approximate rather than exact. It changes no surface,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Estimate presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared estimate treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Estimate identity, subject, basis, window, range, precision, thresholds, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the estimated value, the basis and
window it rests on, the range or precision it may claim,
and the time it was computed; UI/UX states how that claim is
presented, named, and reached. Neither may invent the
other's half: an estimate never states a value, a range, a
precision, or a basis Backend did not publish, and no
coefficient, ratio, average, or score is derived from a
browser ratio, a browser percentage, or a rounding habit
that makes an approximation read as an exact count.

## 2. Estimate on merged `dev` today

No estimate component ships, and approximation is rebuilt
per surface under competing words. Across the eleven panel
script, markup, and style files checked, `estimate` appears
once, `estimated` and `median` and `percentile` are all
zero, while `suggested` appears 20 times, `coefficient` 17,
`roughly` 4, `expected` 9, `avg` 34, `average` once,
`confidence` twice, and `forced-colors` zero; whether a
number is a counted byte, a computed ratio, a suggested
multiplier, an average over an unnamed window, or a score
is carried by adjacency, local labels, and decimal places,
and no surface names subject, basis, window, range, and
precision together beside the value it colours.

The billing coefficient is the fullest grammar and still
local. The report honestly separates real bytes from
multipliers — "Every number is a real byte; no coefficient
is ever applied" (`meshtabs.js:325`) and billable download
is named as wire bytes received on the Iran side
(`meshtabs.js:326`) — the honest exception proving exact
and suggested can be told apart. Yet the same row prints
the overhead ratio, the price-coefficient hint, and the
suggested coefficient each to three decimals
(`meshtabs.js:3841-3843`), so a ratio computed from
today's bytes, a hint, and a suggestion wear one precision
and one column shape, an unreported value is a bare dash,
and no basis, window, sample, or range stands beside any
of the three. The tunnel overhead tip honestly calls
itself "a computed ratio, never a coefficient applied to
bytes" and names zero payload as undefined
(`meshtabs.js:89-90`), yet that ratio renders to two
decimals in one surface (`meshtabs.js:1654`) and three in
the billing table (`meshtabs.js:3841`), so precision is a
surface habit, not a declared property of the estimate.

The rough throughput is the second grammar, an
approximation carried by an adverb. The mux hint honestly
says it "roughly halves throughput (measured 460 against
1010 Mbit)" (`index.html:2638`, `app.js:701`) — proving a
measured basis can be named beside a rough claim — yet the
same sentence is the whole declaration: one past
measurement on one named server stands in for every
operator's tunnel, no range, window, or date is stated,
and the identical hardware warning beside it is exact
while the number is not, so the operator cannot tell which
half of the hint to trust. The one `estimate` in the panel
is a dictionary string, "Server-wide estimate (whole
server, not Matrix only)" (`i18n-fa.js:3579`), with no
call site naming what part was counted, what whole it
stands for, or how far off it may be.

The average and the score are the third grammar, a
distribution collapsed to one number. Link history
honestly names its sample count beside average, maximum,
and up percentage (`app.js:5509`) — proving a window can
be stated — yet the average is computed in the browser
over returned points, an absent history is `n/a`, and the
fleet footer prints a rounded average latency or a bare
dash (`app.js:9170`) with no window, sample, or spread
beside it. The doctor honestly withholds its score on a
fresh install (`app.js:8279-8288`), yet the score and
rating then print with no evidence list, weighting, or
threshold beside the number, and the method board prints
a bare score cell or a dash (`app.js:10444`) while
honestly refusing to turn historical rows into a current
recommendation (`app.js:10359-10367`); a mean, a maximum,
a weighted score, and a character-count password score
(`app.js:4746-4755`) are one numeric shape.

Expected duration is the fourth grammar, an estimate
wearing a promise. The update review honestly names
"Expected downtime" beside the target version
(`app.js:5268`, `5300`) — proving an expected value can be
labelled — yet the value is the hardcoded sentence "A few
seconds while the panel restarts", with no basis, range,
or past duration beside it, and the same words serve every
server and every version. The volume meter honestly names
used volume, quota, reset date, and counted-since date
(`app.js:8706`), yet its warning is a browser-side 90% of
quota and its speed meter warns at a browser-side 95% of
the rate cap, so an exact count, a browser percentage, and
an unnamed exhaustion estimate are one badge. `title=`
appears 113 times across the checked files, with no
declared rule for which signal an estimate uses.

## 3. The estimate contract

- **An estimate must earn its approximation.** An estimate
  is presented only when it names a real, Backend-published
  subject, the estimated value, the basis and window it
  rests on, the range or precision it may claim, and a
  manager verdict records why that variant, rather than an
  exact count, a measurement, or direct labelling, carries
  the meaning. An estimate never creates a value, a range,
  a precision, a threshold, or an eligibility Backend did
  not publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  an estimate alone. Inventing an estimate dialect per
  section, and calling a computed ratio, a suggested
  coefficient, or a hardcoded sentence the same claim
  without a published basis, are forbidden.
- **One family, named variants, declared semantics.**
  Estimate is exactly one of: coefficient estimate (a
  suggested or hint multiplier, basis and non-application
  named); ratio estimate (a computed share or overhead,
  numerator, denominator, and window named); aggregate
  estimate (an average or score over a named window,
  sample and spread named); rough-effect estimate (an
  approximate effect of a setting, measured basis and
  range named); or whole-from-part estimate (a server-wide
  or fleet figure from a counted part, coverage named).
  Each variant states its subject, basis, window, range or
  precision, and computation age in the same declaration
  and is never a second toast, badge, or bare decimal in
  estimate clothing.
- **Estimated, exact, and unestimated are three facts.**
  Estimated is a value with its basis and range, exact is
  a counted value named as counted, and unestimated is a
  subject with no claim; each is named in words and never
  collapsed into one dash, badge, or absence. A suggested
  coefficient is never an applied coefficient, a computed
  ratio is never a counted byte, an average is never the
  distribution, a score is never its evidence, an estimate
  from stale or partial data is never complete, and an
  estimate never masks down, cut, expired, or not-serving
  — those facts are named beside it.
- **Subject, basis, window, and range are stated in words,
  never a bare decimal.** Every estimate names its subject,
  basis, window, range or precision, and computation age
  in FA and EN beside the value, not only in a toast or
  report after it ("estimate: suggested coefficient 1.250,
  from today's wire-to-payload ratio, not applied"), and
  any badge only reinforces the word. Subject, basis,
  window, range, precision, thresholds, denominator, and
  eligibility are Backend facts and are never decided by a
  browser ratio, a browser percentage, a hardcoded day
  count, or a rounding habit; `title` alone is never the
  estimate.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable estimate, basis, window, or
  coverage is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently swallowed
  fetch; a failed read names the failure and the retry and
  never leaves a stale estimate dressed as current, and a
  cached estimate shown before a fresh read is never shown
  as fresh. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — inline value with its declaration,
  table cell with its column declaration, or read-only
  summary — with its keyboard model stated once; the same
  estimate is never three decimals on one surface and two
  on another without a verdict recording why. Re-estimating
  states whether it replaces the shown value immediately,
  on completion, or on expiry, what evidence it re-reads,
  and what stop does, before the operator commits; acting
  on an estimate confirms with focus on Cancel and names
  the estimate it acts on.
- **Precision and absence keep their meaning.** Estimated,
  exact, unestimated, undefined, not applicable, partial,
  stale, and unreported are different facts, each named in
  words; none is encoded only as an empty field, a missing
  row, a bare dash, or a default the browser supplies.
  Declared precision is part of the estimate: card, table,
  chart, and copied report carry one value at one declared
  precision, rounding never turns an unreported value into
  zero or a small value into a verdict, and a value below
  display precision is named as such, not printed as
  exact.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, value, basis,
  window, range, precision, computation time, and state; a
  coefficient names whether it is applied, a ratio names
  its numerator and denominator, an aggregate names its
  sample and spread, a whole-from-part estimate names its
  coverage, and a secret beside an estimate is never
  estimate text. An estimate is never auto-applied;
  acting on it is a separate, confirmed operator action.
- **Type and colour come from tokens only.** Estimate text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Estimated, exact, unestimated,
  warning, and critical states are never carried by accent
  colour, badge, dot, ring, or glyph alone; the state
  reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical estimate values stay one
  token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses estimated
  and exact, numerator and denominator, Iran and foreign,
  inside and outside the tunnel, or download and upload.
  Fixed agent order under D4 is never re-sorted by an
  estimate or a score.
- **An estimate keeps its identity and actions.** Each
  estimate names its subject in words, its basis, window,
  and range are stated beside it and never by colour or
  glyph alone, and any action inside or beside an estimate
  is a real control keeping the 32px fine-pointer and 44px
  touch floors. No estimate option, subject, or exact value
  is reachable only by hover or `title`.
- **Size and survival are declared.** An estimate wraps
  with its surface without clipping subject, basis, window,
  range, precision, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating estimate is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In
  forced-colors, estimate identity and state survive in
  system colours and words; under reduced-motion, estimate
  changes still without moving content or implying a fresh
  value that did not happen.

## 4. Proposal gate

Every estimate change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why an
exact count, a measurement, or direct labelling cannot
carry the meaning as well; the estimate identity, subject,
value, basis, window, range, precision, computation time,
computation age, and coverage semantics as published by
Backend, including what happens on failure, refusal, full,
expiry, and rollback and when the estimate takes effect;
the variant and its presentation pattern and
estimated/exact/unestimated rule; the surfaces and sections
affected; the estimate and call-site denominator counted
on merged `dev` before the change, script-injected markup
included; estimate wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing an estimate to fake an
exact count, hide a pending change, widen precision
silently, or carry state is forbidden. No data, threshold,
or effect is invented here; an unproven estimate stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Estimate proof, every change

Proof is per surface, never per estimate in isolation, in
FA and EN, light and dark.

- Every estimate actually takes effect with its declared
  variant and semantics: the declared subject, basis,
  window, range, precision, and computation age are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- The estimate is announced with its subject and scope;
  estimated, exact, and unestimated read in words, and
  empty, loading, and failed states are named, never an
  exact value, a bare dash, a hidden hint, or a silently
  swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  estimated/exact, sent/received, numerator/denominator, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, basis,
  value, window, range, computation age, consequence, or
  action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  estimate; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; estimate controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and an
  estimate change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, estimate
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never estimate acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared estimate
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-estimate** — after the merge wave, affected tallies are
   re-estimated on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Estimate state and empty text
  follow the same rule; no estimate or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An estimate inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No estimate change waives either gate; a
  destructive action beside an estimate still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no estimate labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection estimate pattern is
  introduced under D1.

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
| SC9 copy keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into
one estimate score. An estimate change names the single
denominator it moves; moving a tally requires merged evidence
re-estimated on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, basis, and identity in words, C4 estimate,
transitions, and named states stated, C5 direction and values
honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, basis and identity,
estimate and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries a suggested coefficient at three decimals
with no basis or window beside it, an overhead ratio at two
decimals on one surface and three on another, a roughly
halved throughput from one past measurement, an average and
a score with no spread or weighting beside them, and an
expected downtime that is a hardcoded sentence, with unknown,
loading, and failed collapsed into dashes, absence, or
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| EST1 | Manager verdict adopting this estimate process | Manager, UI/UX |
| EST2 | One estimate family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| EST3 | Subject, basis, window, range, precision, computation age, and denominator declared for every variant, FA and EN | Frontend #1, Backend |
| EST4 | Subject identity, basis, window, and range in words beside the value, never a bare decimal | Frontend #1, QA |
| EST5 | Unknown, loading, and failed estimate states named | Frontend #2, Backend |
| EST6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| EST7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| EST8 | Estimate state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| EST9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| EST10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next coefficient, ratio, aggregate,
rough-effect, or whole-from-part change so variant, subject,
basis, window, and range apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
