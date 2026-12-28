# Transport process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (transport presentation,
transport variants, carriage and session-state wording,
option-description presentation, keyboard and touch behaviour,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
how traffic is carried whenever an operator reads, chooses,
or is told a carriage is in effect — engine transports,
carrier and wrap carriage, forwarded-traffic carriage,
stream and multiplex behaviour, datagram and reliability
behaviour, encapsulation and path behaviour, and the
configured, active, negotiated, observed, probed,
recommended, defaulted, fallback, unknown, and failed forms
of each. It changes no surface, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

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
| Transport presentation, carriage and state wording, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared transport treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Transport identity, carriage, compatibility, session, fallback, and state semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
a transport carries, which traffic and ends it is compatible
with, how its session, pooling, multiplexing, keepalive,
reconnect, and fallback behave, and whether it is configured,
active, negotiated, observed, probed, or merely recommended;
UI/UX states how that published carriage is presented and
named. Neither may invent the other's half: a transport name
never proves reachability, throughput, loss behaviour, or
safety Backend did not publish, and no configured, defaulted,
or recommended transport is promoted to active by styling.

## 2. Transports on merged `dev` today

No transport component ships, and carriage meaning is rebuilt
per surface in competing dialects. Across the ten examined
panel files, `transport` occurs 209 times, while carrier,
wrap, engine, multiplexing, congestion, and fragment are
neighbouring labels for overlapping carriage choices, and
`negotiated` occurs nowhere. One setup surface offers TCP,
KCP, QUIC, WebSocket, and WSS as "Transport Protocol" with
parenthetical claims such as anti-loss, high-speed, and
obfuscated (`index.html:2350-2356`), a second FRP surface
repeats the choice with different KCP, QUIC, and WSS
descriptions (`index.html:2424-2430`), and a peer surface
repeats the first dialect again (`index.html:2496-2503`).
Changing engine family rebuilds the same select in script —
FRP defaults to TCP and Backhaul to TCPMUX, with a second
set of option descriptions (`app.js:4008-4038`) — while the
topology wizard declares bare option lists, defaults FRP to
TCP and Backhaul to TCPMUX (`topology.js:2021-2035`),
uppercases the raw value in review (`topology.js:1949`,
`2131`), and supplies the same defaults again when building
the payload (`topology.js:2253-2254`), so an absent published
value can read as a chosen and active carriage.

Display dialects disagree about what a transport value is. A
tunnel card prints the raw transport in a dim badge
(`app.js:1806`) and again as a visualization tag beside the
engine and GRE (`app.js:1828`); its detail card prints the
raw value in mono and omits the row entirely when absent
(`app.js:2331`). The tunnel overview synthesizes some values
in the browser — `tinc · TCP + UDP` for Matrix and
`SSH + FRP · TCP` or `SSH + FRP · TCP + UDP` for Bagher
(`tunnel_overview.js:76`, `91`) — while other engines pass a
published transport through unchanged
(`tunnel_overview.js:107`), then prints it as a tag and, when
present, a detail row (`tunnel_overview.js:130`, `140`). A
methods badge strip labels layer, transport, and IP version
but collapses an absent transport to a bare dash
(`meshtabs.js:1128-1139`). UDP changes layer by surface: a
transport option, a separate forwarding checkbox whose
meaning depends on engine and transport (`app.js:4087-4104`),
and a `+UDP` suffix parsed back out of a bundle transport
(`app.js:4190`, `4203`), so the same forwarded traffic is
carriage, option, or suffix depending on where it is read.

Session and path behaviour are local prose too. FRP transport
options — encryption, compression, TCP multiplexing, PROXY
protocol, bandwidth limit, and health check — live in one
card whose multiplexing hint carries a measured throughput
comparison and a both-ends login requirement
(`index.html:2613-2670`), while the stat above it collapses
to bare dashes before data arrives (`index.html:2591-2607`)
and the role hint restates the both-sides rule only for one
role (`app.js:5947`). Carrier swap describes the same
carriages a third way, with claims such as many streams,
looks like HTTPS, and quick reconnects (`app.js:6316-6333`),
and derives a missing transport as TCP or TCPMUX when naming
the current carrier (`app.js:6344-6348`). GRE wrap switching
states its reconnect and rollback consequence in help text
(`index.html:2052`) and again in a confirmation
(`app.js:6231`, `6270`), while `fallback` occurs 20 times
mostly for unrelated code paths, `reconnect` 4 times, and
`keepalive` twice, so no declared rule states when carriage
falls back, retries, or is merely probed. Latin isolation is
split between `<bdi>` 117 times and `dir="ltr"` 171 times,
`title=` occurs 113 times, and `forced-colors` appears
nowhere in the examined panel files, so a transport whose
state is carried by badge tint or icon alone has no
system-colour survival story.

