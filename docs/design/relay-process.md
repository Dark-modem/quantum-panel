# Relay process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (relay presentation, naming, variants,
identity, subject, relay node, from-node, to-node, direction, protocol
and service, ports, forwarding rule, accepted, refused, and skipped
ports, source, scope, exclusions, derivation, freshness, evidence gap,
residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs relay itself: one published, governed account of
one named intermediate node or service forwarding a named subject from
a named from-node to a named to-node, stating identity, subject, relay
node, from-node, to-node, direction, protocol and service, ports,
forwarding rule, accepted, refused, and skipped ports, source, scope,
exclusions, derivation, freshness, evidence gap, residual risk, and
change. An FRP label, filtered-path label, restart notice, pool toast,
or agent-command sentence may cite relay, but none is the account.

Relay is distinct from hop, one traversal step rather than the
intermediate node or service that forwards; from chain, sequence, and
ordering; from a topology or graph and from a path or route, the whole
structure or traversal rather than the relaying node; from upstream and
downstream roles; from a hyperlink; from duplicate, retransmission,
and retry; from packet loss, goodput, throughput, wire, overhead,
payload, traffic, usage, and billable; from ping, latency, jitter,
probe, diagnostics, and benchmark; from health, healthy, unknown,
stale, empty, loading, and failed, states it must never imitate; from
evaluation, acceptance, and sign-off; from a recommendation or best
method; from applying, switching, failover, repair, or any fix; and
from a dash, zero, blank, badge, check glyph, spinner, or absent
value, renderings that state no governed account.

An FRP Relay label was not proof traffic was forwarded, a filtered
path was not proof which ports were accepted, a graceful restart was
not proof the relay carried traffic afterwards, a pool toast was not
proof the relay moved behind the pool, online agents relaying commands
was not proof a named command was relayed, a refused connection was
not proof which relay refused it or why, and silence, delay, repeated
attempts, or an unverified override never prove relay is
not-configured, starting, restarting, forwarding, refusing, partial,
failed, stale, unknown, loading, empty, blocked, legacy, and
unsupported, or absent by themselves; that judgement is published,
never assumed. It changes no surface, implements nothing, declares no
relay account, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Relay presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared relay treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Relay identity, subject, relay node, from-node, to-node, direction, protocol and service, ports, forwarding rule, accepted, refused, and skipped ports, source, scope, exclusions, derivation, freshness, evidence gap, residual risk, and change, and relay semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a relay account on its own say-so, and no owner
treats another owner's silence as proof relay is not-configured,
starting, restarting, forwarding, refusing, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes
identity, subject, relay node, from-node, to-node, direction, protocol
and service, ports, forwarding rule, accepted, refused, and skipped
ports, source, scope, exclusions, derivation, freshness, evidence gap,
residual risk, and change rules; UI/UX states how not-configured,
starting, restarting, forwarding, refusing, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported relay are
presented, named, and reached. Neither may invent the other's half:
presentation never states a relay node, endpoint, port, or forwarding
rule Backend did not publish, and no surface presents a service label
or restart notice as governed relay in a way another surface
contradicts. A secret beside a relay-bearing surface is never relay
text, and no credential, token, private key, or webhook secret is ever
rendered or copied to prove relay.

## 2. Relay on merged `dev` today

No governed relay component ships, and whether relay means an FRP
service, a rescue row of ports, a watchdog restart, a pool side
effect, or an agent capability is rebuilt surface by surface from
competing dialects. Across the twenty-one panel script, markup, and
style files checked on merged `dev`, `relay` appears 30 times,
`relays` 2, `chain` 27, `upstream` 22, `downstream` and `gateway`
zero, `frp` 626, `backhaul` 246, `forwarding` 25, `traffic` 261,
`restart` 281, and `pool` 659, and the FA word for relay twice, while
`forced-colors` and `aria-keyshortcuts` appear zero times. No surface
names identity, subject, relay node, from-node, to-node, direction,
protocol and service, ports, forwarding rule, accepted, refused, and
skipped ports, source, scope, exclusions, derivation, freshness,
evidence gap, residual risk, and change together beside the subject.

The FRP card is the first dialect, relay by service name. It honestly
names FRP Relay and Traffic and, in the rescue account, an FRP relay
filtered path beside kernel-forward direct ports, skipped ports, and
service checks (`app.js:825`, `1073`, `9254`; FA at `i18n-fa.js:973`,
`1061`), but the relay row appears only for the entry role with a
non-empty list, joins its values with commas, and names no relay node,
from-node, to-node, direction, accepted-versus-refused rule, freshness,
or evidence gap, so a service label and a port list stand in for the
account.

