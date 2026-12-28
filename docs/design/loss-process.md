# Loss process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (loss presentation, naming,
loss variants, method/sample/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every packet loss shown to or acted on by an operator — a
measured share of sent packets that did not arrive between
named endpoints: doctor packet loss, fleet and tunnel loss,
agent vitals loss, spoof-tester max-loss filtering, and
benchmark loss. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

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
| Loss presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared loss treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Loss identity, subject, endpoints, method, sent/received sample, age, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each loss measures, between which endpoints, by which
method, over what sample, how old it is, and what warning
point or consequence applies; UI/UX states how that loss
is presented, named, and reached. Neither may invent the
other's half: a loss never states a value, method, sample,
age, or warning point Backend did not publish, and no
measured, stale, or unmeasured state is derived from a
browser timer, a browser default, or a guess about what
probably answered.

## 2. Losses on merged `dev` today

No loss component ships, and loss meaning is rebuilt per
surface under competing words. Across the eleven panel script,
markup, and style files checked, `loss` appears 59 times,
`Loss` 28, `loss_pct` 8, `packet_loss` 6, and `lossy` 7,
while `retransmit` and `forced-colors` are zero; whether a
value is a doctor probe share, a fleet history share, a live
tunnel vital, a filter threshold, or a benchmark result is
carried by adjacency, local labels, and styling.

The doctor probe is the fullest grammar and still local. Its
card ships a bare dash (`index.html:3036`), then names packet
loss as a whole percent with received/sent beside it and the
inside-the-tunnel or outside peer target in words
(`app.js:8361`), the honest exception that proves sample and
subject can be stated. Yet its High loss and Unstable badge
points — loss over 15, or over 2 with jitter over 25 — are
decided in the browser (`app.js:8368-8369`), the underlay row
collapses untested to a dash and no-reply to a word beside a
percent (`app.js:8364`), and a missing `packet_loss` is
rendered as 0% by `|| 0`, so unreported and zero loss are one
picture.

Fleet and tunnel values are a second grammar of bare percents.
The fleet card prints `loss_pct` with a percent sign when
samples exist and a bare dash otherwise, with no sent/received,
window, or age beside it (`app.js:9171`), while its sparkline
keeps a loss mark per downsampled bucket as an aria-hidden
line with no word at all (`app.js:9106-9122`), so a bucket with
any loss and a bucket with total loss look alike and neither
is announced. The mesh tunnel detail repeats the bare percent
or dash (`mesh.js:1283`), and agent vitals show the loss vital
only when `loss_pct` is above zero (`meshtabs.js:1669`), so
measured zero loss, unmeasured loss, and unreported loss are
all the same absence.

The spoof tester is a third grammar: loss as a filter the
operator sets. Its Max loss % field ships 20 with no range or
consequence beside it (`app.js:6787`), an empty or invalid
value is silently replaced with 20 on submit (`app.js:6812`),
and results honestly name received/sent beside a one-decimal
loss percent per IP (`app.js:6856-6858`) — but only for IPs
that passed, so the loss that excluded the rest is never
shown, and the empty result only advises a higher threshold
(`app.js:6854`).

Benchmark loss is a fourth grammar. Core benchmark rows print
loss to two decimals only for measured ok rows and a bare dash
otherwise (`app.js:10220-10222`), so failed, stopped,
unmeasured, and legacy rows share one dash, with no
sent/received, method window, or age beside the percent.
Anti-loss is a fifth, purely adjectival grammar: KCP options
promise "Anti-Loss" and resending lost packets for lossy links
(`index.html:2353`, `app.js:6328`) and kernel hints call links
lossy (`index.html:2760`) with no measured loss, threshold, or
consequence beside the claim. `title=` appears 114 times
across the checked files, with no declared rule for which
signal a loss uses.

## 3. The loss contract

- **A loss must earn its method.** A loss is presented only
  when it names a real, Backend-published measurement between
  named endpoints and a manager verdict records why that variant,
  rather than a state word, a count, or direct labelling, carries
  the meaning. A loss never creates a value, method, sample,
  age, or warning point Backend did not publish, never substitutes
  for a heading, caption, or empty state, and operational status
  is never carried by a loss alone. Inventing a loss dialect
  per section, and calling a probe share, a history share, or a
  filter threshold the same loss without a published method,
  are forbidden.
- **One family, named variants, declared semantics.** A loss
  is exactly one of: probe loss (sent/received share to a named
  target, method and age named); live loss (tunnel or agent
  vital over a named window, sample named); history loss
  (sampled series, cadence, retained window, and per-bucket
  meaning named); filter loss (an operator-set maximum that
  admits or excludes, consequence named); or benchmark loss
  (one method probed through a named pair, run state named).
  Each variant states its subject, endpoints, method,
  sent/received sample, age, and filtering/expiry consequence
  in the same declaration and is never a second toast, badge,
  or bare percent in loss clothing.
- **Measured, stale, and unmeasured are three facts.** Measured
  is a value from the declared method and sample, stale is that
  value past its Backend-published age, and unmeasured is no
  value from that method; each is named in words and never
  collapsed into one toast, badge, or success signal. A measured zero
  loss is never hidden as absence, total loss (no reply) is
  never shown as a percent alone, and an aggregate names its
  population, sent/received sample, and window.
