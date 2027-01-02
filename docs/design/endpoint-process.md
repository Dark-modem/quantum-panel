# Endpoint process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (endpoint presentation,
endpoint variants, role and pair wording, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every network endpoint an operator reads or enters — Iran and
foreign sides, local and remote ends, public and override
addresses, listen and bind ports, forwarded ports, internal
mesh addresses, endpoint pairs, and the unknown, empty, and
copied forms of each. It changes no surface, implements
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
| Endpoint presentation, role wording, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared endpoint treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Endpoint identity, role, eligibility, reachability, and port semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
an endpoint is, which side or role it belongs to, whether a
port is allocated, reserved, observed, forwarded, or merely
entered, and what reachability means; UI/UX states how that
published endpoint is presented and named. Neither may invent
the other's half: an address never proves a role, ownership,
reachability, or safety Backend did not publish, and no port
is promoted from entered or observed to allocated by styling.

## 2. Endpoints on merged `dev` today

No endpoint component ships, and endpoint meaning is rebuilt
per surface in competing dialects. The word `endpoint` occurs
75 times across the nine examined panel files, mostly for API
endpoints, comments, and prose, while the operator-facing
network end is variously an IP chip, a mono table line, a KPI
value, a detail row, a wizard field, or one half of a pair.
Topology derives the Iran and foreign ends by swapping
`local_ip` and `remote_ip` according to role
(`topology.js:593-594`, repeated at `1298-1299`), so role is
an inference repeated at call sites rather than a declared
part of the endpoint. The graph prints the address as 12px
mono SVG text (`.topo-ip`, `enterprise.css:2335`;
`topology.js:867`), the topology table combines server count
and address in one mono `dir="ltr"` line or stacks mono
address lines under a datacenter label
(`topology.js:1453-1476`), and an absent address collapses
to a bare `—` in both dialects.

Tunnel and agent surfaces use still other forms. A tunnel side
card shows the address only as an optional mono chip when an
address exists and silently omits it otherwise, while a
missing side is a bare dash (`meshtabs.js:1498-1520`); a pair
helper joins local and remote names or addresses with `↔`
inside `<bdi dir="ltr">`, again substituting a dash for either
missing end (`meshtabs.js:903-905`). An agent's effective
public IP is a mono KPI value with an inline `1rem` size and
a bare dash when absent, with override state appended to the
label (`mesh.js:850-852`); benchmark agent cards isolate the
same effective address in `<bdi>` (`app.js:10027-10030`), and
another agent dialect states an override in `<bdi>` or says
there is no override in words (`meshtabs.js:3056`). A remote
mesh endpoint is a mono detail row beside an internal
IPv4 pair joined by an arrow (`app.js:3520-3522`), while a
panel-error endpoint is raw mono text under the time with no
role, side, or port stated (`app.js:4689`).

Ports and composition are local too. Allocated, reserved, and
observed ports are pills whose purpose, owner, or process is
available only in `title`, with one shared empty word
(`mesh.js:1931-1958`). Wizard surfaces collect remote public
IP, tunnel or bind port, SSH port, forwarded ports, and an
optional IPv6 address as separate fields with local defaults,
then review them as separate rows (`topology.js:2027-2057`,
`2129-2152`); no declared rule states when host and port form
one endpoint, how IPv6 brackets or a hostname are composed,
which protocol belongs to the port, or what a default or
automatic port means before Backend publishes the result.
Latin isolation is split between `<bdi>` 115 times and
`dir="ltr"` 170 times across the examined files, `title=`
occurs 113 times, and ellipsis and `nowrap` occur 46 and 125
times without a shared endpoint survival rule.
`forced-colors` appears nowhere in the examined panel files,
so an endpoint whose role or state is carried by flag, tint,
or connector colour alone has no system-colour survival
story.

## 3. The endpoint contract

- **An endpoint must earn its place.** An endpoint is shown
  only when Backend publishes the entity, side or role, and
  address or port semantics it denotes and a manager verdict
  records why the raw endpoint serves the operator better
  than the entity name and role alone. An endpoint never
  creates identity, ownership, reachability, eligibility, or
  safety Backend did not publish, never substitutes for a
  label, state, or empty state, and operational status is
  never carried by an endpoint, flag, or connector alone.
- **One family, named variants, declared semantics.** An
  endpoint is exactly one of: side endpoint (a published
  Iran, foreign, local, or remote end); public endpoint (a
  published effective or override address); listen endpoint
  (a published bind address and port); forwarded endpoint
  (a published forwarded port and protocol); internal
  endpoint (a published mesh or private address); or endpoint
  pair (two published ends with a declared relationship).
  Each variant has one class or utility, defined once, and
  states role, composition, protocol, truncation, copy, and
  unknown form in the same declaration.
- **Role and provenance are stated in words.** Every endpoint
  states, in the same place in every dialect, which entity
  and side it belongs to and whether the address is reported,
  effective, overridden, entered, allocated, reserved, or
  observed, as Backend publishes those meanings. Empty,
  loading, unknown, automatic, and failed endpoints keep a
  named state in words — never a bare dash, blank, silently
  omitted chip, previous endpoint presented as current, or a
  default presented as allocated. State text follows the
  single copy system in section 7.
- **Composition is declared, never guessed.** Host, address
  family, port, and protocol are joined only by the variant
  rule; IPv6 brackets, hostname case, trailing punctuation,
  and port separators are stated once and used everywhere.
  A port without a published protocol or purpose does not
  imply either, forwarded-port lists state their count or
  denominator in words, and an automatic or default port is
  named as such until Backend publishes the selected result.