The watchdog copy is the second dialect, relay by restart. It honestly
says tunnel interfaces refresh and FRP/Backhaul relay services restart
gracefully without interrupting the panel or losing configuration, and
the manual restart confirmation repeats that the panel stays online
(`app.js:933`, `7983`; `index.html:2860`), but graceful names the
restart manner, not whether the relay accepted traffic afterwards,
which ports were refused or skipped during the restart, or how fresh
the forwarding evidence is.

The pool copy is the third dialect, relay by side effect. It honestly
warns each relay restarts once when a pool is deleted, a foreign
server is added, pools are saved, and tunnels join a pool to move
behind it (`app.js:11180`, `11192`, `11322`; `index.html:3995`), but
the restart is the only relay-shaped fact published: which relay node
moved, from where to where, in which direction, for which ports, and
whether forwarding was verified afterwards are unnamed, so a toast
stands in for the account.

The agent copy is the fourth dialect, relay by capability. It honestly
says online agents take Matrix desired state and relay commands, while
revoked agents can never connect again (`app.js:642`), but capability
names no named command, sending panel, receiving agent, direction,
acceptance, refusal, or freshness, and an online agent beside the
sentence reads as if a particular relaying were observed.

The refusal copy is the fifth dialect, relay by error fragment. The FA
copy honestly carries a sentence for the relay not taking the
connection (`i18n-fa.js:2681`), but no EN surface in the checked files
names which relay refused, which connection or port, under what rule,
whether a retry or another relay followed, or how the refusal relates
to accepted and skipped ports, so the most relay-specific failure
arrives without its account.

## 3. The relay contract

- **Relay must earn its authority.** Relay is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, relay node, from-node, to-node, direction, protocol and service, ports, forwarding rule, accepted, refused, and skipped ports,
  refused and missing ports, source, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rules, and a manager verdict records why that variant, rather
  than a relay label alone, an arrow alone, a path cell alone, a
  qualitative claim, an empty state, or direct labelling, carries the
  meaning. Presentation never creates a relay-node rule, or
  completion claim, and never derives relay from one label, service name, arrow, badge, or restart notice.

- **No silent upgrade or downgrade.** A relay icon is never dressed as a
  governed account, a filtered-path label is never dressed as verified forwarding, an
  arrow is never dressed as stated direction, an ok badge is never
  dressed as each forwarding checked, a refused port is never dressed as
  forwarding, a conditional relay is never dressed as always present, a partial list is never dressed as the whole
  denominator, a legacy record is never dressed as freshly forwarding,
  and a stale forwarding is never dressed as current by adjacency.
  Presenting a capability as an observed forwarding, silence as
  not-configured, a loading read as forwarding, a neighbour subject's
  relays as this subject's relays, and a copied list as current are
  forbidden.