## 3. The transport contract

- **A transport must earn its place.** A transport is shown
  or offered only when Backend publishes the carriage,
  compatibility, session behaviour, and state it denotes and
  a manager verdict records why the transport name serves
  the operator better than the engine, outcome, or prose
  alone. A transport never creates compatibility,
  reachability, throughput, loss recovery, encryption, or
  safety Backend did not publish, never substitutes for a
  label, state, or empty state, and operational status is
  never carried by a transport name, badge, or icon alone.
- **One family, named variants, declared semantics.** A
  transport is exactly one of: engine transport (the
  published carriage an engine runs on); carrier or wrap
  carriage (the published outer carriage, such as a GRE
  wrap); forwarded-traffic carriage (how published TCP, UDP,
  or other traffic rides inside); stream or multiplex
  behaviour (how connections and streams are pooled or
  combined); datagram or reliability behaviour (how loss,
  ordering, and retransmission are handled); or
  encapsulation and path behaviour (overhead, MTU, and
  fragmentation as published). Each variant has one class or
  utility, defined once, and states carriage, state,
  compatibility, option description, truncation, copy, and
  unknown form in the same declaration. Engine names are not
  transport variants, and a forwarded-traffic fact never
  changes variant by surface.
- **Carriage and state are stated in words.** Every
  transport states, in the same place in every dialect, what
  it carries and whether it is configured, active,
  negotiated, observed, probed, recommended, defaulted,
  fallen back, or merely entered, as Backend publishes those
  meanings. Empty, loading, unknown, incompatible, and
  failed transports keep a named state in words — never a
  bare dash, blank, silently omitted row, browser-synthesized
  value presented as published, previous transport presented
  as current, or a default presented as chosen or active.
  State text follows the single copy system in section 7.
- **Options declare compatibility and consequence.** Every
  selectable transport states, before it is chosen, the
  engines, ends, versions, ports, address families, and peer
  settings it is compatible with, what must match on both
  ends, what traffic it does and does not carry, and what
  switching does — reconnect, interruption, session loss,
  rollback, and what happens when the peer does not answer —
  in FA and EN words. Comparative claims such as anti-loss,
  high-speed, recommended, or looks like HTTPS appear only
  with Backend-published meaning and evidence; an unavailable
  option states why in words and is never silently omitted
  or selectable into failure.
- **Session behaviour is declared, not implied.** Pooling,
  multiplexing, keepalive, reconnect, retry, health-check,
  bandwidth-cap, and fallback behaviour are stated only as
  Backend publishes them, with their scope — per connection,
  per port, per tunnel, or per end — and their consequence
  for existing sessions. A transport name never implies
  quick reconnect, loss recovery, or automatic fallback, a
  probed or recommended carriage is never presented as in
  effect, and a fallback that has happened is a named state,
  not a silent substitution.
- **Both ends stay honest.** Where a transport must agree on
  two ends, both ends and their published states are named;
  one end configured and the other unknown, stale, or
  different is a named mismatch state, never a single badge
  that makes the pair look agreed. Mirroring, sorting, or
  re-rendering never swaps Iran and foreign or local and
  remote, and direction glyphs never carry agreement alone.
- **Copy copies the exact published transport.** Copying a
  transport yields the complete canonical published value,
  never an uppercased review form, synthesized tag, badge
  text, or title text, by keyboard, touch, and pointer
  alike; success and failure are announced in words by one
  declared rule. Where only a variant or option value is
  copyable, the action names that part before it is used.
- **Direction follows one rule.** Latin transport names stay
  one token isolated in `<bdi>` under Q4, with one declared
  isolation mechanism for the family; visual, DOM, tab, and
  assistive order agree in FA/RTL and EN/LTR, separators and
  pair order never reorder, and no mirroring separates a
  transport from its carriage or reverses what a pair means.
