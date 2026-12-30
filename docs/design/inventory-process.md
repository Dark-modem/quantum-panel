# Inventory process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (inventory presentation,
naming, inventory variants, source/population/count/
identity/version/freshness/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every inventory shown to an operator —
what the panel holds, what its agents report holding,
what a feed or repo offers, and what is missing,
unverified, stale, or unreadable: the core catalog and
per-agent installed engines, the artifact store, the
method catalog, the tunnel inventory a topology is bound
to, and the enrolled fleet counted on the dashboard.
Inventory is the held stock and its source claim, never
by itself a catalog of what could exist upstream, a
roster's completeness claim, membership, enrolment,
participation, permission (consent), availability,
eligibility, or proof that an item is present, serving,
healthy, or installable; an item in inventory is never
proof it still exists, and an item missing from
inventory is never proof it does not. It changes no
surface, implements nothing, waives no gate, and claims
no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts. Bot
tokens, webhook secrets, signatures, and other
credentials are never inventory text and never appear in
logs, toasts, or copied reports governed here.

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
| Inventory presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared inventory treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Inventory identity, source, population, inclusion rule, count, version, completeness, freshness, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which source an inventory came from, which
items it holds and why, how many there are, at which
versions, whether the stock is complete or partial, and
how fresh it is; DevOps owns release, credential, and
server-token matters; UI/UX states how that inventory is
named and reached. Neither may invent the other's half:
an inventory surface never states a source, population,
count, version, or completeness Backend did not publish,
and no held, missing, or available state is derived from
a browser timer, a rendered row count, a merged union, or
a guess about what the operator probably intended.

## 2. Inventory on merged `dev` today

No inventory component ships, and held stock is rebuilt
per surface under competing grammars. Across the ten
panel files checked, `inventory` appears 23 times and
`catalog` 79, while `artifact` appears 84 times,
`installed` 164, `available` 126, `stock` zero,
`roster` zero, `member` 169, `count` 466, `total` 124,
and `empty` 292, and `forced-colors` is zero; whether a
word means an engine the repo publishes, an artifact the
panel stores, an engine an agent reports installed, a
method a feed has not landed yet, or a tunnel id a
topology is bound to is carried by adjacency and local
labels, and no surface names source, population, total,
held count, version basis, completeness, and freshness
beside the stock itself. Inventory is distinct from
catalog and roster: a catalog offers what could be
obtained, a roster claims a list is complete, and
inventory states what is actually held, by whom, from
which source, and what is missing or unverified.

The core catalog is the fullest grammar and still local:
the engines page honestly lists every engine type once
as the union of the artifact catalog, what agents report
in hello, and each agent page's full enumeration
(`app.js:12725-12729`), honestly keeps an agent whose
page could not be read unknown rather than not installed
(`app.js:12735-12737`, `12790-12791`), honestly refuses
to let a hello version mark a core outdated
(`app.js:12784-12785`), merges feed-only cores as
catalog-only groups with no install without an artifact
(`app.js:12841-12846`), and honestly separates loading,
a failed read, an empty catalog, and a search miss
(`app.js:13016-13022`), keeping an older list with its
error named when a refresh fails (`app.js:13023-13025`).
But the union is assembled in the browser from three
sources with three freshnesses, the card's latest version
can come from an artifact, an installed report, or the
feed without naming which, a newer-in-repo chip explains
itself only in `title` (`app.js:12956-12957`), and no
surface names the inventory's population, when each
source was read, or which agents are inside the installed
denominator; held, offered, reported, and unreadable are
one grid apart.

The artifact store is the second grammar, stock as stored
rows: rows honestly name engine, version, OS and arch,
size, source — from repo or manual upload — and upload
date, with named Replace and Delete actions
(`app.js:13662-13684`), the feed line honestly names
checking and unreachable states (`app.js:13693-13700`),
and a signed-catalog pane is offered only where a catalog
exists (`app.js:14061-14082`), so provenance is at least
sayable. But equal, older, and unknown repo comparisons
all render the same bare dash (`app.js:13640-13645`,
`13666-13667`), missing size and date collapse to a bare
dash (`app.js:13647-13660`), and no surface names how
many artifacts the store holds, for which engines and
arches stock is missing, or whether a stored row is
still installable on any agent; stored, superseded, and
unusable stock are one table apart.

The tunnel inventory is the third grammar, held stock
bound by id: a topology honestly names linked tunnel
inventory as incomplete when bound ids are not held
(`topology.js:249-257`), honestly separates a failed
managed read from a missing inventory
(`topology.js:258-262`), keeps its list and names the
failure when a read fails rather than showing an empty
inventory (`topology.js:1269-1275`), and honestly calls
an id the inventory does not hold unverified, inventing
no state for it (`topology.js:1505-1506`). But the
displayed tunnel set merges inventory rows with tunnels
agents report running, deduped in the browser
(`topology.js:919-928`), the attach picker reads the raw
inventory while display reads the merged set without
naming the difference beside either, and the unverified
row still renders a bare dash engine; held, reported,
bound-but-missing, and unverified are one table apart.

