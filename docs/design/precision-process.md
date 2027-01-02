# Precision process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (precision presentation,
naming, precision variants, subject/source-resolution/
displayed-decimals/significant-figures/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every known value whose shown form claims
a fineness: a jitter printed to hundredths of a
millisecond, a loss printed whole, a coefficient printed
to thousandths, a rate whose decimals shrink as it grows,
a percent kept at one decimal on one surface and whole on
another, and an input whose step promises a resolution
the saved value may not keep. It is distinct from the
rounding process, which governs the direction a value
moves to a coarser step; from the approximation process,
which governs shortening a known value for display in
general; from the estimate process, which governs a value
that is itself uncertain; and from the measurement
process, which governs the claim of an observed number.
Precision governs how fine the shown form pretends to be:
how many decimals or significant figures are printed,
whether trailing zeros claim a resolution the source
never had, whether the same quantity keeps one fineness
across surfaces, and whether an input step, a meter
width, and a printed label agree. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Precision presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared precision treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Precision identity, subject, source resolution, accuracy semantics, thresholds, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the value, the resolution and
accuracy the source actually has, and the threshold a
printed form is judged against; UI/UX states how that
fineness is presented, named, and reached. Neither may
invent the other's half: precision never prints a decimal
the source did not earn, never states an accuracy Backend
did not publish, and no decimal count is chosen per
surface in a way that makes one quantity look measured
more finely in one section than in another.

## 2. Precision on merged `dev` today

No precision component ships, and fineness is rebuilt per
surface under competing decimal habits. Across the nine
panel script, markup, and style files checked, `precision`
appears zero times, `precise` once and never as an
operator-facing word — a chart comment about point
sequences (`app.js:2760`) — and `significant`, `accuracy`,
`resolution`, `tolerance`, and `toPrecision` are all zero,
while `toFixed` appears 133 times: 102 at one decimal, 17
at two, five at zero, three at three (all colour alpha,
never an operator value), and six with a computed digit
count, and `forced-colors` is zero; whether a shown
decimal was measured, computed, or merely formatted, and
whether a trailing zero claims a resolution or only fills
a column, is carried by adjacency, local labels, and
decimal places, and no surface names subject, source
resolution, displayed decimals, and accuracy together
beside the value it colours.

Magnitude-adaptive precision is the fullest grammar and
still local. The rate formatter honestly keeps more
decimals where the value is small — two below 10 Mbit/s,
one below 100, none above (`app.js:8676-8678`) — ping
honestly keeps one decimal under 10 ms and none above
(`app.js:7044`), the agent byte formatter drops its
decimal at 100 of a unit (`meshtabs.js:360-365`), and the
volume formatter prints two decimals in TB and GB, one in
MB, and whole KB (`app.js:8669-8674`), so significant
figures stay roughly constant as values grow. Yet no
surface declares that rule, the boundaries differ per
formatter, and the same quantity crossing a boundary
changes its printed fineness between polls with no word,
so 9.99 and 10.0 Mbit/s, or 99.9 and 100 MB, wear
different claims about the same measurement, and a reader
comparing two rows cannot tell whether fewer decimals
mean a coarser source or only a larger value.

Fixed decimals by surface habit are the second dialect,
fineness as costume. Doctor loss prints whole beside its
received/sent count while jitter beside it keeps two
decimals and min/max RTT keep one (`app.js:8361-8363`),
so 0.4% loss reads as no loss next to jitter claiming
hundredths of a millisecond. The benchmark table prints
loss, jitter, and RTT all at two decimals through one
helper (`app.js:10219`), so the same loss that is whole
in the doctor is hundredths in the benchmark. The billing
row prints overhead ratio, price hint, and suggested
coefficient all at three decimals (`meshtabs.js:3841-3843`)
although the coefficient an operator types steps by a
tenth (`wizard.js:116`), so a hint and a suggestion wear
thousandths no input can enter and no source declared.
Agent percent keeps one decimal (`meshtabs.js:368`) while
cluster share prints whole (`app.js:11104`), so one
percent quantity is ten times finer in one section than
in another, by habit, not by declared meaning.

Axis and locale precision are the honest exceptions that
stay local. The axis formatter honestly comments its rule
— at most one decimal and none when whole, sharing the
top gridline's unit (`app.js:2580-2584`) — and the doctor
duration honestly formats through `Intl.NumberFormat`
with a localised unit and at most one fraction digit
(`app.js:8306`), the panel's only such call, while
`toLocaleString` appears 13 times. Yet no other surface
inherits the declared axis rule, the localised unit, or
the fraction cap; trailing zeros elsewhere are kept by
`toFixed` without a word on whether `1.0` was measured to
a tenth or merely padded, whole values elsewhere drop
their decimals silently, and a meter width printed at one
decimal (`app.js:8700`) can sit beside a whole-percent
label for the same quantity, so geometry claims a
fineness the words beside it do not.

