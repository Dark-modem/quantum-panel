# Fork process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (fork presentation,
naming, fork variants, parent-line/child-line/
fork-point/inherited/changed presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs
fork itself: one line becoming two — a core
manifest naming the upstream it forked from, a panel
and its peer each continuing from a shared state, a
desired state and an actual state parting at a push,
and a catalog, manifest, and driver descending from
one method set. It is distinct from divergence, which
governs two sides that have each moved; from drift,
which governs distance from one reference; from
convergence, which governs arrival; from
reconciliation, which governs closing a gap; and from
synchronization, which governs two copies agreeing.
Fork governs the branching itself: the parent line,
the child line, the fork point they parted at, what
the child inherited unchanged, what it changed, and
whether the lines merge back, are abandoned, or stand
apart. A fork is not a copy, a clone, or a split
screen, and neither line is stale, wrong, or the
reference by default; that judgement is published,
never assumed. It changes no
surface, implements nothing, waives no gate, and claims
no sign-off. Open pull requests are pending and receive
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
| Fork presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared fork treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Fork identity, parent line, child line, fork point, inherited, changed, merge-back, abandonment, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the parent line, the child line, the fork
point, what was inherited and what changed, and the
merge-back or abandonment rule; UI/UX states how
forked, unforked, and lineage-unknown are presented,
named, and reached. Neither may invent the other's
half: fork never states a parent, a fork point, or an
inheritance Backend did not publish, and no surface
presents one line as the original and the other as
the fork in a way another surface contradicts.

## 2. Fork on merged `dev` today

No fork component ships, and lineage is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked
on merged `dev`, `fork` appears once — in a stylesheet
attribution comment, never as an operator-facing state
— and `branch` once, in a clipboard comment, while
`upstream` appears 22 times, `downstream` zero,
`diverg` zero, `desired` nine, `actual` twelve,
`parent` 691 and `child` 157 (DOM words, never
lineage), `clone` 38, `copy` 331, `split` 80,
`merge` 22, `version` 338, and `forced-colors` zero.
Whether a word means a line that parted, a source
repository, a DOM parent, or a copied value is carried
by adjacency and a local label, and no surface names
parent line, child line, fork point, and what the
child changed together beside the subject it holds.

Upstream fork is the fullest grammar, a parent named
and still local. The core manifest honestly publishes
its license and upstream lines verbatim, absent fields
rendering nothing and never guessed, with the upstream
URL a link only over http(s) and inert text otherwise
(`app.js:13317-13331`), honestly says the upstream
manifest defines no unit for its overhead number yet
(`app.js:13417`, `13545`), and the completeness check
honestly names tunnel methods found upstream against
those added to the cores manifests, per source project
(`app.js:607`, `index.html:2116`). Yet no surface names
the fork point the manifest parted from upstream at,
what the child line inherited unchanged, what it
changed, or whether upstream changes merge back, are
refused, or stand apart, so forked, merely sourced,
and lineage-unknown are one notice strip apart and an
upstream link reads as a lineage.

Peer fork is the second dialect, two lines named only as unverified. The dashboard honestly
refuses to call a peer connected while
`peer_sync_required` stands and renders warn and
"mesh unverified" in words (`app.js:1501-1502`,
`3735-3736`), and the update card honestly classifies
the running build against the channel's latest as a
real update, a channel switch, or an unverified path,
separating "Check failed" from "You're up to date"
(`app.js:4896-4905`, `5147`). Yet no surface names
which panel is the parent line, where they parted,
or whether either line merges back, and a stale release selection is refused only
at commit time by a generation check (`app.js:4821`,
`4832`), so forked, unforked, and lineage-unknown are
one chip apart and pinging reads as agreement.

Desired-state fork is the third dialect, a parting with
almost no surface. The agents hint honestly says
online agents take Matrix desired state and relay
commands and revoked agents can never connect again
(`app.js:642`), the cores run-state honestly refuses
to call a desired enablement or an offline agent's
history "Running" (`app.js:12886-12902`), and turning
an engine's desired flag off honestly makes the agent
delete the engine, its files, and its settings, with
the panel only asking (`meshtabs.js:3197-3198`,
`4055-4058`). Yet no surface beside an agent names
the actual state against the desired one, where the lines parted and what the actual line inherited, or whether an
offline, revoked, or never-connected agent is forked,
pending, or simply unreported, so desired, actual, and
forked are one card grammar apart and asking reads
as agreement and overwriting reads as resolving. The mesh profile push honestly arms a
120 s automatic rollback and asks for confirmation in
a banner (`mesh.js:104-107`), but a push toast names
a revision only when one comes back (`mesh.js:1554`),
so confirmed, rolled back, and forked are one toast
apart.

