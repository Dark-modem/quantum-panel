# Chain process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (chain presentation, naming, variants,
identity, subject, nodes, links, direction, endpoints, intermediate
nodes, link rule, broken and missing links, source, scope, exclusions,
position, denominator, derivation, freshness, evidence gap, residual
risk, and change presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs chain itself: one published, governed account of
named nodes joined by named links for a named subject, stating
identity, subject, nodes, links, direction, endpoints, intermediate
nodes, link rule, broken and missing links, source, scope, exclusions,
position, denominator, derivation, freshness, evidence gap, residual
risk, and change. A chain icon, wire, arrow, path cell, linked label,
or node diagram may cite chain, but none is the account.

Chain is distinct from sequence and ordering, succession or position
rather than nodes joined by links; from a topology or graph, a whole
structure rather than one governed chain account; from a path or route,
a traversal rather than the nodes and links that compose it; from a
link control or hyperlink, navigation rather than a joined node; from
relay, hop, upstream, and downstream, roles a node may play rather
than the account; from a certificate, firewall rule set, or promise
chain in code, mechanisms that may use the word without publishing a
user-facing chain; from duplicate, retransmission, and retry; from
packet loss, goodput, throughput, wire, overhead, payload, traffic,
usage, and billable; from ping, latency, jitter, probe, diagnostics,
and benchmark; from health, healthy, unknown, stale, empty, loading,
and failed, states it must never imitate; from evaluation, acceptance,
and sign-off; from a recommendation or best method; from applying,
switching, failover, repair, or any fix; and from a dash, zero, blank,
badge, check glyph, spinner, or absent value, renderings that state no
governed account.

A chain icon was not proof every link was intact, a wire between two
nodes was not proof no intermediate node existed, an arrow was not
proof of traffic direction, a linked label was not proof of the link
rule, an ok badge on a wire was not proof each link was verified, a
path cell was not proof of its denominator, an absent intermediate
node was not proof it was unnecessary, and silence, delay, repeated
attempts, or an unverified override never prove chain is unchained,
chaining, chained, intact, broken, partial, failed, stale, unknown,
loading, empty, blocked, legacy, and unsupported, or absent by
themselves; that judgement is published, never assumed. It changes no
surface, implements nothing, declares no chain account, and claims no
sign-off. Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Chain presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared chain treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Chain identity, subject, nodes, links, direction, endpoints, intermediate nodes, link rule, broken and missing links, source, scope, exclusions, position, denominator, derivation, freshness, evidence gap, residual risk, and change, and chain semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a chain account on its own say-so, and no owner
treats another owner's silence as proof chain is unchained,
chaining, chained, intact, broken, partial, failed,
stale, unknown, loading, empty, blocked, legacy, and unsupported. QA
only verifies and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope. Backend publishes
identity, subject, nodes, links, direction, endpoints, intermediate
nodes, link rule, broken and missing links, source, scope, exclusions,
position, denominator, derivation, freshness, evidence gap, residual
risk, and change rules; UI/UX states
how unchained, chaining, chained, intact, broken, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported chain are presented, named, and reached. Neither may
invent the other's half: presentation never states a node, linking
rule, or link rule Backend did not publish, and no surface presents
a icon, wire, or path cell as governed chain in a way another
surface contradicts. A secret beside a chain-bearing surface is never
chain text, and no credential, token, private key, or webhook secret
is ever rendered or copied to prove chain.

## 2. Chain on merged `dev` today

No governed chain component ships, and whether chain means a topology
wire, a tunnel path, a linked server, a firewall rule chain, or a
promise chain in code is rebuilt surface by surface from competing
dialects. Across the twenty-one panel script, markup, and style files
checked on merged `dev`, `chain` appears 27 times, `chained` zero,
`link` 990, `linked` 64, `hop` 9, `relay` 30, `upstream` 22,
`downstream` zero, `certificate` 89, `series` 32, and `sequence` 8,
and the FA word for chain once, while `forced-colors` and
`aria-keyshortcuts` appear zero times. No surface names identity,
subject, nodes, links, direction, endpoints, intermediate nodes, link
rule, broken and missing links, source, scope, exclusions, position,
denominator, derivation, freshness, evidence gap, residual risk, and
change together beside the subject.

The topology tile is the first dialect, chain by wire icon. It
honestly draws my side and peer side as two nodes joined by a wire
carrying a chain glyph and an ok mark, with member count and enabled
state beside it (`meshtabs.js:3107`; `enterprise.css:2952-2953`), but
the ok mark sits on the wire without naming which links were verified,
intermediate nodes and relays have no place in the diagram, direction
is implied by layout rather than stated, and a disabled topology
keeps the same intact-looking wire.

