# Failover process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (failover presentation, naming,
failover variants, trigger/target/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every failover shown to or acted on by an operator — a takeover of traffic or service by a named standby when a
named primary fails: cluster pool and DNS failover, carrier
auto-switching, connectivity rescue, watchdog restart, and
any future hub, agent, or core failover. It changes no surface,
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
| Failover presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared failover treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Failover identity, subject, primary, standby, trigger, health evidence, takeover, and failback semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each failover protects, which primary and standby serve, what
trigger and health evidence move traffic, how takeover and
failback behave, and what consequence applies; UI/UX states
how that failover is presented, named, and reached. Neither
may invent the other's half: a failover never states a
trigger, target, health verdict, or last takeover Backend did
not publish, and no armed, serving, or failed-over state is
derived from a browser timer, a browser threshold, or a guess
about which server probably took over.

## 2. Failovers on merged `dev` today

No failover component ships, and takeover meaning is rebuilt
per surface under competing words. Across the eleven panel
script, markup, and style files checked, `failover` appears
36 times, `Failover` 40, `standby` 6, `Standby` 13,
`fallback` 20, `Draining` 6, `rescue` 23, `Rescue` 41, and
`watchdog` 33, while `forced-colors` is zero; whether traffic
moves automatically, by hand, by DNS, by reversing dial
direction, or by restarting the same tunnel is carried by
adjacency, local labels, and styling.

The cluster pool is the fullest grammar and still local. Its
mode sentence honestly says all traffic sits on the first
healthy server by lowest priority and the next takes over
within seconds (`app.js:10978`), members name Tunnel removed,
Draining, Not serving this port, Service down, Up, and Down
(`app.js:11093-11102`), standby is a dim badge, priority is a
bare number input, and manual failback offers Fail Back Now
with a toast naming that new connections return while open
ones stay (`app.js:11134`, `11171-11176`). Yet share and
connections collapse to a bare dash when unreported, the
share bar carries member and percent only in `title`, the
service-check cadence defaults in the browser (`app.js:11140`),
and no surface names which member is currently serving, why
the last takeover happened, or when it happened beside the
pool; the event log that would say so is a separate list whose
empty state promises failovers will show there (`app.js:12090`).

DNS failover and hub forwarding are a second grammar for the
same promise. The KPI is a bare On/Off (`app.js:11036`), the
inspector honestly says the record is kept pointed at working
hubs and names provider, record, TTL, and token beside the
controls (`app.js:11964-11985`), and a linked hub forwards a
pool port when every foreign server here is down
(`app.js:11955-11962`). But which hubs the record currently
points at, how old that answer is, and whether a test or a
save last moved it live only in a toast after the action
(`app.js:12082`), so armed, pointing correctly, and pointing
at a dead hub are one On.

Carrier failover is a third grammar of vocabulary without a
surface. The dashboard detail card names Active Carrier and
reduces policy to an Automatic or Manual badge
(`app.js:3507`, `3527`), while the benchmark string table
carries a whole Automatic Failover policy — strictly off by
default, packet-loss trigger threshold, save policy — with no
call site in the checked files (`app.js:957-961`), and the
Persian table carries last-failover and trigger sentences no
checked surface emits (`i18n-fa.js:695-704`, `1851-1858`).
An operator cannot tell from the badge what trigger, target,
or last takeover applies.

Rescue and watchdog are takeover by other names. Rescue
honestly names a one-way block, warns that automatic enabling
could act on a false detection, and confirms the three
services and firewalled port before reversing dial direction
(`app.js:1065-1076`, `9211-9229`) — the exception that proves
consequence can be stated — yet its state lives in a card and
banner whose failed read is only reported, not named as
unknown beside the tunnel. The watchdog restarts the same
tunnel after consecutive fails, showing fails over a
browser-defaulted threshold of 2, last check or Never, and
English-only Active/Disabled words (`app.js:7638-7682`), so
restart-in-place, takeover by a standby, and no protection
at all can read as one green word. `title=` appears 114 times
across the checked files, with no declared rule for which
signal a failover uses.

## 3. The failover contract

- **A failover must earn its takeover.** A failover is presented
  only when it names a real, Backend-published primary and
  standby, trigger, and takeover behaviour and a manager
  verdict records why that variant, rather than a state word,
  a restart, or direct labelling, carries the meaning. A
  failover never creates a trigger, target, health verdict,
  or last-takeover claim Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a failover alone.
  Inventing a failover dialect per section, and calling pool
  takeover, DNS repointing, rescue reversal, and watchdog
  restart the same failover without declared semantics, are
  forbidden.
- **One family, named variants, declared semantics.** A failover
  is exactly one of: pool failover (first healthy member by
  priority takes new connections, standby and drain named);
  DNS failover (a record repointed at working hubs, current
  targets and age named); carrier failover (exit path switched
  on a published trigger, active carrier named); rescue
  failover (dial direction reversed on a named one-way block,
  false-detection risk named); or restart recovery (the same
  tunnel restarted by a watchdog, never dressed as takeover).
  Each variant states its subject, primary, standby, trigger,
  health evidence, takeover and failback behaviour, and
  consequence in the same declaration and is never a second
  toast, badge, or bare On/Off in failover clothing.
- **Armed, serving, and failed-over are three facts.** Armed
  is a published policy ready to act, serving names who takes
  traffic now, and failed-over names that a takeover happened,
  when, and why; each is named in words and never collapsed
  into one toast, badge, or success signal. An unreported
  standby is never shown as ready, a draining member is never
  shown as serving, and manual failback pending is never
  shown as already returned.
