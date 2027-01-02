# Connection process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (connection presentation,
naming, connection variants, endpoints/counting-basis/limit/state
presentation, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every connection shown to an operator — a named link or counted population of links between
named endpoints: established host connections, online
agents by role, tunnel and cluster link state, open
connections per cluster member, pre-opened pool
connections, the terminal websocket, and any future
aggregate or benchmark connection claim. A connection
is a link or a count of links, never by itself a health
verdict, a session, a heartbeat, or proof data flows.
It changes no surface, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.
Connection secrets and tokens are never connection text
and never appear in any surface governed here.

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
| Connection presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared connection treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Connection identity, subject, endpoints, counting basis, limit, eligibility, effect, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each connection links, between which endpoints, what
population a count covers, which limit or drain rule
refuses new links, when a change takes effect and
persists, and what warning point or consequence applies; DevOps owns credential and server-token matters;
UI/UX states how that connection is presented, named, and
reached. Neither may invent the other's half: a connection
surface never states endpoints, counting basis, limit,
eligibility, effect, or warning point Backend did not
publish, and no connecting, connected, or disconnected
state is derived from a browser count of a different
population, a ping, or a guess about what probably
connects.

## 2. Connection on merged `dev` today

No connection component ships, and connection meaning is
rebuilt per surface under competing grammars. Across the
eleven panel files checked, `connection` appears 162 times,
`Connection` 60, `connections` 97, `connected` 119,
`connect` 422, `disconnect` 16, and `established` 11,
while `forced-colors` is zero; whether a word means an
established host socket, an online agent, a tunnel whose
ping answered, an open user connection, a pre-opened pool
link, or a terminal websocket is carried by adjacency and
local labels, and no surface names subject, endpoints,
counting basis, limit, and state together beside the
number or badge it colours. Connection is distinct from
session and health: a session binds parties until it ends
and health judges a subject; a connection is a link, or a
count of links, and either can be present while the other
fails.

The dashboard card is the fullest grammar and still local,
and it counts a different population than its title. The
card ships as "Active connections" split Iran and Foreign
with bare dashes (`index.html:1640-1645`), yet the sampler
behind it counts agents whose status is online, split by
role, in the browser (`app.js:12660-12668`) — online
agents wearing a connections title, exactly the staged
rename Q2 decided and this surface has not taken. Its
history is browser-sampled from dashboard open, bucketed
by per-side maximum, capped at 360 samples, explained only
by a `title` note (`app.js:12605-12609`, `12673-12675`),
and a failed sample is swallowed silently, so fresh,
stale, and unreadable are one picture and zero online
agents, zero connections, and a failed read share a word.
Elsewhere the same dashboard honestly keeps established
host connections unknown until Backend says known, naming
established TCP and UDP on this server, peak and range
beside the count (`app.js:3280-3288`) — the honest
exception that proves a counting basis can be stated, and
a second population under near-identical words.

Tunnel and mesh state are a second grammar, connection as
inference. A chip honestly distinguishes connected,
degraded, and down, and a session-up tunnel with
unanswered GRE ping is connected, not down
(`app.js:2371-2376`); mesh honestly separates connected,
service running but unverified, and stopped
(`app.js:3225`, `3519`). Yet mesh "connected" is derived
in the browser from service plus any peer ping answering
on a hub, or the hub ping on a spoke (`app.js:1501-1503`),
so one answering peer, every peer answering, and a real
link to each peer are one word, and Bagher collapses
linked, running-unlinked, and stopped into Connected or
Not connected in its session badge (`app.js:1690-1702`,
`1750`) with the raw last error beside it. Xray honestly
names Connected, Ready or Checking, No connection, and
Stopped with direction and end (`app.js:7055`), yet a
listening link shows its connection count only when
non-zero, beside "the Iran server checks this link"
(`app.js:7047`), so zero connections, uncounted, and
not-yet-checked are one absence.

Cluster connections are a third grammar, counted links
under a limit. Mode copy honestly states where new
connections go — failover, balance by weight, sticky per
user, lowest latency, fewest open connections per weight
(`app.js:10978-10984`) — drain honestly promises no new
connections while open ones finish (`app.js:11209`), and
the member inspector honestly shows connections against
max when a max is set (`app.js:11807`). Yet the table
renders an unreported count as a bare dash and a reported
zero as zero with no word for which (`app.js:11105`), the
limit field parses empty or invalid input to 0 = no limit
in the browser (`app.js:11250`, `11304`, `11900`, `12040`),
help copy promises a full server takes no new connections
until below 90% of its limit (`index.html:3995`) with no
surface naming that threshold beside the count, and the
users inspector sums only members reporting a count and
shows a bare dash when none do (`app.js:11836-11839`), so
partial population, full population, and no connections
are one number or one dash.