- **Subject, method, sample, and age are stated in words, never
  a bare percent value.** Every loss names its subject,
  endpoints, value with unit, method, sample count or window,
  and age, and what happens on filtering, expiry, or failure in
  FA and EN where the surface does not already name them
  ("tunnel loss: 3% (97/100 received) by ICMP probe to the
  foreign server; sampled just now"), and any badge only reinforces the word.
  Method, sample, age, and warning points are Backend facts and
  are never decided by a browser timer or hardcoded percent
  threshold; `title` alone is never the loss.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable loss, value, method, or
  age result is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale loss dressed as current,
  and a stale sample shown before fresh data is never
  shown as fresh. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit probe action, read-only declaration, or history-window selection —
  with its keyboard model stated once; the same loss is
  never a hidden zero on one surface and a named probe
  on another without a verdict recording why.
  Re-measuring or reclassifying a loss states whether it
  applies immediately, on restart, or on expiry, what sample it will
  replace or retain, and what the rollback is,
  before the operator commits; a destructive action beside loss
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Measured zero, measured
  partial, total loss, stale, unmeasured, filtered, down, not
  applicable, and unreported are different facts, each named in words; none
  is encoded only as 0, an empty field, a missing row, a
  bare dash, or a default the browser supplies. A
  changed method is never applied silently: the current
  method and the method that will apply are both named
  before saving, and changing a probe states its endpoints and sample scope before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published value, unit, endpoints, method, sample, and age; a rounded value is named as rounded beside
  the published precision and never silently replaces it, a
  value is never shown without its subject and method, an aggregate names the population it sums,
  and a secret beside a loss is never loss text.
- **Type and colour come from tokens only.** Loss text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Measured, stale, unmeasured, filtered, and
  warning states are never carried by accent colour, badge,
  dot, or glyph alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical loss values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses measured and stale, sent and
  received, Iran and foreign, inside and outside the tunnel, or sample and aggregate.
  Fixed agent order under D4 is never re-sorted by loss.
- **A loss keeps its identity and actions.** Each loss
  names its subject in words, its subject, method, sample, and age,
  and consequence are stated beside it and never by colour
  or glyph alone, and any action inside or beside a loss is
  a real control keeping the 32px fine-pointer and 44px touch
  floors. No loss option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** A loss wraps with its
  surface without clipping subject, method, sample,
  age, consequence, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating loss is a named variant with a
  keyboard-reachable path to the full sample window, never an omitted
  row alone. In forced-colors, loss identity and state
  survive in system colours and words; under reduced-motion,
  loss changes still without moving content or implying a
  fresh measurement that did not happen.

## 4. Proposal gate

Every loss change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a count, or direct labelling cannot carry the meaning
as well; the loss identity, subject, endpoints, method, sample, and age, drop,
admission, and expiry semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the loss takes effect; the variant
and its control pattern and measured/stale/unmeasured
rule; the surfaces and sections affected;
the loss and call-site denominator counted on merged `dev`
before the change, script-injected markup included; loss
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not measured. Repurposing
a loss to fake evidence, hide a pending change, widen
method silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven loss
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Loss proof, every change

Proof is per surface, never per loss in isolation, in FA and
EN, light and dark.

- Every loss actually takes effect with its declared
  variant and semantics: the declared subject, endpoints, method, sample, and age, and
  consequence are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The loss is announced with its subject and scope;
  measured, stale, and unmeasured read in words, and empty,
  loading, and failed states are named, never a stale loss,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  measured/stale, value/method, Iran/foreign, or Iran/foreign
  pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, method,
  value, age, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  loss; removing colour and badge styling loses no information.
- Focus survives update and re-render; loss controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a loss change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, loss
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never loss acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared loss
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
  of 62 keys are wired today. Loss state and empty text
  follow the same rule; no loss or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A loss inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No loss change waives either gate; a destructive
  loss action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no loss labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection loss pattern is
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
one loss score. A loss change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, method, and identity in words, C4 loss,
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
the only pass; family and semantics, method and identity,
loss and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one meaning carries a doctor
probe honestly naming received/sent beside browser-decided
15 and 2 percent badge points and a `|| 0` zero, fleet and
mesh bare percents or dashes with an aria-hidden sparkline
loss mark, agent vitals hiding measured zero loss, a spoof
filter silently restoring 20 and hiding excluded loss, and
benchmark two-decimal loss or one dash for every unmeasured
state, with unknown, loading, and failed collapsed into
dashes or absence and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| LOS1 | Manager verdict adopting this loss process | Manager, UI/UX |
| LOS2 | One loss family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| LOS3 | Subject, endpoints, method, sample, age, and warning-point declared for every variant, FA and EN | Frontend #1, Backend |
| LOS4 | Subject identity, endpoints, method, sample, age, and consequence in words, never a bare percent value | Frontend #1, QA |
| LOS5 | Unknown, loading, and failed loss states named | Frontend #2, Backend |
| LOS6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| LOS7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| LOS8 | Loss state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| LOS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LOS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next probe, live, history, filter, or benchmark loss change so variant, value, sample,
and age
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
