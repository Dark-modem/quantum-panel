# Duration process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (duration presentation, naming,
duration variants, unit and precision presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every span shown to an operator — uptime, elapsed and took
time, latency, gap length, remaining and countdown time,
token and certificate lifetime, and fixed range windows.
It changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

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
| Duration presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared duration treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Span, start/end, eligibility and threshold semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each span measures, its start and end or its remaining-time
basis, and any threshold it carries; UI/UX states how that
span is presented, named, and reached. Neither may invent the
other's half: a duration never states a span, remainder, or
freshness Backend did not publish, and no stale, online, or
offline rule is derived from a displayed span or a local guess.

## 2. Durations on merged `dev` today

No duration component ships, and span meaning is rebuilt per
surface in competing dialects. The same uptime formatter is
copied three times under two names — `fmtSecs` in one shell
(`app.js:2585-2591`) and `dur` in two others
(`meshtabs.js:369-376`, `mesh.js:435-440`) — each flooring to
days, hours, and minutes and spelling the result in bare Latin
suffixes (`d`, `h`, `m`) in both languages, so a Persian
operator reads an English abbreviation with no word naming the
unit, and any span under a minute reads `0m` whether it is
one second or fifty-nine. Seconds never appear, so the
smallest real span and a measured zero are indistinguishable.

Unknown spans disagree. One copy returns the shared `N/A`
constant (`app.js:2563`, `2586`), the other two return a bare
dash (`meshtabs.js:370`, `mesh.js:436`), and call sites add
their own spellings: a dash beside the formatter
(`app.js:3479`, `12459`), a vital silently omitted when
uptime is missing or zero (`meshtabs.js:1670`), and a gap
length defaulted to zero before formatting
(`meshtabs.js:418`, `mesh.js:1723`), which presents an
unpublished longest gap as a measured `0m`. No unknown span
is named in words for assistive technology.

Elapsed time speaks other dialects again. A doctor check
formats its took time as a localised long unit through
`Intl.NumberFormat` (`app.js:8306`), a second took time is
bare seconds with one decimal and no unit at all
(`app.js:6538`), and latency is milliseconds with a space in
some surfaces (`app.js:1737`, `3261`) and without in others
(`app.js:3650`, `3718`), at zero, one, or two decimals chosen
per call site (`app.js:1751`, `8362`). One quantity therefore
reads as a word, a bare number, or a suffix depending on the
section, and precision is a call-site accident.

Remaining time and lifetime are local too. A confirmation
countdown decrements raw seconds once a second inside a
banner sentence with a bare clock glyph (`mesh.js:2022-2045`),
with no named unit rule, no announced urgency, and no stated
behaviour at zero; token lifetime is a day count in a wizard
field whose hint names the default in words
(`meshtabs.js:179`, `183`, `2475`), while a DNS TTL field is
labelled in English only as `TTL (seconds)`
(`index.html:2225`, `app.js:11971`). Fixed windows are bare
suffix buttons (`24H`, `7D`, `30D` at `index.html:1653-1655`)
whose word form appears only in a chart tooltip
(`app.js:12559`). `forced-colors` appears nowhere in the
panel files, so a span whose urgency rests on muted colour
has no system-colour survival story.

## 3. The duration contract

- **A duration must earn its span.** A span is presented only
  when it states a real, Backend-published duration and a
  manager verdict records why that variant, rather than a
  state word or a count, carries the meaning. A duration
  never creates a span, remainder, or freshness Backend did
  not publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by a
  duration alone. Inventing a duration dialect per section
  is forbidden.
- **One family, named variants, declared semantics.** A
  duration is exactly one of: uptime (span since a named
  start); elapsed (took time of a named operation); latency
  (measured delay, in milliseconds); gap (longest or total
  interruption inside a named window); remaining (countdown
  to a named deadline, with the deadline reachable);
  lifetime (token, certificate, or TTL span with its unit);
  or fixed window (a declared range such as 24 hours, 7
  days, 30 days). Each variant has one formatter, defined
  once, states its span source, unit ladder, precision, and
  rounding in the same declaration, and is never a second
  formatter in duration clothing.
- **Identity and unit are stated in words, never a bare
  suffix.** Every duration names what it measures and its
  unit in words in FA and EN where the surface does not
  already name it ("uptime", "took", "longest gap",
  "remaining"), with count, denominator, and window in words
  where a span is shown, and the number only reinforces the
  word. A duration is never baked into markup in one
  language only, never a bare `d`/`h`/`m` whose unit lives
  only in a neighbouring label, and `title` alone is never
  the span.
- **Precision and rounding follow one rule.** The variant
  declares its unit ladder, thresholds, rounding, and
  smallest shown unit once — milliseconds, seconds, minutes,
  hours, days — and every call site follows it in FA and EN.
  A span under the smallest unit is named as such, never
  rounded to a measured-looking zero, and a measured zero is
  shown only when Backend published zero. Copying a duration
  copies the exact published value, not the rounded display.
