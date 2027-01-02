# Tolerance process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (tolerance presentation,
naming, tolerance variants, subject/value/band/direction/
state presentation, keyboard and touch behaviour, and
visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs every known value,
verdict, or action judged against an allowed band: a
doctor badge inside or outside its loss, jitter, and RTT
bands, a volume or rate meter approaching its limit, a
watchdog counting consecutive fails toward its alert
threshold, an alert gap tolerating flapping, a chart peak
held by hysteresis, and a certificate inside its renewal
window. It is distinct from the accuracy process, which
governs closeness to the truth; from the threshold and
limit processes, which govern the boundary and the cap
themselves; from the rounding process, which governs
movement of the shown value; and from the hysteresis and
fairness concerns inside other processes. Tolerance
governs the allowed deviation around a boundary: how
wide the band is, which side is inside, whether the
boundary itself counts, how long or how often a crossing
must persist before it acts, and what returning inside
requires. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged
`dev` evidence counts.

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
| Tolerance presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared tolerance treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Tolerance identity, subject, value, band width, direction, boundary inclusion, persistence and recovery semantics, thresholds, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the exact value, the band and its
direction, whether the boundary counts, and the
persistence or recovery rule a crossing is judged by;
UI/UX states how inside, at-boundary, and outside are
presented, named, and reached. Neither may invent the
other's half: tolerance never states a band, a grace, or
a persistence Backend did not publish, and no surface
presents a value inside its band as healthy, or outside
it as failed, in a way another surface contradicts.

## 2. Tolerance on merged `dev` today

No tolerance component ships, and the allowed band is
rebuilt per surface under competing boundary habits.
Across the nine panel script, markup, and style files
checked, `tolerance` and `tolerant` appear zero times and
`threshold` eight, while `limit` appears 116 times,
`above` 25, `below` 38, `within` 13, `hysteresis` once,
and `forced-colors` zero; whether a value is inside its
band, exactly on the boundary, outside it briefly, or
outside it persistently is carried by adjacency, local
labels, and badge colour, and no surface names subject,
exact value, band, direction, and persistence rule
together beside the verdict it colours.

The doctor badge is the fullest grammar and still local.
It honestly separates not tested, no reply, and a
measured value, prints loss beside its received/sent
count, and judges the exact loss, jitter, and RTT
against named bands — loss above 15 high, loss above 2
or jitter above 25 unstable, RTT above 250 high latency
(`app.js:8361-8372`) — so the verdict rests on unrounded
values. Yet no surface names those bands beside the
badge, loss prints whole so 2.4% reads `2%` under an
Unstable badge, exactly 2, 15, 25, or 250 is inside by a
strict-greater rule no word states, and one run outside
the band and a link persistently outside it wear one
badge with no persistence or recovery word.

The limit meters are the second dialect, approach
without a declared band. The volume meter honestly names
its state in words — cut, 90% of the volume used,
limited, unlimited — and judges the exact percent at 90
and 100, while the rate meter warns at 95 (`app.js:8694`,
`8702`, `8705`), so approach, exhaustion, and headroom
are distinct facts. Yet the 90 and 95 approach bands are
nowhere declared beside the meters, the meter width
claims one decimal beside a whole-percent label, a value
at exactly 90 or 95 warns by a greater-or-equal rule the
doctor badge does not share, and no surface names how
long above the band, or how far back inside, clears the
warning, so a momentary spike and sustained saturation
are one meter.

The watchdog and alert gap are the third dialect,
persistence counted in one place and timed in another.
The watchdog honestly prints consecutive fails against
its threshold (`app.js:7667`) beside a labelled alert
threshold (`index.html:2798`), and external alerts
honestly state their contract — only state changes, a
minimum gap per link so flapping cannot spam, the first
reading after restart only a baseline (`index.html:3328`)
— with the gap itself an operator field
(`index.html:3334`). Yet the threshold falls back to 2 in
the browser when unreported, the gap is silently
re-defaulted to 120 seconds when empty (`app.js:5517`,
`5524`), no surface names a suppressed alert, a crossing
inside the gap, or what recovery inside the band
requires, so armed, suppressed, and unreadable are one
form and a tolerated flap and a missed outage are one
silence.

