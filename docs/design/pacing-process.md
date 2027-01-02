# Pacing process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (pacing presentation,
naming, pacing variants, rate/queue/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every pacing control shown to or acted on by an operator —
how a named subject releases traffic on a named path at a
declared rate: kernel queue pacing, per-port bandwidth caps,
per-server speed caps, transport capacity pacing, network
optimization, and any future aggregate or benchmark pacing
claim. It changes no surface, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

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
| Pacing presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared pacing treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Pacing identity, subject, path, queue, rate, unit basis, burst, eligibility, effect, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each pacing control governs, on which subject and path, which
queue and rate are configured and running, in which unit
basis, when a change takes effect and persists, and what
warning point or consequence applies; UI/UX states how that
pacing is presented, named, and reached. Neither may invent
the other's half: a pacing surface never states a queue, rate,
burst, eligibility, effect, or warning point Backend did not
publish, and no configured, running, or effective state is
derived from a browser prefix test, a browser preference for
one queue, or a guess about which cap probably paces.

## 2. Pacing on merged `dev` today

No pacing component ships, and pacing meaning is rebuilt per
surface under competing grammars. Across the eleven panel
script, markup, and style files checked, the word `pacing`
appears twice, `throttle` three times, `burst` twice, and
`bandwidth limit` six times, while `shaping`, `cadence`, and
`forced-colors` are all zero; whether a value is a running
kernel queue, a per-port cap, a per-server cap, a transport
capacity, or a browser verdict that one pairing is best is
carried by adjacency, local labels, and styling, and no
surface names burst, queue occupancy, drop, or the release
interval beside the rate it celebrates.

The kernel network-stack row is the fullest grammar and still
local. It prints the reported algorithm and queue as one
pair, substituting a bare `?` for either missing half, and
the browser alone decides `ok` only when the algorithm is
exactly `bbr` and the queue starts with `fq`, with the note
"BBR with fq pacing" as the only pacing sentence in the
panel (`app.js:5815-5817`) — the exception that proves queue
and pacing can be stated together. Yet configured, running,
and merely recommended are one row, no subject, interface,
path, rate, burst, age, or persistence is named beside the
pair, and any other Backend-published queue is `warn` by
browser rule rather than by a published warning point. When
kernel values cannot be read the surface honestly says so in
words (`app.js:5844-5847`), but the badge and summary
collapse to bare dashes, so unreadable, unreported, and not
applicable share one summary signal.

Per-agent kernel tuning is a second grammar for the same
queue. It honestly counts how many agents report BBR, heads
separate BBR and Queue (fq) columns, and states it is
read-only until the apply path lands (`app.js:10553`,
`10560-10567`) — subject and read-only state in words. Yet
each cell is a check, a cross, a bare dash, or the raw
string, truth is decided in the browser by token and prefix
matching, and `fq_codel` counts as a fair queue the same way
`fq` does by a code comment (`app.js:10533-10540`,
`10570-10575`), so running, available, configured, and
browser-approved are one glyph, no rate or burst is named,
and an offline or unread agent is a dash beside a note
truncated into `title`.

The per-port bandwidth cap is a third grammar, chosen rather
than reported. Its field honestly names its subject and
scope — a cap on each forwarded port, for all its users
together, in megabytes per second, with 0 meaning no limit
(`index.html:2653-2656`) — subject, scope, and unit in
words. Yet saving silently clamps the typed value to 0 to
10000 and truncates it to an integer in the browser
(`app.js:5794`), so a fractional or out-of-range cap applies
a different cap with no word, and no surface names the
running rate against the cap, the burst, the direction, or
whether the running frpc accepted it; configured and running
are one field, and the cap lives only on the foreign server
by a hint elsewhere (`index.html:3809`).

The per-server speed cap is a fourth grammar in a second
unit. One number paces both directions in `Mbit/s`, honestly
beside live download and upload converted to the same unit,
with "Not measured: no limit set" when no rule exists
(`app.js:8697-8703`) — cap and live rate in words. Yet its
meter warns at 95% by browser choice (`app.js:8702`), the
editor rejects below 0.1 Mbit/s in words but names no upper
bound, burst, or per-direction split (`app.js:8778`), and
"Unlimited" is one word for no rule, a zero rate, and a
removed cap, so unpaced, unmeasured, and unreported share
one signal while the same pacing fact is megabytes per
second one tab away.