- **Pairs keep both ends honest.** An endpoint pair names
  both sides in words, keeps the published order, and states
  whether the relationship is a route, tunnel, comparison,
  or internal link. Mirroring, sorting, or re-rendering never
  swaps Iran and foreign or local and remote; one missing
  end is a named unknown state, never a dash that makes the
  pair look complete, and direction glyphs never carry the
  relationship alone.
- **Copy copies the exact published endpoint.** Copying an
  endpoint yields the complete published composition, never
  a truncated display, count-plus-address line, flag, label,
  or title text, by keyboard, touch, and pointer alike;
  success and failure are announced in words by one declared
  rule. Where only an address or only a port is copyable,
  the action names that part before it is used.
- **Direction follows one rule.** Latin endpoints stay one
  token isolated in `<bdi>` under Q4, with one declared
  isolation mechanism for the family; visual, DOM, tab, and
  assistive order agree in FA/RTL and EN/LTR, separators and
  pair order never reorder, and no mirroring separates an
  endpoint from its role or reverses what a pair means.
- **Type and survival are declared.** Endpoints read the
  mono token family at or above the 12px floor, wrap or move
  with their role by default, and declare measure and shrink
  behaviour in the same declaration as the variant. An
  endpoint present at 1440px is reachable at 375px without
  pushing the page into horizontal scroll at
  1440/1024/768/375 and 200% zoom, and actions beside it
  keep the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). In forced-colors,
  endpoint role and state survive in system colours and
  words.

## 4. Proposal gate

Every endpoint change is one record naming: the change class
(add, re-variant, re-role, re-compose, re-word, re-copy,
remove); why the entity name, role, or prose cannot carry the
endpoint as well; the identity, side, provenance, protocol,
and reachability semantics as published by Backend, including
what unknown, automatic, allocated, reserved, and observed
each mean; the variant and its composition, pair, truncation,
and copy rule; the surfaces and sections affected; the
endpoint and call-site denominator counted on merged `dev`
before the change, script-injected markup included; endpoint
and state wording in FA and EN; narrow-width and
full-value-path behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing an endpoint to fake a role,
hide an unknown behind a dash, or carry reachability is
forbidden. No identity, role, protocol, or reachability is
invented here; an unproven endpoint stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Endpoint proof, every change

Proof is per surface, never per endpoint in isolation, in FA
and EN, light and dark.

- Every endpoint actually takes effect with its declared
  variant and semantics: the declared entity, side,
  provenance, composition, protocol, and unknown form are
  present at that call site, verified in the rendered layout,
  not assumed from the class name or the data field.
- The endpoint is announced with its entity and role;
  unknown, automatic, allocated, reserved, and observed
  states read in words, never a stale endpoint, bare dash,
  silently omitted chip, or title-only purpose.
- Copy yields the exact complete published endpoint or the
  named part by keyboard, touch, and pointer, and success
  and failure announce in words; a truncated display or
  count-plus-address line never reaches the clipboard.
- Visual, DOM, tab, and assistive order agree in both
  directions; the endpoint stays with its role, pair order
  is unchanged, and no separator or protocol order is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no endpoint, role, or
  action is hidden, clipped without a full-value path, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Focus survives update and re-render, and removing colour
  and flags loses no role, provenance, or state information.
- In forced-colors, no signal was secretly carried by tint;
  under reduced-motion, endpoint transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never endpoint acceptance, and code reading alone
never passes a role, provenance, or reachability item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, role wording, and composition rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared endpoint
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, composition,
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
  of 62 keys are wired today. Endpoint unknown, automatic,
  and state text follow the same rule; no endpoint state is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Endpoints inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No endpoint change waives either gate; a
  destructive action beside an endpoint still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no endpoint calls a surface
  fresh, stale, online, offline, or reachable from an
  invented age or address, and no bulk-selection endpoint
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
one endpoint score. An endpoint change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
role, provenance, and named states stated, C4 composition,
pair, and copy rules declared, C5 direction honest in FA/RTL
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
the only pass; family and semantics, role and named states,
composition, pair and copy rules, direction, and
keyboard/touch/RTL/forced-colors are partial because
endpoints are rebuilt per surface as graph text, table line,
optional chip, KPI value, detail row, wizard field, or pair,
role is inferred by swapping local and remote fields,
unknown collapses to a bare dash or silent omission, port
purpose is title-only, host and port composition has no
declared IPv6 or protocol rule, isolation uses competing
mechanisms, and there is no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| EDP1 | Manager verdict adopting this endpoint process | Manager, UI/UX |
| EDP2 | One endpoint family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| EDP3 | Role, provenance, and named unknown states in words | Frontend #1, Backend |
| EDP4 | Host, IPv6, port, and protocol composition declared once | Frontend #1, QA |
| EDP5 | Pair order and missing-end behaviour declared | Frontend #2, Backend |
| EDP6 | Port purpose, owner, and allocation state in words, never title-only | Backend, UI/UX |
| EDP7 | Direction and isolation parity in FA/RTL and EN/LTR | Frontend #2, UI/UX |
| EDP8 | Narrow-width survival, copy, and full-value path | Frontend #1, QA |
| EDP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| EDP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next side endpoint, public address,
listen or forwarded port, internal address, or endpoint pair
change so variant, role, composition, and copy rules apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
