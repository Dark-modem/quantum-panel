# Fairness process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (fairness presentation,
naming, fairness variants, contender/share/window/state
presentation, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every fairness control shown to or acted on by an operator —
how a contended resource on a named subject and path is
divided among named contenders over a named window, and who
may be starved: kernel fair queueing, cluster balance,
sticky and least-connections selection, weight and share,
priority and failover exclusion, caps that bound one
contender, network optimization, and any future aggregate
or benchmark fairness claim. It changes no surface,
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
| Fairness presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared fairness treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Fairness identity, subject, path, contenders, eligibility, weight, share, window, starvation, effect, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each fairness control divides, among which contenders, on
which subject and path, with what weight, share, and window,
when a change takes effect and persists, and what warning
point or starvation consequence applies; UI/UX states how
that fairness is presented, named, and reached. Neither may
invent the other's half: a fairness surface never states a
contender, weight, share, window, eligibility, effect, or
warning point Backend did not publish, and no configured,
running, or effective state is derived from a browser prefix
test, a browser preference for one queue, or a guess about
which weight probably divides fairly.

## 2. Fairness on merged `dev` today

No fairness component ships, and fairness meaning is rebuilt
per surface under competing grammars. Across the eleven
panel script, markup, and style files checked, `fair`
appears three times, `Fair` twice, `fq` 21 times, and
`fq_codel` once, while `fairness`, any `starv*` word, and
`forced-colors` are all zero; whether a value divides a
queue among flows, spreads new connections among members,
pins a user to one member, counts open connections per
weight, or merely grades latency is carried by adjacency,
local labels, and styling, and no surface names the
contenders, the window, the achieved share, or the
starvation consequence beside the number it celebrates.
Fairness is distinct from shaping and pacing: pacing
releases traffic at a rate and shaping decides which class
traffic belongs to, while fairness decides how contenders
divide what there is under contention and who may get
nothing.

The kernel queue row is the fullest grammar and still
local. It prints the reported algorithm and queue as one
pair, substituting a bare `?` for either missing half, and
the browser alone decides `ok` only when the algorithm is
exactly `bbr` and the queue starts with `fq`, with the note
"BBR with fq pacing" (`app.js:5815-5817`) — queue named,
contenders and achieved division never. Yet configured,
running, and merely recommended are one row, no subject,
interface, path, contender set, window, age, or persistence
is named beside the pair, and any other Backend-published
queue is `warn` by browser rule rather than by a published
warning point. Per-agent kernel tuning honestly counts how
many agents report BBR and states it is read-only
(`app.js:10553`, `10560-10567`), yet each cell is a check,
a cross, a bare dash, or the raw string, truth is decided
in the browser by token and prefix matching, and a code
comment alone declares that "`fq_codel` counts as a fair
queue the same way `fq` does" (`app.js:10570-10575`), so
running, available, configured, and browser-approved are
one glyph and no division among flows is ever shown. That
comment is the only sentence in the checked files that
calls any queue fair, and no operator ever sees it.

Cluster selection is a second grammar that divides
connections and is not named fairness. The mode sentences
honestly state the rule in words — balance sends each new
connection to a healthy server in proportion to its weight,
sticky always sends a user to the same server with users
spread by weight, and least-connections sends new
connections to the servers with the fewest open connections
per unit of weight (`app.js:10978-10982`) — the honest
exception that proves the rule is local. Yet the table then
shows share as a bare percent or dash (`app.js:11104`), the
share bar carries member and percent only in `title`
(`app.js:11085`), weight is a bare number input shown only
in the modes that use it (`app.js:11087-11113`), and no
surface states the window over which share was achieved,
whether share counts new connections, open connections, or
bytes, or what a member at zero share is owed, so intended
proportion, achieved proportion, and a member starved by
health, drain, standby, or a full cap are one picture. The
inspector repeats the same member with share `0%` where the
card prints a bare dash (`app.js:11807` against `11104`),
and its help honestly says weight counts in balance, sticky
and least connections while priority counts in failover,
lower first (`app.js:11894-11903`), without naming what
either number guarantees.

Exclusion is a third grammar, chosen rather than reported.
Failover puts all traffic on the first healthy server by
lowest priority number and latency puts it on the lowest
ping (`app.js:10978-10982`), so every other contender's fair
share is zero by design, yet no word beside priority or
ping says the rest are excluded rather than merely waiting,
and standby, draining, full, and not-serving members sit
beside the same share column (`app.js:11092-11104`) with no
declared rule for which zeros are policy, which are health,
and which are starvation. The cluster map draws the same
division as edge thickness from share (`app.js:11683-11694`)
and labels it percent, Standby, Draining, Down, or idle, so
a thin edge, an excluded member, and an unreported share
are one drawing, and `Fair` elsewhere is only a latency
grade between Good and High (`app.js:1533`), a word about
one path's speed wearing the name of division among many.

