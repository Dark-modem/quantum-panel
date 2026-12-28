# Approximation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (approximation
presentation, naming, approximation variants,
subject/exact-value/rounding-mode/unit-scale/precision/
state presentation, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every known value shortened for display:
a byte count scaled to KB/MB/GB, a rate or latency rounded
to a declared precision, a share or loss rounded to a whole
percent, a duration or age bucketed to minutes, hours, or
days, and a chart axis or tick label thinned to fit. It is
distinct from the estimate process, which governs a value
that is itself uncertain because the exact value is
unknown; from the measurement process, which governs the
claim of an observed number; and from the truncation
process, which governs text cut to fit. Approximation
governs how a value the panel already knows exactly may be
shortened, by what rounding mode and unit scale, at what
precision, and where the exact value stays reachable. It
changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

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
| Approximation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared approximation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Approximation identity, subject, exact value, unit basis, rounding semantics, thresholds, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the exact value, its unit basis, and
the semantics a shortened form must preserve; UI/UX states
how that shortening is presented, named, and reached.
Neither may invent the other's half: an approximation never
states an exact value, a unit basis, or a threshold Backend
did not publish, and no rounding mode, decimal count, or
bucket boundary is chosen per surface in a way that makes a
shortened value read as the exact count.

## 2. Approximation on merged `dev` today

No approximation component ships, and shortening is rebuilt
per surface under competing formatters. Across the eleven
panel script, markup, and style files checked, `approx`
appears twice — both a chart tick-spacing variable, never
an operator-facing word (`app.js:2882`) — `approximately`
and `humanize` and `toPrecision` are all zero, `roughly`
appears 4 times, while `Math.round` appears 95 times,
`Math.floor` 25, `Math.ceil` 16, `toFixed` 133,
`toLocaleString` 13, `Intl.NumberFormat` once, and
`forced-colors` zero; whether a shown number is exact,
rounded half-up, floored, ceiled, scaled by 1024, scaled by
1000, or bucketed is carried by adjacency, local labels,
and decimal places, and no surface names subject, exact
value, rounding mode, unit basis, and precision together
beside the value it colours.

The byte formatters are the fullest grammar and still
local. One honestly keeps an unreported value unknown
rather than zero (`app.js:2564-2570`, `8611`) and one
tooltip honestly prints the exact locale-grouped byte count
beside its shortened form (`meshtabs.js:1814-1815`) — the
honest exceptions proving exact and shortened can stand
together. Yet the same quantity is shortened by at least
five dialects: a 1024-based one-decimal formatter
(`app.js:2564-2577`), a decimal 1000-based two-decimal
formatter that reads an unreported value as zero
(`app.js:8669-8675`), a second pair of same-named 1024-based
formatters in a later scope that read an invalid value as
zero (`app.js:12100-12113`), a threshold formatter that
drops to whole GB above 100 and whole MB below 1 GB
(`app.js:12168-12175`), and an agent-tab formatter whose
decimals vanish at 100 (`meshtabs.js:360-366`), so one
exact byte count wears different values, different unit
bases, and different zero meanings depending on which
surface shortens it, and no surface declares its basis or
keeps the exact value reachable beside the short form.

The rounded percent is the second grammar, a share
collapsed to a whole number. The cluster table, map, and
inspector honestly name the share beside the member
(`app.js:11104`, `11692`, `11807`), yet each rounds it to a
whole percent in the browser, so a member carrying a real
0.4% share and a member carrying nothing are one `0%`, the
table prints a bare dash for a zero share while the
inspector prints `0%` for the same member (`app.js:11104`
versus `11807`), and the share bar keeps one decimal in its
width while its `title` rounds to whole (`app.js:11085`),
so the precise form exists only where no operator reads it.
Doctor loss rounds to a whole percent beside received/sent
(`app.js:8361`) while jitter beside it keeps two decimals
(`app.js:8362`) and benchmark cells keep two decimals
(`app.js:10219`), so 0.4% loss reads as no loss at a
precision chosen by surface habit, not declared meaning.

The bucketed duration and age are the third grammar, time
shortened by two rounding modes. Agent last-seen honestly
names its column in FA and EN and renders a relative age
beside the status badge (`meshtabs.js:306`, `2838`), yet
that age floors to minutes, hours, and days
(`meshtabs.js:386-394`) while the update age rounds to the
nearest minute or hour (`app.js:4930-4936`), so 89 seconds
is one minute on one surface and the same bucket boundary
means different ages on another, and `just now` covers
everything under 60 seconds on both. Uptime honestly names
host and panel separately (`app.js:3478-3480`), yet its
formatter drops seconds entirely and prints `0m` for any
uptime under a minute (`app.js:2585-2591`), and the same
dropping formatter is duplicated in the agent tabs
(`meshtabs.js:370-377`), so a just-restarted panel and a
59-second panel are one reading with no exact duration
beside either.

