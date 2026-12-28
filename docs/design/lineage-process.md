# Lineage process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (lineage presentation,
naming, lineage variants, origin/ancestor/
generation/gap/completeness presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs
lineage itself: the chain of descent over time — a core
manifest descending from an upstream project, a release
descending through generations, an agent state descending
from earlier desired and actual states, and a catalog,
manifest, and driver descending from one method set. It is
distinct from fork, which governs one line becoming two;
from divergence, which governs two sides that have each
moved; from provenance and evidence, which govern where a
claim came from and what supports it; from version, which
is a label; from history, which is a sequence of events;
and from predecessor and successor, which name only the
adjacent link. Lineage governs the whole chain: the
origin, every ancestor generation, what each generation
inherited and changed, where the chain has gaps, and
whether the chain is complete. A named ancestor is not a
lineage, a version sequence is not a lineage, and no
generation is the origin by default; that judgement is
published, never assumed. It changes no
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
| Lineage presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared lineage treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Lineage identity, origin, ancestor generations, gaps, completeness, inherited, changed, continuation, abandonment, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the origin, every ancestor generation, what was
inherited and changed at each step, the gaps, and the
completeness rule; UI/UX states how traced,
rootless-declared, and lineage-unknown are presented,
named, and reached. Neither may invent the other's
half: lineage never states an origin, an ancestor, or a
generation Backend did not publish, and no surface
presents a partial chain as complete in a way another
surface contradicts.

## 2. Lineage on merged `dev` today

No lineage component ships, and descent is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked
on merged `dev`, `lineage` and `ancestry` appear zero
times and `ancestor` and `provenance` once each, while
`origin` appears 47 times, `generation` seven, `upstream`
22, `derived` six, `descend` eight, `history` 91,
`previous` 33, `fork` once, `version` 338, `parent` 691
and `child` 157 (DOM words, never descent), and
`forced-colors` zero. Whether a word means an ancestor
generation, a network origin, a DOM parent, or an earlier
event is carried by adjacency and a local label, and no
surface names origin, ancestor generations, gaps, and
completeness together beside the subject it holds.

Upstream lineage is the fullest grammar, one ancestor
named and still local. The core manifest honestly publishes
its license and upstream lines verbatim, absent fields
rendering nothing and never guessed, with the upstream
URL a link only over http(s) and inert text otherwise
(`app.js:13317-13331`), honestly says the upstream
manifest defines no unit for its overhead number yet
(`app.js:13417`, `13545`), and the completeness check
honestly names tunnel methods found upstream against
those added to the cores manifests, per source project
(`app.js:607`, `index.html:2116`). Yet no surface names
the origin the manifest descended from, the ancestor
generations between upstream and this core, what each
generation inherited unchanged or changed, or where the
chain has gaps, so traced, merely sourced, and
lineage-unknown are one notice strip apart and an
upstream link reads as a lineage.

Release lineage is the second dialect, descent reduced to
a generation number. The update card honestly classifies
the running build against the channel's latest as a
real update, a channel switch, or an unverified path,
separating "Check failed" from "You're up to date"
(`app.js:4896-4905`, `5147`), and a stale release
selection is honestly refused at commit time by a
generation check (`app.js:4821`, `4832`). Yet no surface
names the ancestor generations between the running build
and the channel latest, what each generation changed, or
whether the chain between them is complete, so traced,
merely newer, and lineage-unknown are one chip apart and
a higher version reads as descent proven.

Desired-state lineage is the third dialect, a chain with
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
the ancestor desired and actual states this state
descended from, which generations were inherited or
overwritten, or whether an offline, revoked, or
never-connected agent has a complete chain, a gap, or
simply no report, so current, inherited, and traced are
one card grammar apart and asking reads as agreement and
overwriting reads as resolving. The mesh profile push
honestly arms a 120 s automatic rollback and asks for
confirmation in a banner (`mesh.js:104-107`), but a push
toast names a revision only when one comes back
(`mesh.js:1554`), so confirmed, rolled back, and traced
are one toast apart.

Catalog lineage is the fourth dialect, descent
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
origin the three sources descended from, the ancestor
generations of each source, or whether the counts were
read at the same moment, so traced, rootless-declared,
and lineage-unknown are one dash apart and equal counts
read as one chain. `title=` appears 117 times across
the checked files.

## 3. The lineage contract

