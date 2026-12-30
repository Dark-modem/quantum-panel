# Catalog process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (catalog presentation,
naming, catalog variants, publisher/source/population/
count/version/freshness/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every catalog shown to an operator —
what a publisher offers for obtaining, choosing, or
installing: the signed release catalog, the core and
artifact catalogs, the per-core method catalog, and the
engines-catalog templates a tunnel form resolves over.
A catalog is a published offer and its provenance claim,
never by itself inventory of what is held, a roster's
completeness claim, membership, enrolment,
participation, permission (consent), availability,
eligibility, qualification, or proof that an entry is
present, installable, compatible, serving, or healthy;
an entry in a catalog is never proof it can be
obtained, and an entry missing from a catalog is never
proof it does not exist. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts. Bot
tokens, webhook secrets, signatures, and other
credentials are never catalog text and never appear in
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
| Catalog presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared catalog treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Catalog identity, publisher, source, population, inclusion rule, count, version, completeness, freshness, expiry, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes who published a catalog, which entries it
offers and why, how many there are, at which versions,
whether the offer is complete or partial, and how fresh
it is; DevOps owns release, credential, and
server-token matters; UI/UX states how that catalog is
named and reached. Neither may invent the other's half:
a catalog surface never states a publisher, population,
count, version, or completeness Backend did not publish,
and no offered, missing, or pending state is derived
from a browser timer, a rendered row count, a merged
union, or a guess about what the operator probably
intended.

## 2. Catalog on merged `dev` today

No catalog component ships, and the published offer is
rebuilt per surface under competing grammars. Across
the nine panel files checked, `catalog` appears 79
times and `catalogue` once, while `inventory` appears
23 times, `feed` 146, `manifest` 31, `signed` 47,
`method` 399, `artifact` 84, `available` 126,
`installed` 164, `pending` 50, and `roster` zero, and
`forced-colors` is zero; whether a word means a signed
release offer, an engine the repo publishes, a method
table a feed has not landed yet, a template schema a
form resolves over, or an artifact the panel already
stores is carried by adjacency and local labels, and no
surface names publisher, source, population, total,
offered count, version basis, completeness, and
freshness beside the offer itself. Catalog is distinct
from inventory and roster: inventory states what is
actually held, a roster claims a list is complete, and
a catalog offers what could be obtained, from whom,
under which channel or feed, and what has not landed,
expired, or cannot be read.

The signed release catalog is the fullest grammar and
still local: a legacy release response is honestly not
a catalog and never authorizes an explicit POST
(`app.js:4791`), a panel honestly publishes a catalog
only when its administrator provisioned one and without
one the UI stays what it was (`app.js:4796-4798`), the
update tab honestly is the signed channel view only on
a server that publishes a catalog and the GitHub view
elsewhere (`app.js:5003`), and the signed-catalog mode
is honestly offered only where a catalog exists, with
the exact-version legacy named as legacy
(`app.js:13841`, `14061-14082`). But detection collapses
every failure into unavailable (`app.js:4800-4803`), so
no catalog provisioned, a catalog that failed to answer,
and a catalog the operator may not read are one silent
fallback, and no surface beside a channel names the
publisher, the catalog's population, when it was read,
or when the selection expires; offered, unprovisioned,
and unreadable are one view apart.

The core catalog is the second grammar, offer unioned
with stock: the engines page honestly lists every
engine type once as the union of the artifact catalog,
what agents report in hello, and each agent page's full
enumeration (`app.js:12725-12729`), honestly keeps a
hello version from marking a core outdated
(`app.js:12784-12785`), merges feed-only cores as
catalog-only groups with no install without an artifact
(`app.js:12843-12846`), and honestly separates loading,
a failed read, an empty catalog, and a search miss
(`app.js:13016-13022`). But the union is assembled in
the browser from three sources with three freshnesses,
the card's latest version can come from an artifact, an
installed report, or the feed without naming which, a
catalog-pending mark explains itself only in `title`
(`app.js:12916`, `12930`), and no surface names which
entries the catalog itself offers versus which the
panel merely knows; offered, held, reported, and
pending are one grid apart.

The method catalog is the third grammar, offer as a
table that may not have landed: the per-core catalog
honestly reads from the already loaded feed with no
extra fetch (`app.js:13125-13128`), names no catalog
yet with its reason and never a fake zero
(`app.js:13367-13379`), derives its layer chips from
the live catalog rather than a fixed list
(`app.js:13383-13386`), keeps every method's original
catalog index through filtering (`app.js:13227`), and
re-reads a pending answer instead of declaring the
catalog empty (`app.js:13752-13755`). But absent fields
render a bare dash (`app.js:13127-13128`), an unknown
total-method count and latest repo version collapse to
the same dash (`app.js:13312-13314`), a core
that publishes no catalog, a catalog still pending, and
a feed that failed are separated only where each
surface remembered to say so, and no surface names the
catalog's publisher, population, or read time beside
the table; complete offer, pending offer, and
unreadable offer are one table apart.