Catalog fork is the fourth dialect, lineage
reduced to counts. The three-way machine check
honestly passes through the endpoint verbatim —
upstream catalog versus cores manifest versus agent
driver, three source counts plus the match verdict and
the named mismatches, with absent fields never
invented (`app.js:14311-14314`) — and honestly names
"Three-way match" or "Mismatch" in words with every
mismatch listed behind a counted summary
(`app.js:14326-14334`). Yet an unreported source
count, an unreported match verdict, and an absent
mismatch list all render the same bare dash
(`app.js:14322`, `14331`), the source string is
explained only in `title`, and no surface names the
fork point the three sources parted at, which
source is the parent line, or whether the counts were read at the
same moment, so forked, unforked, and lineage-unknown are
one dash apart and equal counts read as one line.
`title=` appears 117 times across the checked files.

## 3. The fork contract

- **Fork must earn its lineage.** A subject is
  presented as forked only at a strength that names a
  real, Backend-published parent line, child line,
  fork point, and what the child inherited and changed,
  and a manager verdict records why that variant,
  rather than an upstream link, a count, or direct
  labelling, carries the meaning. Fork never creates
  a parent, a fork point, an inheritance, or an
  eligibility Backend did not publish, never substitutes
  for a heading, caption, or empty state, and
  operational status is never carried by a silent push
  or refresh alone. Presenting one line as the fork without
  a fork point, a copy as a fork, an upstream link as
  lineage, and equal counts as one line are forbidden.
- **One family, named variants, declared semantics.**
  Fork is exactly one of: upstream fork (a named child
  line against a named upstream parent, with fork
  point named); peer fork (two named panel lines from
  one shared state, with parent named per subject);
  desired-state fork (a named desired line against a
  named actual line, with parting named per subject);
  catalog fork (named sources descending from one
  subject, with parent source and mismatches named);
  or no fork, declared as such (one line, in words).
  Each variant states its parent line, child line,
  fork point, and inherited-versus-changed in the same
  declaration and is never a
  second toast, badge, or refresh button in fork
  clothing.
- **Forked, unforked, and lineage-unknown are three
  facts.** A subject proven to have parted, a subject
  proven to stand on one line, and a subject whose
  lineage was never published are each named in words and never collapsed
  into one dash, zero, badge, dot, toast, or absence.
  Pending, partially applied, rolled back, revoked,
  and unreported are distinct further facts, fork is
  never dressed as converged or as failed without the
  published rule, and fork never masks down, cut,
  expired, revoked, or not-serving — those facts are
  named beside it.
- **One subject, one fork rule.** The same subject
  keeps one declared parent line, fork point, inheritance
  basis, and merge-back rule on card, table, chart,
  meter, tooltip, and copied report, or the difference
  is a declared variant with its rule named in words
  where the values are compared. An upstream named beside a count judged equal, a desired state
  pushed beside an actual never read, a copy beside
  its source, and a parent named on one
  surface and reversed on another are forbidden without
  that declaration; `title` alone is never the fork.
- **Fork is a Backend fact, and says so.** A parent line,
  a child line, a fork point, and an inheritance run
  on the exact Backend-published lineage, never on a
  browser timer, a string comparison of loaded reports,
  an upstream URL, or a fallback parent, and
  the surface names that basis — and what merging back,
  abandoning, or accepting the fork does — in words
  where a forked label could appear to contradict the
  evidence. Parents, fork points, inheritances, and
  consequences are Backend facts and are never decided
  by a browser percent, a meter width, or a refresh
  habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable parent line, child line,
  fork point, inheritance, or merge-back rule is named in words
  and never a bare dash, a hidden hint, an empty plan,
  a parent the browser supplies, or a silently
  swallowed fetch; a failed fork measurement names the
  failure, which side still holds which value, and the
  retry, and never leaves a stale verdict dressed as
  current. State text follows the single copy system
  in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — upstream surface with parent
  and fork point reachable, peer surface with parent
  declared, desired-state surface with per-subject
  parting declared, or catalog surface with parent
  source and mismatches reachable — with its keyboard model stated
  once; the same subject is never forked on one
  surface, current on another, and absent on a third
  without a verdict recording why. Acting on fork
  states whether it updates, pushes, deletes, or
  overwrites, what evidence it re-reads, and what stop
  and rollback do, before the operator commits; a
  destructive overwrite or rollback confirms with focus
  on Cancel and names the line it discards.
