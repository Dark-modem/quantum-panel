# Timestamp process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (timestamp presentation, naming,
timestamp variants, calendar and timezone presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every moment shown to an operator — last seen, last updated,
checked at, event time, expiry, axis tick, and relative age.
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
| Timestamp presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared timestamp treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Instant, freshness, stale-limit and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes which
instant each timestamp names, its source, and any freshness or
stale limit; UI/UX states how that moment is presented, named,
and reached. Neither may invent the other's half: a timestamp
never states an instant, age, or freshness Backend did not
publish, and no stale, online, or offline rule is derived from
a displayed age or a local guess.

## 2. Timestamps on merged `dev` today

No timestamp component ships, and moment meaning is rebuilt
per surface in competing dialects. Semantic markup is nearly
absent: `<time>` appears twice in the panel scripts, both
without a `datetime` attribute — an event time string
(`app.js:8989`) and a cluster event string (`app.js:12089`) —
while `datetime` appears only as an unrelated word in two
scripts. Every other moment is a bare string in a span, cell,
or hint, so its machine instant, timezone, and relation to
its surface are carried by proximity and styling alone.

Formatting speaks several dialects at once. One shell formats
with the browser locale and no explicit calendar
(`app.js:3151`, `3537`, `5207`, `5780`), another pins
`fa-IR` for FA and leaves EN to the browser default
(`app.js:8686`, `9923`, `13654`), a third pins `fa-IR` for FA
and a Persian calendar with Latin digits for EN in
`Asia/Tehran` (`meshtabs.js:377-385`), and a fourth switches
between a Gregorian calendar in FA and a Persian calendar in
EN behind a calendar flag (`mesh.js:423-435`). Q4 decided FA
Jalali and EN Gregorian with explicit locale; no merged
surface states that pair as one rule, and an operator can
read the same instant in different calendars per section.

Relative age is also local. One dialect rounds seconds,
minutes, and hours with thresholds at 90s and 5400s
(`app.js:5777-5780`), another floors minutes, hours, and days
with a "just now" under a minute (`meshtabs.js:386-392`), a
third splices a sliced UTC clock and a raw age in seconds
into one meta line (`app.js:9154`), and last-seen elsewhere
is the raw Backend string (`app.js:11361`, `11828`). Unknown
moments collapse to a bare dash (`meshtabs.js:378`,
`mesh.js:1851`) or vanish, with no named unknown state, and
`forced-colors` appears nowhere in the panel files, so a
timestamp whose freshness rests on muted colour has no
system-colour survival story.

## 3. The timestamp contract

- **A timestamp must earn its moment.** A moment is presented
  only when it states a real, Backend-published instant and a
  manager verdict records why that variant, rather than a
  state word or a count, carries the meaning. A timestamp
  never creates an instant, age, or freshness Backend did not
  publish, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a
  timestamp alone. Inventing a timestamp dialect per section
  is forbidden.
- **One family, named variants, declared semantics.** A
  timestamp is exactly one of: absolute moment (date and time
  of a named event); time of day (checked at, updated at);
  relative age (last seen, sampled ago); expiry moment
  (certificate or licence end, with remaining span in words);
  or axis tick (chart or graph time scale). Each variant has
  one formatter, defined once, states its instant source,
  calendar, timezone, and precision in the same declaration,
  and is never a second formatter in timestamp clothing.
- **Identity is stated in words, never a bare clock.** Every
  timestamp names what happened and when in words in FA and
  EN where the surface does not already name it ("last seen",
  "checked at", "expires"), with count, denominator, and
  range in words where a span is shown, and the clock only
  reinforces the word. A timestamp is never baked into markup
  in one language only, never a bare time whose event lives
  only in a neighbouring label, and `title` alone is never
  the moment.
- **Calendar and timezone are declared, not implied.** FA
  reads Jalali and EN reads Gregorian under Q4, with explicit
  locale in the one formatter, never the browser default; the
  timezone is named in words wherever it is not the operator's
  declared zone, and a UTC clock never sits unlabelled beside
  a Tehran clock. The same instant reads as the same moment
  on every surface, and a calendar switch never silently
  changes which day an event claims.
- **Relative age follows one rule.** The variant declares its
  thresholds, rounding, and largest unit once — seconds,
  minutes, hours, days — and every call site follows it in FA
  and EN, with the absolute moment reachable wherever age is
  shown. Age never ticks silently into a freshness claim, and
  no age labels a surface fresh, stale, online, or offline
  without the Backend/QA limit required by D3/D12/Q1.