The tunnel path cell is the second dialect, chain by horizontal ends.
It honestly keeps local and remote ends on one horizontal chain with
an arrow between flag and name, under a Path header carrying the chain
icon (`meshtabs.js:584`, `1365`, `1416`), but only the two ends are
named, intermediate hops, relays, and broken or missing links cannot
appear, the arrow's direction rule is nowhere stated beside the cell,
and long names ellipsis away the very node identity the account needs.

The linked-server tile is the third dialect, chain by label. It
honestly names Linked server with the chain icon and distinguishes not
linked from an unknown fact (`meshtabs.js:68`, `3046`), and the tunnel
identity row reuses the same glyph (`meshtabs.js:1717`), but one label
carries enrolment, server association, and tunnel identity with no
nodes, links, direction, link rule, freshness, or evidence gap, and
not-linked and unknown share one tile grammar.

The firewall hint is the fourth dialect, chain by mechanism name. It
honestly names owned-chain iptables beside active UFW and refused
native nftables, with snapshot, plan, and apply with revert
(`index.html:3250`; FA at `i18n-fa.js:3516`), but the chain here is a
rule set the reader cannot inspect, its nodes, links, ownership rule,
broken or missing rules, and freshness are unnamed, and the same word
now means a mechanism beside surfaces where it means a diagram.

Promise chains and relay words are the fifth dialect, chain by code
and role. Weight saving and the wizard honestly chain promises so
writes land in order (`mesh.js:1195-1203`; `wizard.js:612-673`), and
copy honestly names relay services and upstream catalogues
(`app.js:642`, `933`, `1073`, `13317-13323`), but none of this reaches
the reader as a chain account, relay and upstream name roles without
the nodes and links they join, and a code ordering guarantee is easily
misread as a user-facing intact chain.

## 3. The chain contract

- **Chain must earn its authority.** Chain is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, nodes, links, direction, endpoints, intermediate nodes, link rule, broken and missing links,
  broken and missing links, source, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rules, and a manager verdict records why that variant, rather
  than a chain icon alone, a wire alone, a linked label alone, a
  qualitative claim, an empty state, or direct labelling, carries the
  meaning. Presentation never creates a node, link rule, or
  completion claim, and never derives chain from one icon, wire, arrow, badge, or label.

- **No silent upgrade or downgrade.** A chain icon is never dressed as a
  governed account, a wire is never dressed as verified links, an
  arrow is never dressed as stated direction, an ok badge is never
  dressed as each link checked, a broken link is never dressed as
  intact, a conditional node is never dressed as always present, a partial list is never dressed as the whole
  denominator, a legacy record is never dressed as freshly chained,
  and a stale linking is never dressed as current by adjacency.
  Presenting a capability as an observed linking, silence as
  unchained, a loading read as chained, a neighbour subject's
  nodes as this subject's nodes, and a copied list as current are
  forbidden.

