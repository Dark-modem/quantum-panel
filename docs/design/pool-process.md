# Pool process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (pool presentation, naming,
pool variants, member/size/state presentation, keyboard and
touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every pool shown to or set by an operator — a named set kept
ready or sharing work: pre-opened work-connection pools and
their server maxima, auto-scaled pools, Backhaul and SSH
connection pools, and cluster pools of foreign servers
sharing a public port, with their members, modes, shares,
and standby rules. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged
`dev` evidence counts.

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
| Pool presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared pool treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Pool identity, membership, eligibility, sizing, scaling, share, mode, and drain semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each pool holds, who or what is a member, how work is shared,
what size means, and what happens when a member drains, fills,
or leaves; UI/UX states how that pool is presented, named, and
reached. Neither may invent the other's half: a pool never
states a member, share, size, scaling decision, or drain
consequence Backend did not publish, and no healthy, full, or
serving state is derived from a browser ratio, a bar colour, or
a guess about what the pool probably did.

## 2. Pools on merged `dev` today

No pool component ships, and pool meaning is rebuilt per
surface under one word with competing grammars. Across the
eleven panel script, markup, and style files checked, `pool`
appears 242 times and `Pool` 282, while `forced-colors`
appears zero times; whether a pool is a count of pre-opened
connections, a set of servers sharing a port, an auto-scaling
policy, or an internal candidate list is carried by adjacency,
local cards, and styling.

The FRP work-connection pool is the most complete dialect and
still local. Its overview is a bare fraction of effective pool
over effective maximum, or a bare dash, with only Auto Pool or
Manual beneath it (`app.js:5910-5911`), and the card ships
bare dashes before the first tick (`index.html:2598-2600`).
The manual bounds are browser constants — pool 2–1000, max
10–2000 — validated inline, with the max silently raised to
1.5 × pool in a note (`app.js:5771`, `6017-6030`), while the
markup repeats the same bounds and starting values 20 and 60
(`index.html:2715-2722`), so an unreported pool can read as a
chosen one. Auto Pool reports its last decision and reason in
words — Holding, Scaled up, Scaled down, Waiting, Max raised
(`app.js:5772`, `5952-5953`) — the honest exception that
proves the rule is local — but its toggle bakes "(recommended)"
into the label (`index.html:2690`), its fields go read-only
under a badge (`app.js:6005-6013`), a raised server maximum
waits on a separate frps restart said only in a hint
(`index.html:2712`), and saving manual sizes restarts the
tunnel, said only in the success toast after the fact
(`app.js:6056`).

Backhaul and SSH pools are second and third grammars for
pre-opened connections. The Backhaul pool is a 1–64 field
defaulting to 8, set only on the foreign server, with the
running value in a status line and a restart confirmation only
when the value differs from the running one
(`index.html:2733-2750`, `app.js:5966-5996`); on the Iran
server the same card is disabled with the reason in a status
sentence, and an unreported running pool is an empty status,
not a named state. The overview reuses the FRP stat slot for
it, showing the live or configured value or a hardcoded 8
(`app.js:5900-5905`), so configured, running, and defaulted
share one number. The Bagher SSH pool is a placeholder 25 in
setup (`index.html:2385`), a 5–100 "Pool Sockets" field in
quick setup (`index.html:3880-3883`), and a silent `|| 25`
fallback at every submission (`app.js:10717`, `10914`), so
three ranges and one unpublished default govern the same
pool, and an empty field is submitted as a size nobody chose.

The cluster pool is a different fact under the same word: a
set of foreign servers sharing one public port. Its card
names the port, protocol, optional name, and state badge, a
mode select that patches on change, and a share bar whose
segments carry member and percentage only in `title`
(`app.js:11078-11147`); member health is a word ladder —
Tunnel removed, Draining, Not serving this port, Service
down, Up, Down — while share and connections collapse to bare
dashes when unreported, and weight or priority appears as a
bare numeric input only in the modes that use it. Membership
is partly automatic: tunnels whose ports include the pool
port join by themselves and each relay restarts once to move
behind the pool, standby members take traffic only when no
other server can, and a member at its connection limit takes
no new connections until below 90% — all said in modal help
text, not beside the members it governs
(`index.html:3993-3995`). Creating a pool takes several ports
at once, one pool each (`index.html:3958-3959`), and the
healthy-pools KPI is a bare fraction coloured warn in the
browser (`app.js:11029-11033`). `title=` appears 114 times
across the checked files, with no declared rule for which
signal a pool uses.

## 3. The pool contract

- **A pool must earn its members.** A pool is presented only
  when it names a real, Backend-published set, size, or
  membership and a manager verdict records why that variant,
  rather than a setting, a state word, or direct labelling,
  carries the meaning. A pool never creates a member, share,
  size, scaling decision, or drain consequence Backend did
  not publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by a
  pool alone. Inventing a pool dialect per section, and
  reusing the word for an internal candidate list an operator
  can see, are forbidden.
- **One family, named variants, declared semantics.** A pool
  is exactly one of: work-connection pool (pre-opened
  connections against a published server maximum, both ends
  named); auto-scaled pool (a published sizing policy with
  its last decision and reason); carrier pool (Backhaul or
  SSH connections one named side keeps open to the other);
  or member pool (named servers sharing a published port and
  protocol under a declared mode). Each variant states its
  subject, members or size, scope, sharing rule, and
  full/drain consequence in the same declaration and is never
  a second card, badge, or bare fraction in pool clothing.
