# Queue process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (queue presentation, naming,
queue variants, position/order/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every queue shown to or acted on by an operator — work or
packets held in an order before service: queued agent and
engine updates, group update queues, pending confirmations
awaiting an operator decision, benchmark items awaiting
their turn, kernel queue discipline, and listen backlog.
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
| Queue presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared queue treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Queue identity, membership, eligibility, order, priority, position, admission, and expiry semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each queue holds, who or what is waiting, in what order and
why, what position means, and what happens on admission,
expiry, refusal, or cancellation; UI/UX states how that queue
is presented, named, and reached. Neither may invent the
other's half: a queue never states a member, position, order,
priority, or wait consequence Backend did not publish, and no
queued, running, or done state is derived from a browser
timer, a toast, or a guess about what the queue probably did.

## 2. Queues on merged `dev` today

No queue component ships, and queue meaning is rebuilt per
surface under competing words. Across the eleven panel
script, markup, and style files checked, `queue` appears 12
times, `queued` 5, `pending` 56, and `waiting` 33, while
`FIFO`, `LIFO`, and `forced-colors` appear zero times;
whether work is admitted, waiting its turn, awaiting a
decision, or merely not yet reported is carried by adjacency,
local toasts, and styling.

The agent update queue is the most complete dialect and still
local. Confirming an update requires the server to answer
status `queued` and then says in words that it waits for the
agent to report its running version, with no optimistic
version swap (`meshtabs.js:3476-3478`) — the honest exception
that proves the rule is local — but no position, queue
length, order, priority, expected wait, or cancel path is
named, and the queued fact lives only in a status line inside
a dialog the operator can close. The group update is a queue
in name only: its button starts a "Group update queue" toast
(`meshtabs.js:121-123`, `3392`) and the last group is
summarised as ok/failed counts, with no member list, order,
current item, or per-agent position beside the action. An
engine enable/disable answers with an English-only "(queued)"
suffix on a success toast (`mesh.js:931`), so queued and
applied share one success signal and the queue is gone when
the toast is.

Pending confirmations are a second grammar: a queue of
decisions reduced to its head. A KPI counts pending
confirmations and colours warn above zero (`mesh.js:608`),
while the banner fetches the pending list and shows only the
first item, naming agent and countdown but never the profile
kind or content awaiting confirmation, and a failed fetch
hides the banner entirely (`mesh.js:2013-2048`), so a queue
that could not be read looks exactly like an empty one.
Benchmark items are a third grammar: per-item status maps to
Completed, Failed, Stopped, or a dim Pending fallback for any
unknown status (`app.js:10183-10191`), the phase line names
the current engine, and completed is a bare count
(`app.js:10195-10230`), but no waiting item names its
position, the order items will run, or why one waits behind
another.

Kernel queues are a fourth grammar with no operator queue at
all. Queue discipline is a table column, "Queue (fq)", whose
truthiness is decided in the browser, with `fq_codel` counted
as fair queue by a local rule (`app.js:10555`, `10570`), and
listen backlog is a mono value or a bare dash with no depth,
capacity, or drop consequence beside it (`index.html:3094`,
`app.js:8417`). `title=` appears 114 times across the checked
files, with no declared rule for which signal a queue uses.

## 3. The queue contract

- **A queue must earn its order.** A queue is presented only
  when it names a real, Backend-published set of waiting
  work, packets, or decisions and a manager verdict records
  why that variant, rather than a state word, a count, or
  direct labelling, carries the meaning. A queue never
  creates a member, position, order, priority, or wait
  consequence Backend did not publish, never substitutes for
  a heading, caption, or empty state, and operational status
  is never carried by a queue alone. Inventing a queue
  dialect per section, and calling pending, waiting, or
  backlog a queue without a published order, are forbidden.
- **One family, named variants, declared semantics.** A queue
  is exactly one of: work queue (admitted jobs awaiting
  service, subject and order named); decision queue (items
  awaiting an operator decision, deadline and expiry
  consequence named); run queue (items awaiting their turn
  in a declared run order); or packet queue (kernel queue
  discipline or listen backlog, depth and capacity named).
  Each variant states its subject, members, order rule,
  scope, and admission/expiry consequence in the same
  declaration and is never a second toast, badge, or bare
  count in queue clothing.
- **Admitted, waiting, and running are three facts.**
  Admitted is what the server accepted, waiting is what has
  not yet been served, and running is what the subject last
  reported in service; each is named in words and never
  collapsed into one toast, badge, or success signal. A
  queued update is never shown as running or applied until
  the subject reports it, a decision queue names every
  waiting item or its exact remainder, and a failed admission
  keeps the previously running state named with the failure.