The method catalog and fleet count are the fourth
grammar, inventory reduced to pending and number: the
method catalog honestly names no-catalog-yet with its
reason and never a fake zero (`app.js:13367-13379`), and
the dashboard honestly counts online over total agents
with versions and revoked agents named in words and the
empty fleet named (`app.js:3125-3130`). But a failed
fleet read collapses to a bare dash (`app.js:3131`), no
surface names the population either count covers, when
the stock was read, or whether revoked and
never-connected agents are inside the total, and a
catalog that has not landed, a feed that failed, and a
core that publishes no catalog are separated only where
each surface remembered to say so; complete stock,
partial stock, and unreadable stock are one number
apart. `title=` appears 99 times.

## 3. The inventory contract

- **Inventory must earn its held claim.** An inventory
  surface is presented only when it names a real,
  Backend-published inventory fact for a named source
  and population and a manager verdict records why that
  variant, rather than a state word, a toast alone, or
  direct labelling, carries the meaning. It never
  creates a source, population, count, version, or
  completeness Backend did not publish, never
  substitutes for a heading, caption, or empty state,
  and operational status is never carried by inventory
  alone. Inventing an inventory dialect per section, and
  calling a repo offer, a stored artifact, and an
  agent-reported installation the same inventory without
  a published meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Inventory is exactly one of: core inventory (named
  engine, artifact, installed, and feed sources with
  their read times and the installed denominator);
  artifact inventory (named store, engine, version, OS,
  arch, source, and installability); tunnel inventory
  (named topology or panel stock, bound ids, held rows,
  and missing or unverified ids); or catalog-pending
  inventory (named core or fleet, what has not landed or
  not been read, and why). Each variant states its
  source, population, total, held count, version basis,
  completeness, and freshness in the same declaration
  and is never a second toast, badge, toggle, or bare
  button in inventory clothing.
- **Held, missing, and unreadable are three facts.**
  Held is the published item in stock, missing is the
  published absence with its reason named, and
  unreadable is the published failure to read the stock,
  each named in words and never collapsed into one empty
  state, dash, chip, or absence; offered-but-not-held,
  held-but-unverified, superseded, and
  catalog-pending are further distinct facts. A ghost
  item is never shown as held stock, an absent item is
  never shown as non-existent without published
  evidence, one source's stock is never shown as
  another's, a partial inventory is never shown as
  total, and a stale inventory is never shown as fresh.