- **Configured, running, and serving are three facts.**
  Configured is what the operator saved, running is what the
  subject last applied or reported, and serving is whether
  the pool is taking work now; each is named in words and
  never collapsed into one number, fraction, or badge. A
  saved size is never shown as running until the subject
  reports it, a scaling decision names what changed, why, and
  when it takes effect, a member that joined by itself is
  named as auto-joined with its restart consequence, and a
  failed apply keeps the previously running pool named with
  the failure.
- **Members, size, and share are stated in words, never a
  bare fraction or bar.** Every pool names its subject, the
  exact scope it covers, its members or size with denominator
  and unit, how new work is shared, and what happens when it
  fills, drains, or loses a member in FA and EN where the
  surface does not already name them ("work connections: 20
  pre-opened of 60 maximum on this server; new connections
  wait when the pool is full"), and the bar or gauge only
  reinforces the word. Share, weight, priority, and warning
  points are Backend facts and are never decided by a browser
  ratio; `title` alone is never the pool.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable pool, member, share, or apply
  result is named in words and never a bare dash, an empty
  status, a defaulted 8 or 25 dressed as a chosen size, or a
  silently swallowed fetch; a failed read names the failure
  and the retry and never leaves a stale pool dressed as
  current. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one edit pattern — numeric field with stated range,
  pressed-button group with value field, select, or explicit
  apply action — with its keyboard model stated once; the
  same pool is never a ranged field on one surface and a
  placeholder-default field on another without a verdict
  recording why. Changing a pool states whether it applies
  immediately, on save, or on restart, which side must set
  it, what it will drop, refuse, or admit, and what the
  rollback is, before the operator commits; a destructive
  pool edit confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** No pool,
  disabled, drained, standby, not running, and unreported are
  different facts, each named in words; none is encoded only
  as 0, an empty field, a missing row, a placeholder, or a
  default the browser supplies. A raised or clamped size is
  never submitted silently: the typed value and the size that
  will apply are both named before saving, and widening a
  pool states the widened scope before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published members, size, unit, scope, and
  mode; a converted unit is named as converted beside the
  published value and never silently replaces it, a share is
  never shown without its member and denominator, an
  aggregate names the population it sums, and a secret inside
  a pool is never pool text.
- **Type and colour come from tokens only.** Pool text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes are
  retired. Healthy, full, draining, standby, and warning
  states are never carried by accent colour, bar segment,
  dot, or glyph alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical pool values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses configured and
  running, client and server, Iran and foreign, or current
  and scaled pool. Fixed agent order under D4 is never
  re-sorted by pool.
- **A pool keeps its identity and actions.** Each pool names
  its subject in words, its members, size, share, and
  consequence are stated beside it and never by colour or
  glyph alone, and any action inside or beside a pool is a
  real control keeping the 32px fine-pointer and 44px touch
  floors. No pool option, member, or exact value is reachable
  only by hover.
- **Size and survival are declared.** A pool wraps with its
  surface without clipping subject, members, size, share,
  consequence, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating pool is a named variant with a
  keyboard-reachable path to the full pool, never an omitted
  row alone. In forced-colors, pool identity and state
  survive in system colours and words; under reduced-motion,
  pool changes still without moving content or implying an
  apply that did not happen.

## 4. Proposal gate

Every pool change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a setting, a
state word, or direct labelling cannot carry the meaning as
well; the pool identity, membership, eligibility, size,
scaling, share, mode, and drain semantics as published by
Backend, including what happens on failure, refusal, full,
drain, and rollback and when the pool takes effect; the
variant and its control pattern and configured/running/
serving rule; the surfaces and sections affected; the pool
and call-site denominator counted on merged `dev` before the
change, script-injected markup included; pool wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a pool
to fake evidence, hide a pending change, widen membership
silently, or carry state is forbidden. No data, threshold, or
effect is invented here; an unproven pool stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Pool proof, every change

Proof is per surface, never per pool in isolation, in FA and
EN, light and dark.

- Every pool actually takes effect with its declared variant
  and semantics: the declared subject, members, size, share,
  and consequence are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The pool is announced with its subject and scope;
  configured, running, and serving read in words, and empty,
  loading, and failed states are named, never a stale pool, a
  bare dash, a defaulted size, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  configured/running, client/server, or Iran/foreign pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, member,
  size, share, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the pool;
  removing colour and bar styling loses no information.
- Focus survives update and re-render; pool controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a pool change never
  strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, pool
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never pool acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared pool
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
  of 62 keys are wired today. Pool state and empty text follow
  the same rule; no pool or scope word is baked into markup in
  one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A pool inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No pool change waives either gate; a destructive
  pool action still confirms with focus on Cancel, and a busy
  action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no pool labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection pool pattern is introduced
  under D1.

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
one pool score. A pool change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
members, size, and identity in words, C4 pool, transitions,
and named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-colors,
C7 P0 gate closed, C8 screenshot evidence.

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
pool and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one word carries a
work-connection fraction whose bounds and raise are browser
constants, an auto-scaled pool whose recommendation is baked
into its label, carrier pools with three ranges and silent
defaults of 8 and 25, and a member pool whose share lives in
`title` and whose auto-join and standby rules live in modal
help, with unknown, loading, and failed collapsed into dashes
and empty statuses and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| PLP1 | Manager verdict adopting this pool process | Manager, UI/UX |
| PLP2 | One pool family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PLP3 | Membership, eligibility, size, scaling, share, mode, and drain declared for every variant, FA and EN | Frontend #1, Backend |
| PLP4 | Subject identity, members, size, share, and consequence in words, never a bare fraction or bar | Frontend #1, QA |
| PLP5 | Empty, loading, and failed pool states named | Frontend #2, Backend |
| PLP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PLP7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| PLP8 | Pool state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PLP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PLP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next work-connection, auto-scaled,
carrier, or member-pool change so variant, membership, size,
and share apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains
last, after a recount.