- **Members, position, and order are stated in words, never a
  bare count or toast.** Every queue names its subject, the
  exact scope it covers, its members or length with
  denominator and unit, the order rule, and what happens on
  admission, expiry, refusal, or cancellation in FA and EN
  where the surface does not already name them ("agent
  update: queued, 3 of 12 waiting on this server; the agent
  reports its running version when served"), and any bar or
  countdown only reinforces the word. Position, priority,
  order, and warning points are Backend facts and are never
  decided by a browser timer or ratio; `title` alone is
  never the queue.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable queue, member, position, or
  admission result is named in words and never a bare dash,
  a hidden banner, an empty status, or a silently swallowed
  fetch; a failed read names the failure and the retry and
  never leaves a stale queue dressed as current, and an
  unreadable decision queue is never shown as empty. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit enqueue action, confirm/
  rollback pair, cancel action, or read-only declaration —
  with its keyboard model stated once; the same queue is
  never a dialog status line on one surface and a toast
  suffix on another without a verdict recording why.
  Joining, leaving, or reordering a queue states whether it
  applies immediately, on admission, or on expiry, what it
  will drop, refuse, or admit, and what the rollback is,
  before the operator commits; a destructive queue action
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** No queue,
  empty, paused, expired, refused, not running, and
  unreported are different facts, each named in words; none
  is encoded only as 0, an empty field, a missing row, a
  hidden banner, or a default the browser supplies. A
  reordered or prioritised item is never submitted silently:
  the typed order and the order that will apply are both
  named before saving, and widening a queue states the
  widened scope before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published members, position, unit,
  scope, and order; a converted unit is named as converted
  beside the published value and never silently replaces it,
  a position is never shown without its queue and
  denominator, an aggregate names the population it sums,
  and a secret inside a queue is never queue text.
- **Type and colour come from tokens only.** Queue text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Queued, waiting, running, expired, and
  warning states are never carried by accent colour, bar
  segment, dot, or glyph alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical queue values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses admitted and running,
  head and tail, Iran and foreign, or current and next item.
  Fixed agent order under D4 is never re-sorted by queue.
- **A queue keeps its identity and actions.** Each queue
  names its subject in words, its members, position, order,
  and consequence are stated beside it and never by colour
  or glyph alone, and any action inside or beside a queue is
  a real control keeping the 32px fine-pointer and 44px touch
  floors. No queue option, member, or exact value is
  reachable only by hover.
- **Size and survival are declared.** A queue wraps with its
  surface without clipping subject, members, position,
  order, consequence, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating queue is a named variant with a
  keyboard-reachable path to the full queue, never an omitted
  row alone. In forced-colors, queue identity and state
  survive in system colours and words; under reduced-motion,
  queue changes still without moving content or implying an
  admission that did not happen.

## 4. Proposal gate

Every queue change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a count, or direct labelling cannot carry the meaning
as well; the queue identity, membership, eligibility, order,
priority, position, admission, and expiry semantics as
published by Backend, including what happens on failure,
refusal, full, expiry, and rollback and when the queue takes
effect; the variant and its control pattern and admitted/
waiting/running rule; the surfaces and sections affected;
the queue and call-site denominator counted on merged `dev`
before the change, script-injected markup included; queue
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not queued. Repurposing
a queue to fake evidence, hide a pending change, widen
membership silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven queue
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Queue proof, every change

Proof is per surface, never per queue in isolation, in FA and
EN, light and dark.

- Every queue actually takes effect with its declared
  variant and semantics: the declared subject, members,
  position, order, and consequence are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The queue is announced with its subject and scope;
  admitted, waiting, and running read in words, and empty,
  loading, and failed states are named, never a stale queue,
  a bare dash, a hidden banner, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  admitted/running, head/tail, or Iran/foreign pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, member,
  position, order, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  queue; removing colour and bar styling loses no information.
- Focus survives update and re-render; queue controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a queue change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, queue
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never queue acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared queue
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
  of 62 keys are wired today. Queue state and empty text
  follow the same rule; no queue or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A queue inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No queue change waives either gate; a destructive
  queue action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no queue labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection queue pattern is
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
one queue score. A queue change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
members, position, and identity in words, C4 queue,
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
the only pass; family and semantics, members and identity,
queue and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one meaning carries an
update queue with no position or order, a group queue that is
a toast and ok/failed counts, a decision queue reduced to its
head with a failed read hidden as empty, benchmark items with
a dim Pending fallback and no run order, and kernel queue
discipline and backlog with browser-decided truth and bare
dashes, with unknown, loading, and failed collapsed into
dashes and hidden banners and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| QUE1 | Manager verdict adopting this queue process | Manager, UI/UX |
| QUE2 | One queue family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| QUE3 | Membership, eligibility, order, priority, position, admission, and expiry declared for every variant, FA and EN | Frontend #1, Backend |
| QUE4 | Subject identity, members, position, order, and consequence in words, never a bare count or toast | Frontend #1, QA |
| QUE5 | Empty, loading, and failed queue states named | Frontend #2, Backend |
| QUE6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| QUE7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| QUE8 | Queue state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| QUE9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| QUE10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next work, decision, run, or packet
queue change so variant, membership, position, and order
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
