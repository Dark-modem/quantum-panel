# Congestion process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (congestion presentation,
naming, congestion variants, algorithm/queue/state
presentation, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every congestion control shown to or acted on by an operator
— how a named subject paces and reacts on a named path:
kernel congestion algorithm and queue discipline, per-agent
kernel tuning, doctor kernel audit, transport-profile TCP
congestion and mKCP congestion, network optimization, and
any future aggregate or benchmark congestion claim. It
changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and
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
| Congestion presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared congestion treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Congestion identity, subject, path, algorithm, queue, pacing, eligibility, effect, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each congestion control governs, on which subject and path,
which algorithm and queue are configured and running, when a
change takes effect and persists, and what warning point or
consequence applies; UI/UX states how that congestion is
presented, named, and reached. Neither may invent the other's
half: a congestion surface never states an algorithm, queue,
pacing, eligibility, effect, or warning point Backend did
not publish, and no configured, running, or effective state
is derived from a browser prefix test, a browser preference
for one algorithm, or a guess about which queue probably
paces.

## 2. Congestion on merged `dev` today

No congestion component ships, and congestion meaning is
rebuilt per surface under competing grammars. Across the
eleven panel script, markup, and style files checked,
`congestion` appears 17 times, `Congestion` 7, `bbr` 20,
`BBR` 41, `qdisc` 6, and `fq_codel` once, while
`bufferbloat`, `ecn`, `ECN`, `retransmit`, `cwnd`, and
`forced-colors` are all zero; whether a value is a running
kernel algorithm, a queue discipline, a profile choice, an
mKCP on/off flag, or a browser verdict that one pairing is
best is carried by adjacency, local labels, and styling, and
no surface names queue occupancy, drop, marking, or window
behaviour beside the algorithm it celebrates.

The kernel network-stack row is the fullest grammar and still
local. It prints the reported algorithm and queue as one
pair, substituting a bare `?` for either missing half, and
the browser alone decides `ok` only when the algorithm is
exactly `bbr` and the queue starts with `fq`, with notes
claiming BBR with fq pacing, BBR works best with the fq
queue, or BBR keeps speed up on lossy links (`app.js:5815-5817`)
— the exception that proves algorithm and queue can be
stated together. Yet configured, running, and merely
recommended are one row, no subject, interface, path, age,
or persistence is named beside the pair, and any other
Backend-published algorithm is `warn` by browser rule rather
than by a published warning point. When kernel values cannot
be read the surface honestly says so in words
(`app.js:5844-5847`), but the badge and summary collapse to
bare dashes, so unreadable, unreported, and not applicable
share one summary signal.

Per-agent kernel tuning is a second grammar for the same
facts. It honestly counts how many agents report BBR, heads
separate BBR and Queue (fq) columns, and states it is
read-only until the apply path lands (`app.js:10553`,
`10560-10567`) — subject and read-only state in words. Yet
each cell is a check, a cross, a bare dash, or the raw
string, truth is decided in the browser by token and prefix
matching, and `fq_codel` counts as a fair queue the same way
`fq` does by a code comment (`app.js:10533-10540`,
`10570-10575`), so running, available, configured, and
browser-approved are one glyph and an offline or unread
agent is a dash beside a note truncated into `title`.

The doctor kernel card is a third grammar of bare algorithm.
It ships a bare dash under "Congestion control algorithm"
(`index.html:3089-3090`), then prints the reported algorithm
uppercased or the same dash, with a separate BBR On/Off badge
beside it (`app.js:8412-8414`), and its copyable report
prints the algorithm or `?` beside MSS, forwarding,
somaxconn, and nofile (`app.js:8465`). One fact therefore has
three spellings — pair, glyph, and uppercase token — with no
queue, subject beyond the card, age, or consequence in the
doctor, and unreported, unread, and not applicable are one
dash or question mark.

Transport-profile congestion is a fourth grammar, chosen
rather than reported. The Xray profile offers a "TCP
congestion" select whose options arrive from elsewhere, with
"System default" as the empty choice (`app.js:7375`), while
mKCP reduces congestion to an On checkbox beside upload and
download capacity, defaulting on when the transport is first
chosen (`app.js:7365`, `7420`, `7436`). Neither names what
the system default resolves to, which subject or path the
choice governs, when it takes effect, whether the running
transport accepted it, or what turning mKCP congestion off
does on a lossy path; configured and running are one control.