The axis and locale formatters are the fourth grammar, the
honest exceptions that stay local. The chart axis honestly
shares the unit of its top gridline with at most one decimal
and none when whole, and says so in its comment
(`app.js:2580-2584`); the doctor duration honestly uses
`Intl.NumberFormat` with a locale unit and one fraction
digit (`app.js:8306`) — the panel's only such call — and
connection tracking honestly prints exact locale-grouped
counts (`app.js:5823`). Yet no other surface inherits the
declared axis rule, the locale unit, or the exact grouping,
magnitude-dependent decimals appear without declaration
(`app.js:8676-8679`, `5810`), and a zero buffer is a bare
dash while a zero share is `0%` and a zero uptime is `0m`.
`title=` appears 113 times across the checked files, with
no declared rule for which signal an approximation uses.

## 3. The approximation contract

- **An approximation must earn its shortening.** A value is
  shortened only when it names a real, Backend-published
  subject and exact value, the rounding mode, unit basis,
  and precision it applies, and a manager verdict records
  why that variant, rather than the exact value or direct
  labelling, carries the meaning. An approximation never
  creates an exact value, a unit basis, a threshold, or an
  eligibility Backend did not publish, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by an approximation alone.
  Inventing a formatter dialect per section, and calling a
  1024-scaled value, a 1000-scaled value, and a bucketed
  age the same claim without a declared basis, are
  forbidden.
- **One family, named variants, declared semantics.**
  Approximation is exactly one of: scaled-unit
  approximation (bytes or rate scaled to a named unit,
  basis and precision named); rounded-value approximation
  (latency, loss, share, or coefficient rounded by a named
  mode to a named precision); bucketed-time approximation
  (duration or age in named buckets, boundary rule named);
  axis approximation (chart tick or gridline labels, shared
  unit and thinning rule named); or exact-beside-short
  approximation (exact value and short form together,
  coverage named). Each variant states its subject, exact
  value, rounding mode, unit basis, and precision in the
  same declaration and is never a second toast, badge, or
  bare decimal in approximation clothing.
- **Approximate, exact, and unreported are three facts.**
  Approximate is a shortened form of a known exact value,
  exact is the value itself named as exact, and unreported
  is a subject with no value; each is named in words and
  never collapsed into one dash, zero, badge, or absence. A
  rounded zero is never a measured zero, a small share
  rounded to `0%` is never no share, a floored age is never
  the exact age, a scaled value is never its byte count,
  and an approximation never masks down, cut, expired, or
  not-serving — those facts are named beside it.