The chart peak and certificate window are the fourth
dialect, hysteresis and approach as private rules. The
chart honestly holds its stored peak until a new point
exceeds it by two percent, and says so in its comment
(`app.js:2786-2788`), and the certificate card honestly
names domain, source, expiry, and days left and calls
renewal the next action as expiry approaches
(`app.js:8046-8069`). Yet the two-percent band is a code
comment no operator inherits, the certificate dot turns
offline below 15 days while its toast names a 30-day
rule, exactly 15 days is inside by a strict-less rule no
word states, and no surface names the band, its
direction, or the recovery that clears it, so a held
peak, a stale peak, and a real new peak are one line.
`title=` appears 99 times across the checked files.

## 3. The tolerance contract

- **Tolerance must earn its band.** A value is presented
  as inside, at, or outside an allowed band only at a
  strength that names a real, Backend-published subject,
  exact value, band, and direction, and a manager verdict
  records why that variant, rather than the raw value or
  direct labelling, carries the meaning. Tolerance never
  creates a band, a grace, a persistence count, or an
  eligibility Backend did not publish, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by a band position alone.
  Presenting a tolerated crossing as no crossing, and a
  single outside reading as a settled failure, are
  forbidden.
- **One family, named variants, declared semantics.**
  Tolerance is exactly one of: band tolerance (a value
  with its published band, direction, and boundary rule
  named); approach tolerance (a value with its warning
  band before the limit named); persistence tolerance (a
  crossing with its required count or duration named);
  recovery tolerance (a return inside with its clearing
  rule named); or hysteresis tolerance (separate enter
  and leave bands, both named). Each variant states its
  subject, value, band, and rule in the same declaration
  and is never a second toast, badge, or bare percent in
  tolerance clothing.
- **Inside, at-boundary, and outside are three facts.** A
  value inside its band, a value exactly on the boundary,
  and a value outside it are each named in words and
  never collapsed into one dash, zero, badge, dot, or
  absence. At-boundary is never dressed as safely inside
  or as failed without the published inclusion rule, a
  tolerated crossing is never proof nothing crossed, and
  tolerance never masks down, cut, expired, or
  not-serving — those facts are named beside it.
- **One quantity, one band.** The same subject keeps one
  declared band, direction, and boundary rule on card,
  table, chart, meter, tooltip, and copied report, or
  the difference is a declared variant with its band and
  rule named in words where the values are compared. A
  strict-greater badge beside a greater-or-equal meter, a
  15-day dot beside a 30-day toast, and a held peak
  beside an unheld twin are forbidden without that
  declaration; `title` alone is never the tolerance.
- **Crossings are judged on the exact value, and say so.**
  A verdict, warning, suppression, or eligibility test
  runs on the exact Backend value against its published
  band, never on the printed or rounded form, and the
  surface names that order — and the persistence or
  recovery rule — in words where a rounded label could
  appear to contradict the state. A band, its direction,
  its boundary inclusion, and its persistence count are
  Backend facts and are never decided by a browser
  percent, a meter width, a fallback threshold, or a
  decimal habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable value, band, or rule is named
  in words and never a bare dash, a hidden hint, an
  empty status, a threshold the browser supplies, or a
  silently swallowed fetch; a failed read names the
  failure and the retry and never leaves a stale inside
  verdict dressed as current, and a cached value shown
  before a fresh read is never shown as fresh. State
  text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — inline value with its band
  reachable, meter with its approach band declared, or
  verdict card with its persistence and recovery — with
  its keyboard model stated once; the same value is never
  inside on one surface, at-boundary on another, and
  absent on a third without a verdict recording why.
  Re-checking states whether it replaces the shown
  verdict immediately, on completion, or on expiry, what
  evidence it re-reads, and what stop does, before the
  operator commits; acting on an outside-band verdict
  confirms with focus on Cancel and names the band and
  persistence it acts on.
- **A band is a promise kept in words.** A band, gap, or
  persistence count is never widened, narrowed, or
  re-based without the old and new bands both named in
  words before the change; a minimum gap is declared
  with the alerts it suppresses, an empty or invalid band
  field is refused in words, never parsed as zero, off,
  or a default, and a suppressed crossing is a named
  state, never a silent absence. Declared tolerance is
  part of the value: card, table, chart, meter, and
  copied report carry one value against one declared
  band, and tolerance never turns an unreported value
  into a verdict or a tolerated flap into health.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, value, band,
  direction, boundary rule, persistence or recovery rule,
  and state; a band value names its band, an approach
  value names its warning band, a persistence verdict
  names its count, a hysteresis value names both bands,
  and a secret beside a tolerated value is never
  tolerance text. Tolerance is never auto-applied to a
  decision; acting on it is a separate, confirmed
  operator action on the exact value and band.
