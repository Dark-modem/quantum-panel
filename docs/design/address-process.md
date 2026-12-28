# Address process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (address presentation, naming,
address variants, direction and truncation presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every network locator shown to or entered by an operator —
public, private, inner, and mesh IP addresses, hostnames and
domains, host-and-port endpoints, listen and bind addresses,
panel and webhook URLs, and address paths.
It changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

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
| Address presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared address treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Reachability, eligibility, resolution and threshold semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each address locates, whether it was resolved, detected, or
entered, and whether it is reachable; UI/UX states how that
locator is presented, named, entered, and reached. Neither may
invent the other's half: an address never states reachability,
ownership, or freshness Backend did not publish, and no stale,
online, or offline rule is derived from a displayed locator or
a local guess. A credential embedded in a URL is a secret, not
address text, and follows the credential owners above.

## 2. Addresses on merged `dev` today

No address component ships, and locator meaning is rebuilt per
surface in competing dialects. The word `address` appears 58
times in the ten panel files checked, while the semantic
`<address>` element appears nowhere; whether a value is a
public, private, inner, mesh, listen, or dialled locator is
carried only by its neighbouring label and styling. The same
remote host is a `<bdi class="mono">` beside a name in one
dialect (`app.js:1704`), a bare `.det-v mono` detail value in
another (`app.js:1743`), and a wordless tunnel-row value in a
third (`app.js:2169`), while the tunnel overview wraps the
same kind of value in `<bdi data-no-i18n>` inside the detail
row (`tunnel_overview.js:118`).

Direction handling is local and uneven. The checked files
carry 171 `dir="ltr"` attributes, 48 CSS `direction: ltr`
declarations, 35 `unicode-bidi` declarations, and 117 `<bdi>`
elements, chosen call site by call site, so one address is
isolated, its neighbour only mono-spaced, and a third relies
on the surrounding sentence. Mono presentation drifts the same
way: 161 `mono` class uses and 85 `u-mono` uses compete, and
detail labels for the same locator are sometimes translated
(`app.js:2324`), sometimes baked English (`app.js:1743`,
`1835-1836`). An unknown address collapses to a bare dash in
the hero, the detail rows, and the tunnel list alike
(`app.js:3198`, `1743`, `2169`), with no named unknown state,
and one private address hides inside a badge `title`
(`app.js:11337`), reachable only by hover.

Entry and validation drift by surface. Address inputs mix
`inputmode="decimal"` (`index.html:2343-2347`), `inputmode=
"text"` with spellcheck and autocapitalize off
(`index.html:2374`, `2471-2472`), mono with `dir="ltr"`
(`index.html:3757-3758`), and bare inputs with none of these
(`index.html:3867`, `3914`; `mesh.js:851`), while placeholders
carry the only format hint on several surfaces
(`index.html:2344`, `3758`). Validation is likewise local: one
path accepts an IPv4, an IPv6, or a host name
(`app.js:6295`), another demands a valid IP only
(`app.js:9679`), a third warns in baked English
(`app.js:10920`), and domain validity is a Backend check with
its own message (`app.js:8083-8084`). No `new URL` parsing,
punycode or IDNA handling, or IPv6 bracket rule for
host-and-port appears in the checked files, so a URL, a
domain, and a host-and-port are three more local dialects.

Copy and survival are local too. Only some addresses get a
copy control — the foreign and Iran IP detail rows do
(`app.js:1835-1836`) with an English-only `Copy` name, while
the endpoint row above them does not (`app.js:1743`) — and
`data-copy` appears only 13 times in the checked files.
Address-bearing lines truncate locally: the fleet IP line and
the topology node address ellipsis with `direction: ltr`
(`enterprise.css:322`, `684`) and the tunnel IP cell likewise
(`enterprise.css:1239`), with no named path to the full
locator. `forced-colors` appears nowhere in the panel files,
so an address whose role rests on tint or badge colour has no
system-colour survival story.

## 3. The address contract

- **An address must earn its locator.** An address is
  presented only when it locates a real, Backend-published
  server, peer, listener, or endpoint and a manager verdict
  records why that variant, rather than a server name or a
  state word, carries the meaning. An address never creates
  reachability, ownership, resolution, or freshness Backend
  did not publish, never substitutes for a heading, caption,
  or empty state, and operational status is never carried by
  an address alone. Inventing an address dialect per section
  is forbidden; a placeholder example is never presented as a
  real locator.
- **One family, named variants, declared semantics.** An
  address is exactly one of: public (dialled from outside);
  private or inner (reachable only inside a named network);
  mesh (the overlay locator of a named peer); hostname or
  domain (a name Backend resolves or publishes); endpoint
  (host and port as one locator); listen or bind (where a
  service waits, including wildcard and loopback); or URL
  (scheme, host, port, and path as one locator). Each variant
  states whose locator it is, who dials or binds it, and its
  source — detected, resolved, or entered — in the same
  declaration and is never a second mono span in address
  clothing.
