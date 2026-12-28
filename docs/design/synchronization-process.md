# Synchronization process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (synchronization
presentation, naming, synchronization variants,
source/target/revision/direction/conflict presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs bringing two copies of state into
agreement: Matrix desired state pushed to enrolled
agents, inter-panel peer synchronization between a
master and a worker panel, a profile or reconcile plan
applied to an agent or an external panel, and a browser
view refreshed from the server. It is distinct from
freshness, which governs how old a reading is; from
transfer, which governs moving a payload; from
replication of traffic; and from decorrelation, which
governs whether attempts arrive together.
Synchronization governs agreement itself: which side is
the source of truth, which revision each side holds,
which direction state moves, what happens on conflict
or partial application, how completion is proven, and
what a rollback restores. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Synchronization presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared synchronization treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Synchronization identity, source, target, revision, direction, conflict, completion, rollback, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the source, the target, the revision each side
holds, the direction, the conflict rule, and the
completion and rollback rules agreement is judged by;
UI/UX states how in-sync, syncing, diverged, and failed
are presented, named, and reached. Neither may invent
the other's half: synchronization never states a
revision, a direction, or a completion Backend did not
publish, and no surface presents a pushed, pinging, or
refreshed copy as agreed in a way another surface
contradicts.

## 2. Synchronization on merged `dev` today

No synchronization component ships, and agreement is
rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `synchron` appears four
times, `desired` nine, `reconcile` four, `converge`
five, `drift` seven, and `forced-colors` zero, while
`refresh` appears 396 times, `poll` 67, `stale` 36,
`version` 338, `generation` seven, and `revision` five.
Whether a word means desired state an agent has taken,
telemetry a peer panel has received, a profile an agent
has confirmed, or a view the browser has re-read is
carried by adjacency and a local label, and no surface
names source, target, revision on each side, direction,
conflict rule, and completion together beside the
subject it holds.

Matrix desired state is the fullest grammar and still
local. The agents hint honestly says online agents take
Matrix desired state and relay commands and revoked
agents can never connect again (`app.js:642`), the
topology wording honestly says the desired state pushes
to every selected agent right after creation
(`i18n-fa.js:3282`), and turning an engine's desired
flag off honestly makes the agent delete the engine,
its files, and its settings, with the panel only asking
(`meshtabs.js:3197`, `4055`), so the direction of truth
is sayable. Yet no surface beside an agent names which
desired revision it holds, which revision the panel
wants, when it last agreed, or whether an offline,
revoked, or never-connected agent is diverged, pending,
or simply unreported, so pushed, taken, and agreed are
one card grammar apart and creation reads as agreement.

Inter-panel peer synchronization is the second dialect,
agreement named in a subtitle and judged by a ping. The
benchmark link honestly names itself Master/Worker
dual-path synchronization with a remote panel
(`app.js:954`) and its translation honestly promises
real-time telemetry and state synchronization with the
peer panel (`i18n-fa.js:687`, `1008`), and the dashboard
honestly refuses to call a peer connected while
`peer_sync_required` stands, rendering warn and "mesh
unverified" instead of ok (`app.js:1501-1502`,
`3735-3736`). Yet no surface names which panel is
master for which state, which revision each panel
holds, what `peer_sync_required` requires, since when,
or what resolves it, so a pinging diverged peer, a
syncing peer, and an agreed peer are one warn badge and
connectivity reads as agreement.

Profile push and reconcile are the third dialect,
agreement with a confirmation window and a silent
remainder. The mesh profile honestly arms the agent's
automatic 120-second rollback on apply and asks for
confirmation in a banner to keep it (`mesh.js:104-107`),
the push toast honestly carries the revision when one
is returned (`mesh.js:1554`), and the PasarGuard
reconcile honestly offers a dry-run diff before an apply
plan and renders the plan actions and warnings
(`mesh.js:1609-1610`, `1635-1652`). Yet a push without a
returned revision toasts the same "Pushed to agent", an
empty plan renders a bare dash, and no surface names
which targets applied, which conflicted, which rolled
back, or whether the external panel now agrees, so
sent, confirmed, rolled back, and diverged are one
toast apart.

Browser refresh is the fourth dialect, agreement
between view and server carried by silence. A failed
dashboard poll honestly keeps last-good values while
polling continues (`app.js:12462`), and a failed event
read honestly keeps last-good events under a quiet
"Connection interrupted — retrying…" line rather than
wiping the panel (`app.js:9013-9019`), so a transient
failure never fabricates an empty truth. Yet kept values
carry no word naming the revision or moment they agreed
with the server, a recovered poll silently replaces
them, and no surface separates in-sync, syncing,
diverged, and unreadable beside the values themselves,
so a current view, a stale view, and a view that never
agreed are one quiet screen. `title=` appears 117 times
across the checked files.