- **Source, count, version, and completeness are stated
  in words, never a bare chip.** Every inventory surface
  names its source, population, total, held count,
  version basis, inclusion and exclusion rule,
  completeness, and freshness, in FA and EN where the
  surface does not already name them ("xray: artifact
  v1.2 held, installed on 3 of 5 agents, 1 agent
  unreadable, read just now"), and any badge or chip
  only reinforces the word. Source, count, version,
  completeness, and warning points are Backend facts and
  are never decided by a browser timer, markup constant,
  merged union, or hardcoded preference; `title` alone
  is never the inventory.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable source, total, version, or
  inventory state is named in words and never a bare
  dash, a bare `?`, a hidden hint, an empty grid, or a
  silently swallowed fetch; a failed read names the
  failure, what was attempted, that the inventory is
  unreadable rather than empty, and the retry, a partial
  read names which source or agent is missing, and a
  stale inventory shown before fresh data is never shown
  as fresh. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — core inventory with
  named sources and denominator, artifact inventory with
  named provenance and installability, tunnel inventory
  with named bound and held sets, or catalog-pending
  inventory with a named reason and retry — with its
  keyboard model stated once; the same inventory is
  never an unnamed glyph on one surface and a named pair
  on another without a verdict recording why. Adding,
  replacing, deleting, and refreshing state what changes,
  what stays, and how the operator returns to the whole
  inventory, before the operator commits; a destructive
  or irreversible deletion confirms with focus on Cancel,
  never on the danger button.
- **Defaults and absence keep their meaning.** Held,
  offered, reported, stored, installed, missing,
  unverified, superseded, catalog-pending, empty,
  filtered-empty, revoked, never-enrolled, unavailable,
  not applicable, and unreported are different facts,
  each named in words; none is encoded only as a missing
  row, a zero, an empty field, a chip, or a bare dash. A
  changed source, filter, or version basis is never
  applied silently: the inventory before and the
  inventory that will show, over the same population,
  are both named before applying, a limit is never
  silently defaulted, clamped, or converted, and emptying
  a field is rejected in words or named as the filtering
  or clearing it performs, never read back as a browser
  default.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published source, items, versions,
  and inventory state; a converted or truncated value is
  named as transformed beside the published spelling and
  never silently replaces it, an inventory is never
  shown without its source and completeness, a count
  names the population it counts over and is never
  derived from a neighbouring count or a rendered row
  count, and a credential is never inventory text. Card,
  table, list, and copied report carry the same state at
  the same declared meaning, or name why they differ.
- **Type and colour come from tokens only.** Inventory
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Held, missing,
  unverified, superseded, pending, empty, failed, and
  warning states are never carried by accent colour,
  badge, dot, or glyph alone; the state reads in words
  and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical inventory values stay
  one token isolated in `<bdi>` under Q4, source and
  completeness words stay with them, and no mirroring
  reverses held and missing, stored and offered,
  inventory and item, Iran and foreign side, or first
  and last. Fixed agent order under D4 is never
  re-sorted by an inventory.
- **Inventory keeps its identity and actions.** Each
  inventory surface names its source and population in
  words; its total, held count, version basis,
  completeness, freshness, state, and missing part are
  stated beside it and never by colour or glyph alone,
  and any action inside or beside it is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No inventory item, missing part, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Inventory wraps
  with its surface without clipping source, population,
  total, held count, version basis, completeness,
  freshness, state, missing part, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating inventory
  surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row
  alone. In forced-colors, inventory identity and state
  survive in system colours and words; under
  reduced-motion, inventory changes still without moving
  content or implying an item arriving or leaving that
  did not happen.

## 4. Proposal gate

Every inventory change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a toast alone, or direct labelling cannot
carry the meaning as well; the inventory identity,
source, population, inclusion rule, count, version,
completeness, freshness, and persistence semantics as
published by Backend, including what happens on failure,
an item leaving mid-read, revocation racing the
inventory, and rollback and when the inventory takes
effect; the variant and its control pattern and
held/missing/unreadable rule; the surfaces and sections
affected; the inventory and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; inventory wording in FA and EN;
truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
measured. Repurposing an inventory to fake held stock,
hide a missing item, widen a population silently, or
carry state is forbidden. No data, threshold, or
population is invented here; an unproven inventory stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Inventory proof, every change

Proof is per surface, never per inventory in isolation,
in FA and EN, light and dark.

- Every inventory surface actually takes effect with its
  declared variant and semantics: the declared source,
  population, total, held count, version basis,
  completeness, freshness, state, and missing part are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- Inventory is announced with its source; held, missing,
  and unreadable read in words, a failed read states the
  inventory is unreadable rather than empty, a partial
  read names which source or agent is missing, and empty,
  loading, and failed states are named, never a stale
  inventory, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no held/missing, stored/offered, inventory/item, or
  Iran/foreign side pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no source,
  population, total, held count, version basis,
  completeness, freshness, state, missing part, or action
  control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Source identity and state read from words beside the
  inventory; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; inventory controls
  are reachable by keyboard with effect announced, a
  destructive deletion confirms with focus on Cancel, and
  an inventory change never strands focus or removes its
  value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, inventory transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never inventory acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   inventory treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after proof
  of no consumption, with tests. Frontend #1 and Frontend
  #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired
  today. Inventory state and empty text follow the same
  rule; no inventory or source word is baked into markup
  in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail drawer connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Inventory inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:259`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No inventory change waives either gate; a
  destructive deletion still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no inventory
  labels a surface held, missing, or fresh from an
  invented comparison, and no bulk-selection inventory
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

Unlike denominators are never added, averaged, or turned
into one inventory score. An inventory change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 source, inventory, and identity in words, C4
inventory count, version, completeness, freshness, and
named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics, source
and identity, inventory count/version/completeness/
freshness and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries a core inventory unioned in the browser
from three sources with an unnamed version basis, an
artifact store collapsing equal/older/unknown to a bare
dash, a tunnel inventory merged with agent-reported rows
for display while the picker reads raw stock, and a
fleet count collapsing to a bare dash on failure, with
unknown, loading, and failed collapsed into dashes and
swallowed reads and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| IVT1 | Manager verdict adopting this inventory process | Manager, UI/UX |
| IVT2 | One inventory family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| IVT3 | Source, population, inclusion rule, count, version, completeness, freshness, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| IVT4 | Inventory identity, source, total, held count, version basis, completeness, state, and missing part in words, never a bare chip, dash, or `?` | Frontend #1, QA |
| IVT5 | Unknown, loading, and failed inventory states named, unreadable-not-empty and partial source stated | Frontend #2, Backend |
| IVT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| IVT7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| IVT8 | Inventory state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| IVT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| IVT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next core inventory,
artifact inventory, tunnel inventory, or catalog-pending
inventory change so variant, source, population, count,
version, completeness, and missing part apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after
a recount.