- **Lineage must earn its chain.** A subject is
  presented as traced only at a strength that names a
  real, Backend-published origin, ancestor generations,
  gaps, and completeness, and a manager verdict records
  why that variant, rather than an upstream link, a
  version sequence, a count, or direct labelling, carries
  the meaning. Lineage never creates an origin, an
  ancestor, a generation, or an eligibility Backend did
  not publish, never substitutes for a heading, caption,
  or empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting a partial
  chain as complete, a named ancestor as a lineage, a
  version sequence as descent, and equal counts as one
  chain are forbidden.
- **One family, named variants, declared semantics.**
  Lineage is exactly one of: upstream lineage (a named
  descendant against a named upstream origin, with
  ancestor generations and gaps named); release lineage
  (a named build against its channel ancestry, with
  generations and completeness named); desired-state
  lineage (a named current state against its ancestor
  desired and actual states, with inherited-versus-
  overwritten named per subject); catalog lineage (named
  sources descending from one origin, with each source's
  generations and mismatches named); or no lineage,
  declared as such (rootless, in words). Each variant
  states its origin, ancestor generations, gaps, and
  completeness in the same declaration and is never a
  second toast, badge, or refresh button in lineage
  clothing.
- **Traced, rootless-declared, and lineage-unknown are three
  facts.** A subject proven to have parted, a subject
  proven to stand on one line, and a subject whose
  lineage was never published are each named in words and never collapsed
  into one dash, zero, badge, dot, toast, or absence.
  Pending, partially applied, rolled back, revoked,
  and unreported are distinct further facts, lineage is
  never dressed as converged or as failed without the
  published rule, and lineage never masks down, cut,
  expired, revoked, or not-serving — those facts are
  named beside it.
- **One subject, one lineage rule.** The same subject
  keeps one declared origin, ancestor generations, gap
  basis, and completeness rule on card, table, chart,
  meter, tooltip, and copied report, or the difference
  is a declared variant with its rule named in words
  where the values are compared. An upstream named beside a count judged equal, a desired state
  pushed beside an actual never read, a copy beside
  its source, and an origin named on one
  surface and reversed on another are forbidden without
  that declaration; `title` alone is never the lineage.
- **Lineage is a Backend fact, and says so.** An origin, ancestor generations, gaps, and completeness run
  on the exact Backend-published lineage, never on a
  browser timer, a string comparison of loaded reports,
  an upstream URL, or a fallback origin, and
  the surface names that basis — and what continuing, abandoning, or accepting the chain does — in words
  where a traced label could appear to contradict the
  evidence. Origins, ancestors, generations, gaps, and
  consequences are Backend facts and are never decided
  by a browser percent, a meter width, or a refresh
  habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable origin, ancestor generation,
  gap, or completeness rule is named in words
  and never a bare dash, a hidden hint, an empty plan,
  an origin the browser supplies, or a silently
  swallowed fetch; a failed lineage measurement names the
  failure, which side still holds which value, and the
  retry, and never leaves a stale verdict dressed as
  current. State text follows the single copy system
  in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — upstream surface with origin
  and generations reachable, release surface with
  ancestry declared, desired-state surface with
  per-subject generations declared, or catalog surface
  with source generations and mismatches reachable — with its keyboard model stated
  once; the same subject is never traced on one
  surface, current on another, and absent on a third
  without a verdict recording why. Acting on lineage
  states whether it updates, pushes, deletes, or
  overwrites, what evidence it re-reads, and what stop
  and rollback do, before the operator commits; a
  destructive overwrite or rollback confirms with focus
  on Cancel and names the line it discards.
- **Lineage is a promise kept in words.** An
  origin, generation, or completeness rule is never
  changed without the old and new rules both named in
  words before the change; a partial correction names
  which subjects converged and which did not, an empty
  or invalid lineage field is refused in words, never
  parsed as rootless, off, or a default, and a traced or
  rolled-back item is a named state, never a silent
  absence. Declared lineage is part of the value: card,
  table, chart, meter, and copied report carry one
  subject under one declared lineage rule, and lineage
  never turns a lineage-unknown chain into a verdict or a
  pending confirmation into agreement.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published origin, ancestor generations,
  gaps, inherited-versus-changed, and state;
  upstream lineage names its origin and generations,
  release lineage its channel ancestry, desired-state
  lineage its per-subject generations, and catalog lineage
  its source generations and mismatches, and a secret
  beside a lineage-bearing surface is never lineage text. Lineage
  is never auto-corrected by a decision; forcing
  convergence is a separate, confirmed operator action
  on the exact subject and lineage.
