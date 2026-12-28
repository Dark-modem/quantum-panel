# Throughput process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (throughput presentation, naming,
throughput variants, direction/unit/window/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every throughput shown to or acted on by an operator — a rate
of data over time: live download/upload rates, interval chart
rates, measured probe and benchmark results, configured speed
and bandwidth caps, and claimed or estimated speed effects.
It changes no surface, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending and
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
| Throughput presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared throughput treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Throughput identity, subject, direction, unit basis, sample window, measurement method, cap, eligibility, and expiry semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each rate measures, in which direction, over what window, by
what method, and what a cap applies to; UI/UX states how that
rate is presented, named, and reached. Neither may invent the
other's half: a surface never states a rate, window, unit
basis, or cap consequence Backend did not publish, and no
measured, capped, or unmeasured state is derived from a
browser timer, a rounded value, or a guess about what probably
flowed.

## 2. Throughput on merged `dev` today

No throughput component ships, and throughput meaning is
rebuilt per surface under competing words and units. Across
the eleven panel script, markup, and style files checked,
`throughput` appears 15 times, `bandwidth` 7, `speed` 56,
`rate` 145, and `traffic` 142, while `goodput` appears twice
and `forced-colors` is zero; whether a value is a live byte
rate, a wire bit rate, a measured probe result, a configured
cap, or a claimed effect is carried by adjacency, local
labels, and styling.

Live rate is the fullest grammar and still local. The traffic
card prints download and upload through a binary byte-rate
formatter (`B/s` to `GB/s`, dividing by 1024) and renders an
unknown rate as a bare dash (`app.js:1465-1476`, `2571-2577`);
the same formatter is redeclared in a second scope with
different zero handling (`app.js:12106-12111`), and a third
copy serves the method board (`app.js:10611-10619`). A link
rate is honestly derived from server counter timestamps, not
the browser clock, with the same reading kept and idle forced
after 30 s (`app.js:1617-1633`) — the exception that proves
the rule is local — while the packet animation steps through
browser-chosen byte thresholds (`app.js:1635-1639`) and the
chart converts cumulative counters to an interval rate whose
window is named in a code comment, not beside the chart
(`app.js:2621-2622`). Agent vitals label download and upload
in FA and EN and name the sample time (`meshtabs.js:102-103`,
`1675-1680`), but pass `wire_rx_bps`/`wire_tx_bps` through a
byte formatter that emits `B`/`KB`/`MB` plus `/s`
(`meshtabs.js:360-365`, `1676-1677`), so the unit basis is
never declared beside the value.

Measured throughput is a second grammar. Diagnostics ships a
Throughput card with a bare dash before any test
(`index.html:3061-3071`), then prints one decimal `Mbps`,
names iPerf3 through the GRE tunnel, and honestly says
"Not measured" when untested (`app.js:8392-8399`); but its
Fast/Moderate/Slow badge is decided in the browser at
hardcoded 50 and 15 Mbps (`app.js:8403-8406`), with no
direction, duration, or sample window beside the result.
Benchmark is a third dialect of the same fact: rows carry
`goodput_bytes_s` beside loss, jitter, and RTT
(`app.js:10222`), while the method board formats wire
throughput as decimal `bps`/`Kbps`/`Mbps`/`Gbps`
(`app.js:10381-10389`) and renders a missing or zero rate as
a bare dash (`app.js:10442`), so measured zero, unmeasured,
and failed are one picture and byte-goodput and wire-bit
rates sit under one Throughput heading (`app.js:10490`).

