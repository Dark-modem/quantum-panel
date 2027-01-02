# Keepalive process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (keepalive presentation,
naming, variants, subject/cadence/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every keepalive, heartbeat, liveness check, idle timeout,
and last-seen signal shown to or acted on by an operator —
a named connection, session, agent, hub, tunnel, core, or
carrier kept alive, probed, expired, or judged present from
named cadence and evidence: kernel and socket options,
expert configuration, agent and hub last-seen, watchdog and
service checks, browser polling, and session or terminal
idle expiry. It is distinct from the health, probe,
watchdog, timeout, and realtime processes: those govern
verdicts, sent traffic, restart action, deadlines, and live
updates; keepalive governs what periodic signal exists,
what silence means, and when absence becomes a consequence.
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
| Keepalive presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared keepalive treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Keepalive identity, subject, endpoints, cadence, evidence, thresholds, consequence, and expiry semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which subject sends or receives which signal, at
what cadence, what evidence proves receipt, how many missed
signals matter, and what consequence follows; UI/UX states
how that signal is presented, named, and reached. Neither
may invent the other's half: a keepalive surface never
states alive, dead, idle, expired, or last-seen freshness
Backend did not publish, and no liveness is derived from a
browser poll, a placeholder, a colour, or a guess that
silence means either safety or failure.

## 2. Keepalive on merged `dev` today

No keepalive component ships, and meaning is rebuilt per
surface under competing words. Across the eleven panel
script, markup, and style files checked, `keepalive`
appears 5 times, `KeepAlive` once, `heartbeat` twice,
`Heartbeat` once, and `idle` 67 times, while `keep-alive`,
`liveness`, `pingInterval`, and `forced-colors` are zero;
whether a signal is a kernel socket option, an expert JSON
example, a translated promise with no call site, a periodic
check, a browser refresh, or an expiry rule is carried by
adjacency and local labels.

The named keepalive is the thinnest grammar. A hidden hint
honestly lists keepalive among Optimize Network's FQ + BBR,
buffers, GRE MTU, and MSS clamp, with prior settings saved
for Restore (`index.html:1940`) — yet the confirmation the
operator actually approves omits keepalive entirely
(`app.js:6106`), the result is raw action output or the
word `optimized` with a success toast (`app.js:6110-6113`),
and the Network Stack read-back rows name congestion,
buffers, connection tracking, MTU, MSS, and persistence
but no keepalive value, cadence, probe count, or subject
(`app.js:5813-5842`), so configured, running, and effective
keepalive collapse into one Optimized badge. The only
other named form is an expert-JSON placeholder,
`tcpKeepAliveIdle: 30` (`app.js:7387`): the hint honestly
says objects merge, Xray checks the result, and it applies
to this server only, but no word beside the field names
the connection kept alive, the unit, probe interval or
count, dead-peer consequence, or whether the placeholder
is merely an example rather than the configured value.

Heartbeat is vocabulary without a surface, and last-seen
is its substitute. The FA dictionary carries gossip
heartbeats, heartbeat health checks, and "Last Heartbeat:"
(`i18n-fa.js:380`, `939`, `1838`), with no matching call
site in the checked non-dictionary files, so a promised
periodic signal and no signal read alike. Agents instead
show last-seen age in the table and detail, collapsing a
missing value to a bare dash (`meshtabs.js:2838`,
`3022-3057`), and cluster hubs show last seen beside Up,
Unreachable, or "Up, no working tunnel" (`app.js:11361`,
`11828`); neither names the heartbeat cadence, the clock
that stamped it, the missed-signal threshold, or whether
the age is receipt, connection, or any traffic, so a quiet
healthy peer, a dead peer not yet expired, and an
unreported peer are one age or one dash.

Periodic checks are a third grammar of cadences without a
shared silence rule. The watchdog honestly names its
subject and cadence — tunnel every minute, GRE link and
FRP service or Backhaul control session, alert and
optional restart after consecutive failures
(`index.html:2782`, `2801-2803`) — and cluster health check
names interval, fall, and rise beside the warning that too
low can expel a server on a hiccup (`index.html:2244-2251`),
while frpc health check honestly says it checks every 10
seconds and closes the Iran port while down
(`index.html:2660-2661`). But each cadence lives in its own
hint, the watchdog ships bare dashes and a hardcoded
`0 / 2` threshold, tunnel health opens on a cached result
whose failed read is only reported (`app.js:8517-8540`),
and fleet health honestly names checked time, interval,
and snapshot age (`app.js:9154`) beside reasons only in
`title`; no surface declares whether its check sends
traffic, observes a session, or merely re-reads state, so
probe, heartbeat, and refresh are one periodic picture.