Transport capacity pacing is a fifth grammar of bare fields.
mKCP offers upload and download capacity in MB/s beside a
TTI interval in milliseconds and a congestion On checkbox,
defaulting to 20 and 100 MB/s with congestion on when the
transport is first chosen (`app.js:7364-7365`, `7436`) —
direction and unit in the label. Yet no field names its
range, what exceeding the declared capacity does, whether
the other end must match, or whether the running transport
accepted the values, and an emptied field reads back as 0
(`app.js:7420`), so undeclared, zero, and defaulted capacity
are one number. Network optimization is the applied form of
the same fact: its confirmation honestly names FQ + BBR and
promises the tunnel keeps running with settings saved for
Restore (`app.js:6106`), but the result is raw action output
or the word `optimized` with a success toast
(`app.js:6110-6113`), never a re-read queue beside the
subject, so requested, accepted by the kernel, and persisted
after reboot are one success signal, confirmed through a
dialog whose initial focus is the confirm button. `title=`
appears 114 times across the checked files, with no declared
rule for which signal pacing uses.

Everywhere else pacing is absent without a word. Dashboard,
topology, mesh, cluster, and benchmark surfaces show
latency, loss, jitter, and throughput with no companion
queue, cap, or burst word, so a path paced by its queue and
a path bursting into a full buffer with the same average are
one picture, and no surface names pacing as unmeasured
rather than fine. Absence, health, and silence are the same
signal.

## 3. The pacing contract

- **Pacing must earn its rate.** A pacing surface is
  presented only when it names a real, Backend-published
  pacing fact for a named subject and path and a manager
  verdict records why that variant, rather than a state word,
  a throughput value, or direct labelling, carries the
  meaning. It never creates a queue, rate, burst, eligibility,
  effect, or warning point Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by pacing alone.
  Inventing a pacing dialect per section, and calling a
  kernel queue, a per-port cap, and a transport capacity the
  same pacing without a published meaning, are forbidden.
- **One family, named variants, declared semantics.** Pacing
  is exactly one of: kernel pacing (running queue discipline
  on a named host or agent, persistence named); cap pacing
  (a configured rate ceiling on a named port, server, or
  path, scope and direction named); capacity pacing (a
  declared transport capacity and interval, matching-end
  requirement named); applied pacing (an optimization that
  changes queue or rate, rollback named); or aggregate pacing
  (a named population and window). Each variant states its
  subject, path, queue or rate, unit basis, effect, and
  loss/expiry consequence in the same declaration and is
  never a second toast, badge, or bare rate in pacing
  clothing.
- **Configured, running, and effective are three facts.**
  Configured is the chosen or saved value, running is what
  the subject reports now, and effective is running on the
  named path with its declared consequence; each is named in
  words and never collapsed into one toast, badge, glyph, or
  success signal. A recommended queue is never shown as
  running, a requested optimization is never shown as
  applied, a cap is never shown as the achieved rate, and an
  aggregate names its population and window.
