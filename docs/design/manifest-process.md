# Manifest process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (manifest presentation,
naming, manifest variants, issuer/source/subject/entry-population/
count/version/freshness/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every manifest shown to an operator —
the declared contents of a subject: the checksum
manifest verified before a panel update, each core's
MANIFEST.json as the feed serves it, the method
declarations inside it, and the cores-manifest side of
the completeness and three-way checks. A manifest is
a declaration and its provenance claim, never by
itself a manifest declaration, inventory of what is held, a
roster's completeness claim, membership, enrolment,
participation, permission (consent), availability,
eligibility, qualification, certification, or proof
that a declared entry is present, installable,
compatible, serving, or healthy; an entry declared
in a manifest is never proof it exists on the
subject, and an entry missing from a manifest is
never proof it does not exist. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts. Bot
tokens, webhook secrets, signatures, and other
credentials are never manifest text and never appear in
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
| Manifest presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared manifest treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Manifest identity, issuer, source, population, inclusion rule, count, version, completeness, freshness, expiry, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes who published a manifest, which entries it
declarations and why, how many there are, at which versions,
whether the declaration is complete or partial, and how fresh
it is; DevOps owns release, credential, and
server-token matters; UI/UX states how that manifest is
named and reached. Neither may invent the other's half:
a manifest surface never states an issuer, population,
count, version, or completeness Backend did not publish,
and no declared, missing, or pending state is derived
from a browser timer, a rendered row count, a merged
union, or a guess about what the operator probably
intended.

## 2. Manifest on merged `dev` today

No manifest component ships, and the declared contents
are rebuilt per surface under competing grammars.
Across the eleven panel files checked, `manifest`
appears 31 times, while `catalog` appears 79, `feed`
146, `signed` 49, `checksum` 4, `sha256` 7,
`signature` 15, `verified` 37, `unverified` 21,
`schema` 31, `artifact` 100, and `inventory` 23, and
`forced-colors` is zero; whether a word means the
checksum list verified before install, a core's
MANIFEST.json read in the background, the methods it
declares, or one side of a completeness comparison is
carried by adjacency and local labels, and no surface
names issuer, source, subject, entry population,
declared count, version or digest basis, completeness,
and freshness beside the declaration itself. Manifest
is distinct from catalog and inventory: a catalog
offers what could be obtained, inventory states what
is actually held, and a manifest declares what its
issuer says a subject contains, at which version,
under which digest or signature, and what has not
landed, expired, or cannot be read.

The checksum manifest is the fullest grammar and still
local: the update review honestly names installed and
target version and channel, classification, and states
in words that the checksum manifest and signature are
verified before install and a failed check refuses the
update (`app.js:5297`), with configuration kept,
rollback, downtime, and agents named beside it. But no
surface names the manifest's issuer, its entries, the
digest each entry must match, when it was issued or
read, or which entry failed when verification refuses;
the channel review names a SHA-256 value
(`app.js:5267`) without naming it as the manifest's
digest basis, so declared, verified, mismatched, and
unreadable are one review sentence apart.

The core manifest is the second grammar, declaration
served through a feed: the panel honestly reads each
core's MANIFEST.json in the background and re-reads a
pending answer a bounded number of times instead of
declaring it empty (`app.js:13750-13777`), honestly
names no method catalog yet with its reason and never
a fake zero while the manifest cache heals
(`app.js:13367-13379`), and honestly prints the
manifest's license and upstream NOTICE lines verbatim
(`app.js:13317`). But the method count it declares
explains itself only in `title` (`app.js:12915`,
`12927`), a restart-emptied cache, an expired cache,
and a core that publishes no manifest are separated
only where each surface remembered to say so, and no
surface names the manifest's issuer, version, read
time, or completeness beside the count; declared,
pending, and unpublished are one chip apart.

The method declaration is the third grammar, entries
without their manifest: layer chips honestly derive
from the live manifest values, compound layers riding
verbatim, with no dead-end filter chip
(`app.js:13383-13386`), per-method details honestly
ride the backend manifest fields (`app.js:13498`), and
an overhead number honestly states the upstream
manifest defines no unit for it yet (`app.js:13417`,
`13545`). But absent fields render a bare dash, the
entry's declaring manifest, its version, and whether
the declaration is complete are named only in code
comments, and a declared method, a method the driver
supports, and a method merely found upstream are one
table apart.

The completeness and three-way checks are the fourth
grammar, manifest as one side of a comparison: the
checker honestly names per source project the methods
found upstream versus added to the cores manifests,
with the missing list, null counts never masquerading
as zero, and a not-live-yet state (`app.js:14259`,
`14276-14300`), and the three-way block honestly
passes through upstream catalog versus cores manifest
versus agent driver counts with named mismatches and
fields never invented (`app.js:14312`, `14338-14341`).
But a missing count, an unknown match, and an absent
source collapse to a bare dash (`app.js:14320-14335`),
the source string explains itself in `title`, and no
surface names which manifest version was compared,
when, or whether the comparison population is
complete; matched, mismatched, and uncompared are one
strip apart. `title=` appears 114 times.

