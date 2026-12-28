# Buffer process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (buffer presentation, naming,
buffer variants, capacity/occupancy/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every buffer shown to or acted on by an operator — data held between a producer and a consumer: kernel
socket-buffer ceilings and listen backlog, applied TCP
buffer tuning, terminal scrollback and search, and retained
chart, connection, and cached-traffic history.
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
| Buffer presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared buffer treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Buffer identity, subject, capacity, occupancy, eviction, drop, admission, and expiry semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each buffer holds, how full it is against what capacity,
what evicts from it and at what consequence, and what happens
on overflow, drop, expiry, refusal, or cancellation;
UI/UX states how that buffer is presented, named, and
reached. Neither may invent the other's half: a buffer
never states an occupancy, capacity, eviction rate, or drop
consequence Backend did not publish, and no filling,
draining, or cleared state is derived from a browser
timer, a rounded pair, or a guess about what probably filled.

## 2. Buffers on merged `dev` today

No buffer component ships, and buffer meaning is rebuilt per
surface under competing words. Across the eleven panel script,
markup, and style files checked, `buffer` appears 11 times and
`Buffer` twice, `cache` 78, `drain` 13, and `jitter` 9, while
`bloat`, `tcp_rmem`, `tcp_wmem`, `netdev_max_backlog`, `flush`,
and `forced-colors` are all zero; whether a value is a kernel
ceiling, an applied tuning target, retained terminal output,
or silently evicted history is carried by adjacency, local
labels, and styling.

Socket buffers are the fullest grammar and still local. The
kernel row prints receive/send maxima as a bare pair, rounds
them to one-decimal MB or whole KB, and renders an unreported
side as a bare dash (`app.js:5810`, `5818-5820`); its ok/warn
point is the smaller side against a hardcoded 8 MiB decided in
the browser, and its note says only "Receive / send maximum"
or "Too small for fast, long links", so current occupancy,
autotuning range, per-socket effect, and any latency cost of a
larger buffer are never named. The neighbouring connection-
tracking row honestly states used over maximum in words
(`app.js:5821-5825`) — the exception that proves the rule is
local — while the listen backlog beside them is a capacity
with no depth (`index.html:3094`, `app.js:8417`).

Applied tuning is a second grammar for the same fact. The
Optimize hint promises "16 MB TCP buffers" inside a hidden
hint (`index.html:1940`), while its confirmation says only
"larger TCP buffers" and that current settings are saved for
Restore (`app.js:6106`), so the exact target lives in one
surface, a comparative in another, and neither states the
before value, the receive/send split, persistence, or whether
the running kernel accepted the target; success is a toast and
the raw action output (`app.js:6110-6113`). A buffer target,
an applied ceiling, and a restored ceiling are three facts in
one success signal.

Retained output is a third grammar. The terminal keeps a
hardcoded 5,000-line scrollback (`app.js:5664`) that no surface
names; its Search button carries "Search in buffer" only in
`title` (`index.html:3460`), search itself is a real keyboard
path with Enter/Shift+Enter/Escape (`app.js:5755-5763`), and
Clear clears the screen with no word on whether scrollback is
discarded (`index.html:3462`, `app.js:5743`), so the operator
cannot tell what history exists, what was evicted past 5,000
lines, or what Clear destroyed. Chart and connection history
are a fourth, invisible grammar: series silently shift out
past 90 points and connection history past 360 entries
(`app.js:12191`, `12666`) with no retained-window word beside
the chart, and cached traffic hydrates from local storage
before fresh data arrives (`app.js:2602-2619`), so retained,
evicted, and stale-buffered are one picture. `title=` appears
113 times across the checked files, with no declared rule for
which signal a buffer uses.

## 3. The buffer contract

- **A buffer must earn its capacity.** A buffer is presented only
  when it names a real, Backend-published holding of
  packets, output, or history between producer and consumer and a manager verdict
  records why that variant, rather than a state word, a count,
  or direct labelling, carries the meaning. A buffer never
  creates an occupancy, capacity, eviction, or drop consequence
  Backend did not publish, never substitutes for a heading,
  caption, or empty state, and operational status is never
  carried by a buffer alone. Inventing a buffer dialect per
  section, and calling a ceiling, a cache, or a retained
  window a buffer without a published capacity and eviction
  rule, are forbidden.
- **One family, named variants, declared semantics.** A buffer
  is exactly one of: kernel buffer (socket receive/send
  ceilings or listen backlog, capacity and occupancy named);
  tuning buffer (an applied target such as 16 MB TCP buffers,
  before/after and persistence named); retained-output buffer
  (terminal scrollback, line cap and clear consequence named);
  history buffer (chart or connection series, retained window
  and eviction named); or cache buffer (locally retained data
  shown before fresh data, age and freshness named).
  Each variant states its subject, capacity, occupancy,
  eviction rule, scope, and overflow/expiry consequence in the same
  declaration and is never a second toast, badge, or bare
  pair in buffer clothing.
- **Filling, draining, and cleared are three facts.**
  Filling is what arrived faster than the consumer, draining
  is what the subject last reported being consumed, and cleared
  is what reached zero by consumption, eviction, or expiry; each
  is named in words and never collapsed into one toast,
  badge, or success signal. A capacity is never shown as an
  occupancy, a tuning target never as an applied ceiling, and
  a retained window names its cap and what was evicted.
