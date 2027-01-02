# Backlog process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (backlog presentation, naming,
backlog variants, depth/capacity/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every backlog shown to or acted on by an operator — work,
packets, decisions, or messages accumulating faster than
they are served: listen
backlog and kernel occupancy, unread notifications and
open alerts, pending confirmations awaiting an operator
decision, queued agent and group updates, and truncated
audit and error history.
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
| Backlog presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared backlog treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backlog identity, subject, depth, capacity, drain, drop, admission, and expiry semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each backlog holds, how deep it is against what capacity,
what drains it and at what consequence, and what happens
on overflow, drop, expiry, refusal, or cancellation;
UI/UX states how that backlog is presented, named, and
reached. Neither may invent the other's half: a backlog
never states a depth, capacity, drain rate, or drop
consequence Backend did not publish, and no accumulating,
draining, or cleared state is derived from a browser
timer, a badge cap, or a guess about what probably piled up.

## 2. Backlogs on merged `dev` today

No backlog component ships, and backlog meaning is rebuilt
per surface under competing words. Across the eleven panel
script, markup, and style files checked, `backlog` appears
once, `backlog` 12 times, `accumulating` 5, `pending` 56, and
`waiting` 33, while `depth` appears once and
`forced-colors` zero times; whether work is accumulating,
awaiting a decision, unread, truncated, or merely not yet
reported is carried by adjacency, local badges, and styling.

The only named backlog is a capacity, not a depth. "Listen
backlog" ships as a bare dash (`index.html:3094`) and is
filled with the `somaxconn` ceiling or the same dash
(`app.js:8417`), so the operator sees how deep the listen
backlog may grow, never how deep it is, whether connections
are being refused, or whether the value was unreported.
Kernel occupancy is a second grammar: connection tracking
states used over maximum in words, but its 70% warning and
90% error points are decided in the browser and its drop
consequence appears only at the warning point
(`app.js:5821-5825`), while socket buffers are a bare
receive/send pair with a hardcoded byte threshold
(`app.js:5819`). A backlog, its capacity, and its warning
point are three facts in three dialects.

Attention backlog is a third grammar. The notification
badge caps unread at `9+` and hides entirely on a failed
read or at zero (`app.js:12304-12305`), so unread, none,
and unreadable share one absence; the open-alert list
slices to four with no remainder word (`app.js:12292-12294`),
while the inbox itself honestly names loading, failed, and
empty and pages older messages (`app.js:12307-12322`) — the
honest exception that proves the rule is local. Pending
confirmations are a fourth grammar: a KPI counts them and
colours warn above zero (`mesh.js:608`), while the banner
fetches the pending list and shows only the first item,
naming agent and countdown but never the profile kind or
content awaiting confirmation, and a failed fetch hides the
banner entirely (`mesh.js:2013-2048`), so an unreadable
decision backlog looks exactly like an empty one.

Work and history backlogs are a fifth grammar. A accumulating
agent update honestly waits for the agent to report its
running version with no optimistic swap
(`meshtabs.js:3476-3478`), but no position, length, order,
or expected wait is named; a group update is a toast and
ok/failed counts with no member list beside the action
(`meshtabs.js:121-123`, `3392`). The audit history is
truncated by a hardcoded `limit=200` whose label counts
what is shown without a word that older events sit beyond
the cap (`mesh.js:1820-1828`), and the error count is an
English-only `recorded` suffix beside a bare length that
vanishes entirely at zero (`app.js:4685`). `title=` appears
114 times across the checked files, with no declared rule
for which signal a backlog uses.

## 3. The backlog contract

- **A backlog must earn its depth.** A backlog is presented only
  when it names a real, Backend-published accumulation of
  work, packets, decisions, or messages and a manager verdict
  records why that variant, rather than a state word, a count,
  or direct labelling, carries the meaning. A backlog never
  creates a depth, capacity, drain, or drop consequence
  Backend did not publish, never substitutes for a heading,
  caption, or empty state, and operational status is never
  carried by a backlog alone. Inventing a backlog dialect per
  section, and calling pending, unread, or truncated a
  backlog without a published depth and capacity, are forbidden.
- **One family, named variants, declared semantics.** A backlog
  is exactly one of: packet backlog (listen backlog or kernel
  occupancy, depth and capacity named); attention backlog (unread messages or
  open alerts, remainder and read consequence named);
  decision backlog (items awaiting an operator decision,
  deadline and expiry consequence named); work backlog
  (admitted jobs awaiting service, subject and order named);
  or history backlog (truncated audit or error history, cap
  and older remainder named).
  Each variant states its subject, depth, capacity, drain
  rule, scope, and overflow/expiry consequence in the same
  declaration and is never a second toast, badge, or bare
  count in backlog clothing.
- **Accumulating, draining, and cleared are three facts.**
  Accumulating is what arrived faster than service, draining
  is what the subject last reported being served, and cleared
  is what reached zero by service, decision, or expiry; each
  is named in words and never collapsed into one toast,
  badge, or success signal. A capacity is never shown as a
  depth, a capped badge never as an exact count, and a
  decision backlog names every waiting item or its exact
  remainder.