- **Subject, primary, standby, and trigger are stated in
  words, never a bare badge.** Every failover names its
  subject, who serves now, who takes over next, the trigger
  and health evidence, and what happens to open and new
  connections on takeover and failback in FA and EN where the
  surface does not already name them ("pool 443: server A
  serving, B standby; takeover on service-check failure; new
  connections move, open ones finish"), and any badge only
  reinforces the word. Trigger, health verdict, priority,
  and failback timing are Backend facts and are never decided
  by a browser timer or hardcoded threshold; `title` alone is
  never the failover.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable failover, serving member,
  trigger, or last-takeover result is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently swallowed
  fetch; a failed read names the failure and the retry and
  never leaves a stale serving member dressed as current,
  and a cached takeover state shown before fresh data is
  never shown as fresh. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — arm/disarm policy, drain/resume member,
  fail back now, enable rescue, or read-only declaration —
  with its keyboard model stated once; the same failover is
  never an unnamed badge on one surface and a named policy on
  another without a verdict recording why. Arming, draining,
  or failing back states whether it applies immediately, on
  restart, or on next trigger, what happens to open
  connections, and what the rollback is, before the operator
  commits; a destructive action beside failover confirms with
  focus on Cancel.
- **Defaults and absence keep their meaning.** Armed, disarmed,
  serving, standby, draining, down, not applicable, and
  unreported are different facts, each named in words; none
  is encoded only as 0, an empty field, a missing row, a
  bare dash, or a default the browser supplies. A changed
  trigger or priority is never applied silently: the current
  policy and the policy that will apply are both named before
  saving, and an automatic policy that is off by default
  stays off until the operator arms it in words.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, primary, standby,
  trigger, and serving state; a priority or share is named
  with its denominator and never silently replaces the
  serving member's name, a takeover is never shown without
  its subject and trigger, and a secret beside a failover
  (DNS token, rescue code) is never failover text. Card,
  table, map, and event log carry the same serving member
  and last takeover, or name why they differ.
- **Type and colour come from tokens only.** Failover text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Armed, serving, standby, draining, down,
  and warning states are never carried by accent colour,
  badge, dot, or glyph alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical failover names and values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses primary and standby,
  serving and draining, Iran and foreign, or takeover and
  failback. Fixed agent order
  under D4 is never re-sorted by failover.
- **A failover keeps its identity and actions.** Each failover
  names its subject in words; who serves, who is standby,
  the trigger, and consequence are stated beside it and
  never by colour or glyph alone, and any action inside or
  beside a failover is a real control keeping the 32px
  fine-pointer and 44px touch floors. No failover option,
  member, or serving state is reachable only by hover or
  `title`.
- **Size and survival are declared.** A failover wraps with its
  surface without clipping subject, serving member, standby, trigger,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating failover is a named variant with a
  keyboard-reachable path to the full member list, never
  an omitted row alone. In forced-colors, failover identity
  and state survive in system colours and words; under
  reduced-motion, failover changes still without moving
  content or implying a takeover that did not happen.

## 4. Proposal gate

Every failover change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a restart, or direct labelling cannot carry the
meaning as well; the failover identity, subject, primary, standby,
trigger, health evidence, and takeover/failback, loss,
admission, and expiry semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the failover takes effect; the variant
and its control pattern and armed/serving/failed-over rule;
the surfaces and sections affected; the failover and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; failover wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing a
failover to fake evidence, hide a pending change, widen a
trigger silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven failover
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Failover proof, every change

Proof is per surface, never per failover in isolation, in FA
and EN, light and dark.

- Every failover actually takes effect with its declared
  variant and semantics: the declared subject, endpoints,
  standby, trigger, serving state, and consequence are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- The failover is announced with its subject and scope;
  armed, serving, and failed-over read in words, and empty,
  loading, and failed states are named, never a stale
  failover, a bare dash, a hidden hint, or a silently
  swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  primary/standby pairs are not reversed;
  inside/outside pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  serving member, standby, trigger, consequence, or action is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  failover; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; failover controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a failover change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, failover
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never failover acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared failover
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
  of 62 keys are wired today. Failover state and empty text
  follow the same rule; no failover or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A failover inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No failover change waives either gate; a destructive
  failover action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no failover labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection failover pattern is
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
one failover score. A failover change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, serving member, and identity in words, C4 failover,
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
the only pass; family and semantics, serving identity,
failover and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one promise carries a pool
honestly naming priority, standby, and draining beside a
share bar whose member and percent live only in `title` and
no serving member or last takeover beside the pool, a DNS
KPI of bare On/Off whose current targets live only in a
toast, a carrier badge of Automatic or Manual beside a whole
benchmark policy vocabulary with no surface, and rescue and
watchdog restart under other names, with unknown, loading,
and failed collapsed into dashes and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| FOV1 | Manager verdict adopting this failover process | Manager, UI/UX |
| FOV2 | One failover family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| FOV3 | Subject, primary, standby, trigger, health evidence, and failback declared for every variant, FA and EN | Frontend #1, Backend |
| FOV4 | Serving identity, standby, trigger, last takeover, and consequence in words, never a bare badge or On/Off | Frontend #1, QA |
| FOV5 | Unknown, loading, and failed failover states named | Frontend #2, Backend |
| FOV6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| FOV7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| FOV8 | Failover state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FOV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FOV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next pool, DNS, carrier, rescue, or
restart-recovery change so variant, serving member, trigger,
and failback apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains
last, after a recount.