Browser polling and idle expiry are the fourth grammar,
where the operator's own session is kept alive or ended.
The poller honestly pauses while hidden, backs off to 60s
after failures, and resumes on visibility (`app.js:80-97`),
with dashboard, fleet, and other cadences chosen in code
(`app.js:8915`, `9180`) and a Live/Paused badge for the
chart, yet a failed poll only warns to the console and the
last values stay dressed as current. Session idle timeout
honestly says background refresh does not count as
activity and 0 is off (`index.html:3350-3353`), and requests
within 30s of pointer, key, wheel, or touch input are
marked active (`app.js:202-208`); but loading the setting
swallows failure (`app.js:5566`), saving silently parses
empty as 0 (`app.js:5568`), and no countdown, warning, or
last-activity time sits beside the control. The terminal
honestly names its 10 idle minutes and 30-minute cap
(`index.html:3386`) in a hint, with no remaining time or
warning beside the shell. `title=` appears 114 times
across the checked files, with no declared rule for which
signal a keepalive surface uses.

## 3. The keepalive contract

- **Keepalive must earn its signal.** A keepalive surface
  is presented only when it names a real, Backend-published
  subject and endpoints, signal kind, cadence, evidence of
  receipt, missed-signal threshold, and consequence, and a
  manager verdict records why that variant, rather than a
  state word, a check, or direct labelling, carries the
  meaning. Keepalive never creates an alive, dead, idle, or
  expired claim Backend did not publish, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by keepalive alone. Inventing a
  keepalive dialect per section, and calling a socket
  option, a last-seen age, a watchdog check, a browser poll,
  and an idle expiry the same keepalive without declared
  semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Keepalive is exactly one of: connection keepalive (a
  socket or carrier option with idle, interval, and count
  named); heartbeat (a peer signal with sender, receiver,
  cadence, and receipt named); liveness check (a periodic
  observation with fall and rise named, never dressed as a
  heartbeat); refresh (a browser re-read with cadence and
  failure named, never dressed as peer liveness); or idle
  expiry (a session or shell ended after named inactivity,
  warning and consequence named). Each variant states its
  subject, endpoints, cadence, evidence, threshold, and
  consequence in the same declaration and is never a second
  badge, age, or bare dash in keepalive clothing.
- **Configured, running, and effective are three facts.**
  Configured names the stored rule, running names that the
  signal is actually being sent or observed, and effective
  names that receipt or expiry has been proven; alive,
  silent, missed, dead, idle, expired, disabled, and
  unreported are further distinct facts. Each is named in
  words and never collapsed into one badge, toast, age, or
  success signal. A placeholder is never a configured
  value, a dictionary string is never a running heartbeat,
  silence is never alive, and a cached check is never fresh.