- **Capacity, occupancy, and eviction are stated in words, never a
  bare pair or rounded value.** Every buffer names its subject,
  the exact scope it covers, its occupancy against capacity with
  denominator and unit, what evicts from it, and what happens on
  overflow, drop, expiry, or cancellation in FA and EN where
  the surface does not already name them ("socket buffers:
  receive ceiling 16 MB, send ceiling 16 MB on this server;
  occupancy not reported"), and any bar or badge only reinforces
  the word. Capacity, occupancy, eviction, and warning points are
  Backend facts and are never decided by a browser timer or
  hardcoded byte threshold; `title` alone is never the buffer.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable buffer, occupancy, capacity, or
  eviction result is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale buffer dressed as current,
  and cached data shown before fresh data is never
  shown as fresh. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit apply or clear action, confirm/
  restore pair, search action, or read-only declaration —
  with its keyboard model stated once; the same buffer is
  never a hidden hint on one surface and a confirmation
  comparative on another without a verdict recording why.
  Resizing, capping, or clearing a buffer states whether it
  applies immediately, on restart, or on expiry, what it will
  drop, evict, or retain, and what the rollback is,
  before the operator commits; a destructive buffer action
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** No buffer,
  empty, full, expired, evicting, not draining, and
  unreported are different facts, each named in words; none
  is encoded only as 0, an empty field, a missing row, a
  hidden hint, or a default the browser supplies. A
  resized capacity is never applied silently: the current
  capacity and the capacity that will apply are both named
  before saving, and widening a buffer states the
  latency and memory scope before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published occupancy, capacity, unit, scope,
  and eviction; a converted or rounded unit is named as converted beside
  the published value and never silently replaces it, an
  occupancy is never shown without its buffer and capacity
  denominator, an aggregate names the population it sums,
  and a secret inside a buffer is never buffer text.
- **Type and colour come from tokens only.** Buffer text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Filling, draining, cleared, expired, and
  warning states are never carried by accent colour, bar
  segment, dot, or glyph alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical buffer values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses filling and draining, occupancy and
  capacity, receive and send, Iran and foreign, or oldest and newest item.
  Fixed agent order under D4 is never re-sorted by buffer.
- **A buffer keeps its identity and actions.** Each buffer
  names its subject in words, its capacity, occupancy, eviction,
  and consequence are stated beside it and never by colour
  or glyph alone, and any action inside or beside a buffer is
  a real control keeping the 32px fine-pointer and 44px touch
  floors. No buffer option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** A buffer wraps with its
  surface without clipping subject, capacity, occupancy,
  eviction, consequence, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating buffer is a named variant with a
  keyboard-reachable path to the full retained window, never an omitted
  row alone. In forced-colors, buffer identity and state
  survive in system colours and words; under reduced-motion,
  buffer changes still without moving content or implying a
  drain that did not happen.

## 4. Proposal gate

Every buffer change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a count, or direct labelling cannot carry the meaning
as well; the buffer identity, subject, capacity, occupancy, eviction, drop,
admission, and expiry semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the buffer takes effect; the variant
and its control pattern and filling/draining/cleared
rule; the surfaces and sections affected;
the buffer and call-site denominator counted on merged `dev`
before the change, script-injected markup included; buffer
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not filling. Repurposing
a buffer to fake evidence, hide a pending change, widen
capacity silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven buffer
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Buffer proof, every change

Proof is per surface, never per buffer in isolation, in FA and
EN, light and dark.

- Every buffer actually takes effect with its declared
  variant and semantics: the declared subject, capacity, occupancy, eviction, and
  consequence are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The buffer is announced with its subject and scope;
  filling, draining, and cleared read in words, and empty,
  loading, and failed states are named, never a stale buffer,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  filling/draining, occupancy/capacity, receive/send, or Iran/foreign
  pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, capacity,
  occupancy, eviction, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  buffer; removing colour and bar styling loses no information.
- Focus survives update and re-render; buffer controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a buffer change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, buffer
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never buffer acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared buffer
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
  of 62 keys are wired today. Buffer state and empty text
  follow the same rule; no buffer or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A buffer inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No buffer change waives either gate; a destructive
  buffer action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no buffer labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection buffer pattern is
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
one buffer score. A buffer change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
capacity, occupancy, and identity in words, C4 buffer,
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
the only pass; family and semantics, capacity and identity,
buffer and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one meaning carries a
socket-buffer pair rounded with a browser-decided 8 MiB
warning point and no occupancy, a 16 MB tuning target in a
hidden hint beside a comparative confirmation, a 5,000-line
terminal scrollback named only in `title` with an unnamed
clear consequence, and chart, connection, and cached history
evicted or hydrated silently, with unknown, loading, and
failed collapsed into dashes and hidden hints and no
forced-colors layer, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| BFR1 | Manager verdict adopting this buffer process | Manager, UI/UX |
| BFR2 | One buffer family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| BFR3 | Subject, capacity, occupancy, eviction, drop, admission, and expiry declared for every variant, FA and EN | Frontend #1, Backend |
| BFR4 | Subject identity, capacity, occupancy, eviction, and consequence in words, never a bare pair or rounded value | Frontend #1, QA |
| BFR5 | Empty, loading, and failed buffer states named | Frontend #2, Backend |
| BFR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| BFR7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| BFR8 | Buffer state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| BFR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| BFR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next kernel, tuning, retained-output,
history, or cache buffer change so variant, capacity, occupancy,
and eviction
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