- **Empty, loading, and failed moments keep a named state.**
  Where the instant is empty, loading, or failed, the surface
  keeps its named state text and never presents the previous
  moment as current, an unknown moment is named in words and
  never a bare dash or a vanished line, and a timestamp never
  silently disappears when its data is unknown. State text
  follows the single copy system in section 7.
- **Type and colour come from tokens only.** Timestamp text
  is set from the declared token at or above the 12px floor
  (`tokens.css:57`), gap and alignment come from spacing
  tokens, and tabular figures align by token where moments
  compare in a column. Literal sizes and per-section clock
  geometry are retired; freshness is never carried by
  shrinking below the floor or by muted colour alone.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the date, time, and zone stay together
  as one token isolated in `<bdi>` under Q4, Latin identifiers
  stay isolated, and no mirroring reverses a range, a span,
  or what a moment covers.
- **Timestamps keep their identity and actions.** Each moment
  names its event in words, state and freshness are stated
  beside it and never by colour alone, and any action inside
  or beside a timestamp is a real control keeping the 32px
  fine-pointer and 44px touch floors. No timestamp action or
  absolute moment is reachable only by hover.
- **Size and survival are declared.** A timestamp wraps with
  its surface without clipping the date, time, zone, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating timestamp
  is a named variant with a keyboard-reachable path to the
  full moment, never a hidden suffix alone. In forced-colors,
  timestamp identity survives in system colours and words;
  under reduced-motion, clock updates still without moving
  content or implying a change that did not happen.

## 4. Proposal gate

Every timestamp change is one record naming: the change class
(add, re-variant, re-calendar, re-zone, re-word, restyle,
remove); why a state word, a count, or direct labelling
cannot carry the meaning as well; the instant, source,
freshness, and stale-limit semantics as published by Backend,
including what each moment means; the variant and its
calendar, timezone, and precision rule; the surfaces and
sections affected; the timestamp and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; timestamp wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a timestamp to fake data,
hide required moments, or carry state is forbidden. No data,
instant, or eligibility is invented here; an unproven
timestamp stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Timestamp proof, every change

Proof is per surface, never per timestamp in isolation, in FA
and EN, light and dark.

- Every timestamp actually takes effect with its declared
  variant and semantics: the declared calendar, timezone, and
  precision are present at that call site, verified in the
  rendered layout, not assumed from the formatter name.
- The moment is announced with its event and zone; every span
  reads in words with denominator, and empty, loading, and
  failed states are named, never a stale moment or a bare
  dash.
- Visual, DOM, tab, and assistive order agree in both
  directions; the date and time stay together, and no range
  or span is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no date, time, zone, or
  action is hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Event identity and state read from words beside the moment;
  removing colour and clock styling loses no information.
- Focus survives update and re-render; timestamp-bearing
  controls are reachable by keyboard with effect announced,
  and a clock update never strands focus or removes its
  moment.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, clock
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never timestamp acceptance, and code reading alone
never passes a calendar or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, calendar, and timezone rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared timestamp
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, calendar, and
   parity change together, never the surface now and parity
   later.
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
  of 62 keys are wired today. Timestamp state and empty text
  follow the same rule; no timestamp or event word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Timestamps inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No timestamp change waives either gate; a
  destructive timestamp-adjacent action still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no timestamp labels a
  surface fresh, stale, online, or offline from an invented
  age, and no bulk-selection timestamp pattern is introduced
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
one timestamp score. A timestamp change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
calendar and timezone declared and identity in words, C4
counts, denominators, and named states stated, C5 direction
and values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, calendar and identity,
counts and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because moments
are rebuilt per surface as browser-locale clocks, FA-pinned
clocks with browser-default EN, Persian-calendar EN, and a
Gregorian/Persian switch, with local relative-age thresholds,
raw last-seen strings, bare-dash unknowns, almost no `<time>`
semantics, and no forced-colors layer, while both P0 gates
and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TSP1 | Manager verdict adopting this timestamp process | Manager, UI/UX |
| TSP2 | One timestamp family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| TSP3 | Calendar, timezone, and precision declared for every variant, FA and EN | Frontend #1, Backend |
| TSP4 | Event identity, count, and denominator in words, never a bare clock | Frontend #1, QA |
| TSP5 | Empty, loading, and failed timestamp states named | Frontend #2, Backend |
| TSP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| TSP7 | One formatter per variant, moment isolation, focus survival | Frontend #1, QA |
| TSP8 | Timestamp state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| TSP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TSP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next last-seen, checked-at, event-time,
expiry, or axis-tick change so variant, calendar, identity,
and timezone apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