Input precision is a step without a saved-value promise.
The speed limit honestly steps by a tenth with a decimal
input mode (`index.html:3577`), the volume quota accepts
any step (`index.html:3586`), and the coefficient steps
by a tenth from 1.0 (`wizard.js:116`), so the field
declares a resolution before the operator types. Yet no
surface names the precision the saved value keeps, whether
a typed hundredth is stored, rounded, or refused, or why
one limit promises tenths and the next promises anything,
and the printed result returns at a formatter's decimals,
not the input's, so typed, saved, and shown precision are
three different claims with no word joining them.
`title=` appears 114 times across the checked files.

## 3. The precision contract

- **Precision must earn its decimals.** A value is printed
  only at a fineness that names a real, Backend-published
  subject, source resolution, and accuracy, and a manager
  verdict records why that variant, rather than the exact
  value or direct labelling, carries the meaning.
  Precision never creates a resolution, an accuracy, a
  threshold, or an eligibility Backend did not publish,
  never substitutes for a heading, caption, or empty
  state, and operational status is never carried by
  decimal places alone. Inventing a decimal count per
  section, and printing hundredths or thousandths the
  source never measured, are forbidden.
- **One family, named variants, declared semantics.**
  Precision is exactly one of: fixed-decimal precision (a
  named decimal count for a named quantity, source
  resolution named); magnitude-adaptive precision (decimals
  shrink at named boundaries so significant figures stay
  declared); significant-figure precision (a named figure
  count across magnitudes); axis precision (tick and label
  decimals declared once and shared); or input precision
  (step, saved resolution, and shown form declared
  together). Each variant states its subject, source
  resolution, displayed decimals or figures, and accuracy
  in the same declaration and is never a second toast,
  badge, or bare decimal in precision clothing.
- **Fine, coarse, and unreported are three facts.** A
  finely printed value claims a fine source, a coarsely
  printed value claims only its step, and unreported is a
  subject with no value; each is named in words and never
  collapsed into one dash, zero, badge, or absence. A
  trailing zero is never a measured zero, `0.00` is never
  proof of exactness, a whole percent is never proof the
  source was whole, and precision never masks down, cut,
  expired, or not-serving — those facts are named beside
  it.
- **One quantity, one fineness.** The same subject keeps
  one declared precision on card, table, chart, meter,
  tooltip, and copied report, or the difference is a
  declared variant with its boundary named in words where
  the values are compared. A loss whole in one section and
  hundredths in another, a percent at one decimal beside a
  whole share, and a coefficient typed in tenths and
  printed in thousandths are forbidden without that
  declaration; `title` alone is never the precision.
- **Thresholds are judged on the source, and say so.** A
  verdict, warning, or eligibility test runs on the exact
  Backend value at its published resolution, never on the
  printed decimals, and the surface names that order in
  words where the printed fineness could appear to
  contradict the state. A threshold, its denominator, and
  its comparison direction are Backend facts and are never
  decided by a browser percentage, a meter width, or a
  decimal habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable value, resolution, or accuracy
  is named in words and never a bare dash, a hidden hint,
  an empty status, a zero the browser supplies, or a
  silently swallowed fetch; a failed read names the
  failure and the retry and never leaves a stale fine
  value dressed as current, and a cached value shown
  before a fresh read is never shown as fresh. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — inline value with its resolution
  reachable, table cell with its column declaration, or
  axis label with its shared decimals — with its keyboard
  model stated once; the same value is never whole on one
  surface, one decimal on another, and two on a third
  without a verdict recording why. Re-printing at a new
  precision states whether it replaces the shown value
  immediately, on completion, or on expiry, what evidence
  it re-reads, and what stop does, before the operator
  commits; acting on a finely printed value confirms with
  focus on Cancel and names the exact value it acts on.
