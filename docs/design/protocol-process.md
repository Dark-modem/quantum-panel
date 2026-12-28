# Protocol process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (protocol presentation,
protocol variants, layer and state wording, option-description
presentation, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every protocol an operator reads, chooses, or is told is in
effect — engine and carrier wraps, transports, forwarded
traffic protocols, encapsulation and security layers, user or
application protocols, diagnostic probes, and the configured,
active, negotiated, observed, recommended, unknown, and
failed forms of each. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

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
| Protocol presentation, layer and state wording, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared protocol treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Protocol identity, layer, eligibility, compatibility, security, and state semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
a protocol is, which layer it occupies, which engines, ends,
versions, and options it is compatible with, whether it is
configured, active, negotiated, observed, probed, or merely
recommended, and what any encryption, authentication, or
obfuscation claim means; UI/UX states how that published
protocol is presented and named. Neither may invent the
other's half: a protocol name never proves compatibility,
reachability, performance, or safety Backend did not publish,
and no configured or recommended protocol is promoted to
active by styling.

## 2. Protocols on merged `dev` today

No protocol component ships, and protocol meaning is rebuilt
per surface in competing dialects. Across the ten examined
panel files, `protocol` occurs 25 times and `transport` 141
times, while engine, carrier, wrap, layer, security, and user
protocol are used as neighbouring labels for overlapping
choices. One setup surface offers TCP, KCP, and QUIC as
"Transport Protocol" with parenthetical performance claims
(`index.html:2350-2354`), a second FRP surface repeats the
choice with different KCP and QUIC descriptions and adds
WebSocket (`index.html:2424-2429`), and a peer surface repeats
the first dialect again (`index.html:2496-2501`). The topology
wizard declares still other option lists — FRP TCP/KCP/QUIC/
WebSocket/WSS and Backhaul TCPMUX/WSSMUX/TCP/WS/WSMUX/WSS/UDP
(`topology.js:2021-2022`) — defaults FRP to TCP and Backhaul
to TCPMUX (`topology.js:2028`, `2035`), uppercases the raw
value in review (`topology.js:1949`, `2131`), and supplies
the same defaults again when building the payload
(`topology.js:2253-2254`), so an absent published value can
read as a chosen protocol.

Display dialects disagree about what a protocol value is. A
tunnel card prints the raw transport in a dim badge
(`app.js:1806`) and again as a visualization tag beside the
engine and GRE (`app.js:1828`); its detail card prints the
raw value in mono and omits the row entirely when absent
(`app.js:2331`). The tunnel overview synthesizes some values
in the browser — `tinc · TCP + UDP` for Matrix and
`SSH + FRP · TCP` or `SSH + FRP · TCP + UDP` for Bagher
(`tunnel_overview.js:76`, `91`) — while other engines pass a
published transport through unchanged (`tunnel_overview.js:107`),
then prints it as a tag and, when present, a detail row
(`tunnel_overview.js:130`, `140`). UDP is sometimes a
transport option, sometimes a separate forwarding checkbox
(`index.html:2366`, `2378`), and sometimes a `+UDP` suffix or
tag (`app.js:1707`, `1736`), so the same fact changes layer
by surface.

Carrier and security meaning are local too. The GRE wrap
surface is a radio group of Direct GRE, WSS, 6to4, and 4in6
with protocol numbers and comparative claims such as fastest
and lowest latency in the option text (`index.html:2018-2038`),
while its active-wrap statistics collapse to bare dashes
before data arrives (`index.html:2002-2014`) and the switch
consequence — both servers change and reconnect, with
rollback if the tunnel does not answer — lives in help text
below the options (`index.html:2052`). WSS settings explain
TLS and SNI beside the fields (`index.html:2055-2068`), a
performance hint calls VLESS, Reality, and Trojan already
encrypted (`index.html:2589`), and another surface describes
WireGuard as a real encrypted link (`app.js:711`), but no
declared rule states what encryption, authentication, or
obfuscation each named protocol does or does not provide, or
when a name alone may imply safety. Latin isolation is split
between `<bdi>` 117 times and `dir="ltr"` 171 times,
`title=` occurs 113 times, and `forced-colors` appears
nowhere in the examined panel files, so a protocol whose
state is carried by badge tint or icon alone has no
system-colour survival story.