## 3. The manifest contract

- **Manifest must earn its declaration claim.** A manifest
  surface is presented only when it names a real,
  Backend-published manifest fact for a named issuer,
  source, and population and a manager verdict records
  why that variant, rather than a state word, a toast
  alone, or direct labelling, carries the meaning. It
  never creates an issuer, population, count,
  version, or completeness Backend did not publish,
  never substitutes for a heading, caption, or empty
  state, and operational status is never carried by
  manifest alone. Inventing a manifest dialect per
  section, and calling a checksum list, a core
  MANIFEST.json, and a comparison count the same manifest
  without a published meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Manifest is exactly one of: checksum manifest (named
  issuer, subject build, entries, digest basis,
  signature, and refusal rule); core manifest (named
  core, feed source, declared methods, license and
  upstream notice, and pending state); method
  declaration (named declaring manifest, entry fields,
  layer vocabulary, and undefined-unit state); or
  comparison manifest (named source project or core,
  compared-against source, missing list, and match
  verdict). Each variant states its issuer, source,
  subject, entry population, total, declared count,
  version or digest basis, completeness, and freshness
  in the same declaration and is never a second toast,
  badge, toggle, or bare button in manifest clothing.
- **Declared, pending, and unreadable are three facts.**
  Declared is the published entry the issuer states,
  pending is the published not-yet-landed state with
  its reason named, and unreadable is the published
  failure to read the manifest, each named in words and
  never collapsed into one empty state, dash, chip, or
  absence; unprovisioned, expired, superseded,
  declared-but-not-held, and held-but-not-declared are
  further distinct facts. A ghost entry is never shown
  as declared, an absent entry is never shown as
  non-existent without published evidence, one
  issuer's declaration is never shown as another's, a
  partial manifest is never shown as total, and a stale
  manifest is never shown as fresh.
