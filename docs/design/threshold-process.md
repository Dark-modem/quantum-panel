# Threshold process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (threshold presentation, naming,
threshold variants, subject/value/effect presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every threshold shown to or set by an operator — a published
boundary at which a measured value changes state, warns,
triggers, cuts, or is judged: alert and watchdog thresholds,
failover triggers, limit and quota warning points, health and
quality bands, and stale/freshness boundaries. It changes no
surface, implements nothing, waives no gate, and claims no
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
| Threshold presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared threshold treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Threshold identity, subject, eligibility, value, comparison, window, and effect semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
is measured, the boundary, the comparison and window, and what
crossing does; UI/UX states how that threshold is presented,
named, and reached. Neither may invent the other's half: a
threshold never states a value, band, or consequence Backend
did not publish, and no crossed/not-crossed state is derived
from a badge colour, a meter fill, or a browser ratio.

## 2. Thresholds on merged `dev` today

No threshold component ships, and threshold meaning is rebuilt
per surface under competing names. Across the eleven panel
script, markup, and style files checked, `threshold` appears
8 times, while `limit` appears 120, `quota` 33, `failover` 42,
and `stale` 33, and `forced-colors` appears nowhere; whether
a boundary is configured, crossed, or merely implied by colour
is carried only by adjacency, local badges, and styling.

The named thresholds are few and local. Benchmark failover
names a packet-loss trigger threshold in percent and is
strictly off by default (`app.js:957-961`), while the dashboard
reduces the same rule to an Automatic/Manual badge with no
threshold, scope, or last trigger. The watchdog hard-codes
"Alert threshold: 2" in markup (`index.html:2798`) while the
script renders consecutive fails against `fail_threshold`
with the same 2 as a browser fallback (`app.js:7667`), so an
unreported boundary silently becomes 2 and loading,
unavailable, and a real threshold of 2 are indistinguishable.
Mesh alerts carry thresholds in the API contract comment
(`meshtabs.js:36`) with no declared presentation rule for
subject, comparison, window, or crossed state.

Most boundaries are unnamed browser ratios. Per-server limits
warn at 90% of volume and colour the rate meter at 95% of the
rate, both decided in the browser (`app.js:8694`, `8700`,
`8705`), beside an honest used-against-quota statement and
reset date (`app.js:8704-8708`); the warning point is real
operator information with no published owner. Resource level
turns error at 90% and warning at 75% (`app.js:3467`), kernel
rows warn at 90%/70% and a conntrack floor (`app.js:5824`),
doctor bands judge packet loss, jitter, and latency at
browser literals (`app.js:8369-8370`), and ping quality bands
at 150/300 ms (`app.js:1533`) — one panel, many unpublished
band tables, none stating subject, window, or basis beside
the verdict. The honest exception proves the rule is local:
overall health deliberately refuses a hard-coded ratio and
uses the alert engine's published verdict (`app.js:12374`).

Unknown and absence lose their words. A missing watchdog
threshold falls back to 2 (`app.js:7667`), an unmeasured limit
meter is an infinite bar (`app.js:8702`), and a stale or
fresh label can be implied by colour bands with no published
stale boundary, contrary to D3/D12/Q1. `title=` appears 114
times across the checked files, with no declared rule for
which signal a threshold uses.

## 3. The threshold contract

- **A threshold must earn its boundary.** A threshold is
  presented only when it names a real, Backend-published
  boundary and a manager verdict records why that variant,
  rather than a state word, a value, or direct labelling,
  carries the meaning. A threshold never creates a value,
  band, window, or consequence Backend did not publish,
  never substitutes for a heading, caption, or empty state,
  and operational status is never carried by a threshold
  alone. Inventing a threshold dialect per section is
  forbidden.
- **One family, named variants, declared semantics.** A
  threshold is exactly one of: alert (a published boundary
  that notifies); trigger (a published boundary that acts,
  such as failover or restart); limit-warning (a published
  approach point before a cut or cap); quality-band (a
  published good/fair/poor judgement); or freshness (a
  published stale boundary with its timestamp). Each variant
  states its subject, measured value, boundary, comparison,
  window, and effect in the same declaration and is never a
  second badge, meter, or colour in threshold clothing.
- **Configured, crossed, and acted are three facts.**
  Configured is the boundary the operator saved, crossed is
  whether the measured value passed it, and acted is what
  the system did; each is named in words and never collapsed
  into one warning badge, meter fill, or colour. A crossed
  threshold is never shown as acted until the subject reports
  it, an uncrossed threshold names the remaining headroom
  where Backend publishes it, and a failed action keeps the
  crossed state named with the failure and last crossing.