- **Input precision is a promise kept in words.** A typed
  value is never stored, rounded, truncated, or clamped
  to a different resolution without the typed, saved, and
  shown precisions all named in words before saving; a
  step is declared with the resolution it promises, an
  empty or invalid field is refused in words, never parsed
  as zero, off, or a default, and `step="any"` is a named
  variant, never a silent absence of rule. Declared
  precision is part of the value: card, table, chart, and
  copied report carry one value at one declared precision,
  and precision never turns an unreported value into
  `0.00` or a small value into a verdict.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, value, source
  resolution, displayed decimals, accuracy, and state; a
  fixed-decimal value names its count, an adaptive value
  names its boundaries, an axis label names its shared
  decimals, an input names its saved resolution, and a
  secret beside a precise value is never precision text.
  Precision is never auto-applied to a decision; acting on
  it is a separate, confirmed operator action on the exact
  value.
- **Type and colour come from tokens only.** Precision
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Fine, coarse,
  unreported, warning, and critical states are never
  carried by accent colour, badge, dot, ring, or glyph
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical precision values stay
  one token isolated in `<bdi>` under Q4, subject and
  scope words stay with them, and no mirroring reverses
  fine and coarse, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download and
  upload. Fixed agent order under D4 is never re-sorted
  by a finely printed value.
- **Precision keeps its identity and actions.** Each
  printed value names its subject in words, its source
  resolution, displayed decimals, and accuracy are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside a precise value is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No precision option, subject, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** A precise value
  wraps with its surface without clipping subject, source
  resolution, displayed decimals, accuracy, consequence,
  or actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a truncating
  precision surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, precision
  identity and state survive in system colours and words;
  under reduced-motion, precision changes still without
  moving content or implying a fresh value that did not
  happen.

## 4. Proposal gate

Every precision change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why the
exact value or direct labelling cannot carry the meaning
as well; the precision identity, subject, source
resolution, displayed decimals or significant figures,
accuracy, boundary, and coverage semantics as published by
Backend, including what happens on failure, refusal, full,
expiry, and rollback and when the precision takes effect;
the variant and its presentation pattern and
fine/coarse/unreported rule; the surfaces and sections
affected; the precision and call-site denominator counted
on merged `dev` before the change, script-injected markup
included; precision wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field
is returned, not accepted. Repurposing precision to fake a
finer measurement, hide a pending change, widen decimals
silently, cross a threshold, or carry state is forbidden.
No data, resolution, accuracy, or effect is invented here;
an unproven precision stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Precision proof, every change

Proof is per surface, never per precision in isolation, in
FA and EN, light and dark.

- Every precision actually takes effect with its declared
  variant and semantics: the declared subject, source
  resolution, displayed decimals, and accuracy are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- The precision is announced with its subject and scope;
  fine, coarse, and unreported read in words, and empty,
  loading, and failed states are named, never an exact
  value, a bare dash, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: values just
  below, at, and just above each magnitude boundary and
  each threshold render the declared decimals, verdict,
  and label, and one quantity keeps one fineness wherever
  it is compared.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no fine/coarse, sent/received, numerator/denominator,
  or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, source
  resolution, displayed decimals, accuracy, consequence,
  or action control is hidden, clipped, or pushed into
  page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the
  precision; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; precision controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  precision change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  precision transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never precision acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared precision
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Precision state and empty text follow the same rule; no
  precision or scope word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. A
  precise value inside that drawer follows this process,
  and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No precision change waives either gate; a
  destructive action beside a precise value still confirms
  with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no precision
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection precision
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
into one precision score. A precision change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, source resolution, and identity in
words, C4 precision, transitions, and named states stated,
C5 direction and values honest in FA/RTL and EN/LTR, C6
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
is the only pass; family and semantics, source resolution
and identity, precision and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries fixed, adaptive, axis, and input decimal
habits with no declared resolution, loss whole beside
two-decimal jitter and hundredths in the benchmark,
coefficients in thousandths no tenth-step input can enter,
percent at one decimal beside a whole share, magnitude
boundaries that change fineness between polls with no
word, and trailing zeros kept or dropped by formatter
habit, with unknown, loading, and failed collapsed into
dashes, supplied zeros, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PRC1 | Manager verdict adopting this precision process | Manager, UI/UX |
| PRC2 | One precision family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PRC3 | Subject, source resolution, displayed decimals, accuracy, and boundary declared for every variant, FA and EN | Frontend #1, Backend |
| PRC4 | Subject identity, resolution, and accuracy in words beside the printed form, never a bare decimal | Frontend #1, QA |
| PRC5 | Unknown, loading, and failed precision states named | Frontend #2, Backend |
| PRC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PRC7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| PRC8 | Precision state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PRC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PRC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next fixed-decimal,
magnitude-adaptive, significant-figure, axis, or input
precision change so variant, subject, source resolution,
displayed decimals, and accuracy apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