Caps and optimization are a fourth grammar that bounds one
contender without dividing among the rest. A per-port or
per-server cap names its own ceiling, yet no surface names
who receives what the capped contender cannot use, whether
unused capacity is redistributed, or whether an uncapped
contender may take all of it, so bounded, fairly divided,
and merely limited are one signal. Network optimization is
the applied form: its confirmation honestly names FQ + BBR
and promises the tunnel keeps running with settings saved
for Restore (`app.js:6106`), but the result is raw action
output or the word `optimized` with a success toast
(`app.js:6110-6113`), never a re-read queue, contender set,
or achieved share beside the subject, so requested,
accepted by the kernel, and persisted after reboot are one
success signal, confirmed through a dialog whose initial
focus is the confirm button. `title=` appears 114 times
across the checked files, with no declared rule for which
signal fairness uses.

Everywhere else fairness is absent without a word.
Dashboard, topology, mesh, and benchmark surfaces show
latency, loss, jitter, and throughput with no companion
contender, share, or window word, so a contender starved
under contention and a contender with no claim at all are
one picture, and no surface names fairness as unmeasured
rather than fine. Absence, fairness, and silence are the
same signal.

## 3. The fairness contract

- **Fairness must earn its contenders.** A fairness surface
  is presented only when it names a real, Backend-published
  fairness fact for a named subject and path and a manager
  verdict records why that variant, rather than a state word,
  a throughput value, or direct labelling, carries the
  meaning. It never creates a contender, weight, share,
  window, eligibility, effect, or warning point Backend did
  not publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  fairness alone. Inventing a fairness dialect per section,
  and calling a kernel queue, a pool weight, and a latency
  grade the same fairness without a published meaning, are
  forbidden.
- **One family, named variants, declared semantics.** Fairness
  is exactly one of: kernel fairness (running fair queue
  discipline on a named host or agent, contender meaning and
  persistence named); weighted fairness (new work divided in
  proportion to published weight); pinned fairness (a user
  or flow kept on one member, spread rule named); load
  fairness (fewest open connections per unit of weight);
  exclusion fairness (priority or latency winner takes all,
  excluded contenders named as excluded); bounded fairness
  (a cap on one contender, redistribution of the remainder
  named); applied fairness (an optimization that changes
  queue or division, rollback named); or aggregate fairness
  (a named population and window). Each variant states its
  subject, path, contenders, weight, share, window, effect,
  and starvation/expiry consequence in the same declaration
  and is never a second toast, badge, or bare weight in
  fairness clothing.
- **Configured, running, and effective are three facts.**
  Configured is the chosen or saved division, running is
  what the subject reports now, and effective is running on
  the named path with its declared consequence; each is
  named in words and never collapsed into one toast, badge,
  glyph, or success signal. A recommended queue is never
  shown as running, a requested optimization is never shown
  as applied, an intended proportion is never shown as the
  achieved share, a zero share is never shown as merely
  idle when it is excluded or starved, and an aggregate
  names its population and window.
