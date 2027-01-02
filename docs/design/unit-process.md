# Unit process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (unit presentation, naming,
unit variants, scale and precision presentation, keyboard and
touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every unit attached to a value — byte and rate units, bit-rate
units, time units, percent, count units, and the unit named in
a field label or axis. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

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
| Unit presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared unit treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Data, eligibility, threshold and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each quantity means, in what base unit it is measured, and
which scale or threshold applies; UI/UX states how that unit
is presented, named, and reached. Neither may invent the
other's half: a unit never states a quantity, scale, or
threshold Backend did not publish, and no threshold,
eligibility, or priority rule is derived from a unit suffix or
a local guess.

## 2. Units on merged `dev` today

No unit component ships, and unit meaning is rebuilt per
surface in competing dialects. One quantity is formatted by
several formatters: `fmtBytes` and `fmtRate` scale by 1024
through `B/KB/MB/GB/TB` and `B/s…GB/s` (`app.js:2564-2577`),
a second copy of both is redeclared inside a later shell
(`app.js:12100-12113`), `fmtBufMB` rounds differently and
stops at MB (`app.js:5810`), `fmtTot` switches rounding at
100 GB (`app.js:12168-12175`), and `fmtAxis` shares the top
gridline's unit (`app.js:2579-2584`). The same traffic can
therefore read with different precision, different rounding,
and a different top unit depending on which surface shows it,
and its unit nature is carried by a string suffix alone.

Bit rate speaks three dialects at once. The board formatter
emits `bps/Kbps/Mbps/Gbps` on a decimal scale
(`app.js:10381-10390`), `fmtMbit` emits `Mbit/s` with
magnitude-dependent decimals (`app.js:8675-8678`) and is baked
into a speed box and a validation sentence (`app.js:8701`,
`8778`), and a doctor surface emits `Mbps` (`app.js:8396`,
`8464`), while the byte-rate family above emits `MB/s` for a
related quantity. Nothing in the dialect tells an operator
whether a rate is bits or bytes, decimal or binary, or why
two neighbouring rates differ by a factor of eight.

Spacing, precision, and naming drift locally. Latency is
`' ms'` with a space in most places (`app.js:1737`, `3261`,
`8353`) and `'ms'` without one in others (`app.js:3650`,
`3718`, `3727`); percent is always attached (`app.js:3469`,
`9171`) with decimals in one place (`app.js:11085`) and whole
numbers in another; a field label carries its unit in English
only ("TTL (seconds)", `index.html:2225`); and `<bdi>`
isolation of value-plus-unit is present in one traffic subline
(`app.js:1474`) and absent around most other values.
`forced-colors` appears nowhere in the panel files, so a unit
whose identity rests on muted colour or small type has no
system-colour survival story.

## 3. The unit contract

- **A unit must earn its suffix.** A value is presented with
  a unit only when it states a real, Backend-published
  quantity and a manager verdict records why that unit family,
  rather than the base unit or a count, carries the meaning. A
  unit never creates a quantity, scale, or threshold Backend
  did not publish, never substitutes for a heading, caption,
  axis, or empty state, and operational status is never
  carried by a unit alone. Inventing a unit dialect per
  section is forbidden.
- **One family, named variants, declared semantics.** A unit
  is exactly one of: byte unit (stored or transferred volume);
  byte-rate unit (volume per second); bit-rate unit (wire
  throughput, declared decimal); time unit (latency, duration,
  or age, declared which); percent unit (share with its
  denominator in words); or count unit (connections, agents,
  or items with the counted noun in words). Each variant has
  one formatter, defined once, states its base, scale steps,
  and precision rule in the same declaration, and is never a
  second formatter in unit clothing.
- **Identity is stated in words, never suffix alone.** Every
  value names its quantity and unit in words in FA and EN
  where the surface does not already name it, with count,
  denominator, and range in words where a share is shown
  ("3 of 12" where a proportion is shown), and the suffix
  only reinforces the word. A unit is never baked into markup
  in one language only, a value is never a bare number whose
  unit lives only in a neighbouring label, and `title` alone
  is never the unit.
- **Scale and precision are declared, not implied.** Every
  variant declares its step base (1024 for byte families,
  1000 for bit-rate, as published by Backend), its top unit,
  its decimal rule by magnitude, and its rounding, so the
  same quantity reads identically on every surface and a
  change of unit never silently changes the value. Axis units
  follow the declared axis rule and state the shared unit in
  words; a value never crosses from bits to bytes, or binary
  to decimal, without the variant changing in words.