The engines-catalog templates and three-way check are
the fourth grammar, offer resolved inside forms: tunnel
forms honestly resolve method fields over the cores
feed plus engines-catalog param schemas
(`meshtabs.js:1908-1909`), honestly mark a known core
without `methods[]` catalog-pending and separate a feed
error from a pending catalog (`meshtabs.js:1969`,
`2010-2016`), and the machine check honestly passes
through upstream catalog versus cores manifest versus
agent driver counts with named mismatches
(`app.js:14312`, `14338`). But the resolved union names
its source only in code (`meshtabs.js:1079-1089`), a
missing count or source collapses to a bare dash, and
no surface beside a form field names which catalog
offered the choice, whether the offer is complete, or
when it was read; catalog-offered, engine-default, and
unreported are one select apart. `title=` appears 99
times.

## 3. The catalog contract

- **Catalog must earn its offer claim.** A catalog
  surface is presented only when it names a real,
  Backend-published catalog fact for a named publisher,
  source, and population and a manager verdict records
  why that variant, rather than a state word, a toast
  alone, or direct labelling, carries the meaning. It
  never creates a publisher, population, count,
  version, or completeness Backend did not publish,
  never substitutes for a heading, caption, or empty
  state, and operational status is never carried by
  catalog alone. Inventing a catalog dialect per
  section, and calling a signed release offer, a repo
  feed row, and a stored artifact the same catalog
  without a published meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Catalog is exactly one of: signed release catalog
  (named publisher, channel, target, generation,
  expiry, and verification); core catalog (named feed
  or repo source, engine population, offered versions,
  and catalog-only versus held entries); method catalog
  (named core, feed source, method population, layer
  vocabulary, and pending state); or template catalog
  (named schema source, field population, and which
  choices the catalog offered versus an engine
  default). Each variant states its publisher, source,
  population, total, offered count, version basis,
  completeness, and freshness in the same declaration
  and is never a second toast, badge, toggle, or bare
  button in catalog clothing.
- **Offered, pending, and unreadable are three facts.**
  Offered is the published entry that can be chosen,
  pending is the published not-yet-landed state with
  its reason named, and unreadable is the published
  failure to read the catalog, each named in words and
  never collapsed into one empty state, dash, chip, or
  absence; unprovisioned, expired, superseded,
  offered-but-not-held, and held-but-not-offered are
  further distinct facts. A ghost entry is never shown
  as offered, an absent entry is never shown as
  non-existent without published evidence, one
  publisher's offer is never shown as another's, a
  partial catalog is never shown as total, and a stale
  catalog is never shown as fresh.
