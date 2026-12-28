# Heartbeat process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (heartbeat presentation,
naming, heartbeat variants, cadence/silence-threshold/action/state
presentation, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every heartbeat signal shown to an operator — how a named
subject proves it is still alive, on what cadence, when it
was last heard from, and what silence means: agent last-seen,
Iran-hub gossip and peer last-seen, fleet snapshot age,
terminal session keepalive, panel polling freshness, and
any future aggregate or benchmark heartbeat claim. A
heartbeat is evidence of liveness, never by itself a health
verdict, a watchdog action, or a probe result. It changes
no surface, implements nothing, waives no gate, and claims
no sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Heartbeat presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared heartbeat treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Heartbeat identity, subject, source, cadence, last-heard evidence, silence threshold, eligibility, effect, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each heartbeat proves, which source and evidence it uses, on
which cadence, which silence threshold changes the verdict,
when a change takes effect and persists, and what warning
point or consequence applies; UI/UX states how that
heartbeat is presented, named, and reached. Neither may
invent the other's half: a heartbeat surface never states a
source, cadence, threshold, eligibility, effect, or warning
point Backend did not publish, and no heard, silent, or
stale state is derived from a browser clock, a hardcoded
interval in markup, or a guess about how long silence
probably means down.

## 2. Heartbeat on merged `dev` today

No heartbeat component ships, and heartbeat meaning is
rebuilt per surface under competing grammars. Across the
eleven panel script, markup, and style files checked, the
word `heartbeat` appears twice and `Heartbeat` once — only
as translation keys for gossip copy (`i18n-fa.js:380`,
`939`) — `keepalive` five times, `last_seen` nine times,
`last seen` twice, `online` 73 times, `offline` 65 times,
and `stale` 30 times, while `forced-colors` is zero;
whether a value is a liveness beat, a last-contact time, a
snapshot age, a session keepalive, or a browser poll is
carried by adjacency and local labels, and no surface names
subject, source, cadence, last-heard time, and silence
threshold together beside the state it colours.

Agent last-seen is the fullest grammar and still local. The
agents table honestly names the column "Last seen" and
renders a relative age (`meshtabs.js:306`, `2838`), and the
agent detail repeats it as last connection in the head card
and an info tile (`meshtabs.js:3022`, `3028`, `3057`) —
subject and age in words. Yet the age is computed in the
browser from `Date.now()` with minute/hour/day buckets and
"just now" under 60 seconds (`meshtabs.js:386-393`), a
missing `last_seen` is a bare dash, and no surface states
the beat cadence, who sent it, or how much silence turns
the neighbouring status badge offline, so never-heard,
not-yet-reported, and long-silent are one dash or one
bucket and the operator cannot tell a fresh beat from a
slow poll.

Iran-hub gossip is a second grammar, a promise without a
beat. Copy honestly promises real-time gossip heartbeats
across Iran nodes with automatic failover on foreign tunnel
drop, and a toggle to participate in heartbeat health
checks with peer Iran servers (`i18n-fa.js:380`, `939`) —
cadence claim and consequence in words. Yet the hub table
shows only Up, Up with no working tunnel, or Unreachable
with a raw `last_seen` string when present and nothing when
absent (`app.js:11353-11361`), and the peer inspector
repeats last seen or a bare dash beside latency
(`app.js:11825-11828`), so gossiping, merely reachable, and
silent-since-an-unnamed-time are one status word and the
heartbeat the copy promises is never shown beating.

Fleet snapshot age is a third grammar, freshness of the
picture rather than the subject. The fleet card honestly
names checked time in UTC, the check interval, and snapshot
age in seconds (`app.js:9154`) beside healthy of total —
evidence age in words, the exception that proves freshness
can be stated. Yet the interval silently defaults to 15 in
the browser when Backend publishes none, reasons live only
in `title` (`app.js:9165`), and a stale snapshot and a
silent server share the same degraded word, so the picture
being old and the subject being gone are one signal.