- **Type and colour come from tokens only.** Lineage text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens,
  and literal sizes are retired. Traced, rootless-declared,
  lineage-unknown, warning, and critical states
  are never carried by accent colour, badge, dot, ring,
  glyph, or disabled styling alone; the state reads in
  words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical lineage values stay one
  token isolated in `<bdi>` under Q4, origin and
  generation words stay with them, and no mirroring
  reverses ancestor and descendant, origin and current,
  before and after, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never
  re-sorted by a lineage state.
- **Lineage keeps its identity and actions.** Each lineage-bearing
  subject or verdict names its subject in words, its
  origin, ancestor generations, and gaps are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside a lineage-bearing surface is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No lineage option, subject, lineage, or
  rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A lineage-bearing subject
  wraps with its surface without clipping subject,
  origin, ancestors, generations, gaps,
  completeness, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating lineage surface
  is a named variant with a keyboard-reachable path to
  the full declaration, never an omitted row alone. In
  forced-colors, lineage identity and state survive in
  system colours and words; under reduced-motion, a
  lineage-bearing word still updates in words without moving
  content or implying convergence that has not arrived.

## 4. Proposal gate

Every lineage change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why
an upstream link, a count, or direct labelling cannot
carry the meaning as well; the lineage identity,
origin, ancestors, generations, gaps,
completeness, and coverage semantics as published by Backend,
including what happens on failure, pending, partial
correction, conflict, confirmation expiry, rollback,
and re-measurement and when the lineage takes effect;
the variant and its presentation pattern and
traced/rootless-declared/lineage-unknown rule; the surfaces
and sections affected; the lineage and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; lineage wording in FA
and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing lineage to fake agreement, hide a
gap, overwrite a generation silently, spend a
confirmation window silently, hold a value, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unproven lineage stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves
a tally.

## 5. Lineage proof, every change

Proof is per surface, never per lineage in isolation, in
FA and EN, light and dark.

- Every lineage actually takes effect with its declared
  variant and semantics: the declared origin,
  ancestor generations, and gaps are present at that
  call site, verified in the rendered layout, not
  assumed from the control name.
- The lineage is announced with its subject and scope;
  traced, rootless-declared, and lineage-unknown read in
  words, and empty, loading, and failed states are
  named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects
  at the origin, at each generation, and across each gap
  render the declared state, verdict, and label, a
  completeness claim follows exactly the declared rule,
  a partial correction names every subject's outcome,
  confirmation expiry rolls back in words, a failed
  measurement names which side holds which value, and
  one subject keeps one lineage rule wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  ancestor/descendant, upstream/downstream, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  origin, ancestors, generations, gaps,
  completeness, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  lineage; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; lineage controls
  are reachable by keyboard with effect announced, a
  destructive overwrite or rollback confirms with focus
  on Cancel, and a lineage change never strands focus or
  removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, lineage-bearing updates still without moving
  content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never lineage acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared lineage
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
  Lineage state and empty text follow the same rule; no
  lineage or scope word is baked into markup in one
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
  evidence. No lineage change waives either gate; a
  destructive action beside a lineage-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no lineage
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection lineage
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
into one lineage score. A lineage change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, origin, ancestors, generations,
gaps, and identity in words, C4 lineage, lineage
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
is the only pass; family and semantics, origin and ancestors and identity, lineage and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries version,
desired-state, catalog, and reporting dialects with no
declared origin, ancestors, generations, gaps, or
completeness, an upstream link with no generations beside
it, a generation number with no ancestry, desired state
with no ancestor states beside the agent, and unreported counts
rendered as the same dash as a mismatch,
with unknown, loading, and failed collapsed into dashes,
absence, fallback origins, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| LIN1 | Manager verdict adopting this lineage process | Manager, UI/UX |
| LIN2 | One lineage family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| LIN3 | Subject, origin, ancestors, generations, gaps, and completeness declared for every variant, FA and EN | Frontend #1, Backend |
| LIN4 | Subject identity, origin, and ancestors in words beside the lineage-bearing form, never a bare silence or badge | Frontend #1, QA |
| LIN5 | Unknown, loading, and failed lineage states named | Frontend #2, Backend |
| LIN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| LIN7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| LIN8 | Lineage state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| LIN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LIN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next upstream,
release, desired-state, or catalog change so variant,
subject, origin, ancestors, generations, and gaps
apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update
remains last, after a recount.