- **Subject, value, and effect are stated in words, never a
  bare number.** Every threshold names what is measured, the
  current value with its unit, the boundary with its unit,
  the comparison and window, and what crossing does in FA
  and EN where the surface does not already name them
  ("volume: 450 of 500 GB; warning at 90%; links cut at
  100%"), and the badge or meter only reinforces the word.
  A boundary is a Backend fact and is never hard-coded in
  markup, decided by a browser ratio, or implied by colour;
  `title` alone is never the threshold.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable threshold, value, or crossing
  result is named in words and never a bare dash, a fallback
  literal dressed as the boundary, an infinite meter, or a
  silently swallowed read; a failed read names the failure
  and the retry and never leaves a stale boundary dressed as
  current. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one edit pattern — number input with unit, pressed-button
  group, radio group, select, or explicit save action — with
  its keyboard model stated once; the same threshold is
  never a percent field on one surface and a colour band on
  another without a verdict recording why. Changing a
  threshold states whether it applies immediately, on save,
  on restart, or at the next evaluation, what it will warn,
  trigger, or cut, and what the rollback is, before the
  operator commits; a destructive threshold edit confirms
  with focus on Cancel.
- **Defaults and absence keep their meaning.** Off, no
  threshold, unlimited, and not evaluated are four different
  facts, each named in words; none is encoded only as 0, an
  empty field, a missing row, or a fallback the browser
  supplies. A defaulted threshold is never dressed as an
  operator choice, and lowering a boundary or arming an
  automatic trigger states the widened effect before it is
  saved.
- **Type and colour come from tokens only.** Threshold text
  is set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Crossed, warning, cut, and stale states
  are never carried by accent colour, shadow, dot, or glyph
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical threshold values stay one
  token isolated in `<bdi>` under Q4, subject and unit words
  stay with them, and no mirroring reverses current and
  boundary, Iran and foreign, or before and after crossing.
  Fixed agent order under D4 is never re-sorted by a
  threshold.
- **Thresholds keep their identity and actions.** Each
  threshold names its subject in words, its value, boundary,
  and effect are stated beside it and never by colour or
  glyph alone, and any action inside or beside a threshold
  is a real control keeping the 32px fine-pointer and 44px
  touch floors. No threshold option, boundary, or exact
  value is reachable only by hover.
- **Size and survival are declared.** A threshold wraps with
  its surface without clipping subject, value, boundary,
  effect, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating threshold is a named variant with a
  keyboard-reachable path to the full boundary, never an
  omitted badge alone. In forced-colors, threshold identity
  and state survive in system colours and words; under
  reduced-motion, threshold changes still without moving
  content or implying a crossing that did not happen.

## 4. Proposal gate

Every threshold change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a value, or direct labelling cannot carry the meaning
as well; the threshold identity, subject, eligibility, value,
comparison, window, and effect semantics as published by
Backend, including what happens on failure, refusal, and
rollback and when the boundary takes effect; the variant and
its control pattern and configured/crossed/acted rule; the
surfaces and sections affected; the threshold and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; threshold wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
threshold to fake evidence, hide a pending change, widen
effect silently, or carry state is forbidden. No data,
boundary, or effect is invented here; an unproven threshold
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Threshold proof, every change

Proof is per surface, never per threshold in isolation, in FA
and EN, light and dark.

- Every threshold actually takes effect with its declared
  variant and semantics: the declared subject, value,
  boundary, and effect are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- The threshold is announced with its subject and unit;
  configured, crossed, and acted read in words, and empty,
  loading, and failed states are named, never a stale
  boundary, a bare dash, a fallback literal, or a silently
  swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  current/boundary or before/after pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, value,
  boundary, effect, or action is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the
  threshold; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; threshold controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  threshold change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, threshold
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never threshold acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared threshold
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and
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
  of 62 keys are wired today. Threshold state and empty text
  follow the same rule; no threshold or boundary word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Thresholds inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No threshold change waives either gate; a
  destructive threshold action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no threshold labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection threshold pattern is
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
one threshold score. A threshold change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, boundary, and identity in words, C4 thresholds,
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
the only pass; family and semantics, subject and identity,
thresholds and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
thresholds are rebuilt per surface as a named failover trigger
reduced to a badge elsewhere, a watchdog boundary hard-coded
in markup with a browser fallback, limit warnings decided by
browser ratios, and quality bands at unpublished literals,
with unknown, loading, and failed collapsed into fallbacks,
infinite meters, and colour and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| THR1 | Manager verdict adopting this threshold process | Manager, UI/UX |
| THR2 | One threshold family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| THR3 | Subject, value, boundary, comparison, window, and effect declared for every variant, FA and EN | Frontend #1, Backend |
| THR4 | Subject identity, threshold, and effect in words, never a bare number | Frontend #1, QA |
| THR5 | Empty, loading, and failed threshold states named | Frontend #2, Backend |
| THR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| THR7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| THR8 | Threshold state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| THR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| THR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next alert, trigger, limit-warning,
quality-band, or freshness threshold change so variant,
subject, boundary, and state apply from the start. It takes
its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