- **Depth, capacity, and drain are stated in words, never a
  bare count or badge cap.** Every backlog names its subject,
  the exact scope it covers, its depth against capacity with
  denominator and unit, what drains it, and what happens on
  overflow, drop, expiry, or cancellation in FA and EN where
  the surface does not already name them ("listen backlog:
  41 of 128 waiting on this server; new connections are
  refused when full"), and any bar or badge only reinforces
  the word. Depth, capacity, drain, and warning points are
  Backend facts and are never decided by a browser timer or
  ratio; `title` alone is never the backlog.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable backlog, depth, capacity, or
  drain result is named in words and never a bare dash, a
  hidden badge or banner, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale backlog dressed as current,
  and an unreadable decision or attention backlog is never
  shown as empty. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit drain or read action, confirm/
  rollback pair, cancel action, or read-only declaration —
  with its keyboard model stated once; the same backlog is
  never a dialog status line on one surface and a toast
  suffix on another without a verdict recording why.
  Draining, capping, or clearing a backlog states whether it
  applies immediately, on drain, or on expiry, what it will
  drop, refuse, or admit, and what the rollback is,
  before the operator commits; a destructive backlog action
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** No backlog,
  empty, paused, expired, refused, not draining, and
  unreported are different facts, each named in words; none
  is encoded only as 0, an empty field, a missing row, a
  hidden banner, or a default the browser supplies. A
  resized capacity is never submitted silently: the typed
  capacity and the capacity that will apply are both named
  before saving, and widening a backlog states the
  widened scope before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published depth, capacity, unit, scope,
  and drain; a converted unit is named as converted beside
  the published value and never silently replaces it, a
  depth is never shown without its backlog and capacity
  denominator, an aggregate names the population it sums,
  and a secret inside a backlog is never backlog text.
- **Type and colour come from tokens only.** Backlog text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Accumulating, draining, cleared, expired, and
  warning states are never carried by accent colour, bar
  segment, dot, or glyph alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical backlog values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses accumulating and draining, depth and
  capacity, Iran and foreign, or oldest and newest item.
  Fixed agent order under D4 is never re-sorted by backlog.
- **A backlog keeps its identity and actions.** Each backlog
  names its subject in words, its depth, capacity, drain,
  and consequence are stated beside it and never by colour
  or glyph alone, and any action inside or beside a backlog is
  a real control keeping the 32px fine-pointer and 44px touch
  floors. No backlog option, member, or exact value is
  reachable only by hover.
- **Size and survival are declared.** A backlog wraps with its
  surface without clipping subject, depth, capacity,
  drain, consequence, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating backlog is a named variant with a
  keyboard-reachable path to the full backlog, never an omitted
  row alone. In forced-colors, backlog identity and state
  survive in system colours and words; under reduced-motion,
  backlog changes still without moving content or implying a
  drain that did not happen.

## 4. Proposal gate

Every backlog change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a count, or direct labelling cannot carry the meaning
as well; the backlog identity, subject, depth, capacity, drain, drop,
admission, and expiry semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the backlog takes effect; the variant
and its control pattern and accumulating/draining/cleared
rule; the surfaces and sections affected;
the backlog and call-site denominator counted on merged `dev`
before the change, script-injected markup included; backlog
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not accumulating. Repurposing
a backlog to fake evidence, hide a pending change, widen
capacity silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven backlog
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Backlog proof, every change

Proof is per surface, never per backlog in isolation, in FA and
EN, light and dark.

- Every backlog actually takes effect with its declared
  variant and semantics: the declared subject, depth, capacity, drain, and
  consequence are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The backlog is announced with its subject and scope;
  accumulating, draining, and cleared read in words, and empty,
  loading, and failed states are named, never a stale backlog,
  a bare dash, a hidden banner, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  accumulating/draining, depth/capacity, or Iran/foreign
  pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, depth,
  capacity, drain, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  backlog; removing colour and bar styling loses no information.
- Focus survives update and re-render; backlog controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a backlog change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, backlog
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never backlog acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared backlog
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
  of 62 keys are wired today. Backlog state and empty text
  follow the same rule; no backlog or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A backlog inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No backlog change waives either gate; a destructive
  backlog action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no backlog labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection backlog pattern is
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
| Fix backlog 1, 28 | 2 closed / 14 partial / 12 open |
| SC9 copy keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into
one backlog score. A backlog change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
depth, capacity, and identity in words, C4 backlog,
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
the only pass; family and semantics, depth and identity,
backlog and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one meaning carries a
listen backlog that is a capacity with no depth, kernel
occupancy with browser-decided warning points, an unread
badge capped at 9+ and hidden on failure, a decision
backlog reduced to its head with a failed read hidden as
empty, a work backlog with no position or order, and a
history backlog truncated with no older remainder, with
unknown, loading, and failed collapsed into dashes and
hidden badges and banners and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| BKL1 | Manager verdict adopting this backlog process | Manager, UI/UX |
| BKL2 | One backlog family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| BKL3 | Subject, depth, capacity, drain, drop, admission, and expiry declared for every variant, FA and EN | Frontend #1, Backend |
| BKL4 | Subject identity, depth, capacity, drain, and consequence in words, never a bare count or badge cap | Frontend #1, QA |
| BKL5 | Empty, loading, and failed backlog states named | Frontend #2, Backend |
| BKL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| BKL7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| BKL8 | Backlog state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| BKL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| BKL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next packet, attention, decision,
work, or history backlog change so variant, depth, capacity,
and drain
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