## 3. The synchronization contract

- **Synchronization must earn its agreement.** Copies
  are presented as in sync only at a strength that names
  a real, Backend-published source, target, revision on
  each side, and direction, and a manager verdict
  records why that variant, rather than a refresh, a
  ping, or direct labelling, carries the meaning.
  Synchronization never creates a source, a revision, a
  conflict rule, or an eligibility Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting pushed
  as taken, pinging as agreed, refreshed as current, and
  a partial application as complete are forbidden.
- **One family, named variants, declared semantics.**
  Synchronization is exactly one of: desired-state
  synchronization (a named source pushes a named
  revision to named targets, with taken and diverged
  named per target); peer synchronization (two named
  panels agree named state in a named direction, with
  the master for each state named); reconcile
  synchronization (a named plan is diffed, applied, and
  confirmed or rolled back, with per-target outcome
  named); view synchronization (a browser view re-reads
  named server state, with the agreed revision or moment
  named); or no synchronization, declared as such (the
  copies are independent and divergence is accepted in
  words). Each variant states its source, target,
  revision, and direction in the same declaration and is
  never a second toast, badge, or refresh button in
  synchronization clothing.
- **In-sync, syncing, and diverged are three facts.** Two
  copies proven at the same revision, an agreement in
  progress, and copies proven apart are each named in
  words and never collapsed into one dash, zero, badge,
  dot, toast, or absence. Conflict, partial application,
  rollback, pending confirmation, and unreported are
  distinct further facts, syncing is never dressed as
  agreed or as failed without the published rule, and
  synchronization never masks down, cut, expired,
  revoked, or not-serving — those facts are named beside
  it.
- **One subject, one agreement rule.** The same subject
  keeps one declared source, direction, revision basis,
  and conflict rule on card, table, chart, meter,
  tooltip, and copied report, or the difference is a
  declared variant with its rule named in words where
  the values are compared. A desired state pushed beside
  a peer copy judged by ping, a confirmed profile beside
  an unconfirmed one, a last-good view beside a fresh
  one, and a master named on one surface and reversed on
  another are forbidden without that declaration;
  `title` alone is never the synchronization.
- **Agreement is a Backend fact, and says so.** A
  revision, a completion moment, a conflict outcome, and
  a rollback result run on the exact Backend-published
  source, target, and revision, never on a browser
  timer, a ping, a printed elapsed count, or a fallback
  revision, and the surface names that basis — and what
  forcing, confirming, or rolling back does — in words
  where an in-sync label could appear to contradict the
  evidence. Sources, targets, revisions, directions,
  conflict rules, and rollback rules are Backend facts
  and are never decided by a browser percent, a meter
  width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable source, target, revision,
  direction, conflict, or completion is named in words
  and never a bare dash, a hidden hint, an empty plan, a
  revision the browser supplies, or a silently swallowed
  fetch; a failed sync names the failure, which side
  still holds which revision, and the retry, and never
  leaves a stale agreement dressed as current. State
  text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — desired-state surface with
  per-target agreement reachable, peer surface with both
  revisions reachable, reconcile surface with diff,
  apply, confirm, and rollback declared, or view surface
  with its agreed moment declared — with its keyboard
  model stated once; the same subject is never in-sync
  on one surface, diverged on another, and absent on a
  third without a verdict recording why. Forcing a sync
  states whether it pushes, pulls, re-reads, or
  overwrites, what evidence it re-reads, and what stop
  and rollback do, before the operator commits; a
  destructive overwrite or rollback confirms with focus
  on Cancel and names the revision it discards.
- **A revision is a promise kept in words.** A source,
  direction, or conflict rule is never changed without
  the old and new rules both named in words before the
  change; a partial application names which targets
  agreed and which did not, an empty or invalid revision
  field is refused in words, never parsed as zero, off,
  or a default, and a diverged or rolled-back item is a
  named state, never a silent absence. Declared
  synchronization is part of the value: card, table,
  chart, meter, and copied report carry one subject
  under one declared agreement rule, and synchronization
  never turns an unreported copy into a verdict or a
  pending confirmation into agreement.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published source, target, revision
  on each side, direction, conflict outcome, and state;
  desired-state names its per-target taken revision,
  peer its master per state, reconcile its plan and
  per-target outcome, and view its agreed moment, and a
  secret beside a syncing surface is never
  synchronization text. Synchronization is never
  auto-applied to a decision; forcing agreement is a
  separate, confirmed operator action on the exact
  subject and revision.