- **Spacing and attachment follow one rule.** The variant
  declares whether the unit is attached or spaced — percent
  attached, symbol units spaced, as decided once — and every
  call site follows it in FA and EN. A unit never detaches
  from its number across a line break, and the pair is
  isolated as one token in `<bdi>` under Q4 so direction
  never reorders number and unit.
- **Empty, loading, and failed values keep a named unit.**
  Where the quantity is empty, loading, or failed, the
  surface keeps its named state text and never presents the
  previous value or unit as current, a zero is shown only
  when Backend published a measured zero, and a unit never
  silently disappears when its data is unknown. State text
  follows the single copy system in section 7.
- **Type and colour come from tokens only.** Unit text is set
  from the declared token at or above the 12px floor
  (`tokens.css:57`), gap and alignment come from spacing
  tokens, and tabular figures align by token where values
  compare in a column. Literal sizes and per-section unit
  geometry are retired; identity is never carried by shrinking
  below the floor or by muted colour alone.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the unit stays with its number, Latin
  identifiers and numbers stay isolated in `<bdi>` under Q4,
  and no mirroring reverses a range, a denominator, or what a
  rate covers.
- **Units keep their identity and actions.** Each value names
  what it measures in words, state and freshness are stated
  beside it and never by colour alone, and any action inside
  or beside a unit-bearing value is a real control keeping
  the 32px fine-pointer and 44px touch floors. No unit action
  is reachable only by hover.
- **Size and survival are declared.** A value and its unit
  wrap with their surface without clipping the number, unit,
  or actions at 1440/1024/768/375 and 200% zoom, never push
  the page into horizontal scroll, and a truncating value is a
  named variant with a keyboard-reachable path to the full
  value and unit, never a hidden suffix alone. In
  forced-colors, unit identity survives in system colours and
  words; under reduced-motion, value update transitions still
  without moving content or implying a value change that did
  not happen.

## 4. Proposal gate

Every unit change is one record naming: the change class
(add, re-variant, re-scale, re-word, re-space, restyle,
remove); why the base unit, a count, or direct labelling
cannot carry the meaning as well; the quantity, base unit,
scale, and threshold semantics as published by Backend,
including what each value means; the variant and its scale
and precision rule; the surfaces and sections affected; the
unit and call-site denominator counted on merged `dev` before
the change, script-injected markup included; unit wording in
FA and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a unit
to fake data, hide required values, or carry state is
forbidden. No data, quantity, or eligibility is invented
here; an unproven unit stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Unit proof, every change

Proof is per surface, never per unit in isolation, in FA and
EN, light and dark.

- Every unit actually takes effect with its declared variant
  and semantics: the declared scale, precision, and spacing
  are present at that call site, verified in the rendered
  layout, not assumed from the formatter name.
- The value is announced with its quantity and unit; every
  share reads in words with denominator, and empty, loading,
  and failed states are named, never a stale value or a blank
  suffix.
- Visual, DOM, tab, and assistive order agree in both
  directions; the unit stays with its number, and no range or
  denominator is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no number, unit, or
  action is hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Quantity identity and state read from words beside the
  value; removing colour and suffix styling loses no
  information.
- Focus survives update and re-render; unit-bearing controls
  are reachable by keyboard with effect announced, and a unit
  change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, value
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never unit acceptance, and code reading alone never
passes a scale or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, scale, and precision rule before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared unit
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, scale, and parity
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
  of 62 keys are wired today. Unit state and empty text follow
  the same rule; no unit or field-label unit is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Units inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No unit change waives either gate; a destructive
  unit-adjacent action still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no unit labels a surface
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection unit pattern is introduced under D1.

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
one unit score. A unit change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
scale and precision declared and identity in words, C4 counts,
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
the only pass; family and semantics, scale and identity,
counts and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because units
are rebuilt per surface as duplicated byte formatters, three
bit-rate dialects beside byte-rate, spaced and unspaced `ms`,
attached percent with drifting decimals, and a one-language
field-label unit, with no shared scale or precision rule,
almost no `<bdi>` isolation of value and unit, and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| UNT1 | Manager verdict adopting this unit process | Manager, UI/UX |
| UNT2 | One unit family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| UNT3 | Scale, precision, and spacing declared for every variant, FA and EN | Frontend #1, Backend |
| UNT4 | Quantity identity, count, and denominator in words, never suffix alone | Frontend #1, QA |
| UNT5 | Empty, loading, and failed unit states named | Frontend #2, Backend |
| UNT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| UNT7 | One formatter per variant, value-unit isolation, focus survival | Frontend #1, QA |
| UNT8 | Unit state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| UNT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| UNT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next byte value, rate value, latency
value, percent, or field-label unit change so variant, scale,
identity, and spacing apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