## 3. The protocol contract

- **A protocol must earn its place.** A protocol is shown or
  offered only when Backend publishes the layer, identity,
  compatibility, and state it denotes and a manager verdict
  records why the protocol name serves the operator better
  than the engine, outcome, or prose alone. A protocol never
  creates compatibility, reachability, performance,
  encryption, authentication, or safety Backend did not
  publish, never substitutes for a label, state, or empty
  state, and operational status is never carried by a
  protocol name, badge, or icon alone.
- **One family, named variants, declared semantics.** A
  protocol is exactly one of: carrier or wrap (the published
  outer carriage, such as a GRE wrap); transport (the
  published engine transport); forwarded-traffic protocol
  (the published TCP, UDP, or other traffic being carried);
  security or encapsulation layer (the published encryption,
  authentication, or obfuscation treatment); user or
  application protocol (the published protocol inside the
  tunnel); or diagnostic probe (a protocol being tested, not
  in effect). Each variant has one class or utility, defined
  once, and states layer, state, compatibility, option
  description, truncation, copy, and unknown form in the
  same declaration. Engine names are not protocol variants.
- **Layer and state are stated in words.** Every protocol
  states, in the same place in every dialect, which layer it
  occupies and whether it is configured, active, negotiated,
  observed, probed, recommended, defaulted, or merely
  entered, as Backend publishes those meanings. Empty,
  loading, unknown, incompatible, and failed protocols keep
  a named state in words — never a bare dash, blank, silently
  omitted row, browser-synthesized value presented as
  published, previous protocol presented as current, or a
  default presented as chosen. State text follows the single
  copy system in section 7.
- **Options declare compatibility and consequence.** Every
  selectable protocol states, before it is chosen, the
  engines, ends, versions, ports, and peer settings it is
  compatible with, what must match on both ends, and what
  switching does — reconnect, interruption, rollback, and
  what happens when the peer does not answer — in FA and EN
  words. Comparative claims such as fastest, safest, or
  anti-loss appear only with Backend-published meaning and
  evidence; an unavailable option states why in words and is
  never silently omitted or selectable into failure.
- **Both ends stay honest.** Where a protocol must agree on
  two ends, both ends and their published states are named;
  one end configured and the other unknown, stale, or
  different is a named mismatch state, never a single badge
  that makes the pair look agreed. Mirroring, sorting, or
  re-rendering never swaps Iran and foreign or local and
  remote, and direction glyphs never carry agreement alone.
- **Security is never implied by a name.** Encryption,
  authentication, obfuscation, and exposure are stated only
  as Backend publishes them, separately from the protocol
  name, with what is protected and what is not. A wrap,
  transport, or user protocol is never described as secure,
  encrypted, or hidden because its name is familiar, and a
  missing security layer is a named state, not an omitted
  badge.
- **Copy copies the exact published protocol.** Copying a
  protocol yields the complete canonical published value,
  never an uppercased review form, synthesized tag, badge
  text, or title text, by keyboard, touch, and pointer
  alike; success and failure are announced in words by one
  declared rule. Where only a layer or option value is
  copyable, the action names that part before it is used.
- **Direction follows one rule.** Latin protocol names stay
  one token isolated in `<bdi>` under Q4, with one declared
  isolation mechanism for the family; visual, DOM, tab, and
  assistive order agree in FA/RTL and EN/LTR, separators and
  pair order never reorder, and no mirroring separates a
  protocol from its layer or reverses what a pair means.
- **Type and survival are declared.** Protocols read the
  token type family at or above the 12px floor, wrap or move
  with their layer and state by default, and declare measure
  and shrink behaviour in the same declaration as the
  variant. A protocol present at 1440px is reachable at
  375px without pushing the page into horizontal scroll at
  1440/1024/768/375 and 200% zoom, and actions beside it
  keep the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). In forced-colors,
  protocol layer and state survive in system colours and
  words.