- **One family, named variants.** Every relay variant is declared as
  one of: forwarding account (identity, subject, relays, forwarding
  rule, refused and missing ports,
  and failed relays, refused and missing ports, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change and sampled-at named); restarting account (identity, subject, relays so far, forwardings verified so far, and
  completion rule named, never final by adjacency); not-configured account (examined subject, relays, and why no forwarding governs
  them named); branched account (branch condition, relays per branch,
  and merge rule named); partial account (covered and missing relays
  or scope named); capability account (relay mechanism, forwarding
  rule, and unrun boundary named, never an observed forwarding);
  historical account (identity, sampled-at, age, subject, derivation,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence (before-
  account identity, change applied, after-account identity, and
  rollback named, never the relay account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, relays, forwarding
  rule, forwarding rule, refused and missing ports,
  scope, derivation, exclusions, position, denominator, freshness, and
  change beside the subject.

- **Not-configured, starting, restarting, forwarding, refusing, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported are distinct facts.** No account yet, an account in
  progress, a completed relay account, a forwarding relay, a
  refused port, a deliberately refusing relay,
  incomplete coverage, an account that failed, an old account, a
  question presently unanswerable, a read still in flight, no account
  loaded, an account prevented by a named blocker, a legacy record,
  and a subject with no relay mechanism never share one dash, zero,
  badge, label, glyph, or sentence. A state that cannot be returned is
  named unreturned with its owner and next step, never rounded up to
  relayed or unrelayed.

- **Identity survives comparison.** One relay account keeps one
  declared identity, subject, relay node, from-node, to-node, direction, protocol and service, ports, forwarding rule, accepted, refused, and skipped ports,
  refused and missing ports, source, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rule wherever it is compared. A setup list beside a wizard, a
  before-switch forwarding beside an after-switch forwarding, a
  capability claim beside an observed run, and a copied account beside
  the rendered account name whether they are one account continued,
  several accounts, or a remeasurement after new evidence, never a
  forwarding whose relays, forwarding rules, scope, or denominator
  silently changed.

- **Stages, denominator, and exclusions carry the account.** Every
  relay value names relay node, from-node, to-node, direction, protocol and service, ports, forwarding rule, accepted, refused, and skipped ports,
  refused and missing ports, source, scope, position, denominator,
  derivation, and what was excluded: conditional relays not taken,
  relays outside the scope, relays beyond a stated cap, legacy relays,
  and relays the record never reported. Position declares its
  denominator and whether it counts from the first shown relay or the
  first relay overall; a relay number without its denominator and
  denominator is a claim, and an ok badge without its forwarding rule is
  not an account.

- **Absence is stated, never implied.** An unreported identity, subject,
  relay node, from-node, to-node, direction, protocol and service, ports, forwarding rule, accepted, refused, and skipped ports,
  refused and missing ports, refused and missing ports,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change is named in words
  and never a bare dash, supplied zero, hidden denominator, absent
  row, swallowed read, or label that quietly absorbed the gap. Stages
  expected but missing, forwarding rules expected but unsupported, and
  history expected but none recorded are part of the account, and the
  retry or remeasurement path is named without leaving a stale
  forwarding dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, relays, forwarding rule, state, direction,
  endpoints, refused and missing ports, scope, derivation, position,
  denominator, freshness, and actions reachable, and dashboard, agent,
  topology, tunnel, core, and benchmark surfaces do not each invent a
  relay dialect. A surface with subject, relays, forwarding rule,
  denominator, and scope in words is never replaced by an icon alone
  on one surface, a path alone on a second, and absence on a
  third without a verdict recording why.

- **Change is a new account.** A remeasurement, subject change, relay
  added or removed, forwarding-rule change, forwarding rule
  change, refusal-rule change, source change, scope change,
  derivation change, exclusion change, back navigation that reopens a
  relay, reset, or removal is a separate, named change with before and
  after identities, what evidence it preserves, what it withdraws, and
  how rollback or re-verification works. A manual reforwarding control, where one exists, is named as manual, names its subject,
  relays, forwarding rule, scope, and denominator before it runs, and
  never silently spends a confirmation window, starts a switch, or
  replaces the previous account without naming the replacement.

- **Copy follows one system.** Relay state, subject, from-node, to-node, direction, endpoints,
  forwarding rule, refused and missing ports, denominator, scope,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries relay meaning in one language only, and relay, relay node, endpoints, ports, and forwarding
  wording is reconciled through that
  one system. Technical values, method and engine names, addresses,
  units, and timestamps inside FA sentences are isolated with `<bdi>`
  so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  relay-bearing subject names its subject, relays, forwarding rule,
  forwarding rule, state, source, scope, derivation,
  position, denominator, and freshness in words and never by colour,
  glyph, numeral, label, ring, or bold weight alone, and any action
  inside or beside a relay-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No relay
  option, subject, relay-node rule, derivation explanation,
  retry path, or rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** A relay-bearing subject wraps
  with its surface without clipping identity, subject, from-node, to-node, direction, endpoints, relay node,
  forwarding rule, refused and missing ports,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a relay-bearing word
  still updates in words without moving content, replaying forwardings, or
  implying resolution that is not published.

## 4. Proposal gate

Every relay change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a relay icon alone, a path
alone, a forwarding label alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the relay
identity, subject, relay node, from-node, to-node, direction, protocol and service, ports, forwarding rule, accepted, refused, and skipped ports, source, scope, exclusions,
derivation, freshness, evidence gap, residual
risk, and change, and relay
semantics as published by Backend, including what happens on partial
coverage, refused port, missing relay, unsupported condition, stale
evidence, open-ended exposure, switch, rollback, and re-verification and
when the state takes effect; the variant and its presentation pattern
and not-configured, starting, restarting, forwarding, refusing, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported rule; the surfaces and sections affected; the relay and
call-site count counted on merged `dev` before the change, script-
injected markup included; wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing relay to
fake a declared account, hide a refused port, overwrite an account
silently, spend a confirmation window silently, declare resolution
without its evidence path, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Relay proof, every change

Proof is per surface, never per relay state in isolation, in FA and EN, light and dark.

- Every relay state actually takes effect with its declared variant
  and semantics: the declared identity, subject, relays, forwarding
  rule, refused and missing ports,
  and failed relays, refused and missing ports, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change are present at that call site,
  verified in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, relays,
  forwarding rule, not-configured, starting, restarting, forwarding, refusing, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported read in words, and
  empty, loading, and failed states are named, never an exact numeral,
  a bare dash, a bare question mark, a supplied zero, a hidden
  denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a history
  value, a history value beside a fresh account, every forwarding verified,
  exactly one port refused, exactly one forwarding rule unmeasured,
  zero relays, exactly one relay, two relays branched from one
  predecessor, a branch joined by the declared rule, a port refused after
  verification, a value at its denominator bound, one relay
  beyond a stated cap, a partial scope beside a complete scope, a
  refused port beside an forwarding account, a stale account beside the
  previous account, forwarding label beside verified forwardings, path beside
  relay, FA beside EN, a capability claim beside
  an observed run, an unsupported condition beside a supported
  condition, a copied account beside the rendered account, relays
  expected but none run, a subject added while relay measures,
  monitoring off beside a measured subject, a manual reforwarding beside
  automatic forwarding, a browser fallback beside a server value, an
  alert already open for a measured subject, and across a
  remeasurement render the declared state, verdict, and label, a
  relay claim follows exactly the declared rule, a partial account
  names every missing relay or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one relay account keeps one relay record wherever
  it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, from-node, to-node, direction, endpoints, relay node,
  forwarding rule, refused and missing ports,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or action
  control is hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.

- Subject identity and state read from words beside the relay state;
  removing colour, badge, arrow, label, glyph, and bold
  styling loses no information.

- Focus preserves update and re-render; relay controls are reachable
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a relay change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, relay-bearing updates still
  read in words without moving content or replaying forwardings.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
relay acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the relay call sites counted on
   merged `dev`, script literals and injected markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant, presentation
   pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared relay treatment and the pilot
   surface in one pull request per task branch, titled with name
   and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors,
   across collapse widths and both plans; relay never silently
   shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically
   built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives
   the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same
   relay accounts; screenshots are re-taken, never carried over
   from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation paths the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only after
  proof of no remaining references, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Relay
  state and empty text follow the same rule; no relay or state word
  is baked into markup in one language only, and existing relay,
  relay, from-node, to-node, path, and forwarding wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or
  a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own
  sections. Relay for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No relay change waives either
  gate; a destructive action beside a relay-bearing surface still
  confirms with focus on Cancel, and a busy action still announces
  busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no relay
  label calls an account fresh, stale, online, or offline from an
  invented comparison, no bulk-selection relay pattern is
  introduced under D1, no agent sorting is introduced under D4, and
  the wizard-only weight edit keeps its declared steps rather than
  gaining a parallel path. `aria-keyshortcuts` is not invented for a
  manual relay control; any shortcut follows its own governed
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
relay score. A relay change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
relay node, from-node, to-node, direction, protocol and service, ports, forwarding rule, accepted, refused, and skipped ports,
refused and missing ports, refused and missing ports, source,
scope, exclusions, position, denominator, derivation, freshness,
evidence gap, residual risk, and change, and identity in words, C4
relay state, consequence, and named states stated, C5 direction and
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
pass; family and semantics, subject and forwarding and identity,
relay state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning carries FRP-card, rescue-row, watchdog-restart,
pool-restart, and agent-command dialects with no declared identity,
subject, relay node, from-node, to-node, direction, protocol and
service, ports, forwarding rule, accepted, refused, and skipped ports,
source, scope, exclusions, derivation, freshness, evidence gap,
residual risk, and change, a relay label shared between service,
capability, and restart side effect, ports carried without their
denominator, refused and skipped ports with no place beside the relay
row, and relay carried only by service role and restart notices, with
not-configured, starting, restarting, forwarding, refusing, partial,
failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported collapsed into labels, numerals,
dashes, absence, or swallowed reads and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RLY1 | Manager verdict adopting this relay process | Manager, UI/UX |
| RLY2 | One relay family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RLY3 | Identity, subject, relay node, from-node, to-node, direction, protocol and service, ports, forwarding rule, accepted, refused, and skipped ports, source, scope, exclusions, position, denominator, derivation, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| RLY4 | Subject identity and relay in words beside the relay-bearing form, never a bare service label, restart notice, or shared label | Frontend #1, QA |
| RLY5 | Not-configured, starting, restarting, forwarding, refusing, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported relay states named | Frontend #2, Backend |
| RLY6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RLY7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| RLY8 | Relay labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RLY9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RLY10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next relay, hop, chain, sequence, ordering, duplicate, retransmission, goodput,
benchmark, diagnostics, ping, packet-loss, latency, jitter, speed, rate,
throughput, traffic, usage, billable, path, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike, alert,
watchdog, schedule, failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate, alerting,
repair, restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject, relays,
forwardings, direction, path, position, denominator, forwarding rule, accepted, refused, and skipped ports, source, scope,
exclusions, position, denominator, derivation, freshness, evidence gap,
and change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.