- **Remaining time never ticks into a claim.** A countdown
  declares its tick, its announced urgency, and its zero
  behaviour in the same rule; it never implies expiry,
  rollback, or freshness Backend did not publish, and no
  span labels a surface fresh, stale, online, or offline
  without the Backend/QA limit required by D3/D12/Q1. The
  deadline moment stays reachable wherever remaining time
  is shown.
- **Empty, loading, and failed spans keep a named state.**
  Where the span is empty, loading, or failed, the surface
  keeps its named state text and never presents the previous
  span as current, an unknown span is named in words and
  never a bare dash, a defaulted zero, or a vanished line,
  and a duration never silently disappears when its data is
  unknown. State text follows the single copy system in
  section 7.
- **Type and colour come from tokens only.** Duration text
  is set from the declared token at or above the 12px floor
  (`tokens.css:57`), gap and alignment come from spacing
  tokens, and tabular figures align by token where spans
  compare in a column. Literal sizes and per-section span
  geometry are retired; urgency is never carried by
  shrinking below the floor or by muted colour alone.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the number and unit stay together as
  one token isolated in `<bdi>` under Q4, Latin identifiers
  stay isolated, and no mirroring reverses a span, a range,
  or what a window covers.
- **Durations keep their identity and actions.** Each span
  names its subject in words, state and urgency are stated
  beside it and never by colour alone, and any action inside
  or beside a duration is a real control keeping the 32px
  fine-pointer and 44px touch floors. No duration action or
  exact value is reachable only by hover.
- **Size and survival are declared.** A duration wraps with
  its surface without clipping the number, unit, window, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating duration
  is a named variant with a keyboard-reachable path to the
  full span, never a hidden suffix alone. In forced-colors,
  duration identity survives in system colours and words;
  under reduced-motion, countdown updates still without
  moving content or implying a change that did not happen.

## 4. Proposal gate

Every duration change is one record naming: the change class
(add, re-variant, re-unit, re-word, restyle, remove); why a
state word, a count, or direct labelling cannot carry the
meaning as well; the span, start/end, eligibility, and
threshold semantics as published by Backend, including what
each span measures; the variant and its unit ladder,
precision, and rounding rule; the surfaces and sections
affected; the duration and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; duration wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a duration to fake data,
hide required spans, or carry state is forbidden. No data,
span, or eligibility is invented here; an unproven duration
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Duration proof, every change

Proof is per surface, never per duration in isolation, in FA
and EN, light and dark.

- Every duration actually takes effect with its declared
  variant and semantics: the declared unit ladder, precision,
  and rounding are present at that call site, verified in
  the rendered layout, not assumed from the formatter name.
- The span is announced with its subject and unit; every
  window reads in words with denominator, and empty, loading,
  and failed states are named, never a stale span, a bare
  dash, or a defaulted zero.
- Visual, DOM, tab, and assistive order agree in both
  directions; the number and unit stay together, and no span
  or range is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no number, unit,
  window, or action is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the span;
  removing colour and suffix styling loses no information.
- Focus survives update and re-render; duration-bearing
  controls are reachable by keyboard with effect announced,
  and a countdown update never strands focus or removes its
  span.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, countdown
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never duration acceptance, and code reading alone
never passes a unit or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, unit ladder, and precision rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared duration
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, unit, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Duration state and empty text
  follow the same rule; no duration or unit word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Durations inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No duration change waives either gate; a
  destructive duration-adjacent action still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no duration labels a
  surface fresh, stale, online, or offline from an invented
  span, and no bulk-selection duration pattern is introduced
  under D1.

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
one duration score. A duration change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3 unit
ladder, precision, and identity in words, C4 counts,
denominators, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL,
and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, unit ladder and
identity, counts and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because spans
are rebuilt per surface as three copied suffix formatters, a
localised long-unit took time, a bare-seconds took time,
millisecond latency with and without its space, a raw-second
countdown, an English-only TTL label, and bare-suffix window
buttons, with bare-dash and defaulted-zero unknowns and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| DUR1 | Manager verdict adopting this duration process | Manager, UI/UX |
| DUR2 | One duration family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DUR3 | Unit ladder, precision, and rounding declared for every variant, FA and EN | Frontend #1, Backend |
| DUR4 | Subject identity, count, and denominator in words, never a bare suffix | Frontend #1, QA |
| DUR5 | Empty, loading, and failed duration states named | Frontend #2, Backend |
| DUR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DUR7 | One formatter per variant, span isolation, focus survival | Frontend #1, QA |
| DUR8 | Duration state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DUR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DUR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next uptime, elapsed, latency, gap,
countdown, lifetime, or fixed-window change so variant, unit
ladder, identity, and precision apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