## 4. Proposal gate

Every protocol change is one record naming: the change class
(add, re-variant, re-layer, re-state, re-word, re-copy,
remove); why the engine name, outcome, or prose cannot carry the
protocol as well; the layer, identity, compatibility,
security, and state semantics as published by Backend,
including what configured, active, negotiated, observed,
probed, recommended, and defaulted each mean; the variant
and its option, pair, truncation, and copy rule; the surfaces and sections affected; the
protocol and call-site denominator counted on merged `dev`
before the change, script-injected markup included; protocol
and state wording in FA and EN; narrow-width and
full-value-path behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a protocol to fake a layer,
hide an unknown behind a dash, or carry safety is
forbidden. No layer, compatibility, security, or state is
invented here; an unproven protocol stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Protocol proof, every change

Proof is per surface, never per protocol in isolation, in FA
and EN, light and dark.

- Every protocol actually takes effect with its declared
  variant and semantics: the declared layer, state,
  compatibility, security, and unknown form are
  present at that call site, verified in the rendered layout,
  not assumed from the class name or the data field.
- The protocol is announced with its layer and state;
  unknown, incompatible, defaulted, probed, and failed
  states read in words, never a stale protocol, bare dash,
  silently omitted row, or title-only purpose.
- Copy yields the exact canonical published protocol or the
  named part by keyboard, touch, and pointer, and success
  and failure announce in words; an uppercased review form
  or synthesized tag never reaches the clipboard.
- Visual, DOM, tab, and assistive order agree in both
  directions; the protocol stays with its layer, pair order
  is unchanged, and no separator or end order is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no protocol, layer, or
  action is hidden, clipped without a full-value path, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Focus survives update and re-render, and removing colour
  and icons loses no layer, security, or state information.
- In forced-colors, no signal was secretly carried by tint;
  under reduced-motion, protocol transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never protocol acceptance, and code reading alone
never passes a layer, compatibility, or security item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, layer wording, and option rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared protocol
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
  of 62 keys are wired today. Protocol unknown, incompatible,
  and state text follow the same rule; no protocol state is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Protocols inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No protocol change waives either gate; a
  destructive action beside a protocol still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no protocol calls a surface
  fresh, stale, online, offline, compatible, or safe from
  an invented age or name, and no bulk-selection protocol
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
one protocol score. An protocol change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
layer, state, and named states stated, C4 option, pair, and
copy rules declared, C5 direction honest in FA/RTL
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
the only pass; family and semantics, layer and named states,
option, pair and copy rules, direction, and
keyboard/touch/RTL/forced-colors are partial because
protocols are rebuilt per surface as select dialect, badge,
tag, detail row, synthesized overview value, or carrier
option, layer changes between option, checkbox, and suffix,
unknown collapses to a bare dash, silent omission, or a
browser-supplied default, compatibility and security meaning
are local prose, isolation uses competing mechanisms, and
there is no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| PRT1 | Manager verdict adopting this protocol process | Manager, UI/UX |
| PRT2 | One protocol family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PRT3 | Layer, state, and named unknown states in words | Frontend #1, Backend |
| PRT4 | Option compatibility, both-ends parity, and switch consequence declared | Frontend #1, Backend |
| PRT5 | Default, fallback, and browser-synthesized values named, never chosen-looking | Frontend #2, Backend |
| PRT6 | Security meaning in words, never implied by a protocol name | Backend, UI/UX |
| PRT7 | Direction and isolation parity in FA/RTL and EN/LTR | Frontend #2, UI/UX |
| PRT8 | Narrow-width survival, copy, and full-value path | Frontend #1, QA |
| PRT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PRT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next carrier wrap, transport option,
forwarded-traffic protocol, security layer, user protocol, or
diagnostic probe change so variant, layer, state, and copy
rules apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains
last, after a recount.