- **Publisher, count, version, and completeness are
  stated in words, never a bare chip.** Every catalog
  surface names its publisher, source, population,
  total, offered count, version basis, inclusion and
  exclusion rule, completeness, and freshness, in FA
  and EN where the surface does not already name them
  ("xray: offered by the cores feed at v1.2, method
  catalog pending, read just now"), and any badge or
  chip only reinforces the word. Publisher, count,
  version, completeness, expiry, and warning points are
  Backend facts and are never decided by a browser
  timer, markup constant, merged union, or hardcoded
  preference; `title` alone is never the catalog.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable publisher, total, version,
  or catalog state is named in words and never a bare
  dash, a bare `?`, a hidden hint, an empty grid, or a
  silently swallowed fetch; a failed read names the
  failure, what was attempted, that the catalog is
  unreadable rather than empty or unprovisioned, and
  the retry, a partial read names which source or core
  is missing, and a stale catalog shown before fresh
  data is never shown as fresh. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — signed release catalog
  with named channel and expiry, core catalog with
  named sources and offered-versus-held entries, method
  catalog with named population and pending state, or
  template catalog with named schema source — with its
  keyboard model stated once; the same catalog is never
  an unnamed glyph on one surface and a named pair on
  another without a verdict recording why. Choosing,
  staging, refreshing, and re-checking state what
  changes, what stays, and how the operator returns to
  the whole catalog, before the operator commits; a
  destructive or irreversible action confirms with focus
  on Cancel, never on the danger button.
- **Defaults and absence keep their meaning.** Offered,
  pending, unprovisioned, expired, superseded, held,
  reported, stored, installed, missing, unverified,
  empty, filtered-empty, unavailable, not applicable,
  and unreported are different facts, each named in
  words; none is encoded only as a missing row, a zero,
  an empty field, a chip, or a bare dash. A changed
  channel, feed, filter, or version basis is never
  applied silently: the catalog before and the catalog
  that will show, over the same population, are both
  named before applying, a limit is never silently
  defaulted, clamped, or converted, and emptying a
  field is rejected in words or named as the filtering
  or clearing it performs, never read back as a browser
  default.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published publisher,
  entries, versions, and catalog state; a converted or
  truncated value is named as transformed beside the
  published spelling and never silently replaces it, a
  catalog is never shown without its source and
  completeness, a count names the population it counts
  over and is never derived from a neighbouring count
  or a rendered row count, and a credential is never
  catalog text. Card, table, list, and copied report
  carry the same state at the same declared meaning, or
  name why they differ.
- **Type and colour come from tokens only.** Catalog
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Offered,
  pending, unprovisioned, expired, superseded, empty,
  failed, and warning states are never carried by
  accent colour, badge, dot, or glyph alone; the state
  reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical catalog values
  stay one token isolated in `<bdi>` under Q4, source
  and completeness words stay with them, and no
  mirroring reverses offered and pending, catalog and
  entry, publisher and consumer, Iran and foreign side,
  or first and last. Fixed agent order under D4 is
  never re-sorted by a catalog.
- **Catalog keeps its identity and actions.** Each
  catalog surface names its publisher and population in
  words; its total, offered count, version basis,
  completeness, freshness, state, and missing part are
  stated beside it and never by colour or glyph alone,
  and any action inside or beside it is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No catalog entry, missing part, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Catalog wraps
  with its surface without clipping publisher,
  population, total, offered count, version basis,
  completeness, freshness, state, missing part, or
  actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a
  truncating catalog surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, catalog
  identity and state survive in system colours and
  words; under reduced-motion, catalog changes still
  without moving content or implying an entry arriving
  or leaving that did not happen.

## 4. Proposal gate

Every catalog change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a toast alone, or direct labelling cannot
carry the meaning as well; the catalog identity,
publisher, source, population, inclusion rule, count,
version, completeness, freshness, expiry, and
persistence semantics as published by Backend,
including what happens on failure, an entry leaving
mid-read, revocation racing the catalog, and rollback
and when the catalog takes effect; the variant and its
control pattern and offered/pending/unreadable rule;
the surfaces and sections affected; the catalog and
call-site denominator counted on merged `dev` before
the change, script-injected markup included; catalog
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single
denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any
field is returned, not measured. Repurposing a catalog
to fake an offer, hide a pending entry, widen a
population silently, or carry state is forbidden. No
data, threshold, or population is invented here; an
unproven catalog stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit;
a pending pull request never moves a tally.

## 5. Catalog proof, every change

Proof is per surface, never per catalog in isolation,
in FA and EN, light and dark.

- Every catalog surface actually takes effect with its
  declared variant and semantics: the declared
  publisher, population, total, offered count, version
  basis, completeness, freshness, state, and missing
  part are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- Catalog is announced with its publisher; offered,
  pending, and unreadable read in words, a failed read
  states the catalog is unreadable rather than empty or
  unprovisioned, a partial read names which source or
  core is missing, and empty, loading, and failed
  states are named, never a stale catalog, a bare dash,
  a bare `?`, a hidden hint, or a silently swallowed
  read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no offered/pending, catalog/entry,
  publisher/consumer, or Iran/foreign side pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no publisher,
  population, total, offered count, version basis,
  completeness, freshness, state, missing part, or
  action control is hidden, clipped, or pushed into
  page horizontal scroll, and actions keep the 32/44
  floors.
- Publisher identity and state read from words beside
  the catalog; removing colour and badge styling loses
  no information.
- Focus survives update and re-render; catalog controls
  are reachable by keyboard with effect announced, a
  destructive action confirms with focus on Cancel, and
  a catalog change never strands focus or removes its
  value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, catalog transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never catalog acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared catalog
   treatment and the pilot surface in one pull request
   per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics,
   effect, and parity change together, never the surface
   now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected
   tallies are re-measured on the same denominators;
   screenshots are re-taken, never carried over from the
   old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key,
  or new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Catalog state and empty text follow
  the same rule; no catalog or publisher word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail drawer connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Catalog inside
  that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:259`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No catalog change waives either gate;
  a destructive action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no catalog
  labels a surface offered, pending, or fresh from an
  invented comparison, and no bulk-selection catalog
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
into one catalog score. A catalog change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 publisher, catalog, and identity in words, C4
catalog count, version, completeness, freshness, and
named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics,
publisher and identity, catalog
count/version/completeness/freshness and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries a signed catalog
whose detection collapses failure into unavailable, a
core catalog unioned in the browser from three sources
with an unnamed version basis, a method catalog
collapsing absent fields to a bare dash, and template
choices whose offering catalog is named only in code,
with unknown, loading, and failed collapsed into dashes
and swallowed reads and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CAT1 | Manager verdict adopting this catalog process | Manager, UI/UX |
| CAT2 | One catalog family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CAT3 | Publisher, source, population, inclusion rule, count, version, completeness, freshness, expiry, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| CAT4 | Catalog identity, publisher, total, offered count, version basis, completeness, state, and missing part in words, never a bare chip, dash, or `?` | Frontend #1, QA |
| CAT5 | Unknown, loading, and failed catalog states named, unreadable-not-empty-or-unprovisioned and partial source stated | Frontend #2, Backend |
| CAT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CAT7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| CAT8 | Catalog state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CAT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CAT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next signed release
catalog, core catalog, method catalog, or template
catalog change so variant, publisher, population,
count, version, completeness, and missing part apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