- **Type and colour come from tokens only.**
  Synchronization text is set from the declared token at
  or above the 12px floor, selected geometry comes from
  spacing tokens, and literal sizes are retired.
  In-sync, syncing, diverged, warning, and critical
  states are never carried by accent colour, badge, dot,
  ring, glyph, or disabled styling alone; the state
  reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical synchronization values
  stay one token isolated in `<bdi>` under Q4, source
  and target words stay with them, and no mirroring
  reverses source and target, master and worker, push
  and pull, before and after, numerator and denominator,
  Iran and foreign, inside and outside the tunnel, or
  download and upload. Fixed agent order under D4 is
  never re-sorted by a sync state.
- **Synchronization keeps its identity and actions.**
  Each syncing subject or verdict names its subject in
  words, its source, target, and revision are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside a syncing surface is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No synchronization option, subject, revision,
  or rollback path is reachable only by hover or
  `title`.
- **Size and survival are declared.** A syncing subject
  wraps with its surface without clipping subject,
  source, target, revision, direction, conflict,
  completion, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating
  synchronization surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors,
  synchronization identity and state survive in system
  colours and words; under reduced-motion, a syncing
  word still updates in words without moving content or
  implying agreement that has not arrived.

## 4. Proposal gate

Every synchronization change is one record naming: the
change class (add, re-variant, re-word, restyle, remove);
why a refresh, a ping, or direct labelling cannot carry
the meaning as well; the synchronization identity,
source, target, revision on each side, direction,
conflict rule, and coverage semantics as published by
Backend, including what happens on failure, pending,
partial application, conflict, confirmation expiry,
rollback, and re-synchronization and when the
synchronization takes effect; the variant and its
presentation pattern and in-sync/syncing/diverged rule;
the surfaces and sections affected; the synchronization
and call-site denominator counted on merged `dev` before
the change, script-injected markup included;
synchronization wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any
field is returned, not accepted. Repurposing
synchronization to fake agreement, hide a divergence,
overwrite a copy silently, spend a confirmation window
silently, hold a value, or carry state is forbidden. No
data, state, rule, or effect is invented here; an
unproven synchronization stays unbuilt. A proposal
without a manager verdict changes nothing and receives
no credit; a pending pull request never moves a tally.

## 5. Synchronization proof, every change

Proof is per surface, never per synchronization in
isolation, in FA and EN, light and dark.

- Every synchronization actually takes effect with its
  declared variant and semantics: the declared source,
  target, and revision are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- The synchronization is announced with its subject and
  scope; in-sync, syncing, and diverged read in words,
  and empty, loading, and failed states are named, never
  an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: copies just
  before, at, and just after each agreement moment
  render the declared state, verdict, and label, a
  conflict follows exactly the declared rule, a partial
  application names every target's outcome, confirmation
  expiry rolls back in words, a failed sync names which
  side holds which revision, and one subject keeps one
  agreement rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no source/target, master/worker, push/pull,
  sent/received, numerator/denominator, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, source,
  target, revision, direction, conflict, completion,
  consequence, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Subject identity and state read from words beside the
  synchronization; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; synchronization
  controls are reachable by keyboard with effect
  announced, a destructive overwrite or rollback
  confirms with focus on Cancel, and a synchronization
  change never strands focus or removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, syncing updates still without moving
  content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never synchronization acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   synchronization treatment and the pilot surface in one
   pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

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
  Synchronization state and empty text follow the same
  rule; no synchronization or scope word is baked into
  markup in one language only.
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
  evidence. No synchronization change waives either gate; a
  destructive action beside a syncing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  synchronization labels a surface fresh, stale, online, or
  offline from an invented comparison, and no
  bulk-selection synchronization pattern is introduced
  under D1.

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
into one synchronization score. A synchronization change
names the single denominator it moves; moving a tally
requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, source, target, revision, direction,
and identity in words, C4 synchronization, agreement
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
is the only pass; family and semantics, source and
revision and identity, synchronization and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries desired-state, peer,
reconcile, and view-refresh dialects with no declared
source, revision on each side, direction, or conflict
rule, a desired state pushed with no taken revision
beside the agent, a peer judged by ping under an unnamed
`peer_sync_required`, a profile push whose empty plan is
a bare dash, and a last-good view with no agreed moment,
with unknown, loading, and failed collapsed into dashes,
absence, fallback revisions, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SYN1 | Manager verdict adopting this synchronization process | Manager, UI/UX |
| SYN2 | One synchronization family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SYN3 | Subject, source, target, revision on each side, direction, and conflict rule declared for every variant, FA and EN | Frontend #1, Backend |
| SYN4 | Subject identity, source, and completion in words beside the syncing form, never a bare silence or badge | Frontend #1, QA |
| SYN5 | Unknown, loading, and failed synchronization states named | Frontend #2, Backend |
| SYN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SYN7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| SYN8 | Synchronization state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SYN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SYN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next desired-state, peer,
reconcile, or view synchronization change so variant,
subject, source, target, revision, and direction apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