- **One family, named variants.** Every chain variant is declared as
  one of: chained account (identity, subject, nodes, linking
  rule, broken and missing links,
  and failed nodes, broken and missing links, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change and sampled-at named); chaining
  account (identity, subject, nodes so far, links verified so far, and
  completion rule named, never final by adjacency); unchained
  account (examined subject, nodes, and why no linking governs
  them named); branched account (branch condition, nodes per branch,
  and merge rule named); partial account (covered and missing nodes
  or scope named); capability account (node mechanism, linking
  rule, and unrun boundary named, never an observed linking);
  historical account (identity, sampled-at, age, subject, derivation,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence (before-
  account identity, change applied, after-account identity, and
  rollback named, never the chain account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, nodes, linking
  rule, link rule, broken and missing links,
  scope, derivation, exclusions, position, denominator, freshness, and
  change beside the subject.

- **Unchained, chaining, chained, intact, broken, partial, failed, stale, unknown, loading, empty, blocked, legacy,
  and unsupported are distinct facts.** No account yet, an account in
  progress, a completed chain account, an intact chain, a
  broken link, a deliberately unlinked node,
  incomplete coverage, an account that failed, an old account, a
  question presently unanswerable, a read still in flight, no account
  loaded, an account prevented by a named blocker, a legacy record,
  and a subject with no chain mechanism never share one dash, zero,
  badge, label, glyph, or sentence. A state that cannot be returned is
  named unreturned with its owner and next step, never rounded up to
  chained or unchained.

- **Identity survives comparison.** One chain account keeps one
  declared identity, subject, nodes, links, direction, endpoints, intermediate nodes, link rule, broken and missing links,
  broken and missing links, source, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rule wherever it is compared. A setup list beside a wizard, a
  before-switch linking beside an after-switch linking, a
  capability claim beside an observed run, and a copied account beside
  the rendered account name whether they are one account continued,
  several accounts, or a remeasurement after new evidence, never a
  linking whose nodes, link rules, scope, or denominator
  silently changed.

- **Stages, denominator, and exclusions carry the account.** Every
  chain value names nodes, links, direction, endpoints, intermediate nodes, link rule, broken and missing links,
  broken and missing links, source, scope, position, denominator,
  derivation, and what was excluded: conditional nodes not taken,
  nodes outside the scope, nodes beyond a stated cap, legacy nodes,
  and nodes the record never reported. Position declares its
  denominator and whether it counts from the first shown node or the
  first node overall; a node number without its denominator and
  denominator is a claim, and an ok badge without its link rule is
  not an account.

- **Absence is stated, never implied.** An unreported identity, subject,
  nodes, links, direction, endpoints, intermediate nodes, link rule, broken and missing links,
  broken and missing links, broken and missing links,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change is named in words
  and never a bare dash, supplied zero, hidden denominator, absent
  row, swallowed read, or label that quietly absorbed the gap. Stages
  expected but missing, link rules expected but unsupported, and
  history expected but none recorded are part of the account, and the
  retry or remeasurement path is named without leaving a stale
  linking dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, nodes, link rule, state, direction,
  endpoints, broken and missing links, scope, derivation, position,
  denominator, freshness, and actions reachable, and dashboard, agent,
  topology, tunnel, core, and benchmark surfaces do not each invent a
  chain dialect. A surface with subject, nodes, link rule,
  denominator, and scope in words is never replaced by a icon alone
  on one surface, a wire alone on a second, and absence on a
  third without a verdict recording why.

- **Change is a new account.** A remeasurement, subject change, node
  added or removed, linking-rule change, link rule
  change, broken-link rule change, source change, scope change,
  derivation change, exclusion change, back navigation that reopens a
  node, reset, or removal is a separate, named change with before and
  after identities, what evidence it preserves, what it withdraws, and
  how rollback or re-verification works. A manual relink control, where one exists, is named as manual, names its subject,
  nodes, link rule, scope, and denominator before it runs, and
  never silently spends a confirmation window, starts a switch, or
  replaces the previous account without naming the replacement.

- **Copy follows one system.** Chain state, subject, nodes, links, direction, endpoints,
  link rule, broken and missing links, denominator, scope,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries chain meaning in one language only, and chain, node, link, path, and linked
  wording is reconciled through that
  one system. Technical values, method and engine names, addresses,
  units, and timestamps inside FA sentences are isolated with `<bdi>`
  so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  chain-bearing subject names its subject, nodes, link rule,
  link rule, state, source, scope, derivation,
  position, denominator, and freshness in words and never by colour,
  glyph, numeral, label, ring, or bold weight alone, and any action
  inside or beside a chain-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No chain
  option, subject, node, link rule, derivation explanation,
  retry path, or rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** A chain-bearing subject wraps
  with its surface without clipping identity, subject, nodes, links, direction, endpoints, intermediate nodes,
  link rule, broken and missing links,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a chain-bearing word
  still updates in words without moving content, replaying links, or
  implying resolution that is not published.

## 4. Proposal gate

Every chain change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a chain icon alone, a wire
alone, a linked label alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the chain
identity, subject, nodes, links, direction, endpoints, intermediate
nodes, link rule, broken and missing links, source, scope, exclusions,
position, denominator, derivation, freshness, evidence gap, residual
risk, and change, and chain
semantics as published by Backend, including what happens on partial
coverage, broken link, missing node, unsupported condition, stale
evidence, open-ended exposure, switch, rollback, and re-verification and
when the state takes effect; the variant and its presentation pattern
and unchained, chaining, chained, intact, broken, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported rule; the surfaces and sections affected; the chain and
call-site count counted on merged `dev` before the change, script-
injected markup included; wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing chain to
fake a declared account, hide a broken link, overwrite an account
silently, spend a confirmation window silently, declare resolution
without its evidence path, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Chain proof, every change

Proof is per surface, never per chain state in isolation, in FA and EN, light and dark.

- Every chain state actually takes effect with its declared variant
  and semantics: the declared identity, subject, nodes, linking
  rule, broken and missing links,
  and failed nodes, broken and missing links, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change are present at that call site,
  verified in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, nodes,
  link rule, unchained, chaining, chained, intact,
  broken, partial, failed, stale, unknown, loading, empty,
  blocked, legacy, and unsupported read in words, and
  empty, loading, and failed states are named, never an exact numeral,
  a bare dash, a bare question mark, a supplied zero, a hidden
  denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a history
  value, a history value beside a fresh account, every link verified,
  exactly one link broken, exactly one link rule unmeasured,
  zero nodes, exactly one node, two nodes branched from one
  predecessor, a branch joined by the declared rule, a link broken after
  verification, a value at its denominator bound, one node
  beyond a stated cap, a partial scope beside a complete scope, a
  broken link beside an intact account, a stale account beside the
  previous account, linked label beside verified links, path beside
  chain, FA beside EN, a capability claim beside
  an observed run, an unsupported condition beside a supported
  condition, a copied account beside the rendered account, nodes
  expected but none run, a subject added while chain measures,
  monitoring off beside a measured subject, a manual relink beside
  automatic chaining, a browser fallback beside a server value, an
  alert already open for a measured subject, and across a
  remeasurement render the declared state, verdict, and label, a
  chain claim follows exactly the declared rule, a partial account
  names every missing node or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one chain account keeps one chain record wherever
  it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, nodes, links, direction, endpoints, intermediate nodes,
  link rule, broken and missing links,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or action
  control is hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.

- Subject identity and state read from words beside the chain state;
  removing colour, badge, arrow, label, glyph, and bold
  styling loses no information.

- Focus preserves update and re-render; chain controls are reachable
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a chain change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, chain-bearing updates still
  read in words without moving content or replaying links.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
chain acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the chain call sites counted on
   merged `dev`, script literals and injected markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant, presentation
   pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared chain treatment and the pilot
   surface in one pull request per task branch, titled with name
   and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors,
   across collapse widths and both plans; chain never silently
   shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically
   built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives
   the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same
   chain accounts; screenshots are re-taken, never carried over
   from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only after
  proof of no remaining references, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Chain
  state and empty text follow the same rule; no chain or state word
  is baked into markup in one language only, and existing chain,
  chain, node, link, path, and linked wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or
  a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own
  sections. Chain for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No chain change waives either
  gate; a destructive action beside a chain-bearing surface still
  confirms with focus on Cancel, and a busy action still announces
  busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no chain
  label calls an account fresh, stale, online, or offline from an
  invented comparison, no bulk-selection chain pattern is
  introduced under D1, no agent sorting is introduced under D4, and
  the wizard-only weight edit keeps its declared steps rather than
  gaining a parallel path. `aria-keyshortcuts` is not invented for a
  manual chain control; any shortcut follows its own governed
  process.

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
| SC9 side keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into one
chain score. A chain change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
nodes, links, direction, endpoints, intermediate nodes, link rule, broken and missing links,
broken and missing links, broken and missing links, source,
scope, exclusions, position, denominator, derivation, freshness,
evidence gap, residual risk, and change, and identity in words, C4
chain state, consequence, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-
colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and linking and identity,
chain state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning carries
topology-wire, tunnel-path, linked-server, firewall-mechanism, and
promise-and-relay dialects with no declared identity,
subject, nodes, links, direction, endpoints, intermediate nodes,
link rule, broken and missing links,
source, scope, exclusions, position, denominator, derivation, freshness,
evidence gap, residual risk, and change, an ok badge shared between wire
and verified links, a path carried without its denominator,
intermediate nodes with no place to appear, and code linking carried
only by promise order, with unchained, chaining, chained,
intact, broken, partial, failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported collapsed into labels, numerals,
dashes, absence, or swallowed reads and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CHN1 | Manager verdict adopting this chain process | Manager, UI/UX |
| CHN2 | One chain family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CHN3 | Identity, subject, nodes, links, direction, endpoints, intermediate nodes, link rule, broken and missing links, source, scope, exclusions, position, denominator, derivation, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| CHN4 | Subject identity and chain in words beside the chain-bearing form, never a bare icon, wire, or shared label | Frontend #1, QA |
| CHN5 | Unchained, chaining, chained, intact, broken, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported chain states named | Frontend #2, Backend |
| CHN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CHN7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| CHN8 | Chain labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CHN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CHN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next chain, sequence, ordering, duplicate, retransmission, goodput,
benchmark, diagnostics, ping, packet-loss, latency, jitter, speed, rate,
throughput, traffic, usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike, alert,
watchdog, schedule, failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate, alerting,
repair, restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject, nodes,
links, direction, endpoints, intermediate nodes, link rule, broken and missing links, source, scope,
exclusions, position, denominator, derivation, freshness, evidence gap,
and change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.