Network optimization is a fifth grammar, applied rather than
declared. Its confirmation honestly names FQ + BBR, larger
TCP buffers, GRE MTU, and MSS clamp together, says current
settings are saved for Restore, and promises the tunnel
keeps running (`app.js:6105-6106`) — effect and rollback in
words before commit. Yet the result is raw action output or
the word `optimized` with a success toast (`app.js:6110-6113`),
never a re-read algorithm and queue beside the subject, so
applied, accepted by the kernel, persisted after reboot,
and merely requested are one success signal, confirmed
through a dialog whose initial focus is the confirm button.
`title=` appears 114 times across the checked files, with no
declared rule for which signal congestion uses.

Everywhere else congestion is absent without a word.
Dashboard, topology, mesh, cluster, and benchmark surfaces
show latency, loss, jitter, and throughput with no companion
algorithm, queue, or pacing word, so a path paced by its
queue and a path dropping at a full buffer with the same
average are one picture, and no surface names congestion as
unmeasured rather than fine. Absence, health, and silence
are the same signal.

## 3. The congestion contract

- **Congestion must earn its algorithm.** A congestion
  surface is presented only when it names a real,
  Backend-published congestion fact for a named subject and
  path and a manager verdict records why that variant,
  rather than a state word, a latency/loss pair, or direct
  labelling, carries the meaning. It never creates an
  algorithm, queue, pacing, eligibility, effect, or warning
  point Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational status
  is never carried by congestion alone. Inventing a
  congestion dialect per section, and calling a kernel
  algorithm, a profile choice, and an mKCP flag the same
  congestion without a published meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Congestion is exactly one of: kernel congestion (running
  algorithm and queue on a named host or agent, persistence
  named); queue/pacing congestion (discipline and pacing
  behaviour on a named interface or path); profile
  congestion (a chosen transport algorithm, subject and
  effect named); transport-flag congestion (an on/off
  mechanism such as mKCP, capacity and consequence named);
  applied congestion (an optimization that changes
  algorithm or queue, rollback named); or aggregate
  congestion (a named population and window). Each variant
  states its subject, path, algorithm, queue, effect, and
  loss/expiry consequence in the same declaration and is
  never a second toast, badge, or bare algorithm token in
  congestion clothing.
- **Configured, running, and effective are three facts.**
  Configured is the chosen or saved value, running is what
  the subject reports now, and effective is running on the
  named path with its declared consequence; each is named
  in words and never collapsed into one toast, badge, glyph,
  or success signal. A recommended pairing is never shown
  as running, a requested optimization is never shown as
  applied, and an aggregate names its population and window.