Session keepalive and panel polling are a fourth grammar,
invisible beats. The terminal honestly names its session
limits in the meta line and sends a heartbeat frame every
25 seconds (`app.js:5707`), and the panel polls refresh
every 10 seconds, connection samples every 5, and bell and
MTR on their own timers (`app.js:12702-12709`) — real
cadences, none of them named beside the state they keep
fresh. A missed terminal beat surfaces only as connection
lost on close, a failed poll leaves the last picture
standing without an age word, and keepalive as a network
optimization is only a word in the optimize hint beside
FQ+BBR and buffers (`index.html:1940`), so beating,
polling, and merely not-yet-failed are one picture.
`title=` appears 113 times across the checked files, with
no declared rule for which signal a heartbeat uses.

Everywhere else heartbeat coverage is absent without a
word. Dashboard, topology, cores, and benchmark surfaces
show health, loss, and status with no companion word for
when the subject was last heard from, on what cadence, or
what silence would mean, so a subject beating every few
seconds and a subject nobody has heard from are one
picture, and no surface names heartbeat coverage as
unreported rather than fine. Absence, health, and silence
are the same signal.

## 3. The heartbeat contract

- **Heartbeat must earn its liveness claim.** A heartbeat surface is
  presented only when it names a real, Backend-published
  heartbeat fact for a named subject and evidence and a manager
  verdict records why that variant, rather than a state word,
  a health verdict, or direct labelling, carries the
  meaning. It never creates a source, cadence, silence threshold, eligibility,
  effect, or warning point Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by heartbeat alone.
  Inventing a heartbeat dialect per section, and calling a
  last-seen age, a gossip promise, and a browser poll the
  same heartbeat without a published meaning, are forbidden.
- **One family, named variants, declared semantics.** Heartbeat
  is exactly one of: agent heartbeat (a named agent beat,
  cadence and last-heard time named); gossip heartbeat (peer
  Iran hubs hearing each other, participation and consequence
  named); snapshot heartbeat (freshness of a fleet picture,
  checked time and age named); session heartbeat (a keepalive
  holding a named session open, interval and expiry named);
  or polling heartbeat (the panel re-reading a named surface,
  interval and failure word named). Each
  variant states its subject, source, cadence, evidence,
  silence threshold, and failure/expiry consequence in the
  same declaration and is never a second toast, badge, or bare
  count in heartbeat clothing.
- **Heard, silent, and stale are three facts.**
  Heard is a beat received inside its declared cadence,
  silent is no beat inside the declared silence threshold,
  and stale is evidence older than its declared freshness
  limit, each with its consequence; each is named in
  words and never collapsed into one toast, badge, glyph, or
  success signal. A silent subject is never shown as down
  without a published threshold, a stale picture is never
  shown as a silent subject, a last-seen age is never shown
  as a health verdict, and a snapshot names its population
  and window.