- **Type and colour come from tokens only.** Tolerance
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Inside,
  at-boundary, outside, warning, and critical states are
  never carried by accent colour, badge, dot, ring, or
  glyph alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical tolerance values stay
  one token isolated in `<bdi>` under Q4, subject and
  scope words stay with them, and no mirroring reverses
  inside and outside, above and below, numerator and
  denominator, Iran and foreign, inside and outside the
  tunnel, or download and upload. Fixed agent order
  under D4 is never re-sorted by a band position.
- **Tolerance keeps its identity and actions.** Each
  shown value or verdict names its subject in words, its
  band, direction, and rule are stated beside it and
  never by colour or glyph alone, and any action inside
  or beside a tolerated value is a real control keeping
  the 32px fine-pointer and 44px touch floors. No
  tolerance option, subject, or exact value is reachable
  only by hover or `title`.
- **Size and survival are declared.** A tolerated value
  wraps with its surface without clipping subject, value,
  band, direction, rule, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating tolerance
  surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row
  alone. In forced-colors, tolerance identity and state
  survive in system colours and words; under
  reduced-motion, tolerance changes still without moving
  content or implying a crossing that did not happen.

## 4. Proposal gate

Every tolerance change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why the
raw value or direct labelling cannot carry the meaning as
well; the tolerance identity, subject, value, band,
direction, boundary inclusion, and persistence or
recovery rule, and
coverage semantics as published by Backend, including
what happens on failure, refusal, full, expiry, and
rollback and when the tolerance takes effect; the variant
and its presentation pattern and inside/at-boundary/outside
rule; the surfaces and sections affected; the tolerance
and call-site denominator counted on merged `dev` before
the change, script-injected markup included; tolerance
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned,
not accepted. Repurposing tolerance to fake headroom,
hide a crossing, widen a band silently, cross a
boundary, or carry state is forbidden. No data, value,
band, rule, or effect is invented here; an unproven
tolerance stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Tolerance proof, every change

Proof is per surface, never per tolerance in isolation, in
FA and EN, light and dark.

- Every tolerance actually takes effect with its declared
  variant and semantics: the declared subject, value,
  band, direction, and rule are present at
  that call site, verified in the rendered layout, not
  assumed from the control name.
- The tolerance is announced with its subject and scope;
  inside, at-boundary, and outside read in words, and empty,
  loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied
  zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: values just
  inside, at, and just outside each band boundary and
  persistence count render the declared state, verdict, and
  label, and one quantity keeps one band wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no inside/outside, sent/received, numerator/denominator,
  or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, value,
  band, direction, rule, consequence, or action
  control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  tolerance; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; tolerance controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and an
  tolerance change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  tolerance transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never tolerance acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared tolerance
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
  Tolerance state and empty text follow the same rule; no
  tolerance or scope word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. An
  accurate value inside that drawer follows this process,
  and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No tolerance change waives either gate; a
  destructive action beside an accurate value still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no tolerance
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection tolerance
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
into one tolerance score. An tolerance change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, method, basis, and identity in words,
C4 tolerance, transitions, and named states stated, C5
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
is the only pass; family and semantics, band and direction
and identity, tolerance and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries doctor-badge, approach-meter,
persistence-count, and private-band dialects with no
declared band or boundary rule, a badge whose bands are
unnamed beside a whole-percent label, meters whose 90
and 95 approach bands are undeclared, a watchdog
threshold and alert gap re-defaulted in the browser,
and a chart peak and certificate window held by private
bands, with unknown, loading, and failed
collapsed into dashes, absence, fallback
thresholds, or swallowed reads and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| TOL1 | Manager verdict adopting this tolerance process | Manager, UI/UX |
| TOL2 | One tolerance family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| TOL3 | Subject, value, band, direction, boundary rule, and persistence or recovery rule declared for every variant, FA and EN | Frontend #1, Backend |
| TOL4 | Subject identity, band, direction, and rule in words beside the shown form, never a bare percent or badge | Frontend #1, QA |
| TOL5 | Unknown, loading, and failed tolerance states named | Frontend #2, Backend |
| TOL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| TOL7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| TOL8 | Tolerance state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| TOL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TOL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next band, approach,
persistence, recovery, or hysteresis tolerance change
so variant, subject, value, band, direction, and rule
apply from
the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after
a recount.