- **Type and survival are declared.** Transports read the
  token type family at or above the 12px floor, wrap or move
  with their carriage and state by default, and declare
  measure and shrink behaviour in the same declaration as
  the variant. A transport present at 1440px is reachable at
  375px without pushing the page into horizontal scroll at
  1440/1024/768/375 and 200% zoom, and actions beside it
  keep the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). In forced-colors,
  transport carriage and state survive in system colours
  and words.

## 4. Proposal gate

Every transport change is one record naming: the change class
(add, re-variant, re-carry, re-state, re-word, re-copy,
remove); why the engine name, outcome, or prose cannot carry
the transport as well; the carriage, compatibility, session,
fallback, and state semantics as published by Backend,
including what configured, active, negotiated, observed,
probed, recommended, defaulted, and fallen back each mean;
the variant and its option, pair, truncation, and copy rule;
the surfaces and sections affected; the transport and
call-site denominator counted on merged `dev` before the
change, script-injected markup included; transport and state
wording in FA and EN; narrow-width and full-value-path
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that
will move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
queued. Repurposing a transport to fake a carriage, hide an
unknown behind a dash, or imply recovery is forbidden. No
carriage, compatibility, session behaviour, or state is
invented here; an unproven transport stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Transport proof, every change

Proof is per surface, never per transport in isolation, in FA
and EN, light and dark.

- Every transport actually takes effect with its declared
  variant and semantics: the declared carriage, state,
  compatibility, session behaviour, and unknown form are
  present at that call site, verified in the rendered layout,
  not assumed from the class name or the data field.
- The transport is announced with its carriage and state;
  unknown, incompatible, defaulted, probed, fallen-back, and
  failed states read in words, never a stale transport, bare
  dash, silently omitted row, or title-only purpose.
- Copy yields the exact canonical published transport or the
  named part by keyboard, touch, and pointer, and success
  and failure announce in words; an uppercased review form
  or synthesized tag never reaches the clipboard.
- Visual, DOM, tab, and assistive order agree in both
  directions; the transport stays with its carriage, pair
  order is unchanged, and no separator or end order is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no transport, carriage,
  or action is hidden, clipped without a full-value path, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Focus survives update and re-render, and removing colour
  and icons loses no carriage, session, or state information.
- In forced-colors, no signal was secretly carried by tint;
  under reduced-motion, transport transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never transport acceptance, and code reading alone
never passes a carriage, compatibility, or session item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, carriage wording, and option rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared transport
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, option wording,
   copy, and parity change together, never the surface now
   and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect or formatter needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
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
  of 62 keys are wired today. Transport unknown, incompatible,
  and state text follow the same rule; no transport state is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Transports inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No transport change waives either gate; a
  destructive action beside a transport still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no transport calls a surface
  fresh, stale, online, offline, compatible, or recovered from
  an invented age or name, and no bulk-selection transport
  pattern is introduced under D1.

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
one transport score. A transport change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
carriage, state, and named states stated, C4 option, session,
and copy rules declared, C5 direction honest in FA/RTL
and EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, carriage and named
states, option, session and copy rules, direction, and
keyboard/touch/RTL/forced-colors are partial because
transports are rebuilt per surface as select dialect, badge,
tag, detail row, synthesized overview value, or carrier
option, forwarded UDP changes between option, checkbox, and
suffix, unknown collapses to a bare dash, silent omission, or
a browser-supplied default, compatibility and session meaning
are local prose, isolation uses competing mechanisms, and
there is no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TRN1 | Manager verdict adopting this transport process | Manager, UI/UX |
| TRN2 | One transport family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| TRN3 | Carriage, state, and named unknown states in words | Frontend #1, Backend |
| TRN4 | Option compatibility, both-ends parity, and switch consequence declared | Frontend #1, Backend |
| TRN5 | Default, fallback, probed, and browser-synthesized values named, never active-looking | Frontend #2, Backend |
| TRN6 | Session, pooling, multiplex, reconnect, and recovery meaning in words | Backend, UI/UX |
| TRN7 | Direction and isolation parity in FA/RTL and EN/LTR | Frontend #2, UI/UX |
| TRN8 | Narrow-width survival, copy, and full-value path | Frontend #1, QA |
| TRN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TRN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next engine transport, carrier wrap,
forwarded-traffic carriage, multiplex, reliability, or path
behaviour change so variant, carriage, state, and copy rules
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