- **Subject, rate, queue, and effect are stated in words,
  never a bare number.** Every pacing surface names its
  subject, path, queue or rate with unit and bit/byte and
  decimal/binary basis, direction, configured/running/
  effective state, age or persistence, and what happens on
  excess, refusal, or failure in FA and EN where the surface
  does not already name them ("foreign server speed cap:
  50 Mbit/s both directions combined; live 12 Mbit/s down;
  read just now"), and any badge or meter only reinforces
  the word. Rate eligibility, queue meaning, burst, effect,
  and warning points are Backend facts and are never decided
  by a browser prefix test, meter percentage, or hardcoded
  preference; `title` alone is never the pacing.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable queue, rate, subject, or effect
  result is named in words and never a bare dash, a bare
  `?`, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale queue dressed as current,
  and a stale reading shown before fresh data is never shown
  as fresh. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit apply action, read-only
  declaration, or cap/capacity field — with its keyboard
  model stated once; the same pacing is never an unnamed
  glyph on one surface and a named pair on another without a
  verdict recording why. Changing pacing states whether it
  applies immediately, on restart, or on expiry, what it will
  replace or retain, and what the rollback is, before the
  operator commits; a destructive action beside pacing
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Configured,
  running, effective, recommended, unlimited, unavailable,
  down, not applicable, and unreported are different facts,
  each named in words; none is encoded only as a check, a
  cross, a zero, an empty field, a missing row, or a bare
  dash. A changed queue or rate is never applied silently:
  the typed value and the value that will apply, in the same
  unit, are both named before saving, a cap is never silently
  clamped, truncated, or converted, and an emptied capacity
  field is rejected in words rather than read back as zero.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published queue, rate, subject, path,
  state, and persistence; a converted or truncated value is
  named as transformed beside the published spelling and
  never silently replaces it, a value is never shown without
  its subject, direction, and state, an aggregate names the
  population it counts over, and a secret beside pacing is
  never pacing text. Card, table, and copied report carry the
  same value at the same declared unit and precision, or name
  why they differ.
- **Type and colour come from tokens only.** Pacing text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Configured, running, effective,
  recommended, and warning states are never carried by accent
  colour, badge, dot, meter, or glyph alone; the state reads
  in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical pacing values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses configured and
  running, download and upload, cap and live rate, Iran and
  foreign, inside and outside the tunnel, or subject and
  aggregate. Fixed agent order under D4 is never re-sorted by
  pacing.
- **Pacing keeps its identity and actions.** Each pacing
  surface names its subject in words, its subject, queue or
  rate, state, and consequence are stated beside it and never
  by colour or glyph alone, and any action inside or beside
  it is a real control keeping the 32px fine-pointer and 44px
  touch floors. No pacing option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Pacing wraps with its
  surface without clipping subject, queue, rate, state,
  consequence, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating pacing surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, pacing identity and
  state survive in system colours and words; under
  reduced-motion, pacing changes still without moving content
  or implying a fresh reading that did not happen.

## 4. Proposal gate

Every pacing change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a latency/loss pair, or direct labelling cannot
carry the meaning as well; the pacing identity, subject,
path, queue, rate, burst, eligibility, effect, and
persistence semantics as published by Backend, including
what happens on failure, refusal, full, expiry, and rollback
and when the pacing takes effect; the variant and its
control pattern and configured/running/effective rule; the
surfaces and sections affected; the pacing and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; pacing wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not measured. Repurposing
pacing to fake evidence, hide a pending change, widen an
queue silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven pacing
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Pacing proof, every change

Proof is per surface, never per pacing in isolation, in
FA and EN, light and dark.

- Every pacing surface actually takes effect with its
  declared variant and semantics: the declared subject,
  path, queue, rate, state, and consequence are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- Pacing is announced with its subject and scope;
  configured, running, and effective read in words, and
  empty, loading, and failed states are named, never a stale
  queue, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  configured/running, queue/rate, Iran/foreign, or
  inside/outside pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, queue,
  queue, state, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  pacing; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; pacing controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  pacing change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  pacing transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never pacing acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared pacing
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
  of 62 keys are wired today. Pacing state and empty text
  follow the same rule; no pacing or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Pacing inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No pacing change waives either gate; a
  destructive pacing action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no pacing labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection pacing pattern is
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
one pacing score. A pacing change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, rate, and identity in words, C4 pacing,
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
the only pass; family and semantics, queue and identity,
pacing and named states, direction, and keyboard/touch/
RTL/forced-colors are partial because one meaning carries a
kernel row honestly pairing queue and rate under a
browser-decided BBR-plus-fq `ok` rule with bare `?` halves, a
per-agent table counting BBR in words beside check/cross/dash
cells whose truth is a browser prefix test that counts
`fq_codel` as fq, a doctor card of bare uppercased queue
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
| PAC1 | Manager verdict adopting this pacing process | Manager, UI/UX |
| PAC2 | One pacing family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PAC3 | Subject, path, queue, rate, burst, eligibility, effect, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| PAC4 | Subject identity, queue, rate, state, and consequence in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| PAC5 | Unknown, loading, and failed pacing states named | Frontend #2, Backend |
| PAC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PAC7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| PAC8 | Pacing state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PAC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PAC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next kernel, queue/pacing, profile,
transport-flag, applied, or aggregate pacing change so
variant, subject, queue, rate, and state apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