- **Subject, algorithm, queue, and effect are stated in
  words, never a bare token.** Every congestion surface
  names its subject, path, algorithm, queue or pacing,
  configured/running/effective state, age or persistence,
  and what happens on loss, refusal, or failure in FA and EN
  where the surface does not already name them ("agent
  kernel congestion: BBR running with fq queue; saved after
  reboot; read just now"), and any badge only reinforces the
  word. Algorithm eligibility, queue meaning, effect, and
  warning points are Backend facts and are never decided by
  a browser prefix test or hardcoded preference; `title`
  alone is never the congestion.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable algorithm, queue, subject, or
  effect result is named in words and never a bare dash, a
  bare `?`, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale algorithm dressed as
  current, and a stale reading shown before fresh data is
  never shown as fresh. State text follows the single copy
  system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit apply action, read-only
  declaration, or profile selection — with its keyboard
  model stated once; the same congestion is never an unnamed
  glyph on one surface and a named pair on another without a
  verdict recording why. Changing congestion states whether
  it applies immediately, on restart, or on expiry, what it
  will replace or retain, and what the rollback is, before
  the operator commits; a destructive action beside
  congestion confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Configured,
  running, effective, recommended, unavailable, down, not
  applicable, and unreported are different facts, each named
  in words; none is encoded only as a check, a cross, an
  empty select, a missing row, a bare dash, or a system
  default the browser leaves unresolved. A changed algorithm
  or queue is never applied silently: the current value and
  the value that will apply are both named before saving,
  and "System default" names what it resolves to or that
  Backend has not published the resolution.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published algorithm, queue, subject,
  path, state, and persistence; an uppercased or truncated
  token is named as transformed beside the published
  spelling and never silently replaces it, a value is never
  shown without its subject and state, an aggregate names
  the population it counts over, and a secret beside
  congestion is never congestion text. Card, table, and
  copied report carry the same value at the same declared
  spelling, or name why they differ.
- **Type and colour come from tokens only.** Congestion text
  is set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Configured, running, effective,
  recommended, and warning states are never carried by
  accent colour, badge, dot, or glyph alone; the state reads
  in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical congestion values stay one
  token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses configured
  and running, algorithm and queue, Iran and foreign, inside
  and outside the tunnel, or subject and aggregate. Fixed
  agent order under D4 is never re-sorted by congestion.
- **Congestion keeps its identity and actions.** Each
  congestion surface names its subject in words, its
  subject, algorithm, queue, state, and consequence are
  stated beside it and never by colour or glyph alone, and
  any action inside or beside it is a real control keeping
  the 32px fine-pointer and 44px touch floors. No congestion
  option, member, or exact value is reachable only by hover
  or `title`.
- **Size and survival are declared.** Congestion wraps with
  its surface without clipping subject, algorithm, queue,
  state, consequence, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating congestion surface is a named variant
  with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, congestion
  identity and state survive in system colours and words;
  under reduced-motion, congestion changes still without
  moving content or implying a fresh reading that did not
  happen.

## 4. Proposal gate

Every congestion change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a latency/loss pair, or direct labelling cannot
carry the meaning as well; the congestion identity, subject,
path, algorithm, queue, pacing, eligibility, effect, and
persistence semantics as published by Backend, including
what happens on failure, refusal, full, expiry, and rollback
and when the congestion takes effect; the variant and its
control pattern and configured/running/effective rule; the
surfaces and sections affected; the congestion and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; congestion wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not measured. Repurposing
congestion to fake evidence, hide a pending change, widen an
algorithm silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven congestion
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Congestion proof, every change

Proof is per surface, never per congestion in isolation, in
FA and EN, light and dark.

- Every congestion surface actually takes effect with its
  declared variant and semantics: the declared subject,
  path, algorithm, queue, state, and consequence are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- Congestion is announced with its subject and scope;
  configured, running, and effective read in words, and
  empty, loading, and failed states are named, never a stale
  algorithm, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  configured/running, algorithm/queue, Iran/foreign, or
  inside/outside pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, algorithm,
  queue, state, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  congestion; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; congestion controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  congestion change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  congestion transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never congestion acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared congestion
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
  of 62 keys are wired today. Congestion state and empty text
  follow the same rule; no congestion or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Congestion inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No congestion change waives either gate; a
  destructive congestion action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no congestion labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection congestion pattern is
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
one congestion score. A congestion change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, algorithm, and identity in words, C4 congestion,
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
the only pass; family and semantics, algorithm and identity,
congestion and named states, direction, and keyboard/touch/
RTL/forced-colors are partial because one meaning carries a
kernel row honestly pairing algorithm and queue under a
browser-decided BBR-plus-fq `ok` rule with bare `?` halves, a
per-agent table counting BBR in words beside check/cross/dash
cells whose truth is a browser prefix test that counts
`fq_codel` as fq, a doctor card of bare uppercased algorithm
or dash, a profile select with an unresolved system default
and an mKCP on/off flag, and an optimization whose success
toast never re-reads the running pair, with unknown, loading,
and failed collapsed into dashes and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CNG1 | Manager verdict adopting this congestion process | Manager, UI/UX |
| CNG2 | One congestion family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CNG3 | Subject, path, algorithm, queue, pacing, eligibility, effect, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| CNG4 | Subject identity, algorithm, queue, state, and consequence in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| CNG5 | Unknown, loading, and failed congestion states named | Frontend #2, Backend |
| CNG6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CNG7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| CNG8 | Congestion state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CNG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CNG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next kernel, queue/pacing, profile,
transport-flag, applied, or aggregate congestion change so
variant, subject, algorithm, queue, and state apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