- **Subject, contenders, share, and effect are stated in
  words, never a bare number.** Every fairness surface names
  its subject, path, contenders, weight, and share with what
  the share counts and over which window, direction,
  configured/running/effective state, age or persistence,
  and what happens on excess, refusal, exclusion, or failure
  in FA and EN where the surface does not already name them
  ("pool 443 balance: new connections in proportion to
  weight; this member weight 2, achieved share 40% of new
  connections over the last window Backend published; read
  just now"), and any badge, bar, or edge only reinforces
  the word. Contender eligibility, weight meaning, share
  basis, window, starvation, effect, and warning points are
  Backend facts and are never decided by a browser prefix
  test, bar percentage, or hardcoded preference; `title`
  alone is never the fairness.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable contender, weight, share,
  window, subject, or effect result is named in words and
  never a bare dash, a bare `?`, a hidden hint, an empty
  status, or a silently swallowed fetch; a failed read names
  the failure and the retry and never leaves a stale share
  dressed as current, and a stale reading shown before fresh
  data is never shown as fresh. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit apply action, read-only
  declaration, or weight/priority field — with its keyboard
  model stated once; the same fairness is never an unnamed
  glyph on one surface and a named share on another without
  a verdict recording why. Changing fairness states whether
  it applies immediately, on restart, or on expiry, what it
  will replace or retain, and what the rollback is, before
  the operator commits; a destructive action beside fairness
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Configured,
  running, effective, recommended, excluded, standby,
  draining, full, unavailable, down, not applicable, and
  unreported are different facts, each named in words; none
  is encoded only as a check, a cross, a zero, an empty
  field, a missing row, or a bare dash. A changed weight,
  priority, queue, or share is never applied silently: the
  typed value and the value that will apply, in the same
  unit, are both named before saving, and a weight is never
  silently clamped, truncated, or converted.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published contenders, weight, share,
  window, subject, path, state, and persistence; a converted
  or truncated value is named as transformed beside the
  published spelling and never silently replaces it, a share
  is never shown without its basis, window, and contender
  set, an aggregate names the population it counts over, and
  a secret beside fairness is never fairness text. Card,
  table, map, and copied report carry the same value at the
  same declared basis and precision, or name why they differ.
- **Type and colour come from tokens only.** Fairness text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Configured, running, effective,
  excluded, and warning states are never carried by accent
  colour, badge, dot, bar, edge thickness, or glyph alone;
  the state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical fairness values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses configured and
  running, intended and achieved, winner and excluded,
  download and upload, Iran and foreign, inside and outside
  the tunnel, or subject and aggregate. Fixed agent order
  under D4 is never re-sorted by fairness.
- **Fairness keeps its identity and actions.** Each fairness
  surface names its subject in words, its subject,
  contenders, weight, share, window, state, and consequence
  are stated beside it and never by colour, bar, or glyph
  alone, and any action inside or beside it is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No fairness option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Fairness wraps with its
  surface without clipping subject, contenders, weight,
  share, window, state, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating fairness surface
  is a named variant with a keyboard-reachable path to the
  full declaration, never an omitted row alone. In
  forced-colors, fairness identity and state survive in
  system colours and words; under reduced-motion, fairness
  changes still without moving content or implying a fresh
  reading that did not happen.

## 4. Proposal gate

Every fairness change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a latency/loss pair, or direct labelling cannot
carry the meaning as well; the fairness identity, subject,
path, contenders, eligibility, weight, share basis, window,
starvation, effect, and persistence semantics as published
by Backend, including what happens on failure, refusal,
full, expiry, and rollback and when the fairness takes
effect; the variant and its control pattern and
configured/running/effective rule; the surfaces and sections
affected; the fairness and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; fairness wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not measured. Repurposing fairness to fake
evidence, hide a pending change, widen a contender set
silently, or carry state is forbidden. No data, threshold,
or effect is invented here; an unproven fairness stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Fairness proof, every change

Proof is per surface, never per fairness in isolation, in
FA and EN, light and dark.

- Every fairness surface actually takes effect with its
  declared variant and semantics: the declared subject,
  path, contenders, weight, share, window, state, and
  consequence are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- Fairness is announced with its subject and scope;
  configured, running, and effective read in words, and
  empty, loading, and failed states are named, never a stale
  share, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  configured/running, intended/achieved, Iran/foreign, or
  inside/outside pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  contenders, weight, share, window, state, consequence, or
  action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  fairness; removing colour, bar, and badge styling loses
  no information.
- Focus survives update and re-render; fairness controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  fairness change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  fairness transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never fairness acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared fairness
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
  of 62 keys are wired today. Fairness state and empty text
  follow the same rule; no fairness or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Fairness inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No fairness change waives either gate; a
  destructive fairness action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no fairness labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection fairness pattern is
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
one fairness score. A fairness change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, contenders, and identity in words, C4 fairness,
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
the only pass; family and semantics, contenders and identity,
fairness and named states, direction, and keyboard/touch/
RTL/forced-colors are partial because one meaning carries a
kernel row honestly pairing algorithm and queue under a
browser-decided BBR-plus-fq `ok` rule with bare `?` halves
and no contenders, a per-agent table counting BBR in words
beside check/cross/dash cells whose truth is a browser
prefix test that counts `fq_codel` as fair only in a code
comment no operator sees, cluster mode sentences honestly
stating balance, sticky, and least-connections division
beside share percents, a title-only share bar, and map edge
thickness with no window, basis, or starvation word, and an
optimization whose success toast never re-reads the running
queue or achieved share, with unknown, loading, and failed
collapsed into dashes and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| FAR1 | Manager verdict adopting this fairness process | Manager, UI/UX |
| FAR2 | One fairness family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| FAR3 | Subject, path, contenders, eligibility, weight, share basis, window, starvation, effect, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| FAR4 | Subject identity, contenders, weight, share, window, state, and consequence in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| FAR5 | Unknown, loading, and failed fairness states named | Frontend #2, Backend |
| FAR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| FAR7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| FAR8 | Fairness state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FAR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FAR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next kernel, weighted, pinned, load,
exclusion, bounded, applied, or aggregate fairness change so
variant, subject, contenders, share, window, and state apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