- **Subject, exact value, and mode are stated in words,
  never a bare decimal.** Every approximation names its
  subject, rounding mode, unit basis, and precision in FA
  and EN beside the value, and keeps the exact value
  reachable in words, not only in a tooltip or report after
  it ("share: about 0%, exact 0.4%, rounded to whole
  percent"), and any badge only reinforces the word.
  Subject, exact value, unit basis, thresholds,
  denominator, and eligibility are Backend facts and are
  never decided by a browser formatter, a browser
  percentage, a hardcoded bucket, or a decimal habit;
  `title` alone is never the approximation.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable value, exact form, or unit
  basis is named in words and never a bare dash, a hidden
  hint, an empty status, a zero the browser supplies, or a
  silently swallowed fetch; a failed read names the failure
  and the retry and never leaves a stale approximation
  dressed as current, and a cached approximation shown
  before a fresh read is never shown as fresh. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — inline short form with its exact
  value reachable, table cell with its column declaration,
  or axis label with its shared unit — with its keyboard
  model stated once; the same value is never one decimal on
  one surface, two on another, and whole on a third without
  a verdict recording why. Re-shortening states whether it
  replaces the shown value immediately, on completion, or
  on expiry, what evidence it re-reads, and what stop does,
  before the operator commits; acting on an approximation
  confirms with focus on Cancel and names the exact value
  it acts on.
- **Precision and absence keep their meaning.**
  Approximate, exact, unreported, undefined, not
  applicable, partial, stale, and below-precision are
  different facts, each named in words; none is encoded
  only as an empty field, a missing row, a bare dash, a
  zero, or a default the browser supplies. Declared
  precision is part of the approximation: card, table,
  chart, and copied report carry one value at one declared
  precision and rounding mode, rounding never turns an
  unreported value into zero or a small value into a
  verdict, and a value below display precision is named as
  such, not printed as exact zero.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, exact value, unit
  basis, rounding mode, precision, and state; a scaled
  value names its basis, a rounded percent names its mode,
  a bucketed age names its boundary, an axis label names
  its shared unit, and a secret beside an approximation is
  never approximation text. An approximation is never
  auto-applied to a decision; acting on it is a separate,
  confirmed operator action on the exact value.
- **Type and colour come from tokens only.** Approximation
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Approximate, exact,
  unreported, warning, and critical states are never
  carried by accent colour, badge, dot, ring, or glyph
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical approximation values stay
  one token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses
  approximate and exact, numerator and denominator, Iran
  and foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never re-sorted
  by an approximated value.
- **An approximation keeps its identity and actions.** Each
  approximation names its subject in words, its mode, basis,
  and exact value are stated beside it and never by colour
  or glyph alone, and any action inside or beside an
  approximation is a real control keeping the 32px
  fine-pointer and 44px touch floors. No approximation
  option, subject, or exact value is reachable only by
  hover or `title`.
- **Size and survival are declared.** An approximation
  wraps with its surface without clipping subject, exact
  value, mode, basis, precision, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating approximation is
  a named variant with a keyboard-reachable path to the
  full declaration, never an omitted row alone. In
  forced-colors, approximation identity and state survive
  in system colours and words; under reduced-motion,
  approximation changes still without moving content or
  implying a fresh value that did not happen.

## 4. Proposal gate

Every approximation change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why the
exact value or direct labelling cannot carry the meaning as
well; the approximation identity, subject, exact value,
unit basis, rounding mode, precision, bucket boundary, and
coverage semantics as published by Backend, including what
happens on failure, refusal, full, expiry, and rollback and
when the approximation takes effect; the variant and its
presentation pattern and approximate/exact/unreported rule;
the surfaces and sections affected; the approximation and
call-site denominator counted on merged `dev` before the
change, script-injected markup included; approximation
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that
will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned,
not accepted. Repurposing an approximation to fake an exact
count, hide a pending change, widen precision silently, or
carry state is forbidden. No data, threshold, or effect is
invented here; an unproven approximation stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Approximation proof, every change

Proof is per surface, never per approximation in isolation,
in FA and EN, light and dark.

- Every approximation actually takes effect with its
  declared variant and semantics: the declared subject,
  exact value, rounding mode, unit basis, and precision are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The approximation is announced with its subject and
  scope; approximate, exact, and unreported read in words,
  and empty, loading, and failed states are named, never an
  exact value, a bare dash, a supplied zero, a hidden hint,
  or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  approximate/exact, sent/received, numerator/denominator,
  or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, exact
  value, mode, basis, precision, consequence, or action
  control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  approximation; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; approximation
  controls are reachable by keyboard with effect announced,
  a destructive edit confirms with focus on Cancel, and an
  approximation change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  approximation transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never approximation acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   approximation treatment and the pilot surface in one
   pull request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62
  keys, adds `tuNoVitals` with the approved #200 text, and
  removes the 29 dead keys only after proof of no
  consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Approximation state and empty text follow the same rule;
  no approximation or scope word is baked into markup in
  one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. An
  approximation inside that drawer follows this process,
  and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No approximation change waives either gate; a
  destructive action beside an approximation still confirms
  with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no approximation
  labels a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection approximation
  pattern is introduced under D1.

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

Unlike denominators are never added, averaged, or turned
into one approximation score. An approximation change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, exact value, and identity in words, C4
approximation, transitions, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, exact value and
identity, approximation and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries five byte-formatter dialects on two unit
bases, a real share rounded to `0%` beside a dash for the
same member, loss rounded whole beside two-decimal jitter,
an age floored on one surface and rounded on another, and
an uptime that drops seconds to `0m`, with unknown,
loading, and failed collapsed into dashes, supplied zeros,
absence, or swallowed reads and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| APR1 | Manager verdict adopting this approximation process | Manager, UI/UX |
| APR2 | One approximation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| APR3 | Subject, exact value, unit basis, rounding mode, precision, and denominator declared for every variant, FA and EN | Frontend #1, Backend |
| APR4 | Subject identity, mode, basis, and exact value in words beside the short form, never a bare decimal | Frontend #1, QA |
| APR5 | Unknown, loading, and failed approximation states named | Frontend #2, Backend |
| APR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| APR7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| APR8 | Approximation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| APR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| APR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next scaled-unit, rounded-
value, bucketed-time, axis, or exact-beside-short change so
variant, subject, exact value, mode, and basis apply from
the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