- **Identity is stated in words, never a bare locator.**
  Every address names its owner and role in FA and EN where
  the surface does not already name them ("Foreign server
  public IP", "Inner address"), the locator only reinforces
  the word, and a wildcard or loopback listen address says
  in words what it binds. An address label is never baked
  into markup in one language only, and `title` alone is
  never the locator or its identity.
- **Unknown, empty, and unassigned are three states.** An
  address Backend has not published is named unknown in
  words; an optional address left empty names the fallback
  it falls back to; an unassigned or not-yet-detected
  address names that state and its next step. None is a bare
  dash, a hidden line, or a placeholder example. Where the
  locator is loading, the surface keeps its named state text
  and never presents the previous address as current. State
  text follows the single copy system in section 7.
- **Entry follows one rule per variant.** The variant
  declares its accepted forms (IPv4, IPv6, hostname, domain,
  host-and-port, URL), its input attributes (`dir="ltr"`,
  mono, spellcheck and autocapitalize off, the declared
  input mode), and its FA and EN format hint beside the
  field, never only in the placeholder. Validation names
  the rejected form in words, preserves what the operator
  typed, and never silently rewrites, resolves, or
  normalises an entered locator; a Backend validity check
  and a client format check are named as different checks.
- **Exactness is preserved end to end.** The displayed,
  copied, and submitted locator is the exact published or
  entered value: IPv6 zone and bracket forms, port, path,
  and case survive display, copy, and re-entry, and copying
  an address copies the full locator with its declared
  variant, never a truncated display string. A URL carrying
  a credential never displays or copies the credential as
  address text.
- **Type and colour come from tokens only.** Address text is
  set from the declared token at or above the 12px floor
  (`tokens.css:57`), mono presentation comes from the token
  family once, and tabular figures align where addresses
  compare in a column. Literal sizes and per-section address
  geometry are retired; role or urgency is never carried by
  shrinking below the floor or by tint alone.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the locator stays together as one token
  isolated in `<bdi>` under Q4 with `dir="ltr"` where it is
  entered, Latin identifiers stay isolated, and no mirroring
  reverses host and port, scheme and path, or the parts of
  an IPv6 address. Fixed agent order under D4 is never
  re-sorted by an address.
- **Addresses keep their identity and actions.** Each
  locator names its subject in words, state and reachability
  are stated beside it and never by colour alone, and any
  action inside or beside an address — copy, open, edit — is
  a real control keeping the 32px fine-pointer and 44px
  touch floors, with a named FA/EN accessible name. No
  address action or exact locator is reachable only by
  hover, and a copied address announces what was copied.
- **Size and survival are declared.** An address wraps or
  breaks only at declared points without clipping host,
  port, path, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating address is a named variant with a
  keyboard-reachable path to the full locator, never a
  `title` alone. In forced-colors, address identity survives
  in system colours and words; under reduced-motion, address
  updates still without moving content or implying a change
  that did not happen.

## 4. Proposal gate

Every address change is one record naming: the change class
(add, re-variant, re-label, re-word, restyle, remove); why a
server name, a state word, or direct labelling cannot carry
the meaning as well; the reachability, resolution, source,
and threshold semantics as published by Backend, including
whose locator each address is and who dials or binds it; the
variant and its accepted forms, entry attributes, and
validation rule; the surfaces and sections affected; the
address and call-site denominator counted on merged `dev`
before the change, script-injected markup included; address
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not queued. Repurposing
an address to fake data, hide required locators, or carry
state is forbidden. No data, locator, or reachability is
invented here; an unproven address stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Address proof, every change

Proof is per surface, never per address in isolation, in FA
and EN, light and dark.

- Every address actually takes effect with its declared
  variant and semantics: the declared identity, source, and
  accepted forms are present at that call site, verified in
  the rendered layout, not assumed from the field name.
- The locator is announced with its subject and role; every
  unknown, empty, and unassigned state is named, never a
  stale locator, a bare dash, or a placeholder example.
- Entry accepts exactly the declared forms, rejects the rest
  in words without losing typed input, and the submitted,
  displayed, and copied values are byte-identical.
- Visual, DOM, tab, and assistive order agree in both
  directions; host, port, scheme, and path stay together,
  and no locator part is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no host, port, path,
  or action is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  locator; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; address-bearing
  controls are reachable by keyboard with effect announced,
  and an address update never strands focus or removes its
  locator.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, address
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never address acceptance, and code reading alone
never passes a label or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, identity, and entry rule before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared address
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, label, and parity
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
  of 62 keys are wired today. Address state and empty text
  follow the same rule; no address or label word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Addresses inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No address change waives either gate; a
  destructive address-adjacent action still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no address labels a
  surface fresh, stale, online, or offline from an invented
  locator, and no bulk-selection address pattern is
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
one address score. An address change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3 identity,
source, and role in words, C4 addresses,
variants, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL,
and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, identity and source,
addresses and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because locators
are rebuilt per surface as isolated, mono-only, and bare
detail values, direction handling is chosen call site by call
site, entry attributes and validation drift by surface, copy
exists on some addresses and not their neighbours, and
unknown collapses into one dash with no forced-colors layer,
while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| ADR1 | Manager verdict adopting this address process | Manager, UI/UX |
| ADR2 | One address family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ADR3 | Identity, source, and role declared for every variant, FA and EN | Frontend #1, Backend |
| ADR4 | Subject identity and locator in words, never a bare address | Frontend #1, QA |
| ADR5 | Unknown, empty, and unassigned address states named | Frontend #2, Backend |
| ADR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ADR7 | One entry and validation rule per variant, exact copy, focus survival | Frontend #1, QA |
| ADR8 | Address state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ADR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ADR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next public, private, mesh, hostname,
endpoint, listen, or URL address change so variant, identity,
entry, and exactness apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