Pool and terminal connections are a fourth grammar,
pre-opened and operator links. Pool copy honestly names
pre-opened work connections on foreign spokes, server-side
headroom at least 1.5 times pool count, and that applying
a Backhaul pool restarts the client so connections drop
for a few seconds, confirmed before commit
(`index.html:2717-2738`; `app.js:5991`). Yet Auto Pool
shows active connections as a bare dash before its first
tick and a browser-defaulted zero after it
(`app.js:5955`), pool counts default in the browser to 20
and 60 when unreported (`app.js:5958-5959`), and no
surface names how many pre-opened links are actually open
now beside the configured size, so configured, open, and
in-use are one number. The terminal honestly names
connecting, connected, and disconnected with a Connect or
Disconnect control and a lost-connection word
(`index.html:3452`, `3473`; `app.js:5441`, `5707`,
`5715-5725`), yet every end — operator disconnect, shell
exit, session end, socket error — lands on the same
Disconnected overlay, English-only, with no word beside
the control for which end happened or what was lost.
`title=` appears 113 times across the checked files, with
no declared rule for which signal a connection uses.

Everywhere else connection coverage is absent without a
word. Agents, topologies, cores, and benchmark surfaces
show status, health, and counts with no companion word for
which connections link them, counted how, or what their
dropping would do, so a subject held by live links and a
subject with none are one picture, and no surface names
connection coverage as unreported rather than fine.
Absence, linking, and counting are the same signal.

## 3. The connection contract

- **Connection must earn its link claim.** A connection surface is
  presented only when it names a real, Backend-published
  connection fact for a named subject and evidence and a manager
  verdict records why that variant, rather than a state word,
  a health verdict, a heartbeat, or direct labelling, carries the
  meaning. It never creates a endpoints, counting basis, limit, eligibility,
  effect, or warning point Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by connection alone.
  Inventing a connection dialect per section, and calling a
  login, a control channel, and a counted stream the
  same connection without a published meaning, are forbidden.
- **One family, named variants, declared semantics.** Connection
  is exactly one of: counted host connection (established
  links on a named host, protocol and known/unknown named);
  online-agent count (agents online by role, never titled
  connections, per Q2); link state (a tunnel, mesh, or
  cluster channel between named endpoints, evidence named);
  member open connections (open user links per member,
  against its limit and drain state); pooled connection
  (pre-opened links, configured versus open versus in use
  named); or terminal connection (the operator websocket,
  end cause named). Each
  variant states its subject, endpoints, counting basis, evidence,
  limit, and failure/end consequence in the
  same declaration and is never a second toast, badge, or bare
  count in connection clothing.
- **Connecting, connected, and disconnected are three facts.**
  Connecting is a link being established with its endpoints
  named, connected is a link Backend reports established
  with its evidence, and disconnected is a link closed or
  refused by a named cause, each with its
  consequence; each is named in
  words and never collapsed into one toast, badge, glyph, or
  success signal. A disconnected subject is never shown as down
  without a published threshold, a stale count is never shown
  as a fresh count, an online-agent count is never shown
  as a connection count, and a pooled size names its population
  and window.