- **Issuer, count, version, and completeness are
  stated in words, never a bare chip.** Every manifest
  surface names its issuer, source, population,
  total, declared count, version basis, inclusion and
  exclusion rule, completeness, and freshness, in FA
  and EN where the surface does not already name them
  ("xray: core manifest issued upstream, 42 methods
  declared, read just now"), and any badge or
  chip only reinforces the word. Issuer, count,
  version, completeness, expiry, and warning points are
  Backend facts and are never decided by a browser
  timer, markup constant, merged union, or hardcoded
  preference; `title` alone is never the manifest.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable issuer, total, version,
  or manifest state is named in words and never a bare
  dash, a bare `?`, a hidden hint, an empty grid, or a
  silently swallowed fetch; a failed read names the
  failure, what was attempted, that the manifest is
  unreadable rather than empty or unprovisioned, and
  the retry, a partial read names which source or core
  is missing, and a stale manifest shown before fresh
  data is never shown as fresh. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — checksum manifest with
  named digest basis and refusal rule, core manifest
  with named source and pending state, method
  declaration with named declaring manifest, or
  comparison manifest with named missing list — with its
  keyboard model stated once; the same manifest is never
  an unnamed glyph on one surface and a named pair on
  another without a verdict recording why. Choosing,
  staging, refreshing, and re-checking state what
  changes, what stays, and how the operator returns to
  the whole manifest, before the operator commits; a
  destructive or irreversible action confirms with focus
  on Cancel, never on the danger button.
- **Defaults and absence keep their meaning.** Declared,
  pending, unprovisioned, expired, superseded, held,
  reported, stored, installed, missing, unverified,
  empty, filtered-empty, unavailable, not applicable,
  and unreported are different facts, each named in
  words; none is encoded only as a missing row, a zero,
  an empty field, a chip, or a bare dash. A changed
  channel, feed, filter, or version basis is never
  applied silently: the manifest before and the manifest
  that will show, over the same population, are both
  named before applying, a limit is never silently
  defaulted, clamped, or converted, and emptying a
  field is rejected in words or named as the filtering
  or clearing it performs, never read back as a browser
  default.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published issuer,
  entries, versions, and manifest state; a converted or
  truncated value is named as transformed beside the
  published spelling and never silently replaces it, a
  manifest is never shown without its source and
  completeness, a count names the population it counts
  over and is never derived from a neighbouring count
  or a rendered row count, and a credential is never
  manifest text. Card, table, list, and copied report
  carry the same state at the same declared meaning, or
  name why they differ.
- **Type and colour come from tokens only.** Manifest
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Declared,
  pending, unprovisioned, expired, superseded, empty,
  failed, and warning states are never carried by
  accent colour, badge, dot, or glyph alone; the state
  reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical manifest values
  stay one token isolated in `<bdi>` under Q4, source
  and completeness words stay with them, and no
  mirroring reverses declared and pending, manifest and
  entry, issuer and consumer, Iran and foreign side,
  or first and last. Fixed agent order under D4 is
  never re-sorted by a manifest.
- **Manifest keeps its identity and actions.** Each
  manifest surface names its issuer and population in
  words; its total, declared count, version basis,
  completeness, freshness, state, and missing part are
  stated beside it and never by colour or glyph alone,
  and any action inside or beside it is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No manifest entry, missing part, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Manifest wraps
  with its surface without clipping issuer,
  population, total, declared count, version basis,
  completeness, freshness, state, missing part, or
  actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a
  truncating manifest surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, manifest
  identity and state survive in system colours and
  words; under reduced-motion, manifest changes still
  without moving content or implying an entry arriving
  or leaving that did not happen.

## 4. Proposal gate

Every manifest change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a toast alone, or direct labelling cannot
carry the meaning as well; the manifest identity,
issuer, source, population, inclusion rule, count,
version, completeness, freshness, expiry, and
persistence semantics as published by Backend,
including what happens on failure, an entry leaving
mid-read, revocation racing the manifest, and rollback
and when the manifest takes effect; the variant and its
control pattern and declared/pending/unreadable rule;
the surfaces and sections affected; the manifest and
call-site denominator counted on merged `dev` before
the change, script-injected markup included; manifest
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single
denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any
field is returned, not measured. Repurposing a manifest
to fake an declaration, hide a pending entry, widen a
population silently, or carry state is forbidden. No
data, threshold, or population is invented here; an
unproven manifest stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit;
a pending pull request never moves a tally.

## 5. Manifest proof, every change

Proof is per surface, never per manifest in isolation,
in FA and EN, light and dark.

- Every manifest surface actually takes effect with its
  declared variant and semantics: the declared
  issuer, population, total, declared count, version
  basis, completeness, freshness, state, and missing
  part are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- Manifest is announced with its issuer; declared,
  pending, and unreadable read in words, a failed read
  states the manifest is unreadable rather than empty or
  unprovisioned, a partial read names which source or
  core is missing, and empty, loading, and failed
  states are named, never a stale manifest, a bare dash,
  a bare `?`, a hidden hint, or a silently swallowed
  read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no declared/pending, manifest/entry,
  issuer/consumer, or Iran/foreign side pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no issuer,
  population, total, declared count, version basis,
  completeness, freshness, state, missing part, or
  action control is hidden, clipped, or pushed into
  page horizontal scroll, and actions keep the 32/44
  floors.
- Issuer identity and state read from words beside
  the manifest; removing colour and badge styling loses
  no information.
- Focus survives update and re-render; manifest controls
  are reachable by keyboard with effect announced, a
  destructive action confirms with focus on Cancel, and
  a manifest change never strands focus or removes its
  value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, manifest transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never manifest acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared manifest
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
  are wired today. Manifest state and empty text follow
  the same rule; no manifest or issuer word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail drawer connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Manifest inside
  that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:259`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No manifest change waives either gate;
  a destructive action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no manifest
  labels a surface declared, pending, or fresh from an
  invented comparison, and no bulk-selection manifest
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
into one manifest score. A manifest change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 issuer, manifest, and identity in words, C4
manifest count, version, completeness, freshness, and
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
issuer and identity, manifest
count/version/completeness/freshness and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries a checksum
manifest named only in one review sentence, a core
manifest served through a background cache with its
count explained only in title, method entries
collapsing absent fields to a bare dash, and comparison
counts collapsing missing, unknown, and absent to one
dash,
with unknown, loading, and failed collapsed into dashes
and swallowed reads and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| MNF1 | Manager verdict adopting this manifest process | Manager, UI/UX |
| MNF2 | One manifest family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| MNF3 | Issuer, source, population, inclusion rule, count, version, completeness, freshness, expiry, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| MNF4 | Manifest identity, issuer, total, declared count, version basis, completeness, state, and missing part in words, never a bare chip, dash, or `?` | Frontend #1, QA |
| MNF5 | Unknown, loading, and failed manifest states named, unreadable-not-empty-or-unprovisioned and partial source stated | Frontend #2, Backend |
| MNF6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| MNF7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| MNF8 | Manifest state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| MNF9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| MNF10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next checksum manifest,
core manifest, method declaration, or comparison
manifest change so variant, issuer, subject, entry
population, count, version or digest basis,
completeness, and missing part apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