- **Subject, cadence, and consequence are stated in words,
  never a bare age.** Every surface names its subject and
  endpoints, what sends and what receives, the cadence and
  unit, the last signal or check and its clock, the missed
  count against its threshold, and what happens next, in FA
  and EN where the surface does not already name them
  ("agent heartbeat every 15s, last received 12:00 UTC,
  1 of 3 misses before offline"), and any badge or age only
  reinforces the word. Cadence, threshold, freshness, and
  expiry semantics are Backend facts and are never decided
  by a browser timer, a hardcoded hint, or colour alone;
  `title` alone is never the reason, and map drawing and
  map labelling never disagree about the signal.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable signal, cadence, last receipt,
  or expiry result is named in words and never a bare dash,
  a hidden hint, an empty status, or a silently swallowed
  fetch; a failed read names the failure and the retry and
  never leaves a stale alive claim dressed as current, and
  a cached result shown before fresh data is labelled with
  its age. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — adjust cadence, run check
  now, open signal history, extend session, or read-only
  declaration — with its keyboard model stated once; the
  same signal is never an age in one surface and a badge in
  another without a verdict recording why. Changing idle,
  interval, count, fall, rise, or expiry states whether it
  applies immediately, on restart, or on next signal, what
  it interrupts, and what the rollback is, before the
  operator commits; a destructive action beside keepalive
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Off, zero,
  empty, placeholder, unreported, not applicable, silent
  within threshold, missed beyond threshold, and expired
  are different facts, each named in words; none is encoded
  only as 0, an empty field, a missing row, a bare dash, a
  dim badge, or a default the browser supplies. A changed
  cadence or expiry is never applied silently: the current
  rule and the rule that will apply are both named before
  saving, and an empty or invalid field is rejected in
  words, never parsed into off.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, cadence, evidence,
  and consequence; an age is named with its clock and never
  silently replaces the last-receipt time, a cadence is
  never shown without its unit and subject, and a secret
  beside keepalive is never keepalive text. Card, table,
  map, inspector, and event log carry the same signal,
  cadence, and last receipt, or name why they differ.
- **Type and colour come from tokens only.** Keepalive
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Alive, silent, missed, dead,
  idle, and expired states are never carried by accent
  colour, badge, dot, ring, or glyph alone; the state reads
  in words.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical keepalive names and values
  stay one token isolated in `<bdi>` under Q4, subject and
  cadence words stay with them, and no mirroring reverses
  sender and receiver, alive and dead, idle and active,
  Iran and foreign, or last signal and next consequence.
  Fixed agent order under D4 is never re-sorted by liveness.
- **Keepalive keeps its identity and actions.** Each
  surface names its subject in words; cadence, evidence,
  threshold, and consequence are stated beside it and never
  by colour or glyph alone, and any action inside or beside
  keepalive is a real control keeping the 32px fine-pointer
  and 44px touch floors. No signal, reason, or expiry is
  reachable only by hover or `title`.
- **Size and survival are declared.** Keepalive wraps with
  its surface without clipping subject, cadence, evidence,
  threshold, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating history is a named variant with
  a keyboard-reachable path to the full signal list, never
  an omitted row alone. In forced-colors, signal identity
  and state survive in system colours and words; under
  reduced-motion, signal changes still without moving
  content or implying a heartbeat that did not happen.

## 4. Proposal gate

Every keepalive change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a check, or direct labelling cannot carry the
meaning as well; the keepalive identity, subject,
endpoints, cadence, evidence, threshold, consequence, and
expiry semantics as published by Backend, including what
happens on silence, refusal, failure, expiry, and rollback
and when the keepalive takes effect; the variant and its
control pattern and configured/running/effective rule; the
surfaces and sections affected; the keepalive and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; keepalive wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A
record missing any field is returned, not accepted.
Repurposing keepalive to fake liveness, hide a pending
change, widen an expiry rule silently, or carry state is
forbidden. No data, cadence, or effect is invented here; an
unproven keepalive stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Keepalive proof, every change

Proof is per surface, never per keepalive in isolation, in
FA and EN, light and dark.

- Every keepalive actually takes effect with its declared
  variant and semantics: the declared subject, endpoints,
  cadence, evidence rule, threshold state, and consequence
  are present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The keepalive is announced with its subject and cadence;
  configured, running, and effective read in words, and
  empty, loading, and failed states are named, never a
  stale signal, a bare dash, a hidden hint, or a silently
  swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  sender/receiver, alive/dead, or evidence/consequence pair
  is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, cadence,
  evidence rule, consequence, or action is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Subject identity and state read from words beside the
  keepalive; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; keepalive controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  keepalive change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  keepalive transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never keepalive acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared keepalive
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of no
  consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Keepalive state and empty text follow the same rule; no
  keepalive or cadence word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. A
  keepalive inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No keepalive change waives either gate; a
  destructive keepalive action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no keepalive labels a
  surface alive, dead, fresh, stale, online, or offline
  from an invented comparison, and no bulk-selection
  keepalive pattern is introduced under D1.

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

Unlike denominators are never added, averaged, or turned
into one keepalive score. A keepalive change names the
single denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, endpoints, and identity in words, C4
keepalive, cadence, and named states stated, C5 direction
and values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, endpoint identity,
keepalive evidence and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because a
hidden Optimize hint naming keepalive beside a confirmation
omitting it and no read-back row, a placeholder socket
option beside dictionary-only heartbeat words, last-seen
ages without cadence or threshold, periodic checks without
a shared silence rule, and idle expiry without countdown,
with unknown, loading, and failed collapsed into dashes and
no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| KEP1 | Manager verdict adopting this keepalive process | Manager, UI/UX |
| KEP2 | One keepalive family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| KEP3 | Subject, endpoints, cadence, evidence, threshold, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| KEP4 | Subject identity, cadence, last receipt, missed count, and consequence in words, never a bare age or badge | Frontend #1, QA |
| KEP5 | Unknown, loading, and failed keepalive states named | Frontend #2, Backend |
| KEP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| KEP7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| KEP8 | Keepalive state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| KEP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| KEP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next connection, heartbeat,
liveness-check, refresh, or idle-expiry change so variant,
subject, cadence, threshold, and consequence apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