- **Subject, endpoints, counting basis, and end are stated in words,
  never a bare number.** Every connection surface names its
  subject, evidence, endpoints and counting basis with evidence basis, direction, active/disconnected/
  disconnected state, last-activity age or persistence, and what happens on
  ending, refusal, or failure in FA and EN where the surface
  does not already name them ("agent connection: active 20
  seconds ago; connections every 30 seconds; disconnected after 2
  minutes"), and any badge or meter only reinforces
  the word. Limit eligibility, counting-basis meaning, effect,
  and warning points are Backend facts and are never decided
  by a browser default, markup constant, or hardcoded
  preference; `title` alone is never the connection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable endpoints, counting basis, subject, or effect
  result is named in words and never a bare dash, a bare
  `?`, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a disconnected connection dressed as current,
  and a stale reading shown before fresh data is never shown
  as fresh. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit apply action, read-only
  declaration, or limit/counting-basis field — with its keyboard
  model stated once; the same connection is never an unnamed
  glyph on one surface and a named pair on another without a
  verdict recording why. Changing connection states whether it
  applies immediately, on reconnect, or on drain, what it will
  replace or retain, and what the rollback is, before the
  operator commits; a destructive action beside connection
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Connecting,
  connected, disconnected, never-connected, unavailable,
  down, not applicable, and unreported are different facts,
  each named in words; none is encoded only as a check, a
  cross, a zero, an empty field, a missing row, or a bare
  dash. A changed counting basis or threshold is never applied silently:
  the typed value and the value that will apply, in the same
  evidence, are both named before saving, a limit is never silently
  defaulted, clamped, or converted, and an emptied limit field is rejected in words rather than read
  back as a browser default or as 0 = no limit.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published endpoints, counting basis, subject, evidence,
  state, and persistence; a converted or truncated value is
  named as transformed beside the published spelling and
  never silently replaces it, a value is never shown without
  its subject, direction, and state, a count names the
  population it counts over, and a secret beside connection is
  never connection text. Card, table, and copied report carry the
  same value at the same declared evidence and precision, or name
  why they differ.
- **Type and colour come from tokens only.** Connection text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Connecting, connected, disconnected,
  never-connected, and warning states are never carried by accent
  colour, badge, dot, meter, or glyph alone; the state reads
  in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical connection values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses connecting and
  connected, connected and disconnected, open count and limit, Iran and
  foreign, inside and outside the tunnel, or online agents and
  established connections. Fixed agent order under D4 is never re-sorted by
  connection.
- **Connection keeps its identity and actions.** Each connection
  surface names its subject in words, its subject, endpoints or
  counting basis, state, and consequence are stated beside it and never
  by colour or glyph alone, and any action inside or beside
  it is a real control keeping the 32px fine-pointer and 44px
  touch floors. No connection option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Connection wraps with its
  surface without clipping subject, endpoints, counting basis, state,
  consequence, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating connection surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, connection identity and
  state survive in system colours and words; under
  reduced-motion, connection changes still without moving content
  or implying a fresh reading that did not happen.

## 4. Proposal gate

Every connection change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a latency/loss pair, or direct labelling cannot
carry the meaning as well; the connection identity, subject,
evidence, endpoints, counting basis, limit, eligibility, effect, and
persistence semantics as published by Backend, including
what happens on failure, refusal, full, drain, and rollback
and when the connection takes effect; the variant and its
control pattern and connecting/connected/disconnected rule; the
surfaces and sections affected; the connection and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; connection wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not measured. Repurposing
connection to fake evidence, hide a pending change, widen a
threshold silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven connection
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Connection proof, every change

Proof is per surface, never per connection in isolation, in
FA and EN, light and dark.

- Every connection surface actually takes effect with its
  declared variant and semantics: the declared subject,
  evidence, endpoints, counting basis, state, and consequence are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- Connection is announced with its subject and scope;
  connecting, connected, and disconnected read in words, and
  empty, loading, and failed states are named, never a stale
  count, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  connecting/connected, open-count/limit, Iran/foreign, or
  inside/outside pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, endpoints,
  counting basis, state, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  connection; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; connection controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  connection change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  connection transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never connection acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared connection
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
  of 62 keys are wired today. Connection state and empty text
  follow the same rule; no connection or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Connection inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No connection change waives either gate; a
  destructive connection action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no connection labels a
  surface connecting, connected, or disconnected from an invented
  comparison, and no bulk-selection connection pattern is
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
one connection score. A connection change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, counting basis, and identity in words, C4 connection,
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
the only pass; family and semantics, endpoints and identity,
connection and named states, direction, and keyboard/touch/
RTL/forced-colors are partial because one meaning carries an
online-agent browser count under an active-connections title
beside an honest established-host unknown, a mesh connected
derived from any answering ping, cluster counts collapsing
unreported into a bare dash under a browser-parsed no-limit
zero, and pooled and terminal links with configured sizes
and end causes named nowhere beside the state they keep
fresh, with unknown, loading, and
failed collapsed into dashes and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CON1 | Manager verdict adopting this connection process | Manager, UI/UX |
| CON2 | One connection family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CON3 | Subject, evidence, endpoints, counting basis, limit, eligibility, effect, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| CON4 | Subject identity, endpoints, counting basis, state, and consequence in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| CON5 | Unknown, loading, and failed connection states named | Frontend #2, Backend |
| CON6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CON7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| CON8 | Connection state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CON9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CON10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next counted, link-state, member, pooled, or
terminal connection change so
variant, subject, endpoints, counting basis, and end apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
