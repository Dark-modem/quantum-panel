# Jitter process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (jitter presentation, naming,
jitter variants, dispersion/method/sample/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every jitter shown to or acted on by an operator — a measured
dispersion of delay between named endpoints: doctor tunnel and
underlay ping jitter, benchmark pair jitter, and any future
session, history, or aggregate jitter. It changes no surface,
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
| Jitter presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared jitter treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Jitter identity, subject, endpoints, dispersion definition, method, sample, age, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each jitter measures, between which endpoints, by which
dispersion definition and method, over what sample, how old it
is, and what warning point or consequence applies; UI/UX states
how that jitter is presented, named, and reached. Neither may
invent the other's half: a jitter never states a value,
definition, method, sample, age, or warning point Backend did
not publish, and no measured, stale, or unmeasured state is
derived from a browser timer, a browser spread, or a guess
about which packets probably varied.

## 2. Jitters on merged `dev` today

No jitter component ships, and jitter meaning is rebuilt per
surface under one word with competing definitions. Across the
eleven panel script, markup, and style files checked, `jitter`
appears 9 times, `Jitter` 10, and `jitter_ms` once, while
`variance`, `stddev`, `deviation`, and `forced-colors` are all
zero; whether a value is a mean deviation, a standard
deviation, a successive-difference average, or a benchmark
pair spread is carried by adjacency, local labels, and styling,
and the one definition word that exists, `mdev`, lives only in
a Persian translation entry with no English call site beside
the value it would define (`i18n-fa.js:630`).

The doctor card is the fullest grammar and still local. It
ships a bare dash in a "Latency & Jitter" card whose subtitle
promises "Ping through the GRE tunnel" (`index.html:3029-3037`),
then honestly names inside-the-tunnel target or outside peer
public IP, packet loss with received/sent, and min/max beside
the jitter (`app.js:8350-8364`) — the exception that proves
subject and path can be stated. Yet the jitter itself is a
two-decimal millisecond value or a bare dash, with no
dispersion definition, sample count beside it, or age, and a
missing jitter on a successful probe is silently coerced to
`0.00 ms` by `(p.jitter || 0)` (`app.js:8362`), so unreported
dispersion is dressed as perfectly stable. Its Unstable badge
point — jitter over 25 ms, folded together with loss over 2 —
is decided in the browser (`app.js:8369`), so one badge word
carries two different failures and neither threshold is a
Backend-published warning point.

The doctor's own report text is a second grammar for the same
measurement. The copyable plain-text report prints tunnel
jitter at one decimal beside target, average RTT, and loss
(`app.js:8461`), while the card prints two decimals, and the
underlay line in the same report drops jitter entirely
(`app.js:8462`) even though the card may have shown the
underlay's jitter when no tunnel ping was tested
(`app.js:8352`). One measurement therefore has two precisions
and two scopes before it leaves the doctor, and a reader of
the report cannot tell whether absent underlay jitter means
stable, unmeasured, or merely unprinted.

Benchmark pair jitter is a third grammar of bare milliseconds.
The core-benchmark table heads a column "Jitter" between Loss
and RTT and prints `jitter_ms` at two decimals or a bare dash
when the row is not a measured, non-legacy `ok` result
(`app.js:10220-10222`), with no dispersion definition, sample,
endpoints beyond the row's method and source adjacency, or
age; legacy, failed, and unreported jitter are one dash. A
second benchmark dialect exists only as vocabulary: the
`bench_tbl_jitter` label "Jitter" sits in the string table
(`app.js:1015`) with no other call site in the checked files,
and the Persian table carries "High jitter: {0} ms" with its
stutter consequence (`i18n-fa.js:2010-2011`) that no checked
surface emits, so the warning sentence an operator would need
exists as translation, not as presentation. `title=` appears
114 times across the checked files, with no declared rule for
which signal a jitter uses.

Everywhere else jitter is absent without a word. Dashboard,
tunnel, topology, mesh, and cluster surfaces show latency
values and colour points with no companion dispersion, so a
stable path and a wildly varying path with the same average
are one picture, and no surface names jitter as unmeasured
rather than zero. Absence, stability, and silence are the
same signal.

## 3. The jitter contract

- **A jitter must earn its definition.** A jitter is presented
  only when it names a real, Backend-published dispersion
  measurement between named endpoints and a manager verdict
  records why that variant, rather than a state word, a
  min/max pair, or direct labelling, carries the meaning. A
  jitter never creates a value, definition, method, sample,
  age, or warning point Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a jitter alone.
  Inventing a jitter dialect per section, and calling a mean
  deviation, a standard deviation, and a benchmark spread the
  same jitter without a published definition, are forbidden.
- **One family, named variants, declared semantics.** A jitter
  is exactly one of: probe jitter (dispersion of a named ping
  or probe series, sent/received and loss named); session
  jitter (control-session or tunnel measurement, endpoints
  and age named); aggregate jitter (dispersion over a named
  population and window); history jitter (sampled series,
  cadence and retained window named); or benchmark jitter
  (one method probed through a named pair, run state named).
  Each variant states its subject, endpoints, dispersion
  definition, method, sample, age, and loss/expiry
  consequence in the same declaration and is never a second
  toast, badge, or bare millisecond value in jitter clothing.
- **Measured, stale, and unmeasured are three facts.** Measured
  is a value from the declared definition and sample, stale
  is that value past its Backend-published age, and
  unmeasured is no value from that definition; each is named
  in words and never collapsed into one toast, badge, or
  success signal. Unreported dispersion is never shown as
  `0.00 ms`, a filtered or unanswered path is never shown as
  stable, and an aggregate names its population and window.