Configured caps are a fourth grammar, in two more units. A
per-foreign-server speed limit is one number for both
directions in `Mbit/s`, with live download/upload converted
to `Mbit/s` beside it and "Not measured: no limit set" when
no rule exists (`index.html:3573-3578`, `app.js:8676-8703`);
its meter warns at a browser-chosen 95% of the cap
(`app.js:8698-8703`). The FRP bandwidth limit is instead a
per-port cap in megabytes per second where 0 means no limit
(`index.html:2653-2655`), silently clamped in the browser to
0–10000 and truncated to an integer on save
(`app.js:5794`), so a typed fractional or over-range cap is
applied as a different cap with no word. Claimed speed is a
fifth, prose grammar: multiplexing "roughly halves
throughput (measured 460 against 1010 Mbit)" in a hint
(`index.html:2638`, `app.js:701`) and a five-point Speed meter
on core cards (`app.js:6881`, `7281`) state an effect with no
subject, window, or method beside it. `title=` appears 114
times across the checked files, with no declared rule for
which signal throughput uses.

## 3. The throughput contract

- **Throughput must earn its rate.** A rate is presented only
  when it names a real, Backend-published flow for a named
  subject and a manager verdict records why that variant,
  rather than a state word, a volume count, or direct
  labelling, carries the meaning. A surface never creates a
  rate, window, unit basis, or cap consequence Backend did
  not publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  throughput alone. Inventing a throughput dialect per
  section, and calling a volume, a cap, or a claimed effect
  a measured rate without a published method and window,
  are forbidden.
- **One family, named variants, declared semantics.**
  Throughput is exactly one of: live rate (current
  download/upload for a subject, sample time named);
  interval rate (chart or history rate, window named);
  measured rate (probe or benchmark result, method,
  direction, and duration named, goodput never merged with
  wire rate); configured cap (speed or bandwidth limit,
  scope and both-direction or per-direction rule named); or
  claimed effect (an estimated or comparative speed claim,
  basis named). Each variant states its subject, direction,
  unit basis, window or scope, and consequence in the same
  declaration and is never a second badge, meter, or bare
  number in throughput clothing.
- **Measured, capped, and unmeasured are three facts.**
  Measured is what the subject last reported flowing,
  capped is the configured ceiling it may not exceed, and
  unmeasured is the absence of a measurement; each is named
  in words and never collapsed into one badge, meter, or
  success signal. A cap is never shown as an achieved rate,
  a claimed effect never as a measurement, and a measured
  zero never as unmeasured.