- **Lineage is a promise kept in words.** A
  parent, fork point, or merge-back rule is never
  changed without the old and new rules both named in
  words before the change; a partial correction names
  which subjects converged and which did not, an empty
  or invalid lineage field is refused in words, never
  parsed as one line, off, or a default, and a forked or
  rolled-back item is a named state, never a silent
  absence. Declared fork is part of the value: card,
  table, chart, meter, and copied report carry one
  subject under one declared fork rule, and fork
  never turns a lineage-unknown line into a verdict or a
  pending confirmation into agreement.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published parent line, child line,
  fork point, inherited-versus-changed, and state;
  upstream fork names its parent and fork point,
  peer fork its parent per subject, desired-state
  fork its per-subject parting, and catalog fork its
  parent source and mismatches, and a secret
  beside a forking surface is never fork text. Fork
  is never auto-corrected by a decision; forcing
  convergence is a separate, confirmed operator action
  on the exact subject and fork.
- **Type and colour come from tokens only.** Fork text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens,
  and literal sizes are retired. Forked, unforked,
  lineage-unknown, warning, and critical states
  are never carried by accent colour, badge, dot, ring,
  glyph, or disabled styling alone; the state reads in
  words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical fork values stay one
  token isolated in `<bdi>` under Q4, parent and
  child words stay with them, and no mirroring
  reverses parent and child, upstream and downstream,
  before and after, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never
  re-sorted by a fork state.
- **Fork keeps its identity and actions.** Each forking
  subject or verdict names its subject in words, its
  parent line, child line, and fork point are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside a forking surface is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No fork option, subject, lineage, or
  rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A forking subject
  wraps with its surface without clipping subject,
  parent, child, fork point, inheritance,
  merge-back, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating fork surface
  is a named variant with a keyboard-reachable path to
  the full declaration, never an omitted row alone. In
  forced-colors, fork identity and state survive in
  system colours and words; under reduced-motion, a
  forking word still updates in words without moving
  content or implying convergence that has not arrived.

## 4. Proposal gate

Every fork change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why
an upstream link, a count, or direct labelling cannot
carry the meaning as well; the fork identity,
parent line, child line, fork point, inheritance,
merge-back, and coverage semantics as published by Backend,
including what happens on failure, pending, partial
correction, conflict, confirmation expiry, rollback,
and re-measurement and when the fork takes effect;
the variant and its presentation pattern and
forked/unforked/lineage-unknown rule; the surfaces
and sections affected; the fork and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; fork wording in FA
and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing fork to fake agreement, hide a
fork, overwrite a line silently, spend a
confirmation window silently, hold a value, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unproven fork stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves
a tally.

## 5. Fork proof, every change

Proof is per surface, never per fork in isolation, in
FA and EN, light and dark.

- Every fork actually takes effect with its declared
  variant and semantics: the declared parent line,
  child line, and fork point are present at that
  call site, verified in the rendered layout, not
  assumed from the control name.
- The fork is announced with its subject and scope;
  forked, unforked, and lineage-unknown read in
  words, and empty, loading, and failed states are
  named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects
  just before, at, and just after each fork point
  render the declared state, verdict, and label, a
  merge-back follows exactly the declared rule,
  a partial correction names every subject's outcome,
  confirmation expiry rolls back in words, a failed
  measurement names which side holds which value, and
  one subject keeps one fork rule wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  parent/child, upstream/downstream, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  parent, child, fork point, inheritance,
  merge-back, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  fork; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; fork controls
  are reachable by keyboard with effect announced, a
  destructive overwrite or rollback confirms with focus
  on Cancel, and a fork change never strands focus or
  removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, forking updates still without moving
  content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never fork acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared fork
   treatment and the pilot surface in one pull request
   per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics,
   effect, and parity change together, never the surface
   now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both plans; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old
   behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Fork state and empty text follow the same rule; no
  fork or scope word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. A held
  subject inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No fork change waives either gate; a
  destructive action beside a forking surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no fork
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection fork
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
| SC9 side keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned
into one fork score. A fork change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, parent, child, fork point,
inheritance, and identity in words, C4 fork, lineage
state, and named states stated, C5 direction and values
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, parent and
fork point and identity, fork and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries version,
desired-state, catalog, and reporting dialects with no
declared parent, child, fork point, inheritance, or
merge-back, an upstream link with no fork point beside
it, a peer named only unverified, desired state with
no actual beside the agent, and unreported counts
rendered as the same dash as a mismatch,
with unknown, loading, and failed collapsed into dashes,
absence, fallback parents, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| FRK1 | Manager verdict adopting this fork process | Manager, UI/UX |
| FRK2 | One fork family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| FRK3 | Subject, parent, child, fork point, inheritance, and merge-back declared for every variant, FA and EN | Frontend #1, Backend |
| FRK4 | Subject identity, parent, and fork point in words beside the forking form, never a bare silence or badge | Frontend #1, QA |
| FRK5 | Unknown, loading, and failed fork states named | Frontend #2, Backend |
| FRK6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| FRK7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| FRK8 | Fork state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FRK9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FRK10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next upstream,
peer, desired-state, or catalog change so variant,
subject, parent, child, fork point, and inheritance
apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update
remains last, after a recount.