- **Subject, definition, sample, and age are stated in words,
  never a bare millisecond value.** Every jitter names its
  subject, endpoints, value with unit, dispersion definition,
  sample count or window, and age, and what happens on loss,
  expiry, or failure in FA and EN where the surface does not
  already name them ("tunnel jitter: 4.20 ms mean deviation
  by ping inside the tunnel; 20 of 20 received; sampled just
  now"), and any badge only reinforces the word. Definition,
  sample, age, and warning points are Backend facts and are
  never decided by a browser timer or hardcoded millisecond
  threshold; `title` alone is never the jitter.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable jitter, value, definition, or
  age result is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently swallowed
  fetch; a failed read names the failure and the retry and
  never leaves a stale jitter dressed as current, and a
  stale sample shown before fresh data is never shown as
  fresh. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit probe action, read-only
  declaration, or history-window selection — with its
  keyboard model stated once; the same jitter is never an
  unnamed spread on one surface and a named probe on another
  without a verdict recording why. Re-measuring or
  reclassifying a jitter states whether it applies
  immediately, on restart, or on expiry, what sample it will
  replace or retain, and what the rollback is, before the
  operator commits; a destructive action beside jitter
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Measured,
  stale, unmeasured, unanswered, down, not applicable, and
  unreported are different facts, each named in words; none
  is encoded only as 0, an empty field, a missing row, a
  bare dash, or a default the browser supplies. A changed
  definition is never applied silently: the current
  definition and the definition that will apply are both
  named before saving, and changing a probe states its
  endpoints and sample scope before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published value, unit, endpoints,
  definition, sample, and age; a rounded value is named as
  rounded beside the published precision and never silently
  replaces it, a value is never shown without its subject
  and definition, an aggregate names the population it
  spreads over, and a secret beside a jitter is never jitter
  text. Card, table, and copied report carry the same value
  at the same declared precision, or name why they differ.
- **Type and colour come from tokens only.** Jitter text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Measured, stale, unmeasured, unanswered,
  and warning states are never carried by accent colour,
  badge, dot, or glyph alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical jitter values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses measured and stale,
  value and definition, Iran and foreign, inside and outside
  the tunnel, or sample and aggregate. Fixed agent order
  under D4 is never re-sorted by jitter.
- **A jitter keeps its identity and actions.** Each jitter
  names its subject in words, its subject, definition,
  sample, and age, and consequence are stated beside it and
  never by colour or glyph alone, and any action inside or
  beside a jitter is a real control keeping the 32px
  fine-pointer and 44px touch floors. No jitter option,
  member, or exact value is reachable only by hover or
  `title`.
- **Size and survival are declared.** A jitter wraps with its
  surface without clipping subject, definition, sample, age,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating jitter is a named variant with a
  keyboard-reachable path to the full sample window, never
  an omitted row alone. In forced-colors, jitter identity
  and state survive in system colours and words; under
  reduced-motion, jitter changes still without moving
  content or implying a fresh measurement that did not
  happen.

## 4. Proposal gate

Every jitter change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a min/max pair, or direct labelling cannot carry the
meaning as well; the jitter identity, subject, endpoints,
dispersion definition, method, sample, and age, loss,
admission, and expiry semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the jitter takes effect; the variant
and its control pattern and measured/stale/unmeasured rule;
the surfaces and sections affected; the jitter and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; jitter wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not measured. Repurposing a
jitter to fake evidence, hide a pending change, widen a
definition silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven jitter
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Jitter proof, every change

Proof is per surface, never per jitter in isolation, in FA
and EN, light and dark.

- Every jitter actually takes effect with its declared
  variant and semantics: the declared subject, endpoints,
  definition, sample, and age, and consequence are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- The jitter is announced with its subject and scope;
  measured, stale, and unmeasured read in words, and empty,
  loading, and failed states are named, never a stale
  jitter, a bare dash, a hidden hint, or a silently
  swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  measured/stale, value/definition, Iran/foreign, or
  inside/outside pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  definition, value, age, consequence, or action control is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  jitter; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; jitter controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a jitter change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, jitter
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never jitter acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared jitter
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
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
  of 62 keys are wired today. Jitter state and empty text
  follow the same rule; no jitter or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A jitter inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No jitter change waives either gate; a destructive
  jitter action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no jitter labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection jitter pattern is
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
one jitter score. A jitter change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, definition, and identity in words, C4 jitter,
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
the only pass; family and semantics, definition and identity,
jitter and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one word carries a doctor
card honestly naming inside/outside target, loss, and min/max
beside an undefined two-decimal value that coerces unreported
dispersion to `0.00 ms` under a browser-decided 25 ms Unstable
point, a copied report at one decimal that drops underlay
jitter, a benchmark pair column of bare `jitter_ms` or dash
with legacy and unreported collapsed, and latency surfaces
elsewhere with no dispersion word at all, with unknown,
loading, and failed collapsed into dashes and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| JIT1 | Manager verdict adopting this jitter process | Manager, UI/UX |
| JIT2 | One jitter family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| JIT3 | Subject, endpoints, dispersion definition, method, sample, age, and warning-point declared for every variant, FA and EN | Frontend #1, Backend |
| JIT4 | Subject identity, endpoints, definition, sample, age, and consequence in words, never a bare millisecond value or coerced zero | Frontend #1, QA |
| JIT5 | Unknown, loading, and failed jitter states named | Frontend #2, Backend |
| JIT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| JIT7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| JIT8 | Jitter state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| JIT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| JIT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next probe, session, aggregate, history,
or benchmark jitter change so variant, value, definition, and
age apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains
last, after a recount.