- **Direction, unit, and window are stated in words, never a
  bare number.** Every rate names its subject, download or
  upload (or the declared both-direction rule), its unit
  with bits or bytes and decimal or binary basis declared,
  and its sample time or window in FA and EN where the
  surface does not already name them ("download 12.4 MB/s,
  sampled 21:30; upload not measured"), and any chart, meter,
  or badge only reinforces the word. Rate, window, unit
  basis, and warning points are Backend facts and are never
  decided by a browser timer or hardcoded Mbps threshold;
  `title` alone is never the throughput.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable rate, direction, window, or
  measurement result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale rate dressed as current,
  and cached traffic shown before fresh data is never shown
  as fresh. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — read-only declaration, explicit
  measure action, or cap editor — with its keyboard model
  stated once; the same rate is never a hint claim on one
  surface and a measured result on another without a verdict
  recording why. Setting or removing a cap states whether
  it applies immediately, on restart, or on expiry, which
  subjects and directions it binds, and what the rollback
  is, before the operator commits; a destructive cap change
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** No cap,
  unlimited, zero measured, unmeasured, expired measurement,
  and unreported are different facts, each named in words;
  none is encoded only as 0, an empty field, a missing row,
  a hidden hint, or a default the browser supplies. A cap
  is never clamped, truncated, or converted silently: the
  typed value and the value that will apply, in the same
  unit, are both named before saving.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published rate, direction, unit basis,
  window, and scope; a converted or rounded unit is named
  as converted beside the published value and never silently
  replaces it, bits are never formatted as bytes or the
  reverse, an aggregate names the population it sums, and a
  secret is never throughput text.
- **Type and colour come from tokens only.** Throughput text
  is set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Measured, capped, unmeasured, expired,
  and warning states are never carried by accent colour,
  meter fill, arrow, or glyph alone; the state reads in
  words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical throughput values stay one
  token isolated in `<bdi>` under Q4, subject and direction
  words stay with them, and no mirroring reverses download
  and upload, measured and capped, Iran and foreign, or
  oldest and newest sample. Fixed agent order under D4 is
  never re-sorted by throughput.
- **Throughput keeps its identity and actions.** Each rate
  names its subject in words, its direction, unit, window,
  and consequence are stated beside it and never by colour
  or arrow alone, and any action inside or beside it is a
  real control keeping the 32px fine-pointer and 44px touch
  floors. No rate option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Throughput wraps with
  its surface without clipping subject, direction, unit,
  window, consequence, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating rate is a named variant with a
  keyboard-reachable path to the full value and window,
  never an omitted row alone. In forced-colors, throughput
  identity and state survive in system colours and words;
  under reduced-motion, rate changes still without moving
  content or implying flow that did not happen.

## 4. Proposal gate

Every throughput change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a count, or direct labelling cannot carry the meaning
as well; the throughput identity, subject, direction, unit basis, window, method, cap,
eligibility, and expiry semantics as published by Backend,
including what happens on failure, refusal, cap reached, expiry,
and rollback and when the throughput takes effect; the variant
and its control pattern and measured/capped/unmeasured
rule; the surfaces and sections affected;
the throughput and call-site denominator counted on merged `dev`
before the change, script-injected markup included; throughput
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not measured. Repurposing
a throughput to fake evidence, hide a pending change, change
a cap silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven throughput
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Throughput proof, every change

Proof is per surface, never per throughput in isolation, in FA and
EN, light and dark.

- Every throughput actually takes effect with its declared
  variant and semantics: the declared subject, direction, unit, window, and
  consequence are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The throughput is announced with its subject and scope;
  measured, capped, and unmeasured read in words, and unmeasured,
  loading, and failed states are named, never a stale throughput,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  measured/capped, download/upload, bits/bytes, or Iran/foreign
  pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, direction,
  unit, window, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  throughput; removing colour and bar styling loses no information.
- Focus survives update and re-render; throughput controls are
  reachable by keyboard with effect announced, a destructive cap change confirms with focus on Cancel, and a throughput change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, throughput
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never throughput acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared throughput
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
  of 62 keys are wired today. Throughput state and unmeasured text
  follow the same rule; no throughput or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A throughput inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No throughput change waives either gate; a destructive cap change still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no throughput labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection throughput pattern is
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
one throughput score. A throughput change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
direction, unit, window, and identity in words, C4 throughput,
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
the only pass; family and semantics, direction/unit/window and identity,
throughput and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one meaning carries a
live byte rate with a bare dash for unknown and
three formatter copies, agent vitals whose `wire_*_bps`
values pass through a byte formatter with no declared unit
basis, a measured Mbps result graded Fast/Moderate/Slow at
browser-hardcoded 50/15 thresholds, benchmark goodput and
wire-bit rates under one heading with zero and unmeasured
collapsed, and caps in Mbit/s and megabytes per second with
silent browser clamping, with unknown, loading, and
failed collapsed into dashes and hidden hints and no
forced-colors layer, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| THR1 | Manager verdict adopting this throughput process | Manager, UI/UX |
| THR2 | One throughput family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| THR3 | Subject, direction, unit basis, sample window, measurement method, cap, eligibility, and expiry declared for every variant, FA and EN | Frontend #1, Backend |
| THR4 | Subject identity, direction, unit, window, and consequence in words, never a bare number or undeclared unit | Frontend #1, QA |
| THR5 | Unmeasured, loading, and failed throughput states named | Frontend #2, Backend |
| THR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| THR7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| THR8 | Throughput state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| THR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| THR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next live, interval, measured, cap, or
claimed-effect throughput change so variant, direction, unit,
and window apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