- **Subject, source, cadence, and silence are stated in words,
  never a bare number.** Every heartbeat surface names its
  subject, evidence, source and cadence with evidence basis, direction, heard/silent/
  stale state, last-heard age or persistence, and what happens on
  silence, refusal, or failure in FA and EN where the surface
  does not already name them ("agent heartbeat: heard 20
  seconds ago; beats every 30 seconds; silent after 2
  minutes"), and any badge or meter only reinforces
  the word. Silence-threshold eligibility, source meaning, effect,
  and warning points are Backend facts and are never decided
  by a browser default, markup constant, or hardcoded
  preference; `title` alone is never the heartbeat.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable source, cadence, subject, or effect
  result is named in words and never a bare dash, a bare
  `?`, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale beat dressed as current,
  and a stale reading shown before fresh data is never shown
  as fresh. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit apply action, read-only
  declaration, or cadence/silence-threshold field — with its keyboard
  model stated once; the same heartbeat is never an unnamed
  glyph on one surface and a named pair on another without a
  verdict recording why. Changing heartbeat states whether it
  applies immediately, on reconnect, or on expiry, what it will
  replace or retain, and what the rollback is, before the
  operator commits; a destructive action beside heartbeat
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Heard,
  silent, stale, never-heard, unavailable,
  down, not applicable, and unreported are different facts,
  each named in words; none is encoded only as a check, a
  cross, a zero, an empty field, a missing row, or a bare
  dash. A changed cadence or threshold is never applied silently:
  the typed value and the value that will apply, in the same
  evidence, are both named before saving, a cadence is never silently
  defaulted, clamped, or converted, and an emptied cadence
  or threshold field is rejected in words rather than read
  back as a browser default.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published source, cadence, subject, evidence,
  state, and persistence; a converted or truncated value is
  named as transformed beside the published spelling and
  never silently replaces it, a value is never shown without
  its subject, direction, and state, a snapshot names the
  population it counts over, and a secret beside heartbeat is
  never heartbeat text. Card, table, and copied report carry the
  same value at the same declared evidence and precision, or name
  why they differ.
- **Type and colour come from tokens only.** Heartbeat text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Heard, silent, stale,
  never-heard, and warning states are never carried by accent
  colour, badge, dot, meter, or glyph alone; the state reads
  in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical heartbeat values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses heard and
  silent, silence and staleness, cadence and last-heard age, Iran and
  foreign, inside and outside the tunnel, or subject and
  snapshot. Fixed agent order under D4 is never re-sorted by
  heartbeat.
- **Heartbeat keeps its identity and actions.** Each heartbeat
  surface names its subject in words, its subject, source or
  cadence, state, and consequence are stated beside it and never
  by colour or glyph alone, and any action inside or beside
  it is a real control keeping the 32px fine-pointer and 44px
  touch floors. No heartbeat option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Heartbeat wraps with its
  surface without clipping subject, source, cadence, state,
  consequence, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating heartbeat surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, heartbeat identity and
  state survive in system colours and words; under
  reduced-motion, heartbeat changes still without moving content
  or implying a fresh reading that did not happen.

## 4. Proposal gate

Every heartbeat change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a latency/loss pair, or direct labelling cannot
carry the meaning as well; the heartbeat identity, subject,
evidence, source, cadence, silence threshold, eligibility, effect, and
persistence semantics as published by Backend, including
what happens on failure, refusal, full, expiry, and rollback
and when the heartbeat takes effect; the variant and its
control pattern and heard/silent/stale rule; the
surfaces and sections affected; the heartbeat and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; heartbeat wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not measured. Repurposing
heartbeat to fake evidence, hide a pending change, widen a
threshold silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven heartbeat
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Heartbeat proof, every change

Proof is per surface, never per heartbeat in isolation, in
FA and EN, light and dark.

- Every heartbeat surface actually takes effect with its
  declared variant and semantics: the declared subject,
  evidence, source, cadence, state, and consequence are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- Heartbeat is announced with its subject and scope;
  heard, silent, and stale read in words, and
  empty, loading, and failed states are named, never a stale
  beat, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  heard/silent, cadence/silence-threshold, Iran/foreign, or
  inside/outside pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, source,
  cadence, state, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  heartbeat; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; heartbeat controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  heartbeat change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  heartbeat transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never heartbeat acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared heartbeat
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
  of 62 keys are wired today. Heartbeat state and empty text
  follow the same rule; no heartbeat or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Heartbeat inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No heartbeat change waives either gate; a
  destructive heartbeat action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no heartbeat labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection heartbeat pattern is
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
one heartbeat score. A heartbeat change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, cadence, and identity in words, C4 heartbeat,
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
the only pass; family and semantics, source and identity,
heartbeat and named states, direction, and keyboard/touch/
RTL/forced-colors are partial because one meaning carries an
agent last-seen age computed in the browser beside a bare
dash for never-heard, a gossip heartbeat promised in copy
but never shown beating beside a raw hub last-seen string, a
fleet snapshot honestly naming checked time and age under a
browser-defaulted interval, and terminal and polling beats
with real cadences named nowhere beside the state they keep
fresh, with unknown, loading, and
failed collapsed into dashes and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| HBT1 | Manager verdict adopting this heartbeat process | Manager, UI/UX |
| HBT2 | One heartbeat family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| HBT3 | Subject, evidence, source, cadence, silence threshold, eligibility, effect, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| HBT4 | Subject identity, source, cadence, state, and consequence in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| HBT5 | Unknown, loading, and failed heartbeat states named | Frontend #2, Backend |
| HBT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| HBT7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| HBT8 | Heartbeat state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| HBT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| HBT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next check, action, schedule, alert,
or polling heartbeat change so
variant, subject, source, cadence, and state apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
